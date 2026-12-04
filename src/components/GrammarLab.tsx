import { useEffect, useState } from "react";
import { Volume2, Loader2, Square, Lightbulb } from "lucide-react";
import { ChapterUnit, GrammaticalRole } from "../types/curriculum";
import { AudioState, SpeakOptions } from "../utils/audioPlayer";
import { GrammarVisualDiagram } from "./GrammarVisualDiagram";

interface GrammarLabProps {
  unit: ChapterUnit;
  audioState: AudioState;
  onSpeak: (opts: SpeakOptions) => void;
}

const ROLE_STYLES: Record<
  GrammaticalRole,
  { label: string; bg: string; border: string; text: string }
> = {
  SUBJ: {
    label: "Subjekt",
    bg: "bg-slate-100",
    border: "border-slate-300",
    text: "text-slate-900",
  },
  VERB: {
    label: "Verb",
    bg: "bg-red-50",
    border: "border-red-300",
    text: "text-red-900",
  },
  REFL: {
    label: "Reflexiv",
    bg: "bg-amber-50",
    border: "border-amber-300",
    text: "text-amber-900",
  },
  PREP: {
    label: "Präposition",
    bg: "bg-sky-50",
    border: "border-sky-300",
    text: "text-sky-900",
  },
  OBJ: {
    label: "Objekt / Kasus",
    bg: "bg-emerald-50",
    border: "border-emerald-300",
    text: "text-emerald-900",
  },
  KONJ: {
    label: "Konnektor",
    bg: "bg-indigo-50",
    border: "border-indigo-300",
    text: "text-indigo-900",
  },
  END: {
    label: "Satzende",
    bg: "bg-red-50",
    border: "border-red-300",
    text: "text-red-900",
  },
  NEG: {
    label: "Negation",
    bg: "bg-orange-50",
    border: "border-orange-300",
    text: "text-orange-900",
  },
};

