export interface AccountingDiagramMeta {
  id: string;
  shortLabel: string;
  badge: string;
  title: string;
  caption: string;
  viewBox: string;
}

export const ACCOUNTING_DIAGRAMS: Record<string, AccountingDiagramMeta> = {
  "acct-cycle-flow": {
    id: "acct-cycle-flow",
    shortLabel: "Accounting Cycle",
    badge: "FLOWCHART · BASICS LAB",
    title: "Complete Accounting Cycle: Transaction se Balance Sheet tak",
    caption:
      "Har business transaction voucher se Journal / Subsidiary Books mein record hoti hai → Ledger mein classify hoti hai → Trial Balance check karta hai → Final Accounts profit aur financial position dikhate hain.",
    viewBox: "0 0 820 310",
  },
  "dealer-golden-flow": {
    id: "dealer-golden-flow",
    shortLabel: "DEALER vs Golden Rules",
    badge: "FLOWCHART · DR / CR LOGIC",
    title: "Kyu Debit (Dr.) aur Kyu Credit (Cr.)? DEALER + Golden Rules Decision Map",
    caption:
      "Modern DEALER Rule (Drawings, Expenses, Assets = Dr+ / Cr−; Liabilities, Equity/Capital, Revenue = Cr+ / Dr−) hamesha Traditional 3 Golden Rules se 100% same answer deta hai!",
    viewBox: "0 0 820 296",
  },
  "ch1-concepts-map": {
    id: "ch1-concepts-map",
    shortLabel: "GAAP & Cap vs Rev",
    badge: "FLOWCHART · CH 01",
    title: "Accounting Concepts & Capital vs Revenue Expenditure Decision Tree",
    caption:
      "Expenditure ka benefit 1 accounting year ke andar khatam → Revenue (Trading/P&L Dr.); earning capacity badhaye ya multi-year asset banaye → Capital (Balance Sheet Asset).",
    viewBox: "0 0 820 268",
  },
  "ch2-books-to-ledger": {
    id: "ch2-books-to-ledger",
    shortLabel: "Books → Ledger Flow",
    badge: "FLOWCHART · CH 02",
    title: "Subsidiary Books & Cash Book se T-Ledger Posting (" + '"To" & "By"' + " Logic)",
    caption:
      "Cash Book Journal bhi hai aur Ledger bhi (Principal Book). Purchase/Sales Books mein sirf Credit trade goods jaate hain — Fixed Assets ya Cash items kabhi nahin!",
    viewBox: "0 0 820 276",
  },
  "ch2-subsidiary-flow": {
    id: "ch2-subsidiary-flow",
    shortLabel: "8 Books & Return vs Reversal",
    badge: "FLOWCHART · CH 02",
    title: "8 Subsidiary Books & Sales Return Book vs Direct Sales Reversal Logic",
    caption:
      "Frequent credit returns ho toh separate Return Book (Debit/Credit Note) banti hai aur Trading A/c mein Gross − Returns dikhta hai; rare case mein direct Sales/Purchase reversal kiya ja sakta hai.",
    viewBox: "0 0 820 296",
  },
  "ch3-rectification-tree": {
    id: "ch3-rectification-tree",
    shortLabel: "3-Stage Error Tree",
    badge: "FLOWCHART · CH 03",
    title: "Rectification of Errors: Before TB vs After TB (Suspense) vs Next Year (P&L Adj)",
    caption:
      "Stage check karo: Trial Balance se pehle 1-sided error mein Suspense A/c nahin khulta (explanatory note/posting); TB ke baad 1-sided error Suspense A/c se band hota hai; Final Accounts ke baad har Nominal A/c ki jagah 'Profit & Loss Adjustment A/c' aata hai!",
    viewBox: "0 0 820 282",
  },
  "ch4-brs-bridge": {
    id: "ch4-brs-bridge",
    shortLabel: "Cash Book ↔ Passbook",
    badge: "FLOWCHART · CH 04",
    title: "BRS Golden Logic: Starting Balance ke Peeche Chalo (+ / − Rule)",
    caption:
      "Jis book se start kar rahe ho (Cash Book ya Pass Book), usko target book ke barabar laana hai. Overdraft (Cr Cash Book / Dr Pass Book) mein + aur − bilkul ulte ho jaate hain (ya negative minus balance se sign rule same rehta hai!).",
    viewBox: "0 0 820 314",
  },
  "ch5-inventory-timeline": {
    id: "ch5-inventory-timeline",
    shortLabel: "Stock Date Bridge",
    badge: "FLOWCHART · CH 05",
    title: "Physical Stock Reconciliation: Year-End se Aage ya Peeche Jaane ka Map",
    caption:
      "31 March ke baad stock count hua (e.g. 5 April): beech ki Purchases LESS karo, beech ki Sales (at COST, not SP!) ADD wapas karo — kyunki 31 March ko wo maal godown mein tha!",
    viewBox: "0 0 820 274",
  },
  "ch6-depreciation-flow": {
    id: "ch6-depreciation-flow",
    shortLabel: "SLM/WDV & Disposal",
    badge: "FLOWCHART · CH 06",
    title: "Depreciation & Asset Disposal: Normal A/c vs Provision for Depreciation A/c",
    caption:
      "Jab Provision for Depreciation A/c maintain hota hai, Asset A/c hamesha Original Cost par dikhta hai aur sale ke din uska accumulated depreciation 'Asset Disposal A/c' mein transfer hota hai.",
    viewBox: "0 0 820 280",
  },
  "ch7-bills-lifecycle": {
    id: "ch7-bills-lifecycle",
    shortLabel: "4 Paths of a Bill",
    badge: "FLOWCHART · CH 07",
    title: "Bill of Exchange Lifecycle: 4 Cases & Dishonour Entry Shortcut",
    caption:
      "Drawer ke paas 4 raste: (1) Retain till maturity, (2) Discount with Bank, (3) Endorse to Creditor, (4) Send for Collection. Dishonour par Drawer ke books mein Drawee hamesha Dr. hota hai (even noting charges ke saath)!",
    viewBox: "0 0 820 280",
  },
  "ch8-final-accounts-flow": {
    id: "ch8-final-accounts-flow",
    shortLabel: "Trading → P&L → B/S",
    badge: "FLOWCHART · CH 08",
    title: "Final Accounts Pipeline & Dual Effect of Adjustments",
    caption:
      "Trial Balance ke andar ka item = 1 jagah (Trading OR P&L OR B/S). Adjustment (bahar) ka har item = 2 jagah (ek Dr./Cr. in Trading/P&L, doosra Balance Sheet mein Asset/Liability).",
    viewBox: "0 0 820 284",
  },
  "ch9-npo-subscription": {
    id: "ch9-npo-subscription",
    shortLabel: "R&P → I&E & Subscription",
    badge: "FLOWCHART · CH 09",
    title: "NPO Statements: Receipts & Payments (Cash) se Income & Expenditure (Accrual) Bridge",
    caption:
      "R&P Real Account hai (Cash summary: Capital + Revenue + All years). I&E Nominal Account hai (sirf Current Year Revenue items). Subscription A/c mein Opening O/S & Closing Advance Dr., Closing O/S & Opening Advance Cr.!",
    viewBox: "0 0 820 284",
  },
  "ch10-single-entry-hub": {
    id: "ch10-single-entry-hub",
    shortLabel: "Conversion Missing-Figure Hub",
    badge: "FLOWCHART · CH 10",
    title: "Incomplete Records (Single Entry): 4 Missing-Figure Accounts to Final Accounts",
    caption:
      "Conversion Method mein 4 golden accounts banao: (1) Opening Statement of Affairs → Opening Capital, (2) Total Debtors A/c → Credit Sales, (3) Total Creditors A/c → Credit Purchases, (4) Cash/Bank Summary → Closing Cash/Drawings.",
    viewBox: "0 0 820 276",
  },
  "ch11-partnership-reconst": {
    id: "ch11-partnership-reconst",
    shortLabel: "Admission / Retirement Flow",
    badge: "FLOWCHART · CH 11",
    title: "Partnership Reconstitution: Revaluation → Reserves/Goodwill → Capital A/c → New B/S",
    caption:
      "Admission/Retirement/Death mein 4 fixed steps follow karo: (1) Sacrificing/Gaining Ratio, (2) Revaluation A/c (Asset/Liab changes), (3) Reserves & Goodwill adjustment (Gaining Dr. to Sacrificing Cr.), (4) Partners' Capital A/c & Balance Sheet.",
    viewBox: "0 0 820 288",
  },
  "ch11-dissolution-flow": {
    id: "ch11-dissolution-flow",
    shortLabel: "Dissolution Realisation",
    badge: "FLOWCHART · CH 11",
    title: "Dissolution of Firm / LLP: Realisation A/c Order of Payment",
    caption:
      "Sabhi non-cash Assets Realisation Dr. par Book Value par transfer, Outsider Liabilities Cr. par. Cash aaye to Realisation Cr., Payment ho to Realisation Dr. Phir Partners' Loan, phir Partners' Capital.",
    viewBox: "0 0 820 278",
  },
  "ch12-share-forfeiture": {
    id: "ch12-share-forfeiture",
    shortLabel: "Share Forfeiture → Cap Res",
    badge: "FLOWCHART · CH 12",
    title: "Company Accounts: Issue → Pro-Rata → Forfeiture → Reissue → Capital Reserve Pipeline",
    caption:
      "Forfeit karte waqt Share Capital hamesha CALLED-UP amount se Dr. hota hai (Face Value portion). Reissue ke baad sirf REISSUED shares ka proportionate Forfeited balance Capital Reserve mein jaata hai!",
    viewBox: "0 0 820 284",
  },
  "ch12-calls-arrears-methods": {
    id: "ch12-calls-arrears-methods",
    shortLabel: "Calls-in-Arrears: With vs Without",
    badge: "FLOWCHART · CH 12",
    title: "Calls-in-Arrears Accounting: Opening Arrears A/c vs Direct Without Arrears A/c",
    caption:
      "ICAI dono methods accept karta hai — Method 1 mein unpaid amount 'Calls-in-Arrears A/c Dr.' mein jaata hai aur forfeit par wahi Cr. hota hai; Method 2 mein Allotment/Call A/c mein hi Debit balance bachta hai aur forfeit par wahi Cr. hota hai. Net Balance Sheet Paid-up Capital dono mein 100% IDENTICAL rehti hai!",
    viewBox: "0 0 820 292",
  },
  "ch12-debenture-redemption": {
    id: "ch12-debenture-redemption",
    shortLabel: "Debenture & Pref Redemption",
    badge: "FLOWCHART · CH 12",
    title: "Issue of Debentures (6 Cases + Loss on Issue) & Redemption of Preference Shares Rule",
    caption:
      "Jab Debenture Discount par issue aur Premium par redeem ho, dono nuksan ek saath 'Loss on Issue of Debentures A/c Dr.' aur 'Premium on Redemption A/c Cr.' mein record hote hain!",
    viewBox: "0 0 820 274",
  },
  "mba-schedule3-bridge": {
    id: "mba-schedule3-bridge",
    shortLabel: "Schedule III Vertical Map",
    badge: "FLOWCHART · MBA 1.3",
    title: "Companies Act 2013 Schedule III (Division I): Vertical P&L & Balance Sheet Structure",
    caption:
      "T-form ki jagah Vertical order: Statement of P&L mein Revenue + Other Income − 7 Standard Expense Heads = PBT − Tax = PAT; Balance Sheet mein Equity & Liabilities = Non-Current + Current Assets!",
    viewBox: "0 0 820 290",
  },
  "mba-ratio-dupont": {
    id: "mba-ratio-dupont",
    shortLabel: "DuPont ROE & Ratio Map",
    badge: "FLOWCHART · MBA 1.4–1.5",
    title: "Financial Analysis Tools & DuPont 3-Factor ROE Breakdown Tree",
    caption:
      "ROE = Net Profit Margin (Profitability) × Total Asset Turnover (Efficiency) × Equity Multiplier (Financial Leverage). Horizontal analysis samay ke saath compare karta hai, Vertical 100% common-size structure dikhata hai!",
    viewBox: "0 0 820 296",
  },
  "mba-fund-vs-cashflow": {
    id: "mba-fund-vs-cashflow",
    shortLabel: "Fund Flow vs Cash Flow (AS 3)",
    badge: "FLOWCHART · MBA 2.1–2.2",
    title: "Fund Flow (Net Working Capital) vs AS 3 Cash Flow (Direct & Indirect Methods)",
    caption:
      "Fund Flow = Cross-current rule (1 Current + 1 Non-Current item hi Fund flow karega!). Cash Flow (AS 3) = Operating (Direct ya Indirect) + Investing + Financing = Net Change in Cash & Cash Equivalents!",
    viewBox: "0 0 820 300",
  },
  "mba-costsheet-flow": {
    id: "mba-costsheet-flow",
    shortLabel: "Cost Sheet & Methods Map",
    badge: "FLOWCHART · MBA 2.3",
    title: "Vertical Cost Sheet Ladder (Prime → Works → COP → COGS → Total Cost) & Costing Methods",
    caption:
      "WIP Stock hamesha Factory Overheads ke baad adjust hota hai (Works Cost par), aur Finished Goods Stock Cost of Production ke baad adjust hota hai (COGS par)!",
    viewBox: "0 0 820 304",
  },
  "mba-cvp-breakeven": {
    id: "mba-cvp-breakeven",
    shortLabel: "CVP Break-Even & Angle θ",
    badge: "FLOWCHART · MBA 3.1",
    title: "Break-Even Chart: Sales vs Total Cost, Margin of Safety & Angle of Incidence (θ)",
    caption:
      "Jahan Total Sales line aur Total Cost line cross karein = BEP (Zero Profit, Zero Loss). BEP ke aage ki Sales = Margin of Safety; dono lines ke beech ka angle = Angle of Incidence (bada θ = high P/V Ratio)!",
    viewBox: "0 0 820 304",
  },
  "mba-budget-hierarchy": {
    id: "mba-budget-hierarchy",
    shortLabel: "Master, Cash & ZBB Flow",
    badge: "FLOWCHART · MBA 3.2",
    title: "Budgetary Control Cascade: Key Factor → Functional → Cash & Flexible Budget + ZBB",
    caption:
      "Budgeting hamesha Principal Budget Factor (mostly Sales!) se start hoti hai. Cash Budget mein lag of debtors/creditors aur non-cash items (Depreciation) ko EXCLUDE karne ka golden rule lagta hai!",
    viewBox: "0 0 820 296",
  },
  "mba-variance-tree": {
    id: "mba-variance-tree",
    shortLabel: "Material & Labor Variances",
    badge: "FLOWCHART · MBA 3.3",
    title: "Standard Costing Variance Tree: Material (MCV) & Labor (LCV + Idle Time)",
    caption:
      "Positive result (Std > Actual) = Favourable (F); Negative result = Adverse (A). Idle Time Variance (Idle Hours × SR) hamesha ADVERSE hota hai aur LRV + LEV se alag dikhaya jaata hai!",
    viewBox: "0 0 820 300",
  },
  "mba-recent-developments": {
    id: "mba-recent-developments",
    shortLabel: "4 Modern Pillars Map",
    badge: "FLOWCHART · MBA 3.4",
    title:
      "Recent Developments: Responsibility Centres, Inflation (CPP/CCA), Transfer Pricing & SCBA",
    caption:
      "Modern Management Accounting sirf historical cost nahin dekhta: ROI/RI centres banata hai, Inflation mein CPP/CCA adjust karta hai, Transfer Price = VC + Opportunity Cost set karta hai, aur Social NPV (SCBA) napta hai!",
    viewBox: "0 0 820 304",
  },
};

export function getAccountingDiagramMeta(id?: string): AccountingDiagramMeta | undefined {
  if (!id) return undefined;
  return ACCOUNTING_DIAGRAMS[id];
}
