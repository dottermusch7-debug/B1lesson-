import { useState } from "react";
import { Volume2, ArrowRight } from "lucide-react";
import { SpeakOptions } from "../utils/audioPlayer";

interface GrammarVisualDiagramProps {
  unitId: string;
  onSpeak: (opts: SpeakOptions) => void;
}

function Lesson15OfficeVisual({
  onSpeak,
}: {
  onSpeak: (opts: SpeakOptions) => void;
}) {
  const [selectedField, setSelectedField] = useState(0);
  const [voiceMode, setVoiceMode] = useState<"active" | "passive">("passive");

  const formFields = [
    {
      label: "Familienname / Vorname",
      sample: "Al-Mansoor, Tariq",
      phrase: "Mein Familienname ist Al-Mansoor, mein Vorname ist Tariq.",
      tip: "Write exactly as printed in your Reisepass.",
    },
    {
      label: "Geburtsdatum & -ort",
      sample: "14.05.1994, Amman",
      phrase: "Ich bin am vierzehnten Mai neunzehnhundertvierundneunzig geboren.",
      tip: "German date format is Day.Month.Year (TT.MM.JJJJ).",
    },
    {
      label: "Aktuelle Anschrift",
      sample: "Berliner Straße 42, 10715 Berlin",
      phrase: "Meine neue Anschrift lautet Berliner Straße zweiundvierzig.",
      tip: "Requires the Wohnungsgeberbestätigung from your landlord.",
    },
    {
      label: "Unterschrift & Datum",
      sample: "Berlin, 04.12.2026 — T. Al-Mansoor",
      phrase: "Ich muss das Formular unten rechts unterschreiben.",
      tip: "Never forget to sign at the bottom before submitting!",
    },
  ];

  const activeField = formFields[selectedField];

  return (
    <div className="space-y-6">
      {/* 1. Interactive German Official Form Explorer */}
      <section className="bg-white border border-stone-200 rounded-xl p-6 space-y-5">
        <div className="border-b border-stone-200 pb-4">
          <h4 className="text-base font-semibold text-zinc-900">
            Interactive Official Form Explorer (Anmeldeformular)
          </h4>
          <p className="text-sm text-zinc-600">
            Click any field on the German registration form to inspect its meaning and hear how to say it at the counter.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
          <div className="md:col-span-7 bg-[#FAF9F6] border border-stone-300 rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-stone-300 pb-2 text-xs font-mono text-zinc-700">
              <span className="font-semibold">ANMELDUNG BEI DER MELDEBEHÖRDE</span>
              <span>FORMULAR A2</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {formFields.map((field, idx) => {
                const active = selectedField === idx;
                return (
                  <button
                    key={field.label}
                    type="button"
                    onClick={() => setSelectedField(idx)}
                    className={`text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                      active
                        ? "bg-white border-[#B91C1C] ring-1 ring-[#B91C1C]"
                        : "bg-white border-stone-200 hover:border-stone-400"
                    }`}
                  >
                    <div className="text-[11px] font-mono text-zinc-500">
                      {idx + 1}. {field.label}
                    </div>
                    <div className="text-sm font-semibold text-zinc-900 mt-0.5 truncate">
                      {field.sample}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="md:col-span-5 bg-stone-50 border border-stone-200 rounded-xl p-5 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="text-xs font-mono text-[#B91C1C] font-semibold">
                {activeField.label}
              </div>
              <p className="text-base font-semibold text-zinc-900">
                {activeField.phrase}
              </p>
              <p className="text-xs text-zinc-600">{activeField.tip}</p>
            </div>

            <button
              type="button"
              onClick={() =>
                onSpeak({
                  id: `form-field-${selectedField}`,
                  text: activeField.phrase,
                  voiceName: "Kore",
                })
              }
              className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium rounded-lg bg-[#B91C1C] text-white hover:bg-[#991B1B] transition-colors cursor-pointer self-start"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Hear Phrase</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. Active vs. Passive Transformation in Official Procedures */}
      <section className="bg-white border border-stone-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-4">
          <div>
            <h4 className="text-base font-semibold text-zinc-900">
              Visual Grammar: Aktiv ↔ Passiv im Amt
            </h4>
            <p className="text-sm text-zinc-600">
              See how official procedures shift focus from the clerk (Aktiv) to the document itself (Passiv).
            </p>
          </div>
          <div className="inline-flex items-center p-1 bg-stone-100 rounded-lg border border-stone-200 shrink-0">
            <button
              type="button"
              onClick={() => setVoiceMode("active")}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                voiceMode === "active" ? "bg-zinc-900 text-white" : "text-zinc-700"
              }`}
            >
              Aktiv
            </button>
            <button
              type="button"
              onClick={() => setVoiceMode("passive")}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                voiceMode === "passive" ? "bg-[#B91C1C] text-white" : "text-zinc-700"
              }`}
            >
              Passiv
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 bg-[#FAF9F6] border border-stone-200 rounded-xl p-5">
          {voiceMode === "active" ? (
            <>
              <div className="px-3.5 py-2 rounded-lg border border-slate-300 bg-slate-100 text-sm font-semibold text-slate-900">
                Die Sachbearbeiterin
                <span className="block text-[11px] font-mono font-normal text-slate-600">
                  Subjekt (Person)
                </span>
              </div>
              <ArrowRight className="w-4 h-4 text-zinc-400" />
              <div className="px-3.5 py-2 rounded-lg border border-red-300 bg-red-50 text-sm font-semibold text-red-900">
                prüft
                <span className="block text-[11px] font-mono font-normal text-red-700">
                  Verb (Präsens)
                </span>
              </div>
              <ArrowRight className="w-4 h-4 text-zinc-400" />
              <div className="px-3.5 py-2 rounded-lg border border-emerald-300 bg-emerald-50 text-sm font-semibold text-emerald-900">
                den Antrag.
                <span className="block text-[11px] font-mono font-normal text-emerald-700">
                  Akkusativobjekt
                </span>
              </div>
            </>
          ) : (
            <>
              <div className="px-3.5 py-2 rounded-lg border border-emerald-300 bg-emerald-50 text-sm font-semibold text-emerald-900">
                Der Antrag
                <span className="block text-[11px] font-mono font-normal text-emerald-700">
                  Neues Subjekt (Dokument)
                </span>
              </div>
              <ArrowRight className="w-4 h-4 text-zinc-400" />
              <div className="px-3.5 py-2 rounded-lg border border-red-300 bg-red-50 text-sm font-semibold text-red-900">
                wird
                <span className="block text-[11px] font-mono font-normal text-red-700">
                  werden (Pos. 2)
                </span>
              </div>
              <div className="px-3.5 py-2 rounded-lg border border-sky-300 bg-sky-50 text-sm font-semibold text-sky-900">
                vom Amt
                <span className="block text-[11px] font-mono font-normal text-sky-700">
                  von + Dativ (optional)
                </span>
              </div>
              <div className="px-3.5 py-2 rounded-lg border border-red-300 bg-red-50 text-sm font-semibold text-red-900">
                geprüft.
                <span className="block text-[11px] font-mono font-normal text-red-700">
                  Partizip II (Satzende)
                </span>
              </div>
            </>
          )}
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-zinc-800">
            {voiceMode === "active"
              ? "Die Sachbearbeiterin prüft den Antrag."
              : "Der Antrag wird vom Amt geprüft."}
          </span>
          <button
            type="button"
            onClick={() =>
              onSpeak({
                id: `l15-voice-${voiceMode}`,
                text:
                  voiceMode === "active"
                    ? "Die Sachbearbeiterin prüft den Antrag."
                    : "Der Antrag wird vom Amt geprüft.",
                voiceName: "Kore",
              })
            }
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg bg-[#B91C1C] text-white hover:bg-[#991B1B] transition-colors cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>Listen</span>
          </button>
        </div>
      </section>
    </div>
  );
}

function Lesson16CelebrationVisual({
  onSpeak,
}: {
  onSpeak: (opts: SpeakOptions) => void;
}) {
  const [audience, setAudience] = useState<"du" | "ihr" | "Sie">("ihr");
  const [stepIdx, setStepIdx] = useState(0);

  const imperativeForms = {
    du: {
      label: "du (1 friend)",
      sentence: "Komm am Samstag um 19 Uhr und bring gute Laune mit!",
      rule: "Stem only (drop -st and drop 'du'): komm, bring ... mit",
    },
    ihr: {
      label: "ihr (group of friends)",
      sentence: "Kommt am Samstag um 19 Uhr und bringt gute Laune mit!",
      rule: "Verb stem + -t (drop 'ihr'): kommt, bringt ... mit",
    },
    Sie: {
      label: "Sie (formal guests)",
      sentence: "Kommen Sie am Samstag um 19 Uhr und bringen Sie gute Laune mit!",
      rule: "Infinitive + Sie (always keep 'Sie'): Kommen Sie, bringen Sie ... mit",
    },
  };

  const partySequence = [
    {
      step: "01 · Zuerst",
      title: "Empfang & Begrüßung",
      german: "Zuerst begrüßen wir alle Gäste und stoßen zusammen an.",
      english: "First we greet all guests and toast together.",
    },
    {
      step: "02 · Dann",
      title: "Essen am Buffet",
      german: "Dann essen wir gemeinsam am großen Buffet.",
      english: "Then we eat together at the big buffet.",
    },
    {
      step: "03 · Danach",
      title: "Geschenke & Glückwünsche",
      german: "Danach packt das Geburtstagskind die Geschenke aus.",
      english: "Afterward the birthday person unwraps the gifts.",
    },
    {
      step: "04 · Zum Schluss",
      title: "Musik & Tanz",
      german: "Zum Schluss tanzen wir bis Mitternacht.",
      english: "Finally we dance until midnight.",
    },
  ];

  const activeImp = imperativeForms[audience];
  const activeStep = partySequence[stepIdx];

  return (
    <div className="space-y-6">
      {/* 1. Interactive Imperative & Invitation Switcher */}
      <section className="bg-white border border-stone-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-4">
          <div>
            <h4 className="text-base font-semibold text-zinc-900">
              Visual Invitation Imperative Switcher (du / ihr / Sie)
            </h4>
            <p className="text-sm text-zinc-600">
              Switch who you are inviting to see how German imperative verb endings adapt.
            </p>
          </div>
          <div className="inline-flex items-center p-1 bg-stone-100 rounded-lg border border-stone-200 shrink-0">
            {(["du", "ihr", "Sie"] as const).map((form) => (
              <button
                key={form}
                type="button"
                onClick={() => setAudience(form)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  audience === form
                    ? "bg-[#B91C1C] text-white"
                    : "text-zinc-700 hover:text-zinc-900"
                }`}
              >
                {form}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-[#FAF9F6] border border-stone-200 rounded-xl p-5 space-y-3">
          <div className="text-xs font-mono text-zinc-500">
            {activeImp.label} · {activeImp.rule}
          </div>
          <p className="text-lg font-semibold text-zinc-900">
            {activeImp.sentence}
          </p>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={() =>
              onSpeak({
                id: `l16-imp-${audience}`,
                text: activeImp.sentence,
                voiceName: "Kore",
              })
            }
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg bg-[#B91C1C] text-white hover:bg-[#991B1B] transition-colors cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>Hear Invitation</span>
          </button>
        </div>
      </section>

      {/* 2. Party Sequencing Timeline */}
      <section className="bg-white border border-stone-200 rounded-xl p-6 space-y-5">
        <div>
          <h4 className="text-base font-semibold text-zinc-900">
            Visual Event Sequence (Zeitliche Reihenfolge)
          </h4>
          <p className="text-sm text-zinc-600">
            Follow the 4-stage celebration timeline—notice how the verb always stays right after the time word (Position 2).
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {partySequence.map((item, idx) => {
            const active = idx === stepIdx;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setStepIdx(idx)}
                className={`text-left p-4 rounded-xl border transition-colors cursor-pointer space-y-1.5 ${
                  active
                    ? "bg-red-50/50 border-[#B91C1C]"
                    : "bg-[#FAF9F6] border-stone-200 hover:border-stone-400"
                }`}
              >
                <div
                  className={`text-xs font-mono font-semibold ${
                    active ? "text-[#B91C1C]" : "text-zinc-500"
                  }`}
                >
                  {item.step}
                </div>
                <div className="text-sm font-semibold text-zinc-900">
                  {item.title}
                </div>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  {item.german}
                </p>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-stone-200">
          <div>
            <p className="text-sm font-semibold text-zinc-900">
              {activeStep.german}
            </p>
            <p className="text-xs text-zinc-600">{activeStep.english}</p>
          </div>
          <button
            type="button"
            onClick={() =>
              onSpeak({
                id: `l16-seq-${stepIdx}`,
                text: activeStep.german,
                voiceName: "Kore",
              })
            }
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg bg-[#B91C1C] text-white hover:bg-[#991B1B] transition-colors shrink-0 cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>Listen</span>
          </button>
        </div>
      </section>
    </div>
  );
}

export function GrammarVisualDiagram({
  unitId,
  onSpeak,
}: GrammarVisualDiagramProps) {
  if (unitId === "lektion-15") {
    return <Lesson15OfficeVisual onSpeak={onSpeak} />;
  }
  return <Lesson16CelebrationVisual onSpeak={onSpeak} />;
}
