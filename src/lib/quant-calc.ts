export type CalcOperator = "+" | "-" | "×" | "÷";

export interface BasicCalcState {
  display: string;
  accumulator: number | null;
  pendingOp: CalcOperator | null;
  lastOp: CalcOperator | null;
  lastOperand: number | null;
  enteringNew: boolean;
  memory: number;
  grandTotal: number;
  mrcPressedOnce: boolean;
  sqrtCount: number;
  history: string[];
  error: boolean;
}

export function createInitialCalcState(): BasicCalcState {
  return {
    display: "0",
    accumulator: null,
    pendingOp: null,
    lastOp: null,
    lastOperand: null,
    enteringNew: true,
    memory: 0,
    grandTotal: 0,
    mrcPressedOnce: false,
    sqrtCount: 0,
    history: [],
    error: false,
  };
}

const MAX_DIGITS = 12;

export function formatCalcNumber(num: number): string {
  if (!Number.isFinite(num)) return "Error";
  if (Math.abs(num) < 1e-12) return "0";
  const rounded = Number(num.toPrecision(12));
  const str = String(rounded);
  if (str.length <= MAX_DIGITS + 2) return str;
  if (Math.abs(rounded) >= 1e12 || Math.abs(rounded) < 1e-9) {
    return rounded.toExponential(6);
  }
  return rounded.toPrecision(10);
}

function applyBinaryOp(left: number, right: number, op: CalcOperator): number {
  switch (op) {
    case "+":
      return left + right;
    case "-":
      return left - right;
    case "×":
      return left * right;
    case "÷":
      if (right === 0) return Number.NaN;
      return left / right;
  }
}

function pushHistory(history: string[], entry: string): string[] {
  return [entry, ...history].slice(0, 8);
}

/**
 * Pure 12-digit ICAI/Citizen/Casio basic desk calculator state machine.
 * Supports constant `× =` and `÷ =` repetition (crucial for powers, compound interest & annuities),
 * `M+`, `M-`, `MRC` (1st press recalls, 2nd press clears), `GT` (sum of `=` results), `%`, and `√` count tracking.
 */
