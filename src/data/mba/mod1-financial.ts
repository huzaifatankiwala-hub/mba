import type { StudyChapter } from "@/data/accounting-types";

export const mbaMod1Chapters: StudyChapter[] = [
  {
    id: "mba1u1-overview-financial-accounting",
    badge: "M1.1",
    group: "mba-mod1",
    moduleLabel: "Module I · Overview of Financial Accounting",
    title: "Overview of Financial Accounting (Role, Users, Concepts & Cycle)",
    marksWeightage: "Module I · 8–12 Marks",
    updateNote:
      "Covers MBA Module I Unit 1 verbatim: Role & Functions of Financial Accounting, Internal & External Users, Accounting Principles, Concepts & Conventions, and the complete Accounting Cycle.",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "acct-cycle-flow",
    diagramIds: ["acct-cycle-flow", "ch1-concepts-map"],
    workingNotesBlueprint: {
      title: "MBA Exam Blueprint · Overview & GAAP Concepts",
      subtitle:
        "Conceptual case questions mein 'Which Accounting Concept/Convention applies?' puchte waqt 3-step format likho: (1) Named Concept/Convention, (2) Principle Definition, (3) Decision Impact.",
      items: [
        {
          wnLabel: "W.N. 1 · Users & Information Need Matrix",
          topic: "Internal vs External Stakeholders",
          howToMake:
            "Investors (ROI & Dividend safety), Lenders/Banks (Debt-Service Coverage & Collateral), Creditors (Short-term Liquidity), Govt/Tax (GST & Income Tax), Management (Margins & Working Capital).",
          icaiPreference:
            "Bullet points mein User → Decision Objective → Key Statement used likhna full marks dilata hai.",
        },
        {
          wnLabel: "W.N. 2 · Accounting Equation Check (Assets = Liab + Equity)",
          topic: "Dual Aspect Concept Proof",
          howToMake:
            "Har transaction ke baad Assets = Capital + Liabilities balance hona chahiye: Profit Capital ko badhata hai, Expense/Drawings ghatate hain.",
          icaiPreference: "Transaction impact show karte waqt '+', '−' ke saath exact side likho.",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Handwritten Formats",
        items: [
          {
            id: "mba1u1-f1-acct-equation-sheet",
            topic: "Dual Aspect & Accounting Cycle",
            name: "Handwritten Accounting Equation Sheet (Assets = Liabilities + Capital)",
            chartId: "ch1-cap-rev-chart",
            formatSpec: {
              kind: "daybook",
              entityHeader: "In the Notebook of MBA Finance Batch",
              title: "ACCOUNTING EQUATION & CYCLE PROOF SHEET",
              periodHeader: "Dual Aspect Concept Illustration",
              headers: [
                "Transaction",
                "Assets (Cash + Stock + Debtors)",
                "=",
                "Liabilities",
                "+",
                "Equity / Capital",
              ],
              rows: [
                {
                  cells: [
                    "1. Started business with Cash ₹5,00,000",
                    "+5,00,000 (Cash)",
                    "=",
                    "0",
                    "+",
                    "+5,00,000 (Capital)",
                  ],
                },
                {
                  cells: [
                    "2. Bought Goods on Credit ₹1,20,000",
                    "+1,20,000 (Stock)",
                    "=",
                    "+1,20,000 (Creditors)",
                    "+",
                    "0",
                  ],
                },
                {
                  cells: [
                    "3. Sold Goods (Cost ₹80k) for ₹1,10,000 Cash",
                    "+1,10,000 (Cash) −80,000 (Stock)",
                    "=",
                    "0",
                    "+",
                    "+30,000 (Profit)",
                  ],
                },
                {
                  cells: [
                    "4. Outstanding Rent ₹15,000 (Accrual)",
                    "0",
                    "=",
                    "+15,000 (O/S Rent)",
                    "+",
                    "−15,000 (Expense)",
                  ],
                },
                {
                  cells: [
                    "5. Owner withdrew ₹20,000 cash (Entity)",
                    "−20,000 (Cash)",
                    "=",
                    "0",
                    "+",
                    "−20,000 (Drawings)",
                  ],
                },
                {
                  cells: [
                    "FINAL BALANCED POSITION",
                    "₹6,30,000 (5.90L + 40k)",
                    "=",
                    "₹1,35,000",
                    "+",
                    "₹4,95,000",
                  ],
                  isTotal: true,
                },
              ],
              rightAlignCols: [1, 3, 5],
              footnote:
                "Note: Total Assets ₹6,30,000 ALWAYS equals Liabilities ₹1,35,000 + Capital ₹4,95,000!",
            },
            decoders: [
              {
                symbolOrLine: "Transaction 3 (+30,000 Profit)",
                fullTitle: "Matching & Realisation Concept",
                side: "Cr",
                meaning: "Revenue ₹1,10,000 minus Cost ₹80,000 = ₹30,000 Net Equity increase.",
                whyDrOrCr: "Sales Cr., COGS Dr. → Net Credit gain transfers to Owner's Capital.",
                howDerived: "Sales Price (Realisation) − Historical Cost of Stock Sold (Matching).",
              },
              {
                symbolOrLine: "Transaction 4 (O/S Rent ₹15,000)",
                fullTitle: "Accrual Concept Proof",
                side: "Both",
                meaning: "Cash abhi nahin gaya, par expense isi mahine ka hai.",
                whyDrOrCr: "Rent Expense Dr. (Equity −) & Outstanding Rent Cr. (Liability +).",
                howDerived: "Unpaid period expense recorded before year-end closing.",
              },
            ],
            hinglishOrigin:
              "Luca Pacioli ki Double Entry system isi Accounting Equation par khadi hai: har business resource (Asset) kisi na kisi claim (Outside Liability ya Owner's Capital) se fund hota hai.",
            whenToUse: "Conceptual questions aur transaction impact test karne ke liye.",
            workedExample: "Assets = 6,30,000; Liabilities = 1,35,000 ⇒ Capital = 4,95,000.",
          },
          {
            id: "mba1u1-f2-concepts-conventions-matrix",
            topic: "Principles, Concepts & Conventions",
            name: "MBA Master GAAP Matrix: Concepts vs Conventions in Decision Making",
            chartId: "ch1-cap-rev-chart",
            formatSpec: {
              kind: "matrix",
              entityHeader: "MBA Core · Financial Accounting Framework",
              title: "ACCOUNTING CONCEPTS & CONVENTIONS CHEAT SHEET",
              periodHeader: "ICAI / Indian GAAP & Ind AS Foundation",
              headers: [
                "Principle / Concept",
                "Core Rule (1-Line)",
                "Practical Exam Application / Impact",
              ],
              rows: [
                [
                  "Business Entity",
                  "Owner aur Business alag legal/accounting units",
                  "Owner's Capital = Liability; Drawings capital ghataati hai",
                ],
                [
                  "Money Measurement",
                  "Sirf ₹ mein measurable events record honge",
                  "Employee loyalty, strike, CEO skill books mein NAHIN aati",
                ],
                [
                  "Going Concern",
                  "Business foreseeable future tak chalega",
                  "Fixed Assets WDV par dikhte hain, Market Liquidation par nahin",
                ],
                [
                  "Historical Cost",
                  "Assets acquisition cost − depreciation par record",
                  "Market price inflation ignore (unless revaluation / CCA)",
                ],
                [
                  "Accrual & Matching",
                  "Period revenue ke saath usi period ke costs match",
                  "Prepaid/Outstanding adjustments Closing P&L mein zaroori",
                ],
                [
                  "Conservatism (Prudence)",
                  "Anticipate NO profit, provide ALL known losses",
                  "Closing Stock at Cost or NRV whichever is LOWER; Doubtful Debts Provision",
                ],
                [
                  "Consistency",
                  "Same accounting policy year after year",
                  "Dep method (SLM/WDV) har saal nahi badal sakte unless disclosed",
                ],
                [
                  "Full Disclosure & Materiality",
                  "Sab significant info dikhao; trivial items club karo",
                  "Contingent Liabilities footnote mein; ₹200 stapler sidhe expense",
                ],
              ],
            },
            decoders: [
              {
                symbolOrLine: "Conservatism vs Secret Reserve",
                fullTitle: "Prudence Limit Warning",
                side: "Rule",
                meaning: "Known losses provide karo, par jaan-boojhkar profit kam mat dikhao.",
                whyDrOrCr: "Deliberate undervaluation breaks True & Fair View under Sec 129.",
                howDerived: "Closing Stock = Lower of Cost or NRV (AS 2).",
              },
            ],
            hinglishOrigin:
              "Concepts logical assumptions hain jin par accounting system tika hai, aur Conventions wo custom practices hain jo financial statements ko reliable aur comparable banati hain.",
            whenToUse: "Case studies aur GAAP identification questions mein.",
            workedExample:
              "Stock Cost ₹90,000, NRV ₹75,000 → Record at ₹75,000 (Conservatism + AS 2).",
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules",
        items: [
          {
            id: "mba1u1-r1-cycle-order",
            title: "8-Step Accounting Cycle Order Rule",
            mode: "golden-rule",
            timeSaved: "30 sec",
            problemType: "Sequencing transactions from voucher to Balance Sheet",
            ruleChain: [
              "Voucher",
              "Journal / Day Books",
              "Ledger",
              "Trial Balance",
              "Adjustments",
              "Final A/c",
            ],
            stepByStep: [
              "Step 1: Source Document verify karo (Invoice, Receipt, Debit/Credit Note).",
              "Step 2: Journal (Chronological original entry) mein DEALER rule se Dr/Cr pass karo.",
              "Step 3: Ledger mein A/c-wise post karo aur balancing figures Trial Balance mein le jao.",
              "Step 4: Closing adjustments (Accrual, Dep, Bad Debts) lagakar Trading, P&L & B/S banao.",
            ],
            workedExample:
              "Purchase Invoice → Purchase Book → Supplier Ledger → Trial Balance → Trading A/c.",
          },
          {
            id: "mba1u1-r2-confuse-mat-hona",
            title: "Confuse Mat Hona: Conservatism vs Consistency vs Realisation",
            mode: "working-shortcut",
            timeSaved: "Exam Trap",
            problemType: "Avoiding wrong GAAP naming in case studies",
            ruleChain: [
              "Order Received ≠ Sale",
              "Stock Lower Rule = Conservatism",
              "Same Method = Consistency",
            ],
            stepByStep: [
              "Customer se advance ya purchase order milna Revenue NAHIN hai — Realisation Concept kehta hai goods deliver hone par hi Sale maano!",
              "Closing Stock ko lower of Cost or NRV par lena Conservatism hai, Matching nahin!",
              "Machinery par SLM se WDV switch karna tabhi valid hai jab justified aur disclosed ho (Consistency + AS 1).",
            ],
            workedExample:
              "Advance ₹1L received for next-month order → Liability ('Advance from Customer'), NOT Sales!",
            pitfallWarning:
              "Students often confuse Accrual (timing of revenue/expense) with Matching (pairing cost of goods sold with revenue of same period).",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory",
        items: [
          {
            id: "mba1u1-t1-role-functions-users",
            topic: "Role, Functions & Users of Financial Accounting",
            hinglishExplanation:
              "Financial Accounting business ki financial language hai: yeh sirf past transactions record nahi karti balki owners, banks, aur investors ko batati hai ki company profitable aur solvent hai ya nahin.",
            englishDefinition:
              "Financial Accounting is the systematic process of identifying, measuring, recording, classifying, summarizing, and communicating monetary business transactions to internal and external stakeholders through periodic financial statements.",
            keywords: [
              "Recording",
              "Classifying",
              "Summarizing",
              "Interpreting",
              "Stewardship",
              "Internal & External Users",
            ],
            propertiesOrRules: [
              {
                label: "Functions",
                text: "Systematic record-keeping, Ascertaining Profit/Loss (P&L), Showing Financial Position (B/S), Statutory Compliance (Tax & Co. Act), Communicating results.",
              },
              {
                label: "Internal Users",
                text: "Board of Directors, Managers, Employees (bonuses, job security, cost & margin decisions).",
              },
              {
                label: "External Users",
                text: "Shareholders/Investors, Banks/Debenture-holders, Suppliers, Customers, Tax Authorities, Regulators (SEBI/MCA).",
              },
            ],
            example:
              "A bank checks Interest Coverage and Cash Flow from Financial Statements before approving a ₹5 Cr term loan.",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "Accounting Concepts",
            aMeans: "Fundamental logical assumptions (Entity, Going Concern, Accrual).",
            b: "Accounting Conventions",
            bMeans: "Long-standing practical customs (Conservatism, Consistency, Materiality).",
            whyDifferent:
              "Concepts provide the theoretical structure; Conventions guide judgment under uncertainty.",
            examTip: "Stock valuation at lower of cost/NRV = Convention (Conservatism).",
          },
          {
            a: "Cash Basis of Accounting",
            aMeans: "Records revenue/expense only when actual cash is received or paid.",
            b: "Accrual Basis of Accounting",
            bMeans:
              "Records revenue when earned & expense when incurred regardless of cash timing.",
            whyDifferent: "Companies Act 2013 Sec 128 mandates Accrual basis for all companies.",
            examTip: "Accrual ensures Matching of revenues with period expenses.",
          },
          {
            a: "Internal Users",
            aMeans: "Managers, Directors, Officers inside the organization.",
            b: "External Users",
            bMeans: "Investors, Banks, Creditors, Govt, Public outside the firm.",
            whyDifferent:
              "Internal users get detailed MIS/Cost reports; External users rely on published Financial Statements.",
            examTip: "Shareholders are treated as External Users in corporate accounting!",
          },
          {
            a: "Book-Keeping",
            aMeans: "Clerical recording & ledger posting (Journal → Trial Balance).",
            b: "Accounting",
            bMeans:
              "Book-keeping + Final Accounts preparation, Analysis & Decision Interpretation.",
            whyDifferent:
              "Book-keeping is the primary recording stage; Accounting begins where Book-keeping ends.",
            examTip: "Managers focus on Accounting & Interpretation rather than routine posting.",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Practicals",
        items: [
          {
            id: "mba1u1-ex1",
            topic: "Accounting Concept Identification",
            difficulty: "Basic",
            questionType: "Concept Check",
            question:
              "A firm purchased a calculator for ₹450 and charged the entire ₹450 as an expense instead of capitalizing and depreciating it over 5 years. Which convention justifies this?",
            options: [
              "Materiality Convention",
              "Conservatism Convention",
              "Going Concern Concept",
              "Cost Concept",
            ],
            correctIndex: 0,
            workingSteps: [
              "Calculator technically has a 5-year useful life (Capital nature).",
              "However, ₹450 is trivial/immaterial relative to firm profits and assets.",
              "Materiality allows immediate expensing of insignificant items.",
            ],
            hinglishExplanation:
              "Chhote amount (₹450 stapler/calculator) par 5 saal depreciation lagana time waste hai — Materiality Convention isey sidhe P&L expense allow karta hai.",
          },
          {
            id: "mba1u1-ex2",
            topic: "Accounting Equation Numerical",
            difficulty: "Basic",
            questionType: "Practical Problem",
            question:
              "Opening Capital ₹4,00,000; Fresh Capital added ₹80,000; Drawings ₹50,000; Closing Assets ₹7,20,000; Closing Liabilities ₹2,10,000. Find Net Profit earned.",
            options: ["₹80,000", "₹1,10,000", "₹50,000", "₹1,30,000"],
            correctIndex: 0,
            workingSteps: [
              "Closing Capital = Closing Assets − Closing Liabilities = 7,20,000 − 2,10,000 = ₹5,10,000.",
              "Closing Capital = Opening Cap + Fresh Cap + Profit − Drawings.",
              "5,10,000 = 4,00,000 + 80,000 + Profit − 50,000 = 4,30,000 + Profit.",
              "Profit = 5,10,000 − 4,30,000 = ₹80,000.",
            ],
            hinglishExplanation:
              "Accounting equation se pehle Closing Capital nikaalo (5,10,000), phir Opening Capital + Fresh − Drawings (4,30,000) ghatane par seedha Net Profit ₹80,000 aata hai.",
          },
          {
            id: "mba1u1-ex3",
            topic: "Conservatism & Inventory Valuation",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "Closing Inventory has historical cost ₹3,40,000, current replacement cost ₹3,55,000, estimated selling price ₹3,60,000, and estimated selling expense ₹35,000. At what value should inventory appear in Balance Sheet?",
            options: ["₹3,25,000", "₹3,40,000", "₹3,55,000", "₹3,60,000"],
            correctIndex: 0,
            workingSteps: [
              "Net Realisable Value (NRV) = Selling Price − Estimated Selling Expense = 3,60,000 − 35,000 = ₹3,25,000.",
              "Cost = ₹3,40,000.",
              "By Conservatism (AS 2): Lower of Cost (₹3,40,000) or NRV (₹3,25,000) = ₹3,25,000.",
            ],
            hinglishExplanation:
              "Replacement cost ko ignore karo! NRV = 3,60,000 − 35,000 = 3,25,000. Cost (3,40,000) aur NRV mein jo kam ho (3,25,000), wahi Closing Stock hai.",
          },
          {
            id: "mba1u1-ex4",
            topic: "Realisation vs Advance Cash",
            difficulty: "Tricky",
            questionType: "Concept Check",
            question:
              "On 28 March, Alpha Ltd receives ₹2,50,000 advance for goods to be manufactured and delivered on 18 April. How should Alpha Ltd record this on 31 March?",
            options: [
              "Current Liability (Advance from Customers)",
              "Revenue from Operations in Trading A/c",
              "Other Income in P&L A/c",
              "Prepaid Income Asset",
            ],
            correctIndex: 0,
            workingSteps: [
              "Under Realisation Concept (AS 9), revenue is recognised when goods/risks transfer to buyer.",
              "On 31 March, goods are not yet delivered.",
              "Therefore, Cash Dr. ₹2,50,000 → To Advance from Customers A/c (Current Liability).",
            ],
            hinglishExplanation:
              "Cash milne ka matlab Sale hona nahin! Delivery April mein hogi toh 31 March ko wo Current Liability ('Advance from Customers') hai.",
          },
        ],
      },
    ],
  },
  {
    id: "mba1u2-original-books-final-accounts",
    badge: "M1.2",
    group: "mba-mod1",
    moduleLabel: "Module I · Original Books & Final Accounts",
    title: "Journal, Ledger, Trial Balance & Final Accounts (With Basic Adjustments)",
    marksWeightage: "Module I · 12–16 Marks",
    updateNote:
      "Covers MBA Module I Unit 2 verbatim: Preparation of Journal, Ledger (proper post-total b/d!), Trial Balance, Trading Account, Profit & Loss Account, and Balance Sheet with basic adjustments.",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "ch2-books-to-ledger",
    diagramIds: ["ch2-books-to-ledger", "ch8-final-accounts-flow"],
    workingNotesBlueprint: {
      title: "MBA Exam Blueprint · Books to Final Accounts Pipeline",
      subtitle:
        "Trial Balance ke andar wala har item 1 jagah jaata hai, aur bahar ke Adjustments 2 jagah (Trading/P&L + Balance Sheet)!",
      items: [
        {
          wnLabel: "W.N. 1 · Ledger Closing vs Balance Sheet",
          topic: "Balancing & Post-Total b/d",
          howToMake:
            "Real & Personal A/cs 'By Balance c/d' par band hote hain aur totals ke NEECHE next day 'To Balance b/d' utarta hai; Nominal A/cs Trading/P&L mein transfer hokar zero hote hain.",
          icaiPreference:
            "Double underline totals zaroor lagao aur 'Balance b/d' hamesha total line ke baad dikhao.",
        },
        {
          wnLabel: "W.N. 2 · Bad Debts & Provision Formula",
          topic: "Provision for Doubtful Debts",
          howToMake:
            "New Provision hamesha (Trial Balance Debtors − Further Bad Debts) par lagti hai; P&L Debit = Old BD + Further BD + New Prov − Old Prov.",
          icaiPreference:
            "Adjustment sequence: (1) Less Further Bad Debts, (2) Less New Provision, (3) Balance Sheet Net Debtors.",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Handwritten Formats",
        items: [
          {
            id: "mba1u2-f1-journal-ledger",
            topic: "Journal & T-Ledger Posting",
            name: "Handwritten Journal & Machinery Ledger (With Post-Total Balance b/d)",
            chartId: "ch2-subsidiary-chart",
            formatSpec: {
              kind: "ledger",
              entityHeader: "In the Books of Apex Traders",
              title: "MACHINERY ACCOUNT (Real A/c)",
              periodHeader: "For the Year Ended 31 March 2026",
              drRows: [
                { date: "01.04.25", particulars: "To Balance b/d", jf: "B/F", amount: "4,00,000" },
                {
                  date: "01.10.25",
                  particulars: "To Bank A/c (New Machine + Installation)",
                  jf: "CB",
                  amount: "2,00,000",
                },
              ],
              crRows: [
                {
                  date: "31.03.26",
                  particulars: "By Depreciation A/c (10% SLM: 40k + 10k)",
                  jf: "J",
                  amount: "50,000",
                },
                {
                  date: "31.03.26",
                  particulars: "By Balance c/d",
                  jf: "C/F",
                  amount: "5,50,000",
                  isBalance: true,
                },
              ],
              drTotal: "6,00,000",
              crTotal: "6,00,000",
              postTotalDrRows: [
                {
                  date: "01.04.26",
                  particulars: "To Balance b/d",
                  jf: "B/F",
                  amount: "5,50,000",
                  isBalance: true,
                },
              ],
              balanceNote:
                "Opening Balance b/d hamesha double-underline totals ke NEECHE next period ki 1st date par aata hai!",
            },
            decoders: [
              {
                symbolOrLine: "To Bank A/c (₹2,00,000)",
                fullTitle: "Installation Cost Capitalized",
                side: "Dr",
                meaning: "Machine kharidne aur lagane tak ka kharcha asset cost mein judta hai.",
                whyDrOrCr: "Real A/c Asset increases → Debit.",
                howDerived: "Purchase Price + Freight + Erection Wages.",
              },
              {
                symbolOrLine: "By Balance c/d → To Balance b/d",
                fullTitle: "Carry Down & Brought Down Separation",
                side: "Both",
                meaning: "31.03.26 ka closing WDV ₹5,50,000 next year 01.04.26 ka opening bana.",
                whyDrOrCr:
                  "Balancing Credit figure closes current year; Debit b/d opens next year.",
                howDerived: "6,00,000 − 50,000 Depreciation = 5,50,000.",
              },
            ],
            hinglishOrigin:
              "Journal date-wise record hai, par ek specific account ki poori saal ki kahani dekhne ke liye Ledger T-format banaya jaata hai.",
            whenToUse: "Any asset, debtor, creditor, or cash ledger posting & closing.",
            workedExample:
              "4,00,000 × 10% (full yr = 40k) + 2,00,000 × 10% × 6/12 (10k) = ₹50,000 Dep.",
          },
          {
            id: "mba1u2-f2-trading-pl-bs",
            topic: "Trading, P&L & Balance Sheet",
            name: "Handwritten Final Accounts (Trading A/c, P&L A/c & Balance Sheet with Adjustments)",
            chartId: "ch8-adjustments-chart",
            formatSpec: {
              kind: "t-statement",
              entityHeader: "M/s Horizon Enterprises",
              title: "TRADING & P&L A/C AND BALANCE SHEET SNAPSHOT",
              periodHeader: "For the Year Ended 31 March 2026",
              isBalanceSheet: true,
              leftHeading: "Liabilities & Capital (₹)",
              rightHeading: "Assets (₹)",
              leftRows: [
                { particulars: "Capital (Op. ₹8,00,000)", outer: "" },
                {
                  particulars: "Add: Net Profit (from P&L Cr.)",
                  inner: "2,15,000",
                  outer: "",
                  indent: 1,
                },
                {
                  particulars: "Less: Drawings",
                  inner: "(45,000)",
                  outer: "9,70,000",
                  indent: 1,
                  isTotal: true,
                },
                { particulars: "Sundry Creditors", outer: "1,80,000" },
                { particulars: "Outstanding Salaries (Adj.)", outer: "25,000" },
                { particulars: "Unearned Commission (Adj.)", outer: "10,000" },
                { particulars: "TOTAL LIABILITIES", outer: "11,85,000", isTotal: true },
              ],
              rightRows: [
                { particulars: "Plant & Machinery (6,00k − 60k Dep)", outer: "5,40,000" },
                { particulars: "Closing Stock (Lower of Cost/NRV)", outer: "2,10,000" },
                { particulars: "Sundry Debtors", inner: "3,10,000", outer: "" },
                {
                  particulars: "Less: Further Bad Debts (Adj.)",
                  inner: "(10,000)",
                  outer: "",
                  indent: 1,
                },
                {
                  particulars: "Less: 5% New Prov. on ₹3,00,000",
                  inner: "(15,000)",
                  outer: "2,85,000",
                  indent: 1,
                  isTotal: true,
                },
                { particulars: "Prepaid Insurance (Adj.)", outer: "12,000" },
                { particulars: "Cash at Bank", outer: "1,38,000" },
                { particulars: "TOTAL ASSETS", outer: "11,85,000", isTotal: true },
              ],
            },
            decoders: [
              {
                symbolOrLine: "Balance Sheet (No Dr./Cr.!)",
                fullTitle: "Statement of Position, Not Ledger A/c",
                side: "Rule",
                meaning:
                  "Balance Sheet ek Account nahin ek Position Statement hai — isliye Dr./Cr. ya To/By kabhi mat likhna!",
                whyDrOrCr:
                  "Liabilities left side par Credit balances aur Assets right side par Debit balances hain.",
                howDerived: "All Real & Personal closing balances + Net Profit adjusted Capital.",
              },
              {
                symbolOrLine: "5% Prov. on ₹3,00,000",
                fullTitle: "Post-Bad-Debts Net Debtors Base",
                side: "Rule",
                meaning:
                  "Further Bad Debts ₹10,000 ghatane ke baad bache good/doubtful debtors ₹3L par 5% lagao.",
                whyDrOrCr: "Asset Debtors ghataati hai aur P&L Dr. mein ₹15,000 charge jaata hai.",
                howDerived: "(3,10,000 − 10,000) × 5% = ₹15,000.",
              },
            ],
            hinglishOrigin:
              "Trading A/c Direct Cost vs Sales se Gross Profit nikaalta hai, P&L Indirect Expenses aur Adjustments kaat kar Net Profit deta hai, aur Balance Sheet end date ki wealth dikhata hai.",
            whenToUse: "Sole proprietor / partnership year-end Final Accounts.",
            workedExample:
              "Gross Profit = Net Sales − Net Purchases − Direct Exp + Closing Stock − Opening Stock.",
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules",
        items: [
          {
            id: "mba1u2-r1-golden-adjustments",
            title: "4 Basic Adjustments Dual-Effect Shortcut",
            mode: "working-shortcut",
            timeSaved: "45 sec",
            problemType: "Applying year-end adjustments accurately",
            ruleChain: [
              "Closing Stock",
              "O/S vs Prepaid",
              "Accrued vs Unearned",
              "Bad Debts & Dep",
            ],
            stepByStep: [
              "Closing Stock (Outside TB): (1) Trading Cr., (2) Balance Sheet Asset.",
              "Outstanding Expense: (1) P&L Exp mein ADD, (2) Liability. Prepaid Expense: (1) P&L Exp se LESS, (2) Asset.",
              "Accrued Income: (1) P&L Income mein ADD, (2) Asset. Unearned Income: (1) P&L Income se LESS, (2) Liability.",
              "Depreciation: (1) P&L Dr., (2) Fixed Asset se LESS.",
            ],
            workedExample:
              "Salary paid ₹1,10,000 + Outstanding ₹10,000 → P&L Dr. ₹1,20,000 + B/S Liab ₹10,000.",
          },
          {
            id: "mba1u2-r2-confuse-mat-hona",
            title: "Confuse Mat Hona: Trial Balance ke Andar wala Item vs Bahar wala Adjustment!",
            mode: "golden-rule",
            timeSaved: "Exam Saver",
            problemType: "Avoiding double-posting of Trial Balance items",
            ruleChain: ["Inside TB = 1 Effect Only!", "Outside TB = 2 Effects Always!"],
            stepByStep: [
              "Agar 'Closing Stock' Trial Balance ke ANDAR diya hai (Adjusted Purchases ke saath), toh wo Trading A/c mein NAHIN jayega — SIRF Balance Sheet Asset mein jaayega!",
              "Agar 'Outstanding Rent' ya 'Prepaid Insurance' TB ke ANDAR hai, toh P&L mein already adjusted hai — SIRF Balance Sheet Liability/Asset mein likho!",
              "Adjustment tabhi 2 jagah jaata hai jab wo Trial Balance ke NEECHE Additional Info mein ho!",
            ],
            workedExample:
              "Adjusted Purchases = Op Stock + Purchases − Cl Stock; hence TB Closing Stock → Balance Sheet ONLY!",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory",
        items: [
          {
            id: "mba1u2-t1-tb-limitations",
            topic: "Trial Balance: Purpose & Errors Not Disclosed",
            hinglishExplanation:
              "Trial Balance sirf arithmetical check hai (Total Dr = Total Cr). Agar TB match ho gaya, iska matlab yeh nahin ki 100% koi galti nahin hui!",
            englishDefinition:
              "A Trial Balance is a schedule of all debit and credit ledger balances prepared at period-end to test arithmetical accuracy of double-entry posting before drafting Final Accounts.",
            keywords: [
              "Arithmetical Accuracy",
              "Complete Omission",
              "Error of Principle",
              "Compensating Errors",
            ],
            propertiesOrRules: [
              {
                label: "Detected by TB",
                text: "Wrong totaling of Subsidiary Books, posting only one side, posting wrong amount on one side.",
              },
              {
                label: "NOT Detected by TB",
                text: "Error of Complete Omission, Error of Commission (wrong account/same side), Error of Principle (Machinery debited to Repairs!), Compensating Errors.",
              },
            ],
            example:
              "Debiting 'Wages for Machine Installation' to 'Wages A/c' instead of 'Machinery A/c' is an Error of Principle — TB still tallies!",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "Trial Balance",
            aMeans:
              "Summary of ALL Ledger balances (Real + Personal + Nominal) prepared to check Dr = Cr.",
            b: "Balance Sheet",
            bMeans:
              "Statement of Assets & Liabilities ONLY (Real + Personal + Net Profit) after Trading & P&L.",
            whyDifferent:
              "TB checks arithmetic with Dr/Cr columns; B/S shows financial position without Dr/Cr.",
            examTip: "Nominal accounts (Rent, Sales) appear in TB, NEVER in Balance Sheet!",
          },
          {
            a: "Trading Account",
            aMeans:
              "Matches Net Sales against Direct Costs (Purchases, Wages, Carriage Inward) → Gross Profit.",
            b: "Profit & Loss Account",
            bMeans:
              "Matches Gross Profit & Indirect Income against Admin, Selling & Finance Expenses → Net Profit.",
            whyDifferent: "Carriage INWARD goes to Trading A/c; Carriage OUTWARD goes to P&L A/c!",
            examTip: "Factory Fuel/Power = Trading; Office Electricity = P&L.",
          },
          {
            a: "Outstanding Expense",
            aMeans: "Expense incurred in current year but unpaid at year-end (Liability).",
            b: "Prepaid Expense",
            bMeans: "Expense paid in advance for next accounting year (Current Asset).",
            whyDifferent: "Outstanding ADD hota hai; Prepaid LESS hota hai from P&L expense.",
            examTip: "Accrual concept requires both adjustments before calculating Net Profit.",
          },
          {
            a: "Provision for Doubtful Debts",
            aMeans: "Estimated loss against doubtful receivables (Reserve/Charge on profit).",
            b: "Bad Debts",
            bMeans: "Confirmed irrecoverable amount actually written off from a debtor.",
            whyDifferent:
              "Bad Debts actually reduce Debtors permanently; Provision creates an allowance.",
            examTip:
              "Always deduct Further Bad Debts FIRST, then apply % Provision on remaining Debtors!",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Practicals",
        items: [
          {
            id: "mba1u2-ex1",
            topic: "Bad Debts & Provision Calculation",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "TB shows Sundry Debtors ₹2,08,000, Bad Debts ₹4,000, Old Provision ₹9,000. Adjustment: Write off further Bad Debts ₹8,000 and create 5% Provision for Doubtful Debts. Find net P&L Debit & B/S Debtors.",
            options: [
              "P&L Dr. ₹13,000 | B/S Debtors ₹1,90,000",
              "P&L Dr. ₹13,400 | B/S Debtors ₹1,89,600",
              "P&L Dr. ₹3,000 | B/S Debtors ₹1,90,000",
              "P&L Dr. ₹22,000 | B/S Debtors ₹1,90,000",
            ],
            correctIndex: 0,
            workingSteps: [
              "Net Debtors after Further BD = 2,08,000 − 8,000 = ₹2,00,000.",
              "New Provision = 5% of ₹2,00,000 = ₹10,000.",
              "B/S Net Debtors = 2,00,000 − 10,000 = ₹1,90,000.",
              "P&L Dr. = Old BD (4,000) + Further BD (8,000) + New Prov (10,000) − Old Prov (9,000) = ₹13,000.",
            ],
            hinglishExplanation:
              "Pehle 2,08,000 se Further BD 8,000 ghatao = 2,00,000. Is par 5% = 10,000 New Provision. P&L mein 4k + 8k + 10k − 9k = ₹13,000 jaayega!",
          },
          {
            id: "mba1u2-ex2",
            topic: "Gross Profit & COGS",
            difficulty: "Basic",
            questionType: "Practical Problem",
            question:
              "Opening Stock ₹45,000; Purchases ₹3,20,000; Carriage Inward ₹15,000; Carriage Outward ₹12,000; Sales ₹4,60,000; Closing Stock ₹60,000. Calculate Gross Profit.",
            options: ["₹1,40,000", "₹1,28,000", "₹1,55,000", "₹1,10,000"],
            correctIndex: 0,
            workingSteps: [
              "COGS = Opening Stock (45,000) + Purchases (3,20,000) + Carriage Inward (15,000) − Closing Stock (60,000) = ₹3,20,000.",
              "Carriage Outward ₹12,000 is an indirect selling expense (goes to P&L, NOT Trading).",
              "Gross Profit = Sales (4,60,000) − COGS (3,20,000) = ₹1,40,000.",
            ],
            hinglishExplanation:
              "Carriage Outward selling kharcha hai — Trading A/c mein mat daalna! COGS = 45k + 320k + 15k − 60k = 3,20,000; GP = 4,60,000 − 3,20,000 = ₹1,40,000.",
          },
          {
            id: "mba1u2-ex3",
            topic: "Hidden Adjustment (Loan Interest)",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "Trial Balance (31 Mar 2026) shows '12% Bank Loan (taken on 01 Oct 2025) ₹5,00,000' and 'Interest on Loan paid ₹18,000'. Find Outstanding Interest adjustment.",
            options: ["₹12,000", "₹42,000", "₹30,000", "₹60,000"],
            correctIndex: 0,
            workingSteps: [
              "Loan held from 01 Oct 2025 to 31 Mar 2026 = 6 months.",
              "Total Interest Due = 5,00,000 × 12% × (6/12) = ₹30,000.",
              "Interest already paid = ₹18,000.",
              "Hidden Adjustment (Outstanding Interest) = 30,000 − 18,000 = ₹12,000 (Add in P&L Dr. & B/S Liability).",
            ],
            hinglishExplanation:
              "12% rate aur date 1 Oct hidden adjustment hai: 6 months ka interest ₹30,000 banta hai, ₹18,000 diya hai, toh ₹12,000 Outstanding add hoga!",
          },
          {
            id: "mba1u2-ex4",
            topic: "Trial Balance vs Final A/c Placement",
            difficulty: "Tricky",
            questionType: "Concept Check",
            question:
              "If 'Closing Stock ₹95,000' appears INSIDE the Trial Balance (with 'Adjusted Purchases' also inside TB), where will Closing Stock be shown?",
            options: [
              "Balance Sheet Assets side ONLY",
              "Trading A/c Credit side ONLY",
              "Both Trading Cr. and Balance Sheet Assets",
              "Deducted from Adjusted Purchases",
            ],
            correctIndex: 0,
            workingSteps: [
              "Adjusted Purchases = Op Stock + Net Purchases − Closing Stock.",
              "Therefore, Closing Stock has already been credited out of Purchases.",
              "To avoid double counting, TB Closing Stock goes strictly once to Balance Sheet Assets.",
            ],
            hinglishExplanation:
              "TB ke andar har item SIRF 1 jagah jaata hai! Kyunki Adjusted Purchases mein Closing Stock pehle hi minus ho chuka hai, isey sirf Balance Sheet Asset mein dikhao.",
          },
        ],
      },
    ],
  },
  {
    id: "mba1u3-schedule3-company-accounts",
    badge: "M1.3",
    group: "mba-mod1",
    moduleLabel: "Module I · Companies Act, 2013 Statements",
    title: "Statement of P&L & Balance Sheet as per Companies Act, 2013 (Schedule III)",
    marksWeightage: "Module I · 12–16 Marks",
    updateNote:
      "Covers MBA Module I Unit 3 verbatim: Preparation of Vertical Statement of Profit & Loss and Balance Sheet as per Companies Act, 2013 Schedule III (Division I) without adjustment.",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "mba-schedule3-bridge",
    diagramIds: ["mba-schedule3-bridge"],
    workingNotesBlueprint: {
      title: "MBA Exam Blueprint · Schedule III Notes to Accounts",
      subtitle:
        "Companies Act 2013 Balance Sheet & P&L vertical format mein main face par sirf Note No. aur totals aate hain — detailed breakup 'Notes to Accounts' mein likhte hain.",
      items: [
        {
          wnLabel: "Note 1 · Share Capital & Reserves Breakup",
          topic: "Subscribed Capital & Reserves & Surplus",
          howToMake:
            "Authorised → Issued → Subscribed & Fully Paid → Subscribed but not fully paid (− Calls-in-Arrears + Share Forfeiture). Reserves mein Sec Prem, GR + Current Year PAT Surplus.",
          icaiPreference:
            "Schedule III mein Calls-in-Arrears Asset nahin banta — Note 1 se ghataya jaata hai.",
        },
        {
          wnLabel: "Note 2 · Statement of P&L 7 Standard Expense Lines",
          topic: "Strict Vertical P&L Sequence",
          howToMake:
            "1. Cost of Materials Consumed, 2. Purchases of Stock-in-Trade, 3. Changes in Inventories (Op − Cl), 4. Employee Benefits, 5. Finance Costs, 6. Depreciation & Amortisation, 7. Other Expenses.",
          icaiPreference:
            "Exact head names likho ('Employee Benefits Expense' instead of 'Salaries', 'Finance Costs' instead of 'Debenture Interest').",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Handwritten Formats",
        items: [
          {
            id: "mba1u3-f1-schedule3-pnl",
            topic: "Schedule III Part II · Statement of P&L",
            name: "Vertical Statement of Profit & Loss (Companies Act 2013 Schedule III)",
            chartId: "mba-schedule3-chart",
            formatSpec: {
              kind: "statement",
              entityHeader: "Zeta Industries Ltd.",
              title: "STATEMENT OF PROFIT AND LOSS (AS PER SCHEDULE III)",
              periodHeader: "For the Year Ended 31 March 2026 (Without Adjustments)",
              headers: ["Particulars (With Note No.)", "Note", "Current Year (₹)"],
              rows: [
                {
                  particulars: "I. Revenue from Operations (Net Sales)",
                  innerCol: "10",
                  outerCol: "25,00,000",
                  isHeader: true,
                },
                {
                  particulars: "II. Other Income (Dividend / Rent / Interest Recd)",
                  innerCol: "11",
                  outerCol: "80,000",
                },
                {
                  particulars: "III. TOTAL INCOME (I + II)",
                  outerCol: "25,80,000",
                  isSubTotal: true,
                },
                { particulars: "IV. EXPENSES:", outerCol: "", isHeader: true },
                {
                  particulars: "Cost of Materials Consumed",
                  innerCol: "",
                  outerCol: "11,50,000",
                  indent: 1,
                },
                {
                  particulars: "Purchases of Stock-in-Trade",
                  innerCol: "",
                  outerCol: "2,00,000",
                  indent: 1,
                },
                {
                  particulars: "Changes in Inventories of FG & WIP (Op − Cl)",
                  innerCol: "",
                  outerCol: "(50,000)",
                  indent: 1,
                },
                {
                  particulars: "Employee Benefits Expense (Salaries, Wages, PF)",
                  innerCol: "12",
                  outerCol: "3,40,000",
                  indent: 1,
                },
                {
                  particulars: "Finance Costs (Debenture & Bank Loan Interest)",
                  innerCol: "13",
                  outerCol: "90,000",
                  indent: 1,
                },
                {
                  particulars: "Depreciation and Amortisation Expense",
                  innerCol: "14",
                  outerCol: "1,20,000",
                  indent: 1,
                },
                {
                  particulars: "Other Expenses (Rent, Repairs, Audit Fee, Selling)",
                  innerCol: "15",
                  outerCol: "2,30,000",
                  indent: 1,
                },
                { particulars: "TOTAL EXPENSES (IV)", outerCol: "20,80,000", isSubTotal: true },
                {
                  particulars: "V. Profit Before Tax (PBT = III − IV)",
                  outerCol: "5,00,000",
                  isSubTotal: true,
                },
                { particulars: "VI. Tax Expense (Current Tax)", outerCol: "(1,50,000)", indent: 1 },
                {
                  particulars: "VII. PROFIT FOR THE PERIOD (PAT)",
                  outerCol: "3,50,000",
                  isTotal: true,
                },
              ],
            },
            decoders: [
              {
                symbolOrLine: "Changes in Inventories (Op − Cl)",
                fullTitle: "Bracket/Negative When Closing > Opening",
                side: "Rule",
                meaning:
                  "Yahan Opening Stock (₹1,50,000) minus Closing Stock (₹2,00,000) = −₹50,000 hai.",
                whyDrOrCr:
                  "Closing stock badhne se cost of goods sold ghatti hai, isliye negative bracket mein dikhate hain!",
                howDerived: "Opening (FG + WIP) − Closing (FG + WIP).",
              },
              {
                symbolOrLine: "Finance Costs",
                fullTitle: "Borrowing Costs Only",
                side: "Dr",
                meaning:
                  "Debenture interest, Term loan interest, aur Loan processing fees yahan aate hain.",
                whyDrOrCr:
                  "Bank Charges (routine collection fee) Finance Cost NAHIN hai — Other Expenses mein jaata hai!",
                howDerived: "Interest on Borrowings + Ancillary borrowing cost.",
              },
            ],
            hinglishOrigin:
              "Companies Act 2013 ne purana T-shape Trading & P&L khatam karke uniform Vertical Statement of P&L banaya taaki kisi bhi Indian company ko compare karna easy ho.",
            whenToUse: "Every corporate final accounts question (without adjustments).",
            workedExample:
              "Total Income 25,80,000 − Total Expenses 20,80,000 = PBT ₹5,00,000 − Tax ₹1,50,000 = PAT ₹3,50,000.",
          },
          {
            id: "mba1u3-f2-schedule3-bs",
            topic: "Schedule III Part I · Balance Sheet",
            name: "Vertical Balance Sheet Format (Companies Act 2013 Schedule III Division I)",
            chartId: "mba-schedule3-chart",
            formatSpec: {
              kind: "statement",
              entityHeader: "Zeta Industries Ltd.",
              title: "BALANCE SHEET AS AT 31 MARCH 2026 (SCHEDULE III)",
              periodHeader: "Section 129 Companies Act, 2013",
              headers: ["Particulars (With Standard Headings)", "Note", "As at 31.03.26 (₹)"],
              rows: [
                { particulars: "I. EQUITY AND LIABILITIES", outerCol: "", isHeader: true },
                { particulars: "1. Shareholders' Funds:", outerCol: "", isHeader: true, indent: 1 },
                {
                  particulars: "(a) Share Capital (Subscribed − Calls-in-Arrears)",
                  innerCol: "1",
                  outerCol: "10,00,000",
                  indent: 2,
                },
                {
                  particulars: "(b) Reserves and Surplus (GR + Sec Prem + PAT Surplus)",
                  innerCol: "2",
                  outerCol: "6,50,000",
                  indent: 2,
                },
                {
                  particulars: "2. Non-Current Liabilities:",
                  outerCol: "",
                  isHeader: true,
                  indent: 1,
                },
                {
                  particulars: "(a) Long-Term Borrowings (10% Debentures, Term Loan)",
                  innerCol: "3",
                  outerCol: "5,00,000",
                  indent: 2,
                },
                {
                  particulars: "(b) Long-Term Provisions (Gratuity / Leave Encashment)",
                  innerCol: "",
                  outerCol: "1,00,000",
                  indent: 2,
                },
                { particulars: "3. Current Liabilities:", outerCol: "", isHeader: true, indent: 1 },
                {
                  particulars: "(a) Short-Term Borrowings (Bank Overdraft / Cash Credit)",
                  innerCol: "4",
                  outerCol: "1,20,000",
                  indent: 2,
                },
                {
                  particulars: "(b) Trade Payables (Sundry Creditors + Bills Payable)",
                  innerCol: "",
                  outerCol: "2,80,000",
                  indent: 2,
                },
                {
                  particulars: "(c) Other Current Liabilities & Short-Term Provisions",
                  innerCol: "5",
                  outerCol: "1,50,000",
                  indent: 2,
                },
                {
                  particulars: "TOTAL EQUITY AND LIABILITIES",
                  outerCol: "28,00,000",
                  isTotal: true,
                },
                { particulars: "II. ASSETS", outerCol: "", isHeader: true },
                { particulars: "1. Non-Current Assets:", outerCol: "", isHeader: true, indent: 1 },
                {
                  particulars: "(a) Property, Plant & Equipment & Intangible Assets:",
                  outerCol: "",
                  indent: 2,
                },
                {
                  particulars: "    (i) Property, Plant & Equipment (Land, Bldg, Plant Net)",
                  innerCol: "6",
                  outerCol: "16,50,000",
                  indent: 2,
                },
                {
                  particulars: "    (ii) Intangible Assets (Goodwill, Patents, Software)",
                  innerCol: "",
                  outerCol: "1,50,000",
                  indent: 2,
                },
                {
                  particulars: "(b) Non-Current Investments & Long-Term Loans/Adv.",
                  innerCol: "7",
                  outerCol: "2,00,000",
                  indent: 2,
                },
                { particulars: "2. Current Assets:", outerCol: "", isHeader: true, indent: 1 },
                {
                  particulars: "(a) Inventories (RM, WIP, FG, Loose Tools)",
                  innerCol: "8",
                  outerCol: "3,60,000",
                  indent: 2,
                },
                {
                  particulars: "(b) Trade Receivables (Sundry Debtors + B/R − Prov)",
                  innerCol: "",
                  outerCol: "2,90,000",
                  indent: 2,
                },
                {
                  particulars: "(c) Cash and Cash Equivalents (Cash + Bank + ≤3m FD)",
                  innerCol: "9",
                  outerCol: "1,10,000",
                  indent: 2,
                },
                {
                  particulars: "(d) Short-Term Loans & Advances & Other CA (Prepaid)",
                  innerCol: "",
                  outerCol: "40,000",
                  indent: 2,
                },
                { particulars: "TOTAL ASSETS", outerCol: "28,00,000", isTotal: true },
              ],
            },
            decoders: [
              {
                symbolOrLine: "Trade Payables & Trade Receivables",
                fullTitle: "Combined Heads in Schedule III",
                side: "Rule",
                meaning:
                  "Sundry Creditors + Bills Payable = Trade Payables; Sundry Debtors + Bills Receivable = Trade Receivables.",
                whyDrOrCr:
                  "Schedule III prohibits writing 'Sundry Debtors/Creditors' directly on main B/S face.",
                howDerived: "Clubbed in Notes to Accounts under Current Liab / Current Assets.",
              },
              {
                symbolOrLine: "Loose Tools & Stores",
                fullTitle: "Current Assets → Inventories!",
                side: "Dr",
                meaning:
                  "Fixed Asset jaisa lagne ke baad bhi Loose Tools ko PPE mein NAHIN rakhte!",
                whyDrOrCr:
                  "Schedule III places Loose Tools strictly under Current Assets → Inventories.",
                howDerived: "Listed inside Inventory Note.",
              },
            ],
            hinglishOrigin:
              "Schedule III Balance Sheet liquidity order mein nahin balki Permanence/Maturity order mein banta hai: pehle Owners' Equity, phir Long-Term, phir Current!",
            whenToUse: "Company Balance Sheet under Section 129 Companies Act 2013.",
            workedExample:
              "Equity & Liab (16.5L + 6L + 5.5L = 28L) = Non-Current Assets (20L) + Current Assets (8L) = 28L.",
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules",
        items: [
          {
            id: "mba1u3-r1-12month-rule",
            title: "Current vs Non-Current Classification Rule (Operating Cycle vs 12 Months)",
            mode: "golden-rule",
            timeSaved: "30 sec",
            problemType: "Deciding Current vs Non-Current head in Schedule III",
            ruleChain: ["Operating Cycle Check", "12 Months Default", "Held for Trading"],
            stepByStep: [
              "Asset ya Liability ko Current maana jaata hai agar wo company ke normal Operating Cycle ke andar realise/settle ho, YA reporting date se 12 months ke andar due ho.",
              "Operating Cycle identify na ho sake toh 12 months default maante hain.",
              "Deferred Tax Assets (DTA) aur Deferred Tax Liabilities (DTL) ALWAYS Non-Current hote hain!",
            ],
            workedExample:
              "Operating cycle = 15 months, Receivable due in 14 months → Still CURRENT Asset!",
          },
          {
            id: "mba1u3-r2-confuse-mat-hona",
            title: "Confuse Mat Hona: Top 5 Schedule III Classification Traps",
            mode: "working-shortcut",
            timeSaved: "Exam Trap",
            problemType: "Exact Head/Sub-head placement of tricky trial balance items",
            ruleChain: [
              "Bank OD ≠ Cash Minus",
              "Bank Charges ≠ Finance Cost",
              "Proposed Div = Contingent",
            ],
            stepByStep: [
              "Bank Overdraft: Assets mein Cash se minus NAHIN hota — Current Liabilities → Short-Term Borrowings mein aata hai!",
              "Calls-in-Arrears: Asset NAHIN hai — Note 1 (Share Capital) se deduct hota hai!",
              "Proposed Dividend (New AS 4 Amendment): Reserves mein provide NAHIN hota — sirf Footnote (Contingent/Notes) mein disclose hota hai jab tak AGM mein approve na ho!",
              "Preliminary Expenses / Discount on Issue: Fictitious Asset side nahin balki Reserves & Surplus (or Other Assets) se write-off hote hain.",
            ],
            workedExample:
              "Provision for Tax (Net of Advance Tax) = Short-Term Provisions under Current Liabilities.",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory",
        items: [
          {
            id: "mba1u3-t1-sec129-true-fair",
            topic: "Companies Act 2013 Sec 129 & Schedule III Structure",
            hinglishExplanation:
              "Section 129 kehta hai ki har Indian company ke Financial Statements 'True and Fair View' dikhayein, Accounting Standards follow karein, aur strictly Schedule III ke vertical format mein hon.",
            englishDefinition:
              "Under Section 129 of the Companies Act, 2013, corporate financial statements must give a true and fair view of the state of affairs, comply with notified Accounting Standards, and be presented in the vertical format prescribed in Schedule III (Division I for Non-Ind AS, Division II for Ind AS).",
            keywords: [
              "Section 129",
              "True and Fair View",
              "Schedule III",
              "Notes to Accounts",
              "Comparative Column",
            ],
            propertiesOrRules: [
              {
                label: "Components",
                text: "Balance Sheet, Statement of P&L, Cash Flow Statement (AS 3), Notes to Accounts.",
              },
              {
                label: "Previous Year Rule",
                text: "Schedule III mandates showing comparative figures for the immediately preceding reporting period for every line item.",
              },
            ],
            example:
              "A manufacturing company follows Schedule III Division I vertical format with cross-referenced Note numbers.",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "T-Form Final Accounts (Sole/Partnership)",
            aMeans: "Horizontal left/right Trading, P&L & Balance Sheet with To/By.",
            b: "Schedule III Statements (Company)",
            bMeans: "Mandatory vertical format under Companies Act 2013 with Notes to Accounts.",
            whyDifferent:
              "Schedule III merges Trading & P&L into one Statement of P&L and enforces fixed sub-heads.",
            examTip:
              "Never draw Dr./Cr. corners in a Company Schedule III Balance Sheet or Statement of P&L!",
          },
          {
            a: "Share Capital (Note 1)",
            aMeans: "Face Value raised from owners (+ Share Forfeiture − Calls-in-Arrears).",
            b: "Reserves & Surplus (Note 2)",
            bMeans:
              "Accumulated profits & capital gains (Securities Premium, GR, CRR, P&L Surplus).",
            whyDifferent: "Securities Premium is part of Reserves & Surplus, NOT Share Capital.",
            examTip: "Both sit together under Heading 1: Shareholders' Funds.",
          },
          {
            a: "Finance Costs",
            aMeans: "Interest on Debentures, Loans, Public Deposits & Borrowing charges.",
            b: "Other Expenses",
            bMeans: "Routine Bank Charges, Audit Fees, Rent, Repairs, Carriage Outward.",
            whyDifferent:
              "Routine banking service charges go to Other Expenses, not Finance Costs.",
            examTip: "Examiners test Bank Charges placement specifically!",
          },
          {
            a: "Short-Term Borrowings",
            aMeans: "Loans repayable on demand / within 12 months (Bank OD, Cash Credit).",
            b: "Other Current Liabilities",
            bMeans:
              "Current maturities of LT Debt, Interest Accrued, Unpaid Dividend, Income Recd in Advance.",
            whyDifferent:
              "Principal ST loan = ST Borrowings; Accrued Interest on loan = Other Current Liabilities.",
            examTip: "Unclaimed Dividend always goes to Other Current Liabilities!",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Practicals",
        items: [
          {
            id: "mba1u3-ex1",
            topic: "Schedule III Balance Sheet Sub-Head Classification",
            difficulty: "Exam",
            questionType: "Concept Check",
            question:
              "Under Schedule III of Companies Act 2013, under which major head and sub-head will 'Unclaimed Dividend' and 'Loose Tools' be shown?",
            options: [
              "Unclaimed Div → Other Current Liabilities | Loose Tools → Current Assets (Inventories)",
              "Unclaimed Div → Short-Term Provisions | Loose Tools → Fixed Assets (PPE)",
              "Unclaimed Div → Reserves & Surplus | Loose Tools → Other Non-Current Assets",
              "Unclaimed Div → Short-Term Borrowings | Loose Tools → Current Assets (Inventories)",
            ],
            correctIndex: 0,
            workingSteps: [
              "Unclaimed Dividend is payable on demand to shareholders → Current Liabilities → Other Current Liabilities.",
              "Loose Tools, Stores & Spares are explicitly grouped under Current Assets → Inventories in Schedule III.",
            ],
            hinglishExplanation:
              "Dono classic MBA traps hain: Unclaimed Dividend company ke liye current liability hai (Other CL), aur Loose Tools Fixed Asset nahin balki Inventories (Current Asset) hai!",
          },
          {
            id: "mba1u3-ex2",
            topic: "Changes in Inventory Sign Rule",
            difficulty: "Basic",
            questionType: "Practical Problem",
            question:
              "Opening Stock of Finished Goods ₹1,80,000; Closing Stock of Finished Goods ₹2,45,000; Raw Material Consumed ₹8,00,000. Find Total Expenses if only these items exist.",
            options: ["₹7,35,000", "₹8,65,000", "₹8,00,000", "₹7,80,000"],
            correctIndex: 0,
            workingSteps: [
              "Changes in Inventories = Opening FG − Closing FG = 1,80,000 − 2,45,000 = −₹65,000.",
              "Total Expenses = Material Consumed (8,00,000) + Changes in Inventories (−65,000) = ₹7,35,000.",
            ],
            hinglishExplanation:
              "Schedule III mein hamesha (Opening − Closing) likhte hain: 1,80,000 − 2,45,000 = −65,000. Negative hone par total expense ₹7,35,000 reh jaata hai!",
          },
          {
            id: "mba1u3-ex3",
            topic: "Shareholders' Funds Note Calculation",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "Issued Capital 1,00,000 Equity Shares of ₹10 each (₹8 called up). Calls-in-Arrears on 2,000 shares @ ₹2; Share Forfeiture A/c ₹12,000; Securities Premium ₹1,50,000; Debit balance in Statement of P&L ₹40,000. Find Total Shareholders' Funds.",
            options: ["₹9,18,000", "₹9,08,000", "₹9,22,000", "₹11,18,000"],
            correctIndex: 0,
            workingSteps: [
              "Note 1 (Share Capital): Called-up = 1,00,000 × 8 = 8,00,000 − Calls-in-Arrears (2,000 × 2 = 4,000) + Share Forfeiture (12,000) = ₹8,08,000.",
              "Note 2 (Reserves & Surplus): Securities Premium (1,50,000) − P&L Debit Surplus (−40,000) = ₹1,10,000.",
              "Total Shareholders' Funds = 8,08,000 + 1,10,000 = ₹9,18,000.",
            ],
            hinglishExplanation:
              "Note 1 mein Called-up 8L − Arrears 4k + Forfeiture 12k = 8,08,000; Note 2 mein Sec Prem 1.50L − Loss 40k = 1,10,000. Total Shareholders' Funds = ₹9,18,000.",
          },
          {
            id: "mba1u3-ex4",
            topic: "Schedule III PAT Computation",
            difficulty: "Basic",
            questionType: "Practical Problem",
            question:
              "Revenue from Operations ₹18,00,000; Other Income ₹60,000; COGS ₹10,40,000; Employee Benefits ₹2,60,000; Finance Costs ₹80,000; Depreciation ₹1,10,000; Other Expenses ₹70,000; Tax Rate 30%. Compute Profit After Tax (PAT).",
            options: ["₹2,10,000", "₹3,00,000", "₹1,68,000", "₹2,52,000"],
            correctIndex: 0,
            workingSteps: [
              "Total Income = 18,00,000 + 60,000 = ₹18,60,000.",
              "Total Expenses = 10,40,000 + 2,60,000 + 80,000 + 1,10,000 + 70,000 = ₹15,60,000.",
              "Profit Before Tax (PBT) = 18,60,000 − 15,60,000 = ₹3,00,000.",
              "Tax @ 30% = ₹90,000 ⇒ PAT = 3,00,000 − 90,000 = ₹2,10,000.",
            ],
            hinglishExplanation:
              "Total Income 18.60L minus 5 expenses 15.60L = PBT ₹3,00,000. Is par 30% tax (₹90,000) kaato toh PAT ₹2,10,000!",
          },
        ],
      },
    ],
  },
  {
    id: "mba1u4-financial-analysis-tools",
    badge: "M1.4",
    group: "mba-mod1",
    moduleLabel: "Module I · Introduction to Financial Analysis",
    title: "Financial Analysis: Role, Types & Tools (Comparative, Common-Size & Trend)",
    marksWeightage: "Module I · 10–14 Marks",
    updateNote:
      "Covers MBA Module I Unit 4 verbatim: Role of Financial Analysis, Types (Horizontal/Vertical, Internal/External), Tools (Comparative Balance Sheet & P&L, Common-Size Statements, Trend Percentages) and Limitations.",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "mba-ratio-dupont",
    diagramIds: ["mba-ratio-dupont", "mba-schedule3-bridge"],
    workingNotesBlueprint: {
      title: "MBA Exam Blueprint · Comparative, Common-Size & Trend Statements",
      subtitle:
        "Har statement tool mein numerical computation ke saath 3–4 lines ki Managerial Interpretation zaroor likhna — MBA exams mein 30% marks interpretation ke hote hain!",
      items: [
        {
          wnLabel: "W.N. 1 · Comparative Formula (Horizontal)",
          topic: "Absolute Change & % Change",
          howToMake:
            "Column C = Year 2 − Year 1 (Absolute Change); Column D = (Absolute Change ÷ Year 1 Base) × 100.",
          icaiPreference:
            "Pehle Previous Year (Year 1) column rakho, phir Current Year (Year 2) — ulta order rakhne se % base galat ho jaata hai!",
        },
        {
          wnLabel: "W.N. 2 · Common-Size Formula (Vertical 100%)",
          topic: "Base = 100% Selection",
          howToMake:
            "Common-Size P&L mein har item ÷ Revenue from Operations × 100. Common-Size Balance Sheet mein har item ÷ Balance Sheet Total × 100.",
          icaiPreference: "Donon years ke % columns ka sum 100.00% zaroor check karo.",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Handwritten Formats",
        items: [
          {
            id: "mba1u4-f1-comparative-pnl",
            topic: "Comparative Statement (Horizontal Tool)",
            name: "Handwritten Comparative Statement of Profit & Loss",
            chartId: "mba-ratios-chart",
            formatSpec: {
              kind: "matrix",
              entityHeader: "Orion Systems Ltd.",
              title: "COMPARATIVE STATEMENT OF PROFIT & LOSS",
              periodHeader: "For the Years Ended 31 March 2025 & 2026",
              headers: [
                "Particulars",
                "2024–25 (₹)",
                "2025–26 (₹)",
                "Absolute Change (₹)",
                "% Change",
              ],
              rows: [
                ["I. Revenue from Operations", "10,00,000", "14,00,000", "+4,00,000", "+40.00%"],
                ["II. Other Income", "50,000", "40,000", "(10,000)", "−20.00%"],
                ["III. Total Revenue (I + II)", "10,50,000", "14,40,000", "+3,90,000", "+37.14%"],
                ["IV. Cost of Materials Consumed", "6,00,000", "7,80,000", "+1,80,000", "+30.00%"],
                ["V. Other Operating Expenses", "2,00,000", "2,60,000", "+60,000", "+30.00%"],
                ["VI. Total Expenses", "8,00,000", "10,40,000", "+2,40,000", "+30.00%"],
                [
                  "VII. Profit Before Tax (III − VI)",
                  "2,50,000",
                  "4,00,000",
                  "+1,50,000",
                  "+60.00%",
                ],
                ["VIII. Less: Tax @ 30%", "(75,000)", "(1,20,000)", "+45,000", "+60.00%"],
                ["IX. Profit After Tax (PAT)", "1,75,000", "2,80,000", "+1,05,000", "+60.00%"],
              ],
              numericCols: [1, 2, 3, 4],
            },
            decoders: [
              {
                symbolOrLine: "Column D (+40% Sales vs +30% Cost)",
                fullTitle: "Operating Leverage Visibility",
                side: "Rule",
                meaning:
                  "Sales 40% badhi par Total Expenses sirf 30% badhe — isliye PBT aur PAT 60% jump hue!",
                whyDrOrCr:
                  "Horizontal analysis directly highlights disproportionate cost growth vs sales growth.",
                howDerived: "(1,50,000 ÷ 2,50,000) × 100 = +60.00%.",
              },
            ],
            hinglishOrigin:
              "Raw rupee figures dekh kar size ka andaza hota hai par growth rate nahin — Comparative Statement har line ko Previous Year se compare karke % growth batata hai.",
            whenToUse: "2-year performance comparison (Horizontal Analysis).",
            workedExample:
              "Change = 14,00,000 − 10,00,000 = +4,00,000; % Change = (4L / 10L) × 100 = +40%.",
          },
          {
            id: "mba1u4-f2-common-size-bs",
            topic: "Common-Size & Trend Analysis (Vertical & Multi-Year)",
            name: "Common-Size Balance Sheet (100% Vertical) & Trend Percentage Table",
            chartId: "mba-ratios-chart",
            formatSpec: {
              kind: "matrix",
              entityHeader: "Orion Systems Ltd.",
              title: "COMMON-SIZE BALANCE SHEET (TOTAL ASSETS = 100%)",
              periodHeader: "Structural Vertical Analysis (2025 vs 2026)",
              headers: ["Balance Sheet Head", "2025 (₹)", "2026 (₹)", "2025 (%)", "2026 (%)"],
              rows: [
                ["Shareholders' Funds", "12,00,000", "15,00,000", "60.00%", "62.50%"],
                ["Non-Current Liabilities (LT Debt)", "5,00,000", "4,80,000", "25.00%", "20.00%"],
                ["Current Liabilities", "3,00,000", "4,20,000", "15.00%", "17.50%"],
                ["TOTAL EQUITY & LIABILITIES", "20,00,000", "24,00,000", "100.00%", "100.00%"],
                ["Non-Current Assets (Fixed PPE)", "13,00,000", "14,40,000", "65.00%", "60.00%"],
                [
                  "Current Assets (Stock + Debtors + Cash)",
                  "7,00,000",
                  "9,60,000",
                  "35.00%",
                  "40.00%",
                ],
                ["TOTAL ASSETS", "20,00,000", "24,00,000", "100.00%", "100.00%"],
              ],
              numericCols: [1, 2, 3, 4],
              hasTotalRow: true,
            },
            decoders: [
              {
                symbolOrLine: "Common Base = 100%",
                fullTitle: "Vertical Size-Neutral Comparison",
                side: "Rule",
                meaning:
                  "Alag size ki do companies (e.g., Infosys vs Startup) ko compare karne ke liye har item ko Total = 100% mein convert karte hain.",
                whyDrOrCr:
                  "Shareholders' Funds share 60% → 62.5% badha matlab Equity strength improve hui!",
                howDerived: "(Item ÷ Total Assets or Revenue) × 100.",
              },
            ],
            hinglishOrigin:
              "Rupee amounts mein ek chhoti company aur ek giant company ko compare karna unfair hai — Common-Size dono ko 100% par laakar fair X-ray dikhata hai!",
            whenToUse: "Inter-firm comparison or structural balance sheet mix check.",
            workedExample: "LT Debt fell from 25% to 20% of Total Capital → Solvency improved.",
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules",
        items: [
          {
            id: "mba1u4-r1-trend-base-rule",
            title: "Trend Percentage Rule (Multi-Year Series)",
            mode: "working-shortcut",
            timeSaved: "30 sec",
            problemType: "Calculating 3–5 year Trend Percentages",
            ruleChain: ["Earliest Year = 100", "Trend % = (Current ÷ Base) × 100"],
            stepByStep: [
              "Sabse purana year (e.g. 2022) ko Base Year = 100.00% maano.",
              "Baaki har saal ke liye: Trend % = (Year Figure ÷ Base Year Figure) × 100.",
              "Agar Sales Trend = 145% aur Debtors Trend = 210% ho, toh samajh jao credit collection slow ho rahi hai!",
            ],
            workedExample:
              "Base Yr 2023 Sales ₹5L (100%); 2025 Sales ₹6.5L → Trend = (6.5/5)×100 = 130% (+30% net growth).",
          },
          {
            id: "mba1u4-r2-confuse-mat-hona",
            title: "Confuse Mat Hona: Horizontal vs Vertical Analysis + Limitations",
            mode: "golden-rule",
            timeSaved: "Exam Clarity",
            problemType: "Avoiding mix-up of Comparative vs Common-Size bases & limitations",
            ruleChain: [
              "Horizontal = Time (Yr1→Yr2)",
              "Vertical = 100% Structure (Same Yr)",
              "Historical Cost Bias",
            ],
            stepByStep: [
              "Comparative Statements & Trend Percentages = HORIZONTAL (Dynamic) analysis because they track change across multiple time periods.",
              "Common-Size Statements & single-year Ratios = VERTICAL (Static) analysis because every line is measured against a single-year base (100%).",
              "Limitations zaroor likhna: (1) Historical Cost ignores Inflation, (2) Ignores Qualitative factors (brand/staff skill), (3) Window Dressing risk, (4) Different accounting policies.",
            ],
            workedExample:
              "Window dressing = buying inventory or delaying creditor payment on 31 March to fake Current Ratio.",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory",
        items: [
          {
            id: "mba1u4-t1-role-types-limitations",
            topic: "Role, Types & Limitations of Financial Statement Analysis",
            hinglishExplanation:
              "Raw Balance Sheet aur P&L mein figures dead numbers lagti hain — Financial Analysis un numbers ko meaningful stories (Growth, Liquidity, Profitability, Solvency) mein badalta hai.",
            englishDefinition:
              "Financial Statement Analysis is the systematic evaluation of relationships among components of financial statements to assess past performance, current financial health, and future earnings/cash-flow prospects.",
            keywords: [
              "Horizontal vs Vertical",
              "Internal vs External",
              "Window Dressing",
              "Historical Cost Limitation",
            ],
            propertiesOrRules: [
              {
                label: "By Material Used",
                text: "External Analysis (by investors/banks using published data) vs Internal Analysis (by management using full MIS ledgers).",
              },
              {
                label: "By Modus Operandi",
                text: "Horizontal/Dynamic (Comparative & Trend across years) vs Vertical/Static (Common-Size within one year).",
              },
              {
                label: "Major Limitations",
                text: "Price-level changes ignored; non-monetary human assets excluded; interim estimates/dep policies distort inter-firm comparison; Window dressing.",
              },
            ],
            example:
              "Comparing Sales Trend (135%) with Inventory Trend (190%) alerts management to slow-moving stock pileup.",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "Horizontal (Dynamic) Analysis",
            aMeans: "Compares figures across 2 or more accounting periods (Comparative & Trend).",
            b: "Vertical (Static) Analysis",
            bMeans:
              "Expresses every item as % of a common base (Sales/Total Assets) in a single year.",
            whyDifferent:
              "Horizontal answers 'How much did we grow?'; Vertical answers 'What is our cost/asset mix?'",
            examTip: "Comparative Statement = Horizontal; Common-Size Statement = Vertical.",
          },
          {
            a: "Common-Size P&L Base",
            aMeans: "Net Revenue from Operations (Net Sales) = 100%.",
            b: "Common-Size B/S Base",
            bMeans: "Total Equity & Liabilities / Total Assets = 100%.",
            whyDifferent:
              "P&L measures cost efficiency per ₹100 of Sales; B/S measures asset/capital composition.",
            examTip:
              "Never take Total Income (Sales + Other Income) as 100% unless stated — always use Revenue from Operations!",
          },
          {
            a: "Comparative % Change",
            aMeans: "[(Current Year − Previous Year) ÷ Previous Year] × 100.",
            b: "Trend Percentage",
            bMeans: "(Each Year ÷ Earliest Base Year) × 100.",
            whyDifferent:
              "Comparative shows +40% / −10% incremental jump; Trend shows index like 100, 118, 140.",
            examTip: "Base year in Trend Analysis is always 100.",
          },
          {
            a: "External Financial Analysis",
            aMeans: "Done by Investors, Banks, Credit Agencies using published Annual Reports.",
            b: "Internal Financial Analysis",
            bMeans: "Done by Company Management with access to detailed Cost & Segment Ledgers.",
            whyDifferent:
              "Internal analysis is far deeper because it has internal budgets and variance logs.",
            examTip: "Banks evaluating creditworthiness perform External Analysis.",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Practicals",
        items: [
          {
            id: "mba1u4-ex1",
            topic: "Comparative Statement % Change",
            difficulty: "Basic",
            questionType: "Practical Problem",
            question:
              "Revenue from Operations increased from ₹12,00,000 (2025) to ₹15,00,000 (2026), while COGS increased from ₹7,20,000 to ₹8,64,000. Find % change in Revenue and COGS.",
            options: [
              "Revenue +25% | COGS +20%",
              "Revenue +20% | COGS +25%",
              "Revenue +25% | COGS +16.67%",
              "Revenue +30% | COGS +20%",
            ],
            correctIndex: 0,
            workingSteps: [
              "Revenue Change = 15,00,000 − 12,00,000 = +₹3,00,000 ⇒ % = (3L / 12L) × 100 = +25%.",
              "COGS Change = 8,64,000 − 7,20,000 = +₹1,44,000 ⇒ % = (1.44L / 7.20L) × 100 = +20%.",
            ],
            hinglishExplanation:
              "Hamesha Previous Year (2025) ko denominator rakho: Sales +3L/12L = +25% aur COGS +1.44L/7.20L = +20%.",
          },
          {
            id: "mba1u4-ex2",
            topic: "Common-Size P&L Computation",
            difficulty: "Basic",
            questionType: "Practical Problem",
            question:
              "In a Common-Size Statement of P&L, Revenue from Operations is ₹20,00,000, Cost of Materials ₹11,00,000, Employee Benefits ₹3,00,000, Other Expenses ₹2,00,000, and Tax ₹1,20,000. Find Common-Size % for PAT.",
            options: ["14%", "20%", "70%", "15%"],
            correctIndex: 0,
            workingSteps: [
              "Total Expenses = 11,00,000 + 3,00,000 + 2,00,000 = ₹16,00,000.",
              "PBT = 20,00,000 − 16,00,000 = ₹4,00,000; PAT = 4,00,000 − 1,20,000 = ₹2,80,000.",
              "Common-Size PAT % = (2,80,000 ÷ 20,00,000) × 100 = 14.00%.",
            ],
            hinglishExplanation:
              "Base Revenue ₹20,00,000 = 100%. PAT = ₹2,80,000, toh Common-Size % = 2.80L / 20L × 100 = 14%!",
          },
          {
            id: "mba1u4-ex3",
            topic: "Trend Percentage Interpretation",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "With 2023 as Base Year (100), Sales were ₹8L (2023), ₹9.6L (2024), ₹11.2L (2025), and ₹13.6L (2026). Compute Trend % for 2025 and 2026.",
            options: [
              "2025: 140% | 2026: 170%",
              "2025: 116.7% | 2026: 121.4%",
              "2025: 140% | 2026: 150%",
              "2025: 130% | 2026: 160%",
            ],
            correctIndex: 0,
            workingSteps: [
              "Base Year 2023 = ₹8,00,000 (100%).",
              "2025 Trend % = (11,20,000 ÷ 8,00,000) × 100 = 140%.",
              "2026 Trend % = (13,60,000 ÷ 8,00,000) × 100 = 170%.",
            ],
            hinglishExplanation:
              "Trend % mein pichhle saal se nahin, BASE YEAR (₹8L) se divide karte hain: 11.2/8 = 140% aur 13.6/8 = 170%.",
          },
          {
            id: "mba1u4-ex4",
            topic: "Limitation Trap (Historical Cost & Window Dressing)",
            difficulty: "Tricky",
            questionType: "Concept Check",
            question:
              "A company delays paying supplier invoices due on 28 March until 2 April so cash balance on 31 March looks stronger. Which limitation does this reflect?",
            options: [
              "Window Dressing (Manipulation of year-end snapshot)",
              "Price-Level Change Distortion",
              "Non-Monetary Asset Exclusion",
              "Variance in Accounting Period",
            ],
            correctIndex: 0,
            workingSteps: [
              "Holding back payments near Balance Sheet date artificially inflates Cash on 31 March.",
              "This cosmetic manipulation of financial position is known as Window Dressing.",
            ],
            hinglishExplanation:
              "31 March ke snapshot ko artificially sundar dikhane ki trick ko Window Dressing kehte hain — yeh Financial Analysis ki major limitation hai.",
          },
        ],
      },
    ],
  },
  {
    id: "mba1u5-ratio-analysis",
    badge: "M1.5",
    group: "mba-mod1",
    moduleLabel: "Module I · Ratio Analysis",
    title: "Ratio Analysis: Liquidity, Solvency, Turnover, Profitability & DuPont",
    marksWeightage: "Module I · 12–16 Marks",
    updateNote:
      "Covers MBA Module I Unit 5 verbatim: Types of Ratios — Profitability Ratios, Turnover/Activity Ratios, Financial/Liquidity/Solvency Ratios — Computation, Missing B/S Reconstruction & Managerial Analysis.",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "mba-ratio-dupont",
    diagramIds: ["mba-ratio-dupont"],
    workingNotesBlueprint: {
      title: "MBA Exam Blueprint · Ratio Computation & Interpretation",
      subtitle:
        "Sirf number nikaalkar mat chhorna! Har ratio ke neeche unit (Times / % / Days / Ratio) aur 'Better / Risky vs Benchmark' comment zaroor likhna.",
      items: [
        {
          wnLabel: "W.N. 1 · Denominator Average Rule",
          topic: "Flow vs Stock Consistency",
          howToMake:
            "Sales/COGS poore saal (Flow) ka hota hai, par Debtors/Stock ek date (Stock) ka. Isliye Turnover Ratios mein Average = (Op + Cl)/2 use karo.",
          icaiPreference:
            "Agar sirf Closing balance diya ho toh Closing ko denominator maankar ek neat assumption note likh do.",
        },
        {
          wnLabel: "W.N. 2 · Capital Employed 2-Way Proof",
          topic: "ROCE Base Reconciliation",
          howToMake:
            "Liability Side: Share Capital + Reserves + Long-Term Debt − Fictitious Assets − Non-Trade Investments. Asset Side: Fixed Assets + Working Capital.",
          icaiPreference:
            "Dono approaches se same Capital Employed aana check karne ka best tareeka hai!",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Handwritten Formats",
        items: [
          {
            id: "mba1u5-f1-all-ratios-master",
            topic: "All 4 Ratio Families",
            name: "Complete Handwritten MBA Ratio Analysis Master Matrix (Formulas + Analysis)",
            chartId: "mba-ratios-chart",
            formatSpec: {
              kind: "matrix",
              entityHeader: "MBA Managerial Accounting Formula Notebook",
              title: "4 RATIO FAMILIES: FORMULA, UNIT & INTERPRETATION GUIDE",
              periodHeader: "Liquidity · Solvency · Turnover · Profitability",
              headers: ["Category & Ratio", "Exact Formula", "Unit / Ideal", "Managerial Meaning"],
              rows: [
                [
                  "Liquidity · Current Ratio",
                  "Current Assets ÷ Current Liabilities",
                  "2 : 1",
                  "Short-term debt payment cushion",
                ],
                [
                  "Liquidity · Quick Ratio",
                  "(CA − Inventory − Prepaid Exp) ÷ CL",
                  "1 : 1",
                  "Immediate cash stress test",
                ],
                [
                  "Solvency · Debt-Equity",
                  "Long-Term Debt ÷ Shareholders' Funds",
                  "≤ 2 : 1",
                  "Financial risk vs Leverage",
                ],
                [
                  "Solvency · Interest Coverage",
                  "EBIT ÷ Interest on Long-Term Debt",
                  "Times (>3–4x)",
                  "Safety margin for lenders",
                ],
                [
                  "Turnover · Inventory (ITR)",
                  "COGS ÷ Average Inventory",
                  "Times",
                  "365 ÷ ITR = Stock Holding Days",
                ],
                [
                  "Turnover · Debtors (DTR)",
                  "Credit Sales ÷ Avg (Debtors + B/R)",
                  "Times",
                  "365 ÷ DTR = Avg Collection Period",
                ],
                [
                  "Turnover · Creditors (CTR)",
                  "Credit Purchases ÷ Avg (Creditors + B/P)",
                  "Times",
                  "365 ÷ CTR = Avg Payment Period",
                ],
                [
                  "Profitability · GP & NP",
                  "(GP or PAT ÷ Net Sales) × 100",
                  "%",
                  "Production margin & Overall net yield",
                ],
                [
                  "Profitability · Operating Ratio",
                  "[(COGS + Operating Exp) ÷ Net Sales] × 100",
                  "% (Lower = Good)",
                  "Operating Profit % = 100 − Operating Ratio",
                ],
                [
                  "Profitability · ROCE & ROE",
                  "ROCE = EBIT/Cap Emp; ROE = PAT/Equity",
                  "%",
                  "Overall efficiency vs Owners' return",
                ],
              ],
            },
            decoders: [
              {
                symbolOrLine: "Operating Ratio + Operating Profit Ratio = 100%",
                fullTitle: "Complementary Rule",
                side: "Rule",
                meaning:
                  "Operating Ratio cost % dikhata hai (kam hona achha!), aur Operating Profit Ratio margin % (zyada hona achha!).",
                whyDrOrCr:
                  "Non-operating items (Interest Paid, Dividend Received, Loss on Sale) Operating Ratio se EXCLUDED rehte hain!",
                howDerived: "Operating Ratio = (COGS + Admin + Selling) ÷ Net Sales × 100.",
              },
              {
                symbolOrLine: "Provision for Doubtful Debts in DTR",
                fullTitle: "Do NOT Deduct Provision in DTR!",
                side: "Rule",
                meaning:
                  "Debtors Turnover Ratio nikaalte waqt Gross Debtors lena (Provision minus mat karna), warna collection speed artificially fast dikhegi!",
                whyDrOrCr:
                  "Quick Ratio mein Net Debtors (after provision) lete hain, DTR mein Gross Debtors.",
                howDerived: "ICAI & MBA standard practice.",
              },
            ],
            hinglishOrigin:
              "Ratio sirf ek division nahin — do accounting numbers ka cause-and-effect rishta hai jo manager ko batata hai kahan cash phansa hai aur kahan margin gir raha hai.",
            whenToUse: "Full Ratio Analysis questions and B/S reconstruction.",
            workedExample:
              "Current Ratio = 2.5:1, Quick Ratio = 0.8:1 → Alert! Huge money stuck in slow-moving Inventory!",
          },
          {
            id: "mba1u5-f2-dupont-bs-reconstruct",
            topic: "DuPont ROE & Ratio-Based Balance Sheet Reconstruction",
            name: "Solved Ratio Reconstruction Sheet (From Ratios to Missing B/S Figures)",
            chartId: "mba-ratios-chart",
            formatSpec: {
              kind: "statement",
              entityHeader: "Illustration · Reverse-Engineering via Ratios",
              title: "WORKING STEPS: RECONSTRUCTING BALANCE SHEET FROM RATIOS",
              periodHeader:
                "Given: Current Ratio 2.5 | Quick Ratio 1.5 | WC ₹3,00,000 | ITR 6x | GP 20%",
              headers: ["Working Note Step", "Formula Applied", "Derived Figure (₹)"],
              rows: [
                {
                  particulars: "Step 1: Current Assets & Current Liabilities",
                  innerCol: "CA − CL = WC",
                  outerCol: "",
                },
                {
                  particulars: "   Since CA = 2.5 CL → 2.5 CL − 1 CL = ₹3,00,000",
                  innerCol: "1.5 CL = 3L",
                  outerCol: "CL = 2,00,000",
                  indent: 1,
                },
                {
                  particulars: "   Current Assets = 2.5 × ₹2,00,000",
                  innerCol: "",
                  outerCol: "CA = 5,00,000",
                  indent: 1,
                  isSubTotal: true,
                },
                {
                  particulars: "Step 2: Quick Assets & Inventory",
                  innerCol: "QR = QA / CL",
                  outerCol: "",
                },
                {
                  particulars: "   Quick Assets = 1.5 × ₹2,00,000 = ₹3,00,000",
                  innerCol: "",
                  outerCol: "QA = 3,00,000",
                  indent: 1,
                },
                {
                  particulars: "   Inventory = Current Assets − Quick Assets",
                  innerCol: "5L − 3L",
                  outerCol: "2,00,000",
                  indent: 1,
                  isSubTotal: true,
                },
                {
                  particulars: "Step 3: COGS & Sales via Inventory Turnover (6x)",
                  innerCol: "ITR = COGS / Stock",
                  outerCol: "",
                },
                {
                  particulars: "   COGS = 6 × ₹2,00,000 = ₹12,00,000",
                  innerCol: "",
                  outerCol: "12,00,000",
                  indent: 1,
                },
                {
                  particulars: "   Since GP = 20% of Sales → COGS = 80% of Sales",
                  innerCol: "12L ÷ 0.80",
                  outerCol: "Sales = 15,00,000",
                  indent: 1,
                  isTotal: true,
                },
              ],
            },
            decoders: [
              {
                symbolOrLine: "CA − QA = Inventory (+ Prepaid)",
                fullTitle: "Golden Liquidity Bridge",
                side: "Rule",
                meaning:
                  "Current Ratio (2.5) minus Quick Ratio (1.5) = 1.0 part Inventory! Direct 1.0 × CL = ₹2,00,000 Inventory!",
                whyDrOrCr: "Instant MBA exam shortcut without lengthy algebra.",
                howDerived: "(CR − QR) × CL = Inventory (when Prepaid Exp = 0).",
              },
            ],
            hinglishOrigin:
              "MBA exams mein akela Ratio nikaalna kaafi nahin — aksar 5–6 ratios dekar poora Balance Sheet aur Sales/Stock khud nikaalne ko bolte hain!",
            whenToUse: "Missing-figure Balance Sheet reconstruction problems.",
            workedExample:
              "Inventory = (2.5 − 1.5) × 2,00,000 = ₹2,00,000 → COGS = 6 × 2L = 12L → Sales = 15L.",
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules",
        items: [
          {
            id: "mba1u5-r1-dupont-shortcut",
            title: "DuPont Analysis 3-Engine Shortcut (ROE = Margin × Turnover × Leverage)",
            mode: "calc-trick",
            timeSaved: "45 sec",
            problemType: "Decomposing why ROE rose or fell",
            ruleChain: [
              "Net Margin (PAT/Sales)",
              "Asset Turn (Sales/Assets)",
              "Equity Mult (Assets/Equity)",
            ],
            stepByStep: [
              "Engine 1 (Profitability): PAT ÷ Net Sales — pricing power & cost control.",
              "Engine 2 (Activity): Net Sales ÷ Total Assets — how hard assets generate sales.",
              "Engine 3 (Financial Leverage): Total Assets ÷ Equity — debt magnification (Trading on Equity).",
            ],
            workedExample: "Margin 10% × Asset Turn 2.0x × Equity Multiplier 1.5x = 30% ROE!",
          },
          {
            id: "mba1u5-r2-confuse-mat-hona",
            title: "Confuse Mat Hona: Proprietary Ratio, Capital Employed & GP % on Cost vs Sales!",
            mode: "working-shortcut",
            timeSaved: "Exam Trap",
            problemType: "Preventing denominator blunders in Ratios",
            ruleChain: [
              "ROCE uses EBIT (Pre-Int, Pre-Tax)",
              "GP% default = On Sales",
              "Quick = CA − Stock − Prepaid",
            ],
            stepByStep: [
              "ROCE mein numerator hamesha EBIT (Profit Before Interest & Tax) hota hai, PAT NAHIN! Kyunki Capital Employed mein Debt bhi shaamil hai jisko Interest milta hai!",
              "GP 25% on Cost ≠ 25% on Sales! 25% on Cost = 1/4 on Cost = 1/5 (20%) on Sales!",
              "Market Price / EPS = P/E Ratio — shows how many rupees investors pay for ₹1 of earnings.",
            ],
            workedExample:
              "GP = 25% on Cost, Sales = ₹5,00,000 ⇒ GP = 5,00,000 × (25/125) = ₹1,00,000 (NOT 1,25,000)!",
            pitfallWarning:
              "Also watch Cash Credit / Bank OD: in Liquid/Quick Ratio, some textbooks exclude Bank OD from Quick Liabilities only if explicitly stated — default includes ALL Current Liabilities in denominator!",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory",
        items: [
          {
            id: "mba1u5-t1-ratio-meaning-caution",
            topic: "Significance & Caution in Ratio Analysis",
            hinglishExplanation:
              "Ratio ek thermometer ki tarah sirf symptom batata hai (jaise Current Ratio 0.8:1 = cash crunch), par doctor ki tarah diagnose manager ko khud karna padta hai!",
            englishDefinition:
              "Ratio Analysis establishes meaningful quantitative relationships between financial variables to diagnose liquidity, solvency, asset turnover efficiency, and profitability across periods or industry peers.",
            keywords: [
              "Liquidity",
              "Solvency",
              "Activity / Efficiency",
              "Profitability",
              "DuPont",
              "Benchmarking",
            ],
            propertiesOrRules: [
              {
                label: "Managerial Uses",
                text: "Early warning of bankruptcy (Z-score/Interest Coverage), credit rating by banks, working capital control, investor valuation (EPS, P/E, ROE).",
              },
              {
                label: "Key Cautions",
                text: "Single ratio is meaningless without trend or industry norm; high Current Ratio isn't always good if caused by obsolete inventory or overdue bad debtors!",
              },
            ],
            example:
              "A 4:1 Current Ratio dominated by dead stock is financially weaker than a 1.6:1 ratio backed by fast-turning cash and collectibles.",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "Current Ratio",
            aMeans: "Current Assets ÷ Current Liabilities (all CA included).",
            b: "Quick / Acid-Test Ratio",
            bMeans: "(Current Assets − Inventory − Prepaid Expenses) ÷ Current Liabilities.",
            whyDifferent:
              "Inventory takes time to sell and convert to cash; Quick Ratio measures immediate liquidity.",
            examTip: "Ideal Current Ratio = 2:1; Ideal Quick Ratio = 1:1.",
          },
          {
            a: "Return on Capital Employed (ROCE)",
            aMeans: "(EBIT ÷ Total Capital Employed [Equity + Long-Term Debt]) × 100.",
            b: "Return on Equity (ROE)",
            bMeans: "[(PAT − Preference Dividend) ÷ Equity Shareholders' Funds] × 100.",
            whyDifferent:
              "ROCE measures return to ALL long-term capital providers (pre-interest/tax); ROE measures return strictly to Equity owners.",
            examTip: "When ROCE > Interest Rate on Debt, financial leverage boosts ROE!",
          },
          {
            a: "Operating Ratio",
            aMeans: "[(COGS + Operating Expenses) ÷ Net Sales] × 100.",
            b: "Operating Profit Ratio",
            bMeans: "(Operating Profit [EBIT operating] ÷ Net Sales) × 100.",
            whyDifferent: "Operating Ratio + Operating Profit Ratio ALWAYS = 100%.",
            examTip: "Lower Operating Ratio = Higher Operational Efficiency!",
          },
          {
            a: "Debt-Equity Ratio",
            aMeans: "Long-Term Debt ÷ Shareholders' Funds (Long-term solvency).",
            b: "Proprietary Ratio",
            bMeans: "Shareholders' Funds ÷ Total Assets (Owner's stake in total assets).",
            whyDifferent:
              "Debt-Equity compares debt to equity; Proprietary shows how much of total assets is self-funded.",
            examTip: "Proprietary Ratio + Total Debt Ratio (Total Liab/Total Assets) = 100%.",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Practicals",
        items: [
          {
            id: "mba1u5-ex1",
            topic: "Quick Ratio & Working Capital",
            difficulty: "Basic",
            questionType: "Practical Problem",
            question:
              "Working Capital ₹4,80,000; Current Ratio 2.6 : 1; Inventory ₹3,20,000; Prepaid Expenses ₹10,000. Compute Quick Ratio.",
            options: ["1.50 : 1", "1.60 : 1", "1.80 : 1", "2.10 : 1"],
            correctIndex: 0,
            workingSteps: [
              "CA − CL = 4,80,000 and CA = 2.6 CL ⇒ 1.6 CL = 4,80,000 ⇒ CL = ₹3,00,000.",
              "CA = 2.6 × 3,00,000 = ₹7,80,000.",
              "Quick Assets = 7,80,000 − 3,20,000 (Stock) − 10,000 (Prepaid) = ₹4,50,000.",
              "Quick Ratio = 4,50,000 ÷ 3,00,000 = 1.50 : 1.",
            ],
            hinglishExplanation:
              "WC = (2.6 − 1) CL = 1.6 CL = 4.80L ⇒ CL = 3L aur CA = 7.80L. Stock aur Prepaid ghata kar Quick Assets = 4.50L ÷ 3L = 1.50 : 1.",
          },
          {
            id: "mba1u5-ex2",
            topic: "Inventory Turnover & Holding Period",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "Net Sales ₹9,00,000; Gross Profit = 25% on Cost; Opening Inventory ₹90,000; Closing Inventory ₹1,50,000. Find Inventory Turnover Ratio & Average Holding Period (360-day year).",
            options: [
              "ITR = 6 times | Holding Period = 60 days",
              "ITR = 5.625 times | Holding Period = 64 days",
              "ITR = 7.5 times | Holding Period = 48 days",
              "ITR = 4.8 times | Holding Period = 75 days",
            ],
            correctIndex: 0,
            workingSteps: [
              "GP = 25% on Cost (1/4) ⇒ GP = 20% on Sales (1/5) = ₹1,80,000.",
              "COGS = Sales − GP = 9,00,000 − 1,80,000 = ₹7,20,000.",
              "Average Inventory = (90,000 + 1,50,000) ÷ 2 = ₹1,20,000.",
              "ITR = 7,20,000 ÷ 1,20,000 = 6 times; Holding Period = 360 ÷ 6 = 60 days.",
            ],
            hinglishExplanation:
              "25% on Cost matlab Sales ka 20% = 1,80,000 GP ⇒ COGS = 7,20,000. Avg Stock = 1,20,000 ⇒ ITR = 6 times aur 360/6 = 60 days!",
          },
          {
            id: "mba1u5-ex3",
            topic: "ROCE & Interest Coverage Ratio",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "Equity Share Capital ₹10L; Reserves ₹5L; 10% Debentures ₹10L; Net Profit After Tax ₹3,60,000; Tax Rate 40%. Calculate ROCE and Interest Coverage Ratio.",
            options: [
              "ROCE = 28% | ICR = 7 times",
              "ROCE = 18.4% | ICR = 6 times",
              "ROCE = 24% | ICR = 6 times",
              "ROCE = 28% | ICR = 4.6 times",
            ],
            correctIndex: 0,
            workingSteps: [
              "PBT = PAT ÷ (1 − Tax Rate) = 3,60,000 ÷ 0.60 = ₹6,00,000.",
              "Debenture Interest = 10% of 10,00,000 = ₹1,00,000.",
              "EBIT = PBT + Interest = 6,00,000 + 1,00,000 = ₹7,00,000.",
              "Capital Employed = 10L + 5L + 10L = ₹25,00,000 ⇒ ROCE = (7L / 25L) × 100 = 28%.",
              "Interest Coverage Ratio = EBIT ÷ Interest = 7,00,000 ÷ 1,00,000 = 7 times.",
            ],
            hinglishExplanation:
              "PAT (3.60L) ko (1 − 0.40) se divide karke PBT (6L) banao, phir Interest 1L add karke EBIT ₹7L nikaalo. Capital Employed 25L par ROCE = 28% aur ICR = 7x!",
          },
          {
            id: "mba1u5-ex4",
            topic: "DuPont ROE Calculation",
            difficulty: "Tricky",
            questionType: "Practical Problem",
            question:
              "Company X reports Net Profit Margin = 8%, Asset Turnover Ratio = 1.5 times, and Debt-to-Total-Assets Ratio = 40% (no Preference Capital). Compute ROE using DuPont formula.",
            options: ["20%", "12%", "16.8%", "18%"],
            correctIndex: 0,
            workingSteps: [
              "If Debt / Assets = 40%, then Equity / Assets = 1 − 0.40 = 60% (0.60).",
              "Equity Multiplier = Assets ÷ Equity = 1 ÷ 0.60 = 1.6667 (or 5/3).",
              "DuPont ROE = Net Margin (8%) × Asset Turnover (1.5) × Equity Multiplier (5/3) = 12% × (5/3) = 20%.",
            ],
            hinglishExplanation:
              "40% Debt ka matlab 60% Equity → Equity Multiplier = 1 / 0.60 = 5/3. DuPont formula: 8% × 1.5 × (5/3) = 20% ROE!",
          },
        ],
      },
    ],
  },
];
