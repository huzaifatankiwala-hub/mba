import { useState } from "react";
import { Calculator, Play, RotateCcw } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  createInitialCalcState,
  formatCalcNumber,
  pressCalcKey,
  runCalcSequence,
  type BasicCalcState,
} from "@/lib/quant-calc";

interface CalcPreset {
  id: string;
  label: string;
  caption: string;
  keys: string[];
}

const CALC_PRESETS: CalcPreset[] = [
  {
    id: "wdv-3yr",
    label: "WDV 3-Yr Book Value (₹1,00,000 @ 10%)",
    caption: "100000 × 0.9 = = = → ₹72,900 (3 yrs WDV)",
    keys: ["AC", "1", "0", "0", "0", "0", "0", "×", "0", ".", "9", "=", "=", "="],
  },
  {
    id: "gp-cost-sales",
    label: "25% on Cost = 20% on Sales",
    caption: "100000 × 25 ÷ 125 = → ₹20,000 Profit when Sales = ₹1,00,000",
    keys: ["AC", "1", "0", "0", "0", "0", "0", "×", "2", "5", "÷", "1", "2", "5", "="],
  },
  {
    id: "drawings-beg",
    label: "Drawings ₹2,000/mo @ 6% (Beg)",
    caption: "24000 × 6 % × 6.5 ÷ 12 = → ₹780",
    keys: ["AC", "2", "4", "0", "0", "0", "×", "6", "%", "×", "6", ".", "5", "÷", "1", "2", "="],
  },
  {
    id: "prorata-ratio",
    label: "Pro-Rata Allotment (60k → 40k)",
    caption: "Applied 900 × 40000 ÷ 60000 = → 600 shares allotted",
    keys: ["AC", "9", "0", "0", "×", "4", "0", "0", "0", "0", "÷", "6", "0", "0", "0", "0", "="],
  },
  {
    id: "pv-gt",
    label: "Total Cash Check (GT / M+)",
    caption: "15000 + 8500 = → 23500 (Grand Total & Memory ready)",
    keys: ["AC", "1", "5", "0", "0", "0", "+", "8", "5", "0", "0", "=", "GT"],
  },
];

const KEY_ROWS: { label: string; tone?: "action" | "op" | "eq" | "mem" }[][] = [
  [
    { label: "AC", tone: "action" },
    { label: "CE", tone: "action" },
    { label: "MRC", tone: "mem" },
    { label: "M-", tone: "mem" },
    { label: "M+", tone: "mem" },
  ],
  [
    { label: "7" },
    { label: "8" },
    { label: "9" },
    { label: "÷", tone: "op" },
    { label: "GT", tone: "mem" },
  ],
  [
    { label: "4" },
    { label: "5" },
    { label: "6" },
    { label: "×", tone: "op" },
    { label: "√", tone: "op" },
  ],
  [
    { label: "1" },
    { label: "2" },
    { label: "3" },
    { label: "-", tone: "op" },
    { label: "%", tone: "op" },
  ],
  [
    { label: "0" },
    { label: "." },
    { label: "±" },
    { label: "+", tone: "op" },
    { label: "=", tone: "eq" },
  ],
];

export function BasicCalculatorDialog({
  open,
  onOpenChange,
  initialHint,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialHint?: string | null;
}) {
  const [calc, setCalc] = useState<BasicCalcState>(() => createInitialCalcState());
  const [activePresetCaption, setActivePresetCaption] = useState<string | null>(null);

  const handleKey = (key: string) => {
    setActivePresetCaption(null);
    setCalc((prev) => pressCalcKey(prev, key));
  };

  const handleRunPreset = (preset: CalcPreset) => {
    setCalc(runCalcSequence(preset.keys));
    setActivePresetCaption(preset.caption);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="calc-practice-dialog">
        <DialogHeader className="section-chart-header">
          <div className="section-chart-meta">
            <span className="section-badge">
              <Calculator size={13} className="inline mr-1" /> ICAI 12-Digit Simulator
            </span>
          </div>
          <DialogTitle className="section-chart-title">
            Accounting 12-Digit Calculator Pad (Citizen / Casio Style)
          </DialogTitle>
          <DialogDescription className="section-chart-sub">
            WDV depreciation (× 0.9 = = =), Pro-rata ratios, GP % conversions, aur Trial Balance /
            Balance Sheet totals GT &amp; M+ se verify karein.
          </DialogDescription>
        </DialogHeader>

        {(initialHint || activePresetCaption) && (
          <div className="calc-hint-strip">
            <strong>Working sequence:</strong> <span>{activePresetCaption ?? initialHint}</span>
          </div>
        )}

        <div className="calc-presets-row" aria-label="One-click accounting calculation presets">
          {CALC_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className="calc-preset-btn"
              onClick={() => handleRunPreset(preset)}
            >
              <Play size={11} aria-hidden="true" />
              <span>{preset.label}</span>
            </button>
          ))}
        </div>

        <div className="calc-body-grid">
          <div className="calc-device" role="group" aria-label="12-digit basic calculator">
            <div className="calc-screen">
              <div className="calc-status-row">
                <span className={calc.memory !== 0 ? "is-lit" : ""}>
                  M {calc.memory !== 0 ? formatCalcNumber(calc.memory) : "0"}
                </span>
                <span className={calc.grandTotal !== 0 ? "is-lit" : ""}>
                  GT {calc.grandTotal !== 0 ? formatCalcNumber(calc.grandTotal) : "0"}
                </span>
                {calc.sqrtCount > 0 && <span className="is-lit">√ ×{calc.sqrtCount}</span>}
                {calc.pendingOp && <span className="is-lit">OP {calc.pendingOp}</span>}
              </div>
              <output className="calc-readout" aria-live="polite" data-testid="calc-display">
                {calc.display}
              </output>
            </div>

            <div className="calc-keypad">
              {KEY_ROWS.flat().map((btn) => (
                <button
                  key={btn.label}
                  type="button"
                  className={`calc-key${btn.tone ? ` tone-${btn.tone}` : ""}`}
                  onClick={() => handleKey(btn.label)}
                  data-key={btn.label}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          <aside className="calc-tape" aria-label="Calculator step tape">
            <div className="calc-tape-head">
              <strong>Live Step Tape</strong>
              <button
                type="button"
                className="calc-reset-tape"
                onClick={() => {
                  setActivePresetCaption(null);
                  setCalc(createInitialCalcState());
                }}
              >
                <RotateCcw size={12} /> Reset All
              </button>
            </div>
            {calc.history.length === 0 ? (
              <p className="calc-tape-empty">
                Upar WDV ya Pro-Rata preset click karo ya keypad par Balance Sheet figures add karke
                check karo!
              </p>
            ) : (
              <ol className="calc-tape-list">
                {calc.history.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ol>
            )}
          </aside>
        </div>
      </DialogContent>
    </Dialog>
  );
}
