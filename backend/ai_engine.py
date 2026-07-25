import ollama
import chromadb
from chromadb.utils import embedding_functions
import os
import time

# Settings
AI_SETTINGS = {
    "provider": "local" # Only local is supported now
}

def get_ai_settings():
    return AI_SETTINGS

def update_ai_settings(settings: dict):
    global AI_SETTINGS
    AI_SETTINGS.update(settings)

# ChromaDB Setup
chroma_client = chromadb.PersistentClient(path="./chroma_db")
# Using default embedding function (all-MiniLM-L6-v2) which is very fast and runs locally
sentence_transformer_ef = embedding_functions.SentenceTransformerEmbeddingFunction(model_name="all-MiniLM-L6-v2")

collection = chroma_client.get_or_create_collection(
    name="video_frames", 
    embedding_function=sentence_transformer_ef
)

# Models
VISION_MODEL = "llava" # Or llava:7b / llama3.2-vision
CHAT_MODEL = "llama3.1" # Or qwen2.5, gemma2

def describe_frame(frame_path: str) -> str:
    """Uses the selected Vision model to describe what is happening in the frame."""
    try:
        VISION_PROMPT = """You are an expert Computer Vision Analyst extracting data for a Retrieval-Augmented Generation (RAG) system. Analyze this video frame exhaustively and provide a highly detailed description. 

Do not use conversational fillers like "In this image I can see". Output your analysis directly using the following structure:

1. MAIN ACTION & SUBJECT: What is the primary focus of the frame? What is currently happening?
2. OBJECTS & PROPS: List all visible items (e.g., electronic components, machinery, tools, vehicles, furniture). Specify their colors, shapes, conditions, and exact positions.
3. ENVIRONMENT & LIGHTING: Describe the setting (indoor/outdoor), background details, time of day, and lighting conditions (e.g., bright, dim, neon).
4. PEOPLE & ENTITIES: Detail any visible people, animals, or robotic systems. Describe their clothing, posture, gestures, and facial expressions.
5. TEXT & OCR: Transcribe any visible text on screens, signs, papers, or clothing exactly as it appears. If none, say "No text visible".
6. SPATIAL RELATIONSHIPS: Explain where things are relative to each other (foreground, background, left, right, center).

Be precise, objective, and dense with keywords to maximize searchability."""

        response = ollama.chat(
            model=VISION_MODEL,
            messages=[
                {
                    'role': 'user',
                    'content': VISION_PROMPT,
                    'images': [frame_path]
                }
            ]
        )
        return response['message']['content']
    except Exception as e:
        print(f"Error describing frame {frame_path}: {e}")
        return ""

def store_frame_description(video_id: str, timestamp_sec: int, description: str, frame_path: str):
    """Stores the frame description in ChromaDB for later retrieval."""
    doc_id = f"{video_id}_{timestamp_sec}"
    
    metadata = {
        "video_id": video_id,
        "timestamp_sec": timestamp_sec,
        "frame_path": frame_path
    }
    
    collection.upsert(
        documents=[description],
        metadatas=[metadata],
        ids=[doc_id]
    )
    print(f"Stored description for {video_id} at {timestamp_sec}s")

def retrieve_context(query: str, video_id: str = None, top_k: int = 5) -> list:
    """Retrieves the most relevant frames for a given query."""
    where_clause = {"video_id": video_id} if video_id else None
    
    results = collection.query(
        query_texts=[query],
        n_results=top_k,
        where=where_clause
    )
    
    return results

def get_full_transcript(video_id: str) -> list:
    """Retrieves all stored frames for a video to display as a transcript."""
    results = collection.get(
        where={"video_id": video_id}
    )
    
    if not results or not results['documents']:
        return []
        
    # Zip the documents and metadata, then sort by timestamp
    transcript = []
    for doc, meta in zip(results['documents'], results['metadatas']):
        transcript.append({
            "timestamp_sec": meta['timestamp_sec'],
            "description": doc
        })
        
    transcript.sort(key=lambda x: x['timestamp_sec'])
    return transcript

def ask_question(query: str, video_id: str = None) -> str:
    """RAG Pipeline: Retrieves context and asks the LLM."""
    
    # 1. Translate Query to English for better search matching against LLaVA's English descriptions
    translation_prompt = f"Translate the following search query to English so it can be used to search a database of English video descriptions. Output ONLY the English translation, without quotes, explanations or extra text. Query: {query}"
    try:
        response = ollama.chat(
            model=CHAT_MODEL,
            messages=[{'role': 'user', 'content': translation_prompt}]
        )
        english_query = response['message']['content'].strip(' "\'')
        print(f"Original query: {query} -> Translated: {english_query}")
    except Exception as e:
        print(f"Translation failed: {e}")
        english_query = query # Fallback to original
        
    # 2. Retrieve Context using the English query
    results = retrieve_context(english_query, video_id, top_k=5)
    
    if not results['documents'] or not results['documents'][0]:
        return "I couldn't find any relevant information in the video to answer your question."
        
    documents = results['documents'][0]
    metadatas = results['metadatas'][0]
    
    # Construct context
    context_parts = []
    for doc, meta in zip(documents, metadatas):
        t_sec = meta['timestamp_sec']
        context_parts.append(f"At {t_sec} seconds: {doc}")
        
    context_str = "\n".join(context_parts)
    
    prompt = f"""You are VisionRAG, an intelligent AI that answers questions about videos based on extracted frame descriptions. 
You will be provided with descriptions of various frames from the video along with their timestamps.
Use ONLY this information to answer the user's question. If the answer is not in the context, say so.

CRITICAL INSTRUCTIONS:
1. Be direct, natural, and highly concise.
2. DO NOT explain your thought process. 
3. DO NOT mention frames where the requested object is not found.
4. You MUST list ALL timestamps where the requested object or action is seen.
5. You MUST answer in the EXACT SAME LANGUAGE as the User Question. If the user asks in English, answer in English. If they ask in Turkish, answer in Turkish.
6. You MUST format every timestamp you mention wrapped in brackets with an 's', exactly like this: [5s], [26s], [120s].

EXAMPLES OF HOW TO ANSWER:
User: Kırmızı araba nerede?
Context: At 5s: Red car is parked. At 10s: No cars. At 26s: Red car is seen again.
Bad AI Response: 5. saniyede kırmızı araba var. Ancak 10. saniyede yok. Bu durumdan yola çıkarak arabanın 5. ve 26. saniyelerde olduğunu söyleyebiliriz.
Good AI Response: Kırmızı araba [5s] ve [26s] anlarında park halinde görülmektedir.

User: Where is the red car?
Context: At 5s: Red car is parked. At 10s: No cars. At 26s: Red car is seen again.
Good AI Response: The red car is seen parked at [5s] and [26s].

User: Videoda köpek var mı?
Context: At 1s: A cat is walking.
Good AI Response: Videoda herhangi bir köpek göremedim.

Video Context:
{context_str}

User Question: {query}"""

    try:
        response = ollama.chat(
            model=CHAT_MODEL,
            messages=[{'role': 'user', 'content': prompt}]
        )
        return response['message']['content']
    except Exception as e:
        print(f"Error querying LLM: {e}")
        return "Sorry, I encountered an error while trying to generate the answer. Check your API key or ensure Ollama is running."
