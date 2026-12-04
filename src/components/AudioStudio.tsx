import { useState } from "react";
import {
  Play,
  Square,
  Volume2,
  Loader2,
  Eye,
  EyeOff,
} from "lucide-react";
import { ChapterUnit } from "../types/curriculum";
import { AudioEngine, AudioState, SpeakOptions } from "../utils/audioPlayer";

interface AudioStudioProps {
  unit: ChapterUnit;
  engine: AudioEngine;
  speed: number;
  audioState: AudioState;
  onEngineChange: (engine: AudioEngine) => void;
  onSpeedChange: (speed: number) => void;
  onSpeak: (opts: SpeakOptions) => void;
  onMarkAudioListened: (unitId: string) => void;
  onClearError: () => void;
}

function formatSec(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function AudioStudio({
  unit,
  engine,
  speed,
  audioState,
  onEngineChange,
  onSpeedChange,
  onSpeak,
  onMarkAudioListened,
  onClearError,
}: AudioStudioProps) {
  const [showTranslations, setShowTranslations] = useState(true);

  const { audioSection } = unit;
  const fullDialogueId = `dialogue-full-${unit.id}`;
  const isFullPlaying =
    audioState.activeId === fullDialogueId && audioState.isPlaying;
  const isFullLoading =
    audioState.activeId === fullDialogueId && audioState.isLoading;

  const handlePlayFullDialogue = () => {
    onMarkAudioListened(unit.id);
    onSpeak({
      id: fullDialogueId,
      dialogue: audioSection.turns.map((t) => ({
        speaker: t.speaker,
        text: t.german,
        voiceName: t.voiceName,
      })),
    });
  };

  return (
    <div className="space-y-8">
      {/* Studio Controls Toolbar */}
      <section className="bg-white border border-stone-200 rounded-xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-medium text-zinc-500">Voice Engine</span>
          <div className="inline-flex items-center p-1 bg-stone-100 rounded-lg border border-stone-200">
            <button
              type="button"
              onClick={() => {
                onClearError();
                onEngineChange("studio");
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                engine === "studio"
                  ? "bg-white text-zinc-900 shadow-xs"
                  : "text-zinc-600 hover:text-zinc-900"
              }`}
            >
              Studio Voice (AI)
            </button>
            <button
              type="button"
              onClick={() => {
                onClearError();
                onEngineChange("browser");
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                engine === "browser"
                  ? "bg-white text-zinc-900 shadow-xs"
                  : "text-zinc-600 hover:text-zinc-900"
              }`}
            >
              Browser Voice
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-zinc-500">Pace</span>
            <div className="inline-flex items-center p-1 bg-stone-100 rounded-lg border border-stone-200">
              {[0.8, 1.0, 1.15].map((rate) => (
                <button
                  key={rate}
                  type="button"
                  onClick={() => onSpeedChange(rate)}
                  className={`px-2.5 py-1 text-xs font-mono tabular-nums rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    speed === rate
                      ? "bg-white text-zinc-900 shadow-xs font-semibold"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  {rate.toFixed(rate === 1 ? 1 : 2)}x
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowTranslations((v) => !v)}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border border-stone-300 text-zinc-700 hover:bg-stone-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {showTranslations ? (
              <EyeOff className="w-3.5 h-3.5" />
            ) : (
              <Eye className="w-3.5 h-3.5" />
            )}
            <span>{showTranslations ? "Hide English" : "Show English"}</span>
          </button>
        </div>
      </section>

      {/* Main Dialogue Stage */}
      <section className="bg-white border border-stone-200 rounded-xl overflow-hidden">
        <div className="p-6 md:p-8 border-b border-stone-200 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <div className="text-xs font-mono text-zinc-500">
              Hörtext &amp; Dialog · {audioSection.turns.length} Turns
            </div>
            <h3 className="text-xl md:text-2xl font-semibold text-zinc-900 font-display">
              {audioSection.title}
            </h3>
            <p className="text-sm text-zinc-600">{audioSection.setting}</p>
          </div>

          <button
            type="button"
            onClick={handlePlayFullDialogue}
            className="inline-flex items-center justify-center gap-2.5 px-5 py-3 text-sm font-semibold rounded-lg bg-[#B91C1C] text-white hover:bg-[#991B1B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isFullLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : isFullPlaying ? (
              <Square className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current" />
            )}
            <span>
              {isFullLoading
                ? "Preparing Audio..."
                : isFullPlaying
                  ? "Stop Dialogue"
                  : "Play Full Dialogue"}
            </span>
          </button>
        </div>

        {/* Real Audio Progress Bar */}
        {(isFullPlaying || isFullLoading) && (
          <div className="px-6 md:px-8 py-3 bg-stone-50 border-b border-stone-200 flex items-center gap-4">
            <div className="flex-1 h-1.5 bg-stone-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#B91C1C] transition-all duration-150"
                style={{ width: `${Math.round(audioState.progress * 100)}%` }}
              />
            </div>
            {audioState.duration > 0 && (
              <span className="text-xs font-mono tabular-nums text-zinc-600 shrink-0">
                {formatSec(audioState.currentTime)} / {formatSec(audioState.duration)}
              </span>
            )}
          </div>
        )}

        {/* Dialogue Lines */}
        <div className="divide-y divide-stone-200">
          {audioSection.turns.map((turn) => {
            const turnSpeakId = `turn-${turn.id}`;
            const isTurnPlaying =
              audioState.activeId === turnSpeakId && audioState.isPlaying;
            const isTurnLoading =
              audioState.activeId === turnSpeakId && audioState.isLoading;

            return (
              <div
                key={turn.id}
                className={`p-5 md:px-8 flex items-start justify-between gap-4 transition-colors ${
                  isTurnPlaying ? "bg-red-50/40" : "hover:bg-stone-50/70"
                }`}
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2 text-xs text-zinc-500">
                    <span className="font-semibold text-zinc-900">
                      {turn.speaker}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">
                      {isTurnPlaying ? "Playing" : "Click speaker to replay"}
                    </span>
                  </div>
                  <p className="text-base md:text-[17px] leading-relaxed font-medium text-zinc-900">
                    {turn.german}
                  </p>
                  {showTranslations && (
                    <p className="text-sm text-zinc-600">{turn.english}</p>
                  )}
                </div>

                <button
                  type="button"
                  aria-label={`Play line by ${turn.speaker}`}
                  onClick={() => {
                    onMarkAudioListened(unit.id);
                    onSpeak({
                      id: turnSpeakId,
                      text: turn.german,
                      voiceName: turn.voiceName,
                    });
                  }}
                  className={`p-2.5 rounded-lg border transition-colors shrink-0 cursor-pointer ${
                    isTurnPlaying
                      ? "bg-[#B91C1C] text-white border-[#B91C1C]"
                      : "bg-white text-zinc-700 border-stone-200 hover:border-stone-400"
                  }`}
                >
                  {isTurnLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : isTurnPlaying ? (
                    <Square className="w-4 h-4 fill-current" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Key Vocabulary & Phrases Deck */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-semibold text-zinc-900">
            Key Phrases &amp; Pronunciation Practice
          </h4>
          <span className="text-xs font-mono text-zinc-500 tabular-nums">
            {audioSection.keyPhrases.length} phrases
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {audioSection.keyPhrases.map((phrase) => {
            const phraseId = `phrase-${phrase.id}`;
            const isPhrasePlaying =
              audioState.activeId === phraseId && audioState.isPlaying;
            const isPhraseLoading =
              audioState.activeId === phraseId && audioState.isLoading;

            return (
              <div
                key={phrase.id}
                className="bg-white border border-stone-200 rounded-xl p-5 flex items-start justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="text-xs font-mono text-zinc-500">
                    {phrase.grammarNote}
                  </div>
                  <p className="text-[15px] font-semibold text-zinc-900 leading-snug">
                    {phrase.german}
                  </p>
                  {showTranslations && (
                    <p className="text-sm text-zinc-600">{phrase.english}</p>
                  )}
                </div>
                <button
                  type="button"
                  aria-label={`Pronounce: ${phrase.german}`}
                  onClick={() =>
                    onSpeak({
                      id: phraseId,
                      text: phrase.german,
                      voiceName: "Kore",
                    })
                  }
                  className={`p-2.5 rounded-lg border transition-colors shrink-0 cursor-pointer ${
                    isPhrasePlaying
                      ? "bg-[#B91C1C] text-white border-[#B91C1C]"
                      : "bg-stone-50 text-zinc-700 border-stone-200 hover:border-stone-400"
                  }`}
                >
                  {isPhraseLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : isPhrasePlaying ? (
                    <Square className="w-4 h-4 fill-current" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
