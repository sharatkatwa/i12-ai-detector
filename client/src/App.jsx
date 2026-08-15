import React, { useState } from "react";
import InputPanel from "./components/InputPanel";
import ReportPanel from "./components/ReportPanel";
import { analyzeText } from "./axios/apiInstance";

const COLORS = {
  divider: "#232426",
  textMuted: "#9A9DA3",
  onSurface: "#e5e2e3",
  primary: "#bec2ff",
  surfaceCard: "#101112",
};

const StatusDot = ({ color, glow }) => (
  <div className="w-2 h-2 rounded-full" style={{ background: color, boxShadow: `0 0 6px ${glow}` }} />
);

const App = () => {
  const [text, setText] = useState("");
  const [report, setReport] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!text.trim()) return;
    setIsLoading(true);
    try {
      const res = await analyzeText(text);
      console.log("Response:", res);
      setReport(res);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="flex flex-col"
      style={{ height: "100vh", background: "#131314", color: COLORS.onSurface, fontFamily: "Inter, sans-serif" }}
    >
      {/* ── Top Nav Bar ── */}
      <header
        className="flex items-center px-4 shrink-0"
        style={{
          height: "48px",
          background: "#101112",
          borderBottom: `1px solid ${COLORS.divider}`,
          boxShadow: "inset 0 1px 0 0 rgba(255,255,255,0.03)",
        }}
      >
        {/* Brand */}
        <div className="flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke={COLORS.primary} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          <span
            style={{
              fontFamily: "Manrope",
              fontWeight: 800,
              fontSize: "14px",
              letterSpacing: "-0.02em",
              color: COLORS.onSurface,
            }}
          >
            VeriText
          </span>
          <span
            style={{
              fontFamily: "Inter",
              fontWeight: 700,
              fontSize: "10px",
              letterSpacing: "0.15em",
              color: COLORS.primary,
              textTransform: "uppercase",
              background: "rgba(190,194,255,0.08)",
              border: "1px solid rgba(190,194,255,0.18)",
              padding: "2px 8px",
              borderRadius: "0.125rem",
            }}
          >
            Forensic AI Inspector
          </span>
        </div>

        <div className="h-5 border-l mx-4" style={{ borderColor: COLORS.divider }} />

        {/* Nav links */}
        <div className="flex items-center gap-1 text-xs" style={{ fontFamily: "Inter", fontWeight: 700, letterSpacing: "0.1em", fontSize: "11px" }}>
          {["Workspace", "Sessions", "History"].map((l, i) => (
            <button
              key={l}
              className="px-3 py-1 transition-colors"
              style={{
                color: i === 0 ? COLORS.onSurface : COLORS.textMuted,
                background: i === 0 ? "rgba(255,255,255,0.04)" : "transparent",
                borderRadius: "0.125rem",
              }}
            >
              {l}
            </button>
          ))}
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Right Status Indicators */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2" style={{ fontFamily: "Inter", fontSize: "10px", fontWeight: 700, letterSpacing: "0.15em", color: COLORS.textMuted }}>
            <StatusDot color="#4ade80" glow="rgba(74,222,128,0.6)" />
            ML SERVICE ONLINE
          </div>
          <div className="h-4 border-l" style={{ borderColor: COLORS.divider }} />
          <div className="flex items-center gap-2" style={{ fontFamily: "Inter", fontSize: "10px", fontWeight: 700, letterSpacing: "0.15em", color: COLORS.textMuted }}>
            <StatusDot color="#4ade80" glow="rgba(74,222,128,0.6)" />
            API CONNECTED
          </div>
        </div>
      </header>

      {/* ── Toolbar / Sub-bar ── */}
      <div
        className="flex items-center px-4 gap-3 shrink-0"
        style={{
          height: "40px",
          background: "#0f1011",
          borderBottom: `1px solid ${COLORS.divider}`,
        }}
      >
        <div
          className="flex items-center gap-1 px-3 h-6 text-xs"
          style={{
            background: "rgba(190,194,255,0.06)",
            border: "1px solid rgba(190,194,255,0.12)",
            borderRadius: "0.125rem",
            fontFamily: "Inter",
            fontWeight: 700,
            fontSize: "10px",
            letterSpacing: "0.1em",
            color: COLORS.primary,
          }}
        >
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          RUN ANALYSIS
        </div>

        <div className="h-4 border-l" style={{ borderColor: COLORS.divider }} />

        {[
          { icon: "M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12", label: "Sort" },
          { icon: "M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12", label: "Export" },
        ].map(({ icon, label }) => (
          <button
            key={label}
            className="flex items-center gap-1.5 px-2 h-6 text-xs transition-opacity hover:opacity-100 opacity-60"
            style={{ fontFamily: "Inter", fontSize: "10px", fontWeight: 700, letterSpacing: "0.1em", color: COLORS.textMuted }}
          >
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={icon} />
            </svg>
            {label}
          </button>
        ))}

        <div className="flex-1" />

        {/* Breadcrumb */}
        <div
          style={{ fontFamily: "Inter", fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", color: COLORS.textMuted }}
        >
          ADMISSIONS &nbsp;/&nbsp; <span style={{ color: COLORS.onSurface }}>ESSAY ANALYSIS</span>
        </div>
      </div>

      {/* ── Main Content: Two Panels ── */}
      <main
        className="flex-1 grid overflow-hidden"
        style={{ gridTemplateColumns: "1fr 1fr", gap: "1px", background: COLORS.divider, minHeight: 0 }}
      >
        {/* Left: Input */}
        <div className="overflow-hidden" style={{ background: "#131314" }}>
          <InputPanel text={text} setText={setText} onAnalyze={handleAnalyze} isLoading={isLoading} />
        </div>
        {/* Right: Report */}
        <div className="overflow-hidden" style={{ background: "#131314" }}>
          <ReportPanel report={report} isLoading={isLoading} />
        </div>
      </main>

      {/* ── Bottom Status Bar ── */}
      <footer
        className="flex items-center gap-4 px-4 shrink-0"
        style={{
          height: "28px",
          background: "#101112",
          borderTop: `1px solid ${COLORS.divider}`,
          fontFamily: "Inter",
          fontSize: "10px",
          fontWeight: 700,
          letterSpacing: "0.12em",
          color: COLORS.textMuted,
        }}
      >
        <span style={{ color: COLORS.primary }}>VeriText v2.0</span>
        <div className="h-3 border-l" style={{ borderColor: COLORS.divider }} />
        <div className="flex items-center gap-1.5">
          <StatusDot color="#4ade80" glow="rgba(74,222,128,0.5)" />
          FastAPI ML Service
        </div>
        <div className="h-3 border-l" style={{ borderColor: COLORS.divider }} />
        <span>Random Forest + RoBERTa Pipeline</span>
        <div className="flex-1" />
        <span>{new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}</span>
      </footer>
    </div>
  );
};

export default App;
