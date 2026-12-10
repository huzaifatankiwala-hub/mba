import type { StudyChapter } from "@/data/accounting-types";

export const mbaMod3Chapters: StudyChapter[] = [
  {
    id: "mba3u1-management-accounting-cvp",
    badge: "M3.1",
    group: "mba-mod3",
    moduleLabel: "Module III · Management Accounting & Break-Even (CVP)",
    title: "Management Accounting & Break-Even (CVP, Marginal vs Absorption, MOS & Angle θ)",
    marksWeightage: "Module III · 14–18 Marks",
    updateNote:
      "Covers MBA Module III Unit 1 verbatim: Management Accounting Scope, Nature & Functions; Marginal vs Absorption Costing, CVP Analysis, P/V Ratio, Contribution & Uses, Break-Even Point, Margin of Safety & Angle of Incidence.",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "mba-cvp-breakeven",
    diagramIds: ["mba-cvp-breakeven"],
    workingNotesBlueprint: {
      title: "MBA Exam Blueprint · CVP, P/V & Marginal Reconciliation",
      subtitle:
        "CVP ke har numerical mein pehle 3 baseline figures nikaal lo: Contribution per unit (S − VC), P/V Ratio (C/S × 100), aur Fixed Cost — iske baad BEP, MOS aur Target Profit 30 seconds mein nikal aate hain!",
      items: [
        {
          wnLabel: "W.N. 1 · Two-Period Shortcut (P/V & Fixed Cost)",
          topic: "When 2 Years' Sales & Profit Are Given",
          howToMake:
            "P/V Ratio = (Change in Profit ÷ Change in Sales) × 100. Phir kisi bhi ek period se Contribution = Sales × P/V Ratio, aur Fixed Cost = Contribution − Profit!",
          icaiPreference:
            "Step-by-step Formula + Substitution + Final Unit (₹ / Units / %) zaroor likho.",
        },
        {
          wnLabel: "W.N. 2 · Marginal vs Absorption Profit Bridge",
          topic: "Fixed Production Overhead in Stock",
          howToMake:
            "Absorption Profit − Marginal Profit = (Closing Stock Units − Opening Stock Units) × Fixed Production O/H per unit.",
          icaiPreference:
            "Closing Stock > Opening Stock ⇒ Absorption Profit HIGHER (fixed O/H stock mein carry forward ho jaata hai!).",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Handwritten Formats",
        items: [
          {
            id: "mba3u1-f1-marginal-vs-absorption",
            topic: "Marginal Costing vs Absorption Costing",
            name: "Profit Statement & Reconciliation: Marginal Costing vs Absorption Costing",
            chartId: "mba-cvp-chart",
            formatSpec: {
              kind: "matrix",
              entityHeader:
                "Produced 12,000 u · Sold 10,000 u @ ₹100 · VC ₹50/u · Fixed Prod O/H ₹2,40,000 (₹20/u)",
              title: "MARGINAL vs ABSORPTION COSTING PROFIT RECONCILIATION",
              periodHeader:
                "Closing Stock = 2,000 Units (Opening Stock Nil) · Selling Fixed ₹60,000",
              headers: [
                "Particulars",
                "Marginal Costing (₹)",
                "Absorption Costing (₹)",
                "Difference Reason",
              ],
              rows: [
                ["Sales Revenue (10,000 u × ₹100)", "10,00,000", "10,00,000", "Identical Sales"],
                [
                  "Less: Variable Prod. Cost (12,000 u × ₹50)",
                  "(6,00,000)",
                  "(6,00,000)",
                  "Identical Variable Prod Cost",
                ],
                [
                  "Less: Fixed Prod. O/H Absorbed (12,000 u × ₹20)",
                  "— (Period Cost)",
                  "(2,40,000)",
                  "Included in Stock Valuation under Absorption",
                ],
                [
                  "Cost of Production (12,000 u)",
                  "6,00,000 (₹50/u)",
                  "8,40,000 (₹70/u)",
                  "₹20/u Fixed O/H difference",
                ],
                [
                  "Less: Closing Stock (2,000 u)",
                  "(1,00,000) [@ ₹50]",
                  "(1,40,000) [@ ₹70]",
                  "+₹40,000 higher stock under Absorption!",
                ],
                ["Cost of Goods Sold (10,000 u)", "5,00,000", "7,00,000", "—"],
                ["CONTRIBUTION / GROSS PROFIT", "5,00,000", "3,00,000", "—"],
                [
                  "Less: Total Fixed Overheads (Prod ₹2.40L + Sell ₹60k)",
                  "(3,00,000)",
                  "(60,000 Sell only)",
                  "Prod ₹2.40L already inside COGS",
                ],
                [
                  "NET OPERATING PROFIT",
                  "2,00,000",
                  "2,40,000",
                  "+₹40,000 = 2,000 Cl Stock × ₹20/u!",
                ],
              ],
              numericCols: [1, 2],
              hasTotalRow: true,
            },
            decoders: [
              {
                symbolOrLine: "Difference = ₹40,000 (2,000 u × ₹20 Fixed O/H)",
                fullTitle: "Inventory Fixed Cost Deferral",
                side: "Rule",
                meaning:
                  "Absorption Costing Closing Stock ko ₹70/u par value karta hai (VC ₹50 + Fixed ₹20), isliye 2,000 unsold units ka ₹40,000 Fixed Cost next year chala jaata hai aur current Profit ₹40,000 zyada aata hai!",
                whyDrOrCr:
                  "Marginal Costing poore ₹2,40,000 Fixed O/H ko isi saal charge karta hai (Conservatism!).",
                howDerived: "(Closing Stock − Opening Stock) × Fixed Prod O/H per unit.",
              },
            ],
            hinglishOrigin:
              "Absorption Costing mein manager unsold stock badha kar profit artificial boost kar sakta hai — isliye internal decisions ke liye Marginal Costing (Contribution = Sales − VC) hi king hai!",
            whenToUse: "Marginal vs Absorption numerical & reconciliation.",
            workedExample:
              "Closing Stock 2,000 > Opening 0 ⇒ Absorption Profit (₹2.40L) − Marginal Profit (₹2.00L) = +₹40,000.",
          },
          {
            id: "mba3u1-f2-cvp-statement",
            topic: "CVP, BEP, Margin of Safety & Angle of Incidence",
            name: "Handwritten CVP Income Statement & Key Decision Indicators",
            chartId: "mba-cvp-chart",
            formatSpec: {
              kind: "statement",
              entityHeader:
                "Delta Appliances Pvt Ltd (Selling Price ₹200/u · VC ₹120/u · Fixed Cost ₹4,00,000)",
              title: "CVP / MARGINAL COSTING ANALYSIS STATEMENT",
              periodHeader: "Actual Sales = 8,000 Units (₹16,00,000)",
              headers: ["CVP Metric / Line", "Formula Applied", "Result (₹ / Units)"],
              rows: [
                {
                  particulars: "Sales Revenue (8,000 × ₹200)",
                  innerCol: "100%",
                  outerCol: "16,00,000",
                },
                {
                  particulars: "Less: Variable Cost (8,000 × ₹120)",
                  innerCol: "60%",
                  outerCol: "(9,60,000)",
                },
                {
                  particulars: "TOTAL CONTRIBUTION (C = ₹80/unit)",
                  innerCol: "P/V = 40%",
                  outerCol: "6,40,000",
                  isSubTotal: true,
                },
                {
                  particulars: "Less: Total Fixed Cost (incl. ₹80,000 Dep.)",
                  innerCol: "",
                  outerCol: "(4,00,000)",
                },
                {
                  particulars: "NET PROFIT (P)",
                  innerCol: "15% of Sales",
                  outerCol: "2,40,000",
                  isTotal: true,
                },
                {
                  particulars: "1. Break-Even Point (Units & ₹)",
                  innerCol: "4L ÷ ₹80 | 4L ÷ 40%",
                  outerCol: "5,000 u (₹10,00,000)",
                },
                {
                  particulars: "2. Cash Break-Even Point (Excl. Dep ₹80k)",
                  innerCol: "(4L − 80k) ÷ ₹80",
                  outerCol: "4,000 u (₹8,00,000)",
                },
                {
                  particulars: "3. Margin of Safety (MOS = Actual − BEP)",
                  innerCol: "2,40,000 ÷ 40%",
                  outerCol: "3,000 u (₹6,00,000)",
                },
                {
                  particulars: "4. Angle of Incidence (θ at BEP)",
                  innerCol: "High P/V = Wide θ",
                  outerCol: "Strong Profit Slope!",
                },
              ],
            },
            decoders: [
              {
                symbolOrLine: "Angle of Incidence (θ)",
                fullTitle: "Slope Gap Between Sales & Total Cost",
                side: "Rule",
                meaning:
                  "Break-Even graph mein jahan Sales line aur Total Cost line cut karein, uske aage ka angle = Angle of Incidence (θ). Jitna BADA θ, utna HIGH P/V Ratio aur fast profit growth!",
                whyDrOrCr: "Bada θ + Bada Margin of Safety = Monopoly/Super-profitable business!",
                howDerived: "Directly governed by Contribution Margin (P/V Ratio).",
              },
            ],
            hinglishOrigin:
              "CVP Analysis manager ka dashboard hai: kitne units par loss khatam hoga (BEP), kitna cushion bacha hai (MOS), aur har extra ₹100 ki sale par kitna profit badhega (P/V Ratio)!",
            whenToUse: "Break-even, target profit, shutdown, make/buy & product-mix problems.",
            workedExample:
              "Profit = MOS × P/V Ratio ⇒ ₹6,00,000 × 40% = ₹2,40,000 (Instant verification!).",
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules",
        items: [
          {
            id: "mba3u1-r1-key-factor-ranking",
            title: "Limiting / Key Factor Ranking Rule (Using Contribution)",
            mode: "golden-rule",
            timeSaved: "45 sec",
            problemType: "Allocating scarce machine hours, raw material, or labor",
            ruleChain: [
              "Find Limiting Resource",
              "Contrib per Unit of Key Factor",
              "Rank Highest First",
            ],
            stepByStep: [
              "Kabhi bhi 'Profit per unit' ya 'Contribution per unit' dekh kar decide mat karo jab Machine Hours ya Raw Material LIMITED ho!",
              "Hamesha calculate karo: Contribution per Key Factor = Contribution per unit ÷ Units of Limiting Factor used per product.",
              "Sabse zyada Contribution per Machine Hour / kg dene wale product ko pehle max demand tak banao!",
            ],
            workedExample:
              "Product A: Contrib ₹60 (needs 2 hrs = ₹30/hr); Product B: Contrib ₹45 (needs 1 hr = ₹45/hr) ⇒ Rank B #1!",
          },
          {
            id: "mba3u1-r2-confuse-mat-hona",
            title: "Confuse Mat Hona: Cash BEP, Fixed Cost Impact on P/V & Angle of Incidence!",
            mode: "working-shortcut",
            timeSaved: "Exam Trap",
            problemType: "Avoiding wrong directional logic in CVP MCQs",
            ruleChain: [
              "Fixed Cost ≠ P/V Ratio!",
              "P/V ↑ when Selling Price ↑ or VC ↓",
              "Shut-Down ≠ Ignore Avoidable FC",
            ],
            stepByStep: [
              "TRAP 1: Agar Fixed Cost badhe ya ghate, toh BEP badlega par **P/V Ratio bilkul NAHIN badalta**! (P/V sirf Selling Price aur Variable Cost par depend karta hai!)",
              "TRAP 2: Indifference Point (2 Cost Plans equal) = Difference in Fixed Costs ÷ Difference in Variable Cost per unit!",
              "TRAP 3: Cash BEP mein Non-Cash Fixed Costs (Depreciation, Amortisation) minus karte hain; lekin Total BEP mein full Fixed Cost aata hai!",
            ],
            workedExample:
              "Selling Price +20% and VC unchanged: Contribution rises dramatically → P/V Ratio rises & BEP drops!",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory",
        items: [
          {
            id: "mba3u1-t1-mgmt-acct-scope",
            topic: "Management Accounting: Scope, Nature, Functions & Contribution Uses",
            hinglishExplanation:
              "Financial Accounting past dikhata hai; Cost Accounting unit cost batata hai; aur Management Accounting dono + budgets + ratios + forecasts milakar CEO ko FUTURE decisions lene mein madad karta hai!",
            englishDefinition:
              "Management Accounting is the presentation of financial, cost, and statistical information specifically structured to assist management in planning, controlling operations, evaluating alternatives, and formulating strategic policies.",
            keywords: [
              "Forward-Looking",
              "Decision-Centric",
              "Optional (Not Statutory)",
              "CVP",
              "Contribution",
            ],
            propertiesOrRules: [
              {
                label: "Nature & Scope",
                text: "Combines Financial Accounting, Cost Accounting, Budgeting, Standard Costing, Statistical Tools & Tax Planning; selective & future-oriented.",
              },
              {
                label: "Uses of Contribution",
                text: "(1) Fix selling prices in recession, (2) Accept/Reject special bulk orders, (3) Make vs Buy component, (4) Optimum Product Mix with Key Factor, (5) Close/Continue Plant (Shut-down point).",
              },
            ],
            example:
              "During a slump, exporting at ₹95/unit when VC is ₹75/unit contributes ₹20/unit toward recovering sunk fixed overheads!",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "Marginal Costing",
            aMeans: "Values stock strictly at Variable Cost; treats Fixed Prod O/H as Period Cost.",
            b: "Absorption Costing",
            bMeans:
              "Values stock at Full Prod Cost (VC + Fixed Prod O/H); defers Fixed O/H in Closing Stock.",
            whyDifferent:
              "When Production > Sales, Absorption shows HIGHER profit; when Production = Sales, profits are EQUAL!",
            examTip:
              "Marginal Costing is used for internal CVP decisions; Absorption (AS 2) is mandatory for external Balance Sheet!",
          },
          {
            a: "Break-Even Point (BEP)",
            aMeans:
              "Sales level where Total Revenue = Total Cost (Contribution = Fixed Cost, Profit = 0).",
            b: "Margin of Safety (MOS)",
            bMeans: "Excess of Actual Sales over Break-Even Sales (Profit ÷ P/V Ratio).",
            whyDifferent:
              "BEP marks survival line; MOS measures cushion before business enters losses if sales drop!",
            examTip:
              "High MOS means business can absorb a steep demand slump without losing money.",
          },
          {
            a: "Contribution (S − V)",
            aMeans: "Sales minus Variable Cost — pays Fixed Cost first, then becomes Profit.",
            b: "Gross Profit / Net Profit",
            bMeans: "Profit after deducting Fixed Production O/H (GP) or All Fixed Costs (NP).",
            whyDifferent:
              "Contribution doesn't get distorted by arbitrary Fixed Overhead apportionment.",
            examTip:
              "Always maximize Contribution (or Contribution per Key Factor), NOT Net Profit %!",
          },
          {
            a: "Angle of Incidence (θ)",
            aMeans: "Angle formed between Sales line & Total Cost line intersecting at BEP.",
            b: "P/V Ratio",
            bMeans: "Contribution ÷ Sales × 100 — numeric slope difference rate.",
            whyDifferent:
              "Angle of Incidence is the visual geometric expression of P/V Ratio on the Break-Even chart!",
            examTip: "Wider θ = Higher P/V Ratio = High profitability above BEP!",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Practicals",
        items: [
          {
            id: "mba3u1-ex1",
            topic: "Two-Period CVP Analysis (P/V, FC, BEP, Target Sales)",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "2025: Sales ₹4,00,000, Profit ₹20,000. 2026: Sales ₹6,00,000, Profit ₹70,000. Calculate Fixed Cost and Break-Even Sales (₹).",
            options: [
              "Fixed Cost ₹80,000 | BEP ₹3,20,000",
              "Fixed Cost ₹1,00,000 | BEP ₹4,00,000",
              "Fixed Cost ₹80,000 | BEP ₹2,80,000",
              "Fixed Cost ₹60,000 | BEP ₹2,40,000",
            ],
            correctIndex: 0,
            workingSteps: [
              "P/V Ratio = (ΔProfit ÷ ΔSales) × 100 = (50,000 ÷ 2,00,000) × 100 = 25%.",
              "In 2025: Contribution = 25% of 4,00,000 = ₹1,00,000.",
              "Fixed Cost = Contribution − Profit = 1,00,000 − 20,000 = ₹80,000.",
              "Break-Even Sales = FC ÷ P/V = 80,000 ÷ 25% = ₹3,20,000.",
            ],
            hinglishExplanation:
              "Do periods ka data dekh kar pehle P/V = ΔProfit/ΔSales = 50k/2L = 25% nikaalo. 2025 Contrib (1L) − Profit (20k) = FC ₹80,000 ⇒ BEP = 80k / 0.25 = ₹3,20,000!",
          },
          {
            id: "mba3u1-ex2",
            topic: "Target After-Tax Profit Sales",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "Selling Price ₹50/unit; Variable Cost ₹30/unit; Fixed Cost ₹1,80,000; Corporate Tax Rate 40%. How many units must be sold to earn ₹72,000 Profit AFTER Tax?",
            options: ["15,000 units", "12,600 units", "14,000 units", "18,000 units"],
            correctIndex: 0,
            workingSteps: [
              "Required Pre-Tax Profit = Post-Tax Profit ÷ (1 − t) = 72,000 ÷ (1 − 0.40) = ₹1,20,000.",
              "Contribution per unit = 50 − 30 = ₹20/unit.",
              "Required Units = (FC + Pre-Tax Profit) ÷ Contrib/u = (1,80,000 + 1,20,000) ÷ 20 = 3,00,000 ÷ 20 = 15,000 units.",
            ],
            hinglishExplanation:
              "Trap Alert: Tax 40% ho toh Post-Tax 72,000 ko pehle (1 − 0.40) se divide karke Pre-Tax ₹1,20,000 banao! Ab (1,80,000 + 1,20,000) ÷ 20 = 15,000 units!",
          },
          {
            id: "mba3u1-ex3",
            topic: "Margin of Safety Shortcut",
            difficulty: "Basic",
            questionType: "Practical Problem",
            question:
              "A company has Fixed Costs ₹1,20,000, Variable Cost Ratio 70%, and Margin of Safety ₹2,00,000. Calculate Actual Sales and Net Profit.",
            options: [
              "Actual Sales ₹6,00,000 | Profit ₹60,000",
              "Actual Sales ₹4,00,000 | Profit ₹1,40,000",
              "Actual Sales ₹6,00,000 | Profit ₹1,40,000",
              "Actual Sales ₹5,00,000 | Profit ₹60,000",
            ],
            correctIndex: 0,
            workingSteps: [
              "P/V Ratio = 100% − VC% = 100% − 70% = 30%.",
              "BEP Sales = FC ÷ P/V = 1,20,000 ÷ 30% = ₹4,00,000.",
              "Actual Sales = BEP Sales + MOS = 4,00,000 + 2,00,000 = ₹6,00,000.",
              "Net Profit = MOS × P/V Ratio = 2,00,000 × 30% = ₹60,000.",
            ],
            hinglishExplanation:
              "BEP = 1.20L / 0.30 = 4L + MOS 2L = ₹6,00,000 Actual Sales. Aur Profit sidha MOS × P/V = 2L × 30% = ₹60,000!",
          },
          {
            id: "mba3u1-ex4",
            topic: "Marginal vs Absorption Reconciliation",
            difficulty: "Tricky",
            questionType: "Practical Problem",
            question:
              "Opening FG Stock 500 units; Closing FG Stock 1,200 units; Fixed Production Overhead absorption rate ₹25/unit. If Marginal Costing Profit is ₹3,10,000, find Absorption Costing Profit.",
            options: ["₹3,27,500", "₹2,92,500", "₹3,40,000", "₹3,10,000"],
            correctIndex: 0,
            workingSteps: [
              "Increase in Stock = Closing (1,200) − Opening (500) = +700 units.",
              "Fixed O/H deferred in higher Closing Stock = 700 × ₹25 = +₹17,500.",
              "Absorption Profit = Marginal Profit (3,10,000) + 17,500 = ₹3,27,500.",
            ],
            hinglishExplanation:
              "Stock 700 units badha hai ⇒ 700 × ₹25 = ₹17,500 Fixed O/H Closing Stock mein freeze ho gaya ⇒ Absorption Profit = 3,10,000 + 17,500 = ₹3,27,500!",
          },
        ],
      },
    ],
  },
  {
    id: "mba3u2-budgeting-zbb",
    badge: "M3.2",
    group: "mba-mod3",
    moduleLabel: "Module III · Budgeting & Zero Base Budgeting",
    title: "Budgetary Control: Cash Budget, Sales/Master Budget, Flexible Budget & ZBB",
    marksWeightage: "Module III · 12–16 Marks",
    updateNote:
      "Covers MBA Module III Unit 2 verbatim: Concept of Budget, Budgeting & Budgetary Control, Types of Budgets, Static vs Flexible Budgeting, Preparation of Cash Budget, Sales Budget & Master Budget, Advantages & Limitations, and Zero Base Budgeting (ZBB).",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "mba-budget-hierarchy",
    diagramIds: ["mba-budget-hierarchy"],
    workingNotesBlueprint: {
      title: "MBA Exam Blueprint · Cash & Flexible Budget Working Notes",
      subtitle:
        "Cash Budget mein sabse zyada marks 'W.N. 1: Schedule of Cash Collection from Debtors' aur 'W.N. 2: Payment to Creditors' ke lag calculation par milte hain!",
      items: [
        {
          wnLabel: "W.N. 1 · Debtors Credit Lag Grid",
          topic: "Cash Collection Timing",
          howToMake:
            "Month-wise row banakar Cash Sales vs Credit Sales alag karo, phir har Credit Sale ko month-of-receipt columns (April, May, June) mein split karo!",
          icaiPreference:
            "Discount on prompt payment aur Bad debts deduct karke NET cash collection likho.",
        },
        {
          wnLabel: "W.N. 2 · Semi-Variable Overhead Segregation",
          topic: "High-Low Split for Flexible Budget",
          howToMake:
            "VC per unit = (High Level Cost − Low Level Cost) ÷ (High Units − Low Units); Fixed Portion = Total Cost − (Units × VC/u). Phir new capacity (e.g. 80%) par Fixed + (80% Units × VC/u) lagao!",
          icaiPreference:
            "Har cost line ko explicitly 3 sections mein group karo: (A) Variable, (B) Semi-Variable, (C) Fixed!",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Handwritten Formats",
        items: [
          {
            id: "mba3u2-f1-cash-budget",
            topic: "Cash Budget (Receipts & Payments)",
            name: "Handwritten 3-Month Cash Budget Format (With Debtors Lag & Minimum Cash)",
            chartId: "mba-budget-chart",
            formatSpec: {
              kind: "matrix",
              entityHeader: "Narmada Traders Ltd. (Min. Cash Required ₹25,000)",
              title: "CASH BUDGET FOR APRIL – JUNE 2026 (RECEIPTS & PAYMENTS)",
              periodHeader:
                "Cash Sales 20% | Credit Sales 80% (50% 1m lag, 50% 2m lag) | Depreciation EXCLUDED!",
              headers: ["Particulars (Cash Flow Only)", "April (₹)", "May (₹)", "June (₹)"],
              rows: [
                ["Opening Cash Balance", "30,000", "45,000", "25,000"],
                ["ADD: CASH RECEIPTS:", "", "", ""],
                ["   Cash Sales (20% of Monthly Sales)", "40,000", "50,000", "60,000"],
                [
                  "   Collection from Debtors (W.N. 1 Lag Grid)",
                  "1,20,000",
                  "1,40,000",
                  "1,80,000",
                ],
                ["   Dividend / Machine Sale Receipt", "—", "—", "25,000"],
                ["TOTAL CASH AVAILABLE (A)", "1,90,000", "2,35,000", "2,90,000"],
                ["LESS: CASH PAYMENTS:", "", "", ""],
                ["   Payment to Creditors (1 Month Lag)", "95,000", "1,10,000", "1,25,000"],
                ["   Wages & Overheads (Excl. Dep ₹15,000!)", "50,000", "60,000", "65,000"],
                ["   Tax Instalment / Capex Paid", "—", "60,000", "—"],
                ["TOTAL PAYMENTS (B)", "1,45,000", "2,30,000", "1,90,000"],
                ["Surplus / (Deficit) (A − B)", "45,000", "5,000", "1,00,000"],
                [
                  "Bank Overdraft Borrowed / (Repaid) to Keep ₹25k",
                  "—",
                  "+20,000 Borrow",
                  "(20,000) Repay",
                ],
                ["CLOSING CASH BALANCE", "45,000", "25,000", "80,000"],
              ],
              numericCols: [1, 2, 3],
              hasTotalRow: true,
            },
            decoders: [
              {
                symbolOrLine: "May Borrowing ₹20,000 to Maintain ₹25,000 Floor",
                fullTitle: "Minimum Cash Balance Treasury Rule",
                side: "Rule",
                meaning:
                  "May end mein A − B sirf ₹5,000 bacha jabki minimum cash policy ₹25,000 hai — isliye ₹20,000 short-term overdraft borrow karke Closing ₹25,000 rakha!",
                whyDrOrCr:
                  "June mein ₹1,00,000 surplus aane par ₹20,000 Bank OD turant repay ho gaya!",
                howDerived:
                  "Required Min Cash ₹25,000 − Pre-Financing Cash ₹5,000 = ₹20,000 Borrow.",
              },
            ],
            hinglishOrigin:
              "Cash Budget business ka oxygen cylinder hai: Profitable companies bhi sirf timing mismatch (Suppliers ko cash aaj dena, Customers se 60 din baad milna) ki wajah se band ho jaati hain!",
            whenToUse: "Monthly/quarterly cash forecasting and overdraft planning.",
            workedExample:
              "April End ₹45k → May Start ₹45k + Receipts ₹190k − Payments ₹230k = ₹5k → Borrow ₹20k → May End ₹25k.",
          },
          {
            id: "mba3u2-f2-flexible-budget",
            topic: "Static vs Flexible Budget & Master Budget",
            name: "Handwritten Flexible Budget (60% · 80% · 100% Capacity) & Sales/Master Link",
            chartId: "mba-budget-chart",
            formatSpec: {
              kind: "matrix",
              entityHeader: "Indus Engineering Works (100% Capacity = 10,000 Units)",
              title: "FLEXIBLE BUDGET AT 60%, 80% & 100% CAPACITY LEVELS",
              periodHeader: "Segregating Variable, Semi-Variable & Fixed Costs",
              headers: ["Cost Element", "60% (6,000 u)", "80% (8,000 u)", "100% (10,000 u)"],
              rows: [
                ["A. VARIABLE COSTS (₹60/unit total):", "", "", ""],
                [
                  "   Direct Materials (₹35/u) + Direct Labor (₹25/u)",
                  "3,60,000",
                  "4,80,000",
                  "6,00,000",
                ],
                ["B. SEMI-VARIABLE OVERHEADS (W.N. High-Low):", "", "", ""],
                [
                  "   Power & Repairs (₹20k Fixed + ₹5/unit Variable)",
                  "50,000",
                  "60,000",
                  "70,000",
                ],
                ["C. FIXED OVERHEADS (Constant across capacities):", "", "", ""],
                [
                  "   Factory Rent, Depreciation & Staff Salaries",
                  "1,50,000",
                  "1,50,000",
                  "1,50,000",
                ],
                ["TOTAL COST (A + B + C)", "5,60,000", "6,90,000", "8,20,000"],
                ["Cost Per Unit (Total Cost ÷ Units)", "₹93.33", "₹86.25", "₹82.00"],
              ],
              numericCols: [1, 2, 3],
              hasTotalRow: true,
            },
            decoders: [
              {
                symbolOrLine: "Cost/unit Drops ₹93.33 → ₹82.00",
                fullTitle: "Economies of Fixed Cost Spreading",
                side: "Rule",
                meaning:
                  "Volume badhne par Variable cost ₹60/u aur Semi-Var ka ₹5/u same rehta hai, par ₹1,70,000 Fixed Cost zyada units par bat jaane se unit cost ghatta hai!",
                whyDrOrCr:
                  "Static Budget (sirf 100% par bana) agar actual 60% output se compare karoge toh unfair false variance aayega!",
                howDerived:
                  "High-Low Split: (70k − 50k) ÷ (10,000 − 6,000) = ₹5/u VC ⇒ Fixed = 70k − 50k = ₹20,000.",
              },
            ],
            hinglishOrigin:
              "Static Budget ek rigid ruler hai — agar aapne 10,000 units ka budget banaya aur market downturn mein 6,000 units banaye, toh Flexible Budget 6,000 units ka fair benchmark deta hai!",
            whenToUse:
              "Performance appraisal under fluctuating output + Master Budget preparation.",
            workedExample:
              "At 80% (8,000 u): Variable 4,80,000 + Semi-Var (20k + 40k = 60k) + Fixed 1,50,000 = ₹6,90,000.",
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules",
        items: [
          {
            id: "mba3u2-r1-zbb-steps",
            title: "Zero Base Budgeting (ZBB) 4-Step Procedure",
            mode: "golden-rule",
            timeSaved: "30 sec",
            problemType: "Comparing ZBB vs Traditional Incremental Budgeting",
            ruleChain: [
              "Zero Base (₹0)",
              "Decision Units",
              "Decision Packages",
              "Cost-Benefit Ranking",
            ],
            stepByStep: [
              "Step 1: Har department ke budget ko pichhle saal + 10% maan-ne ke bajay **ZERO (₹0)** se shuru karo.",
              "Step 2: Discrete programs/activities ko **Decision Units** mein define karo.",
              "Step 3: Har unit ke liye Minimum, Current aur Incremental effort ke **Decision Packages** banao.",
              "Step 4: Cost-Benefit ranking ke hisaab se top packages ko scarce funds allocate karo!",
            ],
            workedExample:
              "Marketing must justify ₹20L ad spend from scratch via expected ROI rather than saying 'Last year was ₹18L'!",
          },
          {
            id: "mba3u2-r2-confuse-mat-hona",
            title:
              "Confuse Mat Hona: Budget vs Forecast, Master Budget vs Sales Budget & Cash Exclusions!",
            mode: "working-shortcut",
            timeSaved: "Exam Trap",
            problemType: "Avoiding budgeting theory & Cash Budget numerical pitfalls",
            ruleChain: [
              "Budget = Plan + Target (Control)",
              "Cash Budget = No Dep / No Provisions!",
              "Master = Summary P&L + B/S",
            ],
            stepByStep: [
              "TRAP 1 (Depreciation in Cash Budget): Cash Budget mein Depreciation, Bad Debts Provision, Amortization ya Goodwill write-off KABHI NAHIN aata kyunki cash bahar nahin jaata! (Wait: agar 'Overheads including Depreciation ₹5,000' diya ho, toh ₹5,000 minus karke daalo!)",
              "TRAP 2 (Sales Budget vs Master Budget): Sales Budget Functional budgets ka starting point (Principal Budget Factor) hai; Master Budget sabhi Functional + Cash budgets ka final consolidated summary (Budgeted P&L + Budgeted Balance Sheet) hota hai!",
              "TRAP 3 (Advantages vs Limitations): Budgeting coordinates & controls, par agar rigid/bureaucratic ho jaaye toh managers 'budgetary slack' (fake low targets) create karne lagte hain!",
            ],
            workedExample:
              "Factory Overheads ₹45,000 (includes Depreciation ₹8,000) ⇒ Cash Budget outflow = ₹37,000 only!",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory",
        items: [
          {
            id: "mba3u2-t1-budget-control-types",
            topic: "Budget, Budgeting, Budgetary Control: Types, Advantages & Limitations",
            hinglishExplanation:
              "Budget ek numeric map hai, Budgeting us map ko banane ka process hai, aur Budgetary Control driving ke waqt actual path ko map se compare karke steering ghumaane ka system hai!",
            englishDefinition:
              "A Budget is a quantitative plan expressed in monetary or physical units for a definite future period; Budgeting is the process of formulating budgets; Budgetary Control is the continuous comparison of actual results with budgets to trigger corrective action or policy revision.",
            keywords: [
              "Principal Budget Factor",
              "Functional Budgets",
              "Master Budget",
              "Static vs Flexible",
              "ZBB",
              "Budgetary Slack",
            ],
            propertiesOrRules: [
              {
                label: "Classification",
                text: "By Function (Sales, Production, Purchase, Cash, Capex, Master); By Flexibility (Fixed/Static vs Flexible); By Period (Long-term, Short-term, Rolling).",
              },
              {
                label: "Advantages",
                text: "Goal clarity, inter-department coordination, Management by Exception, working capital discipline.",
              },
              {
                label: "Limitations",
                text: "Time-consuming & expensive; rigidity under volatile inflation; departmental sandbagging (budgetary slack); ignores non-financial morale.",
              },
            ],
            example:
              "Rolling Budget continuously adds a new quarter as the current quarter closes, keeping a live 12-month horizon.",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "Static (Fixed) Budget",
            aMeans:
              "Prepared for a single fixed level of activity (e.g. 100% capacity); never adjusted for actual volume.",
            b: "Flexible Budget",
            bMeans:
              "Prepared for multiple capacity levels (60%, 80%, 100%) by separating Fixed & Variable costs.",
            whyDifferent:
              "Flexible Budget gives an apples-to-apples performance benchmark when actual volume differs from plan.",
            examTip:
              "Never use a Static Budget to judge a Factory Manager if Sales demand dropped by 25%!",
          },
          {
            a: "Traditional (Incremental) Budgeting",
            aMeans: "Takes prior year's budget as base and adds % inflation/growth.",
            b: "Zero Base Budgeting (ZBB)",
            bMeans:
              "Starts every budget cycle from ₹0; every rupee must be freshly justified via cost-benefit ranking.",
            whyDifferent:
              "Traditional perpetuates past inefficiencies; ZBB eliminates redundant overhead.",
            examTip: "ZBB was pioneered by Peter Pyhrr at Texas Instruments in 1969.",
          },
          {
            a: "Sales Budget",
            aMeans:
              "Forecast of expected unit sales and revenue across regions/products (usually Key Factor).",
            b: "Master Budget",
            bMeans:
              "Consolidated executive summary integrating ALL operational, Cash & Capex budgets into Budgeted P&L & Balance Sheet.",
            whyDifferent:
              "Sales Budget is the starting input; Master Budget is the final corporate destination.",
            examTip: "Board of Directors approves the Master Budget.",
          },
          {
            a: "Budget",
            aMeans:
              "Approved actionable financial plan carrying management accountability and control targets.",
            b: "Forecast",
            bMeans:
              "Passive prediction of probable future events (e.g., GDP or market demand) without control enforcement.",
            whyDifferent:
              "Forecasting precedes budgeting, but a Budget imposes commitment and variance responsibility.",
            examTip: "Forecast = Prediction; Budget = Plan + Commitment!",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Practicals",
        items: [
          {
            id: "mba3u2-ex1",
            topic: "Cash Budget Debtors Collection Lag",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "Total Sales: Jan ₹2,00,000, Feb ₹2,50,000, Mar ₹3,00,000. Cash Sales are 20% of Total Sales. Of Credit Sales, 50% is collected in the month of sale, 30% in the next month, and 20% in the second month. Find Total Cash Receipts in March.",
            options: ["₹2,72,000", "₹2,52,000", "₹2,60,000", "₹2,84,000"],
            correctIndex: 0,
            workingSteps: [
              "Split Credit Sales (80% of Total): Jan = ₹1,60,000 | Feb = ₹2,00,000 | Mar = ₹2,40,000.",
              "March Cash Sales = 20% of ₹3,00,000 = ₹60,000.",
              "March Collections from Credit Sales: 50% of Mar (1,20,000) + 30% of Feb (60,000) + 20% of Jan (32,000) = ₹2,12,000.",
              "Total March Cash Receipts = 60,000 + 2,12,000 = ₹2,72,000.",
            ],
            hinglishExplanation:
              "Pehle 20% Cash Sales alag karo (Jan Cr = 1.6L, Feb Cr = 2L, Mar Cr = 2.4L). March mein aaya: Cash 60k + 50%×2.4L (120k) + 30%×2L (60k) + 20%×1.6L (32k) = ₹2,72,000!",
          },
          {
            id: "mba3u2-ex2",
            topic: "Flexible Budget High-Low Split",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "At 60% capacity (6,000 units), Semi-Variable Maintenance Cost is ₹72,000; at 90% capacity (9,000 units), it is ₹96,000. What will be Maintenance Cost at 80% capacity (8,000 units)?",
            options: ["₹88,000", "₹85,333", "₹90,000", "₹84,000"],
            correctIndex: 0,
            workingSteps: [
              "Variable Cost per unit = ΔCost ÷ ΔUnits = (96,000 − 72,000) ÷ (9,000 − 6,000) = 24,000 ÷ 3,000 = ₹8/unit.",
              "Fixed Cost portion = Total at 60% − (6,000 × ₹8) = 72,000 − 48,000 = ₹24,000.",
              "At 80% (8,000 units): Total = Fixed (24,000) + Variable (8,000 × 8 = 64,000) = ₹88,000.",
            ],
            hinglishExplanation:
              "High-Low method se pehle VC/unit = (96k − 72k) / (9k − 6k) = ₹8/u nikaalo ⇒ Fixed = ₹24,000. 8,000 units par: 24k + (8,000×8) = ₹88,000!",
          },
          {
            id: "mba3u2-ex3",
            topic: "Production & Material Purchase Budget",
            difficulty: "Basic",
            questionType: "Practical Problem",
            question:
              "Budgeted Sales 20,000 units; Opening FG 2,500 units; Closing FG 4,500 units. Each unit needs 3 kg raw material. Opening RM 5,000 kg; Closing RM 8,000 kg. Find Raw Material to be Purchased (kg).",
            options: ["69,000 kg", "63,000 kg", "66,000 kg", "72,000 kg"],
            correctIndex: 0,
            workingSteps: [
              "Production Required = Sales (20,000) + Cl. FG (4,500) − Op. FG (2,500) = 22,000 units.",
              "Raw Material Required for Production = 22,000 × 3 kg = 66,000 kg.",
              "Raw Material Purchased = 66,000 + Cl. RM (8,000) − Op. RM (5,000) = 69,000 kg.",
            ],
            hinglishExplanation:
              "Step 1: Production = 20k + 4.5k − 2.5k = 22,000 units. Step 2: Material needed = 22k × 3 = 66,000 kg + 8k Cl RM − 5k Op RM = 69,000 kg!",
          },
          {
            id: "mba3u2-ex4",
            topic: "Cash Budget Non-Cash Depreciation Trap",
            difficulty: "Tricky",
            questionType: "Practical Problem",
            question:
              "Opening Cash ₹20,000; Expected Cash Collections ₹1,50,000; Supplier Payments ₹95,000; Factory Overheads ₹40,000 (including Depreciation ₹12,000); Interest Paid ₹5,000. Find Closing Cash Balance.",
            options: ["₹42,000", "₹30,000", "₹54,000", "₹47,000"],
            correctIndex: 0,
            workingSteps: [
              "Cash Factory Overheads = 40,000 − 12,000 (Non-Cash Depreciation) = ₹28,000.",
              "Total Cash Payments = 95,000 + 28,000 + 5,000 = ₹1,28,000.",
              "Closing Cash = 20,000 + 1,50,000 − 1,28,000 = ₹42,000.",
            ],
            hinglishExplanation:
              "Depreciation ₹12,000 sirf non-cash entry hai — Cash Budget mein ₹40,000 mein se ₹12,000 hata kar sirf ₹28,000 cash payment lo! Closing = 20k + 150k − 128k = ₹42,000.",
          },
        ],
      },
    ],
  },
  {
    id: "mba3u3-standard-costing-variances",
    badge: "M3.3",
    group: "mba-mod3",
    moduleLabel: "Module III · Standard Costing & Variance Analysis",
    title: "Standard Costing & Variance Analysis: Standards, Material & Labor Variances",
    marksWeightage: "Module III · 14–18 Marks",
    updateNote:
      "Covers MBA Module III Unit 3 verbatim: Concept of Standard Costs, Establishing various Cost Standards, Complete Calculation & Reconciliation of Material Variances (MCV/MPV/MUV/MMV/MYV) and Labor Variances (LCV/LRV/LEV/Idle Time/LMV/LYV).",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "mba-variance-tree",
    diagramIds: ["mba-variance-tree"],
    workingNotesBlueprint: {
      title: "MBA Exam Blueprint · 4-Column Variance Workings Table",
      subtitle:
        "Standard Costing mein kabhi formulas blindly ratta mat maaro — SQ/SH (for Actual Output!) aur RSQ/RSH pehle ek clean 4-column table mein nikaal lo, phir saare variances automatic cross-check honge!",
      items: [
        {
          wnLabel: "W.N. 1 · Re-Scale SQ & SH for ACTUAL Output First!",
          topic: "Actual Output Standard Baseline",
          howToMake:
            "Agar budget 1,000 units ka tha par actual output 1,200 units hai, toh SQ = 1,200 × Std kg/unit aur SH = 1,200 × Std hrs/unit lena hai — BUDGETED quantity kabhi mat rakhna!",
          icaiPreference:
            "Pehle line par likho: 'Standard Quantity/Hours recalculated for Actual Production of ___ units'.",
        },
        {
          wnLabel: "W.N. 2 · Paid vs Worked Hours & Reconciliation Check",
          topic: "Reconciling MCV & LCV",
          howToMake:
            "Check: MCV = MPV + MUV aur MUV = MMV + MYV. Labor mein: LCV = LRV + Idle Time Variance (ALWAYS Adverse!) + LEV!",
          icaiPreference:
            "Har variance ke aage (F) ya (A) likhna compulsory hai — bina (F)/(A) ke half marks kat jaate hain!",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Handwritten Formats",
        items: [
          {
            id: "mba3u3-f1-material-variance-sheet",
            topic: "Material Variance Matrix (MCV, MPV, MUV, MMV, MYV)",
            name: "Handwritten Multi-Material Mix & Yield Variance Workings Table",
            chartId: "mba-variance-chart",
            formatSpec: {
              kind: "matrix",
              entityHeader:
                "Standard Mix for 100 kg Output: 60 kg A @ ₹10 + 40 kg B @ ₹15 (Total 100 kg? No: 120 kg Input for 100 kg Output!)",
              title: "MATERIAL VARIANCE ANALYSIS SHEET (ACTUAL OUTPUT = 500 KG)",
              periodHeader:
                "Actual Input: Mat A = 350 kg @ ₹11 | Mat B = 200 kg @ ₹14 (Total AQ = 550 kg)",
              headers: [
                "Material & Step",
                "SQ (for 500u)",
                "RSQ (550 in 3:2)",
                "AQ (Actual)",
                "Calculated Variances",
              ],
              rows: [
                [
                  "Material A (Std ₹10 | Act ₹11)",
                  "300 kg",
                  "330 kg",
                  "350 kg",
                  "MPV = (10−11)×350 = ₹350 (A)",
                ],
                [
                  "Material B (Std ₹15 | Act ₹14)",
                  "200 kg",
                  "220 kg",
                  "200 kg",
                  "MPV = (15−14)×200 = ₹200 (F)",
                ],
                [
                  "TOTAL / AGGREGATE",
                  "500 kg (₹6,000)",
                  "550 kg (₹6,600)",
                  "550 kg (₹6,650)",
                  "Total MPV = ₹150 (A)",
                ],
                [
                  "Material Usage Variance (MUV)",
                  "(SQ − AQ) × SP",
                  "A: (300−350)×10 = −500",
                  "B: (200−200)×15 = 0",
                  "Total MUV = ₹500 (A)",
                ],
                [
                  "Material Mix Variance (MMV)",
                  "(RSQ − AQ) × SP",
                  "A: (330−350)×10 = −200",
                  "B: (220−200)×15 = +300",
                  "Total MMV = ₹100 (F)",
                ],
                [
                  "Material Yield Variance (MYV)",
                  "(SQ − RSQ) × SP",
                  "A: (300−330)×10 = −300",
                  "B: (200−220)×15 = −300",
                  "Total MYV = ₹600 (A)",
                ],
                [
                  "RECONCILIATION PROOF",
                  "MCV = 6,000 − 6,650",
                  "= ₹650 (A)",
                  "MPV (150A) + MUV (500A)",
                  "= ₹650 (A) · Tallied!",
                ],
              ],
              numericCols: [1, 2, 3],
              hasTotalRow: true,
            },
            decoders: [
              {
                symbolOrLine: "RSQ (Revised Standard Quantity)",
                fullTitle: "Total Actual Input Split in Standard Ratio",
                side: "Rule",
                meaning:
                  "Actual total input 550 kg ko Standard Mix Ratio (300:200 = 3:2) mein baanto → 330 kg A & 220 kg B! Yeh check karta hai kya saste/mehange mix ka ratio bigda!",
                whyDrOrCr: "MMV + MYV = (+100 F) + (−600 A) = −500 (A) = MUV 100% matched!",
                howDerived: "RSQ = (Std Qty of i ÷ Total Std Qty) × Total Actual Qty.",
              },
            ],
            hinglishOrigin:
              "4 columns (SQ×SP, RSQ×SP, AQ×SP, AQ×AP) ek saath likh do toh Material ke paanchon variances (MCV, MPV, MUV, MMV, MYV) sirf subtraction se bina formula yaad kiye aa jaate hain!",
            whenToUse: "Single or multi-material variance problems.",
            workedExample: "MPV (−150) + MMV (+100) + MYV (−600) = MCV ₹650 (A).",
          },
          {
            id: "mba3u3-f2-labor-variance-sheet",
            topic: "Labor Variances (LRV, Idle Time, LEV, LMV, LYV)",
            name: "Handwritten Direct Labor Variance Sheet (With Abnormal Idle Time)",
            chartId: "mba-variance-chart",
            formatSpec: {
              kind: "matrix",
              entityHeader:
                "Standard: 100 Skilled Hrs @ ₹40 + 50 Unskilled Hrs @ ₹20 per Batch | Actual Output: 1 Batch",
              title: "DIRECT LABOR VARIANCE MATRIX (WITH IDLE TIME)",
              periodHeader:
                "Paid: 110 Skilled @ ₹42 (10 hrs Idle!), 60 Unskilled @ ₹18 (0 hrs Idle)",
              headers: [
                "Labor Grade",
                "SH × SR",
                "AHpaid × AR",
                "LRV / Idle Time",
                "Efficiency (LEV = SH − AHwk)",
              ],
              rows: [
                [
                  "Skilled (AHwk = 100 hrs)",
                  "100 × 40 = ₹4,000",
                  "110 × 42 = ₹4,620",
                  "LRV = (40−42)×110 = 220 (A)",
                  "(100−100)×40 = ₹0",
                ],
                [
                  "Skilled Idle Time (10 hrs)",
                  "—",
                  "(10 hrs unworked)",
                  "Idle = 10 × 40 = ₹400 (A)",
                  "Separated from LEV!",
                ],
                [
                  "Unskilled (AHwk = 60 hrs)",
                  "50 × 20 = ₹1,000",
                  "60 × 18 = ₹1,080",
                  "LRV = (20−18)×60 = 120 (F)",
                  "(50−60)×20 = ₹200 (A)",
                ],
                [
                  "TOTAL / RECONCILE",
                  "₹5,000 (Std)",
                  "₹5,700 (Act)",
                  "LRV 100(A) + Idle 400(A)",
                  "LEV = 200(A) ⇒ LCV = ₹700 (A)",
                ],
              ],
              numericCols: [1, 2],
              hasTotalRow: true,
            },
            decoders: [
              {
                symbolOrLine: "Paid Hours vs Worked Hours!",
                fullTitle: "Separating Machine-Breakdown Idle Time",
                side: "Rule",
                meaning:
                  "LRV aur LCV PAID hours par lagte hain; par LEV sirf WORKED hours (Paid − Idle) par lagta hai taaki worker ko power-cut/idle time ki saja na mile!",
                whyDrOrCr:
                  "Check: LRV (100 A) + Idle (400 A) + LEV (200 A) = ₹700 (A) = ₹5,000 − ₹5,700!",
                howDerived: "AHworked = AHpaid − Abnormal Idle Hours.",
              },
            ],
            hinglishOrigin:
              "Worker factory mein 110 ghante raha aur paisa 110 ghante ka liya, par light chali jaane se 10 ghante kaam ruk gaya — isliye Idle Time ko worker ki Efficiency (LEV) se alag nikaalte hain!",
            whenToUse: "Any labor variance problem mentioning idle hours or wage rate changes.",
            workedExample:
              "Idle Time Variance = 10 Idle hrs × ₹40 Std Rate = ₹400 (Adverse ALWAYS!).",
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules",
        items: [
          {
            id: "mba3u3-r1-std-first-formula",
            title: "Standard First = Automatic Sign Rule (F vs A)",
            mode: "golden-rule",
            timeSaved: "30 sec",
            problemType: "Never mixing up Favourable (F) and Adverse (A) signs",
            ruleChain: ["(Std − Act) × Multiplier", "+ve = Favourable (F)", "−ve = Adverse (A)"],
            stepByStep: [
              "Cost variances mein hamesha Standard ko pehle aur Actual ko baad mein rakho: (SP − AP), (SQ − AQ), (SR − AR), (SH − AH).",
              "Agar jawab POSITIVE (+) aaye ⇒ Favourable (F) kyunki company ne Standard se KAM kharcha kiya!",
              "Agar jawab NEGATIVE (−) aaye ⇒ Adverse (A) kyunki company ne Standard se ZYADA kharcha kiya!",
            ],
            workedExample: "SP ₹10, AP ₹12, AQ 500 ⇒ (10 − 12) × 500 = −₹1,000 ⇒ ₹1,000 (A)!",
          },
          {
            id: "mba3u3-r2-confuse-mat-hona",
            title:
              "Confuse Mat Hona: SQ for Actual Output vs Budgeted Qty, & Quantity Purchased vs Consumed!",
            mode: "working-shortcut",
            timeSaved: "Exam Trap",
            problemType: "Avoiding two classic Standard Costing blunders",
            ruleChain: [
              "SQ = Std Qty for ACTUAL Output",
              "MPV on Purchased vs Consumed",
              "Idle Variance = Always (A)",
            ],
            stepByStep: [
              "TRAP 1 (Quantity Purchased ≠ Consumed): Agar Material Purchased (e.g. 1,000 kg) aur Consumed (e.g. 850 kg) alag ho, toh ICAI/CIMA preference ke hisaab se MPV **Purchased Quantity** (1,000 kg) par aur MUV **Consumed Quantity** (850 kg) par lagta hai (note zaroor likho!). Tab MCV = MPV + MUV sirf tab match hoga agar dono Consumed par hon!",
              "TRAP 2 (Budgeted Output vs Actual Output): Variance nikaalte waqt Budgeted units ko chhor kar hamesha ACTUAL output ke hisaab se SQ/SH calculate karo!",
              "TRAP 3 (Idle Time): Idle Time Variance kabhi Favourable (F) nahin ho sakta — ya toh Zero hoga ya Adverse (A)!",
            ],
            workedExample:
              "Std = 2 kg/unit; Budget = 1,000 u; Actual = 1,200 u using 2,300 kg ⇒ SQ = 1,200 × 2 = 2,400 kg (NOT 2,000 kg!).",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory",
        items: [
          {
            id: "mba3u3-t1-std-cost-establishment",
            topic: "Concept of Standard Costs & Establishing Cost Standards",
            hinglishExplanation:
              "Standard Cost ek scientifically pre-determined target cost hai ('Cost kya HONI CHAHIYE'), jo historical guesswork ke bajay engineering time-and-motion study se set hota hai.",
            englishDefinition:
              "Standard Costing is a control technique where predetermined unit standards for materials, labor, and overheads are established using technical studies and compared against actual costs to isolate price, efficiency, and volume variances for Management by Exception.",
            keywords: [
              "Standard Cost",
              "Ideal vs Attainable Standards",
              "Setting Cost Standards",
              "Management by Exception",
            ],
            propertiesOrRules: [
              {
                label: "Setting Material Standards",
                text: "Product specs & BOM (Bills of Material) + Normal wastage allowance (Standard Quantity); Purchase contracts + freight/discount forecasts (Standard Price).",
              },
              {
                label: "Setting Labor Standards",
                text: "Time & Motion studies + Normal rest/fatigue allowance (Standard Hours); Wage agreements + statutory PF/ESI fringe rates (Standard Rate).",
              },
              {
                label: "Types of Standards",
                text: "Ideal (perfection, 0 downtime — demotivating), Current/Attainable (efficient operations with normal allowance — BEST for motivation!), Basic (long-term fixed index).",
              },
            ],
            example:
              "Attainable standard allows 5% normal cutting scrap in tailoring so workers remain motivated to hit targets.",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "Standard Costing",
            aMeans:
              "Unit-level technical yardstick ('Cost per unit should be ₹50') focused on Price & Efficiency variances.",
            b: "Budgetary Control",
            bMeans:
              "Department/Period-wide financial plan ('Total Sales ₹1 Cr, Dept Cost ₹12L') covering all revenues & cash.",
            whyDifferent:
              "Standard Costing drills down per unit of product; Budgetary Control covers the entire firm macro-plan.",
            examTip:
              "Variance Analysis works best when Standard Costing is integrated into Flexible Budgets!",
          },
          {
            a: "Material Price Variance (MPV)",
            aMeans: "(SP − AP) × AQ — usually Purchase Manager's responsibility (or rush buying).",
            b: "Material Usage Variance (MUV)",
            bMeans:
              "(SQ − AQ) × SP — Production Foreman's responsibility (wastage, pilferage, poor quality input).",
            whyDifferent:
              "Buying cheap sub-standard material gives Favourable MPV but can trigger a huge Adverse MUV!",
            examTip: "Manager must analyze MPV & MUV together for variance trade-offs!",
          },
          {
            a: "Ideal Standard",
            aMeans:
              "Assumes 100% perfection with zero machine breakdown, zero idle time, zero waste.",
            b: "Attainable (Expected) Standard",
            bMeans:
              "Reflects high efficiency while allowing unavoidable normal spoilage and rest intervals.",
            whyDifferent:
              "Ideal standards frustrate employees with constant Adverse variances; Attainable standards drive real improvement.",
            examTip: "Exams recommend Attainable Standards for operational budgeting!",
          },
          {
            a: "Labor Rate Variance (LRV)",
            aMeans: "(SR − AR) × Actual Hours PAID (HR/Wage rate change).",
            b: "Labor Efficiency Variance (LEV)",
            bMeans: "(SH − Actual Hours WORKED) × SR (Shop-floor speed & skill).",
            whyDifferent:
              "Abnormal Idle Hours are stripped out of LEV and isolated as Idle Time Variance = Idle Hrs × SR.",
            examTip:
              "Idle Time Variance is ALWAYS valued at Standard Rate (SR), NEVER Actual Rate!",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Practicals",
        items: [
          {
            id: "mba3u3-ex1",
            topic: "Material Cost, Price & Usage Variances",
            difficulty: "Basic",
            questionType: "Practical Problem",
            question:
              "Standard: 4 kg per unit @ ₹15/kg. Actual Production: 600 units using 2,500 kg costing ₹35,000 total. Calculate MCV, MPV & MUV.",
            options: [
              "MCV ₹1,000 (F) | MPV ₹2,500 (F) | MUV ₹1,500 (A)",
              "MCV ₹1,000 (A) | MPV ₹2,500 (A) | MUV ₹1,500 (F)",
              "MCV ₹1,000 (F) | MPV ₹2,400 (F) | MUV ₹1,400 (A)",
              "MCV ₹3,500 (F) | MPV ₹2,500 (F) | MUV ₹1,000 (F)",
            ],
            correctIndex: 0,
            workingSteps: [
              "SQ for 600 actual units = 600 × 4 kg = 2,400 kg; SP = ₹15 ⇒ Standard Cost = 2,400 × 15 = ₹36,000.",
              "Actual Cost = ₹35,000 (so AP = 35,000 ÷ 2,500 = ₹14/kg).",
              "MCV = SC − AC = 36,000 − 35,000 = ₹1,000 (F).",
              "MPV = (15 − 14) × 2,500 = ₹2,500 (F); MUV = (2,400 − 2,500) × 15 = ₹1,500 (A).",
              "Check: 2,500 (F) − 1,500 (A) = ₹1,000 (F).",
            ],
            hinglishExplanation:
              "600 units ke liye SQ = 2,400 kg × 15 = ₹36,000 Std Cost vs ₹35,000 Act Cost = ₹1,000 (F). Sasta kharida (₹14 vs ₹15) = ₹2,500 (F) MPV, par 100 kg zyada kharch kiya = ₹1,500 (A) MUV!",
          },
          {
            id: "mba3u3-ex2",
            topic: "Labor Variances with Idle Time",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "Standard: 5 hours per unit @ ₹30/hr. Actual Output: 200 units. Hours paid: 1,080 hrs @ ₹32/hr, out of which 60 hours were lost due to power breakdown. Find LRV, Idle Time Variance, and LEV.",
            options: [
              "LRV ₹2,160 (A) | Idle ₹1,800 (A) | LEV ₹600 (A)",
              "LRV ₹2,040 (A) | Idle ₹1,920 (A) | LEV ₹600 (A)",
              "LRV ₹2,160 (A) | Idle ₹1,800 (A) | LEV ₹2,400 (A)",
              "LRV ₹2,160 (F) | Idle ₹1,800 (A) | LEV ₹600 (F)",
            ],
            correctIndex: 0,
            workingSteps: [
              "SH = 200 units × 5 hrs = 1,000 hrs; AHpaid = 1,080 hrs; AHworked = 1,080 − 60 = 1,020 hrs.",
              "LRV = (30 − 32) × 1,080 = ₹2,160 (A).",
              "Idle Time Variance = 60 × ₹30 (Std Rate!) = ₹1,800 (A).",
              "LEV = (1,000 − 1,020) × ₹30 = ₹600 (A).",
              "Check: LCV = (1,000×30) − (1,080×32) = 30,000 − 34,560 = ₹4,560 (A) = 2,160 + 1,800 + 600!",
            ],
            hinglishExplanation:
              "LRV Paid hours (1,080) par = ₹2,160 (A); Idle Time = 60 × ₹30 = ₹1,800 (A); LEV Worked hours (1,020 vs 1,000) par = ₹600 (A). Total = ₹4,560 (A) exact match!",
          },
          {
            id: "mba3u3-ex3",
            topic: "Material Mix & Yield Variances",
            difficulty: "Tricky",
            questionType: "Practical Problem",
            question:
              "Standard mix for 90 kg output: 60 kg X @ ₹20 + 40 kg Y @ ₹30 (Total Input 100 kg, Normal Loss 10%). Actual Input: 110 kg X + 90 kg Y (Total 200 kg) yielding 171 kg output. Find MMV and MYV.",
            options: [
              "MMV ₹100 (A) | MYV ₹240 (A)",
              "MMV ₹100 (F) | MYV ₹240 (A)",
              "MMV ₹100 (A) | MYV ₹270 (A)",
              "MMV ₹100 (F) | MYV ₹270 (F)",
            ],
            correctIndex: 0,
            workingSteps: [
              "Standard Cost of 100 kg Input (giving 90 kg Output) = (60×20) + (40×30) = 1,200 + 1,200 = ₹2,400 ⇒ Std Cost per kg Output = 2,400 ÷ 90? Wait: check 2,400/90 × 9 kg = ₹240! Exact!!",
              "RSQ of 200 kg Actual Input in 60:40 ratio: X = 120 kg, Y = 80 kg.",
              "MMV = X: (120−110)×20 (+200 F) + Y: (80−90)×30 (−300 A) = ₹100 (A)!",
              "Std Yield for 200 kg input = 200 × 90% = 180 kg; Actual Yield = 171 kg (short by 9 kg!).",
              "MYV = (171 − 180) × (₹2,400 ÷ 90) = −9 × (2400/90) = −₹240 ⇒ ₹240 (A)!",
            ],
            hinglishExplanation:
              "200 kg ko 60:40 mein baanto = 120 X, 80 Y (RSQ). MMV = +200 − 300 = ₹100 (A). Std Output 180 kg vs Actual 171 kg = 9 kg kam yield × ₹2,400/90 = ₹240 (A) MYV!",
          },
          {
            id: "mba3u3-ex4",
            topic: "Reverse-Finding Actual Price from MPV",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "Standard Price ₹24/kg; Actual Quantity consumed 1,500 kg; Material Price Variance is ₹3,000 (Favourable). Find Actual Price per kg.",
            options: ["₹22.00", "₹26.00", "₹20.00", "₹23.50"],
            correctIndex: 0,
            workingSteps: [
              "MPV = (SP − AP) × AQ.",
              "Since MPV is Favourable (+₹3,000): +3,000 = (24 − AP) × 1,500.",
              "24 − AP = 3,000 ÷ 1,500 = +2 ⇒ AP = 24 − 2 = ₹22.00/kg.",
            ],
            hinglishExplanation:
              "Favourable MPV matlab Actual Price Standard Price (₹24) se KAM tha: ₹3,000 ÷ 1,500 kg = ₹2/kg sasta ⇒ AP = ₹22/kg!",
          },
        ],
      },
    ],
  },
  {
    id: "mba3u4-responsibility-inflation",
    badge: "M3.4",
    group: "mba-recent",
    moduleLabel: "Module III · Recent Developments (Part 1)",
    title: "Responsibility Accounting (Centres, ROI vs RI) & Inflation Accounting (CPP vs CCA)",
    marksWeightage: "Module III · 10–14 Marks",
    updateNote:
      "Covers MBA Recent Developments Part 1 verbatim: Responsibility Accounting (Definition, Role, Centers of Control — Cost, Revenue, Profit, Investment + ROI/RI) and Accounting for Price Level Changes (Inflation Accounting & Methods: CPP, CCA, Hybrid).",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "mba-recent-developments",
    diagramIds: ["mba-recent-developments"],
    workingNotesBlueprint: {
      title: "MBA Exam Blueprint · ROI/RI & Inflation CPP/CCA Calculations",
      subtitle:
        "Recent Developments topics par short numericals + executive interpretation dono aate hain — Monetary vs Non-Monetary item split aur ROI vs RI conflict zaroor dikhao!",
      items: [
        {
          wnLabel: "W.N. 1 · CPP Conversion Factor",
          topic: "General Price Index Adjustment",
          howToMake:
            "Conversion Factor = Current Closing Index ÷ Historical Date Index. Monetary items (Cash, Debtors, Creditors, Debt) Closing B/S mein convert NAHIN hote (kyunki unki ₹ value fixed hai — unpar Purchasing Power Gain/Loss nikaalte hain!).",
          icaiPreference:
            "Pehle Monetary Items vs Non-Monetary Items ki list alag karna full marks dilata hai.",
        },
        {
          wnLabel: "W.N. 2 · CCA 4 Key Adjustments",
          topic: "Operating Profit to Current Cost Profit",
          howToMake:
            "(1) Depreciation Adjustment (+Backlog Dep), (2) COSA (Cost of Sales Adj on Inventory inflation), (3) MWCA (Monetary Working Capital Adj), (4) Gearing Adjustment (benefit from borrowing during inflation).",
          icaiPreference:
            "Explain clearly that CCA preserves Physical Operating Capability of the firm!",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Handwritten Formats",
        items: [
          {
            id: "mba3u4-f1-responsibility-centres",
            topic: "Responsibility Accounting & 4 Control Centres",
            name: "Responsibility Centres Matrix & Investment Centre Appraisal (ROI vs Residual Income)",
            chartId: "mba-recent-chart",
            formatSpec: {
              kind: "matrix",
              entityHeader:
                "Divisional Control Architecture & Performance Test (Cost of Capital = 12%)",
              title: "4 RESPONSIBILITY CENTRES + ROI vs RESIDUAL INCOME COMPARISON",
              periodHeader:
                "Division A Current: Profit ₹2,50,000 on ₹10,00,000 Assets (ROI 25%) | New Project: ₹36,000 on ₹2,00,000 (18%)",
              headers: [
                "Centre / Metric",
                "Manager Controls",
                "Current Division",
                "After New Project (18%)",
                "Decision Verdict",
              ],
              rows: [
                [
                  "1. Cost Centre",
                  "Costs only (No revenue/assets)",
                  "Factory Shop / IT Dept",
                  "Measured by Cost Variances",
                  "Minimize variance, keep quality",
                ],
                [
                  "2. Revenue Centre",
                  "Sales revenue & selling expenses",
                  "Regional Sales Branch",
                  "Measured by Sales Quota/Mix",
                  "Avoid discounting low-margin items",
                ],
                [
                  "3. Profit Centre",
                  "Both Costs AND Revenues (P&L)",
                  "Product Business Unit",
                  "Measured by Controllable Profit",
                  "No authority over fixed capex!",
                ],
                [
                  "4. Investment Centre",
                  "Costs + Revenues + Capital Assets",
                  "Subsidiary / SBU CEO",
                  "Measured by ROI & Residual Inc.",
                  "Evaluates capital allocation",
                ],
                [
                  "ROI Evaluation",
                  "EBIT ÷ Operating Assets × 100",
                  "25.00% (2.5L / 10L)",
                  "23.83% (2.86L / 12L)",
                  "ROI DROPS → Manager REJECTS! (Bad!)",
                ],
                [
                  "Residual Income (RI)",
                  "EBIT − (Assets × 12% Cost)",
                  "₹1,30,000 (2.5L − 1.2L)",
                  "₹1,42,000 (2.86L − 1.44L)",
                  "RI RISES +₹12k → Manager ACCEPTS! (Goal Congruence!)",
                ],
              ],
              hasTotalRow: true,
            },
            decoders: [
              {
                symbolOrLine: "ROI Dysfunction vs RI Goal Congruence",
                fullTitle: "Why Residual Income Beats ROI",
                side: "Rule",
                meaning:
                  "New project 18% kama raha hai jabki Company ka Cost of Capital sirf 12% hai (Company ke liye +6% NPV gain!). Par Division ROI 25% se gir kar 23.83% ho jaata hai isliye ROI manager mana kar dega; RI ₹1.30L se ₹1.42L badhta hai isliye wo ACCEPT karega!",
                whyDrOrCr:
                  "Residual Income aligns Divisional Manager self-interest with Corporate Shareholder Wealth!",
                howDerived:
                  "RI = Operating Profit − (Operating Assets × Imputed Cost of Capital %).",
              },
            ],
            hinglishOrigin:
              "Responsibility Accounting ka golden rule hai 'Controllability': kisi manager ko sirf unhi costs/revenues par judge karo jinhe wo khud control kar sake (Head Office rent allocation par nahin!).",
            whenToUse: "Responsibility centre design & ROI vs RI appraisal problems.",
            workedExample:
              "New Project RI = ₹36,000 − (₹2,00,000 × 12%) = +₹12,000 ⇒ Increases division RI!",
          },
          {
            id: "mba3u4-f2-inflation-cpp-cca",
            topic: "Accounting for Price Level Changes (CPP & CCA Methods)",
            name: "Handwritten Inflation Accounting Sheet: CPP Monetary Gain/Loss & CCA Adjustments",
            chartId: "mba-recent-chart",
            formatSpec: {
              kind: "statement",
              entityHeader:
                "Vardhman Mills Ltd. (Inflation Rate: Index 100 Op → 120 Avg → 150 Closing)",
              title: "PRICE LEVEL ACCOUNTING: CPP NET MONETARY LOSS & CCA CONCEPT",
              periodHeader:
                "Op. Cash ₹40k + Cash Sales ₹2,40k − Cash Purchases ₹1,80k = Cl. Cash ₹1,00k",
              headers: ["Inflation Accounting Step", "Index / Factor", "Adjusted Value (₹)"],
              rows: [
                {
                  particulars: "PART A: CPP METHOD — NET MONETARY GAIN / (LOSS):",
                  outerCol: "",
                  isHeader: true,
                },
                {
                  particulars: "   Opening Net Monetary Assets (Cash) restated to Year-End",
                  innerCol: "40,000 × (150/100)",
                  outerCol: "60,000",
                  indent: 1,
                },
                {
                  particulars: "   Add: Monetary Inflows (Cash Sales @ Avg Index 120)",
                  innerCol: "2,40,000 × (150/120)",
                  outerCol: "3,00,000",
                  indent: 1,
                },
                {
                  particulars: "   Less: Monetary Outflows (Cash Purchases @ Avg Index 120)",
                  innerCol: "(1,80,000) × (150/120)",
                  outerCol: "(2,25,000)",
                  indent: 1,
                },
                {
                  particulars: "   Expected Year-End Purchasing Power Required",
                  outerCol: "1,35,000",
                  isSubTotal: true,
                },
                { particulars: "   Actual Year-End Monetary Assets Held", outerCol: "1,00,000" },
                {
                  particulars: "   NET MONETARY PURCHASING POWER LOSS (CPP P&L Dr.)",
                  outerCol: "(35,000)",
                  isTotal: true,
                },
                {
                  particulars: "PART B: CCA METHOD — 4 CORE OPERATING ADJUSTMENTS:",
                  outerCol: "",
                  isHeader: true,
                },
                {
                  particulars:
                    "   1. Depreciation Adj + Backlog Dep (Current Replacement Cost − Hist Dep)",
                  outerCol: "Deduct from Profit",
                  indent: 1,
                },
                {
                  particulars:
                    "   2. COSA (Cost of Sales Adj) & 3. MWCA (Monetary Working Cap Adj)",
                  outerCol: "Preserves Operating Cap.",
                  indent: 1,
                },
                {
                  particulars:
                    "   4. Gearing Adjustment (Debt-financed share added back to Shareholders)",
                  outerCol: "Lenders bear part of inflation",
                  indent: 1,
                },
              ],
            },
            decoders: [
              {
                symbolOrLine: "Holding Cash in Inflation = LOSS | Holding Debt = GAIN!",
                fullTitle: "Monetary Gain/Loss Economics",
                side: "Rule",
                meaning:
                  "Mehangai mein Cash ya Debtors hold karne par aapki purchasing power ghatti hai (Monetary Loss!); par Creditors ya Debentures owe karne par aap saste rupees mein repay karte ho (Monetary Gain!)!",
                whyDrOrCr:
                  "Non-Monetary items (Land, Machinery, Inventory) apni intrinsic value adjust kar lete hain aur unhe restate karte hain.",
                howDerived: "CPP Closing Statement Factor = Closing GPI ÷ Acquisition Date GPI.",
              },
            ],
            hinglishOrigin:
              "Historical Cost accounting mehangai mein 1995 ke ₹1 aur 2026 ke ₹1 ko barabar jodti hai — jisse fake paper profits par company tax aur dividend dekar apni asli capital kha jaati hai!",
            whenToUse:
              "Inflation accounting numericals (CPP Monetary Gain/Loss) & theory (CPP vs CCA).",
            workedExample:
              "Had ₹40k cash at Index 100; at Index 150 need ₹60k to buy same goods → Holding cash cost ₹20k purchasing power loss!",
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules",
        items: [
          {
            id: "mba3u4-r1-monetary-vs-nonmonetary",
            title: "CPP Monetary vs Non-Monetary Classification Rule",
            mode: "golden-rule",
            timeSaved: "30 sec",
            problemType: "Deciding which Balance Sheet items get restated on CPP B/S",
            ruleChain: [
              "Fixed Rupee Claim = Monetary",
              "Physical / Equity = Non-Monetary",
              "Restate Non-Monetary Only!",
            ],
            stepByStep: [
              "Monetary Assets/Liabilities: Cash, Bank, Debtors, Bills Receivable, Creditors, Bank Loan, Debentures, Preference Capital (fixed rupee settlement) → Closing B/S mein historical face value par hi rehte hain (NO multiplication!).",
              "Non-Monetary Assets/Equity: Land, Building, Plant, Inventory, Equity Share Capital, Reserves → Closing Index ÷ Acquisition Index se MULTIPLY karke restate hote hain!",
              "Wait trap: What about Preference Share Capital? Fixed rupee repayment hone ke kaaran Preference Capital ko MONETARY Liability maana jaata hai!",
            ],
            workedExample:
              "Land bought when GPI=100 for ₹5L; Closing GPI=160 → Restated Land = 5L × (160/100) = ₹8,00,000!",
          },
          {
            id: "mba3u4-r2-confuse-mat-hona",
            title: "Confuse Mat Hona: Controllable vs Uncontrollable Costs & CPP vs CCA!",
            mode: "working-shortcut",
            timeSaved: "Exam Trap",
            problemType: "Avoiding wrong responsibility allocation and inflation method answers",
            ruleChain: [
              "Controllable ≠ Direct Always",
              "CPP = General Purchasing Power (GPI)",
              "CCA = Specific Asset Replacement Price",
            ],
            stepByStep: [
              "TRAP 1 (Controllability): Sabhi Variable costs controllable hote hain aisa zaroori nahin (e.g., govt-fixed electricity tariff per unit), aur sabhi Fixed costs uncontrollable nahin (e.g., Manager's local ad campaign budget IS controllable!).",
              "TRAP 2 (CPP vs CCA): CPP method poore desh ka ek **General Price Index (CPI/WPI)** use karta hai (Purchasing Power unit), jabki CCA har asset/inventory ki **Specific Replacement Cost** use karta hai (SSAP 16)!",
              "TRAP 3 (Gearing Adjustment in CCA): Sirf tab lagta hai jab company ne Borrowings (Debt) use ki ho — agar 100% Equity funded hai toh Gearing Adjustment ZERO hoga!",
            ],
            workedExample:
              "If Steel price jumps 40% while General CPI rises 8%, CCA captures the 40% specific shock on steel inventory!",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory",
        items: [
          {
            id: "mba3u4-t1-resp-and-inflation",
            topic: "Responsibility Accounting & Inflation Accounting Methods",
            hinglishExplanation:
              "Responsibility Accounting company ke har corner ko ek owner deta hai (Cost/Revenue/Profit/Investment Centre), jabki Inflation Accounting Balance Sheet ko mehangai ke jhooth se bachata hai.",
            englishDefinition:
              "Responsibility Accounting decentralizes financial control by linking costs, revenues, and capital employed to accountable managers across Control Centres. Inflation Accounting adjusts historical statements for general or specific price-level shifts via CPP, CCA (COSA/MWCA/Gearing), Replacement Cost, or Hybrid models.",
            keywords: [
              "Controllability Principle",
              "ROI vs RI",
              "CPP",
              "CCA",
              "COSA",
              "MWCA",
              "Gearing Adjustment",
            ],
            propertiesOrRules: [
              {
                label: "4 Control Centres",
                text: "Cost Centre (Std Costing), Revenue Centre (Sales Budgets), Profit Centre (Divisional P&L), Investment Centre (ROI & Residual Income).",
              },
              {
                label: "4 Inflation Approaches",
                text: "1. Current Purchasing Power (CPP — GPI restatement), 2. Current Cost Accounting (CCA — SSAP 16 specific replacement value), 3. Replacement Cost Accounting, 4. Hybrid Method (CCA + CPP combined!).",
              },
            ],
            example:
              "During 15% inflation, Hybrid Accounting adjusts assets to current replacement cost (CCA) while adjusting Equity for general purchasing power loss (CPP).",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "Return on Investment (ROI)",
            aMeans: "Percentage ratio: (Divisional EBIT ÷ Divisional Assets) × 100.",
            b: "Residual Income (RI)",
            bMeans:
              "Absolute rupee excess: Divisional EBIT − (Divisional Assets × Cost of Capital %).",
            whyDifferent:
              "ROI can reject profitable 18% projects if current ROI is 25%; RI accepts all projects beating Cost of Capital!",
            examTip:
              "ROI fails when comparing divisions of vastly different sizes — RI wins on Goal Congruence!",
          },
          {
            a: "CPP Method (General Index)",
            aMeans:
              "Restates historical figures using General Price Index (e.g., CPI) to maintain owners' general purchasing power.",
            b: "CCA Method (Specific Value)",
            bMeans:
              "Values assets/COGS at current specific replacement cost (COSA, MWCA, Backlog Dep) to preserve physical capacity.",
            whyDifferent:
              "CPP is easier/auditable via single CPI; CCA is far more realistic for asset-heavy manufacturing firms.",
            examTip: "COSA & MWCA belong exclusively to CCA, NEVER CPP!",
          },
          {
            a: "Monetary Items (CPP)",
            aMeans: "Cash, Debtors, Creditors, Debentures, Pref Shares — fixed nominal ₹ claims.",
            b: "Non-Monetary Items (CPP)",
            bMeans:
              "Machinery, Land, Inventory, Equity Capital — real economic value shifts with inflation.",
            whyDifferent:
              "Monetary items generate Purchasing Power Gain/Loss; Non-Monetary items are restated in Closing B/S.",
            examTip: "Net Borrowers GAIN during inflation; Net Cash Holders LOSE!",
          },
          {
            a: "Profit Centre",
            aMeans: "Manager controls Revenues AND Costs, judged by Segment Profit.",
            b: "Investment Centre",
            bMeans:
              "Manager controls Revenues, Costs AND Capex/Working Capital Assets, judged by ROI / RI.",
            whyDifferent:
              "A Profit Centre head cannot buy a ₹5 Cr factory without HQ approval; an Investment Centre CEO can.",
            examTip: "Division with both P&L + Asset autonomy = Investment Centre!",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Practicals",
        items: [
          {
            id: "mba3u4-ex1",
            topic: "ROI vs Residual Income Decision Conflict",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "Division East earns ₹4,00,000 EBIT on ₹20,00,000 Assets. Company Cost of Capital is 14%. A new project requires ₹5,00,000 investment and yields ₹85,000 EBIT. Should Division accept under ROI vs RI?",
            options: [
              "ROI drops (20% → 19.4%) so ROI rejects; RI rises (+₹15,000) so RI accepts",
              "ROI rises (20% → 21%) and RI falls",
              "Both ROI and RI reject the project",
              "ROI drops and RI falls by ₹15,000",
            ],
            correctIndex: 0,
            workingSteps: [
              "Current ROI = 4,00,000 ÷ 20,00,000 = 20%; Project ROI = 85,000 ÷ 5,00,000 = 17%.",
              "New Combined ROI = 4,85,000 ÷ 25,00,000 = 19.4% (dropped from 20% ⇒ ROI Manager REJECTS!).",
              "Project RI = 85,000 − (5,00,000 × 14% = 70,000) = +₹15,000 increase in RI (⇒ RI Manager ACCEPTS!).",
            ],
            hinglishExplanation:
              "Project 17% > Cost of Capital 14% hai, phir bhi ROI 20% se 19.4% girne ke dar se manager reject karega — lekin Residual Income +₹15,000 badhata hai isliye RI sahi decision ACCEPT deta hai!",
          },
          {
            id: "mba3u4-ex2",
            topic: "CPP Net Monetary Gain / Loss",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "On 1 Apr, a firm holds Cash ₹50,000, Debtors ₹1,50,000, and Creditors ₹3,00,000 (GPI = 100). No transactions occur all year. On 31 Mar, GPI = 125. Compute CPP Purchasing Power Gain or Loss.",
            options: [
              "Monetary Gain of ₹25,000",
              "Monetary Loss of ₹25,000",
              "Monetary Gain of ₹50,000",
              "Zero Gain or Loss",
            ],
            correctIndex: 0,
            workingSteps: [
              "Monetary Assets = 50,000 + 1,50,000 = ₹2,00,000; Monetary Liabilities = ₹3,00,000.",
              "Net Monetary Position = Net Monetary Liability of ₹1,00,000 (Debtors/Cash < Creditors).",
              "Restated Liability to Closing GPI (125/100) = 1,00,000 × 1.25 = ₹1,25,000 vs Actual owed ₹1,00,000.",
              "Net Monetary GAIN = ₹25,000 (Inflation eroded the real burden of debt!).",
            ],
            hinglishExplanation:
              "Jab Monetary Liabilities (₹3L) > Monetary Assets (₹2L) ho, toh firm ₹1,00,000 Net Borrower hai! 25% inflation hone par saste rupees wapas dene ke kaaran ₹25,000 ka Monetary GAIN hota hai!",
          },
          {
            id: "mba3u4-ex3",
            topic: "CCA Cost of Sales Adjustment (COSA)",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "Opening Stock ₹1,00,000 (Index 100); Closing Stock ₹1,68,000 (Index 120); Purchases ₹5,00,000; Average Index for the year = 110. Calculate COSA under CCA.",
            options: ["₹24,000", "₹28,000", "₹14,000", "₹32,000"],
            correctIndex: 0,
            workingSteps: [
              "Historical COGS = 1,00,000 + 5,00,000 − 1,68,000 = ₹4,32,000.",
              "Revalue Opening Stock to Avg Index: 1,00,000 × (110/100) = ₹1,10,000.",
              "Revalue Closing Stock to Avg Index: 1,68,000 × (110/120) = ₹1,54,000.",
              "Current Cost COGS = 1,10,000 + 5,00,000 − 1,54,000 = ₹4,56,000.",
              "COSA = Current Cost COGS (4,56,000) − Historical COGS (4,32,000) = ₹24,000.",
            ],
            hinglishExplanation:
              "COSA formula simple hai: Opening & Closing Stock ko Average Index (110) par lao: Op 1.10L + Pur 5L − Cl 1.54L = 4,56,000 Current COGS minus 4,32,000 Hist COGS = ₹24,000 COSA!",
          },
          {
            id: "mba3u4-ex4",
            topic: "Non-Monetary Asset Restatement (CPP)",
            difficulty: "Basic",
            questionType: "Practical Problem",
            question:
              "Plant bought 3 years ago for ₹8,00,000 when GPI was 125. Today GPI is 200. Straight-line accumulated depreciation is 30%. At what net CPP value will Plant appear on Closing CPP Balance Sheet?",
            options: ["₹8,96,000", "₹5,60,000", "₹12,80,000", "₹7,20,000"],
            correctIndex: 0,
            workingSteps: [
              "Historical Net WDV = 8,00,000 × (1 − 0.30) = ₹5,60,000.",
              "Conversion Factor = Closing GPI (200) ÷ Acquisition GPI (125) = 1.6.",
              "Restated Gross Cost = 8,00,000 × 1.6 = ₹12,80,000; Restated 30% Acc Dep = ₹3,84,000.",
              "Net CPP Plant Value = 12,80,000 − 3,84,000 (or 5,60,000 × 1.6) = ₹8,96,000.",
            ],
            hinglishExplanation:
              "Plant ek Non-Monetary Asset hai — isliye Historical WDV ₹5,60,000 ko (200 ÷ 125 = 1.6x) se restate karne par CPP value ₹8,96,000 aati hai!",
          },
        ],
      },
    ],
  },
  {
    id: "mba3u5-transfer-pricing-scba",
    badge: "M3.5",
    group: "mba-recent",
    moduleLabel: "Module III · Recent Developments (Part 2)",
    title: "Transfer Pricing (Methods & General Rule) & Social Cost Benefit Analysis (SCBA)",
    marksWeightage: "Module III · 10–12 Marks",
    updateNote:
      "Covers MBA Recent Developments Part 2 verbatim: Concept & Methods of Transfer Pricing (Market, Cost-Plus, Negotiated, Dual-Rate, Opportunity Cost Minimum TP Rule) and Concept of Social Cost Benefit Analysis (SCBA, Shadow Prices, UNIDO vs Little-Mirrlees).",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "mba-recent-developments",
    diagramIds: ["mba-recent-developments", "mba-cvp-breakeven"],
    workingNotesBlueprint: {
      title: "MBA Exam Blueprint · Transfer Price Range & SCBA Framework",
      subtitle:
        "Transfer Pricing ke har numerical mein Minimum TP (Seller Division Floor) aur Maximum TP (Buyer Division Ceiling = External Market Price) dono calculate karke Negotiation Range dikhao!",
      items: [
        {
          wnLabel: "W.N. 1 · General Minimum Transfer Price Formula",
          topic: "Spare Capacity vs Full Capacity Rule",
          howToMake:
            "Minimum TP = Incremental / Variable Cost (minus saved selling expenses!) + Opportunity Cost (Lost Contribution per unit from diverted external sales).",
          icaiPreference:
            "Pehle Check karo: Kya Seller ke paas Spare Capacity hai? Agar YES ⇒ Opportunity Cost = ZERO!",
        },
        {
          wnLabel: "W.N. 2 · SCBA Shadow Price Adjustment",
          topic: "Converting Market ₹ to Social Value",
          howToMake:
            "Social NPV = Commercial NPV + Net Externalities (Training, Pollution cost) ± Shadow Price Adjustments (Shadow Wage Rate for unemployed labour, Shadow Foreign Exchange premium).",
          icaiPreference:
            "UNIDO (Domestic ₹ Consumption Numeraire) vs Little-Mirrlees (Border Price World ₹ Numeraire) comparison zaroor likhna.",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Handwritten Formats",
        items: [
          {
            id: "mba3u5-f1-transfer-pricing-matrix",
            topic: "Transfer Pricing Methods & Opportunity Cost Formula",
            name: "Handwritten Transfer Pricing Methods & Spare vs Full Capacity Matrix",
            chartId: "mba-recent-chart",
            formatSpec: {
              kind: "matrix",
              entityHeader:
                "Division A (Seller) → External Price ₹200 | VC ₹110 | External Sell Cost ₹10 (Saved Internally!)",
              title: "TRANSFER PRICING METHODS & CAPACITY-BASED MINIMUM TP RULE",
              periodHeader:
                "External Contribution = ₹200 − (₹110 + ₹10) = ₹80/unit | Division B Buy Limit = ₹195",
              headers: [
                "Pricing Method / Capacity Case",
                "Transfer Price Formula",
                "Resulting Price",
                "Goal Congruence Impact",
              ],
              rows: [
                [
                  "1. Cost-Based (Full Cost + 20%)",
                  "(VC ₹110 + Fixed ₹40) × 1.20",
                  "₹180 / unit",
                  "Dangerous! Passes Seller inefficiency & risks rejection!",
                ],
                [
                  "2. Market Price (Competitive)",
                  "External Market Price − Saved Sell Cost",
                  "₹200 − ₹10 = ₹190",
                  "Fair market benchmark when external demand exists",
                ],
                [
                  "3. Negotiated Price",
                  "Agreed between Seller Min & Buyer Max",
                  "₹110 to ₹195",
                  "Respects divisional autonomy (takes mgmt time)",
                ],
                [
                  "4. Dual-Rate Transfer Pricing",
                  "Seller credited Market ₹190; Buyer charged VC ₹110",
                  "₹190 / ₹110",
                  "Encourages internal trade; HQ absorbs ₹80 gap",
                ],
                [
                  "5. General Rule (SPARE Capacity)",
                  "Outlay VC + Opportunity Cost (₹0)",
                  "₹110 + ₹0 = ₹110 Floor",
                  "Any TP between ₹110–₹195 benefits BOTH + Co.!",
                ],
                [
                  "6. General Rule (FULL Capacity)",
                  "Outlay VC + Lost Ext Contrib (₹80)",
                  "₹110 + ₹80 = ₹190 Floor",
                  "Never sell inside below ₹190 else Company loses profit!",
                ],
              ],
              hasTotalRow: true,
            },
            decoders: [
              {
                symbolOrLine: "Saved Selling Expense (−₹10) Rule!",
                fullTitle: "Internal Transfer Saves Commissions/Packing",
                side: "Rule",
                meaning:
                  "Bahar bechne par ₹200 − ₹120 = ₹80 profit milta tha (kyunki ₹10 variable selling exp tha). Division B ko andar transfer karne par ₹10 bachte hain — isliye Opportunity Cost = ₹80, aur Net Floor = 110 + 80 = ₹190!",
                whyDrOrCr:
                  "Agar Buyer Division bahar se ₹195 mein kharid sakta hai, toh ₹190–₹195 internal deal dono ko ₹5 bachati hai!",
                howDerived: "Min TP = Internal VC + Lost External Contribution.",
              },
            ],
            hinglishOrigin:
              "Agar ek division internal transfer price zyada rakh de toh doosri division saste ke chakkar mein bahar se kharid leti hai — isse poori company ka profit ghat jaata hai (Sub-optimal decision)!",
            whenToUse: "Setting inter-divisional transfer prices across capacity scenarios.",
            workedExample:
              "Spare capacity → Min TP ₹110; Full capacity (losing ₹80 contrib) → Min TP ₹190.",
          },
          {
            id: "mba3u5-f2-scba-matrix",
            topic: "Social Cost Benefit Analysis (SCBA)",
            name: "Commercial Appraisal vs Social Cost Benefit Analysis (UNIDO & Little-Mirrlees)",
            chartId: "mba-recent-chart",
            formatSpec: {
              kind: "matrix",
              entityHeader: "Public Infrastructure Project · Rural Highway & Industrial Park",
              title: "FINANCIAL (COMMERCIAL) NPV vs SOCIAL COST BENEFIT ANALYSIS (SCBA)",
              periodHeader: "Shadow Pricing, Externalities & UNIDO vs Little-Mirrlees Overview",
              headers: [
                "Appraisal Dimension",
                "Commercial / Financial NPV",
                "Social Cost Benefit Analysis (SCBA)",
              ],
              rows: [
                [
                  "1. Core Objective",
                  "Maximize Private Shareholder Cash Profit",
                  "Maximize Net Social Welfare & National Income",
                ],
                [
                  "2. Prices Used",
                  "Actual Regulated Market Prices (incl. Taxes/Subsidies)",
                  "Shadow / Accounting Prices (True Scarcity Value!)",
                ],
                [
                  "3. Taxes & Subsidies",
                  "Tax = Outflow (−); Subsidy = Inflow (+)",
                  "Pure Transfer Payments inside society — EXCLUDED!",
                ],
                [
                  "4. Wages for Unemployed Labour",
                  "Full Statutory Minimum Wage (₹500/day)",
                  "Shadow Wage Rate (lower than ₹500 as opportunity output ≈ 0)",
                ],
                [
                  "5. Foreign Exchange (Imports/Exports)",
                  "Official RBI Exchange Rate",
                  "Shadow Exchange Rate (reflects true FX scarcity premium)",
                ],
                [
                  "6. Externalities (Pollution / Jobs)",
                  "Completely Ignored unless fined by law",
                  "Explicitly Quantified (+Rural Health/Jobs, −Carbon/Noise)",
                ],
                [
                  "7. UNIDO vs Little-Mirrlees (LM)",
                  "Single Private WACC Discount Rate",
                  "UNIDO = Domestic Consumption ₹ | LM = World Border Prices ($)",
                ],
              ],
            },
            decoders: [
              {
                symbolOrLine: "Taxes & Subsidies = Transfer Payments in SCBA",
                fullTitle: "Why SCBA Strips Taxes & Subsidies",
                side: "Rule",
                meaning:
                  "Ek factory ₹10 Cr GST deti hai toh private company ke liye wo kharcha hai, par Desh (Society) ke liye paisa bas company ki jeb se Government ki jeb mein gaya — net national wealth zero change!",
                whyDrOrCr:
                  "SCBA looks at real resource consumption (Steel, Power, Labour), NOT tax transfers.",
                howDerived:
                  "Social Value removes market distortions (tariffs, price controls, taxes).",
              },
            ],
            hinglishOrigin:
              "Metro rail ya village bridge shayad private financial sheet par loss dikhaye, par traffic jam kam karne, pollution ghatane aur jobs badhane se uska Social NPV massive positive hota hai — yahi SCBA napta hai!",
            whenToUse: "Evaluating public sector / ESG / infrastructure projects.",
            workedExample:
              "Private NPV = −₹5 Cr, Saved Commuter Time + Clean Air Benefit = +₹22 Cr ⇒ Social NPV = +₹17 Cr (Accept!).",
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules",
        items: [
          {
            id: "mba3u5-r1-dual-range-rule",
            title: "3-Step Transfer Price Goal Congruence Check",
            mode: "golden-rule",
            timeSaved: "30 sec",
            problemType: "Checking if internal transfer benefits parent company",
            ruleChain: [
              "Minimum TP (Seller Floor)",
              "Maximum TP (Buyer Ceiling)",
              "If Min ≤ Max ⇒ Transfer Internally!",
            ],
            stepByStep: [
              "Step 1: Seller Minimum TP = Outlay/VC per unit (internal) + Opportunity Cost (Lost Contribution).",
              "Step 2: Buyer Maximum TP = Lower of (External Market Purchase Price) OR (Buyer's Net Revenue minus Buyer's own processing costs).",
              "Step 3: Agar Seller Floor ≤ Buyer Ceiling, toh internal transfer company ka total profit badhayega; agar Seller Floor > Buyer Ceiling, toh Buyer ko bahar se kharidne do!",
            ],
            workedExample:
              "Seller Floor = ₹190, Buyer can buy outside @ ₹180 ⇒ Buy Outside! (Company saves ₹10/unit!).",
          },
          {
            id: "mba3u5-r2-confuse-mat-hona",
            title: "Confuse Mat Hona: Full Cost Transfer Trap & UNIDO vs Little-Mirrlees!",
            mode: "working-shortcut",
            timeSaved: "Exam Trap",
            problemType: "Avoiding Sub-optimal Transfer Pricing & SCBA errors",
            ruleChain: [
              "Full Cost includes Sunk Fixed O/H!",
              "Partial Capacity = Split Opportunity Cost!",
              "SCBA ≠ Only Non-Profit NGOs",
            ],
            stepByStep: [
              "TRAP 1 (Full Cost Transfer Trap): Agar Seller Division ke paas spare capacity hai aur wo Fixed Overhead (₹40) jodkar ₹150 Transfer Price maange, jabki Buyer ko bahar ₹135 mein mil raha hai — toh Buyer bahar chala jaayega aur company ₹25/unit (135 − 110 VC) gawa degi!",
              "TRAP 2 (Partial Spare Capacity): Agar Seller ko 1,000 internal units dene ke liye 600 spare units use karni ho (Opp Cost = 0) aur sirf 400 external sales cancel karni ho (Opp Cost = ₹80), toh TOTAL Minimum TP = (1,000 × 110) + (400 × 80) = ₹1,42,000 (₹142/u average)!",
              "TRAP 3 (UNIDO vs Little-Mirrlees): Dono SCBA frameworks same project ko mostly same rank dete hain — difference bas Numeraire (Measurement unit) ka hai: UNIDO Domestic Consumption Rupees use karta hai, Little-Mirrlees International Border Prices!",
            ],
            workedExample:
              "60% spare + 40% displaced capacity: Avg Minimum TP = VC + (0.40 × Lost Contribution)!",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory",
        items: [
          {
            id: "mba3u5-t1-tp-and-scba-theory",
            topic: "Transfer Pricing Objectives & SCBA (UNIDO vs Little-Mirrlees)",
            hinglishExplanation:
              "Transfer Pricing ek company ki do apni divisions ke beech ki billing price hai; SCBA ek project ka poore samaj aur economy par asar (Shadow Prices + Externalities) napta hai.",
            englishDefinition:
              "Transfer Pricing determines the internal price charged when one responsibility centre supplies goods or services to another within the same enterprise, balancing divisional autonomy with corporate goal congruence. Social Cost Benefit Analysis (SCBA) evaluates projects from the macro-economic standpoint using shadow prices and externalities.",
            keywords: [
              "Goal Congruence",
              "Divisional Autonomy",
              "Opportunity Cost",
              "Shadow Prices",
              "Externalities",
              "UNIDO",
              "Little-Mirrlees",
            ],
            propertiesOrRules: [
              {
                label: "3 Goals of Transfer Pricing",
                text: "(1) Goal Congruence (corporate profit maximized), (2) Fair Performance Evaluation of each division, (3) Divisional Autonomy + Tax Optimization (across countries).",
              },
              {
                label: "SCBA Steps",
                text: "Calculate Financial Cash Flows → Adjust for Taxes/Subsidies (transfers) → Apply Shadow Prices (FX, Labour, Capital) → Add/Subtract Externalities → Compute Social NPV & IRR.",
              },
            ],
            example:
              "Multinationals set cross-border transfer prices at Arm's Length under OECD/Indian Income Tax guidelines.",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "Market-Based Transfer Price",
            aMeans:
              "Uses external competitive market price (minus internal selling expenses saved).",
            b: "Cost-Plus Transfer Price",
            bMeans: "Uses Seller's Variable or Full Cost plus a fixed % mark-up.",
            whyDifferent:
              "Market price forces Seller to stay competitive; Full-Cost-Plus passes Seller's waste straight to Buyer!",
            examTip:
              "When a perfectly competitive intermediate market exists, Market Price is optimal!",
          },
          {
            a: "Transfer Price with Spare Capacity",
            aMeans: "Minimum TP = Internal Variable Cost only (Opportunity Cost = ₹0).",
            b: "Transfer Price at Full Capacity",
            bMeans:
              "Minimum TP = Internal Variable Cost + Lost Contribution from displaced outside sales.",
            whyDifferent:
              "Idle machines create zero lost contribution; full machines sacrifice real outside profit.",
            examTip:
              "Always check available spare capacity first in every Transfer Pricing problem!",
          },
          {
            a: "Commercial Financial Appraisal",
            aMeans:
              "Uses market prices, includes taxes/subsidies, and ignores social externalities.",
            b: "Social Cost Benefit Analysis (SCBA)",
            bMeans:
              "Uses Shadow Prices, removes tax/subsidy transfers, and quantifies environmental/social spillovers.",
            whyDifferent:
              "Private investor asks 'What do I earn?'; Government asks 'Does society gain net real welfare?'",
            examTip:
              "Taxes are an expense in Financial NPV, but IGNORED as neutral transfers in SCBA!",
          },
          {
            a: "UNIDO Approach (SCBA)",
            aMeans:
              "Converts foreign prices into Domestic Rupees in hands of average consumers (Social Rate of Discount).",
            b: "Little-Mirrlees (LM) Approach (SCBA)",
            bMeans:
              "Converts domestic non-traded inputs into Uncommitted Government Income at World Border Prices.",
            whyDifferent:
              "UNIDO measures in local consumption rupee terms; LM measures in international border-price terms.",
            examTip: "Both approaches handle Shadow Wages and Shadow Exchange Rates!",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Practicals",
        items: [
          {
            id: "mba3u5-ex1",
            topic: "Transfer Price Under Full vs Spare Capacity",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "Division P manufactures a component with Variable Cost ₹80/unit and Fixed Cost ₹30/unit. External Market Price is ₹140/unit (includes ₹10 selling cost NOT incurred on internal transfer). What is Minimum Transfer Price for Division Q under (i) Spare Capacity and (ii) Full Capacity?",
            options: [
              "(i) ₹80 | (ii) ₹130",
              "(i) ₹110 | (ii) ₹140",
              "(i) ₹80 | (ii) ₹140",
              "(i) ₹90 | (ii) ₹130",
            ],
            correctIndex: 0,
            workingSteps: [
              "(i) Spare Capacity: No external sales sacrificed ⇒ Opportunity Cost = ₹0 ⇒ Min TP = Internal VC = ₹80.",
              "(ii) Full Capacity: External Contribution = Market Price ₹140 − (VC ₹80 + Ext Sell Cost ₹10) = ₹50/unit.",
              "Min TP at Full Capacity = Internal VC (₹80) + Lost Contribution (₹50) = ₹130 (which also equals ₹140 − ₹10 saved selling cost!).",
            ],
            hinglishExplanation:
              "Spare capacity mein ₹0 opportunity cost ⇒ Floor ₹80. Full capacity par external sales par ₹50 contribution jaata hai ⇒ 80 + 50 = ₹130 (ya sidhe 140 Market − 10 saved selling = ₹130)!",
          },
          {
            id: "mba3u5-ex2",
            topic: "Partial Spare Capacity Transfer Pricing",
            difficulty: "Tricky",
            questionType: "Practical Problem",
            question:
              "Division X has 10,000 hrs capacity; current external demand takes 7,000 hrs. Each external unit sells for ₹150 (VC ₹90, takes 1 hr). Division Y needs 5,000 units internally. Find Minimum Transfer Price per unit for the 5,000-unit order.",
            options: ["₹114 / unit", "₹150 / unit", "₹90 / unit", "₹120 / unit"],
            correctIndex: 0,
            workingSteps: [
              "Spare capacity available = 10,000 − 7,000 = 3,000 units (Opportunity Cost = ₹0).",
              "Units requiring displacing external sales = 5,000 − 3,000 = 2,000 units.",
              "Lost Contribution per displaced unit = ₹150 − ₹90 = ₹60/unit ⇒ Total Opp Cost = 2,000 × 60 = ₹1,20,000.",
              "Total Minimum Cost for 5,000 u = (5,000 × ₹90) + ₹1,20,000 = 4,50,000 + 1,20,000 = ₹5,70,000 ⇒ ₹5,70,000 ÷ 5,000 = ₹114/unit.",
            ],
            hinglishExplanation:
              "3,000 units spare hain (Opp Cost 0), sirf 2,000 units external sales cancel karni padengi (₹60 contrib loss each = ₹1.20L). Total Floor = 4.50L + 1.20L = 5.70L ÷ 5,000 = ₹114/u!",
          },
          {
            id: "mba3u5-ex3",
            topic: "SCBA Social NPV Conversion",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "A public project shows Private Financial NPV of −₹2.0 Cr after paying ₹3.5 Cr in GST/Duties to Government and ₹4.0 Cr in wages to previously unemployed rural youth whose Shadow Wage is ₹1.5 Cr. Pollution mitigation saves society ₹1.0 Cr. Compute Social NPV.",
            options: ["+₹5.0 Cr", "+₹1.5 Cr", "+₹2.5 Cr", "+₹4.0 Cr"],
            correctIndex: 0,
            workingSteps: [
              "Start with Private Financial NPV = −₹2.0 Cr.",
              "Add back GST/Duties (neutral transfer payment to Govt, not real resource cost) = +₹3.5 Cr.",
              "Wage adjustment: Actual Paid ₹4.0 Cr − Shadow Wage ₹1.5 Cr = +₹2.5 Cr resource saving.",
              "Add Positive Externality (Pollution saved) = +₹1.0 Cr.",
              "Social NPV = −2.0 + 3.5 + 2.5 + 1.0 = +₹5.0 Cr (Socially Desirable!).",
            ],
            hinglishExplanation:
              "Private NPV (−2.0) mein Taxes (+3.5 Transfer wapas), Unemployed Shadow Wage saving (4.0 − 1.5 = +2.5), aur Clean Air Externality (+1.0) add karo = +₹5.0 Cr Social NPV!",
          },
          {
            id: "mba3u5-ex4",
            topic: "Goal Congruence Trap (Full Cost vs Market)",
            difficulty: "Basic",
            questionType: "Concept Check",
            question:
              "Supplying Division has 40% idle capacity and quotes Full Cost ₹125 (VC ₹75 + Fixed O/H ₹50) to Buying Division. Buying Division can buy the exact part from an external vendor for ₹105. What should Buying Division do if forced to pay ₹125 vs General Rule?",
            options: [
              "At ₹125 Buyer buys outside (Company loses ₹30/u); Under General Rule TP (₹75–₹105) Buyer buys inside & saves ₹30/u!",
              "Buying outside saves the company ₹20/u",
              "Seller makes ₹50 profit if Buyer buys outside",
              "General Rule recommends ₹125",
            ],
            correctIndex: 0,
            workingSteps: [
              "Actual extra cash outlay to make internally = ₹75 VC (₹50 Fixed O/H is sunk!).",
              "External purchase costs ₹105 cash ⇒ Making internally saves ₹105 − ₹75 = ₹30/unit!",
              "Charging ₹125 tricks Buyer into spending ₹105 outside, losing ₹30/unit corporate profit!",
            ],
            hinglishExplanation:
              "Company ko andar banane mein sirf ₹75 cash lagega aur bahar se ₹105 jayega (₹30 saving!). Par Full Cost ₹125 quote karne se Buyer bahar bhag jayega — yahi Full Cost Transfer Pricing ka classic trap hai!",
          },
        ],
      },
    ],
  },
];
