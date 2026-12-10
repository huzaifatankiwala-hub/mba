export interface ChartTableBlock {
  heading: string;
  sub?: string;
  headers: string[];
  rows: string[][];
}

export interface SectionChart {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  hinglishNote: string;
  diagramId?: string;
  tables: ChartTableBlock[];
  highlights?: string[];
}

export const ACCOUNTING_CHARTS: Record<string, SectionChart> = {
  "ch0-golden-dealer-chart": {
    id: "ch0-golden-dealer-chart",
    badge: "CH 00 · MASTER MATRIX",
    title: "Traditional 3 Golden Rules vs Modern DEALER Rule",
    subtitle: "Har account ko Dr ya Cr karne ka foolproof lookup chart",
    hinglishNote:
      "Exam mein agar confusion ho ki Real hai ya Personal, toh turant Modern DEALER rule lagao — Assets aur Expenses badhein toh Dr, Liabilities, Capital aur Income badhein toh Cr!",
    diagramId: "dealer-golden-flow",
    tables: [
      {
        heading: "Traditional Approach (3 Golden Rules)",
        headers: ["Account Type", "Examples", "Debit Rule (Dr.)", "Credit Rule (Cr.)"],
        rows: [
          [
            "Personal A/c",
            "Ram, Bank, Capital, Drawings, O/S Rent, Prepaid Insurance",
            "Debit the Receiver",
            "Credit the Giver",
          ],
          [
            "Real A/c",
            "Cash, Building, Machinery, Furniture, Goodwill, Patent",
            "Debit what comes in",
            "Credit what goes out",
          ],
          [
            "Nominal A/c",
            "Salary, Rent, Purchases, Sales, Commission, Bad Debts",
            "Debit all Expenses & Losses",
            "Credit all Incomes & Gains",
          ],
        ],
      },
      {
        heading: "Modern Approach (D-E-A-L-E-R Rule)",
        headers: ["Category", "Nature", "Increase (+)", "Decrease (−)", "Normal Balance"],
        rows: [
          ["D · Drawings", "Capital Reduction", "Debit (Dr.)", "Credit (Cr.)", "Debit"],
          ["E · Expenses / Losses", "Cost / Outflow", "Debit (Dr.)", "Credit (Cr.)", "Debit"],
          ["A · Assets", "Resources / Rights", "Debit (Dr.)", "Credit (Cr.)", "Debit"],
          ["L · Liabilities", "Payables / Loans", "Credit (Cr.)", "Debit (Dr.)", "Credit"],
          ["E · Equity / Capital", "Owner's Fund", "Credit (Cr.)", "Debit (Dr.)", "Credit"],
          ["R · Revenue / Gains", "Sales / Incomes", "Credit (Cr.)", "Debit (Dr.)", "Credit"],
        ],
      },
    ],
    highlights: [
      "Representative Personal A/c Trap: Rent normal hai toh Nominal A/c, par 'Outstanding Rent' ya 'Prepaid Rent' lagte hi wo Representative Personal A/c ban jaata hai!",
      "Purchases ko Goods (Real) ya Expense (Nominal) dono tarah samjha ja sakta hai — dono case mein increase par Debit hi hota hai.",
    ],
  },
  "ch1-cap-rev-chart": {
    id: "ch1-cap-rev-chart",
    badge: "CH 01 · FRAMEWORK",
    title: "Capital vs Revenue Expenditure & Concepts Cheat Sheet",
    subtitle: "ICAI True/False aur 4-mark distinction questions ke liye",
    hinglishNote:
      "Bas ek sawal poochho: Kya is kharche se naya asset bana, purane asset ki life/capacity badhi, ya second-hand asset ko chalne layak (ready-to-use) banaya? Haan = Capital, Nahin (sirf maintain kiya) = Revenue!",
    diagramId: "ch1-concepts-map",
    tables: [
      {
        heading: "Tricky ICAI Items Classification",
        headers: ["Transaction / Item", "Classification", "Kyun / Reason"],
        rows: [
          [
            "Freight & Installation on New Machine",
            "Capital Expenditure",
            "Asset ko ready-to-use condition mein laane tak ke saare kharche Asset cost mein add hote hain.",
          ],
          [
            "Overhaul of Second-hand Machine purchased",
            "Capital Expenditure",
            "Purani machine kharidte hi usse working condition mein laane ka kharcha Capital hota hai.",
          ],
          [
            "Annual Overhaul / Routine Painting of Factory",
            "Revenue Expenditure",
            "Sirf existing earning capacity maintain karta hai, badhata nahin.",
          ],
          [
            "Cost of Cinema Hall Exit Door (Govt Mandate)",
            "Revenue Expenditure",
            "Koi extra seating capacity ya revenue nahin badha (statutory compliance).",
          ],
          [
            "Heavy Advertising for New Product Launch",
            "Revenue Expenditure (AS 26)",
            "AS 26 ke mutabik Advertisement 'Deferred Revenue Exp' nahin maana jaata — usi saal P&L mein write-off hota hai!",
          ],
          [
            "Legal Fee to defend existing Title of Land",
            "Revenue Expenditure",
            "Naya right nahin kharida, bas purana ownership bachaya.",
          ],
        ],
      },
    ],
    highlights: [
      "AS 26 Trap: Heavy advertisement expenditure ko Balance Sheet mein carry forward nahin kar sakte — poora P&L mein charge hota hai.",
      "Prudence (Conservatism): Expected losses provide karo (Provision for Doubtful Debts), par expected gains (Closing Stock > Cost) record mat karo.",
    ],
  },
  "ch2-subsidiary-chart": {
    id: "ch2-subsidiary-chart",
    badge: "CH 02 · SUBSIDIARY BOOKS",
    title: "7 Subsidiary Books & 3-Column Cash Book Rules",
    subtitle: "Kaun si entry kis book mein jaayegi aur Journal Proper mein kya bachega",
    hinglishNote:
      "Special Books sirf repetitive credit trade transactions ke liye hain. Agar Goods Cash par beche → Cash Book. Agar Machinery Credit par kharidi → Journal Proper (Purchase Book mein bilkul nahin!).",
    diagramId: "ch2-books-to-ledger",
    tables: [
      {
        heading: "Subsidiary Book Scope Matrix",
        headers: ["Book Name", "Sirf Kya Record Hoga", "Kya EXCLUDE Hoga", "Ledger Posting Total"],
        rows: [
          [
            "Cash Book (1/2/3 Col)",
            "All Cash & Bank Receipts/Payments + Cash Discount",
            "Credit sales/purchases & Trade Discount",
            "Self Ledger (Cash/Bank bal B/S mein); Discount Col total Discount Allowed Dr / Received Cr",
          ],
          [
            "Purchase Book",
            "ONLY Credit Purchase of Goods (resale/raw material)",
            "Cash purchase, Fixed Assets on credit",
            "Total posted to Purchase A/c Dr.; Individual Suppliers Cr.",
          ],
          [
            "Sales Book",
            "ONLY Credit Sale of Goods",
            "Cash sales, Sale of Old Furniture/Machinery",
            "Total posted to Sales A/c Cr.; Individual Customers Dr.",
          ],
          [
            "Purchase Return Book",
            "Return of Credit-Purchased Goods (Debit Note)",
            "Return of Asset or Cash-purchased goods",
            "Total posted to Purchase Return A/c Cr.",
          ],
          [
            "Sales Return Book",
            "Return of Credit-Sold Goods (Credit Note)",
            "Return of cash sales (Cash Book Cr. mein)",
            "Total posted to Sales Return A/c Dr.",
          ],
          [
            "Journal Proper",
            "Opening, Closing, Transfer, Adjustment, Rectification, Credit Asset purchase",
            "Cash, Bank, Credit Goods transactions",
            "Standard Dr. & Cr. posting to individual ledgers",
          ],
        ],
      },
    ],
  },
  "ch3-rectification-chart": {
    id: "ch3-rectification-chart",
    badge: "CH 03 · RECTIFICATION",
    title: "3-Stage Error Rectification Quick Matrix",
    subtitle: "Before Trial Balance vs After Trial Balance vs Next Accounting Year",
    hinglishNote:
      "3 rules yaad rakho: (1) One-sided error TB se pehle → NO Suspense A/c; (2) One-sided error TB ke baad → Suspense A/c use karo; (3) Final Accounts banne ke baad → har Nominal A/c (Purchases, Sales, Salary, Rent) ko 'P&L Adjustment A/c' se replace karo!",
    diagramId: "ch3-rectification-tree",
    tables: [
      {
        heading: "How Errors Rectify Across Stages",
        headers: [
          "Error Example",
          "Stage 1: Before TB",
          "Stage 2: After TB (Suspense)",
          "Stage 3: Next Year (After Final A/c)",
        ],
        rows: [
          [
            "Purchase Book undercast by ₹1,000",
            "Debit Purchase A/c with ₹1,000 (no entry, statement note)",
            "Purchase A/c Dr. 1,000 / To Suspense A/c 1,000",
            "P&L Adjustment A/c Dr. 1,000 / To Suspense A/c 1,000",
          ],
          [
            "Machinery ₹10,000 debited to Purchases A/c",
            "Machinery A/c Dr. 10,000 / To Purchases A/c 10,000",
            "Machinery A/c Dr. 10,000 / To Purchases A/c 10,000",
            "Machinery A/c Dr. 10,000 / To P&L Adjustment A/c 10,000",
          ],
          [
            "Credit sale to Ram ₹5,000 posted to Shyam",
            "Ram Dr. 5,000 / To Shyam 5,000",
            "Ram Dr. 5,000 / To Shyam 5,000",
            "Ram Dr. 5,000 / To Shyam 5,000 (Personal A/cs unchanged!)",
          ],
        ],
      },
    ],
  },
  "ch4-brs-chart": {
    id: "ch4-brs-chart",
    badge: "CH 04 · BRS MATRIX",
    title: "BRS Complete Adjustment Chart (Favourable vs Overdraft)",
    subtitle: "Starting book ko doosri book ke barabar laane ka 100% accurate chart",
    hinglishNote:
      "Rule: Starting point ke peeche chalo! Jo change Target book mein hua hai (ya missing hai) uska exact net effect replicate karo. Overdraft (Unfavourable) balance mein sign bilkul ulta ho jaata hai.",
    diagramId: "ch4-brs-bridge",
    tables: [
      {
        heading: "BRS + / − Sign Lookup Table",
        headers: [
          "Timing / Error Reason",
          "Start: CB Dr. (Fav)",
          "Start: CB Cr. (OD)",
          "Start: PB Cr. (Fav)",
          "Adjusted Cash Book?",
        ],
        rows: [
          ["Cheques issued, not yet presented", "+ Add", "− Less", "− Less", "No (BRS only)"],
          ["Cheques deposited, not yet cleared", "− Less", "+ Add", "+ Add", "No (BRS only)"],
          ["Bank credited Interest / Direct Deposit", "+ Add", "− Less", "− Less", "YES (CB Dr.)"],
          [
            "Bank debited Bank Charges / Standing Order",
            "− Less",
            "+ Add",
            "+ Add",
            "YES (CB Cr.)",
          ],
          [
            "Cheque recorded in CB, omitted to be banked",
            "− Less",
            "+ Add",
            "+ Add",
            "YES (Rectify CB)",
          ],
          [
            "Wrong Credit given by Bank in Passbook",
            "+ Add",
            "− Less",
            "− Less",
            "No (Bank error → BRS only)",
          ],
        ],
      },
    ],
  },
  "ch6-dep-chart": {
    id: "ch6-dep-chart",
    badge: "CH 06 · DEPRECIATION",
    title: "SLM vs WDV & Disposal Accounting Quick Chart",
    subtitle: "Rate, Formula, Book Value & Sale Entry rules",
    hinglishNote:
      "Depreciation hamesha 'Put to Use' date se lagta hai, purchase date se nahin! Agar Asset sold on 1 Oct → us saal ke 6 months ka depreciation zaroor lagao pehle, phir Book Value se Sale Price compare karo.",
    diagramId: "ch6-depreciation-flow",
    tables: [
      {
        heading: "Methods & Formulas",
        headers: ["Method", "Annual Depreciation Formula", "Base Each Year", "Zero Book Value?"],
        rows: [
          [
            "SLM (Straight Line)",
            "(Cost − Scrap Value) ÷ Useful Life",
            "Original Cost (Fixed)",
            "Yes (if Scrap = 0)",
          ],
          [
            "WDV (Reducing Balance)",
            "Opening Book Value × Rate %",
            "Diminishing WDV each year",
            "Never reaches zero",
          ],
          [
            "Sum of Years' Digits",
            "(Cost − Scrap) × Remaining Life ÷ Sum of Digits",
            "Depreciable Amount",
            "Reaches Scrap Value",
          ],
          [
            "Machine Hour / Production",
            "(Cost − Scrap) × (Actual Units/Hrs ÷ Total Est.)",
            "Usage based",
            "Reaches Scrap Value",
          ],
        ],
      },
    ],
  },
  "ch7-boe-chart": {
    id: "ch7-boe-chart",
    badge: "CH 07 · BILLS OF EXCHANGE",
    title: "Bills of Exchange: 4 Cases & Maturity Date Rules",
    subtitle: "Due Date + 3 Days of Grace + Drawer/Drawee Journal Matrix",
    hinglishNote:
      "Bill dishonour ho toh ek magic rule: Drawer ke books mein Drawee hamesha DEBIT hoga (Bill Amount + Noting Charges), aur Credit wahi hoga jiske paas bill tha (B/R, Bank, Endorsee ya Bill for Collection)!",
    diagramId: "ch7-bills-lifecycle",
    tables: [
      {
        heading: "Due Date Holiday Rules (Negotiable Instruments Act)",
        headers: ["Scenario", "3 Days of Grace?", "Final Due Date Rule"],
        rows: [
          [
            "Time Bill (After Date / After Sight)",
            "YES (+3 days)",
            "Normal calculation + 3 Grace days",
          ],
          ["Bill on Demand / At Sight", "NO (0 days)", "Immediately payable on demand"],
          [
            "Due date falls on Public Holiday (e.g., 15 Aug / 26 Jan)",
            "Already added",
            "PRECEDING business day (14 Aug / 25 Jan)",
          ],
          [
            "Due date falls on Emergency / Sudden Holiday",
            "Already added",
            "SUCCEEDING (next) business day",
          ],
        ],
      },
    ],
  },
  "ch8-adjustments-chart": {
    id: "ch8-adjustments-chart",
    badge: "CH 08 · FINAL ACCOUNTS",
    title: "Top 10 Final Accounts Adjustments (Double Effect Chart)",
    subtitle: "Har adjustment ke exact Trading/P&L aur Balance Sheet effects",
    hinglishNote:
      "Provision for Bad Debts (New) aur Further Bad Debts ke baad hi Discount on Debtors calculate hota hai — order kabhi mat bhoolna: Debtors − Further Bad Debts − New Provision = Good Debtors × Discount %!",
    diagramId: "ch8-final-accounts-flow",
    tables: [
      {
        heading: "Must-Know Adjustments & Dual Treatment",
        headers: [
          "Adjustment (Outside Trial Balance)",
          "Effect 1: Trading / P&L A/c",
          "Effect 2: Balance Sheet",
        ],
        rows: [
          ["Closing Stock", "Trading A/c Cr.", "Assets (Current Asset)"],
          [
            "Outstanding Expenses",
            "Add to Expense in Trading/P&L Dr.",
            "Liabilities (Current Liability)",
          ],
          ["Prepaid Expenses", "Less from Expense in Trading/P&L Dr.", "Assets (Current Asset)"],
          [
            "Accrued Income (Earned, not received)",
            "Add to Income in P&L Cr.",
            "Assets (Current Asset)",
          ],
          [
            "Income Received in Advance",
            "Less from Income in P&L Cr.",
            "Liabilities (Current Liability)",
          ],
          [
            "Abnormal Loss of Stock (Insured partly)",
            "Trading Cr. (Full Cost); P&L Dr. (Net Loss)",
            "Assets (Insurance Claim Receivable)",
          ],
          [
            "Goods Distributed as Free Sample / Drawings",
            "Less from Purchases (Trading Cr.) + Advt Dr. in P&L",
            "If Drawings: Less from Capital in B/S",
          ],
          [
            "Manager's Commission on Net Profit AFTER charging",
            "P&L Dr. = NP_before × R / (100 + R)",
            "Liabilities (Outstanding Commission)",
          ],
        ],
      },
    ],
  },
  "ch9-npo-chart": {
    id: "ch9-npo-chart",
    badge: "CH 09 · NPO",
    title: "NPO Subscription, Funds & Cost of Consumables Formula Chart",
    subtitle: "Receipts & Payments se Income & Expenditure aur Balance Sheet tak",
    hinglishNote:
      "Special Fund (e.g., Tournament Fund) mila ho toh uska income aur expense I&E mein nahin jaata — seedha Balance Sheet Liability side us Fund mein Add/Less hota hai. Sirf deficit hone par hi P&L/I&E Dr. mein jaata hai!",
    diagramId: "ch9-npo-subscription",
    tables: [
      {
        heading: "NPO Core Equations",
        headers: ["Item", "Formula / Account Structure", "Where Final Balance Goes"],
        rows: [
          [
            "Subscription Income (CY)",
            "Received − Op O/S + Cl O/S + Op Adv − Cl Adv",
            "Income & Expenditure Cr. (Income)",
          ],
          [
            "Stationery / Medicines Consumed",
            "Op Stock + Purchases (or Cash Paid + Cl Cred − Op Cred) − Cl Stock",
            "Income & Expenditure Dr. (Expense)",
          ],
          [
            "Special Fund (Tournament / Prize)",
            "Opening Fund + Donations + Fund Interest − Fund Expenses",
            "Balance Sheet Liabilities (If negative → I&E Dr.)",
          ],
          [
            "Entrance Fees / Life Membership Fees",
            "Entrance Fees → Revenue (I&E Cr.) unless stated Capital; Life Membership → Capitalised (B/S)",
            "Check question instruction carefully!",
          ],
        ],
      },
    ],
  },
  "ch11-partnership-chart": {
    id: "ch11-partnership-chart",
    badge: "CH 11 · PARTNERSHIP",
    title: "Partnership Ratios, Hidden Goodwill & LLP Rules Chart",
    subtitle: "Appropriation, Admission, Retirement, Death & Dissolution",
    hinglishNote:
      "Partnership Deed silent ho toh sirf 2 cheezein milti hain: (1) Equal Profit Sharing (1:1), (2) 6% p.a. Interest on Partner's Loan. Na Salary, na Interest on Capital, na Interest on Drawings!",
    diagramId: "ch11-partnership-reconst",
    tables: [
      {
        heading: "Goodwill & Ratio Rules",
        headers: ["Situation", "Formula / Treatment", "Journal Entry"],
        rows: [
          [
            "Admission (New Partner brings Goodwill Cash)",
            "Shared in Sacrificing Ratio (Old − New)",
            "Premium for Goodwill Dr. / To Sacrificing Partners",
          ],
          [
            "Admission (New Partner does NOT bring Cash)",
            "Adjust through Current/Capital A/c",
            "New Partner's Current A/c Dr. / To Sacrificing Partners",
          ],
          [
            "Retirement / Death Goodwill",
            "Shared by Continuing Partners in Gaining Ratio (New − Old)",
            "Gaining Partners Cap Dr. / To Retiring/Deceased Partner Cap",
          ],
          [
            "Hidden Goodwill (Admission)",
            "(New Cap × Reciprocal of Share) − Total Actual Capital",
            "Adjust via Current/Capital A/c in Sacrificing Ratio",
          ],
        ],
      },
    ],
  },
  "ch12-shares-chart": {
    id: "ch12-shares-chart",
    badge: "CH 12 · COMPANY ACCOUNTS",
    title: "Share Forfeiture, Reissue & Capital Reserve Master Formula",
    subtitle: "Partly Reissued Shares par Capital Reserve galti se bhi mat chukna!",
    hinglishNote:
      "Sabse common exam mistake: Agar 500 shares forfeit kiye aur sirf 300 reissue kiye, toh Capital Reserve sirf un 300 shares ke profit par niklega — poore 500 par nahin! Bache 200 shares ka balance Share Forfeited A/c mein B/S mein rahega.",
    diagramId: "ch12-share-forfeiture",
    tables: [
      {
        heading: "Forfeiture & Reissue Core Rules",
        headers: ["Step", "Amount Formula", "Rule / Cap"],
        rows: [
          [
            "Share Capital Debit (at Forfeiture)",
            "No. of Shares × CALLED-UP Face Value",
            "Securities Premium excluded (unless unpaid!)",
          ],
          [
            "Securities Premium Debit (at Forfeiture)",
            "Only if Premium was DUE and NOT RECEIVED",
            "Once received, Premium CANNOT be cancelled (Sec 52)",
          ],
          [
            "Share Forfeited Cr. (at Forfeiture)",
            "Amount ALREADY RECEIVED on Share Capital (excl. SP)",
            "Even pro-rata excess application money counts!",
          ],
          [
            "Max Permissible Discount on Reissue",
            "Forfeited amount received on those reissued shares",
            "Cannot exceed amount forfeited on reissued shares",
          ],
          [
            "Transfer to Capital Reserve",
            "(Total Forfeited × Reissued / Forfeited) − Reissue Discount",
            "Balance of un-reissued shares stays in Share Forfeited A/c",
          ],
        ],
      },
    ],
  },
  "ch11-dissolution-chart": {
    id: "ch11-dissolution-chart",
    badge: "CH 11 · DISSOLUTION & LLP",
    title: "Dissolution Realisation, Sec 48 Payment Priority & Garner vs Murray",
    subtitle: "Har entry mein Realisation Dr/Cr + Insolvency deficiency split + LLP Form 8/11",
    hinglishNote:
      "Dissolution par 3 iron rules: (1) Creditor koi Asset full settlement mein le jaaye = NO ENTRY; (2) Realisation expenses firm bear kare par Partner pay kare = Realisation Dr. To Partner's Cap; (3) Garner vs Murray = Solvent partners Realisation Loss CASH mein laayein aur Insolvent deficiency Capital Ratio mein bantein!",
    diagramId: "ch11-dissolution-flow",
    tables: [
      {
        heading: "Sec 48 Dissolution Settlement Order & Realisation Rules",
        headers: ["Item / Scenario", "Transfer to Realisation?", "Settlement / Final Entry"],
        rows: [
          [
            "Non-Cash Assets (Land, Debtors Gross, Stock)",
            "YES — Realisation Dr. at Book Value",
            "Realised: Bank Dr. To Realisation Cr.",
          ],
          [
            "Provision for Doubtful Debts / Dep Reserve",
            "YES — Realisation Cr. (opposite Debtors)",
            "Auto closed; NEVER paid in Cash!",
          ],
          [
            "Cash, Bank, Fictitious Assets (P&L Dr.)",
            "NO — Stay in Cash/Capital A/c",
            "P&L Dr. directly debited to Capital A/c",
          ],
          [
            "Outsider Liabilities (Creditors, B/P, Bank Loan)",
            "YES — Realisation Cr. at Book Value",
            "Paid (even if unmentioned!): Realisation Dr. To Bank",
          ],
          [
            "Partner's Loan to Firm",
            "NO — Separate Partner's Loan A/c",
            "Paid AFTER outsiders, BEFORE Partner's Capital",
          ],
          [
            "Creditor accepts Asset in full settlement",
            "Already transferred at BV",
            "NO ENTRY for settlement! (Only excess cash if any)",
          ],
        ],
      },
    ],
  },
  "ch12-arrears-chart": {
    id: "ch12-arrears-chart",
    badge: "CH 12 · CALLS-IN-ARREARS",
    title: "With Calls-in-Arrears A/c vs Without Calls-in-Arrears A/c",
    subtitle: "Dono ICAI methods 100% valid hain — Forfeiture entry consistent rakhni hoti hai!",
    hinglishNote:
      "Exam question agar specify na kare toh dono methods allowed hain. Par ek golden rule: Agar Receipt entry mein Calls-in-Arrears A/c OPEN (Debit) kiya hai, toh Forfeiture par usi Calls-in-Arrears A/c ko CREDIT karke close karna! Warna Balance Sheet mein ghost debit balance bacha rahega!",
    diagramId: "ch12-calls-arrears-methods",
    tables: [
      {
        heading: "Side-by-Side Comparison of Both Accounting Methods",
        headers: [
          "Stage",
          "Method 1: With Calls-in-Arrears A/c",
          "Method 2: Without Calls-in-Arrears A/c",
        ],
        rows: [
          [
            "At Call Receipt (Default)",
            "Bank Dr. (Recd) + Calls-in-Arrears Dr. (Unpaid) / To Share Call A/c (Full Due)",
            "Bank A/c Dr. (Actual Cash Recd) / To Share Call A/c (Call A/c keeps Dr. balance)",
          ],
          [
            "Share Call A/c Status",
            "Automatically CLOSED (Nil Balance)",
            "Remains OPEN with Debit Balance (= Unpaid Amount)",
          ],
          [
            "At Forfeiture Entry (Credit side)",
            "To Share Forfeited A/c / To Calls-in-Arrears A/c",
            "To Share Forfeited A/c / To Share Allotment / To Share First Call A/c",
          ],
          [
            "Later Arrears Paid + Interest",
            "Bank Dr. / To Calls-in-Arrears Cr. / To Interest on Arrears (max 10% p.a.)",
            "Bank Dr. / To Share Call A/c / To Interest on Calls-in-Arrears",
          ],
        ],
      },
    ],
  },
  "ch7u2-mfg-chart": {
    id: "ch7u2-mfg-chart",
    badge: "CH 7 · UNIT 2 · MANUFACTURING",
    title: "Manufacturing A/c vs Trading A/c Allocation Matrix",
    subtitle: "Raw Material Consumed, WIP, Scrap & Factory Overheads placement",
    hinglishNote:
      "3 Inventories ko unke ghar bhejo: Raw Material aur WIP sirf Manufacturing A/c mein aate hain; Finished Goods sirf Trading A/c mein! Sale of Scrap Manufacturing A/c ke Credit side par production cost kam karta hai.",
    diagramId: "ch8-final-accounts-flow",
    tables: [
      {
        heading: "Where Does Each Manufacturing Cost Go?",
        headers: ["Cost / Inventory Item", "Account & Side", "Reason / Adjustment Rule"],
        rows: [
          [
            "Opening & Closing Raw Material",
            "Manufacturing A/c Dr. (inside RM Consumed)",
            "Op RM + Purch RM + Freight In − Cl RM",
          ],
          [
            "Opening & Closing Work-in-Progress (WIP)",
            "Manufacturing A/c (Op Dr. / Cl Cr.)",
            "Unfinished factory floor stock",
          ],
          [
            "Direct Wages, Motive Power, Factory Dep & Repairs",
            "Manufacturing A/c Dr.",
            "Part of Factory / Works Cost",
          ],
          [
            "Sale of By-Product / Scrap",
            "Manufacturing A/c Cr.",
            "Reduces Net Cost of Goods Produced",
          ],
          [
            "Opening & Closing Finished Goods",
            "Trading A/c (Op Dr. / Cl Cr.)",
            "Never in Manufacturing A/c!",
          ],
        ],
      },
    ],
  },
  "ch10u2-goodwill-chart": {
    id: "ch10u2-goodwill-chart",
    badge: "CH 10 · UNIT 2 · GOODWILL",
    title: "5 Methods of Goodwill Valuation & Capital Employed Formula",
    subtitle: "Abnormal profit normalisation aur Closing Stock error cascade rule",
    hinglishNote:
      "Goodwill calculate karne se pehle har saal ke profit ko NORMAL banao: Abnormal Loss (+) add karo, Abnormal Gain (−) less karo, aur Non-Trade Investment ki interest (−) ghatao!",
    diagramId: "ch11-partnership-reconst",
    tables: [
      {
        heading: "Goodwill Formulas Quick Lookup",
        headers: ["Method", "Formula", "Key Trap"],
        rows: [
          [
            "Average / Weighted Profit",
            "Normal Average Profit × Years of Purchase",
            "Closing Stock error affects 2 consecutive years!",
          ],
          [
            "Super Profit",
            "(Actual/Avg FMP − Normal Profit) × Years of Purchase",
            "Normal Profit = Capital Employed × NRR%",
          ],
          [
            "Capitalisation of Avg Profit",
            "(Avg Profit × 100 / NRR) − Actual Capital Employed",
            "Non-Trade Investments excluded from Cap Employed!",
          ],
          [
            "Capitalisation of Super Profit",
            "Super Profit × 100 / NRR",
            "Gives exact same answer as Cap of Avg Profit!",
          ],
          [
            "Hidden Goodwill",
            "(New Partner Cap × Reciprocal) − Combined Adjusted Capitals",
            "Adjust via Current/Capital A/c in Sacrificing Ratio",
          ],
        ],
      },
    ],
  },
  "ch10u4-jlp-chart": {
    id: "ch10u4-jlp-chart",
    badge: "CH 10 · UNIT 4 · RETIREMENT & DEATH",
    title: "Joint Life Policy (JLP) 3 ICAI Methods & Sec 37 Executor Rule",
    subtitle: "Premium Expense vs Surrender Value Asset vs JLP Reserve Method",
    hinglishNote:
      "JLP ke 3 methods mein difference sirf yearly premium aur balance sheet mein hai: Method 1 mein koi asset nahin banta, Method 2 mein Surrender Value par Asset banta hai, Method 3 mein Asset ke saath JLP Reserve bhi banta hai!",
    diagramId: "ch11-partnership-reconst",
    tables: [
      {
        heading: "Comparison of 3 JLP Accounting Methods",
        headers: [
          "Stage",
          "Method 1: Premium Expense",
          "Method 2: Surrender Value (Asset)",
          "Method 3: JLP Reserve Method",
        ],
        rows: [
          [
            "Annual Premium Paid",
            "P&L Dr. (Full Premium Expense)",
            "JLP A/c Dr. → Written down to SV via P&L",
            "JLP A/c Dr. + P&L App Dr. To JLP Reserve",
          ],
          [
            "B/S Before Death",
            "No Asset shown",
            "JLP Asset = Surrender Value",
            "JLP Asset (SV) = JLP Reserve (Liability)",
          ],
          [
            "On Death Claim Receipt",
            "Bank Dr. To Partners Cap (Old Ratio)",
            "(Claim − SV) Credited to All Partners (Old Ratio)",
            "Close JLP Reserve + Gain Split in Old Ratio",
          ],
        ],
      },
    ],
  },
  "ch11u3-bonus-redemption-chart": {
    id: "ch11u3-bonus-redemption-chart",
    badge: "CH 11 · UNITS 3–5 · BONUS, RIGHTS, CRR & DRR",
    title: "Companies Act 2013 Sec 55 CRR, Sec 62 Rights, Sec 63 Bonus & Sec 71 DRR",
    subtitle: "Reserve eligibility, CRR nominal rule, Ex-Right formula & DRR/DRI cutoffs",
    hinglishNote:
      "Exam ke 4 sabse sharp Company Law traps: (1) Bonus mein Revaluation Reserve BANNED, aur partly-paid call maafi mein sirf Free Reserves allow; (2) CRR mein Fresh Issue ka sirf Face Value ghatta hai (Premium nahin!); (3) DRI 15% 30 April tak invest hoti hai!",
    diagramId: "ch12-debenture-redemption",
    tables: [
      {
        heading: "Statutory Reserves & Formula Checklist",
        headers: ["Section / Topic", "Mandatory Formula / Limit", "Strictly Prohibited / Excluded"],
        rows: [
          [
            "Sec 63 Bonus (Fully Paid)",
            "Order: CRR → Cash Sec Prem → Cash Cap Res → GR → Surplus",
            "Revaluation Reserve BANNED",
          ],
          [
            "Sec 63 Call Maafi (Partly Paid)",
            "ONLY Free Reserves (General Reserve / Surplus)",
            "CRR & Securities Premium CANNOT be used!",
          ],
          [
            "Sec 62 Rights Issue",
            "Value of Right = Cum-Right Price − Ex-Right Price",
            "Ex-Right = (Mkt Cap + Rights Cash) ÷ Total Shares",
          ],
          [
            "Sec 55 Pref Redemption CRR",
            "CRR = Nominal Pref Redeemed − Nominal Fresh Issue",
            "Exclude Fresh Issue Securities Premium!",
          ],
          [
            "Sec 71 DRR & DRI",
            "DRR = 10% (Unlisted Non-NBFC); DRI = 15% by 30 April",
            "Listed Co / Banks / NBFCs = 0% DRR",
          ],
        ],
      },
    ],
  },
  "mba-schedule3-chart": {
    id: "mba-schedule3-chart",
    badge: "MBA 1.3 · COMPANIES ACT 2013",
    title: "Schedule III Division I Classification Cheat-Sheet (P&L & Balance Sheet)",
    subtitle: "Sub-head placement rules where MBA students commonly slip",
    hinglishNote:
      "Schedule III mein line-item ka exact Head + Sub-head yaad rakhna 100% zaroori hai — jaise Calls-in-Arrears Asset nahin balki Note 1 (Share Capital) se minus hota hai, aur Public Deposits Non-Current Liabilities mein jaate hain!",
    diagramId: "mba-schedule3-bridge",
    tables: [
      {
        heading: "Tricky Item Placement under Schedule III (Division I)",
        headers: ["Account / Item", "Main Heading", "Exact Sub-Heading / Treatment"],
        rows: [
          [
            "Calls-in-Arrears",
            "I. Shareholders' Funds",
            "Deducted from Subscribed Share Capital (Note 1)",
          ],
          [
            "Share Forfeiture Balance",
            "I. Shareholders' Funds",
            "Added to Subscribed Share Capital (Note 1)",
          ],
          ["Securities Premium / GR", "I. Shareholders' Funds", "Reserves & Surplus (Note 2)"],
          [
            "Bank Overdraft / Cash Credit",
            "III. Current Liabilities",
            "Short-Term Borrowings (Note 4)",
          ],
          [
            "Loose Tools & Stores",
            "II. Current Assets",
            "Inventories (Valued & grouped under Current Assets)",
          ],
          [
            "Trade Marks / Patents / Goodwill",
            "I. Non-Current Assets",
            "Property, Plant & Equipment & Intangible Assets (Intangible)",
          ],
          [
            "Interest Accrued on Borrowings",
            "III. Current Liabilities",
            "Other Current Liabilities (NOT Long-Term Borrowings!)",
          ],
          [
            "Changes in Inventory (Op − Cl FG)",
            "Statement of P&L (IV)",
            "Positive if Op > Cl (expense); Negative if Cl > Op (reduces cost)",
          ],
        ],
      },
    ],
  },
  "mba-ratios-chart": {
    id: "mba-ratios-chart",
    badge: "MBA 1.4–1.5 · FINANCIAL ANALYSIS",
    title: "Master Financial Ratios Formula & Ideal Benchmark Sheet",
    subtitle: "Liquidity, Solvency, Turnover/Activity & Profitability Ratios + DuPont",
    hinglishNote:
      "Ratio yaad rakhne ka golden shortcut: Profit/Turnover ratios mein Revenue/COGS upar aur Balance Sheet figure (Average!) neeche rehta hai. Jab Opening figure na diya ho toh Closing figure ko hi denominator maan kar Note likh do!",
    diagramId: "mba-ratio-dupont",
    tables: [
      {
        heading: "All 4 Ratio Categories at a Glance",
        headers: ["Ratio Name", "Exact Formula", "Ideal / Interpretation"],
        rows: [
          ["Current Ratio", "Current Assets ÷ Current Liabilities", "2 : 1 (Short-term solvency)"],
          [
            "Quick / Acid Test Ratio",
            "(CA − Inventory − Prepaid Exp) ÷ CL",
            "1 : 1 (Immediate liquidity)",
          ],
          [
            "Debt-Equity Ratio",
            "Long-Term Debt ÷ Shareholders' Funds",
            "≤ 2 : 1 (Capital structure safety)",
          ],
          ["Interest Coverage Ratio", "EBIT ÷ Interest Expense", "High (> 3–4 times safe)"],
          ["Inventory Turnover", "COGS ÷ Average Inventory", "Higher = Faster stock rotation"],
          [
            "Debtors Turnover & ACP",
            "Credit Sales ÷ Avg Debtors | 365 ÷ DTR",
            "Shorter ACP = Faster cash recovery",
          ],
          [
            "Gross / Net Profit Ratio",
            "(GP or PAT ÷ Net Sales) × 100",
            "Higher = Better pricing/cost margin",
          ],
          [
            "ROCE (Return on Cap Emp)",
            "(EBIT ÷ Capital Employed) × 100",
            "Cap Emp = Equity + LT Debt − Fictitious",
          ],
          [
            "DuPont ROE",
            "(PAT/Sales) × (Sales/Assets) × (Assets/Equity)",
            "Margin × Asset Turn × Equity Multiplier",
          ],
        ],
      },
    ],
  },
  "mba-ffs-cfs-chart": {
    id: "mba-ffs-cfs-chart",
    badge: "MBA 2.1–2.2 · FUNDS & AS 3 CASH FLOW",
    title: "Fund Flow vs AS 3 Cash Flow: Classification & Working Rules",
    subtitle: "WC Schedule, FFO, Direct vs Indirect CFO, and Tax/Dividend Account rules",
    hinglishNote:
      "Fund Flow mein Depreciation ko Source mat bolna — wo sirf Non-Cash expense add-back hai jo FFO nikaalta hai! Aur AS 3 Cash Flow mein Provision for Tax Opening = Pay (−) aur Closing = Add to NPBT agar koi adjustment na ho!",
    diagramId: "mba-fund-vs-cashflow",
    tables: [
      {
        heading: "AS 3 Activity & Fund Flow Impact Guide",
        headers: ["Transaction", "Fund Flow Effect (WC)", "AS 3 Cash Flow Activity"],
        rows: [
          ["Issue of Equity Shares for Cash", "SOURCE of Fund (+WC)", "Financing Inflow (+)"],
          ["Purchase of Machinery for Cash", "APPLICATION of Fund (−WC)", "Investing Outflow (−)"],
          [
            "Purchase of Machine by Issue of Shares",
            "NO FLOW (Non-Current ↔ Non-Current)",
            "Non-Cash Transaction (Disclose in Notes ONLY)",
          ],
          [
            "Collection from Debtors / Cash Paid to Cr",
            "NO FLOW (Current ↔ Current)",
            "Operating Inflow (+) / Outflow (−)",
          ],
          [
            "Depreciation Charged on Plant",
            "NO FLOW (Add back in FFO only)",
            "Add back in Indirect CFO (Non-cash)",
          ],
          [
            "Interest & Dividend Paid (Non-Finance Co)",
            "Application / FFO Add-back",
            "Financing Outflow (−)",
          ],
          [
            "Interest & Dividend Recd (Non-Finance Co)",
            "Source / Non-Op Deduct in FFO",
            "Investing Inflow (+)",
          ],
        ],
      },
    ],
  },
  "mba-costsheet-chart": {
    id: "mba-costsheet-chart",
    badge: "MBA 2.3 · COST ACCOUNTING & METHODS",
    title: "Cost Sheet Components, Excluded Financial Items & Costing Methods Matrix",
    subtitle: "Stock adjustments, Cost vs Financial exclusions & 5 Costing Methods",
    hinglishNote:
      "Cost Sheet mein 3 golden exclusions kabhi mat bhoolna: (1) Pure Financial charges (Interest on Loan, Income Tax, Dividends), (2) Pure Financial Incomes (Rent/Interest received), aur (3) Abnormal losses/write-offs (Goodwill, Loss on sale of asset)!",
    diagramId: "mba-costsheet-flow",
    tables: [
      {
        heading: "3 Stock Adjustments & Costing Methods",
        headers: ["Stage / Method", "Exact Adjustment / Formula", "Where It Applies"],
        rows: [
          [
            "Raw Material Consumed",
            "Op RM + Purchases + Carriage In − Cl RM − Abnormal Loss",
            "Before Prime Cost",
          ],
          [
            "Work-in-Progress (WIP)",
            "+ Opening WIP − Closing WIP",
            "Inside Factory Cost (after Factory O/H)",
          ],
          [
            "Finished Goods (FG)",
            "+ Opening FG − Closing FG (valued at COP/unit)",
            "After Cost of Production → gives COGS",
          ],
          [
            "Contract Costing Profit",
            "<25% Nil; 25–49% = 1/3 NP×(CR/WC); 50–90% = 2/3 NP×(CR/WC)",
            "Long-term Construction Contracts",
          ],
          [
            "Process Abnormal Loss",
            "(Normal Cost ÷ Normal Output) × Abnormal Loss Units",
            "Continuous Homogeneous Production",
          ],
        ],
      },
    ],
  },
  "mba-cvp-chart": {
    id: "mba-cvp-chart",
    badge: "MBA 3.1 · MARGINAL COSTING & CVP",
    title: "Marginal vs Absorption Costing & CVP Break-Even Cheat-Sheet",
    subtitle: "Contribution, P/V Ratio, BEP, Cash BEP, MOS & Profit Reconciliation",
    hinglishNote:
      "Do periods ka Sales aur Profit diya ho toh Fixed Cost mat dhoondho — sidhe P/V Ratio = (Change in Profit ÷ Change in Sales) × 100 lagao! Aur Absorption vs Marginal profit difference hamesha Fixed O/H per unit × Change in Inventory units hota hai.",
    diagramId: "mba-cvp-breakeven",
    tables: [
      {
        heading: "Key Formulas & Decision Rules",
        headers: ["Concept", "Formula", "Decision / Trap Check"],
        rows: [
          [
            "Contribution (C)",
            "Sales − Variable Cost = Fixed Cost + Profit",
            "Key Factor ranking = Contribution per unit of Limiting Factor",
          ],
          [
            "P/V Ratio",
            "(C ÷ S) × 100 = 100% − VC% = (ΔProfit ÷ ΔSales) × 100",
            "Higher P/V = Higher Angle of Incidence (θ)",
          ],
          [
            "Break-Even Point (BEP)",
            "Units = FC ÷ Contrib/u | ₹ = FC ÷ P/V Ratio",
            "Cash BEP = (FC − Depreciation) ÷ Contrib/u",
          ],
          [
            "Target Profit Sales",
            "Sales (₹) = (FC + Desired Profit) ÷ P/V Ratio",
            "Post-tax profit ko (1 − t) se divide karke Pre-tax banao!",
          ],
          [
            "Margin of Safety (MOS)",
            "Actual Sales − BEP Sales = Profit ÷ P/V Ratio",
            "Profit = MOS (₹) × P/V Ratio (Superfast shortcut!)",
          ],
          [
            "Marginal vs Absorption",
            "Diff in Profit = (Cl. Stock − Op. Stock) × Fixed O/H p.u.",
            "Production > Sales → Absorption Profit HIGHER!",
          ],
        ],
      },
    ],
  },
  "mba-budget-chart": {
    id: "mba-budget-chart",
    badge: "MBA 3.2 · BUDGETING & ZBB",
    title: "Flexible Budget Cost-Split, Cash Budget Lags & ZBB Master Table",
    subtitle: "High-Low method for Semi-Variable cost, Cash Budget exclusions & ZBB steps",
    hinglishNote:
      "Flexible Budget mein Semi-Variable Overhead ko todne ke liye High-Low formula lagao: Variable Cost per unit = ΔOverhead ÷ ΔUnits; Fixed Part = Total Overhead − (Units × VC/unit). Cash Budget mein Depreciation ko chhoona bhi mat!",
    diagramId: "mba-budget-hierarchy",
    tables: [
      {
        heading: "Budgeting Mechanics & ZBB vs Traditional",
        headers: ["Budget Type / Concept", "Rule / Formula", "Common Student Mistake"],
        rows: [
          [
            "Production Budget (Units)",
            "Budgeted Sales + Desired Closing FG − Opening FG",
            "Opening FG subtract karna bhool jaana",
          ],
          [
            "Raw Material Purchase",
            "Material for Production + Desired Cl. RM − Op. RM",
            "Finished units ko RM kg/unit se multiply karna na bhoolo",
          ],
          [
            "Semi-Variable Cost Split",
            "VC/unit = (Cost₂ − Cost₁) ÷ (Vol₂ − Vol₁)",
            "Fixed portion constant rehta hai across 60%/80%/100%",
          ],
          [
            "Cash Budget (Debtors Lag)",
            "Split Sales month-by-month per % collection lag",
            "Total Sales ke bajay sirf CREDIT Sales par lag lagao!",
          ],
          [
            "Zero Base Budgeting (ZBB)",
            "Start every period from ₹0; justify every Decision Package",
            "Traditional = last year + inflation increment",
          ],
        ],
      },
    ],
  },
  "mba-variance-chart": {
    id: "mba-variance-chart",
    badge: "MBA 3.3 · STANDARD COSTING VARIANCES",
    title: "Complete Material & Labor Variance Formula Sheet (Signs & Checks)",
    subtitle: "Price, Usage, Mix, Yield, Rate, Efficiency & Idle Time Variance",
    hinglishNote:
      "Hamesha (Standard − Actual) likho taaki (+) automatically Favourable (F) aur (−) automatically Adverse (A) bane! Aur SQ / SH hamesha BUDGETED output ke nahin, ACTUAL output ke liye recalculate hota hai!",
    diagramId: "mba-variance-tree",
    tables: [
      {
        heading: "Material & Labor Variance Formulas (Plus = F, Minus = A)",
        headers: ["Variance Code", "Exact Formula", "Reconciliation Check"],
        rows: [
          ["MCV (Material Cost)", "(SQ × SP) − (AQ × AP)", "MCV = MPV + MUV"],
          ["MPV (Material Price)", "(SP − AP) × AQ", "Resp: Purchase Manager"],
          ["MUV (Material Usage)", "(SQ − AQ) × SP", "MUV = MMV + MYV"],
          [
            "MMV (Material Mix)",
            "(RSQ − AQ) × SP  [RSQ = Total AQ in Std Ratio]",
            "Pure input-mix efficiency",
          ],
          [
            "MYV (Material Yield)",
            "(Actual Yield − Std Yield for AQ) × Std Cost/unit",
            "Checks physical output loss/gain",
          ],
          ["LCV (Labor Cost)", "(SH × SR) − (AHpaid × AR)", "LCV = LRV + Idle Time + LEV"],
          ["LRV (Labor Rate)", "(SR − AR) × AHpaid", "Multiply by PAID hours!"],
          [
            "Idle Time Variance",
            "Idle Hours × SR  (Always Adverse 'A'!)",
            "AHpaid − AHworked = Idle Hours",
          ],
          [
            "LEV (Labor Efficiency)",
            "(SH − AHworked) × SR  [= LMV + LYV]",
            "Multiply by WORKED hours!",
          ],
        ],
      },
    ],
  },
  "mba-recent-chart": {
    id: "mba-recent-chart",
    badge: "MBA 3.4 · RECENT DEVELOPMENTS",
    title: "Responsibility Centres, Inflation (CPP/CCA), Transfer Pricing & SCBA Matrix",
    subtitle: "ROI vs RI, Monetary vs Non-Monetary Items, Opportunity Cost TP & UNIDO/LM",
    hinglishNote:
      "ROI mein ek bada trap hai: ek high-ROI division (25%) naye profitable project (18%, Cost of Capital 12%) ko REJECT kar deta hai kyunki uska avg ROI girega! Residual Income = Operating Profit − (Capital × Cost of Capital) is goal congruence bug ko fix karta hai!",
    diagramId: "mba-recent-developments",
    tables: [
      {
        heading: "4 Modern Management Accounting Concepts Compared",
        headers: ["Topic", "Key Formula / Rule", "Critical Exam Insight"],
        rows: [
          [
            "Responsibility: ROI vs RI",
            "ROI = EBIT/Assets; RI = EBIT − (Assets × Cost of Cap%)",
            "RI promotes Goal Congruence; ROI causes sub-optimal rejection",
          ],
          [
            "Inflation: CPP Method",
            "Adjusted Value = Hist Cost × (Closing GPI ÷ Date GPI)",
            "Monetary Items (Cash/Debtors/Debt) give Purchasing Power Gain/Loss",
          ],
          [
            "Inflation: CCA Method",
            "COSA + MWCA + Backlog Dep − Gearing Adjustment",
            "Maintains Physical Operating Capability (Replacement Cost)",
          ],
          [
            "Transfer Pricing General Rule",
            "Minimum TP = Outlay/VC per unit + Opportunity Cost",
            "Spare capacity → Opp Cost = 0; Full capacity → Lost Contribution",
          ],
          [
            "SCBA (Social Appraisal)",
            "Social NPV = Shadow Benefits − Shadow Costs (UNIDO/LM)",
            "Uses Shadow Exchange Rate & Shadow Wage Rate for externalities",
          ],
        ],
      },
    ],
  },
};

export function getAccountingChart(id?: string): SectionChart | undefined {
  if (!id) return undefined;
  return ACCOUNTING_CHARTS[id];
}
