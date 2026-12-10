export type FormatKind =
  | "journal"
  | "ledger"
  | "cashbook"
  | "daybook"
  | "columnar-ledger"
  | "t-statement"
  | "statement"
  | "matrix";

export interface JournalLine {
  side: "Dr" | "Cr";
  account: string;
  lf?: string;
  amount: string;
}

export interface JournalEntryBlock {
  date: string;
  lines: JournalLine[];
  narration: string;
  logicTip?: string;
}

export interface JournalFormat {
  kind: "journal";
  entityHeader?: string;
  title: string;
  periodHeader?: string;
  subtitle?: string;
  entries: JournalEntryBlock[];
}

export interface LedgerRow {
  date: string;
  particulars: string;
  jf?: string;
  amount: string;
  isTotal?: boolean;
  isBalance?: boolean;
}

export interface LedgerTFormat {
  kind: "ledger";
  entityHeader?: string;
  title: string;
  periodHeader?: string;
  subtitle?: string;
  drRows: LedgerRow[];
  crRows: LedgerRow[];
  drTotal?: string;
  crTotal?: string;
  postTotalDrRows?: LedgerRow[];
  postTotalCrRows?: LedgerRow[];
  balanceNote?: string;
}

export interface CashBookSideRow {
  date: string;
  particulars: string;
  lf?: string;
  isContra?: boolean;
  discount?: string;
  cash?: string;
  bank?: string;
  isBalance?: boolean;
}

export interface CashBookFormat {
  kind: "cashbook";
  bookVariant?: "single" | "double" | "triple";
  entityHeader?: string;
  title: string;
  periodHeader?: string;
  subtitle?: string;
  drRows: CashBookSideRow[];
  crRows: CashBookSideRow[];
  drTotals: { discount?: string; cash?: string; bank?: string };
  crTotals: { discount?: string; cash?: string; bank?: string };
  postTotalDrRows?: CashBookSideRow[];
  postTotalCrRows?: CashBookSideRow[];
  footnote?: string;
}

export interface DayBookFormat {
  kind: "daybook";
  entityHeader?: string;
  title: string;
  periodHeader?: string;
  subtitle?: string;
  showDrCrCorners?: boolean;
  headers: string[];
  rows: Array<{
    cells: string[];
    isSubTotal?: boolean;
    isTotal?: boolean;
    isBalance?: boolean;
    isPostTotal?: boolean;
  }>;
  rightAlignCols?: number[];
  footnote?: string;
}

export interface ColumnarLedgerRow {
  date: string;
  particulars: string;
  amounts: string[];
  isBalance?: boolean;
}

export interface ColumnarLedgerFormat {
  kind: "columnar-ledger";
  entityHeader?: string;
  title: string;
  periodHeader?: string;
  subtitle?: string;
  partnerCols: string[];
  drRows: ColumnarLedgerRow[];
  crRows: ColumnarLedgerRow[];
  drTotals: string[];
  crTotals: string[];
  postTotalDrRows?: ColumnarLedgerRow[];
  postTotalCrRows?: ColumnarLedgerRow[];
  footnote?: string;
}

export interface TStatementSideRow {
  particulars: string;
  inner?: string;
  outer: string;
  indent?: 0 | 1 | 2;
  isTotal?: boolean;
  isBold?: boolean;
  isSection?: boolean;
}

export interface TStatementFormat {
  kind: "t-statement";
  entityHeader?: string;
  title: string;
  periodHeader?: string;
  subtitle?: string;
  isBalanceSheet?: boolean;
  leftHeading: string;
  rightHeading: string;
  leftRows: TStatementSideRow[];
  rightRows: TStatementSideRow[];
}

export interface VerticalStatementRow {
  particulars: string;
  innerCol?: string;
  outerCol?: string;
  isHeader?: boolean;
  isSubTotal?: boolean;
  isTotal?: boolean;
  indent?: 0 | 1 | 2;
  sideHint?: "Add" | "Less" | "Dr" | "Cr" | "Asset" | "Liab";
}

export interface VerticalStatementFormat {
  kind: "statement";
  entityHeader?: string;
  title: string;
  periodHeader?: string;
  subtitle?: string;
  headers: [string, string, string];
  rows: VerticalStatementRow[];
}

