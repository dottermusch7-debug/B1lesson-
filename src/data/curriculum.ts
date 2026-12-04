import { ChapterUnit } from "../types/curriculum";
import { A2_LESSONS } from "./a2Lessons15_16";

export const CURRICULUM_UNITS: ChapterUnit[] = A2_LESSONS;

export function getUnitById(id: string): ChapterUnit {
  return CURRICULUM_UNITS.find((u) => u.id === id) ?? CURRICULUM_UNITS[0];
}
