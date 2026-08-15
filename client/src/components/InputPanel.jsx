import React, { useState, useRef, useEffect } from "react";

const InputPanel = ({ text, setText, onAnalyze, isLoading }) => {
  const [activeTab, setActiveTab] = useState("paste");
  const [dragActive, setDragActive] = useState(false);
  const textareaRef = useRef(null);
  const lineNumbersRef = useRef(null);

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const charCount = text.length;

  // Sync line number scroll with textarea scroll
  const handleScroll = () => {
    if (lineNumbersRef.current && textareaRef.current) {
      lineNumbersRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  const lineCount = Math.max(text.split("\n").length, 10);

  const handleFileUpload = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => setText(e.target.result || "");
    reader.readAsText(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files?.[0]) handleFileUpload(e.dataTransfer.files[0]);
  };

  return (
    <section
      className="flex flex-col overflow-hidden relative"
      style={{
        background: "#101112",
        border: "1px solid #232426",
        boxShadow: "inset 0 1px 0 0 rgba(255,255,255,0.05)",
        borderRadius: "0.25rem",
        height: "100%",
      }}
    >
      {/* Tabs Header */}
      <div
        className="flex items-center border-b px-4 pt-2 shrink-0"
        style={{ borderColor: "#232426", background: "rgba(17,18,20,0.5)" }}
      >
        <button
          onClick={() => setActiveTab("paste")}
          className="px-4 py-2 text-xs font-bold uppercase tracking-widest transition-colors"
          style={{
            borderBottom: activeTab === "paste" ? "2px solid #bec2ff" : "2px solid transparent",
            color: activeTab === "paste" ? "#bec2ff" : "#9A9DA3",
            letterSpacing: "0.1em",
          }}
        >
          Paste Text
        </button>
        <button
          onClick={() => setActiveTab("upload")}
          className="px-4 py-2 text-xs font-bold uppercase tracking-widest transition-colors"
          style={{
            borderBottom: activeTab === "upload" ? "2px solid #bec2ff" : "2px solid transparent",
            color: activeTab === "upload" ? "#bec2ff" : "#9A9DA3",
            letterSpacing: "0.1em",
          }}
        >
          Upload File
        </button>
        <div
          className="ml-auto flex items-center gap-1 text-xs"
          style={{ color: "#9A9DA3", fontFamily: "Inter", fontWeight: 700, letterSpacing: "0.15em", fontSize: "10px" }}
        >
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          .TXT / .DOCX
        </div>
      </div>

      {/* Content Area */}
      {activeTab === "paste" ? (
        <div className="flex-1 flex overflow-hidden" style={{ background: "#0a0a0b" }}>
          {/* Line Numbers */}
          <div
            ref={lineNumbersRef}
            className="w-12 border-r flex flex-col items-end py-4 pr-2 select-none overflow-hidden shrink-0"
            style={{ borderColor: "#232426", background: "#0e0e0f" }}
          >
            {Array.from({ length: lineCount }, (_, i) => (
              <span
                key={i}
                className="block leading-7"
                style={{
                  fontFamily: "Inter",
                  fontSize: "10px",
                  fontWeight: 700,
                  letterSpacing: "0.15em",
                  color: i < 6 ? "rgba(154,157,163,0.4)" : "#9A9DA3",
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
            ))}
          </div>

          {/* Textarea */}
          <textarea
            ref={textareaRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onScroll={handleScroll}
            placeholder="Paste applicant essay or statement here..."
            spellCheck={false}
            className="flex-1 bg-transparent border-none outline-none resize-none p-4 leading-7 editor-area"
            style={{ color: "#e5e2e3", caretColor: "#bec2ff" }}
          />
        </div>
      ) : (
        /* Upload Tab */
        <div
          className="flex-1 flex items-center justify-center p-8"
          onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
        >
          <div
            className="w-full max-w-sm flex flex-col items-center gap-4 p-8 border-2 border-dashed rounded transition-all text-center"
            style={{
              borderColor: dragActive ? "#bec2ff" : "#454655",
              background: dragActive ? "rgba(190,194,255,0.05)" : "transparent",
            }}
          >
            <svg className="w-10 h-10" fill="none" stroke="#9A9DA3" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            <div>
              <p className="text-sm" style={{ color: "#e5e2e3" }}>Drag & drop file here</p>
              <p className="text-xs mt-1" style={{ color: "#9A9DA3" }}>Accepts .txt, .md files</p>
            </div>
            <label
              className="px-4 py-2 text-xs font-bold uppercase tracking-widest cursor-pointer transition-colors"
              style={{
                border: "1px solid #454655",
                borderRadius: "0.125rem",
                background: "#1c1b1d",
                color: "#bec2ff",
                letterSpacing: "0.1em",
              }}
            >
              Browse File
              <input type="file" accept=".txt,.md,.text" onChange={(e) => handleFileUpload(e.target.files[0])} className="hidden" />
            </label>
          </div>
        </div>
      )}

      {/* Editor Footer */}
      <div
        className="px-4 py-3 border-t flex justify-between items-center shrink-0"
        style={{ borderColor: "#232426", background: "rgba(17,18,20,0.5)" }}
      >
        <div
          style={{ fontFamily: "Inter", fontSize: "10px", fontWeight: 700, letterSpacing: "0.15em", color: "#9A9DA3" }}
        >
          WORDS: {wordCount.toLocaleString()} &nbsp;|&nbsp; CHARS: {charCount.toLocaleString()}
        </div>

        <button
          onClick={onAnalyze}
          disabled={isLoading || !text.trim()}
          className="flex items-center gap-2 px-5 py-2 text-sm font-bold transition-all"
          style={{
            fontFamily: "Inter",
            borderRadius: "0.125rem",
            background: isLoading || !text.trim() ? "#1c1b1d" : "#e5e2e3",
            color: isLoading || !text.trim() ? "#454655" : "#131314",
            cursor: isLoading || !text.trim() ? "not-allowed" : "pointer",
          }}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Processing...
            </>
          ) : (
            <>
              Run Analysis
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </>
          )}
        </button>
      </div>
    </section>
  );
};

export default InputPanel;
