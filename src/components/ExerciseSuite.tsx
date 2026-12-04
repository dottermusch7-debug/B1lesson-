import { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  XCircle,
  Volume2,
  RotateCcw,
  Loader2,
  Square,
  Play,
  Eye,
  EyeOff,
} from "lucide-react";
import { ChapterUnit, UnitProgress } from "../types/curriculum";
import { AudioState, SpeakOptions } from "../utils/audioPlayer";

interface ExerciseSuiteProps {
  unit: ChapterUnit;
  progress: UnitProgress;
  audioState: AudioState;
  onSpeak: (opts: SpeakOptions) => void;
  onCompleteFill: (unitId: string, itemId: string) => void;
  onCompleteBuilder: (unitId: string, itemId: string) => void;
  onCompleteListening: (unitId: string, itemId: string) => void;
  onCompletePractical: (unitId: string, itemId: string) => void;
}

type ExerciseMode = "fill" | "builder" | "listening" | "practical";

function deterministicShuffle(words: string[], seedStr: string): string[] {
  const arr = [...words];
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) % 1000003;
  }
  for (let i = arr.length - 1; i > 0; i--) {
    seed = (seed * 16807) % 2147483647;
    const j = seed % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function ExerciseSuite({
  unit,
  progress,
  audioState,
  onSpeak,
  onCompleteFill,
  onCompleteBuilder,
  onCompleteListening,
  onCompletePractical,
}: ExerciseSuiteProps) {
  const [mode, setMode] = useState<ExerciseMode>("fill");

  // Fill-in-the-blank state: questionId -> selected option
  const [fillSelections, setFillSelections] = useState<Record<string, string>>({});

  // Sentence builder state: taskId -> array of chosen bank indices
  const [builderPicks, setBuilderPicks] = useState<Record<string, number[]>>({});
  const [builderChecked, setBuilderChecked] = useState<
    Record<string, "correct" | "wrong" | null>
  >({});

  // Listening state
  const [listeningSelections, setListeningSelections] = useState<
    Record<string, string>
  >({});
  const [showListeningTranscript, setShowListeningTranscript] = useState(false);

  // Practical writing / form builder state
  const [practicalSelections, setPracticalSelections] = useState<
    Record<string, string>
  >({});

  useEffect(() => {
    setMode("fill");
    setFillSelections({});
    setBuilderPicks({});
    setBuilderChecked({});
    setListeningSelections({});
    setShowListeningTranscript(false);
    setPracticalSelections({});
  }, [unit.id]);

  const builderBanks = useMemo(() => {
    const map: Record<string, string[]> = {};
    for (const task of unit.sentenceBuilders) {
      const combined = [
        ...task.targetWords,
        ...(task.distractorWords ?? []),
      ];
      map[task.id] = deterministicShuffle(combined, task.id);
    }
    return map;
  }, [unit.sentenceBuilders]);

  const fillDoneCount = unit.fillBlanks.filter((q) =>
    progress.completedFillIds.includes(q.id)
  ).length;
  const builderDoneCount = unit.sentenceBuilders.filter((t) =>
    progress.completedBuilderIds.includes(t.id)
  ).length;
  const listeningDoneCount = unit.listeningDrill.questions.filter((q) =>
    progress.completedListeningIds.includes(q.id)
  ).length;
  const practicalDoneCount = unit.practicalLab.fields.filter((f) =>
    (progress.completedPracticalIds ?? []).includes(f.id)
  ).length;

  return (
    <div className="space-y-8">
      {/* Sub-navigation across the 4 exercise types */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-stone-200/70 rounded-lg border border-stone-200"
          role="tablist"
          aria-label="Exercise sections"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "fill"}
            onClick={() => setMode("fill")}
            className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === "fill"
                ? "bg-white text-zinc-900 shadow-xs"
                : "text-zinc-600 hover:text-zinc-900"
            }`}
          >
            1. Lückentext ({fillDoneCount}/{unit.fillBlanks.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "builder"}
            onClick={() => setMode("builder")}
            className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === "builder"
                ? "bg-white text-zinc-900 shadow-xs"
                : "text-zinc-600 hover:text-zinc-900"
            }`}
          >
            2. Satzbau ({builderDoneCount}/{unit.sentenceBuilders.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "listening"}
            onClick={() => setMode("listening")}
            className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === "listening"
                ? "bg-white text-zinc-900 shadow-xs"
                : "text-zinc-600 hover:text-zinc-900"
            }`}
          >
            3. Hörverstehen ({listeningDoneCount}/{unit.listeningDrill.questions.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "practical"}
            onClick={() => setMode("practical")}
            className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === "practical"
                ? "bg-white text-zinc-900 shadow-xs"
                : "text-zinc-600 hover:text-zinc-900"
            }`}
          >
            4. {unit.id === "lektion-15" ? "E-Mail & Formular" : "Einladung"} ({practicalDoneCount}/{unit.practicalLab.fields.length})
          </button>
        </div>
      </div>

      {/* MODE 1: Fill in the blank */}
      {mode === "fill" && (
        <div className="space-y-5">
          {unit.fillBlanks.map((q, idx) => {
            const picked = fillSelections[q.id];
            const isCorrect = picked === q.correctAnswer;
            const isAnswered = Boolean(picked);
            const speakId = `fill-${q.id}`;
            const isSpeaking =
              audioState.activeId === speakId && audioState.isPlaying;

            return (
              <div
                key={q.id}
                className="bg-white border border-stone-200 rounded-xl p-6 space-y-4"
              >
                <div className="flex items-center justify-between gap-4 text-xs text-zinc-500">
                  <span className="font-mono tabular-nums">
                    Exercise {idx + 1} of {unit.fillBlanks.length}
                  </span>
                  <span>{q.englishHint}</span>
                </div>

                <p className="text-lg font-medium text-zinc-900 leading-relaxed">
                  {q.promptBefore}{" "}
                  <span
                    className={`inline-block min-w-[5rem] px-2.5 py-0.5 mx-1 rounded border text-center font-semibold ${
                      !isAnswered
                        ? "bg-stone-100 border-stone-300 text-zinc-500"
                        : isCorrect
                          ? "bg-emerald-50 border-emerald-400 text-emerald-900"
                          : "bg-red-50 border-red-400 text-red-900"
                    }`}
                  >
                    {picked || "____"}
                  </span>{" "}
                  {q.promptAfter}
                </p>

                <div className="flex flex-wrap gap-2.5">
                  {q.options.map((opt) => {
                    const selected = picked === opt;
                    const optIsRight = opt === q.correctAnswer;
                    let btnStyle =
                      "bg-white border-stone-300 text-zinc-800 hover:border-zinc-900";
                    if (isAnswered) {
                      if (optIsRight) {
                        btnStyle =
                          "bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold";
                      } else if (selected) {
                        btnStyle =
                          "bg-red-50 border-red-400 text-red-900 line-through";
                      } else {
                        btnStyle = "bg-stone-50 border-stone-200 text-zinc-400";
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setFillSelections((prev) => ({
                            ...prev,
                            [q.id]: opt,
                          }));
                          if (opt === q.correctAnswer) {
                            onCompleteFill(unit.id, q.id);
                          }
                        }}
                        className={`px-4 py-2 text-sm rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${btnStyle}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <div
                    className={`rounded-lg border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      isCorrect
                        ? "bg-emerald-50/70 border-emerald-200"
                        : "bg-red-50/70 border-red-200"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      {isCorrect ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
                      )}
                      <div className="space-y-0.5">
                        <div
                          className={`text-xs font-semibold uppercase tracking-wide ${
                            isCorrect ? "text-emerald-900" : "text-red-900"
                          }`}
                        >
                          {isCorrect
                            ? "Correct"
                            : `Correct answer: ${q.correctAnswer}`}
                        </div>
                        <p className="text-sm text-zinc-800">{q.explanation}</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onSpeak({
                          id: speakId,
                          text: q.fullSentence,
                          voiceName: "Kore",
                        })
                      }
                      className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg bg-white border border-stone-300 text-zinc-800 hover:bg-stone-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {isSpeaking ? (
                        <Square className="w-3.5 h-3.5 fill-current" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5" />
                      )}
                      <span>{isSpeaking ? "Stop" : "Listen"}</span>
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* MODE 2: Sentence Builder */}
      {mode === "builder" && (
        <div className="space-y-6">
          {unit.sentenceBuilders.map((task, idx) => {
            const bank = builderBanks[task.id] || [];
            const chosenIndices = builderPicks[task.id] || [];
            const status = builderChecked[task.id] || null;
            const builtSentence = chosenIndices.map((i) => bank[i]).join(" ");
            const targetSentence = task.targetWords.join(" ");
            const speakId = `builder-${task.id}`;
            const isSpeaking =
              audioState.activeId === speakId && audioState.isPlaying;

            return (
              <div
                key={task.id}
                className="bg-white border border-stone-200 rounded-xl p-6 space-y-5"
              >
                <div className="space-y-1">
                  <div className="text-xs font-mono text-zinc-500">
                    Sentence Builder {idx + 1} · {task.instruction}
                  </div>
                  <p className="text-base font-semibold text-zinc-900">
                    “{task.englishMeaning}”
                  </p>
                </div>

                {/* Drop / Answer Strip */}
                <div className="min-h-[3.75rem] bg-[#FAF9F6] border border-stone-300 rounded-lg p-3 flex flex-wrap items-center gap-2">
                  {chosenIndices.length === 0 ? (
                    <span className="text-sm text-zinc-400">
                      Click word tiles below in the correct German word order...
                    </span>
                  ) : (
                    chosenIndices.map((bankIdx, pos) => (
                      <button
                        key={`${bankIdx}-${pos}`}
                        type="button"
                        onClick={() => {
                          setBuilderChecked((prev) => ({
                            ...prev,
                            [task.id]: null,
                          }));
                          setBuilderPicks((prev) => ({
                            ...prev,
                            [task.id]: (prev[task.id] || []).filter(
                              (_, p) => p !== pos
                            ),
                          }));
                        }}
                        className="px-3 py-1.5 text-sm font-medium bg-zinc-900 text-white rounded-md hover:bg-zinc-700 transition-colors cursor-pointer"
                      >
                        {bank[bankIdx]}
                      </button>
                    ))
                  )}
                </div>

                {/* Word Bank */}
                <div className="flex flex-wrap gap-2">
                  {bank.map((word, bankIdx) => {
                    const isUsed = chosenIndices.includes(bankIdx);
                    return (
                      <button
                        key={`${word}-${bankIdx}`}
                        type="button"
                        disabled={isUsed}
                        onClick={() => {
                          setBuilderChecked((prev) => ({
                            ...prev,
                            [task.id]: null,
                          }));
                          setBuilderPicks((prev) => ({
                            ...prev,
                            [task.id]: [...(prev[task.id] || []), bankIdx],
                          }));
                        }}
                        className={`px-3.5 py-2 text-sm font-medium rounded-lg border transition-colors cursor-pointer ${
                          isUsed
                            ? "bg-stone-100 border-stone-200 text-stone-400 cursor-default"
                            : "bg-white border-stone-300 text-zinc-900 hover:border-zinc-900"
                        }`}
                      >
                        {word}
                      </button>
                    );
                  })}
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      disabled={chosenIndices.length === 0}
                      onClick={() => {
                        const ok = builtSentence === targetSentence;
                        setBuilderChecked((prev) => ({
                          ...prev,
                          [task.id]: ok ? "correct" : "wrong",
                        }));
                        if (ok) {
                          onCompleteBuilder(unit.id, task.id);
                        }
                      }}
                      className="px-4 py-2 text-sm font-medium rounded-lg bg-[#B91C1C] text-white hover:bg-[#991B1B] disabled:opacity-40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Check Sentence
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBuilderPicks((prev) => ({ ...prev, [task.id]: [] }));
                        setBuilderChecked((prev) => ({
                          ...prev,
                          [task.id]: null,
                        }));
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg border border-stone-300 text-zinc-700 hover:bg-stone-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Clear</span>
                    </button>
                  </div>

                  {status === "correct" && (
                    <button
                      type="button"
                      onClick={() =>
                        onSpeak({
                          id: speakId,
                          text: targetSentence,
                          voiceName: "Kore",
                        })
                      }
                      className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {isSpeaking ? (
                        <Square className="w-3.5 h-3.5 fill-current" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5" />
                      )}
                      <span>{isSpeaking ? "Stop" : "Hear Sentence"}</span>
                    </button>
                  )}
                </div>

                {status && (
                  <div
                    className={`rounded-lg border p-4 flex items-start gap-2.5 ${
                      status === "correct"
                        ? "bg-emerald-50 border-emerald-200"
                        : "bg-amber-50 border-amber-200"
                    }`}
                  >
                    {status === "correct" ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" />
                    )}
                    <div className="space-y-1 text-sm">
                      <div className="font-semibold text-zinc-900">
                        {status === "correct"
                          ? "Exact German word order!"
                          : "Not quite — check the hint below:"}
                      </div>
                      <p className="text-zinc-700">{task.grammarHint}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* MODE 3: Listening Comprehension */}
      {mode === "listening" && (
        <div className="space-y-6">
          <div className="bg-white border border-stone-200 rounded-xl p-6 md:p-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-mono text-zinc-500">
                  Hörverstehen · Listening Comprehension
                </div>
                <h4 className="text-xl font-semibold text-zinc-900 font-display">
                  {unit.listeningDrill.title}
                </h4>
                <p className="text-sm text-zinc-600">
                  Listen to the German audio clip first, then answer the questions below.
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  onSpeak({
                    id: `listening-${unit.id}`,
                    text: unit.listeningDrill.spokenText,
                    style: unit.listeningDrill.speakerStyle,
                    voiceName: "Kore",
                  })
                }
                className="inline-flex items-center justify-center gap-2.5 px-5 py-3 text-sm font-semibold rounded-lg bg-[#B91C1C] text-white hover:bg-[#991B1B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {audioState.activeId === `listening-${unit.id}` &&
                audioState.isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : audioState.activeId === `listening-${unit.id}` &&
                  audioState.isPlaying ? (
                  <Square className="w-4 h-4 fill-current" />
                ) : (
                  <Play className="w-4 h-4 fill-current" />
                )}
                <span>
                  {audioState.activeId === `listening-${unit.id}` &&
                  audioState.isPlaying
                    ? "Stop Audio"
                    : "Play Listening Clip"}
                </span>
              </button>
            </div>

            <div className="pt-2 border-t border-stone-200 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setShowListeningTranscript((v) => !v)}
                className="inline-flex items-center gap-2 text-xs font-medium text-zinc-600 hover:text-zinc-900 cursor-pointer"
              >
                {showListeningTranscript ? (
                  <EyeOff className="w-3.5 h-3.5" />
                ) : (
                  <Eye className="w-3.5 h-3.5" />
                )}
                <span>
                  {showListeningTranscript
                    ? "Hide Transcript"
                    : "Reveal Transcript (if needed)"}
                </span>
              </button>
            </div>

            {showListeningTranscript && (
              <div className="bg-stone-50 border border-stone-200 rounded-lg p-4 space-y-2 text-sm">
                <p className="font-medium text-zinc-900 leading-relaxed">
                  {unit.listeningDrill.spokenText}
                </p>
                <p className="text-zinc-600 leading-relaxed">
                  {unit.listeningDrill.transcriptEnglish}
                </p>
              </div>
            )}
          </div>

          {/* Listening Questions */}
          {unit.listeningDrill.questions.map((lq, qIdx) => {
            const picked = listeningSelections[lq.id];
            const isCorrect = picked === lq.correctAnswer;
            const isAnswered = Boolean(picked);

            return (
              <div
                key={lq.id}
                className="bg-white border border-stone-200 rounded-xl p-6 space-y-4"
              >
                <div className="text-xs font-mono text-zinc-500">
                  Question {qIdx + 1}
                </div>
                <p className="text-base font-semibold text-zinc-900">
                  {lq.question}
                </p>

                <div className="space-y-2.5">
                  {lq.options.map((opt) => {
                    const selected = picked === opt;
                    const optIsRight = opt === lq.correctAnswer;
                    let cls =
                      "bg-white border-stone-300 text-zinc-800 hover:border-zinc-900";
                    if (isAnswered) {
                      if (optIsRight) {
                        cls =
                          "bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold";
                      } else if (selected) {
                        cls = "bg-red-50 border-red-400 text-red-900";
                      } else {
                        cls = "bg-stone-50 border-stone-200 text-zinc-400";
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setListeningSelections((prev) => ({
                            ...prev,
                            [lq.id]: opt,
                          }));
                          if (opt === lq.correctAnswer) {
                            onCompleteListening(unit.id, lq.id);
                          }
                        }}
                        className={`w-full text-left px-4 py-3 text-sm rounded-lg border transition-colors cursor-pointer ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <div
                    className={`rounded-lg border p-4 flex items-start gap-2.5 ${
                      isCorrect
                        ? "bg-emerald-50 border-emerald-200"
                        : "bg-red-50 border-red-200"
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
                    )}
                    <div className="space-y-0.5 text-sm">
                      <div className="font-semibold text-zinc-900">
                        {isCorrect ? "Correct" : "Check the audio detail"}
                      </div>
                      <p className="text-zinc-700">{lq.explanation}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* MODE 4: Practical Writing & Document Lab */}
      {mode === "practical" && (
        <div className="space-y-6">
          <div className="bg-white border border-stone-200 rounded-xl p-6 md:p-8 space-y-3">
            <div className="text-xs font-mono text-zinc-500">
              Schreibtraining · Practical Application
            </div>
            <h4 className="text-xl font-semibold text-zinc-900 font-display">
              {unit.practicalLab.title}
            </h4>
            <p className="text-sm text-zinc-600">
              {unit.practicalLab.description}
            </p>
          </div>

          <div className="space-y-4">
            {unit.practicalLab.fields.map((field, idx) => {
              const picked = practicalSelections[field.id];
              const isCorrect = picked === field.correctAnswer;
              const isAnswered = Boolean(picked);

              return (
                <div
                  key={field.id}
                  className="bg-white border border-stone-200 rounded-xl p-6 space-y-4"
                >
                  <div className="space-y-1">
                    <div className="text-xs font-mono text-zinc-500">
                      Step {idx + 1} · {field.label}
                    </div>
                    <p className="text-base font-semibold text-zinc-900">
                      {field.prompt}
                    </p>
                  </div>

                  <div className="space-y-2">
                    {field.options.map((opt) => {
                      const selected = picked === opt;
                      const optIsRight = opt === field.correctAnswer;
                      let cls =
                        "bg-white border-stone-300 text-zinc-800 hover:border-zinc-900";
                      if (isAnswered) {
                        if (optIsRight) {
                          cls =
                            "bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold";
                        } else if (selected) {
                          cls = "bg-red-50 border-red-400 text-red-900";
                        } else {
                          cls = "bg-stone-50 border-stone-200 text-zinc-400";
                        }
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            setPracticalSelections((prev) => ({
                              ...prev,
                              [field.id]: opt,
                            }));
                            if (opt === field.correctAnswer) {
                              onCompletePractical(unit.id, field.id);
                            }
                          }}
                          className={`w-full text-left px-4 py-3 text-sm rounded-lg border transition-colors cursor-pointer ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div
                      className={`rounded-lg border p-4 flex items-start gap-2.5 ${
                        isCorrect
                          ? "bg-emerald-50 border-emerald-200"
                          : "bg-red-50 border-red-200"
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
                      )}
                      <p className="text-sm text-zinc-800">{field.explanation}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Live Assembled Document Preview + Hear Read Aloud */}
          <div className="bg-[#FAF9F6] border border-stone-300 rounded-xl p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-300 pb-3">
              <div>
                <div className="text-xs font-mono text-zinc-500">
                  Document Preview
                </div>
                <div className="text-sm font-semibold text-zinc-900">
                  {unit.practicalLab.documentHeading}
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  onSpeak({
                    id: `practical-full-${unit.id}`,
                    text: unit.practicalLab.compiledTemplate,
                    voiceName: "Kore",
                  })
                }
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-[#B91C1C] text-white hover:bg-[#991B1B] transition-colors shrink-0 cursor-pointer"
              >
                {audioState.activeId === `practical-full-${unit.id}` &&
                audioState.isPlaying ? (
                  <Square className="w-3.5 h-3.5 fill-current" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5" />
                )}
                <span>Hear Model Text</span>
              </button>
            </div>

            <div className="space-y-2 text-sm leading-relaxed text-zinc-900 bg-white border border-stone-200 rounded-lg p-5">
              {unit.practicalLab.fields.map((f) => (
                <p key={f.id}>
                  {practicalSelections[f.id] || (
                    <span className="text-zinc-400 font-mono">
                      [{f.label}...]
                    </span>
                  )}
                </p>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
