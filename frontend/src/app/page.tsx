"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";

/* ─── Inline SVG Icons ─── */
const UploadCloudIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 16 12 12 8 16" />
    <line x1="12" y1="12" x2="12" y2="21" />
    <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
  </svg>
);

const SendIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
  </svg>
);

const SparkleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z" />
  </svg>
);

const CheckCircleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

const FilmIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" />
    <line x1="7" y1="2" x2="7" y2="22" /><line x1="17" y1="2" x2="17" y2="22" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <line x1="2" y1="7" x2="7" y2="7" /><line x1="2" y1="17" x2="7" y2="17" />
    <line x1="17" y1="7" x2="22" y2="7" /><line x1="17" y1="17" x2="22" y2="17" />
  </svg>
);

const EyeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const CpuIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="4" width="16" height="16" rx="2" ry="2" /><rect x="9" y="9" width="6" height="6" />
    <line x1="9" y1="1" x2="9" y2="4" /><line x1="15" y1="1" x2="15" y2="4" />
    <line x1="9" y1="20" x2="9" y2="23" /><line x1="15" y1="20" x2="15" y2="23" />
    <line x1="20" y1="9" x2="23" y2="9" /><line x1="20" y1="14" x2="23" y2="14" />
    <line x1="1" y1="9" x2="4" y2="9" /><line x1="1" y1="14" x2="4" y2="14" />
  </svg>
);

const ShieldIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const TrashIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </svg>
);

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const LayersIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </svg>
);

const PlusIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const MessageSquareIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);

const SettingsIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const MenuIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

interface ChatMessage {
  role: string;
  content: string;
}

interface HistoryItem {
  videoId: string;
  filename: string;
  timestamp: number;
}