export function pressCalcKey(state: BasicCalcState, key: string): BasicCalcState {
  if (key === "AC") {
    return createInitialCalcState();
  }

  if (key === "CE") {
    return {
      ...state,
      display: "0",
      enteringNew: true,
      sqrtCount: 0,
      mrcPressedOnce: false,
      error: false,
    };
  }

  if (state.error) {
    return state;
  }

  // Digit or decimal point
  if (/^[0-9]$/.test(key) || key === ".") {
    let nextDisplay = state.enteringNew ? (key === "." ? "0." : key) : state.display;
    if (!state.enteringNew) {
      if (key === "." && state.display.includes(".")) {
        return { ...state, mrcPressedOnce: false, sqrtCount: 0 };
      }
      const digitsOnly = state.display.replace(/[^0-9]/g, "");
      if (digitsOnly.length >= MAX_DIGITS && key !== ".") {
        return { ...state, mrcPressedOnce: false, sqrtCount: 0 };
      }
      nextDisplay = state.display === "0" && key !== "." ? key : state.display + key;
    }
    return {
      ...state,
      display: nextDisplay,
      enteringNew: false,
      mrcPressedOnce: false,
      sqrtCount: 0,
    };
  }

  const currentVal = Number(state.display);

  if (key === "±") {
    if (currentVal === 0) return state;
    return {
      ...state,
      display: formatCalcNumber(-currentVal),
      mrcPressedOnce: false,
      sqrtCount: 0,
    };
  }

  if (key === "√") {
    if (currentVal < 0) {
      return { ...state, display: "Error", error: true, sqrtCount: 0 };
    }
    const res = Math.sqrt(currentVal);
    const nextSqrtCount = state.sqrtCount + 1;
    return {
      ...state,
      display: formatCalcNumber(res),
      enteringNew: true,
      mrcPressedOnce: false,
      sqrtCount: nextSqrtCount,
      history: pushHistory(state.history, `√(${formatCalcNumber(currentVal)}) [×${nextSqrtCount}]`),
    };
  }

  if (key === "%") {
    if (state.accumulator !== null && state.pendingOp) {
      let result: number;
      if (state.pendingOp === "+" || state.pendingOp === "-") {
        const delta = (state.accumulator * currentVal) / 100;
        result = state.pendingOp === "+" ? state.accumulator + delta : state.accumulator - delta;
      } else if (state.pendingOp === "×") {
        result = (state.accumulator * currentVal) / 100;
      } else {
        result = currentVal === 0 ? Number.NaN : (state.accumulator / currentVal) * 100;
      }
      if (!Number.isFinite(result)) {
        return { ...state, display: "Error", error: true };
      }
      const formatted = formatCalcNumber(result);
      return {
        ...state,
        display: formatted,
        accumulator: result,
        pendingOp: null,
        enteringNew: true,
        grandTotal: state.grandTotal + result,
        mrcPressedOnce: false,
        sqrtCount: 0,
        history: pushHistory(
          state.history,
          `${formatCalcNumber(state.accumulator)} ${state.pendingOp} ${currentVal}% = ${formatted}`,
        ),
      };
    }
    const pct = currentVal / 100;
    return {
      ...state,
      display: formatCalcNumber(pct),
      enteringNew: true,
      mrcPressedOnce: false,
      sqrtCount: 0,
    };
  }

  if (key === "M+" || key === "M-") {
    let valToStore = currentVal;
    let nextDisplay = state.display;
    let nextGt = state.grandTotal;
    let nextAcc = state.accumulator;
    let nextPending = state.pendingOp;
    if (state.accumulator !== null && state.pendingOp && !state.enteringNew) {
      valToStore = applyBinaryOp(state.accumulator, currentVal, state.pendingOp);
      if (!Number.isFinite(valToStore)) {
        return { ...state, display: "Error", error: true };
      }
      nextDisplay = formatCalcNumber(valToStore);
      nextGt += valToStore;
      nextAcc = null;
      nextPending = null;
    }
    const nextMemory = key === "M+" ? state.memory + valToStore : state.memory - valToStore;
    return {
      ...state,
      display: nextDisplay,
      accumulator: nextAcc,
      pendingOp: nextPending,
      enteringNew: true,
      memory: nextMemory,
      grandTotal: nextGt,
      mrcPressedOnce: false,
      sqrtCount: 0,
      history: pushHistory(
        state.history,
        `${key}: ${formatCalcNumber(valToStore)} (M=${formatCalcNumber(nextMemory)})`,
      ),
    };
  }

  if (key === "MRC") {
    if (state.mrcPressedOnce) {
      return {
        ...state,
        memory: 0,
        mrcPressedOnce: false,
        sqrtCount: 0,
        history: pushHistory(state.history, "MRC ×2: Memory Cleared"),
      };
    }
    return {
      ...state,
      display: formatCalcNumber(state.memory),
      enteringNew: true,
      mrcPressedOnce: true,
      sqrtCount: 0,
    };
  }

  if (key === "GT") {
    return {
      ...state,
      display: formatCalcNumber(state.grandTotal),
      enteringNew: true,
      mrcPressedOnce: false,
      sqrtCount: 0,
      history: pushHistory(state.history, `GT = ${formatCalcNumber(state.grandTotal)}`),
    };
  }

  if (key === "+" || key === "-" || key === "×" || key === "÷") {
    const op = key as CalcOperator;
    if (state.accumulator !== null && state.pendingOp && !state.enteringNew) {
      const result = applyBinaryOp(state.accumulator, currentVal, state.pendingOp);
      if (!Number.isFinite(result)) {
        return { ...state, display: "Error", error: true };
      }
      return {
        ...state,
        display: formatCalcNumber(result),
        accumulator: result,
        pendingOp: op,
        lastOp: op,
        lastOperand: currentVal,
        enteringNew: true,
        mrcPressedOnce: false,
        sqrtCount: 0,
      };
    }
    return {
      ...state,
      accumulator: currentVal,
      pendingOp: op,
      lastOp: op,
      lastOperand: currentVal,
      enteringNew: true,
      mrcPressedOnce: false,
      sqrtCount: 0,
    };
  }

  if (key === "=") {
    // Casio/Citizen constant mode: e.g., `1.1 × =` -> 1.21, `=` -> 1.331; `1.1 ÷ =` -> 1/1.1, `=` -> 1/1.1^2
    if (state.pendingOp && state.enteringNew && state.accumulator !== null) {
      const base = state.accumulator;
      if (state.pendingOp === "×") {
        const res = base * base;
        const formatted = formatCalcNumber(res);
        return {
          ...state,
          display: formatted,
          accumulator: null,
          pendingOp: null,
          lastOp: "×",
          lastOperand: base,
          enteringNew: true,
          grandTotal: state.grandTotal + res,
          mrcPressedOnce: false,
          sqrtCount: 0,
          history: pushHistory(state.history, `${formatCalcNumber(base)} × = ${formatted}`),
        };
      }
      if (state.pendingOp === "÷") {
        if (base === 0) return { ...state, display: "Error", error: true };
        const res = 1 / base;
        const formatted = formatCalcNumber(res);
        return {
          ...state,
          display: formatted,
          accumulator: null,
          pendingOp: null,
          lastOp: "÷",
          lastOperand: base,
          enteringNew: true,
          grandTotal: state.grandTotal + res,
          mrcPressedOnce: false,
          sqrtCount: 0,
          history: pushHistory(state.history, `${formatCalcNumber(base)} ÷ = ${formatted} (1/x)`),
        };
      }
      const res = applyBinaryOp(base, base, state.pendingOp);
      if (!Number.isFinite(res)) return { ...state, display: "Error", error: true };
      const formatted = formatCalcNumber(res);
      return {
        ...state,
        display: formatted,
        accumulator: null,
        pendingOp: null,
        lastOp: state.pendingOp,
        lastOperand: base,
        enteringNew: true,
        grandTotal: state.grandTotal + res,
        mrcPressedOnce: false,
        sqrtCount: 0,
        history: pushHistory(
          state.history,
          `${formatCalcNumber(base)} ${state.pendingOp} = ${formatted}`,
        ),
      };
    }

    // Pending binary calculation
    if (state.pendingOp && state.accumulator !== null) {
      const res = applyBinaryOp(state.accumulator, currentVal, state.pendingOp);
      if (!Number.isFinite(res)) return { ...state, display: "Error", error: true };
      const formatted = formatCalcNumber(res);
      const preservedOperand = state.pendingOp === "×" ? state.accumulator : currentVal;
      return {
        ...state,
        display: formatted,
        accumulator: null,
        pendingOp: null,
        lastOp: state.pendingOp,
        lastOperand: preservedOperand,
        enteringNew: true,
        grandTotal: state.grandTotal + res,
        mrcPressedOnce: false,
        sqrtCount: 0,
        history: pushHistory(
          state.history,
          `${formatCalcNumber(state.accumulator)} ${state.pendingOp} ${formatCalcNumber(currentVal)} = ${formatted}`,
        ),
      };
    }

    // Repeated `=` press using constant register
    if (state.lastOp && state.lastOperand !== null) {
      const res = applyBinaryOp(currentVal, state.lastOperand, state.lastOp);
      if (!Number.isFinite(res)) return { ...state, display: "Error", error: true };
      const formatted = formatCalcNumber(res);
      return {
        ...state,
        display: formatted,
        enteringNew: true,
        grandTotal: state.grandTotal + res,
        mrcPressedOnce: false,
        sqrtCount: 0,
        history: pushHistory(
          state.history,
          `${formatCalcNumber(currentVal)} ${state.lastOp} ${formatCalcNumber(state.lastOperand)} = ${formatted}`,
        ),
      };
    }
  }

  return state;
}

