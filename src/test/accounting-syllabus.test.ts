import { describe, expect, it } from "vitest";
import { getAccountingChart } from "@/data/accounting-charts";
import { getAccountingDiagramMeta } from "@/data/accounting-diagram-specs";
import type { FormatNote, SolvedPracticalNote } from "@/data/accounting-types";
import { studyChapters, studyGroups } from "@/data/study-chapters";

describe("MBA Accounting for Managers Syllabus Integrity", () => {
  it("contains all 4 MBA syllabus groups and all 13 unit modules (M1.1–M3.5)", () => {
    expect(studyGroups.map((g) => g.id)).toEqual([
      "mba-mod1",
      "mba-mod2",
      "mba-mod3",
      "mba-recent",
    ]);
    expect(studyChapters).toHaveLength(13);
    expect(studyChapters[0]?.badge).toBe("M1.1");
    expect(studyChapters.at(-1)?.badge).toBe("M3.5");
  });

  it("ensures every MBA chapter covers formats, rules (with Confuse Mat Hona), theory, >=4 pairs, >=4 solved practicals, and blueprint", () => {
    for (const ch of studyChapters) {
      expect(ch.views.length).toBeGreaterThanOrEqual(5);
      const kinds = ch.views.map((v) => v.kind);
      expect(kinds).toContain("formats");
      expect(kinds).toContain("rules");
      expect(kinds).toContain("theory");
      expect(kinds).toContain("pairs");
      expect(kinds).toContain("examples");

      expect(ch.diagramId, `Missing diagramId on ${ch.id}`).toBeTruthy();
      for (const dId of ch.diagramIds) {
        expect(getAccountingDiagramMeta(dId), `Missing diagram "${dId}"`).toBeDefined();
      }

      expect(ch.workingNotesBlueprint, `Missing blueprint on ${ch.id}`).toBeDefined();
      expect(ch.workingNotesBlueprint?.items.length ?? 0).toBeGreaterThanOrEqual(2);

      const rules = (ch.views.find((v) => v.kind === "rules")?.items ?? []) as Array<{
        title: string;
      }>;
      expect(
        rules.some((r) => /confuse mat hona/i.test(r.title)),
        `Missing 'Confuse Mat Hona' rule in ${ch.id}`,
      ).toBe(true);

      const pairs = ch.views.find((v) => v.kind === "pairs")?.items ?? [];
      expect(pairs.length, `Expected >=4 pairs on ${ch.id}`).toBeGreaterThanOrEqual(4);

      const examples = (ch.views.find((v) => v.kind === "examples")?.items ??
        []) as SolvedPracticalNote[];
      expect(examples.length, `Expected >=4 examples on ${ch.id}`).toBeGreaterThanOrEqual(4);
      for (const ex of examples) {
        expect(ex.options.length).toBeGreaterThanOrEqual(2);
        expect(ex.options.length).toBeLessThanOrEqual(4);
        expect(ex.correctIndex).toBeGreaterThanOrEqual(0);
        expect(ex.correctIndex).toBeLessThan(ex.options.length);
        expect(ex.workingSteps.length).toBeGreaterThanOrEqual(1);
        expect(ex.hinglishExplanation.trim().length).toBeGreaterThan(15);
      }
    }
  });

  it("validates every FormatNote has formatSpec, Dr/Cr decoders, valid chartIds, and proper ledger b/d separation", () => {
    for (const ch of studyChapters) {
      for (const view of ch.views) {
        for (const item of view.items as Array<{ chartId?: string }>) {
          if (item.chartId) {
            const chart = getAccountingChart(item.chartId);
            expect(chart, `Missing chart "${item.chartId}" in ${ch.id}`).toBeDefined();
            expect(chart?.tables.length).toBeGreaterThan(0);
          }
        }
      }

      const formatViews = ch.views.filter((v) => v.kind === "formats");
      for (const view of formatViews) {
        for (const f of view.items as FormatNote[]) {
          expect(f.decoders.length, `Expected >=1 decoder on ${f.id}`).toBeGreaterThanOrEqual(1);
          expect(f.hinglishOrigin.trim().length).toBeGreaterThan(20);
          expect(f.workedExample.trim().length).toBeGreaterThan(15);

          if (f.formatSpec.kind === "ledger") {
            const hasPreTotalBdAfterCd = (rows: typeof f.formatSpec.drRows) =>
              rows.some(
                (r, idx, arr) =>
                  idx > 0 &&
                  /balance b\/d/i.test(r.particulars) &&
                  arr.slice(0, idx).some((prev) => /balance c\/d/i.test(prev.particulars)),
              );
            expect(
              hasPreTotalBdAfterCd(f.formatSpec.drRows) ||
                hasPreTotalBdAfterCd(f.formatSpec.crRows),
              `Ledger "${f.formatSpec.title}" puts Balance b/d before totals after c/d`,
            ).toBe(false);
          }
        }
      }
    }
  });

  it("covers every syllabus topic from both attached MBA Accounting for Managers syllabus photos", () => {
    const fullText = JSON.stringify(studyChapters);
    for (const requiredTerm of [
      "Accounting Cycle",
      "Journal",
      "Ledger",
      "Trial Balance",
      "Trading",
      "Balance Sheet",
      "Schedule III",
      "Comparative",
      "Common-Size",
      "Trend",
      "Profitability",
      "Turnover",
      "DuPont",
      "Fund Flow",
      "Working Capital",
      "Funds From Operations",
      "Direct Method",
      "Indirect Method",
      "AS 3",
      "Cost Sheet",
      "Methods of Costing",
      "Management Accounting",
      "Absorption Costing",
      "P/V Ratio",
      "Break-Even",
      "Margin of Safety",
      "Angle of Incidence",
      "Cash Budget",
      "Sales Budget",
      "Master Budget",
      "Flexible Budget",
      "Zero Base Budgeting",
      "Material Price Variance",
      "Labor Efficiency Variance",
      "Idle Time Variance",
      "Responsibility Accounting",
      "Residual Income",
      "Inflation Accounting",
      "Transfer Pricing",
      "Social Cost Benefit Analysis",
    ]) {
      expect(fullText, `Expected syllabus topic "${requiredTerm}"`).toMatch(
        new RegExp(requiredTerm, "i"),
      );
    }
  });
});
