import { useCallback, useEffect, useState } from "react";
import {
  BookOpen,
  Headphones,
  PenTool,
  Layers,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  AlertCircle,
} from "lucide-react";
import { CURRICULUM_UNITS, getUnitById } from "./data/curriculum";
import { ProgressMap } from "./types/curriculum";
import { AudioEngine, useGermanAudio } from "./utils/audioPlayer";
import { CurriculumRail, getUnitCompletion } from "./components/CurriculumRail";
import { GrammarLab } from "./components/GrammarLab";
import { VocabularyDeck } from "./components/VocabularyDeck";
import { AudioStudio } from "./components/AudioStudio";
import { ExerciseSuite } from "./components/ExerciseSuite";
import { UnitVisualBanner } from "./components/UnitVisualBanner";

type WorkspaceTab = "grammar" | "vocabulary" | "audio" | "exercises";

const PROGRESS_STORAGE_KEY = "haltestelle_progress_v2";

function loadProgress(): ProgressMap {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as ProgressMap;
  } catch {
    return {};
  }
}

export default function App() {
  const [activeUnitId, setActiveUnitId] = useState<string>(
    CURRICULUM_UNITS[0].id
  );
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("grammar");
  const [engine, setEngine] = useState<AudioEngine>("studio");
  const [speed, setSpeed] = useState<number>(1.0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [progressMap, setProgressMap] = useState<ProgressMap>(loadProgress);

  const audio = useGermanAudio(engine, speed);

  // Detect if server has GEMINI_API_KEY configured; if not, default smoothly to Browser Voice
  useEffect(() => {
    let active = true;
    fetch("/api/health")
      .then((res) => res.json())
      .then((data) => {
        if (active && data && data.hasGeminiKey === false) {
          setEngine("browser");
        }
      })
      .catch(() => {
        // Keep default if health check fails
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progressMap));
    } catch {
      // Ignore storage quota errors
    }
  }, [progressMap]);

  const activeUnit = getUnitById(activeUnitId);
  const currentIndex = CURRICULUM_UNITS.findIndex((u) => u.id === activeUnit.id);
  const prevUnit = currentIndex > 0 ? CURRICULUM_UNITS[currentIndex - 1] : null;
  const nextUnit =
    currentIndex < CURRICULUM_UNITS.length - 1
      ? CURRICULUM_UNITS[currentIndex + 1]
      : null;

  const handleSelectUnit = useCallback(
    (id: string) => {
      audio.stopAll();
      setActiveUnitId(id);
      setMobileMenuOpen(false);
    },
    [audio]
  );

  const markComplete = useCallback(
    (
      unitId: string,
      field:
        | "completedFillIds"
        | "completedBuilderIds"
        | "completedListeningIds"
        | "completedPracticalIds",
      itemId: string
    ) => {
      setProgressMap((prev) => {
        const existing = prev[unitId] ?? {
          completedFillIds: [],
          completedBuilderIds: [],
          completedListeningIds: [],
          completedPracticalIds: [],
          audioListened: false,
        };
        const currentList = existing[field] ?? [];
        if (currentList.includes(itemId)) return prev;
        return {
          ...prev,
          [unitId]: {
            ...existing,
            [field]: [...currentList, itemId],
          },
        };
      });
    },
    []
  );

  const markAudioListened = useCallback((unitId: string) => {
    setProgressMap((prev) => {
      const existing = prev[unitId] ?? {
        completedFillIds: [],
        completedBuilderIds: [],
        completedListeningIds: [],
        completedPracticalIds: [],
        audioListened: false,
      };
      if (existing.audioListened) return prev;
      return {
        ...prev,
        [unitId]: {
          ...existing,
          audioListened: true,
        },
      };
    });
  }, []);

  const unitProgress = progressMap[activeUnit.id] ?? {
    completedFillIds: [],
    completedBuilderIds: [],
    completedListeningIds: [],
    completedPracticalIds: [],
    audioListened: false,
  };
  const { completed, total } = getUnitCompletion(activeUnit, progressMap);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-zinc-900">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-[#FAF9F6]/95 backdrop-blur-xs border-b border-stone-200 px-4 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            aria-label="Open curriculum menu"
            onClick={() => setMobileMenuOpen((o) => !o)}
            className="lg:hidden p-2 -ml-2 rounded-lg text-zinc-700 hover:bg-stone-200/70 cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleSelectUnit(CURRICULUM_UNITS[0].id);
              setActiveTab("grammar");
            }}
            className="text-xl font-bold tracking-tight text-zinc-900 font-display whitespace-nowrap shrink-0"
          >
            Haltestelle
          </a>
        </div>

        {/* Zone 2: Concise single-line nav links */}
        <nav
          aria-label="Primary sections"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
        >
          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            className="lg:hidden hover:text-zinc-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Curriculum
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("grammar")}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "grammar"
                ? "border-[#B91C1C] text-zinc-900 font-semibold"
                : "border-transparent hover:text-zinc-900"
            }`}
          >
            Grammar
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("vocabulary")}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "vocabulary"
                ? "border-[#B91C1C] text-zinc-900 font-semibold"
                : "border-transparent hover:text-zinc-900"
            }`}
          >
            Vocabulary
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("audio")}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "audio"
                ? "border-[#B91C1C] text-zinc-900 font-semibold"
                : "border-transparent hover:text-zinc-900"
            }`}
          >
            Audio
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("exercises")}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "exercises"
                ? "border-[#B91C1C] text-zinc-900 font-semibold"
                : "border-transparent hover:text-zinc-900"
            }`}
          >
            Exercises
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab("exercises")}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#B91C1C] rounded-lg hover:bg-[#991B1B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Practice Unit
          </button>
        </div>
      </header>

      {/* Main Split Layout: Desktop Rail + Content Stage */}
      <div className="flex-1 flex relative">
        {/* Desktop Persistent Curriculum Rail */}
        <div className="hidden lg:block w-[310px] shrink-0">
          <div className="sticky top-16 h-[calc(100vh-4rem)]">
            <CurriculumRail
              units={CURRICULUM_UNITS}
              activeUnitId={activeUnit.id}
              progressMap={progressMap}
              onSelectUnit={handleSelectUnit}
              onResetProgress={() => setProgressMap({})}
            />
          </div>
        </div>

        {/* Mobile Curriculum Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-40 lg:hidden flex">
            <div className="w-[300px] max-w-[85vw] h-full shadow-xl">
              <CurriculumRail
                units={CURRICULUM_UNITS}
                activeUnitId={activeUnit.id}
                progressMap={progressMap}
                onSelectUnit={handleSelectUnit}
                onResetProgress={() => setProgressMap({})}
              />
            </div>
            <div
              className="flex-1 bg-black/30"
              onClick={() => setMobileMenuOpen(false)}
            />
          </div>
        )}

        {/* Primary Learning Stage */}
        <main className="flex-1 min-w-0 px-4 sm:px-8 lg:px-12 py-8 lg:py-10">
          <div className="max-w-5xl mx-auto space-y-8">
            {/* Editorial Unit Hero Split (Zero-Pill Metadata + Visual Scene) */}
            <header className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch border-b border-stone-200 pb-8">
              <div className="xl:col-span-7 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 font-mono">
                    <span className="font-semibold text-zinc-800">
                      Lektion {activeUnit.numberLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">Seite {activeUnit.page}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeUnit.cefrLevel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeUnit.teachingHours}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {completed}/{total} completed
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <h1 className="text-3xl sm:text-4xl font-semibold text-zinc-900 tracking-tight font-display">
                        {activeUnit.title}
                      </h1>
                      <p className="text-base text-zinc-600 max-w-xl">
                        {activeUnit.subtitle}
                      </p>
                    </div>

                    {/* Chapter Switcher Arrows */}
                    <div className="flex items-center gap-2 shrink-0 pt-1">
                      <button
                        type="button"
                        disabled={!prevUnit}
                        onClick={() => prevUnit && handleSelectUnit(prevUnit.id)}
                        aria-label="Previous unit"
                        className="p-2 rounded-lg border border-stone-300 text-zinc-700 hover:bg-white disabled:opacity-35 transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        disabled={!nextUnit}
                        onClick={() => nextUnit && handleSelectUnit(nextUnit.id)}
                        aria-label="Next unit"
                        className="p-2 rounded-lg border border-stone-300 text-zinc-700 hover:bg-white disabled:opacity-35 transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Workspace Mode Segmented Switcher */}
                <div
                  className="inline-flex flex-wrap items-center gap-1 p-1 bg-stone-200/70 rounded-lg border border-stone-200 self-start"
                  role="tablist"
                  aria-label="Learning modules"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === "grammar"}
                    onClick={() => setActiveTab("grammar")}
                    className={`inline-flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeTab === "grammar"
                        ? "bg-white text-zinc-900 shadow-xs"
                        : "text-zinc-600 hover:text-zinc-900"
                    }`}
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>Grammar</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === "vocabulary"}
                    onClick={() => setActiveTab("vocabulary")}
                    className={`inline-flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeTab === "vocabulary"
                        ? "bg-white text-zinc-900 shadow-xs"
                        : "text-zinc-600 hover:text-zinc-900"
                    }`}
                  >
                    <Layers className="w-4 h-4" />
                    <span>Vocabulary &amp; Goals</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === "audio"}
                    onClick={() => setActiveTab("audio")}
                    className={`inline-flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeTab === "audio"
                        ? "bg-white text-zinc-900 shadow-xs"
                        : "text-zinc-600 hover:text-zinc-900"
                    }`}
                  >
                    <Headphones className="w-4 h-4" />
                    <span>Audio</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === "exercises"}
                    onClick={() => setActiveTab("exercises")}
                    className={`inline-flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeTab === "exercises"
                        ? "bg-white text-zinc-900 shadow-xs"
                        : "text-zinc-600 hover:text-zinc-900"
                    }`}
                  >
                    <PenTool className="w-4 h-4" />
                    <span>Exercises ({completed}/{total})</span>
                  </button>
                </div>
              </div>

              <div className="xl:col-span-5">
                <UnitVisualBanner unit={activeUnit} />
              </div>
            </header>

            {/* Global Audio Error Banner across Grammar, Audio & Exercises */}
            {audio.error && (
              <div
                role="alert"
                className="bg-red-50 border border-red-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <div className="text-sm font-semibold text-red-900">
                      Audio Playback Notice
                    </div>
                    <p className="text-xs text-red-800">{audio.error}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {engine === "studio" && (
                    <button
                      type="button"
                      onClick={() => {
                        audio.clearError();
                        setEngine("browser");
                      }}
                      className="px-3.5 py-2 text-xs font-medium rounded-lg bg-white border border-red-300 text-red-900 hover:bg-red-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Use Browser Voice
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={audio.clearError}
                    className="px-3 py-2 text-xs font-medium text-red-800 hover:text-red-950 cursor-pointer"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            )}

            {/* Active Module View */}
            {activeTab === "grammar" && (
              <GrammarLab
                unit={activeUnit}
                audioState={audio}
                onSpeak={audio.play}
              />
            )}

            {activeTab === "vocabulary" && (
              <VocabularyDeck
                unit={activeUnit}
                audioState={audio}
                onSpeak={audio.play}
              />
            )}

            {activeTab === "audio" && (
              <AudioStudio
                unit={activeUnit}
                engine={engine}
                speed={speed}
                audioState={audio}
                onEngineChange={setEngine}
                onSpeedChange={setSpeed}
                onSpeak={audio.play}
                onMarkAudioListened={markAudioListened}
                onClearError={audio.clearError}
              />
            )}

            {activeTab === "exercises" && (
              <ExerciseSuite
                unit={activeUnit}
                progress={unitProgress}
                audioState={audio}
                onSpeak={audio.play}
                onCompleteFill={(uId, itemId) =>
                  markComplete(uId, "completedFillIds", itemId)
                }
                onCompleteBuilder={(uId, itemId) =>
                  markComplete(uId, "completedBuilderIds", itemId)
                }
                onCompleteListening={(uId, itemId) =>
                  markComplete(uId, "completedListeningIds", itemId)
                }
                onCompletePractical={(uId, itemId) =>
                  markComplete(uId, "completedPracticalIds", itemId)
                }
              />
            )}

            {/* Unit Footer Navigation */}
            <footer className="pt-6 border-t border-stone-200 flex items-center justify-between gap-4">
              {prevUnit ? (
                <button
                  type="button"
                  onClick={() => handleSelectUnit(prevUnit.id)}
                  className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>
                    {prevUnit.kind === "chapter"
                      ? `${prevUnit.numberLabel}. ${prevUnit.title}`
                      : prevUnit.title}
                  </span>
                </button>
              ) : (
                <span />
              )}

              {nextUnit && (
                <button
                  type="button"
                  onClick={() => handleSelectUnit(nextUnit.id)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#B91C1C] hover:text-[#991B1B] transition-colors cursor-pointer"
                >
                  <span>
                    Next:{" "}
                    {nextUnit.kind === "chapter"
                      ? `${nextUnit.numberLabel}. ${nextUnit.title}`
                      : nextUnit.title}
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}