export function runCalcSequence(keys: string[]): BasicCalcState {
  return keys.reduce((acc, k) => pressCalcKey(acc, k), createInitialCalcState());
}

// ============================================================================
// ICAI Quantitative Aptitude Mathematical & Calculator Trick Verification Helpers
// ============================================================================

/** ICAI 12-times √ trick for nth root: x^(1/n) */
export function calcNthRootTrick(x: number, n: number): number {
  if (x <= 0 || n === 0) return Number.NaN;
  let val = x;
  for (let i = 0; i < 12; i++) val = Math.sqrt(val);
  val = (val - 1) / n + 1;
  for (let i = 0; i < 12; i++) val = val * val;
  return val;
}

/** ICAI 13-times √ trick for log10(x): ((√^13(x) - 1) * 3557.99...) */
export function calcLog10Trick(x: number): number {
  if (x <= 0) return Number.NaN;
  let val = x;
  for (let i = 0; i < 13; i++) val = Math.sqrt(val);
  return (val - 1) * 3558;
}

/** ICAI 19-times (× =) trick for antilog10(x) = 10^x */
export function calcAntilogTrick(x: number): number {
  let val = x / 227695 + 1;
  for (let i = 0; i < 19; i++) val = val * val;
  return val;
}

export function calcCompoundAmount(
  principal: number,
  annualRatePercent: number,
  years: number,
  compoundingPerYear = 1,
): number {
  const i = annualRatePercent / (100 * compoundingPerYear);
  const n = years * compoundingPerYear;
  return principal * Math.pow(1 + i, n);
}

