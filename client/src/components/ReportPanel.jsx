import React, { useState } from "react";

const COLORS = {
  surface: "#131314",
  surfaceCard: "#101112",
  surfacePanel: "#111214",
  surfaceContainer: "#201f21",
  surfaceContainerHigh: "#2a2a2b",
  divider: "#232426",
  outlineVariant: "#454655",
  onSurface: "#e5e2e3",
  textMuted: "#9A9DA3",
  primary: "#bec2ff",
  error: "#ffb4ab",
  errorContainer: "#93000a",
  secondary: "#50d8e9",
  tertiary: "#ffb68a",
  tertiaryContainer: "#c28259",
};

const StatCard = ({ label, value, accent }) => (
  <div
    className="flex flex-col justify-center p-3 inner-glow"
    style={{
      background: COLORS.surfaceCard,
      border: `1px solid ${COLORS.divider}`,
      borderRadius: "0.25rem",
    }}
  >
    <div
      style={{ fontFamily: "Inter", fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", color: COLORS.textMuted, textTransform: "uppercase", marginBottom: "4px" }}
    >
      {label}
    </div>
    <div
      style={{ fontFamily: "Manrope", fontSize: "20px", fontWeight: 800, letterSpacing: "-0.04em", color: accent || COLORS.onSurface, lineHeight: 1.1 }}
    >
      {value}
    </div>
  </div>
);

const LogItem = ({ dotColor, dotGlow, title, location, description, badge, badgeColor, badgeBg, badgeBorder }) => (
  <div
    className="p-4 cursor-default flex gap-4 items-start transition-all group"
    style={{ borderBottom: `1px solid ${COLORS.divider}` }}
    onMouseEnter={(e) => { e.currentTarget.style.background = COLORS.surfaceContainerHigh; }}
    onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
  >
    <div
      className="mt-1.5 w-2 h-2 rounded-full shrink-0"
      style={{ background: dotColor, boxShadow: `0 0 8px ${dotGlow}` }}
    />
    <div className="flex-1 min-w-0">
      <div className="flex justify-between items-center mb-1 gap-2">
        <div className="text-sm font-bold" style={{ color: COLORS.onSurface, fontFamily: "Inter" }}>{title}</div>
        {location && (
          <div
            style={{ fontFamily: "Inter", fontSize: "10px", fontWeight: 700, letterSpacing: "0.15em", color: COLORS.textMuted, whiteSpace: "nowrap" }}
          >
            {location}
          </div>
        )}
      </div>
      <p className="text-xs leading-relaxed mb-2" style={{ color: COLORS.textMuted, fontFamily: "Inter" }}>{description}</p>
      {badge && (
        <div
          className="inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5"
          style={{
            fontFamily: "Inter",
            fontSize: "10px",
            letterSpacing: "0.12em",
            background: badgeBg,
            color: badgeColor,
            border: `1px solid ${badgeBorder}`,
            borderRadius: "0.125rem",
          }}
        >
          {badge}
        </div>
      )}
    </div>
  </div>
);

const TabButton = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    className="px-4 py-2 text-xs font-bold uppercase tracking-widest transition-colors shrink-0"
    style={{
      fontFamily: "Inter",
      letterSpacing: "0.1em",
      fontSize: "11px",
      borderBottom: active ? `2px solid ${COLORS.primary}` : "2px solid transparent",
      color: active ? COLORS.primary : COLORS.textMuted,
    }}
  >
    {label}
  </button>
);

const ReportPanel = ({ report, isLoading }) => {
  const [activeTab, setActiveTab] = useState("verdict");

  if (isLoading) {
    return (
      <div
        className="flex flex-col h-full items-center justify-center inner-glow"
        style={{ background: COLORS.surfaceCard, border: `1px solid ${COLORS.divider}`, borderRadius: "0.25rem" }}
      >
        <div className="relative flex items-center justify-center mb-6">
          <div
            className="w-16 h-16 rounded-full border-4 animate-spin"
            style={{ borderColor: "rgba(190,194,255,0.15)", borderTopColor: COLORS.primary }}
          />
          <svg className="w-7 h-7 absolute" fill="none" stroke={COLORS.primary} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <div style={{ fontFamily: "Manrope", fontSize: "18px", fontWeight: 700, color: COLORS.onSurface, letterSpacing: "-0.03em" }}>
          Ingesting Buffer
        </div>
        <div className="mt-2 text-xs text-center max-w-xs" style={{ color: COLORS.textMuted, fontFamily: "Inter" }}>
          Measuring perplexity vectors, burstiness patterns, and vocabulary alignment...
        </div>
        <div
          className="mt-5 flex items-center gap-2 px-4 py-2"
          style={{ fontFamily: "Inter", fontSize: "10px", fontWeight: 700, letterSpacing: "0.15em", color: COLORS.primary, background: "rgba(190,194,255,0.05)", border: `1px solid rgba(190,194,255,0.15)`, borderRadius: "0.125rem" }}
        >
          <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
          ANALYSIS IN PROGRESS
        </div>
      </div>
    );
  }

  if (!report) {
    return (
      <div
        className="flex flex-col h-full items-center justify-center inner-glow text-center px-8"
        style={{ background: COLORS.surfaceCard, border: `1px solid ${COLORS.divider}`, borderRadius: "0.25rem" }}
      >
        <div
          className="w-16 h-16 flex items-center justify-center mb-6"
          style={{ background: "rgba(190,194,255,0.05)", border: `1px solid rgba(190,194,255,0.12)`, borderRadius: "0.25rem" }}
        >
          <svg className="w-8 h-8" fill="none" stroke={COLORS.primary} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </div>

        <div style={{ fontFamily: "Manrope", fontSize: "24px", fontWeight: 800, color: COLORS.onSurface, letterSpacing: "-0.04em" }}>
          Analysis Intelligence
        </div>
        <p className="mt-2 text-xs leading-relaxed max-w-xs" style={{ color: COLORS.textMuted, fontFamily: "Inter" }}>
          No forensic session active. Paste an admissions essay on the left and run analysis to initialize the intelligence layer.
        </p>

        <div className="mt-8 grid grid-cols-3 gap-3 w-full max-w-sm">
          {[
            { label: "Perplexity", desc: "Token probability deviation from baseline" },
            { label: "Burstiness", desc: "Sentence length variance score" },
            { label: "Vocab Align", desc: "High-probability cluster matching" },
          ].map((f, i) => (
            <div
              key={i}
              className="p-3 text-center"
              style={{ background: COLORS.surfaceContainer, border: `1px solid ${COLORS.divider}`, borderRadius: "0.25rem" }}
            >
              <div style={{ fontFamily: "Inter", fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", color: COLORS.primary, textTransform: "uppercase" }}>{f.label}</div>
              <div className="mt-1" style={{ fontSize: "10px", color: COLORS.textMuted, fontFamily: "Inter" }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Extract report payload
  const data = report?.data || report;
  const summary = data?.summary || {};
  const basicStats = data?.basic_statistics || {};
  const writingStyle = data?.writing_style || {};
  const languageAnalysis = data?.language_analysis || {};
  const reasons = data?.reasons || [];
  const paragraphAnalysis = data?.paragraph_analysis || {};
  const paragraphSummary = paragraphAnalysis?.summary || {};
  const paragraphDetails = paragraphAnalysis?.details || [];

  const classification = summary?.classification || "Unknown";
  const aiProbability = typeof summary?.ai_probability === "number" ? summary.ai_probability : 0;
  const confidence = summary?.confidence || "Medium";
  const modelName = summary?.model || "Linguistic Feature Detector";
  const processingTime = summary?.processing_time || null;
  const isAi = classification.toLowerCase().includes("ai");
  const isHuman = classification.toLowerCase().includes("human");

  const verdictColor = isAi ? COLORS.error : isHuman ? "#4ade80" : COLORS.tertiary;

  return (
    <div
      className="flex flex-col h-full overflow-hidden inner-glow"
      style={{ background: COLORS.surfaceCard, border: `1px solid ${COLORS.divider}`, borderRadius: "0.25rem" }}
    >
      {/* Panel Tab Navigation */}
      <div
        className="flex items-center border-b px-2 shrink-0"
        style={{ borderColor: COLORS.divider, background: "rgba(17,18,20,0.5)" }}
      >
        <TabButton label="Verdict" active={activeTab === "verdict"} onClick={() => setActiveTab("verdict")} />
        <TabButton label={`Paragraphs (${paragraphDetails.length})`} active={activeTab === "paragraphs"} onClick={() => setActiveTab("paragraphs")} />
        <TabButton label="Metrics" active={activeTab === "metrics"} onClick={() => setActiveTab("metrics")} />
        <TabButton label="POS" active={activeTab === "pos"} onClick={() => setActiveTab("pos")} />
        <div
          className="ml-auto px-3 flex items-center gap-2"
          style={{ fontFamily: "Inter", fontSize: "10px", fontWeight: 700, letterSpacing: "0.15em", color: COLORS.primary }}
        >
          <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
          {processingTime ? `${processingTime}ms` : "SESSION ACTIVE"}
        </div>
      </div>

      {/* Tab: VERDICT */}
      {activeTab === "verdict" && (
        <div className="flex-1 overflow-y-auto">
          {/* Hero Score Area */}
          <div className="p-6 grid grid-cols-3 gap-4 border-b" style={{ borderColor: COLORS.divider }}>
            <div
              className="col-span-2 relative overflow-hidden p-5 inner-glow"
              style={{ background: "#0e0e0f", border: `1px solid ${COLORS.divider}`, borderRadius: "0.25rem" }}
            >
              <div
                className="absolute top-0 right-0 w-32 h-32 blur-3xl rounded-full -mr-16 -mt-16 pointer-events-none"
                style={{ background: isAi ? "rgba(255,180,171,0.08)" : "rgba(74,222,128,0.06)" }}
              />
              <div
                style={{ fontFamily: "Inter", fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", color: COLORS.textMuted, textTransform: "uppercase", marginBottom: "8px" }}
              >
                AI Generation Probability
              </div>
              <div className="flex items-baseline gap-2">
                <span style={{ fontFamily: "Manrope", fontSize: "64px", fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 1, color: verdictColor }}>
                  {aiProbability}
                </span>
                <span style={{ fontFamily: "Manrope", fontSize: "24px", fontWeight: 700, color: COLORS.textMuted }}>%</span>
              </div>
              <div className="mt-4 flex items-center gap-2">
                <span
                  className="px-2 py-0.5 text-xs font-bold uppercase"
                  style={{
                    fontFamily: "Inter",
                    letterSpacing: "0.12em",
                    fontSize: "10px",
                    background: isAi ? COLORS.errorContainer : "rgba(74,222,128,0.15)",
                    color: isAi ? "#ffdad6" : "#4ade80",
                    borderRadius: "0.125rem",
                  }}
                >
                  {isAi ? "CRITICAL FLAG" : isHuman ? "HUMAN SIGNAL" : "MIXED SIGNAL"}
                </span>
                <span style={{ fontFamily: "Inter", fontSize: "10px", fontWeight: 700, letterSpacing: "0.1em", color: COLORS.textMuted }}>
                  THRESHOLD: 70.0%
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div
                className="flex-1 p-4 flex flex-col justify-center inner-glow"
                style={{ background: "#0e0e0f", border: `1px solid ${COLORS.divider}`, borderRadius: "0.25rem" }}
              >
                <div style={{ fontFamily: "Inter", fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", color: COLORS.textMuted, textTransform: "uppercase", marginBottom: "6px" }}>
                  Confidence
                </div>
                <div style={{ fontFamily: "Manrope", fontSize: "18px", fontWeight: 700, color: COLORS.onSurface, letterSpacing: "-0.03em" }}>{confidence}</div>
                <div
                  className="w-full mt-2 rounded-full overflow-hidden"
                  style={{ height: "3px", background: COLORS.surfaceContainerHigh }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: confidence === "High" ? "90%" : confidence === "Medium" ? "60%" : "35%",
                      background: COLORS.primary,
                    }}
                  />
                </div>
              </div>
              <div
                className="flex-1 p-4 flex flex-col justify-center inner-glow"
                style={{ background: "#0e0e0f", border: `1px solid ${COLORS.divider}`, borderRadius: "0.25rem" }}
              >
                <div style={{ fontFamily: "Inter", fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", color: COLORS.textMuted, textTransform: "uppercase", marginBottom: "6px" }}>
                  Model
                </div>
                <div className="text-xs leading-snug" style={{ color: COLORS.onSurface, fontFamily: "Inter" }}>{modelName}</div>
              </div>
            </div>
          </div>

          {/* Reasoning Log */}
          <div
            className="px-5 py-3 border-b shrink-0"
            style={{ borderColor: COLORS.divider, background: "rgba(17,18,20,0.3)" }}
          >
            <span style={{ fontFamily: "Inter", fontSize: "10px", fontWeight: 700, letterSpacing: "0.15em", color: COLORS.onSurface, textTransform: "uppercase" }}>
              Reasoning Log
            </span>
          </div>

          <div className="flex flex-col">
            {reasons.length > 0 ? (
              reasons.map((r, i) => (
                <LogItem
                  key={i}
                  dotColor={i % 3 === 0 ? COLORS.error : i % 3 === 1 ? COLORS.tertiary : COLORS.secondary}
                  dotGlow={i % 3 === 0 ? "rgba(255,180,171,0.5)" : i % 3 === 1 ? "rgba(255,182,138,0.5)" : "rgba(80,216,233,0.5)"}
                  title={`Signal ${i + 1}: ${r}`}
                  location="DOCUMENT WIDE"
                  description={r}
                  badge={i % 3 === 0 ? "STATISTICAL ANOMALY" : i % 3 === 1 ? "STRUCTURAL RIGIDITY" : "VOCABULARY ALIGNMENT"}
                  badgeColor={i % 3 === 0 ? COLORS.error : i % 3 === 1 ? COLORS.tertiary : COLORS.secondary}
                  badgeBg={i % 3 === 0 ? "rgba(255,180,171,0.08)" : i % 3 === 1 ? "rgba(255,182,138,0.08)" : "rgba(80,216,233,0.08)"}
                  badgeBorder={i % 3 === 0 ? "rgba(255,180,171,0.2)" : i % 3 === 1 ? "rgba(255,182,138,0.2)" : "rgba(80,216,233,0.2)"}
                />
              ))
            ) : (
              <div className="p-6 text-center" style={{ color: COLORS.textMuted, fontFamily: "Inter", fontSize: "12px" }}>
                No reasoning signals available for this document.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab: PARAGRAPHS */}
      {activeTab === "paragraphs" && (
        <div className="flex-1 overflow-y-auto">
          {/* Paragraph Summary Row */}
          <div className="p-4 grid grid-cols-4 gap-3 border-b" style={{ borderColor: COLORS.divider }}>
            <StatCard label="Total" value={paragraphSummary.total_paragraphs ?? 0} />
            <StatCard label="Human" value={paragraphSummary.likely_human ?? 0} accent="#4ade80" />
            <StatCard label="Likely AI" value={paragraphSummary.likely_ai ?? 0} accent={COLORS.error} />
            <StatCard label="AI Ratio" value={`${paragraphSummary.ai_paragraph_percentage ?? 0}%`} accent={COLORS.tertiary} />
          </div>

          {/* Paragraph Detail List */}
          <div className="flex flex-col">
            {paragraphDetails.map((p, idx) => {
              const isPai = p.prediction?.classification?.toLowerCase().includes("ai");
              const pProb = p.prediction?.ai_probability ?? 0;
              const dotColor = isPai ? COLORS.error : "#4ade80";
              const dotGlow = isPai ? "rgba(255,180,171,0.5)" : "rgba(74,222,128,0.5)";
              return (
                <LogItem
                  key={idx}
                  dotColor={dotColor}
                  dotGlow={dotGlow}
                  title={`Paragraph #${p.paragraph}`}
                  location={`${pProb}% AI`}
                  description={`"${p.preview}" — Words: ${p.metrics?.word_count ?? "N/A"} | TTR: ${p.metrics?.vocabulary_diversity ?? "N/A"} | Sentence Var: ${p.metrics?.sentence_length_variation ?? "N/A"}`}
                  badge={isPai ? "LIKELY AI GENERATED" : p.status === "Too short to analyze" ? "TOO SHORT" : "LIKELY HUMAN"}
                  badgeColor={isPai ? COLORS.error : "#4ade80"}
                  badgeBg={isPai ? "rgba(255,180,171,0.08)" : "rgba(74,222,128,0.08)"}
                  badgeBorder={isPai ? "rgba(255,180,171,0.2)" : "rgba(74,222,128,0.2)"}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* Tab: METRICS */}
      {activeTab === "metrics" && (
        <div className="flex-1 overflow-y-auto p-4 grid grid-cols-2 gap-3 content-start">
          <StatCard label="Word Count" value={basicStats.word_count?.toLocaleString() ?? 0} />
          <StatCard label="Sentence Count" value={basicStats.sentence_count ?? 0} />
          <StatCard label="Paragraph Count" value={basicStats.paragraph_count ?? 0} />
          <StatCard label="Character Count" value={basicStats.character_count?.toLocaleString() ?? 0} />
          <StatCard label="Avg Word Length" value={`${basicStats.average_word_length ?? 0} chars`} />
          <StatCard label="Reading Time" value={`${basicStats.reading_time_minutes ?? 0} min`} />
          <div style={{ gridColumn: "span 2" }}>
            <div
              className="p-1"
              style={{ fontFamily: "Inter", fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", color: COLORS.textMuted, textTransform: "uppercase", marginBottom: "8px", marginTop: "8px" }}
            >
              Writing Style Metrics
            </div>
          </div>
          <StatCard label="Vocab Diversity (TTR)" value={writingStyle.vocabulary_diversity ?? "N/A"} accent={COLORS.primary} />
          <StatCard label="Sentence Variance" value={writingStyle.sentence_length_variation ?? "N/A"} accent={COLORS.secondary} />
          <StatCard label="Avg Sentence Length" value={`${writingStyle.average_sentence_length ?? "N/A"} words`} />
          <StatCard label="Lexical Density" value={writingStyle.lexical_density ?? "N/A"} />
          <StatCard label="Unique Words" value={writingStyle.unique_words ?? "N/A"} accent={COLORS.primary} />
          <StatCard label="Content Words" value={writingStyle.content_words ?? "N/A"} />
        </div>
      )}

      {/* Tab: POS */}
      {activeTab === "pos" && (
        <div className="flex-1 overflow-y-auto p-4 grid grid-cols-3 gap-3 content-start">
          <StatCard label="Nouns" value={languageAnalysis.noun_count ?? 0} accent={COLORS.primary} />
          <StatCard label="Verbs" value={languageAnalysis.verb_count ?? 0} accent={COLORS.secondary} />
          <StatCard label="Adjectives" value={languageAnalysis.adjective_count ?? 0} accent={COLORS.tertiary} />
          <StatCard label="Adverbs" value={languageAnalysis.adverb_count ?? 0} accent="#4ade80" />
          <StatCard label="Pronouns" value={languageAnalysis.pronoun_count ?? 0} accent="#f59e0b" />
        </div>
      )}
    </div>
  );
};

export default ReportPanel;
