import { ChapterUnit } from "../types/curriculum";
import { UNITS_PART_1 } from "./unitsPart1";
import { UNITS_PART_2 } from "./unitsPart2";

export const CURRICULUM_UNITS: ChapterUnit[] = [
  ...UNITS_PART_1,
  ...UNITS_PART_2,
];

export function getUnitById(id: string): ChapterUnit {
  return CURRICULUM_UNITS.find((u) => u.id === id) ?? CURRICULUM_UNITS[0];
}
