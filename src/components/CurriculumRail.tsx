import { Check } from "lucide-react";
import { ChapterUnit, ProgressMap } from "../types/curriculum";

interface CurriculumRailProps {
  units: ChapterUnit[];
  activeUnitId: string;
  progressMap: ProgressMap;
  onSelectUnit: (unitId: string) => void;
  onResetProgress: () => void;
}

export function getUnitCompletion(
  unit: ChapterUnit,
  progressMap: ProgressMap
): { completed: number; total: number } {
  const prog = progressMap[unit.id];
  const total =
    unit.fillBlanks.length +
    unit.sentenceBuilders.length +
    unit.listeningDrill.questions.length +
    unit.practicalLab.fields.length;
  if (!prog) return { completed: 0, total };

  const completed =
    prog.completedFillIds.length +
    prog.completedBuilderIds.length +
    prog.completedListeningIds.length +
    (prog.completedPracticalIds?.length ?? 0);
  return { completed, total };
}

export function CurriculumRail({
  units,
  activeUnitId,
  progressMap,
  onSelectUnit,
  onResetProgress,
}: CurriculumRailProps) {
  const totalTasks = units.reduce(
    (sum, u) => sum + getUnitCompletion(u, progressMap).total,
    0
  );
  const completedTasks = units.reduce(
    (sum, u) => sum + getUnitCompletion(u, progressMap).completed,
    0
  );

  return (
    <aside
      aria-label="Inhaltsverzeichnis"
      className="bg-[#F3F1EC] border-r border-stone-200 flex flex-col justify-between h-full"
    >
      <div className="p-5 space-y-5 overflow-y-auto">
        <div className="flex items-baseline justify-between border-b border-stone-300/80 pb-3">
          <h2 className="text-base font-semibold text-zinc-900 font-display">
            Inhaltsverzeichnis
          </h2>
          <span className="text-xs font-mono tabular-nums text-zinc-600">
            {completedTasks}/{totalTasks} done
          </span>
        </div>

        <nav className="space-y-1">
          {units.map((unit) => {
            const isActive = unit.id === activeUnitId;
            const { completed, total } = getUnitCompletion(unit, progressMap);
            const isUnitDone = total > 0 && completed === total;

            return (
              <button
                key={unit.id}
                type="button"
                onClick={() => onSelectUnit(unit.id)}
                className={`w-full text-left px-2.5 py-2 rounded-lg transition-colors flex items-center gap-2.5 cursor-pointer group ${
                  isActive
                    ? "bg-white text-zinc-900 shadow-xs border border-stone-200"
                    : "text-zinc-800 hover:bg-white/60 border border-transparent"
                }`}
              >
                {unit.kind === "chapter" ? (
                  <span
                    className={`w-6 h-6 rounded-[3px] font-mono text-xs font-semibold flex items-center justify-center shrink-0 tabular-nums transition-colors ${
                      isActive
                        ? "bg-[#B91C1C] text-white"
                        : "bg-zinc-500 text-white group-hover:bg-zinc-700"
                    }`}
                  >
                    {unit.numberLabel}
                  </span>
                ) : (
                  <span className="w-6 h-6 shrink-0" aria-hidden="true" />
                )}

                <span
                  className={`text-[13.5px] truncate shrink-0 max-w-[10.5rem] ${
                    isActive
                      ? "font-semibold text-zinc-900"
                      : unit.kind === "haltestelle"
                        ? "font-normal text-zinc-700"
                        : "font-medium text-zinc-900"
                  }`}
                >
                  {unit.title}
                </span>

                <span
                  className="flex-1 h-3 dotted-leader opacity-60 min-w-[12px]"
                  aria-hidden="true"
                />

                <span className="flex items-center gap-1.5 shrink-0">
                  {isUnitDone && (
                    <Check
                      className="w-3.5 h-3.5 text-emerald-700"
                      aria-label="Completed"
                    />
                  )}
                  <span className="text-xs font-mono tabular-nums text-zinc-500">
                    {unit.page}
                  </span>
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="p-5 border-t border-stone-300/80 flex items-center justify-between text-xs text-zinc-600">
        <span>A2 · Lektionen 15–16</span>
        {completedTasks > 0 && (
          <button
            type="button"
            onClick={onResetProgress}
            className="text-zinc-600 hover:text-[#B91C1C] underline underline-offset-2 cursor-pointer"
          >
            Reset
          </button>
        )}
      </div>
    </aside>
  );
}
