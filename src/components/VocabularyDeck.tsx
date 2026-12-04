import { useState } from "react";
import { Volume2, Square, Loader2, Check } from "lucide-react";
import { ChapterUnit } from "../types/curriculum";
import { AudioState, SpeakOptions } from "../utils/audioPlayer";

interface VocabularyDeckProps {
  unit: ChapterUnit;
  audioState: AudioState;
  onSpeak: (opts: SpeakOptions) => void;
}

export function VocabularyDeck({
  unit,
  audioState,
  onSpeak,
}: VocabularyDeckProps) {
  const [activeCategoryId, setActiveCategoryId] = useState<string>("all");

  const visibleCategories =
    activeCategoryId === "all"
      ? unit.vocabCategories
      : unit.vocabCategories.filter((c) => c.id === activeCategoryId);

  return (
    <div className="space-y-8">
      {/* Learning Objectives & Module Overview */}
      <section className="bg-white border border-stone-200 rounded-xl p-6 md:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-4">
          <div className="space-y-1">
            <div className="text-xs font-mono text-zinc-500">
              Module Goals · {unit.teachingHours} · {unit.vocabScope}
            </div>
            <h3 className="text-xl font-semibold text-zinc-900 font-display">
              What You Can Do After Lesson {unit.numberLabel}
            </h3>
          </div>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {unit.canDoGoals.map((goal) => (
            <li
              key={goal}
              className="flex items-start gap-2.5 text-sm text-zinc-700 leading-relaxed"
            >
              <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-1" />
              <span>{goal}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Category Filter Segmented Bar */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-stone-200/70 rounded-lg border border-stone-200 self-start w-fit">
        <button
          type="button"
          onClick={() => setActiveCategoryId("all")}
          className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeCategoryId === "all"
              ? "bg-white text-zinc-900 shadow-xs"
              : "text-zinc-600 hover:text-zinc-900"
          }`}
        >
          All Topics
        </button>
        {unit.vocabCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveCategoryId(cat.id)}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeCategoryId === cat.id
                ? "bg-white text-zinc-900 shadow-xs"
                : "text-zinc-600 hover:text-zinc-900"
            }`}
          >
            {cat.title}
          </button>
        ))}
      </div>

      {/* Categorized Vocabulary Cards */}
      <div className="space-y-8">
        {visibleCategories.map((category) => (
          <section key={category.id} className="space-y-4">
            <div className="flex items-baseline justify-between border-b border-stone-200 pb-2">
              <h4 className="text-lg font-semibold text-zinc-900 font-display">
                {category.title}
              </h4>
              <span className="text-xs font-mono tabular-nums text-zinc-500">
                {category.items.length} expressions
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {category.items.map((item) => {
                const wordId = `vocab-word-${item.id}`;
                const exId = `vocab-ex-${item.id}`;
                const isWordPlaying =
                  audioState.activeId === wordId && audioState.isPlaying;
                const isWordLoading =
                  audioState.activeId === wordId && audioState.isLoading;
                const isExPlaying =
                  audioState.activeId === exId && audioState.isPlaying;

                return (
                  <div
                    key={item.id}
                    className="bg-white border border-stone-200 rounded-xl p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="text-base font-semibold text-zinc-900">
                            {item.german}
                          </div>
                          {item.pluralOrForm && item.pluralOrForm !== "—" && (
                            <div className="text-xs font-mono text-zinc-500">
                              {item.pluralOrForm}
                            </div>
                          )}
                        </div>

                        <button
                          type="button"
                          aria-label={`Pronounce ${item.german}`}
                          onClick={() =>
                            onSpeak({
                              id: wordId,
                              text: item.german,
                              voiceName: "Kore",
                            })
                          }
                          className={`p-2 rounded-lg border transition-colors shrink-0 cursor-pointer ${
                            isWordPlaying
                              ? "bg-[#B91C1C] text-white border-[#B91C1C]"
                              : "bg-stone-50 text-zinc-700 border-stone-200 hover:border-stone-400"
                          }`}
                        >
                          {isWordLoading ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : isWordPlaying ? (
                            <Square className="w-4 h-4 fill-current" />
                          ) : (
                            <Volume2 className="w-4 h-4" />
                          )}
                        </button>
                      </div>

                      <p className="text-sm text-zinc-600">{item.english}</p>
                    </div>

                    <div className="pt-3 border-t border-stone-200 flex items-center justify-between gap-3">
                      <p className="text-xs text-zinc-800 leading-relaxed">
                        “{item.example}”
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          onSpeak({
                            id: exId,
                            text: item.example,
                            voiceName: "Kore",
                          })
                        }
                        className="text-xs font-medium text-[#B91C1C] hover:text-[#991B1B] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {isExPlaying ? "Stop" : "Hear Example"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