export function calcEffectiveRate(annualRatePercent: number, compoundingPerYear: number): number {
  const r = annualRatePercent / 100;
  return (Math.pow(1 + r / compoundingPerYear, compoundingPerYear) - 1) * 100;
}

export function calcAnnuityFV(
  installment: number,
  ratePerPeriodPercent: number,
  periods: number,
  isDue = false,
): number {
  const i = ratePerPeriodPercent / 100;
  if (i === 0) return installment * periods;
  const base = installment * ((Math.pow(1 + i, periods) - 1) / i);
  return isDue ? base * (1 + i) : base;
}

export function calcAnnuityPV(
  installment: number,
  ratePerPeriodPercent: number,
  periods: number,
  isDue = false,
): number {
  const i = ratePerPeriodPercent / 100;
  if (i === 0) return installment * periods;
  const base = installment * ((1 - Math.pow(1 + i, -periods)) / i);
  return isDue ? base * (1 + i) : base;
}

export function calcMeanAndSD(values: number[]): {
  mean: number;
  variance: number;
  sd: number;
  cv: number;
} {
  if (values.length === 0) return { mean: 0, variance: 0, sd: 0, cv: 0 };
  const n = values.length;
  const sum = values.reduce((a, b) => a + b, 0);
  const sumSq = values.reduce((a, b) => a + b * b, 0);
  const mean = sum / n;
  const variance = sumSq / n - mean * mean;
  const sd = Math.sqrt(Math.max(0, variance));
  const cv = mean !== 0 ? (sd / mean) * 100 : 0;
  return { mean, variance, sd, cv };
}

export function calcKarlPearsonR(
  xs: number[],
  ys: number[],
): { r: number; byx: number; bxy: number } {
  const n = xs.length;
  if (n === 0 || n !== ys.length) return { r: 0, byx: 0, bxy: 0 };
  const sumX = xs.reduce((a, b) => a + b, 0);
  const sumY = ys.reduce((a, b) => a + b, 0);
  const sumX2 = xs.reduce((a, b) => a + b * b, 0);
  const sumY2 = ys.reduce((a, b) => a + b * b, 0);
  const sumXY = xs.reduce((a, b, i) => a + b * ys[i]!, 0);

  const cov = n * sumXY - sumX * sumY;
  const varX = n * sumX2 - sumX * sumX;
  const varY = n * sumY2 - sumY * sumY;

  const r = varX > 0 && varY > 0 ? cov / Math.sqrt(varX * varY) : 0;
  const byx = varX > 0 ? cov / varX : 0;
  const bxy = varY > 0 ? cov / varY : 0;
  return { r, byx, bxy };
}

export function calcIndexNumbers(
  p0: number[],
  q0: number[],
  p1: number[],
  q1: number[],
): {
  laspeyres: number;
  paasche: number;
  bowley: number;
  fisher: number;
  marshallEdgeworth: number;
} {
  let sumP1Q0 = 0;
  let sumP0Q0 = 0;
  let sumP1Q1 = 0;
  let sumP0Q1 = 0;
  for (let i = 0; i < p0.length; i++) {
    sumP1Q0 += p1[i]! * q0[i]!;
    sumP0Q0 += p0[i]! * q0[i]!;
    sumP1Q1 += p1[i]! * q1[i]!;
    sumP0Q1 += p0[i]! * q1[i]!;
  }
  const laspeyres = (sumP1Q0 / sumP0Q0) * 100;
  const paasche = (sumP1Q1 / sumP0Q1) * 100;
  const bowley = (laspeyres + paasche) / 2;
  const fisher = Math.sqrt(laspeyres * paasche);
  const marshallEdgeworth = ((sumP1Q0 + sumP1Q1) / (sumP0Q0 + sumP0Q1)) * 100;
  return { laspeyres, paasche, bowley, fisher, marshallEdgeworth };
}