export interface MatrixTableFormat {
  kind: "matrix";
  entityHeader?: string;
  title: string;
  periodHeader?: string;
  subtitle?: string;
  headers: string[];
  rows: string[][];
  numericCols?: number[];
  hasTotalRow?: boolean;
}

export type AccountingFormatSpec =
  | JournalFormat
  | LedgerTFormat
  | CashBookFormat
  | DayBookFormat
  | ColumnarLedgerFormat
  | TStatementFormat
  | VerticalStatementFormat
  | MatrixTableFormat;

export interface DrCrDecoder {
  symbolOrLine: string;
  fullTitle: string;
  side: "Dr" | "Cr" | "Both" | "Rule";
  meaning: string;
  whyDrOrCr: string;
  howDerived: string;
}

export interface FormatWorkingNotesGuide {
  title: string;
  steps: string[];
  icaiTip: string;
}

export interface FormatNote {
  id: string;
  topic: string;
  name: string;
  formatSpec: AccountingFormatSpec;
  decoders: DrCrDecoder[];
  hinglishOrigin: string;
  whenToUse: string;
  workedExample: string;
  workingNotesGuide?: FormatWorkingNotesGuide;
  calcCue?: string;
  examTrap?: string;
  chartId?: string;
}

export interface RuleShortcutNote {
  id: string;
  title: string;
  mode: "golden-rule" | "working-shortcut" | "calc-trick";
  timeSaved: string;
  problemType: string;
  ruleChain: string[];
  stepByStep: string[];
  workedExample: string;
  pitfallWarning?: string;
  calcHint?: string;
  chartId?: string;
}

export interface TheoryRuleItem {
  label: string;
  title?: string;
  text: string;
}

export interface TheoryNote {
  id: string;
  topic: string;
  hinglishExplanation: string;
  englishDefinition: string;
  keywords: string[];
  propertiesOrRules: TheoryRuleItem[];
  exceptionsOrTraps?: string[];
  exceptionKeywords?: string[];
  example: string;
  chartId?: string;
}

export interface ConfusingPair {
  a: string;
  aMeans: string;
  b: string;
  bMeans: string;
  whyDifferent: string;
  examTip: string;
}

export interface SolvedPracticalNote {
  id: string;
  topic: string;
  difficulty: "Basic" | "Exam" | "Tricky";
  questionType: "Practical Problem" | "True / False (ICAI Q1)" | "Concept Check";
  question: string;
  options: string[];
  correctIndex: number;
  workingSteps: string[];
  solutionFormat?: AccountingFormatSpec;
  hinglishExplanation: string;
  whyDrCrLogic?: string;
  calcHint?: string;
}

export type StudyView =
  | { kind: "formats"; label: string; items: FormatNote[] }
  | { kind: "rules"; label: string; items: RuleShortcutNote[] }
  | { kind: "theory"; label: string; items: TheoryNote[] }
  | { kind: "pairs"; label: string; items: ConfusingPair[] }
  | { kind: "examples"; label: string; items: SolvedPracticalNote[] };

export interface ChapterWorkingNotesItem {
  wnLabel: string;
  topic: string;
  howToMake: string;
  icaiPreference: string;
}

export interface ChapterWorkingNotesBlueprint {
  title: string;
  subtitle: string;
  items: ChapterWorkingNotesItem[];
}

export type StudyGroupId =
  | "basics"
  | "framework"
  | "core"
  | "final"
  | "partnership"
  | "company"
  | "mba-mod1"
  | "mba-mod2"
  | "mba-mod3"
  | "mba-recent";

export type NotebookTrackId = "mba" | "ca-foundation";

export interface StudyChapter {
  id: string;
  badge: string;
  group: StudyGroupId;
  moduleLabel: string;
  title: string;
  marksWeightage: string;
  updateNote: string;
  sourceUrl: string;
  diagramId: string;
  diagramIds: string[];
  workingNotesBlueprint?: ChapterWorkingNotesBlueprint;
  views: StudyView[];
}

export interface StudyGroup {
  id: StudyGroupId;
  label: string;
  sub: string;
}

export interface NotebookTrack {
  id: NotebookTrackId;
  shortLabel: string;
  chipLabel: string;
  sidebarTitle: string;
  sidebarCountLabel: string;
  groups: StudyGroup[];
  chapters: StudyChapter[];
}
