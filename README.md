<div align="center">

# 👁️ VisionRAG

### AI-Powered Local Video Search Engine

**Ask questions about your videos in natural language — 100% offline, 100% private.**

[![Python](https://img.shields.io/badge/Python-3.10+-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.111-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![Ollama](https://img.shields.io/badge/Ollama-Local_AI-white?style=for-the-badge&logo=ollama&logoColor=black)](https://ollama.com)
[![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)

<br/>

![VisionRAG Interface](screenshots/main.png)

<br/>

[Features](#-features) · [How It Works](#-how-it-works) · [Screenshots](#-screenshots) · [Installation](#-installation) · [Tech Stack](#-tech-stack) · [Contributing](#-contributing)

</div>

---

## ❓ What is VisionRAG?

VisionRAG is a **Retrieval-Augmented Generation (RAG)** system purpose-built for video understanding. Upload any video — VisionRAG extracts key frames using intelligent scene-change detection, generates rich descriptions via a local vision model (LLaVA), indexes them into a vector database (ChromaDB), and lets you query the video contents conversationally through a local language model (LLaMA 3.1).

> **No cloud. No API keys. No data leaves your machine.** Everything runs locally through [Ollama](https://ollama.com).

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔒 **100% Local & Private** | All processing happens on-device. Videos, frames, embeddings, and chat history never leave your machine. LLaVA and LLaMA models run locally via Ollama. |
| 🎬 **Smart Scene Detection** | Instead of heavy models like YOLO, VisionRAG uses an OpenCV-based **MSE (Mean Squared Error)** algorithm to dynamically detect scene changes — skipping duplicate frames and dramatically speeding up analysis. |
| 🌍 **Auto Language Detection** | The RAG database is indexed in English, but you can ask questions in **any language**. The system transparently translates your query for search, then responds in your original language. |
| ⏱️ **Clickable Timestamps** | Every AI response includes precise, clickable timestamp buttons (e.g. `▶ 5s`). Click one and the video player jumps directly to that moment. |
| 🏷️ **@ Mentions** | Type `@` in the chat input to browse and reference past videos — enabling **cross-video queries** from a single conversation. |
| 📜 **Transcript View** | View the full AI-generated transcript of every analyzed frame, organized chronologically. |
| 🎚️ **Configurable Frame Extraction** | Choose between fixed intervals (1s–5s) or dynamic scene-change mode from the settings panel. |
| 🔍 **Chat History & Search** | Full conversation history with search/filter. Delete any past session with a single click. |

---

## 🧠 How It Works

```mermaid
flowchart LR
    A["📹 Video Upload"] --> B["🎞️ Frame Extraction<br/><small>OpenCV + MSE Scene Detection</small>"]
    B --> C["👁️ Vision Analysis<br/><small>LLaVA 7B via Ollama</small>"]
    C --> D["📦 Vector Storage<br/><small>ChromaDB + MiniLM-L6</small>"]
    D --> E["💬 Natural Language Query"]
    E --> F["🔄 Query Translation<br/><small>Auto-detect language</small>"]
    F --> G["🔍 Semantic Search<br/><small>Top-K retrieval</small>"]
    G --> H["🤖 Answer Generation<br/><small>LLaMA 3.1 via Ollama</small>"]

    style A fill:#7c3aed,color:#fff,stroke:none
    style C fill:#7c3aed,color:#fff,stroke:none
    style H fill:#7c3aed,color:#fff,stroke:none
```

**Pipeline in detail:**

1. **Upload** — Drag & drop your video (MP4, AVI, MOV, MKV — up to 2GB).
2. **Extract** — OpenCV extracts frames at configurable intervals. In dynamic mode, MSE-based scene detection skips visually identical frames.
3. **Describe** — Each unique frame is analyzed by **LLaVA** with a detailed 6-axis prompt (action, objects, environment, people, OCR, spatial relationships).
4. **Index** — Frame descriptions are embedded using **all-MiniLM-L6-v2** and stored in **ChromaDB** for fast semantic search.
5. **Query** — Your natural-language question is auto-translated to English, searched against the vector store, and the top-K results are fed to **LLaMA 3.1**.
6. **Answer** — The LLM generates a concise response with exact timestamps, rendered as clickable buttons in the UI.

---

## 📸 Screenshots

<div align="center">

### Multilingual Chat with Clickable Timestamps
![Chat with timestamps](screenshots/chat_tr_multi.png)

### Configurable Settings Panel
![Settings](screenshots/settings.png)

</div>

---

## 🛠️ Installation

### Prerequisites

| Requirement | Version | Purpose |
|---|---|---|
| [Python](https://python.org) | 3.10+ | Backend runtime |
| [Node.js](https://nodejs.org) | 18+ | Frontend runtime |
| [Ollama](https://ollama.com) | Latest | Local AI model server |

### 1. Clone the Repository

```bash
git clone https://github.com/MertAlii/VisionRAG.git
cd VisionRAG
```

### 2. Download AI Models

> ⚠️ These are large models. `llava:7b` ≈ 4.7 GB, `llama3.1` ≈ 4.7 GB. Ensure you have sufficient disk space.

```bash
ollama pull llava:7b
ollama pull llama3.1
```

### 3. Backend Setup

```bash
cd backend

# Create and activate virtual environment
python -m venv venv

# Windows
.\venv\Scripts\activate
# macOS / Linux
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start the API server
python main.py
```

The API will be available at `http://localhost:8000`.

### 4. Frontend Setup

Open a **new terminal**:

```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open `http://localhost:3000` in your browser and start using VisionRAG! 🎉

---

## 🏗️ Tech Stack

<div align="center">

| Layer | Technology | Role |
|---|---|---|
| **Frontend** | Next.js 16, React 19, TypeScript, Tailwind CSS 4 | Modern reactive UI with glassmorphism design |
| **Backend** | FastAPI, Uvicorn, Python 3.10+ | REST API with async video processing |
| **Vision Model** | LLaVA 7B (via Ollama) | Frame-level visual understanding |
| **Chat Model** | LLaMA 3.1 (via Ollama) | Natural language response generation |
| **Vector DB** | ChromaDB | Persistent semantic search index |
| **Embeddings** | all-MiniLM-L6-v2 (Sentence Transformers) | Fast, local text embeddings |
| **Video Processing** | OpenCV, MoviePy | Frame extraction & scene detection |

</div>

---

## 📁 Project Structure

```
VisionRAG/
├── backend/
│   ├── main.py               # FastAPI application & endpoints
│   ├── ai_engine.py           # LLaVA/LLaMA integration & RAG pipeline
│   ├── video_processor.py     # Frame extraction & scene detection
│   ├── requirements.txt       # Python dependencies
│   ├── chroma_db/             # Persistent vector database
│   ├── frames/                # Extracted video frames
│   └── uploads/               # Uploaded video files
├── frontend/
│   ├── src/                   # Next.js application source
│   ├── public/                # Static assets
│   ├── package.json           # Node.js dependencies
│   └── tsconfig.json          # TypeScript configuration
├── screenshots/               # Application screenshots
├── main.png                   # Hero screenshot
└── README.md
```

---

## 🔧 API Reference

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/` | Health check |
| `POST` | `/upload` | Upload a video for processing |
| `GET` | `/status/{video_id}` | Check processing progress |
| `POST` | `/chat` | Ask a question about a video |
| `GET` | `/transcript/{video_id}` | Get full frame transcript |
| `GET` | `/models` | Check installed Ollama models |
| `GET` | `/settings` | Get current settings |
| `POST` | `/settings` | Update settings |

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

---

## 📜 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

**Built with ❤️ by [Alkan](https://github.com/MertAlii)**

If you found VisionRAG useful, consider giving it a ⭐ on GitHub!

</div>