export function GrammarLab({ unit, audioState, onSpeak }: GrammarLabProps) {
  const [topicIndex, setTopicIndex] = useState(0);
  const [patternIndex, setPatternIndex] = useState(0);
  const [showRoleNotes, setShowRoleNotes] = useState(true);

  useEffect(() => {
    setTopicIndex(0);
    setPatternIndex(0);
  }, [unit.id]);

  const activeTopic = unit.grammarTopics[topicIndex] ?? unit.grammarTopics[0];
  const activePattern =
    activeTopic.patterns[patternIndex] ?? activeTopic.patterns[0];

  const speakId = `grammar-${activePattern.id}`;
  const isThisPlaying = audioState.activeId === speakId && audioState.isPlaying;
  const isThisLoading = audioState.activeId === speakId && audioState.isLoading;

  return (
    <div className="space-y-8">
      {/* Topic Switcher (when a chapter has multiple grammar topics) */}
      {unit.grammarTopics.length > 1 && (
        <div
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-stone-200/70 rounded-lg border border-stone-200"
          role="tablist"
          aria-label="Grammar topics in this chapter"
        >
          {unit.grammarTopics.map((topic, idx) => {
            const active = idx === topicIndex;
            return (
              <button
                key={topic.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setTopicIndex(idx);
                  setPatternIndex(0);
                }}
                className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? "bg-white text-zinc-900 shadow-xs"
                    : "text-zinc-600 hover:text-zinc-900"
                }`}
              >
                {idx + 1}. {topic.title}
              </button>
            );
          })}
        </div>
      )}

      {/* Concept Explanation + Formula */}
      <section className="bg-white border border-stone-200 rounded-xl p-6 md:p-8 space-y-5">
        <div className="space-y-2">
          <div className="text-xs font-mono text-zinc-500 tracking-wide">
            Grammar Focus · {unit.kind === "haltestelle" ? `Haltestelle ${unit.numberLabel}` : `Kapitel ${unit.numberLabel}`}
          </div>
          <h3 className="text-xl md:text-2xl font-semibold text-zinc-900 font-display">
            {activeTopic.title}
          </h3>
          <p className="text-[15px] leading-relaxed text-zinc-700 max-w-[70ch]">
            {activeTopic.summary}
          </p>
        </div>

        <div className="bg-stone-50 border border-stone-200 rounded-lg px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span className="text-xs font-medium text-zinc-500 shrink-0">
            Structure Formula
          </span>
          <code className="font-mono text-xs sm:text-sm text-zinc-900 font-medium">
            {activeTopic.ruleFormula}
          </code>
        </div>
      </section>

      {/* Interactive SVG Grammar Visual (Timeline, Spatial Room, or Active/Passive Flow) */}
      <GrammarVisualDiagram unitId={unit.id} onSpeak={onSpeak} />

      {/* Interactive Sentence Architecture Stage */}
      <section className="bg-white border border-stone-200 rounded-xl p-6 md:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-4">
          <div>
            <h4 className="text-base font-semibold text-zinc-900">
              Interactive Sentence Architecture
            </h4>
            <p className="text-sm text-zinc-600">
              Switch examples to see how German word order and cases lock into place.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowRoleNotes((v) => !v)}
            className="px-3.5 py-2 text-xs font-medium rounded-lg border border-stone-300 text-zinc-700 hover:bg-stone-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {showRoleNotes ? "Hide Grammar Labels" : "Show Grammar Labels"}
          </button>
        </div>

        {/* Pattern selector buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {activeTopic.patterns.map((pat, idx) => {
            const active = idx === patternIndex;
            return (
              <button
                key={pat.id}
                type="button"
                onClick={() => setPatternIndex(idx)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? "bg-zinc-900 text-white border-zinc-900"
                    : "bg-white text-zinc-700 border-stone-200 hover:border-stone-400"
                }`}
              >
                {pat.label}
              </button>
            );
          })}
        </div>

        {/* Visual Clause Blocks */}
        <div className="bg-[#FAF9F6] border border-stone-200 rounded-xl p-5 md:p-6 space-y-5">
          <div className="flex flex-wrap items-stretch gap-3">
            {activePattern.tokens.map((token, idx) => {
              const roleStyle = ROLE_STYLES[token.role];
              return (
                <div
                  key={`${activePattern.id}-${idx}`}
                  className={`flex flex-col justify-between rounded-lg border px-3.5 py-2.5 ${roleStyle.bg} ${roleStyle.border}`}
                >
                  {showRoleNotes && (
                    <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-600 mb-1">
                      {roleStyle.label}
                    </span>
                  )}
                  <span className={`text-base md:text-lg font-semibold ${roleStyle.text}`}>
                    {token.text}
                  </span>
                  {showRoleNotes && token.note && (
                    <span className="text-xs text-zinc-600 mt-1">
                      {token.note}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-stone-200">
            <div className="space-y-0.5">
              <p className="text-sm font-medium text-zinc-900">
                {activePattern.fullSentence}
              </p>
              <p className="text-sm text-zinc-600">{activePattern.english}</p>
            </div>
            <button
              type="button"
              onClick={() =>
                onSpeak({
                  id: speakId,
                  text: activePattern.fullSentence,
                  voiceName: "Kore",
                })
              }
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-[#B91C1C] text-white hover:bg-[#991B1B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isThisLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : isThisPlaying ? (
                <Square className="w-3.5 h-3.5 fill-current" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
              <span>{isThisPlaying ? "Stop" : "Hear Example"}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Reference Matrix Table */}
      <section className="bg-white border border-stone-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between">
          <h4 className="text-sm font-semibold text-zinc-900">
            {activeTopic.table.caption}
          </h4>
          <span className="text-xs font-mono text-zinc-500 tabular-nums">
            {activeTopic.table.rows.length} entries
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-200 text-xs font-medium text-zinc-600">
                {activeTopic.table.headers.map((header) => (
                  <th key={header} className="px-6 py-3 whitespace-nowrap">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 tabular-nums">
              {activeTopic.table.rows.map((row, rowIdx) => (
                <tr key={rowIdx} className="hover:bg-stone-50/70 transition-colors">
                  {row.map((cell, cellIdx) => (
                    <td
                      key={cellIdx}
                      className={`px-6 py-3.5 ${
                        cellIdx === 0
                          ? "font-semibold text-zinc-900"
                          : "text-zinc-700"
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Practical Grammar Tip (hairline border, no left-border stripe) */}
      <section className="bg-amber-50/60 border border-amber-200 rounded-xl p-5 flex items-start gap-3.5">
        <Lightbulb className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1">
          <div className="text-xs font-mono uppercase tracking-wide text-amber-900 font-semibold">
            Exam &amp; Everyday Tip
          </div>
          <p className="text-sm leading-relaxed text-amber-950">
            {activeTopic.tip}
          </p>
        </div>
      </section>
    </div>
  );
}
