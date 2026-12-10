import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  calcAntilogTrick,
  calcAnnuityFV,
  calcAnnuityPV,
  calcCompoundAmount,
  calcEffectiveRate,
  calcIndexNumbers,
  calcKarlPearsonR,
  calcLog10Trick,
  calcMeanAndSD,
  calcNthRootTrick,
  runCalcSequence,
} from "../src/lib/quant-calc.ts";

describe("ICAI 12-Digit Basic Calculator Engine", () => {
  it("computes positive powers via constant `× =` (n - 1 times)", () => {
    const state = runCalcSequence(["AC", "1", ".", "0", "8", "×", "=", "=", "=", "="]);
    const val = Number(state.display);
    assert.ok(Math.abs(val - Math.pow(1.08, 5)) < 1e-6);
  });

  it("computes negative powers via constant `÷ =` (n times)", () => {
    const state = runCalcSequence(["AC", "1", ".", "1", "÷", "=", "=", "=", "="]);
    const val = Number(state.display);
    assert.ok(Math.abs(val - Math.pow(1.1, -4)) < 1e-6);
  });

  it("computes Annuity Regular PV factor using GT register", () => {
    const state = runCalcSequence(["AC", "1", ".", "0", "8", "÷", "=", "=", "=", "=", "GT"]);
    const val = Number(state.display);
    const expected = (1 - Math.pow(1.08, -4)) / 0.08;
    assert.ok(Math.abs(val - expected) < 1e-5);
  });

  it("accumulates sum of squares via M+ and recalls/clears via MRC", () => {
    const afterAdd = runCalcSequence([
      "AC",
      "2",
      "×",
      "=",
      "M+",
      "4",
      "×",
      "=",
      "M+",
      "6",
      "×",
      "=",
      "M+",
      "8",
      "×",
      "=",
      "M+",
      "MRC",
    ]);
    assert.equal(Number(afterAdd.display), 120);
    const afterClear = runCalcSequence(["AC", "5", "M+", "MRC", "MRC"]);
    assert.equal(afterClear.memory, 0);
  });

  it("executes 12-times √ nth-root trick accurately on calculator keypad", () => {
    const keys = [
      "AC",
      "3",
      "2",
      ...Array(12).fill("√"),
      "-",
      "1",
      "=",
      "÷",
      "5",
      "=",
      "+",
      "1",
      "=",
      ...Array(12)
        .fill(null)
        .flatMap(() => ["×", "="]),
    ];
    const state = runCalcSequence(keys);
    assert.ok(Math.abs(Number(state.display) - 2) < 1e-3);
  });

  it("executes 13-times √ log10 trick accurately on calculator keypad", () => {
    const keys = ["AC", "2", ...Array(13).fill("√"), "-", "1", "=", "×", "3", "5", "5", "8", "="];
    const state = runCalcSequence(keys);
    assert.ok(Math.abs(Number(state.display) - Math.log10(2)) < 5e-4);
  });
});

describe("Quantitative Aptitude Mathematical Verification", () => {
  it("verifies 12-root, 13-log10, and 19-antilog trick precision", () => {
    assert.ok(Math.abs(calcNthRootTrick(243, 5) - 3) < 3e-3);
    assert.ok(Math.abs(calcLog10Trick(45) - Math.log10(45)) < 2e-3);
    assert.ok(Math.abs(calcAntilogTrick(0.4771) - 3) < 1e-2);
  });

  it("verifies TVM Compound Amount, Effective Rate & Annuities", () => {
    assert.ok(Math.abs(calcCompoundAmount(10000, 10, 2, 1) - 12100) < 1e-6);
    assert.ok(Math.abs(calcEffectiveRate(8, 4) - 8.243216) < 1e-4);
    const pvReg = calcAnnuityPV(1000, 10, 3, false);
    const pvDue = calcAnnuityPV(1000, 10, 3, true);
    assert.ok(Math.abs(pvReg - 2486.85199) < 1e-3);
    assert.ok(Math.abs(pvDue - pvReg * 1.1) < 1e-6);
    const fvReg = calcAnnuityFV(1000, 10, 3, false);
    assert.ok(Math.abs(fvReg - 3310) < 1e-6);
  });

  it("verifies Stats Mean/SD, Karl Pearson r, and Fisher Ideal Index", () => {
    const stats = calcMeanAndSD([2, 4, 6, 8]);
    assert.equal(stats.mean, 5);
    assert.equal(stats.variance, 5);
    assert.ok(Math.abs(stats.sd - Math.sqrt(5)) < 1e-9);

    const corr = calcKarlPearsonR([1, 2, 3, 4], [2, 4, 6, 8]);
    assert.ok(Math.abs(corr.r - 1) < 1e-9);
    assert.ok(Math.abs(corr.byx - 2) < 1e-9);

    const idx = calcIndexNumbers([10, 20], [5, 2], [12, 24], [6, 3]);
    assert.ok(Math.abs(idx.fisher - Math.sqrt(idx.laspeyres * idx.paasche)) < 1e-9);
  });
});
