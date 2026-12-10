import { mbaMod1Chapters } from "@/data/mba/mod1-financial";
import { mbaMod2Chapters } from "@/data/mba/mod2-funds-cost";
import { mbaMod3Chapters } from "@/data/mba/mod3-mgmt-recent";
import type { StudyChapter, StudyGroup } from "@/data/accounting-types";

export const studyGroups: StudyGroup[] = [
  { id: "mba-mod1", label: "Module I · Financial & Analysis", sub: "M1.1–M1.5 · 5 Units" },
  { id: "mba-mod2", label: "Module II · Funds, AS 3 & Costing", sub: "M2.1–M2.3 · 3 Units" },
  { id: "mba-mod3", label: "Module III · CVP, Budgets & Variance", sub: "M3.1–M3.3 · 3 Units" },
  { id: "mba-recent", label: "Module III · Recent Developments", sub: "M3.4–M3.5 · 2 Units" },
];

export const studyChapters: StudyChapter[] = [
  ...mbaMod1Chapters,
  ...mbaMod2Chapters,
  ...mbaMod3Chapters,
];
