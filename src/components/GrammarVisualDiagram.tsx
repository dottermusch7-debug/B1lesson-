import { useState } from "react";
import { Volume2, ArrowRight } from "lucide-react";
import { SpeakOptions } from "../utils/audioPlayer";

interface GrammarVisualDiagramProps {
  unitId: string;
  onSpeak: (opts: SpeakOptions) => void;
}

function SpatialRoomLab({ onSpeak }: { onSpeak: (opts: SpeakOptions) => void }) {
  const [mode, setMode] = useState<"wohin" | "wo">("wohin");
  const [item, setItem] = useState<"buch" | "lampe" | "bild">("buch");

  const scenarios = {
    buch: {
      wohin: {
        verb: "legen",
        sentence: "Ich lege das Buch auf den Tisch.",
        english: "I lay the book onto the table (movement -> Accusative).",
        caseLabel: "Wohin? · Akkusativ (auf den Tisch)",
      },
      wo: {
        verb: "liegen",
        sentence: "Das Buch liegt auf dem Tisch.",
        english: "The book is lying on the table (location -> Dative).",
        caseLabel: "Wo? · Dativ (auf dem Tisch)",
      },
    },
    lampe: {
      wohin: {
        verb: "stellen",
        sentence: "Ich stelle die Lampe neben das Sofa.",
        english: "I place the lamp next to the sofa (movement -> Accusative).",
        caseLabel: "Wohin? · Akkusativ (neben das Sofa)",
      },
      wo: {
        verb: "stehen",
        sentence: "Die Lampe steht neben dem Sofa.",
        english: "The lamp is standing next to the sofa (location -> Dative).",
        caseLabel: "Wo? · Dativ (neben dem Sofa)",
      },
    },
    bild: {
      wohin: {
        verb: "hängen (hängte)",
        sentence: "Ich hänge das Bild an die Wand.",
        english: "I hang the picture onto the wall (movement -> Accusative).",
        caseLabel: "Wohin? · Akkusativ (an die Wand)",
      },
      wo: {
        verb: "hängen (hing)",
        sentence: "Das Bild hängt an der Wand.",
        english: "The picture is hanging on the wall (location -> Dative).",
        caseLabel: "Wo? · Dativ (an der Wand)",
      },
    },
  };

  const current = scenarios[item][mode];

  return (
    <div className="bg-white border border-stone-200 rounded-xl p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-4">
        <div>
          <h4 className="text-base font-semibold text-zinc-900">
            Visual Spatial Lab: Wohin? (Akkusativ) vs. Wo? (Dativ)
          </h4>
          <p className="text-sm text-zinc-600">
            Toggle action vs. resting state to see the case and verb pair shift.
          </p>
        </div>

        <div className="inline-flex items-center p-1 bg-stone-100 rounded-lg border border-stone-200 shrink-0">
          <button
            type="button"
            onClick={() => setMode("wohin")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              mode === "wohin"
                ? "bg-[#B91C1C] text-white"
                : "text-zinc-700 hover:text-zinc-900"
            }`}
          >
            Wohin? (Akkusativ)
          </button>
          <button
            type="button"
            onClick={() => setMode("wo")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              mode === "wo"
                ? "bg-sky-700 text-white"
                : "text-zinc-700 hover:text-zinc-900"
            }`}
          >
            Wo? (Dativ)
          </button>
        </div>
      </div>

      {/* Object Selector */}
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            { id: "buch", label: "Buch (legen / liegen)" },
            { id: "lampe", label: "Lampe (stellen / stehen)" },
            { id: "bild", label: "Bild (hängen / hängen)" },
          ] as const
        ).map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => setItem(opt.id)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
              item === opt.id
                ? "bg-zinc-900 text-white border-zinc-900"
                : "bg-white text-zinc-700 border-stone-300 hover:border-zinc-900"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* SVG Room Diagram */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        <div className="md:col-span-7 rounded-xl border border-stone-200 overflow-hidden bg-[#FAF9F6]">
          <svg
            viewBox="0 0 420 210"
            className="w-full h-auto"
            role="img"
            aria-label={current.sentence}
          >
            {/* Room wall & floor */}
            <rect x="0" y="0" width="420" height="158" fill="#FAF9F6" />
            <rect x="0" y="158" width="420" height="52" fill="#EDE8DC" />
            <line x1="0" y1="158" x2="420" y2="158" stroke="#D6D0C4" strokeWidth="2" />

            {/* Wall picture frame target */}
            <rect
              x="54"
              y="36"
              width="74"
              height="52"
              rx="2"
              fill={item === "bild" ? "#FEF3C7" : "#F3F4F6"}
              stroke={item === "bild" ? "#B91C1C" : "#A1A1AA"}
              strokeWidth="2"
              strokeDasharray={item === "bild" && mode === "wohin" ? "4 3" : "none"}
            />
            {item === "bild" && (
              <g>
                <polygon points="64,78 86,52 104,70 116,58 122,78" fill="#4D7C5D" />
                {mode === "wohin" && (
                  <path
                    d="M 155 110 Q 125 90 105 76"
                    fill="none"
                    stroke="#B91C1C"
                    strokeWidth="2.5"
                    markerEnd="url(#arrowRed)"
                  />
                )}
              </g>
            )}

            {/* Sofa */}
            <g>
              <rect x="155" y="112" width="110" height="46" rx="6" fill="#D97706" fillOpacity="0.25" stroke="#78350F" strokeWidth="2" />
              <rect x="165" y="96" width="90" height="22" rx="4" fill="#D97706" fillOpacity="0.35" stroke="#78350F" strokeWidth="2" />
            </g>

            {/* Lamp next to sofa */}
            <g>
              <line x1="298" y1="95" x2="298" y2="158" stroke="#27272A" strokeWidth="2.5" />
              <polygon
                points="283,95 313,95 306,74 290,74"
                fill={item === "lampe" ? "#FDE047" : "#E5E7EB"}
                stroke="#27272A"
                strokeWidth="2"
              />
              <line x1="286" y1="158" x2="310" y2="158" stroke="#27272A" strokeWidth="3" />
              {item === "lampe" && mode === "wohin" && (
                <path
                  d="M 358 128 L 316 128"
                  fill="none"
                  stroke="#B91C1C"
                  strokeWidth="2.5"
                  markerEnd="url(#arrowRed)"
                />
              )}
            </g>

            {/* Table + Book */}
            <g>
              <rect x="330" y="128" width="68" height="8" fill="#92400E" />
              <line x1="338" y1="136" x2="338" y2="158" stroke="#78350F" strokeWidth="3" />
              <line x1="390" y1="136" x2="390" y2="158" stroke="#78350F" strokeWidth="3" />
              {item === "buch" && (
                <g>
                  <rect
                    x={mode === "wohin" ? 350 : 350}
                    y={mode === "wohin" ? 96 : 118}
                    width="28"
                    height="9"
                    rx="1.5"
                    fill="#B91C1C"
                    stroke="#7F1D1D"
                    strokeWidth="1.5"
                  />
                  {mode === "wohin" && (
                    <path
                      d="M 364 78 L 364 114"
                      fill="none"
                      stroke="#B91C1C"
                      strokeWidth="2.5"
                      markerEnd="url(#arrowRed)"
                    />
                  )}
                </g>
              )}
            </g>

            <defs>
              <marker
                id="arrowRed"
                viewBox="0 0 10 10"
                refX="7"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#B91C1C" />
              </marker>
            </defs>
          </svg>
        </div>

        <div className="md:col-span-5 space-y-3">
          <div className="text-xs font-mono font-semibold uppercase tracking-wide text-zinc-500">
            {current.caseLabel}
          </div>
          <p className="text-lg font-semibold text-zinc-900">
            {current.sentence}
          </p>
          <p className="text-sm text-zinc-600">{current.english}</p>
          <div className="text-xs font-mono text-zinc-700 bg-stone-100 px-3 py-2 rounded-lg border border-stone-200">
            Verb: <span className="font-semibold">{current.verb}</span>
          </div>
          <button
            type="button"
            onClick={() =>
              onSpeak({
                id: `visual-spatial-${item}-${mode}`,
                text: current.sentence,
                voiceName: "Kore",
              })
            }
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg bg-[#B91C1C] text-white hover:bg-[#991B1B] transition-colors cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>Hear Comparison</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function TimelineVisual({
  unitId,
  onSpeak,
}: {
  unitId: string;
  onSpeak: (opts: SpeakOptions) => void;
}) {
  const isPlusquam = unitId === "kapitel-16";
  const steps = isPlusquam
    ? [
        {
          id: "t1",
          tag: "Ereignis 1 (Vorher)",
          tense: "Plusquamperfekt",
          example: "Nachdem ich den Vertrag unterschrieben hatte,",
        },
        {
          id: "t2",
          tag: "Ereignis 2 (Danach)",
          tense: "Präteritum / Perfekt",
          example: "zog ich nach Wien um.",
        },
        {
          id: "t3",
          tag: "Heute",
          tense: "Präsens",
          example: "Hier bleibe ich gern.",
        },
      ]
    : [
        {
          id: "t1",
          tag: "Vergangenheit",
          tense: "vor + Dativ / Präteritum",
          example: "Vor einem Jahr begann ich mit dem Training.",
        },
        {
          id: "t2",
          tag: "Bis Heute",
          tense: "seit + Dativ",
          example: "Seit sechs Monaten trainiere ich im Verein.",
        },
        {
          id: "t3",
          tag: "Zukunft",
          tense: "sich freuen auf",
          example: "Ich freue mich auf das nächste Turnier.",
        },
      ];

  const [selected, setSelected] = useState(0);

  return (
    <div className="bg-white border border-stone-200 rounded-xl p-6 space-y-5">
      <div>
        <h4 className="text-base font-semibold text-zinc-900">
          Visual Time Axis
        </h4>
        <p className="text-sm text-zinc-600">
          Select a point on the timeline to inspect how German tenses and time prepositions anchor events.
        </p>
      </div>

      {/* Horizontal SVG Axis */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {steps.map((step, idx) => {
          const active = selected === idx;
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => setSelected(idx)}
              className={`text-left p-4 rounded-xl border transition-colors cursor-pointer space-y-1.5 ${
                active
                  ? "bg-red-50/50 border-[#B91C1C]"
                  : "bg-[#FAF9F6] border-stone-200 hover:border-stone-400"
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono">
                <span className={active ? "text-[#B91C1C] font-semibold" : "text-zinc-500"}>
                  {step.tag}
                </span>
                <span className="tabular-nums text-zinc-400">0{idx + 1}</span>
              </div>
              <div className="text-sm font-semibold text-zinc-900">
                {step.tense}
              </div>
              <p className="text-sm text-zinc-700">{step.example}</p>
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-stone-200">
        <span className="text-sm font-medium text-zinc-800">
          {steps[selected].example}
        </span>
        <button
          type="button"
          onClick={() =>
            onSpeak({
              id: `timeline-${unitId}-${selected}`,
              text: steps[selected].example,
              voiceName: "Kore",
            })
          }
          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg bg-[#B91C1C] text-white hover:bg-[#991B1B] transition-colors shrink-0 cursor-pointer"
        >
          <Volume2 className="w-3.5 h-3.5" />
          <span>Listen</span>
        </button>
      </div>
    </div>
  );
}

function PassiveTransformVisual({
  onSpeak,
}: {
  onSpeak: (opts: SpeakOptions) => void;
}) {
  const [voice, setVoice] = useState<"active" | "passive">("active");
  const activeSentence = "Die Behörde prüft Ihr Diplom.";
  const passiveSentence = "Ihr Diplom wird von der Behörde geprüft.";

  return (
    <div className="bg-white border border-stone-200 rounded-xl p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-4">
        <div>
          <h4 className="text-base font-semibold text-zinc-900">
            Visual Voice Transformation: Aktiv ↔ Passiv
          </h4>
          <p className="text-sm text-zinc-600">
            Switch between Active and Passive to watch the object become the new subject.
          </p>
        </div>
        <div className="inline-flex items-center p-1 bg-stone-100 rounded-lg border border-stone-200 shrink-0">
          <button
            type="button"
            onClick={() => setVoice("active")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
              voice === "active" ? "bg-zinc-900 text-white" : "text-zinc-700"
            }`}
          >
            Aktiv
          </button>
          <button
            type="button"
            onClick={() => setVoice("passive")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
              voice === "passive" ? "bg-[#B91C1C] text-white" : "text-zinc-700"
            }`}
          >
            Passiv
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 bg-[#FAF9F6] border border-stone-200 rounded-xl p-5">
        {voice === "active" ? (
          <>
            <div className="px-3.5 py-2 rounded-lg border border-slate-300 bg-slate-100 text-sm font-semibold text-slate-900">
              Die Behörde <span className="block text-[11px] font-mono font-normal text-slate-600">Subjekt (Agens)</span>
            </div>
            <ArrowRight className="w-4 h-4 text-zinc-400" />
            <div className="px-3.5 py-2 rounded-lg border border-red-300 bg-red-50 text-sm font-semibold text-red-900">
              prüft <span className="block text-[11px] font-mono font-normal text-red-700">Verb (Präsens)</span>
            </div>
            <ArrowRight className="w-4 h-4 text-zinc-400" />
            <div className="px-3.5 py-2 rounded-lg border border-emerald-300 bg-emerald-50 text-sm font-semibold text-emerald-900">
              Ihr Diplom. <span className="block text-[11px] font-mono font-normal text-emerald-700">Akkusativobjekt</span>
            </div>
          </>
        ) : (
          <>
            <div className="px-3.5 py-2 rounded-lg border border-emerald-300 bg-emerald-50 text-sm font-semibold text-emerald-900">
              Ihr Diplom <span className="block text-[11px] font-mono font-normal text-emerald-700">Neues Subjekt!</span>
            </div>
            <ArrowRight className="w-4 h-4 text-zinc-400" />
            <div className="px-3.5 py-2 rounded-lg border border-red-300 bg-red-50 text-sm font-semibold text-red-900">
              wird <span className="block text-[11px] font-mono font-normal text-red-700">Hilfsverb (Pos. 2)</span>
            </div>
            <div className="px-3.5 py-2 rounded-lg border border-slate-300 bg-slate-100 text-sm font-semibold text-slate-900">
              von der Behörde <span className="block text-[11px] font-mono font-normal text-slate-600">von + Dativ (optional)</span>
            </div>
            <div className="px-3.5 py-2 rounded-lg border border-red-300 bg-red-50 text-sm font-semibold text-red-900">
              geprüft. <span className="block text-[11px] font-mono font-normal text-red-700">Partizip II (Ende)</span>
            </div>
          </>
        )}
      </div>

      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-zinc-800">
          {voice === "active" ? activeSentence : passiveSentence}
        </span>
        <button
          type="button"
          onClick={() =>
            onSpeak({
              id: `passive-vis-${voice}`,
              text: voice === "active" ? activeSentence : passiveSentence,
              voiceName: "Kore",
            })
          }
          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg bg-[#B91C1C] text-white hover:bg-[#991B1B] transition-colors cursor-pointer"
        >
          <Volume2 className="w-3.5 h-3.5" />
          <span>Listen</span>
        </button>
      </div>
    </div>
  );
}

function CaseAndBridgeVisual({
  unitId,
  onSpeak,
}: {
  unitId: string;
  onSpeak: (opts: SpeakOptions) => void;
}) {
  const isHaltestelleE = unitId === "haltestelle-e";
  const [mode, setMode] = useState<number>(0);

  const items = isHaltestelleE
    ? [
        {
          label: "Sache (wo- / da-)",
          left: "Worauf freust du dich?",
          right: "Ich freue mich darauf.",
          note: "Thing / Event + vowel preposition -> add -r- (wo-r-auf / da-r-auf)",
          speak: "Worauf freust du dich? Ich freue mich darauf.",
        },
        {
          label: "Person (Präp + wen/wem)",
          left: "Auf wen wartest du?",
          right: "Auf meinen Trainer.",
          note: "Person -> keep preposition separate (auf + wen / mit + wem)",
          speak: "Auf wen wartest du? Auf meinen Trainer.",
        },
      ]
    : [
        {
          label: "Nominativ (der)",
          left: "Der Freiwillige,",
          right: "der heute hilft, kommt aus Graz.",
          note: "Subject inside relative clause -> Nominativ: der",
          speak: "Der Freiwillige, der heute hilft, kommt aus Graz.",
        },
        {
          label: "Akkusativ (den)",
          left: "Der Freiwillige,",
          right: "den wir gestern trafen, hilft gern.",
          note: "Direct object (wir trafen wen?) -> Akkusativ: den",
          speak: "Der Freiwillige, den wir gestern trafen, hilft gern.",
        },
        {
          label: "Dativ (dem / denen)",
          left: "Die Senioren,",
          right: "denen wir beim Einkaufen helfen, freuen sich.",
          note: "'helfen' takes Dative Plural -> denen",
          speak: "Die Senioren, denen wir beim Einkaufen helfen, freuen sich.",
        },
      ];

  const active = items[mode] ?? items[0];

  return (
    <div className="bg-white border border-stone-200 rounded-xl p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-4">
        <div>
          <h4 className="text-base font-semibold text-zinc-900">
            {isHaltestelleE
              ? "Visual Question & Reference Bridge: Sache vs. Person"
              : "Visual Case Bridge: Relative Pronouns"}
          </h4>
          <p className="text-sm text-zinc-600">
            Switch forms to see how the connector adapts to meaning and case.
          </p>
        </div>

        <div className="inline-flex flex-wrap items-center p-1 bg-stone-100 rounded-lg border border-stone-200 shrink-0">
          {items.map((item, idx) => (
            <button
              key={item.label}
              type="button"
              onClick={() => setMode(idx)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                mode === idx
                  ? "bg-[#B91C1C] text-white"
                  : "text-zinc-700 hover:text-zinc-900"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 bg-[#FAF9F6] border border-stone-200 rounded-xl p-5">
        <div className="px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-zinc-900">
          {active.left}
        </div>
        <ArrowRight className="w-4 h-4 text-[#B91C1C]" />
        <div className="px-4 py-2.5 rounded-lg border border-red-300 bg-red-50 text-sm font-semibold text-red-950">
          {active.right}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <span className="text-xs font-mono text-zinc-600">{active.note}</span>
        <button
          type="button"
          onClick={() =>
            onSpeak({
              id: `bridge-${unitId}-${mode}`,
              text: active.speak,
              voiceName: "Kore",
            })
          }
          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg bg-[#B91C1C] text-white hover:bg-[#991B1B] transition-colors shrink-0 cursor-pointer"
        >
          <Volume2 className="w-3.5 h-3.5" />
          <span>Listen</span>
        </button>
      </div>
    </div>
  );
}

export function GrammarVisualDiagram({
  unitId,
  onSpeak,
}: GrammarVisualDiagramProps) {
  if (unitId === "kapitel-14" || unitId === "haltestelle-g") {
    return <SpatialRoomLab onSpeak={onSpeak} />;
  }
  if (
    unitId === "kapitel-12" ||
    unitId === "haltestelle-f" ||
    unitId === "kapitel-15"
  ) {
    return <PassiveTransformVisual onSpeak={onSpeak} />;
  }
  if (
    unitId === "kapitel-10" ||
    unitId === "kapitel-11" ||
    unitId === "kapitel-16"
  ) {
    return <TimelineVisual unitId={unitId} onSpeak={onSpeak} />;
  }
  return <CaseAndBridgeVisual unitId={unitId} onSpeak={onSpeak} />;
}