/* ─── Main App ─── */
export default function Home() {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [videoId, setVideoId] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "uploading" | "processing" | "completed" | "error">("idle");
  const [query, setQuery] = useState("");
  const [chatHistory, setChatHistory] = useState<{ role: string; content: string }[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  
  // Transcript states
  const [showTranscript, setShowTranscript] = useState(false);
  const [transcriptData, setTranscriptData] = useState<{timestamp_sec: number, description: string}[]>([]);
  const [isLoadingTranscript, setIsLoadingTranscript] = useState(false);
  const [activeModels, setActiveModels] = useState({ llava: false, "llama3.1": false });
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [historySearch, setHistorySearch] = useState("");
  const [progress, setProgress] = useState(0);

  // Mention Menu
  const [showMentionMenu, setShowMentionMenu] = useState(false);
  const [mentionFilter, setMentionFilter] = useState("");
  
  const deleteChat = (idToDelete: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Don't trigger the chat selection click
    const updatedHistory = history.filter(item => item.videoId !== idToDelete);
    setHistory(updatedHistory);
    localStorage.setItem("visionrag_history", JSON.stringify(updatedHistory));
    localStorage.removeItem(`visionrag_chat_${idToDelete}`);
    
    // If the currently open chat is deleted, reset the UI
    if (videoId === idToDelete) {
      setVideoId(null);
      setVideoUrl(null);
      setStatus("idle");
      setChatHistory([]);
    }
  };
  
  // Settings modal
  const [showSettings, setShowSettings] = useState(false);
  const [provider, setProvider] = useState("local");
  const [extractionMode, setExtractionMode] = useState("dynamic");
  const [openaiApiKey, setOpenaiApiKey] = useState("");
  const [geminiApiKey, setGeminiApiKey] = useState("");
  const [groqApiKey, setGroqApiKey] = useState("");
  const [estTime, setEstTime] = useState<number | null>(null);
  
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory]);

  useEffect(() => {
    // Load history from localStorage
    const saved = localStorage.getItem("visionrag_history");
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }

    // Check active models on mount
    fetch("http://localhost:8000/models")
      .then(res => res.json())
      .then(data => {
        if (data) {
          setActiveModels(data);
        }
      })
      .catch(err => console.error("Error fetching models:", err));
      
    // Fetch settings
    fetch("http://localhost:8000/settings")
      .then(res => res.json())
      .then(data => {
        setProvider(data.provider || "local");
        setOpenaiApiKey(data.openai_api_key || "");
        setGeminiApiKey(data.gemini_api_key || "");
        setGroqApiKey(data.groq_api_key || "");
      })
      .catch(() => console.error("Backend settings fetch error"));

    // Load extraction mode
    const storedExtractionMode = localStorage.getItem("visionrag_extraction_mode");
    if (storedExtractionMode) setExtractionMode(storedExtractionMode);
  }, []);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (status === "processing" && videoId) {
      interval = setInterval(async () => {
        try {
          const res = await fetch(`http://localhost:8000/status/${videoId}`);
          const statusData = await res.json();
          if (statusData.progress !== undefined) {
            setProgress(statusData.progress);
          }
          if (statusData.estimated_time_remaining !== undefined) {
            setEstTime(statusData.estimated_time_remaining);
          }
          if (statusData.status === "completed") {
            setStatus("completed");
            setProgress(100);
            setEstTime(null);
            
            // Save to history
            if (videoFile) {
              setHistory(prev => {
                const newHistory = [{
                  videoId: videoId,
                  filename: videoFile.name,
                  timestamp: Date.now()
                }, ...prev.filter(h => h.videoId !== videoId)];
                localStorage.setItem("visionrag_history", JSON.stringify(newHistory));
                return newHistory;
              });
            }
            clearInterval(interval);
          } else if (statusData.status === "error") {
            setStatus("error");
            clearInterval(interval);
          }
        } catch { /* retry */ }
      }, 3000);
    }
    return () => { if (interval) clearInterval(interval); };
  }, [status, videoId, videoFile]);

  const doUpload = useCallback(async (file: File) => {
    setVideoFile(file);
    setVideoUrl(URL.createObjectURL(file));
    setStatus("uploading");
    setChatHistory([]);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("extraction_mode", extractionMode);
    try {
      const res = await fetch("http://localhost:8000/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (data.video_id) { setVideoId(data.video_id); setStatus("processing"); }
      else setStatus("error");
    } catch { setStatus("error"); }
  }, [extractionMode]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) doUpload(e.target.files[0]);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault(); setIsDragging(false);
    if (e.dataTransfer.files?.[0]) doUpload(e.dataTransfer.files[0]);
  }, [doUpload]);

  const handleChat = async () => {
    if (!query.trim()) return;
    
    let targetVideoId = videoId;
    let actualQuery = query;
    
    // Check for @ reference
    const match = query.match(/@([^\s]+)/);
    if (match) {
      const videoName = match[1].toLowerCase();
      const historyItem = history.find(h => h.filename.toLowerCase().includes(videoName));
      if (historyItem) {
        targetVideoId = historyItem.videoId;
        actualQuery = query.replace(match[0], "").trim();
      } else {
        setChatHistory((prev) => [...prev, { role: "user", content: query }, { role: "assistant", content: `"${match[1]}" adında geçmiş bir video bulunamadı.` }]);
        setQuery("");
        return;
      }
    }

    if (!targetVideoId) {
      setChatHistory((prev) => [...prev, { role: "assistant", content: "Lütfen önce bir video yükleyin veya geçmişten bir video referans (ör: @\"video_adi.mp4\") verin." }]);
      setQuery("");
      return;
    }

    const userMsg = { role: "user", content: query };
    const newHistory = [...chatHistory, userMsg];
    setChatHistory(newHistory);
    setQuery("");
    setIsTyping(true);
    try {
      const res = await fetch("http://localhost:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ video_id: targetVideoId, query: actualQuery }),
      });
      
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        setChatHistory((prev) => [...prev, { role: "assistant", content: `Hata: ${errData.detail || "Sunucuya ulaşılamadı veya video bulunamadı."}` }]);
        return;
      }
      
      const data = await res.json();
      const updatedHistory = [...newHistory, { role: "assistant", content: data.answer || "Cevap üretilemedi." }];
      setChatHistory(updatedHistory);
      // Save chat history to local storage
      localStorage.setItem(`visionrag_chat_${targetVideoId}`, JSON.stringify(updatedHistory));
    } catch {
      setChatHistory((prev) => [...prev, { role: "assistant", content: "Sunucuya bağlanılamadı. Backend'in çalıştığından emin olun." }]);
    } finally { setIsTyping(false); }
  };

  const formatBytes = (bytes: number) => {
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  };

  const formatTime = (seconds: number | null) => {
    if (seconds === null) return "";
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    if (m > 0) return `${m}dk ${s}sn`;
    return `${s}sn`;
  };

  const seekTo = (seconds: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = seconds;
      videoRef.current.play();
    }
  };

  const saveSettings = async () => {
    try {
      await fetch("http://localhost:8000/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          provider: provider, 
          openai_api_key: openaiApiKey,
          gemini_api_key: geminiApiKey,
          groq_api_key: groqApiKey
        }),
      });
      localStorage.setItem("visionrag_extraction_mode", extractionMode);
      setShowSettings(false);
    } catch (e) {
      console.error("Failed to save settings", e);
    }
  };

  /* Parse AI message and make timestamps clickable */
  const renderMessageWithTimestamps = (text: string) => {
    if (!text) return null;
    
    // Match patterns: "[5s]", "10 seconds", "10. saniye", "1:25"
    const regex = /\[(\d+)s\]|(\d{1,2}:\d{2})|(\d+)\s*(?:seconds?|saniye(?:de|sinde|si)?|sn|s\b)/gi;
    const parts: (string | React.ReactElement)[] = [];
    let lastIndex = 0;
    let match;

    while ((match = regex.exec(text)) !== null) {
      // Add text before match
      if (match.index > lastIndex) {
        parts.push(text.slice(lastIndex, match.index));
      }

      let totalSeconds: number;
      let displayString = match[0];
      if (match[1]) {
        // "[5s]" format
        totalSeconds = parseInt(match[1], 10);
        displayString = `${totalSeconds} sn`;
      } else if (match[2]) {
        // "1:25" format
        const [min, sec] = match[2].split(":").map(Number);
        totalSeconds = min * 60 + sec;
        displayString = match[2];
      } else {
        totalSeconds = parseInt(match[3], 10);
        displayString = `${totalSeconds} sn`;
      }

      parts.push(
        <button 
          key={match.index} 
          onClick={() => seekTo(totalSeconds)} 
          style={{ 
            background: "var(--bg-tertiary)", border: "1px solid var(--border)", 
            color: "var(--accent)", padding: "2px 8px", borderRadius: 6, 
            cursor: "pointer", fontSize: 13, fontWeight: 600, display: "inline-flex",
            alignItems: "center", gap: 4, margin: "0 4px"
          }}
        >
          <span style={{ fontSize: 10 }}>▶</span> {displayString}
        </button>
      );
      lastIndex = regex.lastIndex;
    }

    if (lastIndex < text.length) {
      parts.push(text.slice(lastIndex));
    }

    return parts.length > 0 ? parts : text;
  };

  const loadTranscript = async () => {
    if (!videoId) return;
    setIsLoadingTranscript(true);
    setShowTranscript(true);
    try {
      const res = await fetch(`http://localhost:8000/transcript/${videoId}`);
      if (res.ok) {
        const data = await res.json();
        setTranscriptData(data.transcript || []);
      }
    } catch (err) {
      console.error("Failed to fetch transcript:", err);
    } finally {
      setIsLoadingTranscript(false);
    }
  };

  /* ─── Steps data ─── */
  const steps = [
    { icon: <UploadCloudIcon />, num: "01", title: "Video Yükle", desc: "MP4, AVI, MOV formatlarını sürükle bırak" },
    { icon: <EyeIcon />, num: "02", title: "AI Analiz", desc: "Her kare LLaVA modeli ile incelenir" },
    { icon: <SearchIcon />, num: "03", title: "Soru Sor", desc: "Doğal dille aradığını bul" },
  ];

  return (
    <div className="app-shell">

      {/* ═══ HEADER ═══ */}
      <header className="app-header">
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div className="logo-mark">V</div>
          <div className="logo-text">Vision<span>RAG</span></div>
          <div className="header-divider" />
          <p className="header-subtitle">AI Video Search Engine</p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div className="tech-badges">
            <span className="tech-badge" style={{ borderColor: activeModels.llava ? "var(--success)" : "var(--border-subtle)", color: activeModels.llava ? "var(--success)" : "var(--text-secondary)" }}>
              {activeModels.llava && <span style={{ marginRight: 4 }}>●</span>} LLaVA
            </span>
            <span className="tech-badge" style={{ borderColor: activeModels["llama3.1"] ? "var(--success)" : "var(--border-subtle)", color: activeModels["llama3.1"] ? "var(--success)" : "var(--text-secondary)" }}>
              {activeModels["llama3.1"] && <span style={{ marginRight: 4 }}>●</span>} Llama 3.1
            </span>
            <span className="tech-badge">ChromaDB</span>
          </div>
        </div>
      </header>

      {/* ═══ BODY ═══ */}
      <div className="app-body">
      
        {/* ─── LEFT: SIDEBAR (HISTORY) ─── */}
        <div className={`panel-sidebar ${isSidebarOpen ? "" : "closed"}`}>
          <div className="sidebar-header" style={{ display: "flex", flexDirection: isSidebarOpen ? "row" : "column", gap: "8px", alignItems: "center" }}>
            <button 
              className="sidebar-toggle-btn"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              title="Geçmişi Gizle/Göster"
              style={{ flexShrink: 0 }}
            >
              <MenuIcon />
            </button>
            <button className="new-chat-btn" onClick={() => {
              setVideoFile(null); setVideoUrl(null); setVideoId(null);
              setStatus("idle"); setChatHistory([]);
            }} style={{ padding: isSidebarOpen ? "10px 14px" : "8px", display: "flex", justifyContent: "center" }}>
              <PlusIcon /> <span className="new-chat-text">Yeni Sohbet</span>
            </button>
          </div>
          
          <div className="sidebar-list">
            <div className="sidebar-section-title" style={{ padding: "8px 12px", fontSize: 11, fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 0.5 }}>
              Geçmiş Videolar
            </div>
          {/* History Item Search */}
          {history.length > 0 && (
            <div style={{ padding: "0 16px 12px" }}>
              <input 
                type="text" 
                placeholder="Geçmişte ara..." 
                value={historySearch}
                onChange={(e) => setHistorySearch(e.target.value)}
                style={{ 
                  width: "100%", padding: "8px 12px", borderRadius: 8, 
                  background: "var(--bg-tertiary)", border: "1px solid var(--border)", 
                  color: "var(--text-primary)", fontSize: 12 
                }}
              />
            </div>
          )}

          <div style={{ flex: 1, overflowY: "auto", padding: "0 16px" }}>
            {history.length === 0 ? (
              <div style={{ padding: 16, textAlign: "center", color: "var(--text-muted)", fontSize: 13 }}>
                Henüz geçmiş bulunmuyor.
              </div>
            ) : (
              history
                .filter(item => item.filename.toLowerCase().includes(historySearch.toLowerCase()))
                .map((item) => (
                <div 
                  key={item.videoId} 
                  className={`sidebar-item ${videoId === item.videoId ? "active" : ""}`}
                  onClick={() => {
                    setVideoId(item.videoId);
                    // Fetch the video from the backend static mount
                    setVideoUrl(`http://localhost:8000/uploads/${item.videoId}_${item.filename}`);
                    setStatus("completed");
                    // Load chat history if exists
                    const savedChats = localStorage.getItem(`visionrag_chat_${item.videoId}`);
                    if (savedChats) {
                      setChatHistory(JSON.parse(savedChats));
                    } else {
                      setChatHistory([]);
                    }
                  }}
                >
                  <div className="sidebar-item-icon"><MessageSquareIcon /></div>
                  <div className="sidebar-item-text" title={item.filename} style={{ flex: 1 }}>{item.filename}</div>
                  <button 
                    className="delete-chat-btn" 
                    title="Sohbeti Sil" 
                    onClick={(e) => deleteChat(item.videoId, e)}
                  >
                    <TrashIcon />
                  </button>
                </div>
              ))
            )}
          </div>
          </div>
          
          <div style={{ padding: 16, borderTop: "1px solid var(--border-subtle)" }}>
            <div className="sidebar-item" style={{ padding: "8px 12px" }} onClick={() => setShowSettings(true)}>
              <div className="sidebar-item-icon"><SettingsIcon /></div>
              <div className="sidebar-item-text">Ayarlar</div>
            </div>
          </div>
        </div>

        {/* ─── MIDDLE: VIDEO PANEL ─── */}
        <div className="panel-video">
          {/* Subtle dot grid pattern */}
          <div className="dot-grid" />
          
          <div className="video-area">
            <input type="file" accept="video/*" ref={fileInputRef} onChange={handleFileChange} style={{ display: "none" }} />

            {/* Idle — Upload Zone + Steps */}
            {status === "idle" && (
              <>
                {/* Hero mini text */}
                <div style={{ textAlign: "center", marginBottom: 32 }}>
                  <h2 className="video-title">
                    Videoyu Yükle,<br /><span>Yapay Zekâ Anlasın</span>
                  </h2>
                  <p style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 8, lineHeight: 1.6 }}>
                    Tamamen internetsiz. Verileriniz cihazınızdan çıkmaz.
                  </p>
                </div>

                <div
                  className={`upload-dropzone ${isDragging ? "dragging" : ""}`}
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                >
                  <div className="upload-icon-wrap">
                    <UploadCloudIcon />
                  </div>
                  <p style={{ fontSize: 14, fontWeight: 500, color: "var(--text-secondary)", marginBottom: 4 }}>
                    Videoyu sürükleyin veya tıklayarak seçin
                  </p>
                  <p style={{ fontSize: 12, color: "var(--text-muted)" }}>
                    MP4, AVI, MOV, MKV — Maks. 2GB
                  </p>
                </div>

                {/* Steps */}
                <div className="steps-row">
                  {steps.map((s, i) => (
                    <React.Fragment key={i}>
                      <div className="step-card">
                        <div className="step-num">{s.num}</div>
                        <div className="step-icon">{s.icon}</div>
                        <p className="step-title">{s.title}</p>
                        <p className="step-desc">{s.desc}</p>
                      </div>
                      {i < steps.length - 1 && <div className="step-connector" />}
                    </React.Fragment>
                  ))}
                </div>

                {/* Tech footer */}
                <div className="video-panel-footer">
                  <div className="footer-item">
                    <CpuIcon />
                    <span>GPU Hızlandırmalı</span>
                  </div>
                  <div className="footer-sep" />
                  <div className="footer-item">
                    <ShieldIcon />
                    <span>%100 Gizli</span>
                  </div>
                  <div className="footer-sep" />
                  <div className="footer-item">
                    <LayersIcon />
                    <span>RAG Mimarisi</span>
                  </div>
                </div>
              </>
            )}

            {/* Uploading */}
            {status === "uploading" && videoUrl && (
              <div className="video-player-wrap" style={{ position: "relative" }}>
                <video src={videoUrl} style={{ opacity: 0.3 }} />
                <div className="processing-overlay">
                  <div className="spinner-ring" />
                  <p style={{ fontSize: 14, color: "var(--text-secondary)", marginTop: 16 }}>Yükleniyor…</p>
                </div>
              </div>
            )}

            {/* Processing */}
            {status === "processing" && videoUrl && (
              <>
                <div className="video-player-wrap" style={{ position: "relative" }}>
                  <video src={videoUrl} style={{ opacity: 0.3 }} />
                  <div className="processing-overlay">
                    <div className="processing-pulse-ring" />
                    <p style={{ fontSize: 16, fontWeight: 600, color: "var(--text-primary)", marginTop: 20 }}>
                      AI Analiz Ediyor
                    </p>
                    <p style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 8, maxWidth: 300, textAlign: "center", lineHeight: 1.6 }}>
                      Her kare yapay zekâ tarafından detaylıca inceleniyor ve veritabanına kaydediliyor.
                    </p>
                    <div className="progress-track" style={{ marginTop: 20, width: 200, height: 4, background: "var(--bg-tertiary)", borderRadius: 4, overflow: "hidden" }}>
                      <div className="progress-fill" style={{ width: `${progress}%`, height: "100%", background: "var(--accent)", transition: "width 0.5s ease" }} />
                    </div>
                    {estTime !== null && (
                      <p style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 12 }}>
                        Tahmini kalan süre: <span style={{ color: "var(--text-secondary)", fontWeight: 500 }}>{formatTime(estTime)}</span>
                      </p>
                    )}
                  </div>
                </div>
                {videoFile && (
                  <div className="video-info-bar">
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <FilmIcon />
                      <span style={{ fontSize: 13, color: "var(--text-secondary)" }}>{videoFile.name}</span>
                    </div>
                    <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{formatBytes(videoFile.size)}</span>
                  </div>
                )}
              </>
            )}

            {/* Completed */}
            {status === "completed" && videoUrl && (
              <>
                <div className="video-player-wrap">
                  <video ref={videoRef} src={videoUrl} controls />
                </div>
                {(videoFile || videoId) && (
                  <div className="video-info-bar" style={{ justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ color: "var(--success)" }}><CheckCircleIcon /></span>
                      <span style={{ fontSize: 13, color: "var(--text-secondary)" }}>
                        {videoFile ? videoFile.name : (history.find(h => h.videoId === videoId)?.filename || "Video")}
                      </span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <button 
                        onClick={loadTranscript}
                        style={{ 
                          background: "var(--bg-elevated)", border: "1px solid var(--border)", 
                          color: "var(--text-secondary)", fontSize: 12, padding: "4px 10px", 
                          borderRadius: 6, cursor: "pointer" 
                        }}
                      >
                        Transcript Gör
                      </button>
                      <div className="completed-badge">
                        <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--success)" }} />
                        Analiz tamamlandı
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Error */}
            {status === "error" && (
              <div className="upload-dropzone" onClick={() => { setStatus("idle"); setVideoUrl(null); }} style={{ borderColor: "#ef444450" }}>
                <p style={{ fontSize: 14, color: "#ef4444", marginBottom: 8 }}>Bir hata oluştu</p>
                <p style={{ fontSize: 12, color: "var(--text-muted)" }}>Tekrar denemek için tıklayın</p>
              </div>
            )}
          </div>
        </div>

        {/* ─── RIGHT: CHAT PANEL ─── */}
        <div className="panel-chat">
          {/* Chat Header */}
          <div className="chat-header">
            <div className="chat-header-icon">
              <SparkleIcon />
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>VisionRAG Asistan</p>
              <p style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 1 }}>
                {status === "completed" ? "Hazır — Soru sorabilirsiniz" : status === "processing" ? "Video analiz ediliyor…" : "Video yüklenmeyi bekliyor"}
              </p>
            </div>
            {status === "completed" && (
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                {chatHistory.length > 0 && (
                  <button 
                    onClick={() => {
                      if (videoId) {
                        setChatHistory([]);
                        localStorage.removeItem(`visionrag_chat_${videoId}`);
                      }
                    }}
                    title="Sohbeti Temizle"
                    style={{ background: "transparent", border: "1px solid var(--border)", padding: "4px 8px", borderRadius: 6, color: "var(--text-muted)", cursor: "pointer", display: "flex", alignItems: "center" }}
                  >
                    <TrashIcon />
                  </button>
                )}
                <div className="chat-model-tag">llama3.1</div>
              </div>
            )}
          </div>

          {/* Messages */}
          <div className="chat-messages">
            {chatHistory.length === 0 ? (
              <div className="chat-empty">
                <div className="chat-empty-icon-simple">
                  <SparkleIcon />
                </div>

                <p style={{ fontSize: 16, fontWeight: 600, color: "var(--text-primary)", marginBottom: 8 }}>
                  Video Hakkında Sor
                </p>
                <p style={{ fontSize: 13, color: "var(--text-muted)", lineHeight: 1.6, maxWidth: 300 }}>
                  {status === "completed"
                    ? "Video başarıyla analiz edildi. Nesneler, olaylar ve sahneler hakkında istediğinizi sorun."
                    : "Bir video yükledikten ve analiz tamamlandıktan sonra sorularınızı buradan sorabilirsiniz."}
                </p>

                {status === "completed" && (
                  <div className="prompt-grid">
                    {[
                      { emoji: "🎬", text: "Videoda neler oluyor?" },
                      { emoji: "👤", text: "Kaçıncı saniyede kişi var?" },
                      { emoji: "📝", text: "Tüm sahneleri özetle" },
                      { emoji: "🔍", text: "Nesneleri listele" },
                    ].map((s, i) => (
                      <button key={i} className="prompt-chip" onClick={() => setQuery(s.text)}>
                        <span className="prompt-emoji">{s.emoji}</span>
                        {s.text}
                      </button>
                    ))}
                  </div>
                )}

                {status !== "completed" && (
                  <div className="chat-capabilities">
                    <p className="cap-title">Neler sorabilirsiniz?</p>
                    {[
                      "Belirli bir nesneyi veya kişiyi arayın",
                      "Sahnelerin özetini isteyin",
                      "Belirli bir zaman aralığını sorgulayın",
                      "Türkçe veya İngilizce sorun",
                    ].map((c, i) => (
                      <div key={i} className="cap-item">
                        <div className="cap-dot" />
                        <span>{c}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              chatHistory.map((msg, idx) => (
                <div key={idx} className={`msg-row ${msg.role === "user" ? "user" : "ai"}`}>
                  {msg.role === "assistant" && (
                    <div className="msg-label-row">
                      <div className="msg-avatar ai-avatar"><SparkleIcon /></div>
                      <span className="msg-label" style={{ color: "var(--accent)" }}>VisionRAG</span>
                    </div>
                  )}
                  {msg.role === "user" && (
                    <div className="msg-label-row" style={{ justifyContent: "flex-end" }}>
                      <span className="msg-label" style={{ color: "var(--text-muted)" }}>Sen</span>
                    </div>
                  )}
                  <div className="msg-bubble">
                    {msg.role === "assistant" ? renderMessageWithTimestamps(msg.content) : msg.content}
                  </div>
                </div>
              ))
            )}

            {isTyping && (
              <div className="msg-row ai">
                <div className="msg-label-row">
                  <div className="msg-avatar ai-avatar"><SparkleIcon /></div>
                  <span className="msg-label" style={{ color: "var(--accent)" }}>VisionRAG</span>
                </div>
                <div className="typing-wrap">
                  <div className="typing-circle" />
                  <div className="typing-circle" />
                  <div className="typing-circle" />
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input */}
          <div className="chat-input-area">
            <div className="chat-input-wrap" style={{ position: "relative" }}>
              {showMentionMenu && history.length > 0 && (
                <div style={{
                  position: "absolute", bottom: "100%", left: 0, 
                  background: "var(--bg-elevated)", border: "1px solid var(--border)",
                  borderRadius: 12, padding: 8, marginBottom: 8, width: 300,
                  boxShadow: "0 10px 25px rgba(0,0,0,0.5)", zIndex: 10
                }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: "var(--text-muted)", marginBottom: 8, padding: "0 8px" }}>VİDEO REFERANSI</div>
                  {history
                    .filter(h => h.filename.toLowerCase().includes(mentionFilter))
                    .slice(0, 5)
                    .map(h => (
                      <div 
                        key={h.videoId}
                        onClick={() => {
                          const lastAt = query.lastIndexOf('@');
                          const newQuery = query.slice(0, lastAt) + '@' + h.filename + ' ';
                          setQuery(newQuery);
                          setShowMentionMenu(false);
                          if (inputRef.current) inputRef.current.focus();
                        }}
                        style={{ padding: "8px 12px", borderRadius: 8, cursor: "pointer", fontSize: 13, color: "var(--text-primary)", display: "flex", alignItems: "center" }}
                        onMouseEnter={(e) => e.currentTarget.style.background = "var(--bg-tertiary)"}
                        onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                      >
                        <FilmIcon /> <span style={{marginLeft: 8}}>{h.filename}</span>
                      </div>
                    ))
                  }
                  {history.filter(h => h.filename.toLowerCase().includes(mentionFilter)).length === 0 && (
                    <div style={{ padding: "8px", fontSize: 12, color: "var(--text-muted)" }}>Eşleşen video bulunamadı</div>
                  )}
                </div>
              )}
              <input 
                ref={inputRef}
                type="text" 
                value={query}
                onChange={(e) => {
                  const val = e.target.value;
                  setQuery(val);
                  
                  // Check if user is typing a mention
                  const lastAt = val.lastIndexOf('@');
                  if (lastAt !== -1) {
                    const afterAt = val.slice(lastAt + 1);
                    if (!afterAt.includes(' ')) {
                      setShowMentionMenu(true);
                      setMentionFilter(afterAt.toLowerCase());
                      return;
                    }
                  }
                  setShowMentionMenu(false);
                }}
                onKeyDown={(e) => e.key === "Enter" && handleChat()}
                placeholder="Bir soru yazın veya @'video_adi' ile geçmişte arayın..."
              />
              <button className="send-btn" onClick={handleChat} disabled={!query.trim()}>
                <SendIcon />
              </button>
            </div>
            <p className="input-hint">VisionRAG tamamen yerel çalışır. Verileriniz internete gönderilmez.</p>
          </div>
        </div>

        {/* Transcript Modal */}
        {showTranscript && (
          <div style={{
            position: "fixed", inset: 0, zIndex: 9999,
            background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)",
            display: "flex", alignItems: "center", justifyContent: "center", padding: 24
          }} onClick={() => setShowTranscript(false)}>
            <div style={{
              background: "var(--bg-secondary)", border: "1px solid var(--border)",
              borderRadius: 16, width: "100%", maxWidth: 600, maxHeight: "80vh",
              display: "flex", flexDirection: "column", overflow: "hidden",
              boxShadow: "0 20px 40px rgba(0,0,0,0.4)"
            }} onClick={e => e.stopPropagation()}>
              <div style={{ padding: "16px 24px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h3 style={{ fontSize: 16, fontWeight: 600, color: "var(--text-primary)" }}>Video Transcript (Raw AI Verisi)</h3>
                <button onClick={() => setShowTranscript(false)} style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", fontSize: 20 }}>&times;</button>
              </div>
              <div style={{ flex: 1, overflowY: "auto", padding: 24 }}>
                {isLoadingTranscript ? (
                  <div style={{ textAlign: "center", color: "var(--text-muted)", padding: 40 }}>Yükleniyor...</div>
                ) : transcriptData.length === 0 ? (
                  <div style={{ textAlign: "center", color: "var(--text-muted)", padding: 40 }}>Bu video için analiz verisi bulunamadı. LLaVA modeli düzgün çalışmamış olabilir.</div>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    {transcriptData.map((t, idx) => (
                      <div key={idx} style={{ background: "var(--bg-tertiary)", padding: 16, borderRadius: 12, border: "1px solid var(--border-subtle)" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                          <span style={{ fontSize: 13, fontWeight: 600, color: "var(--accent)" }}>Sahne {idx + 1}</span>
                          <span style={{ fontSize: 12, color: "var(--text-muted)", fontFamily: "monospace" }}>▶ {t.timestamp_sec}s</span>
                        </div>
                        <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6 }}>
                          {t.description}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
        {/* Settings Modal */}
        {showSettings && (
          <div className="modal-overlay" onClick={() => setShowSettings(false)}>
            <div className="modal-content" style={{ maxWidth: 400 }} onClick={e => e.stopPropagation()}>
              <div className="modal-header">
                <h2 className="modal-title"><SettingsIcon /> Ayarlar</h2>
                <button className="modal-close" onClick={() => setShowSettings(false)}>×</button>
              </div>
              <div className="modal-body">
                <p style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 16 }}>
                  VisionRAG tamamen yerel (local) çalışır.
                </p>
                
                <div style={{ marginBottom: 16 }}>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--text-muted)", marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.5 }}>
                    Frame (Kare) Çıkarma Modu
                  </label>
                  
                  <input 
                    type="range" 
                    min="1" 
                    max="6" 
                    step="1" 
                    value={extractionMode === "dynamic" ? 6 : extractionMode} 
                    onChange={(e) => {
                      const val = parseInt(e.target.value);
                      if (val === 6) setExtractionMode("dynamic");
                      else setExtractionMode(val.toString());
                    }}
                    style={{ width: "100%", accentColor: "var(--accent)", cursor: "pointer" }}
                  />
                  
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--text-secondary)", marginTop: 8 }}>
                    <span>1sn</span>
                    <span>2sn</span>
                    <span>3sn</span>
                    <span>4sn</span>
                    <span>5sn</span>
                    <span style={{ color: extractionMode === "dynamic" ? "var(--accent)" : "inherit", fontWeight: extractionMode === "dynamic" ? 600 : 400 }}>Dinamik</span>
                  </div>
                  <p style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 8, lineHeight: 1.4 }}>
                    {extractionMode === "dynamic" 
                      ? "Sahne değişimlerini algılar ve sadece yeni sahneleri kaydeder. (Önerilen)" 
                      : `Her ${extractionMode} saniyede 1 kareyi zorunlu olarak kaydeder. (Daha detaylı ama daha yavaş)`}
                  </p>
                </div>

                <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, marginTop: 24 }}>
                  <button onClick={() => setShowSettings(false)} style={{ padding: "10px 16px", borderRadius: 8, border: "none", background: "transparent", color: "var(--text-secondary)", cursor: "pointer", fontSize: 14, fontWeight: 500 }}>
                    İptal
                  </button>
                  <button onClick={saveSettings} style={{ padding: "10px 20px", borderRadius: 8, border: "none", background: "var(--accent)", color: "#fff", cursor: "pointer", fontSize: 14, fontWeight: 500 }}>
                    Kaydet
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
