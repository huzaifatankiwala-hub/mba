export const accountingScope = {
  portalUrl: "https://www.icai.org/post/bos-knowledge-portal",
  studyMaterialUrl: "https://resource.cdn.icai.org/75029bos60422.pdf",
  examPattern:
    "Jan / May / Sept 2027 ICAI New Scheme · 100 Marks · 3 Hours · Q1 Compulsory (20M incl. 12M True/False) + Any 4 of 5",
  calculatorRule:
    "Basic 12-digit calculator allowed (GT, M+, √) — har important working note ko (W.N. 1), (W.N. 2) likhkar step-marks pakke karo!",
};

export interface AccountingExamCard {
  chapter: string;
  label: string;
  detail: string;
  source: string;
}

export const accountingExamCards: AccountingExamCard[] = [
  {
    chapter: "Q1 COMPULSORY · 20 MARKS",
    label: "True / False with Reason (12M) + Theory (4M) + Mini Practical (4M)",
    detail:
      "Jan / May / Sept 2027 New Scheme mein Q1 compulsory hai: 6 True/False statements × 2 marks = 12 marks (bina valid accounting reason ke ZERO marks milte hain!). Ch 01 Concepts, Capital vs Revenue, Inventories (AS 2) aur Depreciation (AS 10) se direct aate hain.",
    source: "https://www.icai.org/post/bos-knowledge-portal",
  },
  {
    chapter: "WORKING NOTES · 25–35% STEP MARKS",
    label: "Har Practical Sawal Mein (W.N. 1, W.N. 2...) Zaroor Dikhao",
    detail:
      "ICAI examiners final total galat hone par bhi clean Working Notes (jaise Depreciation M1/M2 table, BRS Overdraft calculation, Pro-Rata excess adjustment, Capital Reserve formula, NPO Consumables/Subscription A/c) par 70–80% step marks dete hain. Main table mein (W.N. 1) cross-reference zaroor likho!",
    source: "https://www.icai.org/post/bos-knowledge-portal",
  },
  {
    chapter: "MODULE 1–2 · 40–50 MARKS",
    label: "Final Accounts, NPO, Single Entry, BRS, Depreciation & Rectification",
    detail:
      "Har attempt mein Final Accounts / NPO / Incomplete Records (15–20M), BRS ya Inventories (5–10M), Depreciation (5–10M) aur Rectification of Errors (5–10M) aate hain. Proper handwritten headings ('In the Books of...', 'For the year ended...', Dr./Cr. corners) zaroor likho.",
    source: "https://www.icai.org/post/bos-knowledge-portal",
  },
  {
    chapter: "MODULE 3 · 35–45 MARKS",
    label: "Partnership (incl. Dissolution & LLP) + Company Accounts (Shares & Debentures)",
    detail:
      "New Scheme (Jan / May / Sept 2027) mein Partnership Dissolution (Realisation A/c, Garner vs Murray) + LLP Financial Statements + Shares (With/Without Calls-in-Arrears, Pro-Rata, Forfeiture) + Bonus/Right Issue + Pref Redemption (Sec 55 CRR) + Debentures guaranteed high-scoring topics hain.",
    source: "https://www.icai.org/post/bos-knowledge-portal",
  },
];
