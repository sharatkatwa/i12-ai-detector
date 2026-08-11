import React, { useState } from "react";

const ReportPanel = ({ report, isLoading }) => {
  const [activeTab, setActiveTab] = useState("paragraphs"); // 'paragraphs' | 'style' | 'stats' | 'language'
  const [expandedParagraph, setExpandedParagraph] = useState(null);

  // 1. Loading State
  if (isLoading) {
    return (
      <div className="flex flex-col h-full bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-2xl p-6 shadow-xl justify-center items-center">
        <div className="relative flex items-center justify-center mb-6">
          <div className="w-16 h-16 rounded-full border-4 border-indigo-500/20 border-t-indigo-500 animate-spin" />
          <svg
            className="w-8 h-8 text-indigo-400 absolute"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 5H7a2 2 0 00-2 2v12a2 2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-slate-200">
          Evaluating Admissions Essay
        </h3>
        <p className="text-xs text-slate-400 mt-2 max-w-sm text-center">
          Running linguistic feature detection, sentence length variation metrics, and paragraph breakdown...
        </p>
      </div>
    );
  }

  // 2. Placeholder State (No report generated yet)
  if (!report) {
    return (
      <div className="flex flex-col h-full bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-2xl p-6 shadow-xl justify-center items-center text-center">
        <div className="w-20 h-20 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-6 shadow-inner">
          <svg
            className="w-10 h-10 text-indigo-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
        </div>

        <h3 className="text-xl font-bold text-slate-100">
          Analysis Report Window
        </h3>
        <p className="text-sm text-slate-400 mt-2 max-w-md leading-relaxed">
          No analysis generated yet. Paste your admissions essay on the left and
          click "Analyze AI Probability" to view the detailed detection report.
        </p>
      </div>
    );
  }

  // Extract payload sections (handles both wrapped in report.data or raw report)
  const data = report?.data || report;

  const summary = data?.summary || {};
  const basicStats = data?.basic_statistics || {};
  const writingStyle = data?.writing_style || {};
  const languageAnalysis = data?.language_analysis || {};
  const reasons = data?.reasons || [];
  const paragraphAnalysis = data?.paragraph_analysis || {};
  const paragraphSummary = paragraphAnalysis?.summary || {};
  const paragraphDetails = paragraphAnalysis?.details || [];

  const classification = summary?.classification || data?.classification || "Unknown";
  const aiProbability = typeof summary?.ai_probability === "number"
    ? summary.ai_probability
    : typeof data?.ai_probability === "number"
    ? data.ai_probability
    : 0;
  const confidence = summary?.confidence || data?.confidence || "Medium";
  const modelName = summary?.model || "Linguistic Feature Detector";
  const processingTime = summary?.processing_time || null;

  const isHuman = classification.toLowerCase().includes("human");
  const isAi = classification.toLowerCase().includes("ai");

  return (
    <div className="flex flex-col h-full bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-2xl p-6 shadow-xl overflow-y-auto max-h-[85vh] space-y-5">
      {/* 1. Top Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <svg
              className="w-5 h-5 text-purple-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              />
            </svg>
            Detection Summary
          </h2>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-[11px] text-slate-400 font-mono">
              Model: {modelName}
            </span>
            {processingTime && (
              <span className="text-[10px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded font-mono">
                {processingTime}s
              </span>
            )}
          </div>
        </div>

        {/* Classification Badge */}
        <div className="flex flex-col items-end gap-1">
          <span
            className={`px-3.5 py-1.5 rounded-xl font-extrabold text-xs border tracking-wide ${
              isHuman
                ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                : isAi
                ? "bg-rose-500/20 text-rose-300 border-rose-500/40"
                : "bg-amber-500/20 text-amber-300 border-amber-500/40"
            }`}
          >
            {classification}
          </span>
          <span className="text-[10px] text-slate-400 uppercase font-semibold">
            Confidence: <strong className="text-slate-200">{confidence}</strong>
          </span>
        </div>
      </div>

      {/* 2. Main Score Hero Card */}
      <div className="p-5 bg-slate-950/70 border border-slate-800 rounded-2xl flex items-center justify-between gap-4">
        <div className="flex items-center gap-5">
          <div
            className={`w-24 h-24 rounded-full flex flex-col items-center justify-center border-4 shadow-lg shrink-0 ${
              isHuman
                ? "border-emerald-500 bg-emerald-500/10 text-emerald-300 shadow-emerald-500/20"
                : isAi
                ? "border-rose-500 bg-rose-500/10 text-rose-300 shadow-rose-500/20"
                : "border-amber-500 bg-amber-500/10 text-amber-300"
            }`}
          >
            <span className="text-2xl font-black">{aiProbability}%</span>
            <span className="text-[9px] uppercase tracking-wider font-bold opacity-80">
              AI Score
            </span>
          </div>

          <div>
            <h3 className="text-xl font-bold text-slate-100">
              Overall Verdict:{" "}
              <span className={isHuman ? "text-emerald-400" : isAi ? "text-rose-400" : "text-amber-400"}>
                {classification}
              </span>
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              {paragraphSummary.likely_ai > 0 ? (
                <>Flagged <strong className="text-rose-400">{paragraphSummary.likely_ai} out of {paragraphSummary.total_paragraphs || 7}</strong> paragraphs as AI-generated ({paragraphSummary.ai_paragraph_percentage ?? 0}%).</>
              ) : (
                <>Model confidence rated as <strong className="text-slate-200">{confidence}</strong> based on vocabulary diversity and sentence length variation.</>
              )}
            </p>
          </div>
        </div>
      </div>

      {/* 3. Reasons & Rationale Card */}
      {reasons.length > 0 && (
        <div className="p-4 bg-slate-950/40 border border-slate-800/80 rounded-xl space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Key Evidence & Rationale
          </h4>
          <ul className="space-y-1.5 text-xs text-slate-300">
            {reasons.map((reason, idx) => (
              <li key={idx} className="flex items-start gap-2 bg-slate-900/60 p-2 rounded-lg border border-slate-800/50">
                <span className="text-indigo-400 mt-0.5">•</span>
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* 4. Tabbed Analytics Navigation */}
      <div className="flex border-b border-slate-800 space-x-1 text-xs">
        <button
          onClick={() => setActiveTab("paragraphs")}
          className={`py-2 px-3 font-semibold rounded-t-lg transition-all border-b-2 ${
            activeTab === "paragraphs"
              ? "border-indigo-500 text-indigo-400 bg-slate-800/50"
              : "border-transparent text-slate-400 hover:text-slate-200"
          }`}
        >
          Paragraphs ({paragraphDetails.length})
        </button>
        <button
          onClick={() => setActiveTab("style")}
          className={`py-2 px-3 font-semibold rounded-t-lg transition-all border-b-2 ${
            activeTab === "style"
              ? "border-indigo-500 text-indigo-400 bg-slate-800/50"
              : "border-transparent text-slate-400 hover:text-slate-200"
          }`}
        >
          Writing Style
        </button>
        <button
          onClick={() => setActiveTab("stats")}
          className={`py-2 px-3 font-semibold rounded-t-lg transition-all border-b-2 ${
            activeTab === "stats"
              ? "border-indigo-500 text-indigo-400 bg-slate-800/50"
              : "border-transparent text-slate-400 hover:text-slate-200"
          }`}
        >
          Basic Stats
        </button>
        <button
          onClick={() => setActiveTab("language")}
          className={`py-2 px-3 font-semibold rounded-t-lg transition-all border-b-2 ${
            activeTab === "language"
              ? "border-indigo-500 text-indigo-400 bg-slate-800/50"
              : "border-transparent text-slate-400 hover:text-slate-200"
          }`}
        >
          POS Tags
        </button>
      </div>

      {/* Tab Content Display */}
      <div className="flex-1 space-y-3">
        {/* TAB 1: Paragraphs */}
        {activeTab === "paragraphs" && (
          <div className="space-y-3">
            {/* Paragraph Summary Grid */}
            <div className="grid grid-cols-4 gap-2 text-center text-xs">
              <div className="p-2.5 bg-slate-950/60 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Total</span>
                <strong className="text-base text-slate-100 block mt-0.5">{paragraphSummary.total_paragraphs || 0}</strong>
              </div>
              <div className="p-2.5 bg-slate-950/60 rounded-xl border border-slate-800">
                <span className="text-[10px] text-emerald-400 uppercase font-semibold">Human</span>
                <strong className="text-base text-emerald-400 block mt-0.5">{paragraphSummary.likely_human || 0}</strong>
              </div>
              <div className="p-2.5 bg-slate-950/60 rounded-xl border border-slate-800">
                <span className="text-[10px] text-rose-400 uppercase font-semibold">Likely AI</span>
                <strong className="text-base text-rose-400 block mt-0.5">{paragraphSummary.likely_ai || 0}</strong>
              </div>
              <div className="p-2.5 bg-slate-950/60 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-semibold">AI Ratio</span>
                <strong className="text-base text-slate-200 block mt-0.5">{paragraphSummary.ai_paragraph_percentage ?? 0}%</strong>
              </div>
            </div>

            {/* Paragraph Details Cards */}
            <div className="space-y-2">
              {paragraphDetails.length > 0 ? (
                paragraphDetails.map((p, idx) => {
                  const isExpanded = expandedParagraph === idx;
                  const predClass = p.prediction?.classification || p.status || "Analyzed";
                  const pProbability = p.prediction?.ai_probability ?? 0;
                  const pConfidence = p.prediction?.confidence || "";
                  const isPai = predClass.toLowerCase().includes("ai");
                  const isPhuman = predClass.toLowerCase().includes("human");

                  let badgeClasses = "bg-amber-500/20 text-amber-300 border-amber-500/40";
                  if (isPai) {
                    badgeClasses = "bg-rose-500/20 text-rose-300 border-rose-500/40";
                  } else if (isPhuman) {
                    badgeClasses = "bg-emerald-500/20 text-emerald-300 border-emerald-500/40";
                  }

                  return (
                    <div
                      key={idx}
                      className="p-3 bg-slate-950/60 border border-slate-800 rounded-xl text-xs space-y-2 transition-all hover:border-slate-700"
                    >
                      <div
                        onClick={() => setExpandedParagraph(isExpanded ? null : idx)}
                        className="flex items-center justify-between cursor-pointer gap-3"
                      >
                        <div className="flex-1 truncate">
                          <span className="font-bold text-slate-400 mr-2">Para #{p.paragraph}</span>
                          <span className="text-slate-200 italic">"{p.preview}"</span>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className={`px-2.5 py-1 rounded-lg border font-semibold text-[11px] ${badgeClasses}`}>
                            {isPai ? `AI (${pProbability}%)` : isPhuman ? `Human (${pProbability}%)` : p.status}
                          </span>
                          <svg
                            className={`w-4 h-4 text-slate-400 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </div>

                      {/* Expanded Paragraph Sub-Metrics */}
                      {isExpanded && (
                        <div className="pt-2 border-t border-slate-800/80 grid grid-cols-3 gap-2 bg-slate-900/60 p-2.5 rounded-lg text-[11px]">
                          <div>
                            <span className="text-slate-400 block">Word Count:</span>
                            <strong className="text-slate-200 font-semibold">{p.metrics?.word_count ?? 'N/A'} words</strong>
                          </div>
                          <div>
                            <span className="text-slate-400 block">Vocab Diversity:</span>
                            <strong className="text-indigo-300 font-semibold">{p.metrics?.vocabulary_diversity ?? 'N/A'} (TTR)</strong>
                          </div>
                          <div>
                            <span className="text-slate-400 block">Sentence Variance:</span>
                            <strong className="text-purple-300 font-semibold">{p.metrics?.sentence_length_variation ?? 'N/A'}</strong>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              ) : (
                <div className="text-xs text-slate-500 text-center py-4">No paragraph breakdown available</div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: Writing Style */}
        {activeTab === "style" && (
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
              <span className="text-slate-400 font-medium">Vocabulary Diversity</span>
              <strong className="text-base text-indigo-300 block mt-0.5">{writingStyle.vocabulary_diversity ?? 'N/A'}</strong>
              <span className="text-[10px] text-slate-500">Type-Token Ratio (TTR)</span>
            </div>

            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
              <span className="text-slate-400 font-medium">Sentence Length Variance</span>
              <strong className="text-base text-purple-300 block mt-0.5">{writingStyle.sentence_length_variation ?? 'N/A'}</strong>
              <span className="text-[10px] text-slate-500">Burstiness indicator</span>
            </div>

            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
              <span className="text-slate-400 font-medium">Avg Sentence Length</span>
              <strong className="text-base text-slate-100 block mt-0.5">{writingStyle.average_sentence_length ?? 'N/A'} words</strong>
            </div>

            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
              <span className="text-slate-400 font-medium">Lexical Density</span>
              <strong className="text-base text-slate-100 block mt-0.5">{writingStyle.lexical_density ?? 'N/A'}</strong>
              <span className="text-[10px] text-slate-500">Content word ratio</span>
            </div>

            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
              <span className="text-slate-400 font-medium">Unique Words</span>
              <strong className="text-base text-slate-100 block mt-0.5">{writingStyle.unique_words ?? 'N/A'}</strong>
            </div>

            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
              <span className="text-slate-400 font-medium">Content Words</span>
              <strong className="text-base text-slate-100 block mt-0.5">{writingStyle.content_words ?? 'N/A'}</strong>
            </div>
          </div>
        )}

        {/* TAB 3: Basic Statistics */}
        {activeTab === "stats" && (
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
              <span className="text-slate-400 font-medium">Word Count</span>
              <strong className="text-base text-slate-100 block mt-0.5">{basicStats.word_count ?? 0}</strong>
            </div>

            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
              <span className="text-slate-400 font-medium">Sentence Count</span>
              <strong className="text-base text-slate-100 block mt-0.5">{basicStats.sentence_count ?? 0}</strong>
            </div>

            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
              <span className="text-slate-400 font-medium">Paragraph Count</span>
              <strong className="text-base text-slate-100 block mt-0.5">{basicStats.paragraph_count ?? 0}</strong>
            </div>

            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
              <span className="text-slate-400 font-medium">Character Count</span>
              <strong className="text-base text-slate-100 block mt-0.5">{basicStats.character_count ?? 0}</strong>
            </div>

            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
              <span className="text-slate-400 font-medium">Avg Word Length</span>
              <strong className="text-base text-slate-100 block mt-0.5">{basicStats.average_word_length ?? 0} chars</strong>
            </div>

            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
              <span className="text-slate-400 font-medium">Est. Reading Time</span>
              <strong className="text-base text-slate-100 block mt-0.5">{basicStats.reading_time_minutes ?? 0} min</strong>
            </div>
          </div>
        )}

        {/* TAB 4: Language & POS Tags */}
        {activeTab === "language" && (
          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
              <span className="text-slate-400 font-medium text-[11px]">Nouns</span>
              <strong className="text-lg text-indigo-300 block mt-0.5">{languageAnalysis.noun_count ?? 0}</strong>
            </div>

            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
              <span className="text-slate-400 font-medium text-[11px]">Verbs</span>
              <strong className="text-lg text-purple-300 block mt-0.5">{languageAnalysis.verb_count ?? 0}</strong>
            </div>

            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
              <span className="text-slate-400 font-medium text-[11px]">Adjectives</span>
              <strong className="text-lg text-pink-300 block mt-0.5">{languageAnalysis.adjective_count ?? 0}</strong>
            </div>

            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
              <span className="text-slate-400 font-medium text-[11px]">Adverbs</span>
              <strong className="text-lg text-emerald-300 block mt-0.5">{languageAnalysis.adverb_count ?? 0}</strong>
            </div>

            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
              <span className="text-slate-400 font-medium text-[11px]">Pronouns</span>
              <strong className="text-lg text-amber-300 block mt-0.5">{languageAnalysis.pronoun_count ?? 0}</strong>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="pt-3 border-t border-slate-800 text-center text-[11px] text-slate-500">
        AI Admissions Essay Detector &bull; Comprehensive NLP Report
      </div>
    </div>
  );
};

export default ReportPanel;
