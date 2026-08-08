import React, { useState } from "react";
import InputPanel from "./components/InputPanel";
import ReportPanel from "./components/ReportPanel";
import { analyzeText } from "./axios/apiInstance";

const App = () => {
  const [text, setText] = useState("");
  const [report, setReport] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!text.trim()) return;
    setIsLoading(true);
    // Placeholder handler - ready to connect to backend model
    console.log("Analyze requested for input text:", text);
    const res = await analyzeText(text);
    console.log("Response:", res);
    setReport(res);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Navigation Header */}
      <header className="border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </div>
            <div>
              <h1 className="font-bold text-base text-slate-100 tracking-tight flex items-center gap-2">
                VeriText{" "}
                <span className="text-[10px] uppercase bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 px-2 py-0.5 rounded-full font-semibold">
                  AI Admissions Detector
                </span>
              </h1>
              <p className="text-[11px] text-slate-400">
                Statistical Token Predictability & Evidence Inspector
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main 2-Column Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* Left Part: Input Component */}
        <section className="h-full min-h-[550px]">
          <InputPanel
            text={text}
            setText={setText}
            onAnalyze={handleAnalyze}
            isLoading={isLoading}
          />
        </section>

        {/* Right Part: Report Component */}
        <section className="h-full min-h-[550px]">
          <ReportPanel report={report} isLoading={isLoading} />
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-4 text-center text-xs text-slate-500">
        AI Admissions Essay Detector &bull; Clean Component UI
      </footer>
    </div>
  );
};

export default App;
