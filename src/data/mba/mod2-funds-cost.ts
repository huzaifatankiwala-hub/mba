import type { StudyChapter } from "@/data/accounting-types";

export const mbaMod2Chapters: StudyChapter[] = [
  {
    id: "mba2u1-fund-flow-statement",
    badge: "M2.1",
    group: "mba-mod2",
    moduleLabel: "Module II · Fund Flow Statement",
    title: "Fund Flow Statement: Working Capital Schedule, FFO & Sources/Uses",
    marksWeightage: "Module II · 12–16 Marks",
    updateNote:
      "Covers MBA Module II Unit 1 verbatim: Concept of Fund (Net Working Capital) & Flow Rule, Statement of Changes in Working Capital, Adjusted P&L / Funds from Operations (FFO), and Fund Flow Statement + Interpretation.",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "mba-fund-vs-cashflow",
    diagramIds: ["mba-fund-vs-cashflow"],
    workingNotesBlueprint: {
      title: "MBA Exam Blueprint · 3-Step Fund Flow Presentation",
      subtitle:
        "Fund Flow ke har full numerical mein pehle (1) Schedule of Changes in Working Capital, phir (2) Hidden Asset/Tax/Dividend Ledgers, (3) Adjusted P&L A/c (FFO), aur tab (4) Final Fund Flow Statement dikhana chahiye!",
      items: [
        {
          wnLabel: "W.N. 1 · Non-Current Asset & Provision Ledgers",
          topic: "Balancing Hidden Purchases / Sales / Tax Paid",
          howToMake:
            "Machinery A/c mein Opening + Purchases (Dr) vs Dep + Sale + Loss + Closing (Cr) lagao. Agar Provision for Tax Current Liability maana hai toh WC Schedule mein lo; agar Non-Current appropriation maana hai toh Tax A/c alag banao (consistency note zaroori!).",
          icaiPreference:
            "Provision for Tax aur Proposed Dividend par clear Assumption Note likhne par full marks guaranteed rehte hain.",
        },
        {
          wnLabel: "W.N. 2 · Cross-Check Rule",
          topic: "WC Schedule ↔ Fund Flow Tally",
          howToMake:
            "Schedule of Changes in WC se aane wala 'Net Increase in WC' Fund Flow Statement ki Application side ka closing line banega (aur 'Net Decrease in WC' Source side par!). Total Sources MUST equal Total Applications!",
          icaiPreference:
            "Dono taraf match hone par managerial comment likho (kya Short-term WC ya Long-term Loans se Fixed Assets kharide gaye?).",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Handwritten Formats",
        items: [
          {
            id: "mba2u1-f1-wc-schedule",
            topic: "Schedule of Changes in Working Capital",
            name: "Handwritten Statement / Schedule of Changes in Working Capital",
            chartId: "mba-ffs-cfs-chart",
            formatSpec: {
              kind: "matrix",
              entityHeader: "Kaveri Manufacturing Ltd.",
              title: "STATEMENT OF CHANGES IN WORKING CAPITAL",
              periodHeader: "For the Year Ended 31 March 2026",
              headers: [
                "Particulars",
                "2025 (₹)",
                "2026 (₹)",
                "Increase in WC (+)",
                "Decrease in WC (−)",
              ],
              rows: [
                ["A. CURRENT ASSETS:", "", "", "", ""],
                ["   Inventories (Stock)", "1,80,000", "2,40,000", "60,000", "—"],
                ["   Trade Receivables (Debtors)", "2,20,000", "1,90,000", "—", "30,000"],
                ["   Cash & Bank Balance", "50,000", "90,000", "40,000", "—"],
                ["TOTAL CURRENT ASSETS (A)", "4,50,000", "5,20,000", "", ""],
                ["B. CURRENT LIABILITIES:", "", "", "", ""],
                ["   Trade Payables (Creditors)", "1,50,000", "1,70,000", "—", "20,000"],
                ["   Outstanding Expenses", "40,000", "25,000", "15,000", "—"],
                ["TOTAL CURRENT LIABILITIES (B)", "1,90,000", "1,95,000", "", ""],
                ["Working Capital (A − B)", "2,60,000", "3,25,000", "1,15,000", "50,000"],
                ["Net Increase in Working Capital", "65,000", "—", "—", "65,000"],
                ["TALLY TOTAL", "3,25,000", "3,25,000", "1,15,000", "1,15,000"],
              ],
              numericCols: [1, 2, 3, 4],
              hasTotalRow: true,
            },
            decoders: [
              {
                symbolOrLine: "CA ↑ → Increase | CL ↑ → Decrease",
                fullTitle: "Golden WC Direction Rule",
                side: "Rule",
                meaning:
                  "Current Assets aur WC ka DIRECT rishta hai; Current Liabilities aur WC ka INVERSE (ulta) rishta hai!",
                whyDrOrCr: "Creditors ₹1.50L se ₹1.70L badhe → WC ₹20,000 GHATA (Decrease column)!",
                howDerived: "Net WC = Current Assets − Current Liabilities.",
              },
            ],
            hinglishOrigin:
              "Fund Flow mein 'Fund' ka matlab sirf Cash nahin balki Net Working Capital (CA − CL) hota hai — isliye pehla step yeh check karna hai ki saal bhar mein WC kitna badha ya ghata!",
            whenToUse: "Step 1 of every Fund Flow Statement problem.",
            workedExample:
              "Op WC 2,60,000 → Cl WC 3,25,000 = Net Increase in WC ₹65,000 (= Application in Fund Flow!).",
          },
          {
            id: "mba2u1-f2-adjusted-pl-ffs",
            topic: "Adjusted P&L (FFO) & Fund Flow Statement",
            name: "Adjusted Profit & Loss A/c (FFO) and Final Fund Flow Statement",
            chartId: "mba-ffs-cfs-chart",
            formatSpec: {
              kind: "t-statement",
              entityHeader: "Kaveri Manufacturing Ltd.",
              title: "FUND FLOW STATEMENT (SOURCES vs APPLICATIONS OF FUNDS)",
              periodHeader: "For the Year Ended 31 March 2026 (WC Increased by ₹65,000)",
              isBalanceSheet: true,
              leftHeading: "Sources of Funds (Inflow of WC)",
              rightHeading: "Applications of Funds (Outflow of WC)",
              leftRows: [
                { particulars: "Funds From Operations (FFO · W.N. 2)", outer: "2,95,000" },
                { particulars: "Issue of Equity Shares (incl. Sec. Prem)", outer: "2,00,000" },
                { particulars: "Sale of Old Machinery (Cash Realised)", outer: "45,000" },
                { particulars: "Long-Term Bank Loan Raised", outer: "1,00,000" },
                { particulars: "TOTAL SOURCES OF FUNDS", outer: "6,40,000", isTotal: true },
              ],
              rightRows: [
                { particulars: "Purchase of New Plant & Machinery", outer: "3,80,000" },
                { particulars: "Redemption of 10% Debentures", outer: "1,20,000" },
                { particulars: "Interim Dividend & Tax Paid (Appropriations)", outer: "75,000" },
                {
                  particulars: "Net Increase in Working Capital (Step 1)",
                  outer: "65,000",
                  isBold: true,
                },
                { particulars: "TOTAL APPLICATIONS OF FUNDS", outer: "6,40,000", isTotal: true },
              ],
            },
            decoders: [
              {
                symbolOrLine: "Funds From Operations (FFO) = ₹2,95,000",
                fullTitle: "Non-Cash Add-Backs Only",
                side: "Rule",
                meaning:
                  "Net Profit + Depreciation + Goodwill w/o + Loss on Sale of Asset + Proposed Div/Reserve Transfer − Profit on Sale of Asset.",
                whyDrOrCr:
                  "Adjusted P&L A/c ke Debit side par non-cash/non-op charges aur Closing P&L aate hain; Cr par Opening P&L + FFO!",
                howDerived: "Adjusted P&L balancing figure on Credit side = FFO.",
              },
              {
                symbolOrLine: "Net Increase in WC = Application!",
                fullTitle: "Balancing Proof in Fund Flow",
                side: "Rule",
                meaning:
                  "Jab Total Sources > Other Applications, bacha hua ₹65,000 Working Capital badhane mein laga!",
                whyDrOrCr:
                  "Isliye 'Increase in WC' Applications (Uses) side par aata hai aur 'Decrease in WC' Sources side par!",
                howDerived: "Sources ₹6,40,000 − Other Uses ₹5,75,000 = ₹65,000.",
              },
            ],
            hinglishOrigin:
              "Managers ke liye Fund Flow ek Strategic MRI scan hai: agar company Short-term Sources (Decrease in WC) use karke Long-term Fixed Assets kharid rahi hai, toh bankruptcy ka danger hai!",
            whenToUse: "Final Fund Flow presentation + working capital policy review.",
            workedExample:
              "FFO 2.95L + Shares 2L + Machine Sale 45k + Loan 1L = ₹6.40L Sources = ₹6.40L Uses.",
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules",
        items: [
          {
            id: "mba2u1-r1-cross-current-rule",
            title: "Fund Flow Golden Filter: 1 Current + 1 Non-Current Rule",
            mode: "golden-rule",
            timeSaved: "30 sec",
            problemType: "Identifying whether a transaction causes Flow of Funds",
            ruleChain: [
              "Current ↔ Current = NO FLOW",
              "Non-Current ↔ Non-Current = NO FLOW",
              "Current ↔ Non-Current = FLOW!",
            ],
            stepByStep: [
              "Journal entry ke dono accounts dekho (1 Debit, 1 Credit).",
              "Current ↔ Current (e.g. Cash collected from Debtors, Cash paid to Creditors): NO FUND FLOW (WC unchanged!).",
              "Non-Current ↔ Non-Current (e.g. Machinery bought by issuing Shares, Bonus Issue out of GR): NO FUND FLOW!",
              "1 Current + 1 Non-Current (e.g. Cash [Current] for Machinery [Non-Current] or Debentures [Non-Current] issued for Cash [Current]): FLOW OF FUNDS!",
            ],
            workedExample:
              "Purchase of Land by issuing ₹5L Equity Shares → Both Non-Current → NO Fund Flow!",
          },
          {
            id: "mba2u1-r2-confuse-mat-hona",
            title:
              "Confuse Mat Hona: Depreciation Source NAHIN Hai + Increase in WC Application Kyu Hai!",
            mode: "working-shortcut",
            timeSaved: "Exam Trap",
            problemType: "Avoiding classic viva and MCQ errors in Fund Flow",
            ruleChain: [
              "Depreciation ≠ Fund Source",
              "WC Increase = Use of Funds",
              "Adjusted P&L ≠ Cash Flow Changes",
            ],
            stepByStep: [
              "TRAP 1: Kya Depreciation Source of Funds hai? NAHIN! Depreciation sirf ek non-cash kharcha hai jo P&L se ghataya gaya tha — usko FFO nikaalte waqt sirf add-back karte hain taaki asli Operating Funds mile!",
              "TRAP 2: Adjusted P&L mein Current Assets/Liabilities (Stock/Debtors/Creditors) adjust NAHIN karte — kyunki wo pehle hi Step 1 (WC Schedule) mein ja chuke hain!",
              "TRAP 3: Increase in Working Capital = Application of Fund (paisa business ke day-to-day cycle mein lag gaya).",
            ],
            workedExample:
              "If Net Loss is ₹20,000 and Depreciation is ₹55,000, FFO = −20,000 + 55,000 = +₹35,000 Source!",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory",
        items: [
          {
            id: "mba2u1-t1-ffs-interpretation",
            topic: "Meaning & Managerial Interpretation of Fund Flow Statement",
            hinglishExplanation:
              "Balance Sheet ek static photo hai; Fund Flow do dates ke beech ki movie hai jo batati hai long-term paisa kahan se aaya (Sources) aur kahan invest/repay hua (Applications).",
            englishDefinition:
              "A Fund Flow Statement summarizes the sources from which additional working capital was raised and the applications to which working capital was put between two consecutive Balance Sheet dates.",
            keywords: [
              "Net Working Capital",
              "Sources vs Applications",
              "FFO",
              "Diversion of Funds",
            ],
            propertiesOrRules: [
              {
                label: "Healthy Policy",
                text: "Long-term fixed assets and loan redemptions must be funded from long-term sources (FFO, Equity, Long-Term Loans), NOT by squeezing Working Capital.",
              },
              {
                label: "Danger Signal",
                text: "Negative FFO or heavy reliance on Decrease in WC to buy fixed assets signals severe liquidity mismatch.",
              },
            ],
            example:
              "Raising ₹10L Equity to buy ₹7L Plant and strengthen Working Capital by ₹3L reflects sound capital budgeting.",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "Fund Flow Statement",
            aMeans: "Tracks changes in Net Working Capital (CA − CL) over the year.",
            b: "Cash Flow Statement (AS 3)",
            bMeans:
              "Tracks changes strictly in Cash & Cash Equivalents via Operating/Investing/Financing.",
            whyDifferent:
              "WC Schedule sits outside Fund Flow; in Indirect Cash Flow, WC changes go INSIDE Operating Activities!",
            examTip: "Cash collected from Debtors = No Flow in FFS, Cash Inflow in CFO!",
          },
          {
            a: "Increase in Working Capital",
            aMeans: "Shown on APPLICATIONS (Uses) side of Fund Flow Statement.",
            b: "Decrease in Working Capital",
            bMeans: "Shown on SOURCES side of Fund Flow Statement.",
            whyDifferent:
              "Putting extra cash/stock into WC consumes funds; releasing cash from WC provides funds.",
            examTip:
              "Always cross-check WC Schedule net figure against Fund Flow balancing figure.",
          },
          {
            a: "Adjusted P&L (FFO)",
            aMeans: "Operating profit before non-cash write-offs, taxes & dividends.",
            b: "Net Profit (Closing − Opening P&L)",
            bMeans:
              "Accounting surplus after deducting depreciation, amortisation & reserve transfers.",
            whyDifferent:
              "FFO reverses non-cash & non-operating debits/credits to find true operational funds.",
            examTip:
              "Gain on Sale of Fixed Asset is DEDUCTED in FFO because full sale proceeds appear as a separate Source!",
          },
          {
            a: "Balance Sheet (Static)",
            aMeans: "Shows cumulative financial position at one point in time.",
            b: "Fund Flow Statement (Dynamic)",
            bMeans:
              "Explains the causes of financial structural changes between two Balance Sheets.",
            whyDifferent:
              "B/S doesn't reveal how fixed assets were financed; FFS reveals exact financing mix.",
            examTip: "FFS is a management reporting tool, not mandatory under Schedule III.",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Practicals",
        items: [
          {
            id: "mba2u1-ex1",
            topic: "Cross-Current Fund Flow Rule",
            difficulty: "Basic",
            questionType: "Concept Check",
            question: "Which of the following transactions results in an actual FLOW OF FUNDS?",
            options: [
              "Machinery worth ₹4,00,000 purchased in Cash",
              "Cash of ₹85,000 collected from Trade Debtors",
              "Building worth ₹10,00,000 acquired by issuing Equity Shares",
              "Bonus Shares of ₹2,00,000 issued out of General Reserve",
            ],
            correctIndex: 0,
            workingSteps: [
              "Machinery (Non-Current) + Cash (Current) → One Current + One Non-Current ⇒ Flow (Application ₹4L)!",
              "Debtors → Cash: Both Current ⇒ No Flow.",
              "Building → Equity Shares: Both Non-Current ⇒ No Flow.",
              "Bonus Issue (GR → Share Capital): Both Non-Current ⇒ No Flow.",
            ],
            hinglishExplanation:
              "Golden filter lagao: Machinery (Non-Current) aur Cash (Current) milkar WC ko ₹4,00,000 ghatate hain — yahi ekmatra Flow of Funds hai!",
          },
          {
            id: "mba2u1-ex2",
            topic: "Funds From Operations (FFO)",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "Opening P&L Surplus ₹1,20,000; Closing P&L Surplus ₹2,10,000; Depreciation ₹65,000; Goodwill written off ₹15,000; Transfer to General Reserve ₹40,000; Profit on Sale of Land ₹30,000; Dividend Received ₹10,000. Compute FFO.",
            options: ["₹1,70,000", "₹2,10,000", "₹2,50,000", "₹1,40,000"],
            correctIndex: 0,
            workingSteps: [
              "Increase in P&L Balance = 2,10,000 − 1,20,000 = ₹90,000.",
              "Add Non-Cash/Appropriation Debits: Dep (65,000) + Goodwill w/o (15,000) + GR Transfer (40,000) = +₹1,20,000.",
              "Less Non-Operating Credits: Profit on Land Sale (30,000) + Dividend Recd (10,000) = −₹40,000.",
              "FFO = 90,000 + 1,20,000 − 40,000 = ₹1,70,000.",
            ],
            hinglishExplanation:
              "Closing − Opening P&L = 90k + Non-Cash Debits (65k+15k+40k) − Non-Op Credits (30k+10k) = ₹1,70,000 FFO!",
          },
          {
            id: "mba2u1-ex3",
            topic: "Working Capital Schedule Effect",
            difficulty: "Basic",
            questionType: "Practical Problem",
            question:
              "Between 2025 and 2026: Stock rises by ₹50,000, Debtors fall by ₹20,000, Cash rises by ₹15,000, Creditors rise by ₹25,000, Bank OD falls by ₹10,000. Find Net Change in Working Capital.",
            options: [
              "Net Increase in WC ₹30,000 (Application)",
              "Net Decrease in WC ₹30,000 (Source)",
              "Net Increase in WC ₹10,000 (Application)",
              "Net Increase in WC ₹80,000 (Application)",
            ],
            correctIndex: 0,
            workingSteps: [
              "ΔCA = +50,000 (Stock) − 20,000 (Debtors) + 15,000 (Cash) = +₹45,000.",
              "ΔCL = +25,000 (Creditors) − 10,000 (Bank OD) = +₹15,000.",
              "ΔWC = ΔCA − ΔCL = 45,000 − 15,000 = +₹30,000 (Net Increase → Application of Funds).",
            ],
            hinglishExplanation:
              "CA net +45,000 badhe aur CL net +15,000 badhe. WC = CA − CL = +45,000 − 15,000 = +₹30,000 Increase in WC!",
          },
          {
            id: "mba2u1-ex4",
            topic: "Hidden Plant Purchase & Sale",
            difficulty: "Tricky",
            questionType: "Practical Problem",
            question:
              "Plant & Machinery Opening WDV ₹5,00,000; Closing WDV ₹6,20,000. During the year, a machine with WDV ₹60,000 was sold for ₹48,000 and Depreciation provided was ₹80,000. Find Plant Purchased during the year.",
            options: ["₹2,60,000", "₹2,48,000", "₹2,00,000", "₹2,72,000"],
            correctIndex: 0,
            workingSteps: [
              "Cr Side of Plant A/c: Dep (80,000) + Sale Proceeds (48,000) + Loss on Sale (60k − 48k = 12,000) + Closing WDV (6,20,000) = ₹7,60,000.",
              "Dr Side: Opening WDV ₹5,00,000.",
              "Balancing Figure (Purchases) = 7,60,000 − 5,00,000 = ₹2,60,000 (Application of Funds).",
            ],
            hinglishExplanation:
              "Plant Ledger banate waqt Loss on Sale (12k) + Sale Cash (48k) milkar poora WDV ₹60,000 Credit par remove karte hain: Total Cr 7.60L − Op 5L = ₹2,60,000 Purchases!",
          },
        ],
      },
    ],
  },
  {
    id: "mba2u2-cash-flow-as3",
    badge: "M2.2",
    group: "mba-mod2",
    moduleLabel: "Module II · Cash Flow Statement (AS 3)",
    title: "Cash Flow Statement (AS 3): Operating (Direct & Indirect), Investing & Financing",
    marksWeightage: "Module II · 12–16 Marks",
    updateNote:
      "Covers MBA Module II Unit 2 verbatim: Preparation of Cash Flow Statement as per AS 3 — Operating Activities (BOTH Direct Method & Indirect Method), Investing Activities, and Financing Activities.",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "mba-fund-vs-cashflow",
    diagramIds: ["mba-fund-vs-cashflow"],
    workingNotesBlueprint: {
      title: "MBA Exam Blueprint · AS 3 Cash Flow Working Notes",
      subtitle:
        "AS 3 Cash Flow mein Net Profit Before Tax & Extraordinary Items (NPBT) nikaalne ka Working Note 1 aur Fixed Assets / Provision for Tax Ledgers Working Note 2 mein banana wajib hai!",
      items: [
        {
          wnLabel: "W.N. 1 · Net Profit Before Tax (NPBT)",
          topic: "Reverse-Walk from Retained Surplus",
          howToMake:
            "(Closing Surplus − Opening Surplus) + Transfer to Reserve + Proposed/Interim Dividend Paid + Provision for Tax MADE during year − Tax Refund = NPBT.",
          icaiPreference:
            "Isay Indirect Operating Activities ke top line par seedhe dikhana neatest presentation hai.",
        },
        {
          wnLabel: "W.N. 2 · Direct vs Indirect CFO Choice",
          topic: "Direct Method Receipts & Payments",
          howToMake:
            "Cash from Customers = Sales + Op Debtors − Cl Debtors; Cash to Suppliers = COGS + Cl Stock − Op Stock + Op Creditors − Cl Creditors.",
          icaiPreference:
            "Direct aur Indirect methods sirf Operating section (A) mein alag hote hain — Investing (B) aur Financing (C) dono mein 100% IDENTICAL rehte hain!",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Handwritten Formats",
        items: [
          {
            id: "mba2u2-f1-as3-indirect",
            topic: "AS 3 Cash Flow · Indirect Method",
            name: "Handwritten Cash Flow Statement as per AS 3 (Indirect Method)",
            chartId: "mba-ffs-cfs-chart",
            formatSpec: {
              kind: "statement",
              entityHeader: "Surya Electronics Ltd.",
              title: "CASH FLOW STATEMENT (AS 3 — INDIRECT METHOD)",
              periodHeader: "For the Year Ended 31 March 2026",
              headers: ["Particulars (Activity-Wise)", "Details (₹)", "Net Cash (₹)"],
              rows: [
                {
                  particulars: "A. CASH FLOW FROM OPERATING ACTIVITIES:",
                  outerCol: "",
                  isHeader: true,
                },
                {
                  particulars: "   Net Profit Before Tax & Extraordinary Items (W.N. 1)",
                  innerCol: "",
                  outerCol: "3,40,000",
                },
                {
                  particulars:
                    "   Add: Depreciation (₹80k) + Interest Paid (₹40k) + Loss on Sale (₹10k)",
                  innerCol: "1,30,000",
                  outerCol: "",
                  indent: 1,
                },
                {
                  particulars: "   Less: Dividend Received (Non-Op Investing Income)",
                  innerCol: "(20,000)",
                  outerCol: "1,10,000",
                  indent: 1,
                },
                {
                  particulars: "   Operating Profit Before Working Capital Changes",
                  outerCol: "4,50,000",
                  isSubTotal: true,
                },
                {
                  particulars: "   Less: Increase in Debtors (35k) & Increase in Stock (25k)",
                  innerCol: "(60,000)",
                  outerCol: "",
                  indent: 1,
                },
                {
                  particulars: "   Add: Increase in Creditors (40k) & Outstanding Exp (15k)",
                  innerCol: "55,000",
                  outerCol: "(5,000)",
                  indent: 1,
                },
                {
                  particulars: "   Cash Generated from Operations",
                  outerCol: "4,45,000",
                  isSubTotal: true,
                },
                {
                  particulars: "   Less: Income Tax Paid (Net of Refund)",
                  outerCol: "(85,000)",
                  indent: 1,
                },
                {
                  particulars: "   Net Cash Flow from Operating Activities (A)",
                  outerCol: "3,60,000",
                  isTotal: true,
                },
                {
                  particulars: "B. CASH FLOW FROM INVESTING ACTIVITIES:",
                  outerCol: "",
                  isHeader: true,
                },
                {
                  particulars: "   Purchase of Machinery (W.N. 2) | Sale of Old Plant",
                  innerCol: "(4,00k) / +50k",
                  outerCol: "(3,50,000)",
                  indent: 1,
                },
                {
                  particulars: "   Dividend Received on Investments",
                  outerCol: "20,000",
                  indent: 1,
                },
                {
                  particulars: "   Net Cash Used in Investing Activities (B)",
                  outerCol: "(3,30,000)",
                  isTotal: true,
                },
                {
                  particulars: "C. CASH FLOW FROM FINANCING ACTIVITIES:",
                  outerCol: "",
                  isHeader: true,
                },
                {
                  particulars:
                    "   Issue of Shares (+2,00,000) | Interest & Dividend Paid (−90,000)",
                  outerCol: "1,10,000",
                  indent: 1,
                },
                {
                  particulars: "   Net Cash Flow from Financing Activities (C)",
                  outerCol: "1,10,000",
                  isTotal: true,
                },
                {
                  particulars: "Net Increase in Cash & Cash Equivalents (A + B + C)",
                  outerCol: "1,40,000",
                  isSubTotal: true,
                },
                { particulars: "Add: Opening Cash & Cash Equivalents", outerCol: "60,000" },
                {
                  particulars: "Closing Cash & Cash Equivalents (Tallies with B/S!)",
                  outerCol: "2,00,000",
                  isTotal: true,
                },
              ],
            },
            decoders: [
              {
                symbolOrLine: "Tax Paid at End of CFO",
                fullTitle: "Separate Disclosure under AS 3",
                side: "Rule",
                meaning:
                  "AS 3 requires Income Tax Paid (actual cash outflow) to be shown as a distinct line at the bottom of Operating Activities!",
                whyDrOrCr:
                  "P&L tax charge is added back in NPBT, while actual cash tax paid is subtracted at the bottom.",
                howDerived: "Provision for Tax Ledger: Opening + Made − Closing = Paid.",
              },
              {
                symbolOrLine: "Interest/Dividend Received vs Paid",
                fullTitle: "Non-Finance Enterprise Rule (AS 3)",
                side: "Rule",
                meaning:
                  "Interest & Dividend RECEIVED → Investing Inflow; Interest & Dividend PAID → Financing Outflow! (Bank/Finance company mein Operating hota hai!)",
                whyDrOrCr:
                  "Non-finance firms borrow/raise capital (Financing) and invest surplus cash (Investing).",
                howDerived: "AS 3 Para 30–33 classification.",
              },
            ],
            hinglishOrigin:
              "Indirect Method MBA & CA exams mein sabse zyada poocha jaata hai kyunki sirf P&L + do Balance Sheets dekar CFO nikaalna aasan hota hai bina poori Cash Book khole!",
            whenToUse: "When Comparative Balance Sheets and P&L summary are given.",
            workedExample:
              "A (+3,60,000) + B (−3,30,000) + C (+1,10,000) = +₹1,40,000 + Op Cash 60k = ₹2,00,000 Cl Cash.",
          },
          {
            id: "mba2u2-f2-as3-direct",
            topic: "AS 3 Cash Flow · Direct Method",
            name: "Handwritten Cash Flow from Operating Activities (AS 3 Direct Method)",
            chartId: "mba-ffs-cfs-chart",
            formatSpec: {
              kind: "statement",
              entityHeader: "Surya Electronics Ltd.",
              title: "OPERATING ACTIVITIES — AS 3 DIRECT METHOD FORMAT",
              periodHeader:
                "Alternative Presentation of Section (A) · Yielding Identical ₹3,60,000!",
              headers: ["Direct Cash Stream", "Working Formula", "Amount (₹)"],
              rows: [
                {
                  particulars: "1. Cash Receipts from Customers",
                  innerCol: "Sales + Op Debtors − Cl Debtors",
                  outerCol: "18,65,000",
                },
                {
                  particulars: "2. Less: Cash Paid to Suppliers for Purchases",
                  innerCol: "Purchases + Op Cr − Cl Cr",
                  outerCol: "(11,20,000)",
                },
                {
                  particulars: "3. Less: Cash Paid to Employees & Operating Exp",
                  innerCol: "Exp + Op O/S − Cl O/S − Dep",
                  outerCol: "(3,00,000)",
                },
                {
                  particulars: "   Cash Generated from Operations (1 − 2 − 3)",
                  outerCol: "4,45,000",
                  isSubTotal: true,
                },
                {
                  particulars: "4. Less: Income Tax Paid",
                  innerCol: "Provision for Tax A/c",
                  outerCol: "(85,000)",
                },
                {
                  particulars: "NET CASH FLOW FROM OPERATING ACTIVITIES (A)",
                  outerCol: "3,60,000",
                  isTotal: true,
                },
              ],
            },
            decoders: [
              {
                symbolOrLine: "Depreciation Excluded Completely!",
                fullTitle: "Direct Method Golden Simplicity",
                side: "Rule",
                meaning:
                  "Direct Method mein sirf ACTUAL cash inflows/outflows lete hain — Depreciation, Bad Debts, Goodwill w/o ko kabhi touch hi nahin karte!",
                whyDrOrCr:
                  "No non-cash add-back needed when non-cash expenses weren't deducted in cash payments.",
                howDerived:
                  "Exclude Depreciation & Amortisation from Operating Expenses before paying cash.",
              },
            ],
            hinglishOrigin:
              "ICAI aur SEBI Direct Method ko zyada transparent maante hain kyunki yeh seedha batata hai customers se kitna cash aaya aur suppliers/staff ko kitna cash gaya!",
            whenToUse:
              "When Income Statement + Debtors/Creditors/Stock/O/S movements are given and Direct Method is requested.",
            workedExample:
              "Customer Receipts 18.65L − Supplier Paid 11.20L − Staff/Op Cash 3L = 4.45L − Tax 85k = ₹3,60,000.",
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules",
        items: [
          {
            id: "mba2u2-r1-wc-sign-trick",
            title: "Indirect CFO Working Capital Sign Trick (CA vs CL)",
            mode: "golden-rule",
            timeSaved: "30 sec",
            problemType: "Avoiding +/− sign errors in Operating Activities",
            ruleChain: [
              "CA ↑ = Cash OUT (−)",
              "CA ↓ = Cash IN (+)",
              "CL ↑ = Cash IN (+)",
              "CL ↓ = Cash OUT (−)",
            ],
            stepByStep: [
              "Debtors ya Stock BADHA (CA ↑) = Cash stock/credit mein phans gaya → MINUS (−)!",
              "Debtors ya Stock GHATA (CA ↓) = Stock bika / udhaar vasool hua → PLUS (+)!",
              "Creditors BADHE (CL ↑) = Cash bacha liya, udhaar liya → PLUS (+)!",
              "Creditors GHATE (CL ↓) = Suppliers ko cash pay kiya → MINUS (−)!",
            ],
            workedExample:
              "Debtors rose ₹30k (−30k), Stock fell ₹12k (+12k), Creditors rose ₹18k (+18k) → Net WC impact = 0!",
          },
          {
            id: "mba2u2-r2-confuse-mat-hona",
            title:
              "Confuse Mat Hona: Cash Flow WC Rule vs Fund Flow WC Schedule + Finance Co Exception!",
            mode: "working-shortcut",
            timeSaved: "Exam Trap",
            problemType: "Clearing biggest AS 3 traps across MBA exams",
            ruleChain: [
              "Bank OD = Financing (ICAI)",
              "Cash Eq ≤ 3 Months",
              "Finance Co: Int/Div = Operating!",
            ],
            stepByStep: [
              "TRAP 1 (Bank Overdraft): AS 3 (ICAI Revised AS 3 practice) mein Bank Overdraft / Cash Credit ko FINANCING Activity maana jaata hai (increase = Inflow +, decrease = Outflow −), unless explicitly treated as Cash Equivalent!",
              "TRAP 2 (Cash Equivalents): Short-term highly liquid investments jinki maturity date of acquisition se ≤ 3 months ho (e.g. 90-day T-bills) wo Cash & Cash Equivalents hain — unhe Investing mein mat daalna!",
              "TRAP 3 (Marketable Securities 6 months / Long-term): ≤ 3 months se zyada wali investments Investing Activity hain!",
            ],
            workedExample:
              "Current Investments (Marketable Securities redeemable in 2 months) ₹50,000 → Include inside Opening/Closing Cash & Cash Equivalents!",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory",
        items: [
          {
            id: "mba2u2-t1-as3-activities",
            topic: "AS 3 Classification: Operating, Investing & Financing Activities",
            hinglishExplanation:
              "P&L profit dikhata hai, par profit aur bank balance alag hote hain — AS 3 batata hai ki cash business ke operations se aaya, assets bechkar aaya, ya loan/shares lekar aaya!",
            englishDefinition:
              "Accounting Standard 3 (AS 3) mandates classifying historical cash and cash equivalent inflows and outflows into Operating (principal revenue activities), Investing (long-term asset & investment acquisitions/disposals), and Financing (equity & borrowing capital changes) activities.",
            keywords: [
              "AS 3",
              "Cash & Cash Equivalents",
              "Operating Direct/Indirect",
              "Investing",
              "Financing",
              "Non-Cash Disclosures",
            ],
            propertiesOrRules: [
              {
                label: "Operating",
                text: "Cash from sales, royalties/fees, supplier/employee payments, income taxes.",
              },
              {
                label: "Investing",
                text: "PPE purchase/sale, intangibles, non-cash-equivalent investments, loans given, Interest/Dividend received (Non-Finance Co).",
              },
              {
                label: "Financing",
                text: "Issue/Buyback of shares, Debentures/Loan raised & repaid, Interest & Dividend paid (Non-Finance Co).",
              },
            ],
            example:
              "Converting ₹5,00,000 Debentures into Equity Shares is a Non-Cash transaction — omitted from Cash Flow body and disclosed in Footnotes.",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "Direct Method (AS 3 CFO)",
            aMeans:
              "Lists gross cash receipts (customers) & gross cash payments (suppliers/staff).",
            b: "Indirect Method (AS 3 CFO)",
            bMeans: "Starts from Net Profit Before Tax and adjusts non-cash items & ΔWC.",
            whyDifferent:
              "Only Operating Activities presentation differs; final CFO, CFI & CFF totals are 100% identical!",
            examTip:
              "SEBI/AS 3 encourages Direct Method for transparency; Indirect is common in exams.",
          },
          {
            a: "Non-Finance Enterprise (Mfg/IT Co)",
            aMeans: "Interest/Dividend PAID = Financing; Interest/Dividend RECEIVED = Investing.",
            b: "Financial Enterprise (Bank/NBFC)",
            bMeans: "Interest PAID, Interest RECEIVED & Dividend RECEIVED = Operating Activities!",
            whyDifferent: "Lending and borrowing money is a Bank's core business operation.",
            examTip: "Dividend PAID is ALWAYS Financing Activity even for a Bank!",
          },
          {
            a: "Cash",
            aMeans: "Cash on hand and Demand Deposits with banks.",
            b: "Cash Equivalents",
            bMeans:
              "Short-term, highly liquid investments readily convertible with negligible value risk (maturity ≤ 3 months).",
            whyDifferent:
              "Movement between Cash and Cash Equivalents (e.g. withdrawing cash from ATM or 60-day T-bill) is internal treasury, NOT Cash Flow!",
            examTip: "Marketable Securities maturing in 2 months = part of Closing Cash Pool!",
          },
          {
            a: "Cash Flow from Operating Activities",
            aMeans: "Actual cash generated by core operations.",
            b: "Accounting Net Profit",
            bMeans: "Accrual-based profit after non-cash expenses & credit sales/purchases.",
            whyDifferent:
              "A profitable firm can still face negative CFO if sales are stuck in huge uncollected Debtors & Inventory.",
            examTip:
              "Positive Profit + Negative CFO is the #1 credit-risk red flag for MBA analysts!",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Practicals",
        items: [
          {
            id: "mba2u2-ex1",
            topic: "AS 3 Direct Method Customer Receipts & Supplier Payments",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "Sales ₹12,00,000; Opening Debtors ₹1,40,000; Closing Debtors ₹1,85,000; COGS ₹7,50,000; Opening Stock ₹90,000; Closing Stock ₹1,10,000; Opening Creditors ₹80,000; Closing Creditors ₹65,000. Compute Cash from Customers & Cash Paid to Suppliers.",
            options: [
              "From Customers ₹11,55,000 | To Suppliers ₹7,85,000",
              "From Customers ₹12,45,000 | To Suppliers ₹7,55,000",
              "From Customers ₹11,55,000 | To Suppliers ₹7,55,000",
              "From Customers ₹12,45,000 | To Suppliers ₹7,85,000",
            ],
            correctIndex: 0,
            workingSteps: [
              "Cash from Customers = Sales (12,00,000) + Op Debtors (1,40,000) − Cl Debtors (1,85,000) = ₹11,55,000.",
              "Purchases = COGS (7,50,000) + Cl Stock (1,10,000) − Op Stock (90,000) = ₹7,70,000.",
              "Cash Paid to Suppliers = Purchases (7,70,000) + Op Creditors (80,000) − Cl Creditors (65,000) = ₹7,85,000.",
            ],
            hinglishExplanation:
              "Debtors 45k badhe matlab 45k kam cash mila = 11,55,000. Pehle Stock change (+20k) add karke Purchases = 7,70,000 nikaalo, phir Creditors 15k ghatne par pay kiya = ₹7,85,000!",
          },
          {
            id: "mba2u2-ex2",
            topic: "Provision for Tax Account in Cash Flow",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "Provision for Tax Opening ₹90,000; Closing ₹1,15,000. Tax Paid during the year ₹80,000. Net Profit After Tax (after charging ₹20,000 Dep and ₹30,000 Transfer to GR) increased Surplus by ₹1,50,000. Find Operating Cash before Tax.",
            options: ["₹3,05,000", "₹2,75,000", "₹2,50,000", "₹2,85,000"],
            correctIndex: 0,
            workingSteps: [
              "Provision for Tax A/c: Tax Made = Closing (1,15,000) + Tax Paid (80,000) − Opening (90,000) = ₹1,05,000.",
              "NPBT = ΔSurplus (1,50,000) + GR Transfer (30,000) + Tax Made (1,05,000) = ₹2,85,000.",
              "Add Non-Cash Depreciation ₹20,000 ⇒ Operating Profit Before WC Changes = ₹3,05,000.",
            ],
            hinglishExplanation:
              "Provision for Tax A/c se Tax Made = 1,15,000 + 80,000 − 90,000 = ₹1,05,000 nikaalo. Ab ΔSurplus (1.50L) + GR (30k) + Tax (1.05L) + Dep (20k) = ₹3,05,000!",
          },
          {
            id: "mba2u2-ex3",
            topic: "Investing Cash Flow with Accumulated Depreciation",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "Machinery (Cost) Op ₹8,00,000, Cl ₹10,50,000; Accumulated Dep Op ₹2,40,000, Cl ₹3,10,000. A machine costing ₹1,20,000 (Accumulated Dep ₹70,000) was sold for ₹42,000. Find Net Investing Cash Flow.",
            options: ["−₹3,28,000", "−₹2,50,000", "−₹2,08,000", "−₹3,70,000"],
            correctIndex: 0,
            workingSteps: [
              "Machinery Cost A/c: Op (8,00,000) + Purchases (?) = Sold Asset Cost (1,20,000) + Closing (10,50,000) ⇒ Purchases = ₹3,70,000 (Outflow).",
              "Accumulated Dep check: Op (2,40,000) − Sold Acc Dep (70,000) + Current Dep = 3,10,000 ⇒ Current Dep = ₹1,40,000 (for Operating A/c!).",
              "Net Investing Cash Flow = Sale Inflow (+42,000) − Purchase Outflow (−3,70,000) = −₹3,28,000.",
            ],
            hinglishExplanation:
              "Cost A/c se bechi machine ka poora Cost (1,20,000) hatao: 10.50L + 1.20L − 8L = ₹3,70,000 Purchase! Sale +42k − Purchase 3.70L = −₹3,28,000 Investing Outflow.",
          },
          {
            id: "mba2u2-ex4",
            topic: "Non-Cash Financing/Investing Exclusion",
            difficulty: "Tricky",
            questionType: "Concept Check",
            question:
              "A company acquires Building worth ₹15,00,000 by issuing ₹10,00,000 9% Debentures and paying ₹5,00,000 via cheque. How does AS 3 report this?",
            options: [
              "Investing Outflow ₹5,00,000 ONLY; ₹10,00,000 Debenture issue disclosed in Notes",
              "Investing Outflow ₹15,00,000 and Financing Inflow ₹10,00,000",
              "Excluded completely from Cash Flow Statement",
              "Investing Outflow ₹15,00,000 ONLY",
            ],
            correctIndex: 0,
            workingSteps: [
              "AS 3 Para 40 strictly excludes non-cash transactions from Cash Flow Statement body.",
              "Only actual cash cheque paid (₹5,00,000) appears as Investing Outflow; ₹10L debenture allotment is disclosed in Notes.",
            ],
            hinglishExplanation:
              "AS 3 mein sirf asli Cash movement jaata hai — ₹5L cheque Investing Outflow dikhega, aur ₹10L non-cash Debenture exchange sirf Footnote mein!",
          },
        ],
      },
    ],
  },
  {
    id: "mba2u3-cost-accounting-cost-sheet",
    badge: "M2.3",
    group: "mba-mod2",
    moduleLabel: "Module II · Cost Accounting, Cost Sheet & Methods",
    title: "Cost Accounting: Scope, Elements, Cost Sheet & Costing Methods",
    marksWeightage: "Module II · 12–16 Marks",
    updateNote:
      "Covers MBA Module II Unit 3 verbatim: Role of Cost Accounting in Decision Making, Scope, Nature, Functions, Types of Cost, Cost Accounting vs Financial Accounting, Components & Vertical Cost Sheet, and Methods of Costing.",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "mba-costsheet-flow",
    diagramIds: ["mba-costsheet-flow"],
    workingNotesBlueprint: {
      title: "MBA Exam Blueprint · Cost Sheet Per-Unit & Stock Rules",
      subtitle:
        "Cost Sheet mein hamesha Total Cost (₹) ke saath Cost Per Unit (₹/unit) column banana — lekin COGS ke baad units SOLD se divide karna, Production units se nahin!",
      items: [
        {
          wnLabel: "W.N. 1 · Closing Finished Goods Valuation",
          topic: "Cost of Production per unit rule",
          howToMake:
            "Closing FG Units × (Total Cost of Production ÷ Units Produced). Isme Selling & Distribution Overheads kabhi shaamil nahin hote!",
          icaiPreference: "Units Produced = Units Sold + Closing FG − Opening FG zaroor show karo.",
        },
        {
          wnLabel: "W.N. 2 · Exclusions Checklist",
          topic: "Items Excluded from Cost Sheet",
          howToMake:
            "Income Tax, Dividends, Interest on Capital/Loans (unless specified), Goodwill/Preliminary Exp w/o, Abnormal Waste, Donations, Transfer to Reserves.",
          icaiPreference:
            "Ek 1-line note likho: 'Pure financial items ignored in Cost Sheet' — examiner impress ho jaata hai!",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Handwritten Formats",
        items: [
          {
            id: "mba2u3-f1-vertical-cost-sheet",
            topic: "Components & Preparation of Cost Sheet",
            name: "Handwritten Vertical Cost Sheet (Prime → Works → COP → COGS → Sales)",
            chartId: "mba-costsheet-chart",
            formatSpec: {
              kind: "statement",
              entityHeader: "Bharat Precision Components (10,000 Units Produced · 9,000 Sold)",
              title: "COST SHEET & STATEMENT OF PROFIT",
              periodHeader: "For the Quarter Ended 31 March 2026",
              headers: ["Cost Components", "Per Unit (₹)", "Total Cost (₹)"],
              rows: [
                {
                  particulars: "Direct Materials Consumed (Op + Pur + Freight − Cl)",
                  innerCol: "45.00",
                  outerCol: "4,50,000",
                },
                {
                  particulars: "Direct Wages / Labor + Direct Expenses (Royalty)",
                  innerCol: "25.00",
                  outerCol: "2,50,000",
                },
                {
                  particulars: "1. PRIME COST",
                  innerCol: "70.00",
                  outerCol: "7,00,000",
                  isSubTotal: true,
                },
                {
                  particulars: "Add: Factory / Works Overheads (Power, Foreman, Dep)",
                  innerCol: "18.00",
                  outerCol: "1,80,000",
                  indent: 1,
                },
                {
                  particulars:
                    "Add: Opening WIP (₹40k) | Less: Closing WIP (₹30k) | Less: Scrap (₹10k)",
                  innerCol: "—",
                  outerCol: "—",
                  indent: 1,
                },
                {
                  particulars: "2. FACTORY / WORKS COST",
                  innerCol: "88.00",
                  outerCol: "8,80,000",
                  isSubTotal: true,
                },
                {
                  particulars: "Add: Quality Control, R&D & Production Admin Overheads",
                  innerCol: "12.00",
                  outerCol: "1,20,000",
                  indent: 1,
                },
                {
                  particulars: "3. COST OF PRODUCTION (10,000 Units Produced @ ₹100)",
                  innerCol: "100.00",
                  outerCol: "10,00,000",
                  isSubTotal: true,
                },
                {
                  particulars:
                    "Add: Opening Stock of FG (1,000 u) | Less: Closing FG (2,000 u @ ₹100)",
                  innerCol: "—",
                  outerCol: "(1,00,000)",
                  indent: 1,
                },
                {
                  particulars: "4. COST OF GOODS SOLD (COGS · 9,000 Units Sold)",
                  innerCol: "100.00",
                  outerCol: "9,00,000",
                  isSubTotal: true,
                },
                {
                  particulars: "Add: General Admin (₹45k) + Selling & Dist. O/H (₹90k)",
                  innerCol: "15.00",
                  outerCol: "1,35,000",
                  indent: 1,
                },
                {
                  particulars: "5. COST OF SALES / TOTAL COST (9,000 Units Sold)",
                  innerCol: "115.00",
                  outerCol: "10,35,000",
                  isSubTotal: true,
                },
                {
                  particulars: "Add: Profit (20% on Sales ⇒ 25% on Cost)",
                  innerCol: "28.75",
                  outerCol: "2,58,750",
                  indent: 1,
                },
                {
                  particulars: "6. SALES REVENUE (9,000 Units)",
                  innerCol: "143.75",
                  outerCol: "12,93,750",
                  isTotal: true,
                },
              ],
            },
            decoders: [
              {
                symbolOrLine: "Stage 3 (10,000 Produced) vs Stage 4 (9,000 Sold)",
                fullTitle: "Denominator Shift Rule!",
                side: "Rule",
                meaning:
                  "Cost of Production tak per-unit nikaalne ke liye UNITS PRODUCED (10,000) se divide karo; Selling O/H aur Profit mein UNITS SOLD (9,000) se!",
                whyDrOrCr:
                  "Unsold stock godown mein rakha hai — us par Selling commission/delivery cost abhi laga hi nahin!",
                howDerived:
                  "Closing FG 2,000 u × ₹100 COP/u = ₹2,00,000 minus Opening FG 1,000 u × ₹100 = Net −₹1,00,000.",
              },
            ],
            hinglishOrigin:
              "Cost Sheet ek layered staircase hai: pehle direct material/labor (Prime), phir factory kharcha + WIP (Works), phir admin/QC (COP), phir FG stock (COGS), aur aakhir mein selling expenses!",
            whenToUse: "Job tenders, quotations, and manufacturing unit cost calculation.",
            workedExample:
              "Prime ₹7L + Works OH ₹1.8L = Works ₹8.8L + Admin ₹1.2L = COP ₹10L (₹100/u).",
          },
          {
            id: "mba2u3-f2-methods-of-costing",
            topic: "Methods of Costing & Cost Classification",
            name: "Methods of Costing & Decision-Making Cost Types Matrix",
            chartId: "mba-costsheet-chart",
            formatSpec: {
              kind: "matrix",
              entityHeader: "MBA Cost & Management Notebook",
              title: "5 METHODS OF COSTING & KEY COST CLASSIFICATIONS",
              periodHeader: "Industry Mapping + Decision Cost Taxonomy",
              headers: [
                "Method / Cost Type",
                "Core Mechanism / Formula",
                "Industry Example & Decision Rule",
              ],
              rows: [
                [
                  "1. Job Costing",
                  "Cost tracked per unique Job Card (Specific Order)",
                  "Printing Press, Auto Repair, Interior Design",
                ],
                [
                  "2. Batch Costing",
                  "Group of identical items; EBQ = √(2AS/C)",
                  "Pharma Tablets, Garments, Toy Batches",
                ],
                [
                  "3. Contract Costing",
                  "Long-term site work; Notional Profit retention",
                  "Bridges, Dams, Buildings (<25% complete = Nil Profit!)",
                ],
                [
                  "4. Process Costing",
                  "Sequential processes; Normal vs Abnormal Loss",
                  "Oil Refining, Textiles, Sugar, Chemicals",
                ],
                [
                  "5. Operating / Service",
                  "Composite Cost Unit = Total Cost ÷ Units",
                  "Transport (Tonne-km), Hospital (Patient-day), Hotel",
                ],
                [
                  "Sunk Cost",
                  "Historical cost already spent & irrecoverable",
                  "ALWAYS IRRELEVANT for future Make/Buy decisions!",
                ],
                [
                  "Opportunity Cost",
                  "Benefit foregone from next best rejected option",
                  "RELEVANT even if no cash leaves the bank!",
                ],
                [
                  "Imputed / Notional Cost",
                  "Hypothetical cost (e.g., Rent of own premises)",
                  "Included in Cost Accounts, EXCLUDED in Financial A/c",
                ],
              ],
            },
            decoders: [
              {
                symbolOrLine: "Contract Costing Notional Profit Rule",
                fullTitle: "Prudence in Long-Term Contracts",
                side: "Rule",
                meaning:
                  "% Work Certified = (Work Certified ÷ Contract Price) × 100. Agar <25% = Nil to P&L; 25%–49.9% = 1/3 NP × (Cash Recd/WC); 50%–90% = 2/3 NP × (Cash Recd/WC).",
                whyDrOrCr:
                  "Baki profit Reserve (WIP) mein rakhte hain taaki future escalation loss cover rahe.",
                howDerived: "ICAI / AS 7 construction prudence framework.",
              },
            ],
            hinglishOrigin:
              "Har industry ke liye ek costing method nahin chal sakta — ek tailor Job Costing use karta hai, ek refinery Process Costing, aur ek airline Operating Costing!",
            whenToUse:
              "Selecting costing methods or identifying relevant vs irrelevant costs in decisions.",
            workedExample:
              "Hotel with 50 rooms @ 80% occupancy for 300 days = 50 × 0.80 × 300 = 12,000 Room-Days!",
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules",
        items: [
          {
            id: "mba2u3-r1-relevant-costs",
            title: "Decision-Making Cost Filter (Relevant vs Sunk Cost)",
            mode: "golden-rule",
            timeSaved: "30 sec",
            problemType: "Deciding which costs matter in managerial problems",
            ruleChain: [
              "Future + Differential = Relevant",
              "Past = Sunk (Ignore!)",
              "Next Best Foregone = Opportunity Cost",
            ],
            stepByStep: [
              "Relevant Cost hone ke liye 2 shartein zaroori hain: (1) Future cash flow hona chahiye, aur (2) Do options ke beech DIFFERENT hona chahiye.",
              "Original price of old machine already bought = SUNK COST → Decision mein ZERO weightage do!",
              "Rent lost if factory used for new product instead of renting out = OPPORTUNITY COST → Add to decision cost!",
            ],
            workedExample:
              "Old machine bought for ₹5L (today's scrap ₹80k): ₹5L is Sunk; ₹80k forgone if kept is Relevant Opportunity Cost!",
          },
          {
            id: "mba2u3-r2-confuse-mat-hona",
            title: "Confuse Mat Hona: Normal Loss vs Abnormal Loss & Cost Sheet Exclusions!",
            mode: "working-shortcut",
            timeSaved: "Exam Trap",
            problemType: "Avoiding wrong Cost Sheet and Process Costing errors",
            ruleChain: [
              "Normal Loss = Absorbed by Good Units",
              "Abnormal Loss = Costing P&L",
              "Financial Exp = Out of Cost Sheet!",
            ],
            stepByStep: [
              "TRAP 1 (Sale of Scrap vs Normal Loss): Normal loss scrap value production cost ghataata hai (Works Cost par minus) aur good units usko bear karte hain. Abnormal Loss alag Costing P&L mein jaata hai!",
              "TRAP 2 (Cash Discount vs Trade Discount): Material purchases mein Trade Discount minus karo; Cash Discount Finance item hai — Cost Sheet mein MAT dikhao!",
              "TRAP 3 (Fixed vs Variable per unit behavior): Fixed Cost TOTAL mein constant aur PER UNIT mein ghatta hai; Variable Cost PER UNIT constant aur TOTAL mein badhta hai!",
            ],
            workedExample:
              "Input 1,000 kg @ ₹10,000; Normal Loss 10% (100 kg, scrap ₹2/kg = ₹200). Good units = 900 kg; Cost/unit = (10,000 − 200)/900 = ₹10.89/kg!",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory",
        items: [
          {
            id: "mba2u3-t1-role-nature-scope",
            topic: "Role, Scope, Nature & Functions of Cost Accounting",
            hinglishExplanation:
              "Financial Accounting batati hai poori company ne saal ke end mein ₹10L kamaya; Cost Accounting batati hai Product A mein ₹14L profit hua par Product B ne ₹4L duboya!",
            englishDefinition:
              "Cost Accounting is a specialized accounting system designed to ascertain, control, and reduce the cost of products, processes, or services and supply granular cost data for pricing, budgeting, and managerial decision-making.",
            keywords: [
              "Cost Ascertainment",
              "Cost Control",
              "Cost Reduction",
              "Make or Buy",
              "Pricing",
            ],
            propertiesOrRules: [
              {
                label: "Scope & Nature",
                text: "Includes Cost Classification, Cost Recording, Cost Allocation/Apportionment (Overheads), Cost Sheet preparation, Budgetary Control & Standard Costing.",
              },
              {
                label: "Role in Decision Making",
                text: "Guides Make vs Buy, Product Mix, Shut-Down vs Continue, Pricing Tenders, Eliminating Unprofitable Lines.",
              },
            ],
            example:
              "During off-season, Cost Accounting helps decide accepting a special export order above Variable Cost even if below Full Cost.",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "Cost Accounting",
            aMeans: "Records unit/department-wise costs for internal pricing & efficiency control.",
            b: "Financial Accounting",
            bMeans:
              "Records overall historical business transactions under GAAP/Schedule III for external stakeholders.",
            whyDifferent:
              "Financial Accounting focuses on external reporting & statutory audit; Cost Accounting focuses on product profitability & cost control.",
            examTip:
              "Notional Rent/Interest is allowed in Cost Accounts, prohibited in Financial Accounts!",
          },
          {
            a: "Cost Control",
            aMeans: "Achieving preset Standard/Budgeted cost targets and preventing variances.",
            b: "Cost Reduction",
            bMeans:
              "Permanently lowering unit cost without reducing product quality (via R&D/value engineering).",
            whyDifferent:
              "Cost Control accepts existing standards; Cost Reduction challenges and beats existing standards!",
            examTip:
              "Cost Control = Past/Present maintenance; Cost Reduction = Future permanent savings!",
          },
          {
            a: "Explicit (Outlay) Cost",
            aMeans: "Actual cash outlay paid to outsiders (Wages, Rent, Raw Material).",
            b: "Implicit (Imputed / Opportunity) Cost",
            bMeans: "Notional cost of self-owned resources or benefit foregone.",
            whyDifferent:
              "Financial P&L records only Explicit costs; Managerial decisions require BOTH Explicit + Opportunity costs!",
            examTip: "Sunk cost is neither relevant nor an opportunity cost.",
          },
          {
            a: "Normal Loss (Process)",
            aMeans:
              "Unavoidable technological loss (evaporation, shrinkage); absorbed by good output.",
            b: "Abnormal Loss (Process)",
            bMeans:
              "Avoidable loss (machine breakdown, careless worker); transferred to Costing P&L.",
            whyDifferent:
              "Normal loss increases cost per good unit; Abnormal loss is valued at Normal Cost per unit and removed!",
            examTip: "Abnormal Gain = Output exceeded Normal Expectation!",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Practicals",
        items: [
          {
            id: "mba2u3-ex1",
            topic: "Complete Cost Sheet with WIP & FG",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "Direct Material ₹2,40,000; Direct Labor ₹1,60,000; Factory O/H 50% of Direct Labor; Op WIP ₹30,000, Cl WIP ₹20,000; Production Admin O/H ₹60,000; Units Produced 5,000; Opening FG Nil; Closing FG 1,000 units; Selling O/H ₹17 per unit sold. Find Total Cost of Sales.",
            options: ["₹5,08,000", "₹5,50,000", "₹4,96,000", "₹5,25,000"],
            correctIndex: 0,
            workingSteps: [
              "Prime Cost = 2,40,000 + 1,60,000 = ₹4,00,000.",
              "Factory O/H = 50% of 1,60,000 = ₹80,000; Net WIP = +30k − 20k = +₹10,000 ⇒ Works Cost = ₹4,90,000.",
              "COP = 4,90,000 + 60,000 = ₹5,50,000 for 5,000 units ⇒ COP/unit = ₹110/unit.",
              "Closing FG (1,000 u @ ₹110) = ₹1,10,000 ⇒ COGS (4,000 units sold) = 5,50,000 − 1,10,000 = ₹4,40,000.",
              "Selling O/H (4,000 sold × ₹17) = ₹68,000 ⇒ Total Cost of Sales = 4,40,000 + 68,000 = ₹5,08,000.",
            ],
            hinglishExplanation:
              "Prime 4L + Factory 80k + WIP 10k = Works 4.90L + Admin 60k = COP ₹5,50,000 (₹110/u). Closing FG 1,000u = ₹1,10,000 ⇒ COGS = 4,40,000 + Selling O/H (4,000×17 = 68k) = ₹5,08,000!",
          },
          {
            id: "mba2u3-ex2",
            topic: "Operating / Transport Costing (Composite Unit)",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "A 10-tonne capacity truck operates 25 days/month carrying full load 100 km outward and 60% load 100 km return. Total monthly operating cost is ₹4,00,000. Calculate Cost per Tonne-km.",
            options: [
              "₹10.00 / tonne-km",
              "₹8.00 / tonne-km",
              "₹12.50 / tonne-km",
              "₹16.00 / tonne-km",
            ],
            correctIndex: 0,
            workingSteps: [
              "Outward Tonne-km per day = 10 tonnes × 100 km = 1,000 tonne-km.",
              "Return Tonne-km per day = (60% of 10 tonnes = 6 tonnes) × 100 km = 600 tonne-km.",
              "Daily Total = 1,600 tonne-km ⇒ Monthly (25 days) = 1,600 × 25 = 40,000 tonne-km.",
              "Cost per Tonne-km = ₹4,00,000 ÷ 40,000 = ₹10.00 per tonne-km.",
            ],
            hinglishExplanation:
              "Outward (10 × 100 = 1,000) + Return (6 × 100 = 600) = 1,600 tonne-km/day × 25 days = 40,000 tonne-km. Cost = 4,00,000 ÷ 40,000 = ₹10.00!",
          },
          {
            id: "mba2u3-ex3",
            topic: "Process Costing Normal vs Abnormal Loss",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "Process A receives 2,000 kg @ ₹18,400 plus Conversion Cost ₹11,200. Normal Loss = 10% (scrap ₹4/kg). Actual Output = 1,750 kg. Find Cost of Abnormal Loss transferred to Costing P&L.",
            options: ["₹800", "₹750", "₹900", "₹600"],
            correctIndex: 0,
            workingSteps: [
              "Total Input Cost = 18,400 + 11,200 = ₹29,600.",
              "Normal Loss = 10% of 2,000 = 200 kg; Scrap Value = 200 × ₹4 = ₹800.",
              "Normal Output = 2,000 − 200 = 1,800 kg; Normal Cost/kg = (29,600 − 800) ÷ 1,800 = 28,800 ÷ 1,800 = ₹16.00/kg.",
              "Abnormal Loss = 1,800 − 1,750 = 50 kg × ₹16 = ₹800.",
            ],
            hinglishExplanation:
              "Normal Cost = Total Cost − Normal Scrap = (29,600 − 800) = 28,800 ÷ 1,800 Normal Output = ₹16/kg. Abnormal Loss (1,800 − 1,750 = 50 kg) × ₹16 = ₹800!",
          },
          {
            id: "mba2u3-ex4",
            topic: "Contract Costing Notional Profit Transfer",
            difficulty: "Tricky",
            questionType: "Practical Problem",
            question:
              "Contract Price ₹20,00,000; Work Certified ₹12,00,000; Cash Received ₹9,00,000; Notional Profit ₹2,40,000. How much profit should be credited to Profit & Loss A/c?",
            options: ["₹1,20,000", "₹1,60,000", "₹60,000", "₹2,40,000"],
            correctIndex: 0,
            workingSteps: [
              "% Completed = (Work Certified 12,00,000 ÷ Contract Price 20,00,000) × 100 = 60% (lies in 50% to <90% slab).",
              "Formula = (2/3) × Notional Profit × (Cash Received ÷ Work Certified).",
              "P&L Profit = (2/3) × 2,40,000 × (9,00,000 ÷ 12,00,000) = 1,60,000 × 0.75 = ₹1,20,000 (Remaining ₹1,20,000 kept in WIP Reserve).",
            ],
            hinglishExplanation:
              "60% work complete matlab 2/3 formula lagega: (2/3) × 2,40,000 × (9L / 12L) = ₹1,20,000 P&L Cr. aur baaki ₹1,20,000 Reserve!",
          },
        ],
      },
    ],
  },
];
