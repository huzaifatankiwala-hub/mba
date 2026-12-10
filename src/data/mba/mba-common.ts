import type { AccountingExamCard } from "@/data/accounting/accounting-common";

export const mbaScope = {
  portalUrl: "https://www.icai.org/post/bos-knowledge-portal",
  examPattern:
    "MBA Core · Accounting for Managers · Module I (Financial & Ratios) + Module II (Fund/Cash Flow AS 3 & Costing) + Module III (CVP, Budgets, Variances & Recent Dev.)",
  calculatorRule:
    "Non-programmable calculator allowed — har question mein Working Notes (W.N. 1, W.N. 2...) aur Managerial Interpretation zaroor likhna taaki full marks milein!",
};

export const mbaExamCards: AccountingExamCard[] = [
  {
    chapter: "MODULE I · FINANCIAL & RATIOS",
    label: "Accounting Cycle, Final A/c, Schedule III (Co. Act 2013) & Ratio Analysis",
    detail:
      "GAAP Concepts/Conventions, Journal → Ledger → Trial Balance → Trading/P&L/B/S (with adjustments), Schedule III Vertical P&L & B/S (without adjustment), Comparative/Common-Size/Trend Statements aur Liquidity/Solvency/Turnover/Profitability Ratios (+ DuPont ROE) pakke karo.",
    source: "https://www.icai.org/post/bos-knowledge-portal",
  },
  {
    chapter: "MODULE II · FUNDS, AS 3 & COSTING",
    label: "Fund Flow (WC + FFO), Cash Flow (AS 3 Direct/Indirect) & Cost Sheet",
    detail:
      "Fund Flow mein Schedule of Changes in WC aur Adjusted P&L (FFO) par full marks milte hain. AS 3 Cash Flow ke dono methods (Direct & Indirect) + Provision for Tax/Asset Sale ledger zaroor dikhao. Cost Sheet mein Prime → Works → COP → COGS → Sales aur 5 Costing Methods cover hain.",
    source: "https://www.icai.org/post/bos-knowledge-portal",
  },
  {
    chapter: "MODULE III · CVP, BUDGETS & VARIANCES",
    label:
      "Marginal vs Absorption, Break-Even (MOS, Angle θ), Cash/Flexible Budget, ZBB & Variances",
    detail:
      "P/V Ratio, BEP, Cash BEP, Margin of Safety aur Angle of Incidence par guaranteed numericals aate hain. Cash Budget (lag in debtors/creditors), Flexible Budget (semi-variable split), ZBB steps aur Standard Costing Material & Labor Variances (with Idle Time) cover karo.",
    source: "https://www.icai.org/post/bos-knowledge-portal",
  },
  {
    chapter: "RECENT DEVELOPMENTS · THEORY + NUMERICAL",
    label: "Responsibility Accounting, Inflation (CPP/CCA), Transfer Pricing & SCBA",
    detail:
      "4 Control Centres (Cost, Revenue, Profit, Investment — ROI vs Residual Income), Inflation Accounting (CPP Monetary Gain/Loss vs CCA COSA/MWCA/Gearing), Transfer Pricing (VC + Opportunity Cost rule) aur Social Cost Benefit Analysis (Shadow Prices, UNIDO vs LM) exam favourite hain.",
    source: "https://www.icai.org/post/bos-knowledge-portal",
  },
];
