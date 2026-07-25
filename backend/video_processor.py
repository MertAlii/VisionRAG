import cv2
import os
import time
from ai_engine import describe_frame, store_frame_description

import numpy as np

def process_video(video_id: str, video_path: str, progress_callback=None, extraction_mode: str = "dynamic"):
    """
    Extracts frames from the video. If extraction_mode is "1fps", processes 1 frame every second.
    If "dynamic", uses regular intervals with scene change detection.
    Analyzes them with the Vision model, and stores the descriptions in ChromaDB.
    """
    if not os.path.exists(video_path):
        print(f"Video {video_path} not found.")
        return False
        
    frames_dir = f"./frames/{video_id}"
    os.makedirs(frames_dir, exist_ok=True)
    
    cap = cv2.VideoCapture(video_path)
    fps = cap.get(cv2.CAP_PROP_FPS)
    total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    
    if fps == 0 or total_frames == 0:
        print("Invalid FPS or total frames. Could not read video.")
        return False
        
    # Set interval based on mode
    if extraction_mode == "dynamic":
        frame_interval_sec = 5
        MSE_THRESHOLD = 500
    else:
        try:
            frame_interval_sec = int(extraction_mode)
            MSE_THRESHOLD = 0 # Skip scene detection if interval is set manually
        except:
            frame_interval_sec = 5
            MSE_THRESHOLD = 500

    frame_interval = int(fps * frame_interval_sec)
    
    current_frame = 0
    success, frame = cap.read()
    
    last_processed_gray = None

    
    total_frames_to_process = total_frames // frame_interval
    processed_count = 0
    start_time = time.time()
    
    while success:
        if current_frame % frame_interval == 0:
            timestamp_sec = int(current_frame / fps)
            
            # Progress reporting
            if progress_callback:
                percent = int((current_frame / total_frames) * 100)
                
                # Estimate time
                estimated_time_remaining = None
                if processed_count > 0:
                    elapsed = time.time() - start_time
                    avg_time_per_frame = elapsed / processed_count
                    remaining_frames = total_frames_to_process - processed_count
                    estimated_time_remaining = int(remaining_frames * avg_time_per_frame)
                
                progress_callback(percent, estimated_time_remaining)
                
            # Scene change detection
            gray_frame = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
            gray_frame = cv2.resize(gray_frame, (320, 240)) # Resize for faster comparison
            
            should_process = True
            
            if last_processed_gray is not None:
                # Calculate Mean Squared Error between current and last frame
                err = np.sum((last_processed_gray.astype("float") - gray_frame.astype("float")) ** 2)
                err /= float(gray_frame.shape[0] * gray_frame.shape[1])
                
                if err < MSE_THRESHOLD:
                    should_process = False # Skip this frame, looks identical to last one
            
            if should_process:
                # Save frame
                frame_filename = f"frame_{timestamp_sec}.jpg"
                frame_path = os.path.join(frames_dir, frame_filename)
                cv2.imwrite(frame_path, frame)
                
                print(f"[{video_id}] Processing frame at {timestamp_sec}s (MSE: {err if last_processed_gray is not None else 'N/A'})...")
                # Analyze frame
                description = describe_frame(frame_path)
                if description:
                    # Store in DB
                    store_frame_description(video_id, timestamp_sec, description, frame_path)
                    
                last_processed_gray = gray_frame
                processed_count += 1
            else:
                print(f"[{video_id}] Skipping frame at {timestamp_sec}s (Duplicate scene)")
                processed_count += 1
            
        success, frame = cap.read()
        current_frame += 1
        
    cap.release()
    if progress_callback:
        progress_callback(100, 0)
    print(f"[{video_id}] Video processing complete.")
    return True
