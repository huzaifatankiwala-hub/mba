import { describe, it } from "node:test";
import assert from "node:assert/strict";

import {
  countExamples,
  countFormats,
  countPairs,
  countRules,
  countTheory,
  matchesStudyItem,
} from "../src/lib/study-utils.ts";
import type { StudyChapter } from "../src/data/accounting-types.ts";

const sampleChapter: Pick<StudyChapter, "views"> = {
  views: [
    { kind: "formats", label: "Formats", items: [{}, {}] as never[] },
    { kind: "rules", label: "Rules", items: [{}] as never[] },
    { kind: "theory", label: "Theory", items: [{}, {}, {}] as never[] },
    { kind: "pairs", label: "Pairs", items: [{}, {}] as never[] },
    { kind: "examples", label: "Examples", items: [{}, {}, {}, {}] as never[] },
  ],
};

describe("study-utils pure logic (Accountancy)", () => {
  it("counts formats, rules, theory, pairs, and examples cleanly", () => {
    assert.equal(countFormats(sampleChapter), 2);
    assert.equal(countRules(sampleChapter), 1);
    assert.equal(countTheory(sampleChapter), 3);
    assert.equal(countPairs(sampleChapter), 2);
    assert.equal(countExamples(sampleChapter), 4);
  });

  it("matches search queries across nested accounting format rows and Dr/Cr decoders", () => {
    const sample = {
      id: "ch3-f1-suspense",
      topic: "Rectification & Suspense A/c",
      formatSpec: {
        kind: "journal",
        entries: [
          {
            lines: [
              { side: "Dr", account: "Purchases A/c", amount: "5,000" },
              { side: "Cr", account: "Suspense A/c", amount: "5,000" },
            ],
            narration: "Being undercast in Purchases Book rectified",
          },
        ],
      },
      examTrap: "Two-sided error does NOT affect Suspense A/c.",
    };

    assert.equal(matchesStudyItem(sample, ""), true);
    assert.equal(matchesStudyItem(sample, "suspense a/c"), true);
    assert.equal(matchesStudyItem(sample, "undercast in purchases"), true);
    assert.equal(matchesStudyItem(sample, "two-sided error"), true);
    assert.equal(matchesStudyItem(sample, "garner vs murray"), false);
  });
});
