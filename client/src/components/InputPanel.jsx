import React, { useState } from "react";

const InputPanel = ({ text, setText, onAnalyze, isLoading }) => {
  const [dragActive, setDragActive] = useState(false);

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const charCount = text.length;

  const handleFileUpload = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      setText(e.target.result || "");
    };
    reader.readAsText(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  };

  return (
    <div className="flex flex-col h-full bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-2xl p-6 shadow-xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            Essay Input
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Paste your college admissions essay or drop a text file
          </p>
        </div>
        {text && (
          <button
            onClick={() => setText("")}
            className="text-xs text-slate-400 hover:text-rose-400 transition-colors px-2 py-1 rounded-md hover:bg-slate-800"
          >
            Clear Text
          </button>
        )}
      </div>

      {/* File Upload Zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`mb-4 border-2 border-dashed rounded-xl p-4 text-center transition-all ${
          dragActive
            ? "border-indigo-500 bg-indigo-500/10"
            : "border-slate-700/80 hover:border-slate-600 bg-slate-800/40"
        }`}
      >
        <div className="flex items-center justify-center gap-3">
          <svg
            className="w-6 h-6 text-indigo-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
            />
          </svg>
          <div className="text-left text-xs">
            <span className="text-slate-300 font-medium">
              Drag & drop essay file
            </span>{" "}
            or{" "}
            <label className="text-indigo-400 font-semibold cursor-pointer hover:underline">
              browse file
              <input
                type="file"
                accept=".txt,.md,.text"
                onChange={(e) => handleFileUpload(e.target.files[0])}
                className="hidden"
              />
            </label>
          </div>
        </div>
      </div>

      {/* Text Area */}
      <div className="flex-1 flex flex-col min-h-[300px]">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste admissions essay here... (e.g. 'From a young age, I have always been fascinated by the intricate tapestry of computer science...')"
          className="w-full flex-1 p-4 bg-slate-950/60 text-slate-200 placeholder-slate-500 border border-slate-800 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none font-sans text-sm leading-relaxed"
        />

        {/* Counter Footer */}
        <div className="flex items-center justify-between text-xs text-slate-400 mt-3 px-1">
          <div className="flex gap-4">
            <span>
              Words: <strong className="text-slate-200">{wordCount}</strong>
            </span>
            <span>
              Characters:{" "}
              <strong className="text-slate-200">{charCount}</strong>
            </span>
          </div>
          {wordCount > 0 && wordCount < 30 && (
            <span className="text-amber-400 text-[11px]">
              Recommended: 30+ words for better accuracy
            </span>
          )}
        </div>
      </div>

      {/* Submit CTA Button */}
      <button
        onClick={onAnalyze}
        disabled={isLoading || !text.trim()}
        className={`mt-5 w-full py-3.5 px-6 rounded-xl font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-lg ${
          isLoading || !text.trim()
            ? "bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700/50"
            : "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 text-white shadow-indigo-500/25 hover:shadow-indigo-500/40 cursor-pointer active:scale-[0.99]"
        }`}
      >
        {isLoading ? (
          <>
            <svg
              className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            Analyzing Essay Metrics...
          </>
        ) : (
          <>
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            Analyze AI Probability
          </>
        )}
      </button>
    </div>
  );
};

export default InputPanel;
