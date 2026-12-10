import type { StudyChapter } from "@/data/accounting-types";

export const part1Core1Chapters: StudyChapter[] = [
  {
    id: "ch1u1-gaap-standards",
    badge: "1.1",
    group: "framework",
    moduleLabel: "Ch 1 · Unit 1 · Theoretical Framework",
    title: "GAAP Concepts, Accounting Policies & Standards (AS / Ind AS)",
    marksWeightage: "6–10 Marks (Q1 Compulsory Base!)",
    updateNote:
      "Jan / May / Sept 2027 New Scheme: Q1 Compulsory mein True/False + Theory yahin se aati hai — G-C-A Fundamental Assumptions, Dual Aspect, Matching, Prudence, 4 Measurement Bases aur AS 1 Disclosures pakke rakho.",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "ch1-concepts-map",
    diagramIds: ["ch1-concepts-map", "dealer-golden-flow"],
    workingNotesBlueprint: {
      title: "ICAI Q1 Answer Structure Blueprint (Ch 1 · Unit 1)",
      subtitle:
        "True/False aur GAAP Concept questions mein exact Accounting Concept aur AS number cite karne par full marks milte hain.",
      items: [
        {
          wnLabel: "Q1 T/F Format",
          topic: "2-Mark True / False Structure",
          howToMake:
            "Line 1: Bold mein `True` ya `False` likho. Line 2: `Reason:` likhkar exact Concept / AS (e.g., Prudence, Going Concern, AS 1) quote karo.",
          icaiPreference: "Reason missing ho toh sirf True/False likhne par ZERO marks milte hain!",
        },
        {
          wnLabel: "Policy Note",
          topic: "AS 1 Disclosure & Policy Change",
          howToMake:
            "Pehle clarify karo ki G-C-A (Going Concern, Consistency, Accrual) assumed hain (follow par disclosure nahin, violation par mandatory). Accounting Policies hamesha Note 1 mein disclose hoti hain.",
          icaiPreference:
            "Policy change ke 3 valid conditions (Law, AS, Better Presentation) bullet mein likho.",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Formats & Dr/Cr Logic",
        items: [
          {
            id: "ch1u1-f1-gaap-impact",
            topic: "Accounting Concepts & Policies",
            name: "10 Golden Concepts & How They Drive Every Dr/Cr Format",
            formatSpec: {
              kind: "matrix",
              entityHeader: "ICAI Conceptual Foundation Map",
              title: "Concept → Direct Format Effect Mapping",
              periodHeader: "Jan / May / Sept 2027 Syllabus",
              subtitle: "Koi concept rattna nahin — har concept ek format ki line banata hai!",
              headers: [
                "Concept / Convention",
                "Core Rule (1-Liner)",
                "Kahan Dikhta Hai Format Mein?",
              ],
              rows: [
                [
                  "Business Entity",
                  "Owner aur Business alag hain",
                  "Capital = Liability (Cr.) & Drawings = Reduction (Dr.)",
                ],
                [
                  "Going Concern",
                  "Business chalta rahega (no liquidation)",
                  "Fixed Assets Historical Cost − Dep par (liquidation scrap par nahin)",
                ],
                [
                  "Accrual & Matching",
                  "Due hone par record karo, same year match",
                  "Outstanding Exp (+Liab), Prepaid Exp (+Asset), Depreciation",
                ],
                [
                  "Prudence (Conservatism)",
                  "Anticipate NO profit, provide ALL losses",
                  "Closing Stock at Lower of Cost/NRV; Provision for Bad Debts",
                ],
                [
                  "Money Measurement",
                  "Sirf ₹ mein measurable events",
                  "Employee loyalty / strike loss without ₹ figure NOT recorded",
                ],
                [
                  "Materiality",
                  "Chhoti items combine kar sakte ho",
                  "₹400 Stapler/Dustbin directly Misc Exp (Fixed Asset nahin!)",
                ],
                [
                  "Consistency",
                  "Same policy year after year",
                  "SLM ya WDV change sirf Law/AS/Better presentation par hi allowed",
                ],
              ],
            },
            decoders: [
              {
                symbolOrLine: "Capital = Liability (Cr.)",
                fullTitle: "Business Entity Concept",
                side: "Cr",
                meaning: "Owner ne ₹10L lagaya toh Business ke liye wo ₹10L karz hai.",
                whyDrOrCr:
                  "Business apni books banata hai, Owner ki personal books nahin → +Equity/Liability = Cr.",
                howDerived:
                  "Owner ke ghar ka kharcha (LIC, Income Tax) Drawings banakar Capital se ghataya jaata hai.",
              },
              {
                symbolOrLine: "Provision for Bad Debts",
                fullTitle: "Prudence / Conservatism Convention",
                side: "Cr",
                meaning: "Future mein doobne wale paise ke liye aaj hi P&L Dr. se reserve banana.",
                whyDrOrCr:
                  "P&L Dr. (Loss anticipate) aur Provision for Bad Debts Cr. (Debtors se minus).",
                howDerived:
                  "Prudence kehta hai profit kabhi inflate mat karo, par expected loss aaj hi book karo!",
              },
            ],
            hinglishOrigin:
              "GAAP (Generally Accepted Accounting Principles) accountants ki common bhasha hai — taaki Tata Ltd aur ek chhoti dukaan dono ki Balance Sheet duniya bhar ke banks aur CA same rule se padh sakein.",
            whenToUse:
              "Theory answers, Q1 True/False reasoning, aur Adjustment rationale likhne mein.",
            workedExample:
              "Closing stock Cost ₹80,000, NRV ₹72,000 → Prudence Concept ke kaaran ₹72,000 par value hoga!",
            examTrap:
              "Fundamental Accounting Assumptions (AS-1) sirf 3 hain: Going Concern, Consistency, Accrual (GCA). Agar ye follow kiye hain toh alag se disclose karne ki zaroorat nahin!",
            chartId: "ch1-cap-rev-chart",
          },
          {
            id: "ch1u1-f2-measurement-disclosure",
            topic: "Measurement Bases & AS-1 Policies",
            name: "4 Measurement Bases & AS-1 Policies Note Format",
            formatSpec: {
              kind: "matrix",
              entityHeader: "ICAI Conceptual & AS-1 Framework",
              title: "4 Valuation Bases & Mandatory Note 1 Disclosures",
              periodHeader: "Accounting Standards Framework (2027)",
              subtitle:
                "Historical Cost default hai, par har jagah Historical Cost nahin lagta — table dekho!",
              headers: ["Measurement Basis", "Valuation Logic", "ICAI Practical Example"],
              rows: [
                [
                  "1. Historical Cost",
                  "Acquisition date par pay kiya gaya original cash/fair price",
                  "Land, Machinery & Plant in Balance Sheet (less Dep)",
                ],
                [
                  "2. Current Cost",
                  "Aaj wahi ya equivalent asset kharidne ki replacement cost",
                  "Inflation / Current Cost Accounting estimates",
                ],
                [
                  "3. Realisable Value",
                  "Orderly sale mein aaj milne wala net cash (NRV)",
                  "Damaged Inventory, Realisation A/c at Dissolution",
                ],
                [
                  "4. Present Value",
                  "Future net cash inflows ki aaj ki discounted value",
                  "Long-term Lease receivables / Deferred payment dues",
                ],
              ],
            },
            decoders: [
              {
                symbolOrLine: "Historical Cost + Going Concern",
                fullTitle: "Why Market Value Ignored for Machinery?",
                side: "Rule",
                meaning:
                  "Machinery ko bechne ke liye nahin, use karne ke liye rakha gaya hai (Going Concern) — isliye market price badhne par B/S value nahin badhate.",
                whyDrOrCr:
                  "Machine Historical Cost minus Depreciation par hi rehti hai jab tak Revaluation na ho.",
                howDerived: "Objectivity (Purchase invoice proof) + Going Concern presumption.",
              },
            ],
            hinglishOrigin:
              "Bina common valuation rule ke koi owner apni zameen har saal khud ke andaze se ₹10 Cr ya ₹20 Cr dikha deta — isliye ICAI ne 4 clear measurement bases aur AS-1 policy disclosure rules banaye.",
            whenToUse: "Measurement bases short note aur True/False questions mein.",
            workedExample:
              "Damaged goods Cost ₹10,000, Selling Price ₹8,500, Repair ₹1,000 → Realisable Value = ₹7,500 par value hoga!",
            examTrap:
              "Accounting Policies (e.g. FIFO vs Wtd Avg) aur Accounting Estimates (e.g. Useful life 10 yrs vs 8 yrs) EK nahin hain!",
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules & Shortcuts",
        items: [
          {
            id: "ch1u1-r1-gca-disclosure",
            title: "AS-1 Disclosure Rule: Fundamental Assumptions vs Accounting Policies",
            mode: "golden-rule",
            timeSaved: "Zero T/F Mistake",
            problemType: "When is disclosure mandatory in Financial Statements?",
            ruleChain: [
              "G-C-A Followed → No Disclosure",
              "G-C-A Violated → MUST Disclose",
              "Policies (Dep/Inv) → ALWAYS Disclose",
            ],
            stepByStep: [
              "3 Fundamental Assumptions yaad rakho trick **G-C-A**: Going Concern, Consistency, Accrual.",
              "Agar G-C-A follow kiye gaye hain → Notes mein alag se likhne ki **zaroorat nahin**.",
              "Agar kisi ko **follow NAHIN kiya** (e.g., Cash basis apnaya ya Going Concern khatam) → Disclosure **MANDATORY** hai!",
              "Accounting Policies (jaise SLM vs WDV, FIFO vs Weighted Avg) **hamesha** Notes to Accounts mein disclose hoti hain!",
            ],
            workedExample:
              "Company follows Accrual → Silent ok. Company shifts from Accrual to Cash basis → Must disclose + state reason & effect!",
            pitfallWarning:
              "ICAI Q1 Trap: 'If Fundamental Accounting Assumptions are followed, specific disclosure is still required' → FALSE!",
          },
          {
            id: "ch1u1-r2-confuse-mat-hona",
            title:
              "Confuse Mat Hona (Unit 1.1 Traps): Policy vs Estimate, Prudence vs Secret Reserve & Realisation vs Accrual",
            mode: "golden-rule",
            timeSaved: "Saves 4–6 Marks",
            problemType: "Subtle GAAP concepts jahan Q1 True/False mein students galti karte hain",
            ruleChain: [
              "Policy Change = Law / AS / Better View",
              "Prudence ≠ Secret Reserve (Fair Estimate Only!)",
              "Accrual = When Earned/Incurred | Realisation = Ownership Transfer",
            ],
            stepByStep: [
              "Trap 1 (Policy Change Effect Nil): Agar Accounting Policy change hui aur current year profit par ₹0 impact hai, par **future years par material effect** padega → Tab bhi **Disclosure MANDATORY hai!**",
              "Trap 2 (SLM to WDV Change under Revised AS 10): Purane syllabus mein SLM↔WDV ko 'Change in Accounting Policy' bolte the; **Revised AS 10 ke mutabik yeh Change in Accounting ESTIMATE (Method of consumption)** hai, Policy change nahin!",
              "Trap 3 (Prudence vs Window Dressing / Secret Reserve): Prudence ka matlab jaanboojhkar Stock kam dikhana ya Secret Reserve banana BILKUL nahin hai — wo illegal manipulation hai!",
              "Trap 4 (Consistency Flexibility): Consistency ka matlab yeh nahin ki company kabhi method badal hi na sake — Law, AS, ya better presentation ke liye change bilkul allowed hai (with disclosure)!",
            ],
            workedExample:
              "Director says 'Prudence principle allows valuing Closing Stock 30% below Cost to save tax' → FALSE! Lower of Cost or NRV hi allowed hai, arbitrary undervaluation nahin.",
            pitfallWarning:
              "Money Measurement Concept ke kaaran Strike / Skilled CEO ki death se hone wala qualitative loss books mein record NAHIN hota jab tak exact monetary transaction na ho!",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory & True/False",
        items: [
          {
            id: "ch1u1-t1-measurement-bases",
            topic: "4 Measurement Bases & Accounting Standards (AS vs Ind AS)",
            hinglishExplanation:
              "Balance Sheet mein figures 4 bases par measure ho sakti hain: (1) Historical Cost (jitne mein kharida), (2) Current Cost (aaj kharidne ka rate), (3) Realisable Value (bechkar kitna milega), (4) Present Value (future cash flows ki aaj ki value). India mein AS (ICAI/MCA) SMEs/non-corporate aur Ind AS (IFRS converged) badi/listed companies par lagte hain.",
            englishDefinition:
              "The four measurement bases used in accounting are Historical Cost, Current Cost, Realisable (Settlement) Value and Present Value. Accounting Policies refer to specific accounting principles and methods of applying those principles adopted by an enterprise.",
            keywords: [
              "Historical Cost",
              "Current Cost",
              "Realisable",
              "Present Value",
              "Accounting Policies",
            ],
            propertiesOrRules: [
              {
                label: "Change in Policy",
                text: "Allowed ONLY when required by: (a) Statute/Law, (b) Accounting Standard, or (c) More appropriate presentation.",
              },
              {
                label: "4 Qualitative Char.",
                text: "Understandability, Relevance, Reliability, Comparability (URRC).",
              },
              {
                label: "Accounting Process",
                text: "Transactions → Journal → Ledger → Trial Balance → Adjustments → Final Accounts.",
              },
            ],
            exceptionsOrTraps: [
              "True/False Trap: 'Change in accounting policy does not require any disclosure if profit impact is nil' → FALSE! Any change having material effect in current OR future years must be disclosed.",
              "True/False Trap: 'Accounting estimates and Accounting policies mean the same thing' → FALSE! SLM to WDV is change in estimate under AS 10, not policy.",
            ],
            exceptionKeywords: ["estimate", "disclosed"],
            example:
              "Closing inventory measured at Realisable Value (NRV) when NRV < Historical Cost.",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "Accrual Basis of Accounting",
            aMeans:
              "Income aur Expense ko tab record karo jab wo EARN ya INCUR (due) ho jayein — cash mile ya baad mein.",
            b: "Cash Basis of Accounting",
            bMeans:
              "Sirf tab record karo jab actual Cash aaye ya jaaye (no Outstanding, no Prepaid).",
            whyDifferent:
              "Companies Act 2013 Section 128 companies ke liye sirf Accrual Basis allow karta hai, kyunki Cash Basis Matching Concept follow nahin karta aur true profit nahin dikhata.",
            examTip: "NPO R&P A/c = Cash Basis; I&E A/c & Company Final Accounts = Accrual Basis!",
          },
          {
            a: "Accounting Concepts (Basic Assumptions)",
            aMeans:
              "Foundational rules jo har business naturally maanta hai (Entity, Going Concern, Dual Aspect, Matching, Accrual).",
            b: "Accounting Conventions (Traditions)",
            bMeans:
              "Practical usage aur customs se nikli guidelines (Prudence, Materiality, Consistency, Full Disclosure).",
            whyDifferent:
              "Concepts logical foundations hain; Conventions un concepts par practical judgement aur caution apply karti hain.",
            examTip:
              "Prudence & Materiality Conventions hain jabki Going Concern, Entity & Dual Aspect Concepts!",
          },
          {
            a: "Accounting Policy (e.g. FIFO vs Wtd Avg)",
            aMeans:
              "Specific accounting principle aur usse apply karne ka method chosen by management.",
            b: "Accounting Estimate (e.g. Useful Life / Bad Debts %)",
            bMeans:
              "Uncertain items ke liye latest information par based approximation (Prospective adjustment!).",
            whyDifferent:
              "Revised AS 10 ke mutabik Depreciation method (SLM/WDV) change ab Change in Accounting Estimate hai, Policy change nahin!",
            examTip:
              "Policy change par AS-5 disclosure mandatory; Estimate change sirf prospectively apply hota hai!",
          },
          {
            a: "Realisation Concept",
            aMeans:
              "Revenue tab record karo jab ownership/services transfer ho jayein aur legal right to receive cash pakka ho.",
            b: "Matching Concept",
            bMeans:
              "Usi revenue ko kamane ke liye jitne expenses lage hain, unhe SAME period ke revenue se match karo.",
            whyDifferent:
              "Realisation batata hai INCOME kab likhni hai; Matching batata hai us income ke against EXPENSE kab likhna hai!",
            examTip:
              "Advance received from customer par income recognize nahin hoti kyunki Realisation abhi nahin hua!",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Examples & Practice",
        items: [
          {
            id: "ch1u1-ex1-tf-prudence",
            topic: "Prudence & Going Concern (ICAI Q1)",
            difficulty: "Tricky",
            questionType: "True / False (ICAI Q1)",
            question:
              "State True or False: 'Under the Prudence (Conservatism) concept, a firm can create Secret Reserves by deliberately undervaluing Closing Stock and overcharging Depreciation.'",
            options: [
              "FALSE — Prudence permits honest provision for expected losses, NOT deliberate creation of Secret Reserves.",
              "TRUE — Undervaluing assets is always encouraged under Conservatism.",
            ],
            correctIndex: 0,
            workingSteps: [
              "Conservatism / Prudence ka matlab hai fair & cautious estimate (jaise Closing Stock at Cost or NRV whichever is lower).",
              "Deliberately stock kam dikhana ya extra depreciation lagakar Secret Reserve banana True & Fair view violate karta hai.",
            ],
            hinglishExplanation:
              "Statement **FALSE** hai! Prudence precaution hai, manipulation nahin. Secret Reserve banana Accounting Standards aur Companies Act ke khilaaf hai.",
          },
          {
            id: "ch1u1-ex2-concept-match",
            topic: "Accounting Concepts Identification",
            difficulty: "Basic",
            questionType: "Concept Check",
            question:
              "A proprietor buys a ₹400 stapler & wastebasket having a useful life of 4 years and charges the entire ₹400 as 'Stationery Expense' instead of capitalising it as Fixed Asset and depreciating ₹100/yr. Which convention permits this?",
            options: [
              "Materiality Convention",
              "Business Entity Concept",
              "Dual Aspect Concept",
              "Historical Cost Concept",
            ],
            correctIndex: 0,
            workingSteps: [
              "₹400 business ke crores ke turnover ke samne insignificant (immaterial) amount hai.",
              "Materiality Convention kehta hai: chhoti-moti trivial items par unnecessary accounting cost mat lagao — seedha expense write-off kar do!",
            ],
            hinglishExplanation:
              "Option (A) **Materiality Convention** bilkul sahi hai! Materiality aur Prudence dono conventions hain jo practical sense laate hain.",
          },
          {
            id: "ch1u1-ex3-tf-policy-nil",
            topic: "Change in Accounting Policy (AS 1 / AS 5)",
            difficulty: "Exam",
            questionType: "True / False (ICAI Q1)",
            question:
              "State True or False: 'If a change in accounting policy has no material effect on the current year profit, disclosure of the change is not required even if it will materially affect future years.'",
            options: [
              "FALSE — Any change in accounting policy having material impact on current OR later periods must be disclosed.",
              "TRUE — Disclosures are required only when current year profit changes.",
            ],
            correctIndex: 0,
            workingSteps: [
              "AS-1 Paragraph 26 ke mutabik: agar policy change ka current year mein material impact na ho par future years mein ascertainably material effect ho, toh fact aur future expectation disclose karni mandatory hai.",
            ],
            hinglishExplanation:
              "Statement **FALSE** hai! AS-1 strictly kehta hai: current ya future period par material asar padne par disclosure zaroori hai.",
          },
          {
            id: "ch1u1-ex4-matching-accrual",
            topic: "Accrual & Matching Application",
            difficulty: "Basic",
            questionType: "Practical Problem",
            question:
              "On 1st October 2026, a trader paid ₹24,000 as Annual Fire Insurance Premium up to 30th Sept 2027. Books close on 31st March 2027. Under the Matching & Accrual concepts, how much is charged to P&L (2026–27) and shown as Prepaid Asset?",
            options: [
              "₹12,000 P&L Expense; ₹12,000 Prepaid Asset in B/S",
              "₹24,000 P&L Expense; ₹0 Prepaid Asset",
              "₹6,000 P&L Expense; ₹18,000 Prepaid Asset",
              "₹12,000 P&L Expense; ₹12,000 Liability in B/S",
            ],
            correctIndex: 0,
            workingSteps: [
              "1 Oct 2026 se 31 Mar 2027 = 6 months is saal ka expired expense = 24,000 × 6/12 = **₹12,000** (P&L Dr.).",
              "1 Apr 2027 se 30 Sept 2027 = 6 months agle saal ka benefit = **₹12,000** (Prepaid Insurance Asset in B/S).",
            ],
            hinglishExplanation:
              "Option (A) bilkul sahi hai! Matching Concept sirf is accounting year (Oct–Mar = 6m) ka expense ₹12,000 P&L mein allow karta hai.",
          },
        ],
      },
    ],
  },

  {
    id: "ch1u2-cap-rev-contingent",
    badge: "1.2",
    group: "framework",
    moduleLabel: "Ch 1 · Unit 2 · Classification & Provisions",
    title: "Capital vs Revenue Expenditure/Receipts & Contingent Liabilities",
    marksWeightage: "6–8 Marks",
    updateNote:
      "Jan / May / Sept 2027 Focus: Second-hand overhaul, Cinema exit door under Municipal Law, AS 26 Heavy Advt = 100% Revenue, Trial Run proceeds netting, aur Contingent Liability vs Contingent Asset distinction.",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "ch1-concepts-map",
    diagramIds: ["ch1-concepts-map"],
    workingNotesBlueprint: {
      title: "ICAI Working Notes & Disclosure Blueprint (Ch 1 · Unit 2)",
      subtitle:
        "Capital vs Revenue aur Contingent Liability answers mein exact capacity test aur AS 26/29 citation zaroori hai.",
      items: [
        {
          wnLabel: "Classification",
          topic: "3-Column Classification Table",
          howToMake:
            "Columns: `Item` | `Capital / Revenue` | `Reason (Ready-to-use / Capacity ↑ / AS 26)`. Trial run proceeds ke liye `Gross Trial Cost − Trial Sale Proceeds` step dikhao.",
          icaiPreference:
            "Municipal fire exit door ya legal title defense par 'No increase in earning capacity' phrase zaroor likho.",
        },
        {
          wnLabel: "Footnotes (AS-29)",
          topic: "Contingent Liability vs Provision Split",
          howToMake:
            "Balance Sheet ke neeche `Notes to Accounts` mein Contingent Liability (Bills Discounted, Disputed Suit) dikhao — main Balance Sheet total mein add MAT karo.",
          icaiPreference:
            "Contingent Asset ko Notes mein BHI mat likhna — sirf Probabilities check karo.",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Formats & Dr/Cr Logic",
        items: [
          {
            id: "ch1u2-f1-cap-rev-matrix",
            topic: "Expenditure & Receipt Classification",
            name: "Capital vs Revenue Expenditure & Receipt Classification Sheet",
            formatSpec: {
              kind: "matrix",
              entityHeader: "ICAI Paper 1 Solution Format (Q1 / Q2 Classification)",
              title: "ICAI Exam Classification Matrix: Kahan Jayega & Kyu Dr/Cr?",
              periodHeader: "Applicable for Jan / May / Sept 2027",
              subtitle: "Balance Sheet (Permanent Capital) vs Trading/P&L (Current Year Revenue)",
              headers: [
                "Item / Transaction",
                "Nature",
                "Treatment & Dr/Cr Effect",
                "Asli Reason (Rule)",
              ],
              rows: [
                [
                  "Wages paid for erecting new Machinery",
                  "Capital Exp",
                  "Machinery A/c Dr. (+Asset) — NOT Wages A/c!",
                  "Asset ko ready-to-use banane tak ke saare kharche Asset Cost mein capitalize hote hain.",
                ],
                [
                  "Overhaul expenses on second-hand Machine just bought",
                  "Capital Exp",
                  "Machinery A/c Dr. (+Asset)",
                  "Second-hand machine ko chalne layak banana uski acquisition cost ka hissa hai.",
                ],
                [
                  "Annual whitewash & routine repairs",
                  "Revenue Exp",
                  "Repairs A/c Dr. → P&L Dr.",
                  "Asset ki existing capacity maintain ho rahi hai, badh nahin rahi.",
                ],
                [
                  "Heavy Ad expenditure for new product launch",
                  "Revenue Exp (AS 26)",
                  "Advertisement A/c Dr. → P&L Dr. (Same Year)",
                  "AS 26 Intangible Assets Advertisement ko Deferred Revenue asset maan-ne se mana karta hai!",
                ],
                [
                  "Sale of old Furniture (Book Value ₹15k) for ₹18k",
                  "Capital Receipt + Revenue Gain",
                  "Bank Dr. 18k / To Furniture 15k / To Profit on Sale (P&L Cr.) 3k",
                  "₹15k asset recovery Capital Receipt hai; ₹3k extra profit Revenue gain (P&L Cr.) hai.",
                ],
              ],
            },
            decoders: [
              {
                symbolOrLine: "Capitalised in Asset A/c",
                fullTitle: "Asset Account Debit (Balance Sheet)",
                side: "Dr",
                meaning:
                  "Freight, Transit Insurance, Customs Duty, Installation wages directly Asset A/c mein Dr. hote hain.",
                whyDrOrCr:
                  "Asset ki future-benefit cost badh rahi hai (+Asset → Dr.), expense nahin hai.",
                howDerived:
                  "AS 10 (PPE): directly attributable cost to bring asset to working condition.",
              },
              {
                symbolOrLine: "Written off to P&L",
                fullTitle: "Revenue Expense Debit (Trading / P&L)",
                side: "Dr",
                meaning: "Usi saal ke profit mein se minus hota hai.",
                whyDrOrCr: "Benefit 12 months ke andar khatam ho jaata hai (+Expense → Dr.).",
                howDerived:
                  "Matching Concept: Jis saal revenue kamaya, usi saal ka operational kharcha deduct karo.",
              },
            ],
            hinglishOrigin:
              "Agar Capital aur Revenue ko mix kar diya (jaise Machine kharidne ko Purchases mein daal diya), toh Trading Profit bhi galat aayega aur Balance Sheet bhi jhoothi banegi! Isliye har bill aate hi pehle Nature check hoti hai.",
            whenToUse:
              "ICAI Q1(b) ya Q2 mein jab 5–6 mixed transactions dekar poochhe: 'Classify as Capital or Revenue with reason'.",
            workedExample:
              "Import duty ₹40,000 paid on Machine purchase → Machine A/c Dr. ₹40,000 (Capital). Routine service ₹4,000 → Repairs A/c Dr. ₹4,000 (Revenue).",
            examTrap:
              "Penalty/Fine paid to Govt (e.g. Customs fine for late clearance) is ALWAYS Revenue Loss (P&L Dr.), kabhi Asset mein add nahin hota!",
            chartId: "ch1-cap-rev-chart",
          },
          {
            id: "ch1u2-f2-as-disclosure",
            topic: "Notes to Accounts Format",
            name: "Balance Sheet Footnote & Contingent Liability Disclosure Format (AS-1 / AS-29)",
            formatSpec: {
              kind: "statement",
              entityHeader: "In the Books of M/s Horizon Enterprises",
              title: "Notes to Accounts (Contingent Liabilities & Policies)",
              periodHeader: "Forming Part of Balance Sheet as at 31st March 2027",
              headers: [
                "Note Particulars (Disclosures Below B/S)",
                "Details (₹)",
                "Remarks / Rule",
              ],
              rows: [
                { particulars: "Note 1: Significant Accounting Policies (AS-1)", isHeader: true },
                {
                  particulars: "Inventory Valuation (AS-2)",
                  indent: 1,
                  outerCol: "Cost or NRV (Lower)",
                },
                {
                  particulars: "Depreciation on Machinery (AS-10)",
                  indent: 1,
                  outerCol: "10% p.a. WDV",
                },
                { particulars: "Note 2: Contingent Liabilities (Footnote Only)", isHeader: true },
                {
                  particulars: "Bills Receivable discounted with Bank not yet matured",
                  indent: 1,
                  innerCol: "85,000",
                  outerCol: "Footnote",
                },
                {
                  particulars: "Disputed Income Tax demand under appeal (30% chance)",
                  indent: 1,
                  innerCol: "1,20,000",
                  outerCol: "Footnote",
                },
                {
                  particulars: "Uncalled liability on partly paid shares held",
                  indent: 1,
                  innerCol: "40,000",
                  outerCol: "Footnote",
                },
                {
                  particulars: "Total Disclosed Contingent Liabilities (NOT added to B/S!)",
                  isTotal: true,
                  outerCol: "2,45,000",
                },
              ],
            },
            decoders: [
              {
                symbolOrLine: "Notes to Accounts",
                fullTitle: "Off-Balance Sheet Mandatory Disclosure",
                side: "Rule",
                meaning:
                  "Contingent Liabilities Balance Sheet ke total mein add nahin hotin — sirf Footnote / Notes mein dikhti hain.",
                whyDrOrCr:
                  "No Journal Entry is passed until the event actually becomes probable (>50%).",
                howDerived:
                  "True & Fair view concept: Users (Banks/Investors) ko future possible risk pata hona chahiye.",
              },
            ],
            hinglishOrigin:
              "Final Accounts mein jo risks abhi confirm nahin hain (e.g. Discounted Bill abhi due nahin hua) unhe Ledger mein Dr/Cr nahin kar sakte, par chhupana bhi galat hai — isliye B/S ke neeche Notes Format bana.",
            whenToUse:
              "Bills of Exchange, Final Accounts aur Company Balance Sheet questions jab 'Bills discounted not yet matured' diya ho.",
            workedExample:
              "Bills ₹85,000 discounted on 15 March maturing on 18 April → 31 March B/S ke neeche ₹85,000 Contingent Liability dikhao!",
            examTrap:
              "Contingent Assets are NEVER disclosed in Notes to Accounts (Prudence Concept!).",
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules & Shortcuts",
        items: [
          {
            id: "ch1u2-r1-cap-rev-test",
            title: "Capital vs Revenue 3-Second Decision Filter",
            mode: "working-shortcut",
            timeSaved: "Full 4–6 Marks",
            problemType: "Kisi bhi expenditure/receipt ko Capital vs Revenue classify karna",
            ruleChain: [
              "1. Ready-to-use cost?",
              "2. Capacity / Life ↑?",
              "3. Non-recurring Asset?",
              "Else = Revenue!",
            ],
            stepByStep: [
              "Filter 1: Kya yeh kharcha Asset ko kharidne se lekar **first time start (put to use)** karne tak hua hai? → **Capital** (e.g. Second-hand car overhaul).",
              "Filter 2: Kya isse earning capacity **increase** hui (e.g. Cinema hall mein extra seats lagwayin, petrol engine ki jagah CNG)? → **Capital**.",
              "Filter 3: Kya sirf **existing condition maintain** hui ya statutory rule follow hua (e.g. Cinema hall extra exit door as per Govt order)? → **Revenue**.",
              "Filter 4: Legal fees for **new asset title** = Capital; Legal fees to **defend existing title** = Revenue!",
            ],
            workedExample:
              "₹2,50,000 spent on cinema hall: ₹1,50,000 for 50 extra seats (Capacity ↑ = Capital) + ₹1,00,000 for re-painting & fire exit door (Maintain/Govt order = Revenue).",
            pitfallWarning:
              "Agar question mein 'Repairs to put second-hand machine in working order' likha ho → Second-hand par immediate repairs bhi CAPITAL hai!",
            chartId: "ch1-cap-rev-chart",
          },
          {
            id: "ch1u2-r2-confuse-mat-hona",
            title:
              "Confuse Mat Hona (Unit 1.2 Traps): Second-Hand Overhaul, Legal Fees, Trial Run Netting & AS 26 Advt",
            mode: "golden-rule",
            timeSaved: "Saves 4–6 Marks",
            problemType:
              "Subtle Capital vs Revenue & AS 26 / Contingent traps jahan students galti karte hain",
            ruleChain: [
              "Trial Run Cost − Trial Run Sale Proceeds = Capitalised",
              "Legal Fee: Acquire Title = Cap | Defend Title = Rev",
              "Heavy Advt (AS 26) = 100% Revenue (NO Deferred!)",
            ],
            stepByStep: [
              "Trap 1 (Trial Run Sale Proceeds): Nayi machine test karte waqt ₹20,000 trial cost laga aur trial mein bane samples ₹4,000 mein bike → Net **₹16,000 Capitalise** hoga (₹4,000 P&L income nahin, Asset Cost se MINUS hota hai!).",
              "Trap 2 (Abnormal Wastage & Staff Training): Machine lagate waqt abnormal damage/idle wages ya staff training cost = **Revenue Expense** (Asset cost mein kabhi add NAHIN hota!).",
              "Trap 3 (Legal Fees Split): Zameen/Asset kharidte waqt Stamp Duty & Legal Title fee = **Capital**; par purani zameen par kisi ka case ladne (defend existing title) ki legal fee = **Revenue**!",
              "Trap 4 (Heavy Advertisement & Inauguration): Launch par ₹5,00,000 TV Advt = **100% Revenue Expense (AS 26)** usi saal P&L Dr. mein — 'Deferred Revenue Exp' mat likhna!",
              "Trap 5 (Receipts — Subsidy / Damages): Asset kharidne ke liye Govt Grant = **Capital Receipt**; Profit loss compensation = **Revenue Receipt**!",
            ],
            workedExample:
              "New Machine ₹2,00,000 + Freight ₹12,000 + Trial run ₹10,000 − Trial goods sold ₹2,000 + Staff training ₹8,000 = Capitalised Cost ₹2,20,000 only (Staff training ₹8,000 → P&L Revenue Expense!).",
            pitfallWarning:
              "Municipal Law ke under Cinema Hall mein extra Fire Exit Door banana = Revenue (no capacity increase), par extra balcony/seats = Capital!",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory & True/False",
        items: [
          {
            id: "ch1u2-t1-contingent",
            topic: "Contingent Liability vs Provision vs Contingent Asset",
            hinglishExplanation:
              "Court case chal raha hai: agar haarne ke chance **50% se zyada (Probable)** hain aur amount estimate ho sakta hai → **Provision** banao (B/S mein Liability). Agar chance kam hai (Possible, uncertain future event) → **Contingent Liability** (Notes to Accounts mein footnote!). Agar jeetne wale ho → **Contingent Asset** (Prudence ke kaaran B/S ya Notes mein bhi generally record NAHIN hota!).",
            englishDefinition:
              "A Contingent Liability is a possible obligation arising from past events whose existence will be confirmed only by uncertain future events, or a present obligation not probable to require outflow or not reliably measurable. Contingent liabilities are NOT recognised in financial statements but disclosed in Notes; Contingent Assets are neither recognised nor disclosed in financial statements.",
            keywords: [
              "possible obligation",
              "Contingent Liability",
              "disclosed in Notes",
              "Contingent Assets",
            ],
            propertiesOrRules: [
              {
                label: "Provision",
                text: "Present obligation + Probable outflow (>50%) + Reliable estimate → Recognised in P&L & Balance Sheet.",
              },
              {
                label: "Contingent Liab",
                text: "Possible obligation OR unreliable estimate → Disclosed ONLY as Footnote (e.g. Bills Discounted not yet matured, Disputed Tax).",
              },
              {
                label: "Contingent Asset",
                text: "Possible asset from past events → NEVER recognised in Balance Sheet (Prudence!).",
              },
            ],
            exceptionsOrTraps: [
              "True/False Trap: 'A contingent liability is provided for in the Profit & Loss Account' → FALSE! Only Provisions are charged to P&L; Contingent Liabilities are merely disclosed by way of Notes.",
              "True/False Trap: 'Bills discounted with bank but not yet matured is a contingent liability' → TRUE! If acceptor defaults, drawer has to pay bank.",
            ],
            exceptionKeywords: ["Notes", "Bills discounted"],
            example:
              "Pending lawsuit for ₹5,00,000 where lawyer says liability is possible (30% chance) → Contingent Liability in Footnote.",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "Provision",
            aMeans:
              "Known liability whose exact amount cannot be determined with certainty (e.g. Provision for Tax / Doubtful Debts).",
            b: "Reserve",
            bMeans:
              "Appropriation of profit kept aside to strengthen financial position (e.g. General Reserve, CRR).",
            whyDifferent:
              "Provision is a CHARGE against profit (P&L Dr. — loss ho toh bhi banana padta hai!). Reserve is an APPROPRIATION of profit (sirf profit hone par hi banta hai, P&L Appropriation Dr.).",
            examTip:
              "ICAI favourite T/F: 'Provision is an appropriation of profit' → FALSE! Provision is a charge against profit.",
          },
          {
            a: "Capital Loss",
            aMeans:
              "Fixed Asset bechne par loss ya Shares discount/issue loss — normal business trade se nahin.",
            b: "Revenue Loss",
            bMeans:
              "Normal business operation ka loss (Stock theft, Bad Debts, Goods sold below cost).",
            whyDifferent:
              "Revenue Loss hamesha Trading/P&L Dr. hota hai; Capital Loss ko Capital Reserve / Sec Premium se set off kiya ja sakta hai.",
            examTip: "Loss of Stock by fire = Revenue Loss (even if abnormal!).",
          },
          {
            a: "Contingent Liability (e.g. Discounted Bill / Court Case)",
            aMeans:
              "Possible obligation (<50% chance) ya unreliable estimate — Books mein koi Dr/Cr nahin.",
            b: "Contingent Asset (e.g. Claim Filed Against Supplier)",
            bMeans: "Possible future gain arising from past events — uncertain ki milega ya nahin.",
            whyDifferent:
              "Prudence kehta hai 'Anticipate NO profit, provide for ALL possible losses': Contingent Liability Balance Sheet ke neeche **Footnote/Notes** mein disclose hoti hai; Contingent Asset **B/S aur Notes dono mein NAHIN** dikhta!",
            examTip:
              "True/False: 'Contingent Asset is disclosed by way of Notes to Accounts' → FALSE (Only in Board's Report if inflow probable)!",
          },
          {
            a: "Legal Fee to Acquire Title / Building Extension",
            aMeans:
              "Asset ko pehli baar ownership/working condition mein laane ka kharcha (Stamp Duty, Registration, Title check).",
            b: "Legal Fee to Defend Existing Title / Suit",
            bMeans:
              "Pehle se owned property par koi case kar de toh apna haq bachane ki legal fees.",
            whyDifferent:
              "Acquire karne par naya asset milta hai = Capital Expenditure; Defend karne se koi naya asset ya capacity nahin badhti = Revenue Expenditure!",
            examTip:
              "Carriage on purchase of Machinery = Capital; Carriage on purchase of Goods = Direct Revenue (Trading Dr.)!",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Examples & Practice",
        items: [
          {
            id: "ch1u2-ex1-cap-rev-case",
            topic: "Capital vs Revenue Classification",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "M/s Metro Cinemas spent: (i) ₹1,20,000 on repairing & repainting old theatre before reopening; (ii) ₹3,00,000 on adding a new balcony increasing seating by 80 seats; (iii) ₹45,000 on constructing an extra exit door as mandated by Municipal Fire Act; (iv) ₹1,80,000 to purchase second-hand generator + ₹20,000 immediately spent to overhaul it before starting. Total Capital Expenditure kitna hai?",
            options: ["₹5,00,000", "₹5,45,000", "₹6,20,000", "₹4,80,000"],
            correctIndex: 0,
            workingSteps: [
              "(i) Repair & repainting existing old theatre = Revenue Exp (₹1,20,000) — just maintenance.",
              "(ii) New balcony adding 80 seats = Capital Exp (₹3,00,000) — earning capacity permanently increased!",
              "(iii) Extra exit door under Municipal order = Revenue Exp (₹45,000) — compulsory legal compliance without increasing capacity (classic ICAI Study Mat illustration!).",
              "(iv) Second-hand generator ₹1,80,000 + immediate overhaul ₹20,000 = Capital Exp (₹2,00,000) — put-to-use cost.",
              "Total Capital Expenditure = 3,00,000 + 2,00,000 = ₹5,00,000!",
            ],
            hinglishExplanation:
              "Sahi jawab **₹5,00,000**! ICAI Study Material ka classic trap hai item (iii): Municipal order par cinema hall ka exit door banana Revenue Expenditure maana jaata hai kyunki usse seats ya earning capacity nahin badhti!",
          },
          {
            id: "ch1u2-ex2-tf-deferred-adv",
            topic: "Heavy Advertisement (AS 26)",
            difficulty: "Exam",
            questionType: "True / False (ICAI Q1)",
            question:
              "State True or False: '₹6,00,000 spent on a massive TV advertisement campaign for launching a new product should be shown as Deferred Revenue Expenditure over 3 years in Balance Sheet.'",
            options: [
              "FALSE — Under AS 26, advertisement & promotional costs must be charged fully as Revenue Expense in P&L in the year incurred.",
              "TRUE — Benefit lasts 3 years so ₹2,00,000 per year should be written off.",
            ],
            correctIndex: 0,
            workingSteps: [
              "AS 26 (Intangible Assets) ke mutabik advertisement se koi identifiable intangible asset control nahin hota.",
              "Isliye poora ₹6,00,000 usi saal P&L Account mein Debit hoga!",
            ],
            hinglishExplanation:
              "Statement **FALSE** hai! ICAI latest syllabus mein AS 26 strictly lagta hai: Heavy Advertisement = 100% Revenue Expenditure in the same year!",
          },
          {
            id: "ch1u2-ex3-trial-run-netting",
            topic: "Trial Run Cost Netting & Staff Training (AS 10)",
            difficulty: "Tricky",
            questionType: "Practical Problem",
            question:
              "A factory bought new CNC Machine ₹5,00,000, paid Import Duty ₹40,000, Freight ₹15,000, Staff Training ₹25,000, and Trial Run Testing ₹30,000. Goods produced during trial run were sold for ₹12,000. What amount is Capitalised as Machine Cost?",
            options: ["₹5,73,000", "₹5,85,000", "₹5,98,000", "₹6,10,000"],
            correctIndex: 0,
            workingSteps: [
              "Machine Base Price + Import Duty + Freight = 5,00,000 + 40,000 + 15,000 = ₹5,55,000.",
              "Net Trial Run Cost = ₹30,000 − Trial Sample Sale Proceeds ₹12,000 = **₹18,000** (Capitalised!).",
              "Staff Training ₹25,000 = Strictly **Revenue Expense** u/AS 10 (Excluded!).",
              "Total Capitalised Machine Cost = 5,55,000 + 18,000 = **₹5,73,000**!",
            ],
            hinglishExplanation:
              "Option (A) **₹5,73,000** sahi hai! Trial run ke sample bechkar mile ₹12,000 Machine cost se MINUS hote hain, aur Staff Training P&L mein jaata hai!",
            calcHint: "500000 + 40000 + 15000 + 30000 - 12000 =",
          },
          {
            id: "ch1u2-ex4-tf-contingent",
            topic: "Contingent Liability Recognition (ICAI Q1)",
            difficulty: "Basic",
            questionType: "True / False (ICAI Q1)",
            question:
              "State True or False: 'A Contingent Liability for bills discounted with bank not yet matured is shown on the Liabilities side of the Balance Sheet and added to Balance Sheet Total.'",
            options: [
              "FALSE — Contingent Liabilities are never added to Balance Sheet totals; they are disclosed only by way of Notes/Footnote.",
              "TRUE — All liabilities whether actual or contingent must be added to Total Liabilities.",
            ],
            correctIndex: 0,
            workingSteps: [
              "Bills discounted not yet matured ek possible (contingent) liability hai jab tak acceptor default na kare.",
              "Isliye isse sirf Balance Sheet ke neeche Notes to Accounts mein disclose karte hain.",
            ],
            hinglishExplanation:
              "Statement **FALSE** hai! Contingent Liability sirf Footnote mein aati hai, main Balance Sheet total mein nahin!",
          },
        ],
      },
    ],
  },

  {
    id: "ch2u1-journal-gst",
    badge: "2.1",
    group: "framework",
    moduleLabel: "Ch 2 · Unit 1 · Accounting Process",
    title: "Journal Entries, Trade/Cash Discount, GST & Ledger Balancing",
    marksWeightage: "6–8 Marks",
    updateNote:
      "Jan / May / Sept 2027 Coverage: Compound Journal Entries, Trade vs Partial Cash Discount, Input/Output CGST-SGST-IGST Set-off & Reversal (Drawings/Fire/Free Samples), aur T-Ledger Dr./Cr. Post-Total b/d!",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "ch2-books-to-ledger",
    diagramIds: ["ch2-books-to-ledger", "dealer-golden-flow"],
    workingNotesBlueprint: {
      title: "ICAI Working Notes Blueprint (Ch 2 · Unit 1: Journal & Ledger)",
      subtitle:
        "Compound discount aur GST entries mein percentage split working notes ke bina full step marks nahin milte.",
      items: [
        {
          wnLabel: "W.N. 1",
          topic: "Trade Discount, Freight & Partial Cash Discount Order",
          howToMake:
            "Step 1: `List Price − Trade Discount = Net Invoice Value`. Step 2: `Cash Discount` sirf paid portion par calculate karo. Step 3: Agar GST ho: `(List Price − TD) + Packing = Taxable Value`, phir `+ CGST/SGST`.",
          icaiPreference:
            "Trade Discount ko kabhi Journal mein alag account mat kholna — sirf working note mein ghatao!",
        },
        {
          wnLabel: "W.N. 2",
          topic: "Ledger Balancing & GST Reversal",
          howToMake:
            "Goods withdrawn for Drawings / Free Samples / Loss by Fire par `Purchases A/c Cr.` ke saath originally claimed `Input CGST/SGST` bhi Credit (reverse) hota hai agar GST applicable ho!",
          icaiPreference:
            "Ledger T-Account mein `Balance b/d` hamesha totals ki double line ke NEECHE kholo.",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Formats & Dr/Cr Logic",
        items: [
          {
            id: "ch2u1-f1-compound-gst-journal",
            topic: "Compound Journal & GST",
            name: "Handwritten Journal Register (Trade + Cash Discount, GST & Input Reversal)",
            formatSpec: {
              kind: "journal",
              entityHeader: "In the Books of M/s Horizon Traders",
              title: "Journal Proper / Original Entries (With Discounts & GST)",
              periodHeader: "For the month of May 2027",
              subtitle:
                "Standard 5-Column Journal Logic: Date | Particulars | L.F. | Dr. (₹) | Cr. (₹)",
              entries: [
                {
                  date: "May 04",
                  lines: [
                    { side: "Dr", account: "Purchases A/c (50,000 − 10% TD)", amount: "45,000" },
                    { side: "Dr", account: "Input CGST A/c (6%)", amount: "2,700" },
                    { side: "Dr", account: "Input SGST A/c (6%)", amount: "2,700" },
                    { side: "Cr", account: "Alpha Mills A/c", amount: "50,400" },
                  ],
                  narration:
                    "Being intra-state credit purchase at 10% TD plus 12% GST (6% CGST + 6% SGST)",
                  logicTip: "Trade Discount pehle minus (45,000); phir GST 45,000 par nikla!",
                },
                {
                  date: "May 10",
                  lines: [
                    { side: "Dr", account: "Bank A/c", amount: "41,040" },
                    { side: "Dr", account: "Discount Allowed A/c (5% on 43,200)", amount: "2,160" },
                    { side: "Dr", account: "Rohan A/c (40% Credit)", amount: "28,800" },
                    { side: "Cr", account: "Sales A/c (80,000 − 10% TD)", amount: "72,000" },
                  ],
                  narration: "Being goods sold at 10% TD; 60% received by cheque after 5% CD",
                  logicTip: "Cash Discount SIRF paid portion ₹43,200 par laga!",
                },
                {
                  date: "May 18",
                  lines: [
                    { side: "Dr", account: "Drawings A/c (Cost + GST Reversal)", amount: "5,600" },
                    { side: "Cr", account: "Purchases A/c (Cost Price)", amount: "5,000" },
                    { side: "Cr", account: "Input CGST A/c (6%)", amount: "300" },
                    { side: "Cr", account: "Input SGST A/c (6%)", amount: "300" },
                  ],
                  narration:
                    "Being goods withdrawn by proprietor for personal use; input GST reversed",
                  logicTip:
                    "Free Samples / Drawings / Loss by Fire par Input GST reverse hota hai!",
                },
              ],
            },
            decoders: [
              {
                symbolOrLine: "Input GST vs Output GST",
                fullTitle: "Purchase Tax Credit (Asset) vs Sale Tax Liability",
                side: "Both",
                meaning:
                  "Purchase par pay kiya GST (`Input GST`) humara Asset/Credit hai (Dr.); Sale par vasoola GST (`Output GST`) Govt ko dena hai (Cr.).",
                whyDrOrCr:
                  "Purchases badhne par Input GST Dr.; Goods bina sale ke kam hone (Drawings/Fire) par Input GST Cr.!",
                howDerived: "CGST Act Sec 17(5) blocked credit on personal use/lost goods.",
              },
            ],
            hinglishOrigin:
              "Journal accountancy ki pehli handwritten chronological diary hai — har transaction date-wise narrations ke saath yahi record hoti hai before Ledger posting.",
            whenToUse:
              "Opening entries, compound discount entries, GST transactions, Bad Debts recovery aur adjusting entries.",
            workedExample:
              "Goods ₹20,000 + 18% IGST (Inter-state) lost by fire: `Loss by Fire Dr. 23,600 / To Purchases 20,000 / To Input IGST 3,600`!",
            examTrap:
              "Intra-state (same state) = CGST + SGST (half-half); Inter-state (different state) = single IGST!",
          },
          {
            id: "ch2u1-f2-ledger-balancing",
            topic: "T-Ledger Balancing",
            name: "Standard Handwritten T-Ledger Format (c/d Closing & Post-Total b/d)",
            formatSpec: {
              kind: "ledger",
              entityHeader: "In the Books of M/s Aarav Traders",
              title: "Mohan's Account (Debtor · Personal A/c)",
              periodHeader: "For the month of April 2027",
              subtitle:
                "ICAI Handwritten Rule: 'By Balance c/d' totals ke upar, aur next month 'To Balance b/d' double line ke NEECHE!",
              drRows: [
                { date: "Apr 01", particulars: "To Balance b/d", amount: "12,000" },
                { date: "Apr 06", particulars: "To Sales A/c", amount: "25,000" },
              ],
              crRows: [
                { date: "Apr 14", particulars: "By Sales Return A/c", amount: "3,000" },
                { date: "Apr 22", particulars: "By Cash A/c", amount: "20,000" },
                { date: "Apr 22", particulars: "By Discount Allowed A/c", amount: "500" },
                {
                  date: "Apr 30",
                  particulars: "By Balance c/d",
                  amount: "13,500",
                  isBalance: true,
                },
              ],
              drTotal: "37,000",
              crTotal: "37,000",
              postTotalDrRows: [
                {
                  date: "May 01",
                  particulars: "To Balance b/d",
                  amount: "13,500",
                  isBalance: true,
                },
              ],
              balanceNote:
                "Debit Total (₹37,000) > Credit Total (₹23,500) ⇒ Closing ₹13,500 is a DEBIT Balance (reopens on Dr. side on May 01)!",
            },
            decoders: [
              {
                symbolOrLine: "Nominal vs Real/Personal Closing",
                fullTitle: "Balance c/d vs Transfer to Trading/P&L",
                side: "Both",
                meaning:
                  "Personal & Real Accounts mein `Balance c/d` nikalkar Balance Sheet mein jaate hain; Nominal Accounts (Rent, Salary, Sales) year-end par `Trading / P&L A/c` mein close ho jaate hain (`To/By P&L A/c`, unka c/d nahin bachta!).",
                whyDrOrCr:
                  "Nominal accounts sirf 1 saal ki income/expense ginte hain, agle saal zero se start hote hain.",
                howDerived: "Matching & Periodicity Concept.",
              },
            ],
            hinglishOrigin:
              "Journal mein dates mix rehti hain — agar ek customer Mohan ka poora hisab 1 page par dekhna ho toh saari entries Ledger A/c mein ikattha hoti hain.",
            whenToUse: "Har Ledger posting aur account balancing question mein.",
            workedExample:
              "Total Dr ₹37,000 − Total Cr ₹23,500 = `By Balance c/d ₹13,500` on Apr 30 → `To Balance b/d ₹13,500` on May 01!",
            examTrap:
              "Nominal accounts (Salary, Rent, Interest) ke saamne year-end par `Balance c/d` MAT likhna — unhe `By/To Profit & Loss A/c` karke close karte hain!",
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules & Shortcuts",
        items: [
          {
            id: "ch2u1-r1-trade-vs-cash-disc",
            title: "Trade Discount vs Cash Discount Calculation Order (TD First, CD After!)",
            mode: "working-shortcut",
            timeSaved: "Zero Calculation Slip",
            problemType: "List price par Trade Discount + Cash Discount dono saath aa jayein",
            ruleChain: [
              "List Price",
              "− Trade Discount (No Entry)",
              "= Invoice Price",
              "− Cash Discount (On PAID Amt!)",
            ],
            stepByStep: [
              "Step 1: List/Catalogue Price mein se **Trade Discount** ghatao → Jo bacha wo hai **Actual Sale/Purchase Value** (isi par entry hogi, TD ki koi entry nahin!).",
              "Step 2: Agar Cash/Cheque mein kuch portion turant pay hua hai, toh **Cash Discount SIRF PAID PORTION par** calculate karo (udhaar wale hisse par nahin!).",
              "Step 3: Agar GST bhi ho, toh order hai: `(List Price − Trade Discount) + Packing = Taxable Value`, phir `+ GST`!",
            ],
            workedExample:
              "Goods List Price ₹1,00,000 sold at 10% TD and 2% CD; buyer pays 50% cash immediately. Net Sale = 90,000. 50% = ₹45,000 par 2% CD = ₹900! Entry: `Cash Dr. 44,100, Disc Allowed Dr. 900, Buyer Dr. 45,000 To Sales 90,000`.",
            pitfallWarning:
              "Cash Discount poore ₹90,000 par mat lagana — sirf jitne hisse ka **prompt cash payment** mila (₹45,000) us par lagta hai!",
            chartId: "ch2-subsidiary-chart",
          },
          {
            id: "ch2u1-r2-confuse-mat-hona",
            title:
              "Confuse Mat Hona (Unit 2.1 Traps): GST Input Reversal, Bad Debts Recovered, Discount Reversal & Opening Entry",
            mode: "golden-rule",
            timeSaved: "Saves 4–6 Marks",
            problemType: "Journal mein GST, Dishonoured Cheque Discount aur Bad Debts traps",
            ruleChain: [
              "Free Samples / Fire / Drawings → Reverse Input GST!",
              "Cheque Dishonour → Reverse Cash Discount Too!",
              "Nominal Ledger Closes to P&L (NO Balance c/d!)",
            ],
            stepByStep: [
              "Trap 1 (GST Input Reversal): Purchase par Input CGST/SGST Debit kiya tha. Agar wahi maal Owner le jaaye (`Drawings`), Free Sample baante, Charity de ya Aag mein jale → `Purchases Cr.` ke saath **`To Input CGST / SGST`** bhi Credit karo!",
              "Trap 2 (Dishonoured Cheque Discount Reversal): Customer ne ₹9,800 ka cheque diya + ₹200 Cash Discount liya. Cheque bounce hua → `Customer Dr. 10,000 / To Bank 9,800 / To Discount Allowed 200` (discount bhi wapas cancel!).",
              "Trap 3 (Nominal vs Personal Balancing): Year end par Rent/Purchases/Sales Ledger mein `By/To Balance c/d` nahin likhte — unhe `Trading / P&L A/c` mein transfer karke close karte hain!",
              "Trap 4 (Opening Journal Entry Goodwill / Cap Reserve): Agar Opening Assets > Opening Liabilities + Capital given ho → Difference = `Capital Reserve Cr.`; agar Assets < Liabilities → Difference = `Goodwill Dr.`!",
            ],
            workedExample:
              "Opening Assets ₹5,00,000; Opening Liabilities ₹1,80,000 ⇒ Opening Capital = ₹3,20,000 (`Assets Dr. 5,00,000 To Liabilities 1,80,000 To Capital 3,20,000`).",
            pitfallWarning:
              "Bad Debts Recovered ko kabhi Debtor ke Personal Ledger mein Credit mat karna — hamesha `Bad Debts Recovered A/c Cr.`!",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory & True/False",
        items: [
          {
            id: "ch2u1-t1-journal-ledger-gst",
            topic: "Journal Sub-division, Compound Entries & GST Set-Off Mechanism",
            hinglishExplanation:
              "Journal ko 'Book of Original Entry' aur Ledger ko 'Principal Book of Final Entry' bolte hain. GST system mein purchase par pay kiya tax (`Input Tax`) sale par collected tax (`Output Tax`) se adjust hota hai; sirf net extra Output Tax Govt ko jama karna padta hai!",
            englishDefinition:
              "A Journal is the book of original entry where transactions are first recorded in chronological order with narrations, whereas a Ledger is the principal book containing classified accounts to ascertain balances.",
            keywords: ["Book of Original Entry", "Principal Book", "Compound Entry", "Input Tax"],
            propertiesOrRules: [
              {
                label: "Journal Folio (J.F.)",
                text: "Filled in Ledger; Ledger Folio (L.F.) filled in Journal — cross-reference!",
              },
              {
                label: "IGST Set-Off",
                text: "Input IGST pehle Output IGST, phir Output CGST / SGST ke against set off hota hai.",
              },
              {
                label: "Purchase Return GST",
                text: "Purchase Return hone par `To Purchase Return` ke saath `To Input CGST/SGST` bhi reverse hota hai.",
              },
            ],
            exceptionsOrTraps: [
              "True/False Trap: 'Trade discount is recorded in a separate Trade Discount Account in the ledger' → FALSE! Only Cash Discount is recorded; Trade Discount is deducted upfront from invoice price.",
              "True/False Trap: 'Nominal accounts always show a Balance c/d at the end of the accounting year' → FALSE! They are closed by transfer to Trading or P&L Account.",
            ],
            exceptionKeywords: ["Cash Discount", "Trading or P&L Account"],
            example:
              "Salary A/c ₹60,000 at year-end closes via `P&L A/c Dr. 60,000 To Salary A/c 60,000`.",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "Trade Discount",
            aMeans:
              "List price par bulk buying ke liye reduction — Bill mein hi minus, books mein koi account NAHIN.",
            b: "Cash Discount",
            bMeans:
              "Prompt payment par milta/diya jaata hai — Books mein `Discount Allowed (Dr.) / Received (Cr.)` record hota hai.",
            whyDifferent:
              "Trade Discount quantity par (Cash aur Credit dono par milta hai); Cash Discount sirf prompt debt settlement par milta hai!",
            examTip: "Agar Trade Discount ka alag account khol diya toh ICAI marks kaat leta hai!",
          },
          {
            a: "Journal (Book of Original Entry)",
            aMeans: "Date-wise chronological record of all transactions with narrations.",
            b: "Ledger (Principal Book)",
            bMeans: "Account-wise analytical record (har person/asset/expense ka ek alag page).",
            whyDifferent:
              "Journal se kisi ek customer ka balance nahin milta; Ledger balancing se Trial Balance banta hai!",
            examTip: "Posting = Journal se Ledger; Balancing = Ledger mein c/d nikaalna!",
          },
          {
            a: "Balance c/d (Real & Personal A/cs)",
            aMeans:
              "Period end par agle saal carry forward hone wala balance (Balance Sheet mein jaata hai).",
            b: "Transfer to Trading / P&L (Nominal A/cs)",
            bMeans:
              "Saare Expenses aur Revenues year-end par Trading/P&L mein close hote hain (no c/d!).",
            whyDifferent:
              "Assets & Liabilities next year carry hote hain; Kharche & Kamai sirf usi saal ka profit nikaal kar zero ho jaate hain!",
            examTip:
              "Outstanding Salary/Prepaid Rent Personal A/cs hain isliye unka Balance c/d banta hai!",
          },
          {
            a: "Input CGST/SGST on Normal Saleable Purchases",
            aMeans: "Asset (Credit claimed against Output GST liability).",
            b: "Input CGST/SGST on Free Samples / Drawings / Fire Loss",
            bMeans: "Claimed Input Credit reverse karna padta hai (`To Input CGST/SGST Cr.`).",
            whyDifferent:
              "GST law ke mutabik jab goods taxable sale mein use na hon toh unka Input Credit nahin mil sakta!",
            examTip: "Purchase Return & Sales Return par bhi proportionate GST reverse hota hai!",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Examples & Practice",
        items: [
          {
            id: "ch2u1-ex1-td-cd-compound",
            topic: "Trade Discount + Partial Cash Discount",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "Sold goods to Rohan of List Price ₹80,000 at 10% Trade Discount and 5% Cash Discount. Rohan paid 60% of the amount immediately by cheque (deposited same day). What amount is debited to Bank A/c and Discount Allowed A/c?",
            options: [
              "Bank Dr. ₹41,040; Discount Allowed Dr. ₹2,160; Rohan Dr. ₹28,800",
              "Bank Dr. ₹39,600; Discount Allowed Dr. ₹3,600; Rohan Dr. ₹28,800",
              "Bank Dr. ₹43,200; Discount Allowed Dr. ₹0; Rohan Dr. ₹28,800",
              "Bank Dr. ₹68,400; Discount Allowed Dr. ₹3,600; Rohan Dr. ₹0",
            ],
            correctIndex: 0,
            workingSteps: [
              "Step 1: List Price = ₹80,000 − 10% TD (₹8,000) → Net Sales = ₹72,000.",
              "Step 2: 60% immediate payment portion = 60% of 72,000 = ₹43,200; 40% Credit = ₹28,800.",
              "Step 3: 5% Cash Discount ONLY on ₹43,200 = ₹2,160 ⇒ Bank Dr. = 43,200 − 2,160 = **₹41,040**!",
            ],
            hinglishExplanation:
              "Option (A) sahi hai! Trade Discount ₹8,000 bill par kat gaya aur Cash Discount ₹2,160 sirf immediate ₹43,200 par laga!",
            calcHint: "80000 - 10 % = 72000 × 60 % = 43200 × 5 % =",
          },
          {
            id: "ch2u1-ex2-gst-samples",
            topic: "GST Input Tax Reversal on Free Samples",
            difficulty: "Tricky",
            questionType: "Practical Problem",
            question:
              "A dealer bought goods for ₹1,00,000 paying 6% CGST and 6% SGST. Later, goods costing ₹10,000 were distributed as Free Samples. What is the amount debited to Advertisement A/c?",
            options: ["₹11,200", "₹10,000", "₹10,600", "₹12,000"],
            correctIndex: 0,
            workingSteps: [
              "Goods distributed as free samples = Cost ₹10,000 → `Purchases A/c Cr. ₹10,000`.",
              "Purchase par liya gaya 6% CGST (₹600) + 6% SGST (₹600) = ₹1,200 reverse karna hoga (`To Input CGST ₹600`, `To Input SGST ₹600`).",
              "Total Advertisement A/c Dr. = 10,000 + 600 + 600 = **₹11,200**!",
            ],
            hinglishExplanation:
              "Option (A) **₹11,200** sahi hai! Free samples par input tax credit reverse hokar Advertisement cost mein jud jaata hai!",
          },
          {
            id: "ch2u1-ex3-dishonour-discount",
            topic: "Dishonoured Cheque with Discount Reversal",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "Received a cheque of ₹19,500 from Kabir in full settlement of ₹20,000 (allowed ₹500 cash discount) and deposited same day. Later, the cheque was dishonoured by bank. Pass the Dishonour Journal Entry.",
            options: [
              "Kabir Dr. ₹20,000 / To Bank ₹19,500 / To Discount Allowed ₹500",
              "Kabir Dr. ₹19,500 / To Bank ₹19,500",
              "Bank Dr. ₹19,500, Discount Allowed Dr. ₹500 / To Kabir ₹20,000",
              "Kabir Dr. ₹20,000 / To Cash ₹19,500 / To Discount Received ₹500",
            ],
            correctIndex: 0,
            workingSteps: [
              "Receipt entry thi: `Bank Dr 19,500, Discount Allowed Dr 500 / To Kabir 20,000`.",
              "Dishonour par poori receipt reverse hoti hai: Kabir se ab poore ₹20,000 maangenge, Bank ₹19,500 se ghata aur diya gaya ₹500 discount cancel (`Cr.`)!",
            ],
            hinglishExplanation:
              "Option (A) sahi hai! Cheque bounce hone par discount ki chhoot bhi khatam ho jaati hai!",
          },
          {
            id: "ch2u1-ex4-opening-entry",
            topic: "Opening Journal Entry (Balancing Figure)",
            difficulty: "Basic",
            questionType: "Practical Problem",
            question:
              "On 1 April 2027, balances were: Cash ₹25,000; Stock ₹60,000; Machinery ₹1,40,000; Debtors ₹45,000; Creditors ₹50,000; Bank Loan ₹70,000. What is Capital in the Opening Entry?",
            options: ["₹1,50,000 Cr.", "₹2,70,000 Cr.", "₹1,20,000 Dr.", "₹1,70,000 Cr."],
            correctIndex: 0,
            workingSteps: [
              "Total Assets (Dr.) = 25,000 + 60,000 + 1,40,000 + 45,000 = ₹2,70,000.",
              "Total Outside Liabilities (Cr.) = 50,000 + 70,000 = ₹1,20,000.",
              "Opening Capital (Bal Fig Cr.) = 2,70,000 − 1,20,000 = **₹1,50,000**!",
            ],
            hinglishExplanation:
              "Option (A) **₹1,50,000 Cr.** bilkul sahi hai — Accounting Equation: `Assets = Liabilities + Capital`!",
          },
        ],
      },
    ],
  },

  {
    id: "ch2u2-cash-petty-book",
    badge: "2.2",
    group: "framework",
    moduleLabel: "Ch 2 · Unit 2 · Cash & Banking Records",
    title: "Cash Book (1/2/3-Column, Contra, Overdraft) & Analytical Petty Cash",
    marksWeightage: "8–10 Marks",
    updateNote:
      "Jan / May / Sept 2027 Focus: Single, Double (Cash+Bank with Overdraft) & Triple-Column Cash Book, Contra Entry (C), Cheque Kept vs Later Deposit, aur Analytical Imprest Petty Cash Book!",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "ch2-books-to-ledger",
    diagramIds: ["ch2-books-to-ledger", "ch2-subsidiary-flow"],
    workingNotesBlueprint: {
      title: "ICAI Working Notes Blueprint (Ch 2 · Unit 2: Cash & Petty Cash Book)",
      subtitle:
        "Cash Book questions mein Contra entries, Discount posting notes aur cheque timing notes par direct marks milte hain.",
      items: [
        {
          wnLabel: "W.N. 1",
          topic: "Discount Columns Posting & Non-Balancing Note",
          howToMake:
            "Discount Allowed (Dr.) aur Discount Received (Cr.) columns ko sirf total karo (c/d mat nikaalo!) aur neeche note likho: *'Totals posted to Dr. of Discount Allowed A/c & Cr. of Discount Received A/c.'*",
          icaiPreference:
            "2-Column Cash Book (Cash + Bank only) mein Cash Discount entries Journal Proper mein dikhana zaroori hai.",
        },
        {
          wnLabel: "W.N. 2",
          topic: "Cheque Held in Hand vs Banked & Imprest Reconciliation",
          howToMake:
            "Day 1 ko cheque mila aur bank na bheja ho toh Day 1 & deposit day ka treatment note likho. Petty Cash mein `Float − Total Expenses = Balance c/d` aur May 1 Reimbursement show karo.",
          icaiPreference:
            "Expenses subtotal aur Closing Balance c/d alag rows mein neat dikhne chahiye.",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Formats & Dr/Cr Logic",
        items: [
          {
            id: "ch2u2-f0a-1col-cashbook",
            topic: "Single-Column Cash Book",
            name: "1-Column Cash Book Format (Sirf Cash Transactions — Small Traders)",
            formatSpec: {
              kind: "cashbook",
              bookVariant: "single",
              entityHeader: "In the Books of M/s Aarav Traders",
              title: "Single-Column Cash Book (Cash Only)",
              periodHeader: "For the month of April 2027",
              subtitle:
                "8 Handwritten ICAI Columns: Receipts (Dr.) = Cash Coming In | Payments (Cr.) = Cash Going Out",
              drRows: [
                { date: "Apr 01", particulars: "To Balance b/d", lf: "—", cash: "25,000" },
                { date: "Apr 06", particulars: "To Sales A/c", lf: "12", cash: "18,000" },
                { date: "Apr 15", particulars: "To Rohan (Debtor)", lf: "21", cash: "7,000" },
              ],
              crRows: [
                { date: "Apr 04", particulars: "By Purchases A/c", lf: "08", cash: "12,000" },
                { date: "Apr 12", particulars: "By Rent A/c", lf: "15", cash: "5,000" },
                { date: "Apr 24", particulars: "By Salaries A/c", lf: "19", cash: "8,000" },
                {
                  date: "Apr 30",
                  particulars: "By Balance c/d",
                  lf: "—",
                  cash: "25,000",
                  isBalance: true,
                },
              ],
              drTotals: { cash: "50,000" },
              crTotals: { cash: "50,000" },
              postTotalDrRows: [
                {
                  date: "May 01",
                  particulars: "To Balance b/d",
                  lf: "—",
                  cash: "25,000",
                  isBalance: true,
                },
              ],
              footnote:
                "Simple Cash Book mein Bank aur Discount column nahin hota — agar Bank/Credit entry aaye toh Journal Proper mein jaati hai!",
            },
            decoders: [
              {
                symbolOrLine: "Dr. Receipts | Cr. Payments",
                fullTitle: "Real Account Cash Flow Rule",
                side: "Both",
                meaning:
                  "Cash A/c jaisa hi hai: jo cash aaya wo Left (Dr.), jo gaya wo Right (Cr.).",
                whyDrOrCr: "Cash = Asset (+A → Dr., −A → Cr.).",
                howDerived:
                  "Chhote vyapari jinka Bank A/c active nahin hota wo 1-Column Cash Book rakhte hain.",
              },
            ],
            hinglishOrigin:
              "Cash Book ki sabse basic shuruat ek simple Cash Account se hui jisme Date, Particulars, L.F. aur sirf ek Amount (Cash ₹) column hota hai.",
            whenToUse: "Jab business sirf Cash mein deal karta ho (no Bank / no Cash Discount).",
            workedExample:
              "Opening ₹25k + Receipts ₹25k = ₹50k Dr.; Payments ₹25k Cr. ⇒ Closing Cash c/d = ₹25,000!",
            examTrap:
              "Single-Column Cash Book ka closing balance KABHI Credit (Overdraft) nahin ho sakta!",
          },
          {
            id: "ch2u2-f0b-2col-cashbook",
            topic: "Double-Column Cash Book",
            name: "2-Column Cash Book Format (Cash + Bank · Contra Entry & Overdraft)",
            formatSpec: {
              kind: "cashbook",
              bookVariant: "double",
              entityHeader: "In the Books of M/s Aarav Traders",
              title: "Double-Column Cash Book (Cash & Bank)",
              periodHeader: "For the month of May 2027",
              subtitle:
                "10 Handwritten ICAI Columns: Discount Nahin Hota (Cash Discount Journal Proper mein jaata hai!)",
              drRows: [
                { date: "May 01", particulars: "To Balance b/d", lf: "—", cash: "12,000" },
                { date: "May 07", particulars: "To Cash A/c", isContra: true, bank: "8,000" },
                { date: "May 18", particulars: "To Sales A/c", lf: "14", bank: "22,000" },
                {
                  date: "May 31",
                  particulars: "To Balance c/d (Bank Overdraft)",
                  lf: "—",
                  bank: "5,000",
                  isBalance: true,
                },
              ],
              crRows: [
                {
                  date: "May 01",
                  particulars: "By Balance b/d (Bank OD)",
                  lf: "—",
                  bank: "15,000",
                  isBalance: true,
                },
                { date: "May 07", particulars: "By Bank A/c", isContra: true, cash: "8,000" },
                { date: "May 20", particulars: "By Supplier (Chq)", lf: "32", bank: "20,000" },
                {
                  date: "May 31",
                  particulars: "By Balance c/d (Cash)",
                  lf: "—",
                  cash: "4,000",
                  isBalance: true,
                },
              ],
              drTotals: { cash: "12,000", bank: "35,000" },
              crTotals: { cash: "12,000", bank: "35,000" },
              postTotalDrRows: [
                {
                  date: "Jun 01",
                  particulars: "To Balance b/d (Cash)",
                  lf: "—",
                  cash: "4,000",
                  isBalance: true,
                },
              ],
              postTotalCrRows: [
                {
                  date: "Jun 01",
                  particulars: "By Balance b/d (Bank OD)",
                  lf: "—",
                  bank: "5,000",
                  isBalance: true,
                },
              ],
              footnote:
                "Double Column mein Discount column nahin hota — agar Bank Overdraft ho toh Opening/Closing balance Cr side (Liability) mein aata hai!",
            },
            decoders: [
              {
                symbolOrLine: "By Balance b/d (Bank OD)",
                fullTitle: "Opening Bank Overdraft on Credit Side",
                side: "Cr",
                meaning: "Bank se extra paisa nikala hua hai (Liability).",
                whyDrOrCr: "Overdraft Liability hai (+L → Cr. side b/d).",
                howDerived:
                  "May 1 OD ₹15,000 + ₹20,000 cheque payment = ₹35,000 Cr.; Receipts ₹8k + ₹22k = ₹30,000 Dr. ⇒ Closing OD ₹5,000 Cr.!",
              },
            ],
            hinglishOrigin:
              "Jab business Bank se cheques aur NEFT karne lage, toh Cash column ke bagal mein Bank column joda gaya — taaki Cash aur Bank ke beech Contra transfers ek hi jagah dikhein.",
            whenToUse:
              "ICAI Modern Syllabus mein jab question sirf 'Cash Book with Cash and Bank columns' maange.",
            workedExample:
              "Cash ₹12,000 − Deposited ₹8,000 = ₹4,000 Cash Dr.; Bank OD ₹15,000 + Chq ₹20,000 − Deposits ₹30,000 = ₹5,000 OD Cr.!",
            examTrap:
              "2-Column Cash Book mein Cash Discount mat daalna — usse Journal Proper mein alag likhna hai!",
          },
          {
            id: "ch2u2-f1-3col-cashbook",
            topic: "Triple-Column Cash Book",
            name: "3-Column Cash Book Format (Discount · Cash · Bank) & Contra Entry (C)",
            formatSpec: {
              kind: "cashbook",
              bookVariant: "triple",
              entityHeader: "In the Books of M/s Aarav Traders",
              title: "Three-Column Cash Book (Discount, Cash & Bank)",
              periodHeader: "For the month of April 2027",
              subtitle:
                "12 ICAI Columns: Cash & Bank = Ledger Accounts (Balanced c/d → b/d); Discount Columns = Memo Totals Only!",
              drRows: [
                {
                  date: "Apr 01",
                  particulars: "To Balance b/d",
                  lf: "—",
                  cash: "15,000",
                  bank: "45,000",
                },
                { date: "Apr 08", particulars: "To Cash A/c", isContra: true, bank: "10,000" },
                {
                  date: "Apr 15",
                  particulars: "To Amit",
                  lf: "24",
                  discount: "400",
                  bank: "19,600",
                },
              ],
              crRows: [
                { date: "Apr 05", particulars: "By Purchases A/c", lf: "12", cash: "4,000" },
                { date: "Apr 08", particulars: "By Bank A/c", isContra: true, cash: "10,000" },
                {
                  date: "Apr 20",
                  particulars: "By Sumit",
                  lf: "31",
                  discount: "300",
                  bank: "11,700",
                },
                {
                  date: "Apr 30",
                  particulars: "By Balance c/d",
                  lf: "—",
                  cash: "1,000",
                  bank: "62,900",
                  isBalance: true,
                },
              ],
              drTotals: { discount: "400", cash: "15,000", bank: "74,600" },
              crTotals: { discount: "300", cash: "15,000", bank: "74,600" },
              postTotalDrRows: [
                {
                  date: "May 01",
                  particulars: "To Balance b/d",
                  lf: "—",
                  cash: "1,000",
                  bank: "62,900",
                  isBalance: true,
                },
              ],
              footnote:
                "Note: Discount Allowed (₹400 Dr.) aur Discount Received (₹300 Cr.) ko balance NAHIN karte — totals seedha respective Nominal Accounts mein post hote hain!",
            },
            decoders: [
              {
                symbolOrLine: "Contra Entry (C)",
                fullTitle: "Cash Deposited into Bank / Withdrawn for Office Use",
                side: "Both",
                meaning:
                  "Ek hi entry Cash Book ke dono sides (Dr. aur Cr.) mein aati hai aur L.F. mein circled 'C' likhte hain.",
                whyDrOrCr:
                  "Cash deposited ₹10,000: Bank badha (+A → Bank Dr. col `To Cash A/c`), Cash kam hua (−A → Cash Cr. col `By Bank A/c`).",
                howDerived:
                  "Koi aur ledger kholne ki zaroorat nahin kyunki Cash aur Bank dono columns yahi ek book mein hain!",
              },
              {
                symbolOrLine: "Discount Allowed (Dr.) & Received (Cr.)",
                fullTitle: "Cash Discount Columns (Never Balanced!)",
                side: "Both",
                meaning:
                  "Discount columns ko Balance c/d se equal NAHIN karte — sirf total karke Discount Allowed A/c Dr. aur Discount Received A/c Cr. mein post karte hain!",
                whyDrOrCr:
                  "Customer se paisa milte waqt humne discount diya = Expense (Dr.); Creditor ko dete waqt mila = Gain (Cr.).",
                howDerived: "Discount column sirf memorandum total hai (Ledger nahin).",
              },
            ],
            hinglishOrigin:
              "Cash aur Bank ki entries itni zyada hoti hain ki har roz Journal mein likhne se kitab bhar jaati — isliye Cash & Bank Ledger ko bahar nikaalkar Cash Book banaya gaya ('Journalised Ledger').",
            whenToUse:
              "Jab question mein Cash + Bank transactions aur payment/receipt ke saath Cash Discount diya ho.",
            workedExample:
              "Apr 08: Cash deposited ₹10,000 → Dr. Bank col `To Cash A/c 10,000 [C]` aur Cr. Cash col `By Bank A/c 10,000 [C]`!",
            examTrap:
              "Personal use ke liye bank se cash nikaalna Drawings hai (`By Drawings A/c` in Bank col), Contra (C) NAHIN!",
            chartId: "ch2-subsidiary-chart",
          },
          {
            id: "ch2u2-f2-petty-cash",
            topic: "Imprest System",
            name: "Analytical Petty Cash Book Format (Imprest System · Neat Subtotal & c/d)",
            formatSpec: {
              kind: "daybook",
              entityHeader: "In the Books of M/s Aarav Traders",
              title: "Analytical Petty Cash Book (Imprest Float = ₹2,000)",
              periodHeader: "For the month ended 30th April 2027",
              showDrCrCorners: true,
              subtitle:
                "ICAI Handwritten Format: Receipts (Dr.) | C.B.F. | Date | Particulars | V.No. | Total Paid (Cr.) | Expense Analysis Columns",
              headers: [
                "Receipts (₹)",
                "C.B.F.",
                "Date",
                "Particulars",
                "V. No.",
                "Total Paid (₹)",
                "Postage (₹)",
                "Conveyance (₹)",
                "Misc. (₹)",
              ],
              rightAlignCols: [0, 5, 6, 7, 8],
              rows: [
                {
                  cells: [
                    "2,000",
                    "14",
                    "Apr 01",
                    "To Cash A/c (Imprest Float)",
                    "—",
                    "",
                    "",
                    "",
                    "",
                  ],
                },
                {
                  cells: [
                    "",
                    "",
                    "Apr 03",
                    "By Auto Fare & Postal Stamps",
                    "01",
                    "450",
                    "150",
                    "300",
                    "",
                  ],
                },
                {
                  cells: [
                    "",
                    "",
                    "Apr 09",
                    "By Staff Tea & Stationery",
                    "02",
                    "650",
                    "",
                    "",
                    "650",
                  ],
                },
                {
                  cells: [
                    "",
                    "",
                    "Apr 30",
                    "Total Expenses Paid (Analysis Posted Dr.)",
                    "",
                    "1,100",
                    "150",
                    "300",
                    "650",
                  ],
                  isSubTotal: true,
                },
                {
                  cells: [
                    "",
                    "",
                    "Apr 30",
                    "By Balance c/d (Cash in Hand)",
                    "—",
                    "900",
                    "",
                    "",
                    "",
                  ],
                  isBalance: true,
                },
                {
                  cells: ["2,000", "", "Apr 30", "Grand Totals", "", "2,000", "—", "—", "—"],
                  isTotal: true,
                },
                {
                  cells: ["900", "—", "May 01", "To Balance b/d", "", "", "", "", ""],
                  isBalance: true,
                  isPostTotal: true,
                },
                {
                  cells: [
                    "1,100",
                    "19",
                    "May 01",
                    "To Cash A/c (Reimbursement)",
                    "",
                    "",
                    "",
                    "",
                    "",
                  ],
                  isPostTotal: true,
                },
              ],
              footnote:
                "Clean Imprest Logic: Expenses Subtotal ₹1,100 (150+300+650) alag line par band hota hai → phir By Balance c/d ₹900 likhkar Receipts ₹2,000 = Payments+Bal ₹2,000 match!",
            },
            decoders: [
              {
                symbolOrLine: "Imprest Reimbursement = Total Expenses",
                fullTitle: "Fixed Float Restoration System",
                side: "Dr",
                meaning:
                  "Petty Cashier ke paas har mahine ki 1 tareekh ko wahi fixed float (₹2,000) rehta hai — pichhle mahine jitna kharcha hua (₹1,100), bas utna cash top-up milta hai.",
                whyDrOrCr:
                  "Expenses subtotal post hote hain individual expense accounts ke Dr. mein.",
                howDerived:
                  "Main Cash Book mein ₹2–₹5 ke chhote chai/auto vouchers ki bheed hatane ke liye.",
              },
            ],
            hinglishOrigin:
              "Badi office mein chhote kharchon ke liye Junior Cashier ko fixed 'Imprest Float' diya jaata hai aur har expense analysis column mein categorise hota hai.",
            whenToUse: "Analytical Petty Cash Book (Imprest System) questions mein.",
            workedExample:
              "Imprest ₹2,000, Paid ₹1,100 ⇒ Closing Balance c/d = ₹900; Next month Reimbursement = ₹1,100!",
            examTrap:
              "Grand Totals (₹2,000) ke andar Expenses subtotal (₹1,100) aur Balance c/d (₹900) ko kabhi mix mat karna — pehle Expense totals close karo, phir Balance c/d likho!",
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules & Shortcuts",
        items: [
          {
            id: "ch2u2-r1-cheque-endorse-dishonour",
            title: "Cheque Received → Kept → Deposited / Endorsed / Dishonoured Flow",
            mode: "golden-rule",
            timeSaved: "Avoids Contra Trap",
            problemType: "Customer se cheque mila par usi din bank mein jama nahin hua",
            ruleChain: [
              "Same Day Deposit → Bank Dr.",
              "Later Deposit → Cash / Cheques in Hand Dr.",
              "Deposit Later → Bank Dr. To Cash (C)",
              "Dishonour → Customer Dr. To Bank",
            ],
            stepByStep: [
              "Case A (Same Day Banked): Directly Cash Book ke Bank column Dr. mein `To Customer`.",
              "Case B (Kept on Day 1, Banked on Day 3): Day 1 par Cash column Dr. (or `Cheques in Hand`); Day 3 par Bank col Dr. `To Cash` & Cash col Cr. `By Bank` (Contra C!).",
              "Case C (Cheque Dishonoured): Reverse entry — Bank col Cr. `By Customer` + Journal Proper mein Cash Discount cancel (`Customer Dr. To Discount Allowed`)!",
            ],
            workedExample:
              "Apr 5 Cheque from Neha ₹6,000 kept in drawer; Apr 8 banked → Apr 5 Cash Col Dr `To Neha 6,000`; Apr 8 Bank Dr / Cash Cr ₹6,000 (Contra C)!",
            pitfallWarning:
              "Dishonour par Cash Discount wapas reverse karna mat bhoolna — Cash Book ke Discount col mein cut mat lagana, Journal Proper use karo!",
          },
          {
            id: "ch2u2-r2-confuse-mat-hona",
            title:
              "Confuse Mat Hona (Unit 2.2 Traps): Discount Columns NEVER Balanced c/d, Personal Cash Withdraw & Petty Cash Imprest",
            mode: "golden-rule",
            timeSaved: "Zero Balancing Errors",
            problemType: "Cash Book & Petty Cash balancing ke subtle traps",
            ruleChain: [
              "Discount Columns = Direct Sum (NO c/d Balance!)",
              "Personal Withdraw = Drawings (NOT Contra C!)",
              "Cash Column = NEVER Cr. Balance | Bank = Can Be Cr. (OD)",
            ],
            stepByStep: [
              "Trap 1 (Discount Columns Balancing): Cash & Bank columns ka `By/To Balance c/d` nikalta hai, par **Discount Allowed (Dr.) & Discount Received (Cr.) kabhi balance c/d nahin hote** — sidha totals niche likhkar ledger mein post karo!",
              "Trap 2 (Bank Interest / Charges): Passbook dekhkar Bank Charges ₹200 ya Bank Overdraft Interest pata chala → Cash Book Cr. Bank col mein `By Bank Charges` likho.",
              "Trap 3 (Direct Deposit by Customer in Bank): Customer ne seedhe hamare bank mein NEFT kiya → Cash Book Dr. Bank col mein `To Customer` (Cash col nahin!).",
              "Trap 4 (Endorsed Cheque Sent to Creditor): Customer se mila cheque (kept in hand) agar creditor ko endorse kiya → Cash Book mein agar Day 1 ko Cash col mein likha tha toh Cr Cash col `By Creditor` (Bank col touch nahin!).",
            ],
            workedExample:
              "Dr. Discount Total = ₹1,450; Cr. Discount Total = ₹920 → No balancing figure! ₹1,450 posted to Discount Allowed A/c Dr.; ₹920 to Discount Received A/c Cr.",
            pitfallWarning:
              "2-Column Cash Book mein agar 'Paid Suresh ₹4,850 in full settlement of ₹5,000' diya ho → Cash Book mein ₹4,850 Bank/Cash Cr. likho aur ₹150 Discount Received Journal Proper mein paas karo!",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory & True/False",
        items: [
          {
            id: "ch2u2-t1-cashbook-dual",
            topic: "Cash Book: Subsidiary Book as well as Principal Book (Imprest Petty Cash)",
            hinglishExplanation:
              "Cash Book akeli aisi book hai jo **Book of Original Entry (Journal/Subsidiary)** bhi hai aur **Principal Book (Ledger)** bhi! Kyunki Cash Book banne ke baad alag se Cash A/c ya Bank A/c ledger nahin khulta — iske closing balances seedha Trial Balance mein jaate hain.",
            englishDefinition:
              "Cash Book serves the dual purpose of both a Subsidiary Book (Book of Original Entry) and a Ledger (Principal Book). Under the Imprest System of Petty Cash, a fixed sum is given to the petty cashier at the beginning of a period and reimbursed by the exact amount spent at period end.",
            keywords: ["dual purpose", "Subsidiary Book", "Principal Book", "Imprest System"],
            propertiesOrRules: [
              {
                label: "Cash Column",
                text: "Always Debit Balance (or Nil) — physical cash kabhi negative nahin ho sakta!",
              },
              {
                label: "Bank Column",
                text: "Can have Debit Balance (Favourable) OR Credit Balance (Bank Overdraft).",
              },
              {
                label: "Petty Cash Balance",
                text: "Petty Cash Book ka closing `Balance c/d` Trial Balance Dr. mein Current Asset ke roop mein dikhta hai!",
              },
            ],
            exceptionsOrTraps: [
              "True/False Trap: 'Cash column of a Cash Book can show a credit balance' → FALSE! Only the Bank column can show a credit balance (Overdraft).",
              "True/False Trap: 'Total of Discount column on Debit side of Cash Book is posted to Credit of Discount Allowed A/c' → FALSE! It is posted to the DEBIT of Discount Allowed A/c.",
            ],
            exceptionKeywords: ["Bank column", "DEBIT of Discount Allowed"],
            example:
              "Closing Cash ₹1,000 & Petty Cash ₹900 → Trial Balance Dr.; Closing Bank Overdraft ₹8,000 → Trial Balance Cr.",
            chartId: "ch2-subsidiary-chart",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "Cash Book: Cash & Bank Columns",
            aMeans:
              "Real/Personal Ledger accounts — period end par `Balance c/d` aur next day `Balance b/d` hota hai.",
            b: "Cash Book: Discount Allowed / Received Columns",
            bMeans:
              "Sirf Memorandum columns — total direct Discount Allowed Dr. / Received Cr. ledger mein jaata hai.",
            whyDifferent:
              "Discount Allowed (Expense) aur Discount Received (Income) do alag Nominal accounts hain — inko subtract/balance c/d karna galat hai!",
            examTip:
              "Dr. Discount total → Discount Allowed Dr.; Cr. Discount total → Discount Received Cr.",
          },
          {
            a: "Cash Withdrawn for Office Use",
            aMeans: "Bank kam hua aur Office Cash badha → **Contra Entry (C)** in both columns.",
            b: "Cash Withdrawn for Personal Use",
            bMeans: "Owner ne ghar ke liye nikala → Bank col Cr. `By Drawings A/c` (NO Contra!).",
            whyDifferent:
              "Contra sirf tab lagta hai jab business ke andar hi Cash aur Bank dono columns simultaneously effect hon!",
            examTip:
              "Personal use mein business ke Cash box mein paisa aaya hi nahin, toh Contra kahan se hoga?!",
          },
          {
            a: "2-Column Cash Book (Cash + Bank)",
            aMeans:
              "Sirf Cash aur Bank columns — Cash Discount yahan record nahin hota (Journal Proper mein jaata hai).",
            b: "3-Column Cash Book (Discount + Cash + Bank)",
            bMeans:
              "Cash + Bank ke saath Discount Allowed/Received columns bhi saath mein hote hain.",
            whyDifferent:
              "Modern ICAI syllabus dono formats test karta hai — question ke column names dhyan se padho!",
            examTip:
              "Bank Overdraft sirf Bank column mein Cr. b/d se start aur Dr. c/d se band ho sakta hai!",
          },
          {
            a: "Ordinary Petty Cash System",
            aMeans: "Junior cashier ko arbitrary lump-sum milta hai jab cash khatam ho.",
            b: "Imprest Petty Cash System",
            bMeans:
              "Fixed float (say ₹2,000); period end par exact spent amount (`₹1,100`) reimburse hota hai taaki float fix rahe.",
            whyDifferent:
              "Imprest System fraud aur extra cash accumulation rokta hai — main cashier har reimbursement par vouchers audit karta hai!",
            examTip:
              "Petty Cash Balance B/S ke 'Cash & Bank Balances' mein Current Asset hota hai!",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Examples & Practice",
        items: [
          {
            id: "ch2u2-ex1-contra-bank-od",
            topic: "Cash Book with Bank Overdraft",
            difficulty: "Tricky",
            questionType: "Practical Problem",
            question:
              "On 1st June, Cash in Hand = ₹8,000 (Dr.), Bank Overdraft = ₹12,000 (Cr.). Transactions: (a) Paid Rent by cheque ₹3,000; (b) Deposited ₹5,000 cash into Bank. What are closing Cash & Bank balances?",
            options: [
              "Cash ₹3,000 (Dr.); Bank Overdraft ₹10,000 (Cr.)",
              "Cash ₹3,000 (Dr.); Bank Balance ₹10,000 (Dr.)",
              "Cash ₹13,000 (Dr.); Bank Overdraft ₹20,000 (Cr.)",
              "Cash ₹3,000 (Dr.); Bank Overdraft ₹14,000 (Cr.)",
            ],
            correctIndex: 0,
            workingSteps: [
              "Cash Column: Opening Dr ₹8,000 − Deposited into bank (Cr Contra) ₹5,000 = ₹3,000 Dr. Balance.",
              "Bank Column: Opening Cr (OD) ₹12,000 + Cheque Rent paid (Cr) ₹3,000 = Total Cr ₹15,000. Cash deposited (Dr Contra) ₹5,000.",
              "Closing Bank = Cr ₹15,000 − Dr ₹5,000 = ₹10,000 Cr. Overdraft!",
            ],
            hinglishExplanation:
              "Option (A) sahi hai! Bank Overdraft (−12,000) mein ₹3,000 cheque dene se OD −15,000 hua, phir ₹5,000 cash jama karne se OD ₹10,000 Cr. bacha!",
          },
          {
            id: "ch2u2-ex2-cheque-later-deposit",
            topic: "Cheque Held in Hand vs Later Banked (Contra)",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "On May 5, a cheque of ₹9,000 was received from Priya (entered in Cash column) and kept in office safe. On May 9, the same cheque was deposited into Bank. How is May 9 recorded in a 3-Column Cash Book?",
            options: [
              "Contra Entry [C]: Bank Col Dr. ₹9,000 ('To Cash A/c') & Cash Col Cr. ₹9,000 ('By Bank A/c')",
              "Dr. Side Bank Col ₹9,000 ('To Priya') only",
              "No entry needed in Cash Book on May 9",
              "Cr. Side Bank Col ₹9,000 ('By Priya')",
            ],
            correctIndex: 0,
            workingSteps: [
              "May 5 ko cheque Cash column Dr. mein `To Priya ₹9,000` likha ja chuka tha.",
              "May 9 ko wahi cheque Bank mein gaya toh Cash column se kam (`Cr. By Bank [C]`) aur Bank column mein jama (`Dr. To Cash [C]`) hoga!",
            ],
            hinglishExplanation:
              "Option (A) bilkul sahi hai! Purane din mila hua cheque jab baad mein bank jaaye toh Contra (C) entry banti hai!",
          },
          {
            id: "ch2u2-ex3-imprest-petty-cash",
            topic: "Imprest Petty Cash Reimbursement",
            difficulty: "Basic",
            questionType: "Practical Problem",
            question:
              "Petty Cashier operates on an Imprest Float of ₹5,000. During March, he spent: Postage ₹900, Cartage ₹1,400, Conveyance ₹850, and Office Stationery ₹1,150. Find Closing Petty Cash c/d on 31 March and Reimbursement on 1 April.",
            options: [
              "Closing Balance c/d = ₹700; Reimbursement = ₹4,300",
              "Closing Balance c/d = ₹4,300; Reimbursement = ₹700",
              "Closing Balance c/d = ₹700; Reimbursement = ₹5,000",
              "Closing Balance c/d = ₹1,000; Reimbursement = ₹4,000",
            ],
            correctIndex: 0,
            workingSteps: [
              "Total Expenses = 900 + 1,400 + 850 + 1,150 = ₹4,300.",
              "Closing Petty Cash c/d = 5,000 − 4,300 = **₹700**.",
              "1 April Reimbursement = Exact amount spent = **₹4,300** (700 + 4,300 = ₹5,000 Imprest Float restored!).",
            ],
            hinglishExplanation:
              "Option (A) sahi hai! Imprest system mein jitna kharch hua (`₹4,300`) utna hi top-up milta hai!",
            calcHint: "5000 - ( 900 + 1400 + 850 + 1150 ) =",
          },
          {
            id: "ch2u2-ex4-tf-cashbook",
            topic: "Cash Book & Discount Columns (ICAI Q1)",
            difficulty: "Basic",
            questionType: "True / False (ICAI Q1)",
            question:
              "State True or False: 'Discount columns of a Three-Column Cash Book are balanced at the end of the month and their Balance c/d is carried forward to next month.'",
            options: [
              "FALSE — Discount columns are never balanced; only their totals are posted directly to Discount Allowed A/c (Dr.) and Discount Received A/c (Cr.).",
              "TRUE — Just like Cash and Bank columns, Discount columns are also balanced via c/d and b/d.",
            ],
            correctIndex: 0,
            workingSteps: [
              "Debit Discount = Expense (Discount Allowed); Credit Discount = Gain (Discount Received).",
              "Yeh dono alag Nominal accounts hain jo P&L mein close hote hain — inka c/d nahin banta!",
            ],
            hinglishExplanation:
              "Statement **FALSE** hai! Sirf Cash aur Bank balance c/d hote hain; Discount columns ke sirf plain totals ledger mein post hote hain!",
          },
        ],
      },
    ],
  },

  {
    id: "ch2u3-subsidiary-books",
    badge: "2.3",
    group: "framework",
    moduleLabel: "Ch 2 · Unit 3 · Special Journals",
    title: "Subsidiary Books (Purchase, Sales, Return Books vs Direct Reversal & Journal Proper)",
    marksWeightage: "8–10 Marks",
    updateNote:
      "Jan / May / Sept 2027 Coverage: Purchase Book, Sales Book, Purchase Return Book (Debit Note), Sales Return Book (Credit Note), Journal Proper, Trade Disc YES vs Cash Disc NEVER, aur Return Book vs Direct Sales Reversal!",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "ch2-subsidiary-flow",
    diagramIds: ["ch2-subsidiary-flow", "ch2-books-to-ledger"],
    workingNotesBlueprint: {
      title: "ICAI Working Notes Blueprint (Ch 2 · Unit 3: Subsidiary Books)",
      subtitle:
        "Examiners Subsidiary Books mein Trade/Cash Discount filtering, Packing+GST calculation order aur Excluded items footnote zaroor check karte hain.",
      items: [
        {
          wnLabel: "W.N. 1",
          topic: "Trade Discount vs Cash Discount & Packing/GST Order",
          howToMake:
            "Order likho: `(Gross Price − Trade Discount) + Packing/Freight = Taxable Value`, phir `+ CGST/SGST` (alag col!). Cash Discount terms ko Day Book mein ignore karne ka note do.",
          icaiPreference:
            "Return Books mein bhi original invoice ka same Trade Discount % minus karna dikhao!",
        },
        {
          wnLabel: "W.N. 2",
          topic: "Mandatory Excluded Transactions Note",
          howToMake:
            "Table ke neeche clear Note likho: *'Credit purchase/sale of Fixed Assets (Furniture, Computer) excluded — recorded in Journal Proper; Cash purchases/sales excluded — recorded in Cash Book.'*",
          icaiPreference: "Bina exclusion footnote ke 1–2 marks kat sakte hain!",
        },
        {
          wnLabel: "W.N. 3",
          topic: "Sales Return Book vs Direct Sales Reversal Note",
          howToMake:
            "Trading Cr. mein `Gross Sales less Sales Return` format best hai; direct `Sales Dr.` reversal sirf rare/approval return ke liye hota hai.",
          icaiPreference:
            "Profit identical rahega par Gross Turnover transparency preserve hoti hai.",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Formats & Dr/Cr Logic",
        items: [
          {
            id: "ch2u3-f1-purchase-book",
            topic: "Purchase Day Book",
            name: "Purchases Day Book Format (Trade Discount Minus + Packing Add + No Cash Disc)",
            formatSpec: {
              kind: "daybook",
              entityHeader: "In the Books of M/s Aarav Garments",
              title: "Purchases Day Book (Sirf Credit Purchase of Goods!)",
              periodHeader: "For the month of May 2027",
              subtitle:
                "6 Handwritten ICAI Columns: Date | Particulars (Name of Supplier) | Inv. No. | L.F. | Details (₹) | Net Amount (₹)",
              headers: [
                "Date",
                "Particulars (Supplier & Invoice Detail)",
                "Inv. No.",
                "L.F.",
                "Details (₹)",
                "Net Amount (₹)",
              ],
              rightAlignCols: [4, 5],
              rows: [
                {
                  cells: [
                    "May 02",
                    "M/s Alpha Mills — 100 Shirts @ ₹500",
                    "104",
                    "18",
                    "50,000",
                    "",
                  ],
                },
                {
                  cells: [
                    "",
                    "Less: 10% Trade Discount (2% Cash Disc IGNORED!)",
                    "",
                    "",
                    "(5,000)",
                    "45,000",
                  ],
                },
                {
                  cells: [
                    "May 14",
                    "M/s Beta Textiles — 40 Trousers @ ₹800",
                    "219",
                    "25",
                    "32,000",
                    "",
                  ],
                },
                {
                  cells: ["", "Add: Packing & Forwarding Charges", "", "", "1,000", "33,000"],
                },
                {
                  cells: [
                    "May 31",
                    "Total → Transferred to Purchases A/c Dr.",
                    "",
                    "",
                    "",
                    "78,000",
                  ],
                  isTotal: true,
                },
              ],
              footnote:
                "Rule: Trade Discount seedha Details column mein MINUS hota hai; Cash Discount KABHI Purchase Book mein NAHIN aata! GST ho toh pehle (Gross − TD + Packing), PHIR GST alag column mein!",
            },
            decoders: [
              {
                symbolOrLine: "Trade Discount Minus First (Cash Disc NEVER!)",
                fullTitle: "Invoice Price Deduction — Cash Discount Excluded!",
                side: "Both",
                meaning:
                  "Trade discount bill par hi ghata dete hain; books mein alag 'Trade Discount A/c' KABHI nahin banta! Aur **Cash Discount** Purchase/Sales/Return Day Books mein BILKUL nahin likha jaata — wo sirf Cash Book Discount col mein jab payment ho tab aata hai!",
                whyDrOrCr: "Purchase/Sale record hi Net Invoice Value (Gross − TD) par hota hai.",
                howDerived:
                  "Wholesale bulk reduction (TD) bill par minus hoti hai; Cash Discount (CD) settlement par milta hai!",
              },
              {
                symbolOrLine: "Only Goods on Credit (+ GST Separate)",
                fullTitle: "Strict Exclusion of Cash, Fixed Assets & Merger of GST",
                side: "Dr",
                meaning:
                  "Computer/Furniture credit par kharida → Purchase Book mein nahin aayega (Journal Proper mein jaayega!). Agar GST ho toh `(Gross − TD + Freight)` par GST alag Input column mein dikhao — Purchases mein mat jodo!",
                whyDrOrCr:
                  "Purchase Book ka total seedha `Purchases A/c Dr.` (Goods) mein jaata hai.",
                howDerived: "Input GST asset hai, Purchases expense/goods nahin.",
              },
            ],
            hinglishOrigin:
              "Mahine ki 500 credit purchases ke liye 500 Journal entries ki jagah ek Register (Purchase Book) banakar mahine end mein ek single total ₹78,000 se `Purchases A/c Dr.` kar dete hain!",
            whenToUse:
              "Subsidiary books questions jahan multiple invoices with Trade Discount, Freight/GST aur Asset traps diye hon.",
            workedExample:
              "Alpha Mills ₹50,000 less 10% TD (2% Cash Discount terms ignored here!) = ₹45,000. Month-end `Purchases A/c Dr. ₹78,000`!",
            examTrap:
              "3 Classic Traps: (1) Invoice par '2% CD if paid in 10 days' ho toh Purchase Book mein Cash Discount MINUS MAT KARNA! (2) Fixed Asset on credit = Journal Proper note! (3) Cash Purchase = Cash Book!",
            chartId: "ch2-subsidiary-chart",
          },
          {
            id: "ch2u3-f2-sales-day-book",
            topic: "Sales Day Book",
            name: "Sales Day Book Format (Credit Sales of Trade Goods Only)",
            formatSpec: {
              kind: "daybook",
              entityHeader: "In the Books of M/s Aarav Garments",
              title: "Sales Day Book (Sirf Credit Sale of Goods!)",
              periodHeader: "For the month of May 2027",
              subtitle:
                "6 Handwritten ICAI Columns: Date | Particulars (Customer Name & Goods) | Out. Inv. | L.F. | Details (₹) | Net Amount (₹)",
              headers: [
                "Date",
                "Particulars (Customer & Goods Sold)",
                "Out. Inv.",
                "L.F.",
                "Details (₹)",
                "Net Amount (₹)",
              ],
              rightAlignCols: [4, 5],
              rows: [
                {
                  cells: [
                    "May 04",
                    "M/s Metro Apparels — 80 Shirts @ ₹900",
                    "S-01",
                    "42",
                    "72,000",
                    "",
                  ],
                },
                {
                  cells: ["", "Less: 10% Trade Discount", "", "", "(7,200)", "64,800"],
                },
                {
                  cells: [
                    "May 19",
                    "M/s Royal Boutique — 50 Jackets @ ₹1,400",
                    "S-02",
                    "48",
                    "70,000",
                    "",
                  ],
                },
                {
                  cells: ["", "Less: 5% Trade Discount", "", "", "(3,500)", "66,500"],
                },
                {
                  cells: ["May 31", "Total → Transferred to Sales A/c Cr.", "", "", "", "1,31,300"],
                  isTotal: true,
                },
              ],
              footnote:
                "Posting: Customers (Metro Apparels Dr. ₹64,800, Royal Boutique Dr. ₹66,500) individually Debit hote hain; Month-end total `Sales A/c Cr. ₹1,31,300`!",
            },
            decoders: [
              {
                symbolOrLine: "Sales A/c Cr. (Month Total)",
                fullTitle: "Monthly Credit Posting to Sales Ledger",
                side: "Cr",
                meaning:
                  "Saare credit customers ke bill add karke Sales A/c mein Credit karte hain.",
                whyDrOrCr: "Revenue badha (+R → Credit); Debtors badhe (+A → Individually Debit).",
                howDerived:
                  "Cash sales Cash Book Dr. aur old asset sale Journal Proper mein jaata hai!",
              },
            ],
            hinglishOrigin:
              "Sales Day Book saare credit trade invoices ko organize karke har customer ka Debit balance aur mahine ki total Credit Sales ek jagah dikhata hai.",
            whenToUse: "Credit sales of goods with Trade Discount & Packing/GST questions.",
            workedExample:
              "Sold old office printer on credit ₹12,000 + Shirts on credit ₹64,800 → Sales Book mein SIRF ₹64,800!",
            examTrap: "Cash sale kabhi Sales Book mein nahin aati (Cash Book Dr. mein jaayegi)!",
          },
          {
            id: "ch2u3-f3-return-books",
            topic: "Purchase Return & Sales Return Books",
            name: "Purchase Return (Debit Note) & Sales Return (Credit Note) Format",
            formatSpec: {
              kind: "daybook",
              entityHeader: "In the Books of M/s Aarav Garments",
              title: "Sales Return Book (Returns Inward · Credit Note Based)",
              periodHeader: "For the month of May 2027",
              subtitle:
                "Same 6-Column Format Applies to Purchase Return Book (Replaced with Debit Note D/N No. → Cr. Purchase Return A/c!)",
              headers: [
                "Date",
                "Particulars (Customer & Reason)",
                "C/N No.",
                "L.F.",
                "Details (₹)",
                "Net Amount (₹)",
              ],
              rightAlignCols: [4, 5],
              rows: [
                {
                  cells: [
                    "May 09",
                    "M/s Metro Apparels — 10 Defective Shirts @ ₹900",
                    "CN-11",
                    "42",
                    "9,000",
                    "",
                  ],
                },
                {
                  cells: [
                    "",
                    "Less: 10% Trade Discount (Original Rate!)",
                    "",
                    "",
                    "(900)",
                    "8,100",
                  ],
                },
                {
                  cells: [
                    "May 23",
                    "M/s Royal Boutique — 4 Jackets (Size Mismatch) @ ₹1,400",
                    "CN-12",
                    "48",
                    "5,600",
                    "",
                  ],
                },
                {
                  cells: ["", "Less: 5% Trade Discount", "", "", "(280)", "5,320"],
                },
                {
                  cells: [
                    "May 31",
                    "Total → Sales Return A/c Dr. (Trading A/c: Less from Sales)",
                    "",
                    "",
                    "",
                    "13,420",
                  ],
                  isTotal: true,
                },
              ],
              footnote:
                "Trade Discount Rule: Jis TD % par becha/kharida tha, wapas aate waqt bhi WAHI TD % minus hoga! Cash return (cash refunded) yahan nahin Cash Book mein jaata hai.",
            },
            decoders: [
              {
                symbolOrLine: "Debit Note (PR Book) vs Credit Note (SR Book)",
                fullTitle: "Source Document for Returns",
                side: "Both",
                meaning:
                  "Purchase Return = Buyer sends **Debit Note** (Supplier Dr.); Sales Return = Seller sends **Credit Note** (Customer Cr.).",
                whyDrOrCr:
                  "Purchase Return reduces Liability & Expense (`Supplier Dr. / PR Cr.`); Sales Return reduces Revenue & Asset (`SR Dr. / Customer Cr.`).",
                howDerived: "GST Sec 34 aur audit trail proof.",
              },
            ],
            hinglishOrigin:
              "Original invoice ko cut nahin kar sakte, isliye Debit Note / Credit Note issue karke Return Books mein alag record karte hain.",
            whenToUse: "Frequent credit returns of goods.",
            workedExample:
              "Alpha Mills ko ₹7,500 list price ki shirts (10% TD par li thin) wapas ki → Net Debit Note = ₹6,750!",
            examTrap:
              "Original invoice wala Trade Discount % wapas karne ke bill par bhi ghatana mat bhoolna!",
          },
          {
            id: "ch2u3-f4-journal-proper",
            topic: "Journal Proper",
            name: "Journal Proper Format (All 6 Residual Categories Not Fitting in Cash/Day Books)",
            formatSpec: {
              kind: "journal",
              entityHeader: "In the Books of M/s Aarav Garments",
              title: "Journal Proper (Miscellaneous / Residual Journal)",
              periodHeader: "For the month of May 2027",
              subtitle:
                "Opening, Closing, Transfer, Adjustment, Rectification & Credit Fixed Assets / Fire Loss Entries",
              entries: [
                {
                  date: "May 11",
                  lines: [
                    { side: "Dr", account: "Office Computer A/c", amount: "45,000" },
                    { side: "Cr", account: "HP Distributors A/c", amount: "45,000" },
                  ],
                  narration: "Being office computer bought on credit (excluded from Purchase Book)",
                  logicTip:
                    "Credit Asset Purchase → Purchase Book mein nahin, Journal Proper mein!",
                },
                {
                  date: "May 25",
                  lines: [
                    { side: "Dr", account: "Loss by Fire A/c", amount: "12,000" },
                    { side: "Cr", account: "Purchases A/c", amount: "12,000" },
                  ],
                  narration: "Being uninsured goods costing ₹12,000 destroyed by fire (cost price)",
                  logicTip: "Cash nahin gaya, stock kam hua → Purchases Cr. via Journal Proper!",
                },
                {
                  date: "Mar 31",
                  lines: [
                    { side: "Dr", account: "Trading A/c", amount: "1,31,300" },
                    { side: "Cr", account: "Sales A/c (Closing Entry)", amount: "1,31,300" },
                  ],
                  narration: "Being balance of Sales A/c transferred to Trading A/c at year-end",
                  logicTip:
                    "Sabhi Closing & Year-End Adjustment entries Journal Proper mein hoti hain!",
                },
              ],
            },
            decoders: [
              {
                symbolOrLine: "6 Categories of Journal Proper",
                fullTitle: "Residual Book Coverage",
                side: "Rule",
                meaning:
                  "(1) Opening, (2) Closing, (3) Transfer, (4) Rectification, (5) Adjustment (O/S, Dep, Bad Debts), (6) Rare (Credit Asset, Goods Drawings/Fire, Bill Endorsed/Dishonoured).",
                whyDrOrCr:
                  "Jo Cash Book aur special Day Books mein fit nahin hota wo sab Journal Proper mein aata hai.",
                howDerived: "Accountancy ki 'All-rounder residual book'.",
              },
            ],
            hinglishOrigin:
              "Special Subsidiary Books banne ke baad jo non-cash / non-trade transactions bachti hain unke liye Original Journal ko Journal Proper kehte hain.",
            whenToUse:
              "Credit Fixed Asset, Goods Drawings/Fire, Bad Debts written off, Endorsement/Dishonour of Bill.",
            workedExample:
              "Machinery bought on credit ₹80,000, Free samples ₹5,000, Depreciation ₹10,000 → Sab Journal Proper!",
            examTrap:
              "Bad Debts written off kabhi Cash Book mein nahin aata (Journal Proper mein jaata hai!).",
          },
          {
            id: "ch2u3-f5-sales-return-vs-direct",
            topic: "Sales Return Book vs Direct Reversal",
            name: "Sales Return Book Banayein ya Direct Sales Reverse (`Sales Dr.`) Karein? Complete Farak",
            formatSpec: {
              kind: "matrix",
              entityHeader: "ICAI Conceptual & Practical Comparison Guide",
              title:
                "Method A (Separate Sales Return Book / A/c) vs Method B (Direct Sales Reversal)",
              periodHeader: "Detailed Treatment for Accounting & Final Accounts",
              subtitle:
                "Kab Sales Return Book zaroori hai, aur kab bina banaye direct Sales A/c Dr. kar sakte hain!",
              headers: [
                "Basis of Comparison",
                "Method A: Separate Sales Return Book / A/c",
                "Method B: Direct Sales Reversal (No Return Book)",
              ],
              rows: [
                [
                  "1. Kab Banate Hain?",
                  "Jab customer returns FREQUENT / regular hon aur Credit Notes issue hote hon.",
                  "Jab returns bahut RARE hon (1–2 per year) ya same-day billing error / Sale on Approval reject ho.",
                ],
                [
                  "2. Journal / Book Entry",
                  "Sales Return Book (C/N) → `Sales Return A/c Dr. / To Customer A/c`.",
                  "Direct Reversal in Journal Proper: `Sales A/c Dr. / To Customer A/c`.",
                ],
                [
                  "3. Trading A/c Disclosure",
                  "`By Sales (Gross ₹5,00,000) Less: Sales Returns (₹20,000) = ₹4,80,000`.",
                  "Trading Cr. mein seedha `By Sales ₹4,80,000` — kitna maal wapas aaya hide ho jaata hai!",
                ],
                [
                  "4. Effect on Profit & Debtors",
                  "Gross Profit aur Debtors balance bilkul SAME aata hai.",
                  "Gross Profit aur Debtors balance bilkul SAME aata hai.",
                ],
                [
                  "5. Audit Trail & GST",
                  "Strong audit trail (C/N No. & Return % ratio + GST Sec 34 Credit Note).",
                  "Weak management control — defect rate track nahin hota.",
                ],
              ],
            },
            decoders: [
              {
                symbolOrLine: "Sales Return A/c Dr. (Method A)",
                fullTitle: "Contra-Revenue Account (Preserves Gross Sales)",
                side: "Dr",
                meaning:
                  "Gross Turnover aur Return % alag rakhne ke liye separate Contra-Revenue Dr. account.",
                whyDrOrCr: "Sales Cr. ko reduce karta hai isliye `Sales Return A/c Dr.` hota hai.",
                howDerived: "ICAI Final Accounts format mein 'Less: Returns' best practice hai.",
              },
            ],
            hinglishOrigin:
              "Bina Return Book ke Profit same rehta hai, par Management Control & GST Credit Note Audit ke liye separate Sales Return Book zaroori hai!",
            whenToUse:
              "ICAI exams mein regular returns ke liye hamesha `Sales Return A/c Dr.`; Sale on Approval cancel ke liye direct `Sales Dr.`!",
            workedExample:
              "Sales ₹2,00,000, Returns ₹15,000 → Method A Trading Cr.: `2,00,000 − 15,000 = 1,85,000`; Method B: `1,85,000`.",
            examTrap:
              "Sale on Approval period mein reject huye goods ko Sales Return mein mat daalna — wo `Sales A/c Dr. To Debtors` hota hai!",
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules & Shortcuts",
        items: [
          {
            id: "ch2u3-r1-return-vs-direct",
            title:
              "Kab Sales Return Book Banayein vs Kab Direct Sales Reversal (`Sales A/c Dr.`) Karein?",
            mode: "golden-rule",
            timeSaved: "Full Concept Clarity",
            problemType:
              "Return of goods ko Sales Return A/c mein daalna hai ya direct Sales A/c Dr. karna hai?",
            ruleChain: [
              "Regular Credit Returns → Sales Return Book",
              "Credit Note Issued → Sales Return A/c Dr.",
              "Rare / Billing Error / Approval Cancel → Direct Sales A/c Dr.",
            ],
            stepByStep: [
              "Rule 1: Frequent credit returns / Subsidiary Books question mein HAMESHA **Sales Return Book + Sales Return A/c Dr.** use karo.",
              "Rule 2: Rare return, same-day billing mistake, ya Sale on Approval rejection par direct `Sales A/c Dr. To Customer` hota hai.",
              "Rule 3 (Farak): Net Sales & Profit SAME aata hai, par Sales Return Book se Trading A/c mein `Gross Sales − Returns` visible rehta hai!",
            ],
            workedExample:
              "Sales ₹5,00,000; Returns ₹25,000 → `Sales Return Dr. 25,000` shows `5,00,000 − 25,000 = 4,75,000` in Trading Cr.",
            pitfallWarning:
              "Cash Sales ke return par cash wapas diya → Cash Book Cr. mein jaayega, Sales Return Book mein NAHIN!",
          },
          {
            id: "ch2u3-r2-daybook-discounts-exclusions",
            title:
              "Confuse Mat Hona (Unit 2.3): Purchase / Sales / Return Books mein KYA Minus/Plus Hota Hai aur KYA Bilkul Nahin Aata!",
            mode: "golden-rule",
            timeSaved: "Saves 5–8 Marks",
            problemType:
              "Purchase/Sales Day Book mein Trade Discount vs Cash Discount, Packing/GST order & Return TD%",
            ruleChain: [
              "Day Books = Trade Disc MINUS | Cash Disc NEVER!",
              "Order: (List − TD) + Packing/Freight → THEN + GST (Separate Col)",
              "Returns = Subtract Same Original Invoice TD %!",
            ],
            stepByStep: [
              "Trap 1 (Purchase/Sales/Return Day Books = Trade Discount YES, Cash Discount NO): Purchase/Sales Book mein sirf **Trade Discount MINUS** hota hai! Agar question invoice par likhe `'less 10% TD and 2% Cash Discount if paid within 15 days'`, toh Day Book mein sirf 10% TD minus karna — **2% Cash Discount ko IGNORE karo** (wo sirf Cash Book mein settlement par aayega!).",
              "Trap 2 (Packing, Freight & GST Sequence): Pehle List Price se Trade Discount ghatao (`10,000 − 10% = 9,000`), phir Packing/Forwarding add karo (`9,000 + 500 = 9,500`), phir us Taxable Value par GST lagao (`9,500 × 12% = 1,140`). Note: **GST alag column mein likhte hain, Purchases/Sales column mein ADD nahin karte!**",
              "Trap 3 (Purchase/Sales Return Book TD Trap): ₹50,000 list price ka maal 10% TD par kharida/becha tha aur ₹10,000 (list price) wapas hua → Return Book mein bhi **10% TD minus karke ₹9,000** hi likhna hai!",
              "Trap 4 (Fixed Assets & Cash Exclusions): Cash purchase/sale → Cash Book; Cash Return → Cash Book; Credit Fixed Asset purchase/sale/return → **Journal Proper**!",
            ],
            workedExample:
              "Bought goods list price ₹40,000 at 15% TD & 3% CD on credit + Packing ₹1,000 + 12% GST. Purchase Book mein 3% CD SKIP! Goods = ₹34,000; + Packing ₹1,000 = ₹35,000; + GST ₹4,200 (separate col) = Total ₹39,200!",
            pitfallWarning:
              "Cash Discount sirf payment/receipt ke din active hota hai — credit invoice day par Day Book mein kabhi minus mat karna!",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory & True/False",
        items: [
          {
            id: "ch2u3-t1-sub-books-gst",
            topic: "8 Subsidiary Books, Debit/Credit Notes & Sales Return Book vs Direct Reversal",
            hinglishExplanation:
              "7 Special Subsidiary Books + 1 Journal Proper = 8 Books of Original Entry! Return books sirf credit trade returns ke liye hoti hain. Separate Sales Return Book se Gross Sales vs Returns visibility aur GST Sec 34 Credit Note compliance dono milte hain.",
            englishDefinition:
              "Subsidiary books divide the journal into specialised registers for repetitive credit transactions of trade goods (Purchases, Sales, Purchases Return, Sales Return, Bills Receivable, Bills Payable) plus Cash Book and Journal Proper.",
            keywords: [
              "Subsidiary books",
              "Credit transactions",
              "Debit Note",
              "Credit Note",
              "Journal Proper",
            ],
            propertiesOrRules: [
              {
                label: "Purchase / Sales Book",
                text: "ONLY Credit purchases/sales of TRADE GOODS (resale/raw material). Trade Discount minus; Cash Discount NEVER.",
              },
              {
                label: "Return Books",
                text: "Debit Note (Purchase Return) & Credit Note (Sales Return) — original Trade Discount % minus zaroori!",
              },
              {
                label: "Journal Proper",
                text: "Credit purchase/sale of Fixed Assets, Drawings/Fire of goods, Opening, Closing & Adjusting entries.",
              },
            ],
            exceptionsOrTraps: [
              "True/False Trap: 'Purchase of office typewriter on credit by a stationery shop is recorded in Purchases Day Book' → FALSE! Fixed asset credit purchase goes to Journal Proper.",
              "True/False Trap: 'Goods returned by cash customers are recorded in the Sales Return Book' → FALSE! Cash refund goes to Cash Book Credit side.",
            ],
            exceptionKeywords: ["Journal Proper", "Cash Book"],
            example:
              "Garment shop buys cloth on credit = Purchase Book; buys AC for showroom on credit = Journal Proper.",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "Purchase / Sales Day Book Discount",
            aMeans:
              "Sirf TRADE DISCOUNT invoice ke Details column mein MINUS hota hai (Net Amount par book banti hai).",
            b: "Cash Book Discount Column",
            bMeans:
              "Sirf CASH DISCOUNT (Allowed Dr. / Received Cr.) jab actual paisa settle hota hai tab aata hai.",
            whyDifferent:
              "Purchase/Sales Book mein Cash Discount KABHI nahin likhte (even if credit terms '2% CD within 7 days' likha ho!), aur Cash Book mein Trade Discount KABHI nahin likhte!",
            examTip:
              "Return Book mein bhi original invoice wala Trade Discount % minus karna zaroori hai!",
          },
          {
            a: "Debit Note (Purchase Return)",
            aMeans: "Buyer banata hai supplier ko goods wapas karte waqt (Supplier Dr.).",
            b: "Credit Note (Sales Return)",
            bMeans: "Seller banata hai customer se goods wapas aane par (Customer Cr.).",
            whyDifferent:
              "Purchase Return Book Debit Note se banti hai; Sales Return Book Credit Note se banti hai.",
            examTip: "Trick: Purchase Return = Debit Note; Sales Return = Credit Note.",
          },
          {
            a: "Separate Sales Return Book / A/c",
            aMeans: "Trading Cr. mein `Gross Sales − Sales Returns` dikhata hai via Credit Notes.",
            b: "Direct Sales Reversal (`Sales A/c Dr.`)",
            bMeans: "Rare return / Sale on Approval cancel par bina Return Book ke direct debit.",
            whyDifferent:
              "Profit dono mein same hai, par separate Return Book se defect % aur GST Credit Note audit preserve hota hai!",
            examTip: "ICAI exams mein normal credit returns par `Sales Return A/c Dr.` hi likho!",
          },
          {
            a: "Credit Purchase of Trade Goods",
            aMeans: "Resale items bought on credit → **Purchases Day Book**.",
            b: "Credit Purchase of Fixed Assets (Van / Computer)",
            bMeans:
              "Business use assets bought on credit → **Journal Proper** (NEVER Purchase Book!).",
            whyDifferent:
              "Purchase Book ka month-end total `Purchases A/c` (Trading Dr.) mein jaata hai — Fixed Asset wahan gaya toh Profit & B/S dono galat ho jaayenge!",
            examTip:
              "Excluded item ke neeche 1-line Note likhne par examiner full credit deta hai!",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Examples & Practice",
        items: [
          {
            id: "ch2u3-ex1-purchase-book-trap",
            topic: "Purchase Book Filtering (Goods vs Fixed Assets & Cash)",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "In the Books of a Furniture Dealer: (1) Bought 20 wooden tables from Timber Co. @ ₹3,000 each less 10% Trade Discount on credit (terms: 2% Cash Discount within 10 days); (2) Bought Cash Register Machine for office use on credit ₹25,000; (3) Bought 10 plastic chairs for resale ₹1,000 each in Cash. What total goes to the Purchase Book?",
            options: ["₹54,000", "₹52,920", "₹79,000", "₹64,000"],
            correctIndex: 0,
            workingSteps: [
              "(1) 20 wooden tables @ ₹3,000 = ₹60,000 − 10% TD = ₹54,000. Note: 2% Cash Discount terms are IGNORED in Purchase Book!",
              "(2) Cash Register Machine = Office Fixed Asset → EXCLUDED (Journal Proper).",
              "(3) Plastic chairs bought in CASH → EXCLUDED (Cash Book).",
              "Purchase Book Total = **₹54,000** only!",
            ],
            hinglishExplanation:
              "Sahi jawab **₹54,000**! Option (B) ₹52,920 trap tha jisme 2% Cash Discount bhi ghata diya tha — Purchase Book mein Cash Discount kabhi minus nahin hota!",
          },
          {
            id: "ch2u3-ex2-packing-gst-order",
            topic: "Purchase Book: TD + Packing + GST Calculation Order",
            difficulty: "Tricky",
            questionType: "Practical Problem",
            question:
              "Bought goods of List Price ₹50,000 from Zenith Traders at 20% Trade Discount + Packing Charges ₹2,000 + 18% IGST (and 3% Cash Discount if paid within 15 days). In an Analytical Purchase Book, what goes to 'Purchases Column' vs 'Input IGST Column' vs 'Total Payable'?",
            options: [
              "Purchases ₹40,000 (+ Packing ₹2,000 = ₹42,000 Taxable); IGST ₹7,560; Total ₹49,560",
              "Purchases ₹49,560 (including IGST); IGST ₹0",
              "Purchases ₹38,800 (after 3% CD); IGST ₹6,984",
              "Purchases ₹50,000; IGST ₹9,000; Total ₹59,000",
            ],
            correctIndex: 0,
            workingSteps: [
              "Step 1: List ₹50,000 − 20% TD = ₹40,000 (3% CD IGNORED!).",
              "Step 2: Add Packing ₹2,000 = Taxable Value **₹42,000**.",
              "Step 3: 18% IGST on ₹42,000 = **₹7,560** (separate Input IGST column!).",
              "Total Payable to Zenith Traders = 42,000 + 7,560 = **₹49,560**!",
            ],
            hinglishExplanation:
              "Option (A) bilkul sahi hai! Order hamesha: `(List − TD) + Packing = Taxable Value`, phir `+ GST` alag column mein!",
            calcHint: "( 50000 - 20 % + 2000 ) × 18 % =",
          },
          {
            id: "ch2u3-ex3-return-td-trap",
            topic: "Sales Return Book with Original Invoice TD%",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "Earlier, goods were sold to Karan at 15% Trade Discount. Karan now returns defective goods whose List Price was ₹20,000 (no cash paid yet). For what net amount is a Credit Note issued and recorded in Sales Return Book?",
            options: ["₹17,000", "₹20,000", "₹23,000", "₹15,000"],
            correctIndex: 0,
            workingSteps: [
              "Karan ko original sale 15% Trade Discount ke baad hui thi.",
              "Isliye return karte waqt bhi 15% TD (₹3,000) minus hoga ⇒ Net Credit Note = 20,000 − 3,000 = **₹17,000**!",
            ],
            hinglishExplanation:
              "Option (A) **₹17,000** sahi hai! Return Book mein bhi original sale/purchase ka Trade Discount % ghatana mandatory hai!",
          },
          {
            id: "ch2u3-ex4-sales-return-vs-direct",
            topic: "Sales Return Book vs Direct Sales Reversal",
            difficulty: "Exam",
            questionType: "Concept Check",
            question:
              "A trader sold goods worth ₹3,00,000 on credit. Later, customers returned defective goods worth ₹18,000 against Credit Notes. What is the difference in Trading Account & Net Profit if recorded via (A) Sales Return Book vs (B) Direct reversal (`Sales A/c Dr.`)?",
            options: [
              "Net Sales (₹2,82,000) & Net Profit are IDENTICAL, but Method A discloses Gross Sales ₹3,00,000 less Returns ₹18,000 whereas Method B hides returns!",
              "Method A increases Net Profit by ₹18,000 compared to Method B",
              "Method B shows ₹18,000 as an Expense in P&L Debit side",
              "Method A increases Debtors by ₹18,000",
            ],
            correctIndex: 0,
            workingSteps: [
              "Debtors impact dono mein same (Customer Cr. ₹18,000).",
              "Method A Trading Cr.: `Sales 3,00,000 − Sales Return 18,000 = ₹2,82,000`. Method B: `Net Sales ₹2,82,000`.",
              "Gross Profit & Net Profit 100% same, par audit disclosure ke liye Method A best hai!",
            ],
            hinglishExplanation:
              "Option (A) sahi hai! Management control aur GST Credit Note tracking ke liye separate Sales Return Book best accounting practice hai.",
          },
        ],
      },
    ],
  },

  {
    id: "ch2u4-trial-balance",
    badge: "2.4",
    group: "framework",
    moduleLabel: "Ch 2 · Unit 4 · Ledger Verification",
    title: "Trial Balance (Balance/Total Methods, Adjusted Purchases & Redrafting)",
    marksWeightage: "4–6 Marks",
    updateNote:
      "Jan / May / Sept 2027 Coverage: DEALER Dr./Cr. Placement, Balance vs Total vs Total-cum-Balance Methods, Adjusted Purchases Closing Stock Rule, aur Redrafted Trial Balance!",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "acct-cycle-flow",
    diagramIds: ["acct-cycle-flow", "ch2-books-to-ledger"],
    workingNotesBlueprint: {
      title: "ICAI Working Notes Blueprint (Ch 2 · Unit 4: Trial Balance)",
      subtitle:
        "Redrafting Trial Balance aur Adjusted Purchases questions mein 2-line verification notes errors rok dete hain.",
      items: [
        {
          wnLabel: "W.N. 1",
          topic: "DEALER Classification & Redraft Check",
          howToMake:
            "Pehle har galat placed item par DEALER check likho: `Returns Inward (Dr), Returns Outward (Cr), Provision/Reserve (Cr), Prepaid/Accrued (Dr), Bank OD (Cr)`.",
          icaiPreference:
            "Redrafted Trial Balance mein Closing Stock sirf tab rakho jab Adjusted Purchases diya ho!",
        },
        {
          wnLabel: "W.N. 2",
          topic: "Adjusted Purchases Formula Proof",
          howToMake:
            "`Adjusted Purchases = Opening Stock + Net Purchases − Closing Stock`. Agar yeh TB mein hai toh `Opening Stock` exclude aur `Closing Stock` Dr. col mein include karo!",
          icaiPreference:
            "Redrafting ke baad Dr = Cr match hona chahiye (bina Suspense ke if solvable!).",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Formats & Dr/Cr Logic",
        items: [
          {
            id: "ch2u4-f1-trial-balance",
            topic: "Trial Balance Format",
            name: "Trial Balance Format: Kaun sa Account Dr. aur Kaun Cr. Mein Jaayega?",
            formatSpec: {
              kind: "matrix",
              entityHeader: "In the Books of M/s Horizon Traders",
              title: "Trial Balance as at 31st March 2027 (DEALER Rule Applied)",
              periodHeader: "As at 31st March 2027",
              subtitle:
                "Every Debit Balance (D-E-A) in Dr. Col | Every Credit Balance (L-E-R) in Cr. Col — Ek Row mein Ek Account!",
              headers: [
                "Heads of Accounts (Ledger Balance)",
                "L.F.",
                "Debit Balance (₹)",
                "Credit Balance (₹)",
              ],
              numericCols: [2, 3],
              hasTotalRow: true,
              rows: [
                ["Capital A/c (Owner's Equity → L-E-R)", "01", "", "5,00,000"],
                ["Drawings A/c (D in D-E-A)", "02", "30,000", ""],
                ["Purchases A/c (Expense)", "05", "3,20,000", ""],
                ["Purchase Return A/c (Returns Outward)", "06", "", "15,000"],
                ["Sales A/c (Revenue)", "08", "", "4,80,000"],
                ["Sales Return A/c (Returns Inward)", "09", "10,000", ""],
                ["Sundry Debtors (Asset)", "12", "95,000", ""],
                ["Sundry Creditors (Liability)", "15", "", "65,000"],
                ["Machinery A/c (Fixed Asset)", "18", "4,85,000", ""],
                ["Cash in Hand (Asset)", "20", "80,000", ""],
                ["Provision for Doubtful Debts (Cr. Reserve)", "22", "", "10,000"],
                ["Salaries & Wages A/c (Expense)", "24", "1,10,000", ""],
                ["Bank Overdraft (Liability)", "27", "", "60,000"],
                ["Total (Arithmetical Accuracy Check!)", "", "11,30,000", "11,30,000"],
              ],
            },
            decoders: [
              {
                symbolOrLine: "Closing Stock Trap!",
                fullTitle: "Usually OUTSIDE Trial Balance",
                side: "Both",
                meaning:
                  "Normal case mein Closing Stock Trial Balance ke ANDAR nahin aata (wo Purchases mein already included hai).",
                whyDrOrCr:
                  "Par agar 'Adjusted Purchases' (Op Stock + Net Purch − Cl Stock) TB mein diya ho, tab Closing Stock TB ke Dr. column mein aayega aur Opening Stock gayab!",
                howDerived:
                  "Adjusted Purchases mein se Closing Stock already ghat chuka hota hai, isliye Cl Stock Asset (Dr.) dikhta hai.",
              },
              {
                symbolOrLine: "Suspense A/c",
                fullTitle: "Temporary Plug for TB Difference",
                side: "Both",
                meaning:
                  "Jab TB tally na ho, difference ko temporarily Suspense A/c mein daalte hain.",
                whyDrOrCr:
                  "Agar Dr side kam hai → Suspense Dr. mein; Agar Cr side kam hai → Suspense Cr. mein.",
                howDerived: "Final accounts delay na hon isliye temporary placeholder banaya gaya.",
              },
            ],
            hinglishOrigin:
              "Trial Balance koi Account nahin hai — yeh sirf ek Statement/List hai jo saare Ledger b/d balances ko ek page par rakhkar check karti hai ki `Total Dr = Total Cr` hua ya nahin.",
            whenToUse:
              "TB prepare karne, Redrafting incorrect TB, aur Adjusted Purchases TB samajhne mein.",
            workedExample:
              "Trial Balance mein Adjusted Purchases + Closing Stock diya ho toh Opening Stock TB mein NAHIN aata!",
            examTrap:
              "ICAI Q1 Classic: 'If Trial Balance tallies, it proves there are NO errors in books' → FALSE!",
          },
          {
            id: "ch2u4-f2-adjusted-tb",
            topic: "Adjusted Purchases vs Redrafted TB",
            name: "Redrafted Trial Balance & Adjusted Purchases Comparison Format",
            formatSpec: {
              kind: "matrix",
              entityHeader: "ICAI Exam Comparison Sheet",
              title: "Normal Trial Balance vs Adjusted Purchases Trial Balance",
              periodHeader: "As at 31st March 2027",
              subtitle:
                "Ek hi formula badalne se Opening Stock aur Closing Stock ki jagah switch ho jaati hai!",
              headers: ["Item", "Normal Trial Balance", "Adjusted Purchases Trial Balance"],
              rows: [
                [
                  "Opening Stock",
                  "INCLUDED in TB (Dr. Col)",
                  "EXCLUDED (Merged in Adj. Purchases!)",
                ],
                [
                  "Purchases & Returns",
                  "Purchases (Dr.) & PR (Cr.) separate",
                  "Merged into Adjusted Purchases (Dr.)",
                ],
                [
                  "Closing Stock",
                  "OUTSIDE TB (Footnote/Adj)",
                  "INCLUDED INSIDE TB (Dr. Col Asset!)",
                ],
                [
                  "Final Accounts Impact",
                  "Op Stock Dr., Cl Stock Cr. in Trading A/c",
                  "Direct Adj. Purchases Dr. in Trading; Cl Stock B/S ONLY!",
                ],
              ],
            },
            decoders: [
              {
                symbolOrLine: "Adjusted Purchases Formula",
                fullTitle: "COGS Before Direct Expenses",
                side: "Dr",
                meaning:
                  "`Adjusted Purchases = Opening Stock + Purchases − Purchase Return − Closing Stock`.",
                whyDrOrCr: "Net Cost of Goods Consumed/Sold (Expense → Debit Balance).",
                howDerived:
                  "Opening & Closing Stock adjustment entry `Trading/Purchases` ke through pehle hi pass ho chuki hoti hai.",
              },
            ],
            hinglishOrigin:
              "Exam mein jab student ko 'Redraft this wrong Trial Balance' diya jaata hai aur usme 'Adjusted Purchases' aur 'Closing Stock' dono likhe hon, toh half students Closing Stock hata dete hain — yahi sabse bada trap hai!",
            whenToUse: "Adjusted Purchases Trial Balance aur Final Accounts questions mein.",
            workedExample:
              "Op Stock ₹40k, Net Purchases ₹2,60k, Cl Stock ₹50k ⇒ Adjusted Purchases = 40k + 2,60k − 50k = ₹2,50,000 (Dr.) + Closing Stock ₹50,000 (Dr. in TB)!",
            examTrap:
              "Adjusted Purchases mein kabhi bhi Opening Stock aur Closing Stock dono ek saath TB mein mat rakhna!",
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules & Shortcuts",
        items: [
          {
            id: "ch2u4-r1-dealer-tb",
            title: "DEALER 1-Second Trial Balance Side Filter (Zero Wrong Placements!)",
            mode: "working-shortcut",
            timeSaved: "100% TB Accuracy",
            problemType: "Redrafting a jumbled Trial Balance jahan Debit/Credit ulte diye hon",
            ruleChain: [
              "D-E-A = DEBIT Col (Drawings, Expenses, Assets)",
              "L-E-R = CREDIT Col (Liabilities, Equity/Reserves, Revenues)",
              "Contra Assets (Provision/Acc Dep) = CREDIT!",
            ],
            stepByStep: [
              "Har account ko DEALER mein check karo: Land, Debtors, Prepaid, Accrued Income, Returns Inward, Purchases, Cash → **Debit**.",
              "Capital, Reserves, Creditors, Bank OD, O/S Exp, Unearned Income, Returns Outward, Sales, Provision for BD/Dep → **Credit**.",
              "Closing Stock ko sirf tab TB (Dr.) mein lo jab `Adjusted Purchases` diya ho!",
            ],
            workedExample:
              "Jumbled list: Sales ₹4L (Dr wrong → Cr), Returns Inward ₹10k (Cr wrong → Dr), Bank OD ₹50k (Dr wrong → Cr).",
            pitfallWarning:
              "Word 'Discount' akela ho aur 'Allowed/Received' na likha ho → agar Dr. mein hai toh Allowed, Cr. mein hai toh Received! Par Returns Inward = hamesha Dr.!",
          },
          {
            id: "ch2u4-r2-confuse-mat-hona",
            title:
              "Confuse Mat Hona (Unit 2.4 Traps): Adjusted Purchases Stock Rule, Provision vs Prepaid & Total Method",
            mode: "golden-rule",
            timeSaved: "Saves 3–4 Marks",
            problemType: "Trial Balance ke subtle classification aur stock rules",
            ruleChain: [
              "Adjusted Purchases in TB → Op Stock OUT, Cl Stock IN (Dr.)",
              "Returns Inward = Dr | Returns Outward = Cr",
              "Reserve/Provision/Bank OD = Cr | Prepaid/Accrued = Dr",
            ],
            stepByStep: [
              "Trap 1 (Closing Stock in TB): Normal TB mein Closing Stock KABHI nahin aata. Par jab **`Adjusted Purchases`** TB mein ho, toh **Opening Stock GAYAB aur Closing Stock TB Dr. col mein aata hai!**",
              "Trap 2 (Provision vs Prepaid vs Accrued): `Provision for Doubtful Debts / Reserve / Bank OD / O/S Exp / Unearned Income` = **Cr.**; `Prepaid Exp / Accrued Income` = **Dr.**!",
              "Trap 3 (Total Method vs Balance Method): Total Method mein har ledger ka Dr. Total aur Cr. Total dono columns mein likhte hain (closed nominal bhi dikhte hain); Balance Method mein sirf net `b/d` balance likhte hain!",
              "Trap 4 (Redrafting Suspense): Agar sabhi items sahi place karne ke baad bhi TB tally na ho aur closing stock normal adjustment ho, toh check karo kahin koi Reserve/OD skip toh nahin hua — tabhi genuine Suspense daalna!",
            ],
            workedExample:
              "Adjusted Purchases ₹3,00,000 (Dr), Closing Stock ₹40,000 (Dr), Sales ₹4,20,000 (Cr) ⇒ Trading GP = 4,20,000 − 3,00,000 = ₹1,20,000 (Cl Stock directly B/S Asset!).",
            pitfallWarning:
              "Suspense A/c koi Nominal account nahin hai — Trial Balance ke end mein agar bach jaaye toh Balance Sheet mein dikhta hai!",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory & True/False",
        items: [
          {
            id: "ch2u4-t1-tb-limitations",
            topic: "Objectives, Methods & Limitations of Trial Balance",
            hinglishExplanation:
              "Trial Balance arithmetical accuracy (Dr = Cr) check karne aur Final Accounts banane ka base hai. Par ek tallied Trial Balance yeh prove NAHIN karta ki books 100% error-free hain — kyunki 4 errors TB tally hone ke baad bhi chhupe rehte hain!",
            englishDefinition:
              "A Trial Balance is a statement prepared with the debit and credit balances (or totals) of ledger accounts to verify arithmetical accuracy of postings and facilitate preparation of financial statements.",
            keywords: [
              "arithmetical accuracy",
              "not conclusive proof",
              "Balance Method",
              "Total Method",
            ],
            propertiesOrRules: [
              {
                label: "Balance Method",
                text: "Sabse common method — sirf net Dr/Cr closing balance likhte hain; Final Accounts yahin se bante hain.",
              },
              {
                label: "Total Method",
                text: "Dono sides ke gross total likhte hain — heavy clerical work, Final Accounts directly nahin bante.",
              },
              {
                label: "Hidden Errors",
                text: "Complete Omission, Error of Principle, Compensating Error & Equal Wrong Amount on both sides TB tally hone par bhi nahin pakde jaate!",
              },
            ],
            exceptionsOrTraps: [
              "True/False Trap: 'A Trial Balance is a part of Double Entry Ledger System' → FALSE! It is a memorandum working statement prepared from ledger accounts, not an account itself.",
              "True/False Trap: 'If Trial Balance tallies, there are no errors in accounting books' → FALSE!",
            ],
            exceptionKeywords: ["statement", "not conclusive"],
            example: "Furniture ₹10,000 debited to Purchases A/c → TB will still tally!",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "TB with Normal Purchases",
            aMeans:
              "Opening Stock TB (Dr.) mein aata hai; Closing Stock TB ke BAHAR footnote/adjustment mein rehta hai.",
            b: "TB with Adjusted Purchases (COGS)",
            bMeans:
              "`Adjusted Purchases = Op Stock + Net Purch − Cl Stock` — Opening Stock GAYAB, Closing Stock TB ke ANDAR (Dr.) aata hai!",
            whyDifferent:
              "Adjusted Purchases mein Closing Stock pehle hi ghat chuka hai; isliye agar Cl Stock TB ke bahar rakha toh Trading A/c mein double subtraction ho jaayega!",
            examTip: "Adjusted Purchases + Closing Stock inside TB → Cl Stock B/S ONLY!",
          },
          {
            a: "Returns Inward (Sales Return)",
            aMeans:
              "Customer se maal wapas aaya → Sales (Cr.) ko kam karta hai → **DEBIT Balance**.",
            b: "Returns Outward (Purchase Return)",
            bMeans:
              "Supplier ko maal wapas bheja → Purchases (Dr.) ko kam karta hai → **CREDIT Balance**.",
            whyDifferent:
              "Inward matlab godown ke andar wapas (Sales Return); Outward matlab godown ke bahar bheja (Purchase Return).",
            examTip:
              "Redraft TB mein har saal examiner Inward aur Outward ke columns swap karke deta hai!",
          },
          {
            a: "Balance Method of Trial Balance",
            aMeans:
              "Har ledger ka sirf closing net balance (Dr. ya Cr.) dikhta hai — Final Accounts ready!",
            b: "Total Method of Trial Balance",
            bMeans: "Har ledger ka total Dr. aur total Cr. dono columns mein likha jaata hai.",
            whyDifferent:
              "Total Method mein nominal accounts ki closing balance na milne se Final Accounts direct nahin ban sakte.",
            examTip:
              "Total-cum-Balance method mein 4 amount columns (2 Total + 2 Balance) bante hain!",
          },
          {
            a: "Provision / Reserve / Bank OD in TB",
            aMeans: "Sabhi Liability ya Contra-Asset balances → **CREDIT Column**.",
            b: "Prepaid Expense / Accrued Income in TB",
            bMeans: "Future economic benefit (Representative Personal Assets) → **DEBIT Column**.",
            whyDifferent:
              "Student aksar 'Accrued Income' dekhkar Income samajh ke Cr. mein daal deta hai — Accrued Income Asset hai (Dr.)!",
            examTip:
              "Income Received in Advance (Unearned) = Liability (Cr.); Accrued Income = Asset (Dr.)!",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Examples & Practice",
        items: [
          {
            id: "ch2u4-ex1-redraft-tb",
            topic: "Redrafting an Incorrect Trial Balance",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "An accountant placed these balances wrongly: Sales ₹2,00,000 (put in Dr), Purchases ₹1,20,000 (Dr), Returns Inward ₹10,000 (put in Cr), Returns Outward ₹8,000 (put in Dr), Capital ₹1,00,000 (Cr), Debtors ₹80,000 (Dr), Creditors ₹42,000 (Cr), Plant ₹1,40,000 (Dr). After redrafting correctly, what is the matched Trial Balance Total?",
            options: ["₹3,50,000", "₹3,60,000", "₹3,42,000", "₹3,30,000"],
            correctIndex: 0,
            workingSteps: [
              "Correct DEBIT Balances: Purchases 1,20,000 + Returns Inward 10,000 + Debtors 80,000 + Plant 1,40,000 = **₹3,50,000**.",
              "Correct CREDIT Balances: Sales 2,00,000 + Returns Outward 8,000 + Capital 1,00,000 + Creditors 42,000 = **₹3,50,000**.",
              "Dr = Cr = **₹3,50,000** (Exact Tally ✓)!",
            ],
            hinglishExplanation:
              "Option (A) **₹3,50,000** bilkul sahi hai! Sales Cr, Returns Inward Dr, aur Returns Outward Cr karne par Trial Balance turant match ho gaya!",
            calcHint: "120000 + 10000 + 80000 + 140000 =",
          },
          {
            id: "ch2u4-ex2-adjusted-purchases",
            topic: "Adjusted Purchases & Closing Stock in TB",
            difficulty: "Tricky",
            questionType: "Practical Problem",
            question:
              "Given: Opening Stock ₹50,000, Purchases ₹3,10,000, Purchase Returns ₹10,000, Closing Stock ₹70,000. If Adjusted Purchases is shown in the Trial Balance, what figures appear in TB for Purchases & Stock?",
            options: [
              "Adjusted Purchases ₹2,80,000 (Dr.) & Closing Stock ₹70,000 (Dr.) — NO Opening Stock",
              "Adjusted Purchases ₹2,80,000 (Dr.) & Opening Stock ₹50,000 (Dr.)",
              "Adjusted Purchases ₹3,50,000 (Dr.) & Closing Stock ₹70,000 (Cr.)",
              "Purchases ₹3,00,000 (Dr.), Op Stock ₹50,000 (Dr.) & Cl Stock ₹70,000 (Dr.)",
            ],
            correctIndex: 0,
            workingSteps: [
              "Adjusted Purchases = Op Stock (50,000) + Net Purchases (3,10,000 − 10,000) − Cl Stock (70,000) = **₹2,80,000 (Dr.)**.",
              "Opening Stock disappears; Closing Stock **₹70,000** enters TB Debit column!",
            ],
            hinglishExplanation:
              "Option (A) bilkul sahi hai! `Op Stock + Net Purch − Cl Stock = ₹2,80,000` aur Closing Stock `₹70,000 Dr.`!",
          },
          {
            id: "ch2u4-ex3-tf-tally",
            topic: "Trial Balance Agreement (ICAI Q1)",
            difficulty: "Basic",
            questionType: "True / False (ICAI Q1)",
            question:
              "State True or False: 'A tallied Trial Balance is conclusive proof that no accounting errors exist in the books of account.'",
            options: [
              "FALSE — Errors of Complete Omission, Principle, Compensating Errors, and Equal Wrong Amount on both sides do not affect TB agreement.",
              "TRUE — Double Entry ensures TB only tallies when zero errors exist.",
            ],
            correctIndex: 0,
            workingSteps: [
              "TB sirf arithmetical equality check karta hai.",
              "Complete Omission, Principle error, Compensating error, aur Wrong party posting TB tally hone par bhi rehte hain.",
            ],
            hinglishExplanation:
              "Statement **FALSE** hai! Chaaron unaffected errors ka naam reason mein zaroor likho!",
          },
          {
            id: "ch2u4-ex4-always-credit",
            topic: "Accrued Income vs Reserve vs Prepaid",
            difficulty: "Basic",
            questionType: "Concept Check",
            question:
              "In a Trial Balance, which pair of accounts MUST ALWAYS appear in the CREDIT column?",
            options: [
              "Bank Overdraft & Provision for Doubtful Debts",
              "Accrued Commission & Prepaid Insurance",
              "Returns Inward & Drawings",
              "Closing Stock (with Adj. Purchases) & Goodwill",
            ],
            correctIndex: 0,
            workingSteps: [
              "Bank Overdraft = Liability (Cr.); Provision for Doubtful Debts = Contra-Asset Reserve (Cr.).",
              "Accrued Commission, Prepaid Insurance, Returns Inward, Drawings, Stock & Goodwill sabhi Debit balances hain!",
            ],
            hinglishExplanation:
              "Option (A) sahi hai! Accrued Income aur Prepaid Expense dono Assets (Dr.) hain!",
          },
        ],
      },
    ],
  },

  {
    id: "ch2u5-rectification-errors",
    badge: "2.5",
    group: "framework",
    moduleLabel: "Ch 2 · Unit 5 · Error Detection & Fixing",
    title: "Rectification of Errors (Stage 1, Stage 2 Suspense & Stage 3 P&L Adj)",
    marksWeightage: "8–12 Marks",
    updateNote:
      "Jan / May / Sept 2027 Focus: 3 stages check karna sabse critical hai — (1) Before TB (No Suspense), (2) After TB (Suspense T-Ledger), (3) Next Year After Final Accounts (Profit & Loss Adjustment A/c closing to Capital!).",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "ch3-rectification-tree",
    diagramIds: ["ch3-rectification-tree", "acct-cycle-flow"],
    workingNotesBlueprint: {
      title: "ICAI Working Notes & Rough-Box Blueprint (Ch 2 · Unit 5)",
      subtitle:
        "Rectification questions mein marks kabhi mat gawaao — Rough Right/Wrong table aur Suspense/P&L Adj T-Ledgers ke step marks milte hain.",
      items: [
        {
          wnLabel: "W.N. 1",
          topic: "Right − Wrong = Rectifying Rough Box",
          howToMake:
            "Har tricky error ke liye 3-line rough check: (1) Right Entry, (2) Wrong Entry done, (3) Reverse Wrong + Add Right = Rectifying Entry.",
          icaiPreference:
            "Double amount (2×) mistakes (Debit ki jagah Credit kar diya) is rough table se 100% catch ho jaati hain!",
        },
        {
          wnLabel: "W.N. 2",
          topic: "Suspense Account & Stage 3 P&L Adj Closing",
          howToMake:
            "Stage 2 mein Suspense A/c ka Bal. Fig. `To/By Difference in Trial Balance` dikhao. Stage 3 mein P&L Adjustment A/c banakar net balance `Capital A/c` mein close karo!",
          icaiPreference:
            "Stage 3 mein Real & Personal A/c names change MAT karna — sirf Nominal accounts ki jagah P&L Adj likhna!",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Formats & Dr/Cr Logic",
        items: [
          {
            id: "ch2u5-f1-rectification-journal",
            topic: "Error Rectification Entries",
            name: "Wrong Entry vs Right Entry = Rectifying Entry Method (Zero Guesswork!)",
            formatSpec: {
              kind: "journal",
              entityHeader: "In the Books of M/s Horizon Traders",
              title: "Rectifying Journal Entries (3 Golden Cases — After Trial Balance)",
              subtitle: "Formula: Rectifying Entry = Right Entry + Reverse of Wrong Entry",
              entries: [
                {
                  date: "Case 1",
                  lines: [
                    { side: "Dr", account: "Machinery A/c", amount: "25,000" },
                    { side: "Cr", account: "Wages A/c", amount: "25,000" },
                  ],
                  narration:
                    "Being wages paid for installation of new machinery wrongly debited to Wages A/c, now rectified",
                  logicTip:
                    "Error of Principle (2-sided): Right = Machine Dr.; Wrong = Wages Dr. ⇒ Machine Dr. & Wages Cr.!",
                },
                {
                  date: "Case 2",
                  lines: [
                    {
                      side: "Dr",
                      account: "Ram A/c (Wrong Cr ₹5k + Right Dr ₹5k)",
                      amount: "10,000",
                    },
                    { side: "Cr", account: "Suspense A/c", amount: "10,000" },
                  ],
                  narration:
                    "Being credit sale of ₹5,000 to Ram wrongly credited to his account, now rectified",
                  logicTip:
                    "DOUBLE AMOUNT TRAP! Right = Ram Dr 5k; Wrong = Ram Cr 5k ⇒ Total Ram Dr 10,000!",
                },
                {
                  date: "Case 3",
                  lines: [
                    { side: "Dr", account: "Machinery A/c", amount: "25,000" },
                    { side: "Cr", account: "Profit & Loss Adjustment A/c", amount: "25,000" },
                  ],
                  narration:
                    "Being Case 1 error detected in NEXT accounting year after Final Accounts",
                  logicTip:
                    "Next year mein Nominal A/c ('Wages') band ho chuka hai → uski jagah 'P&L Adjustment A/c' Cr. hoga!",
                },
              ],
            },
            decoders: [
              {
                symbolOrLine: "Double Effect (2× Amount)",
                fullTitle: "Wrong Side Posting Correction",
                side: "Both",
                meaning:
                  "Jab kisi account ko Debit ki jagah Credit kar diya jaaye, toh rectification HAMESHA Double Amount (2×) se hota hai!",
                whyDrOrCr:
                  "Ek baar galat side ko zero karne ke liye + ek baar sahi side daalne ke liye = 2×!",
                howDerived:
                  "Number line par −5,000 se +5,000 par aane ke liye +10,000 chalna padta hai!",
              },
              {
                symbolOrLine: "P&L Adjustment A/c",
                fullTitle: "Prior Period Nominal Rectification (Stage 3)",
                side: "Both",
                meaning:
                  "Final Accounts banne ke baad pichhle saal ke Nominal A/c ka naam nahin likh sakte.",
                whyDrOrCr:
                  "Pichhle saal kharcha zyada likha tha toh P&L Adj Cr. (Profit badhao); kam likha tha toh Dr.!",
                howDerived: "Final balance seedha Capital A/c mein transfer hota hai.",
              },
            ],
            hinglishOrigin:
              "Accountancy mein whitener/eraser se purani entry nahin kaat-te! Galti sudharne ke liye nayi Rectifying Entry pass hoti hai.",
            whenToUse:
              "Har Error Rectification 5–10 mark question mein (Stage 1, 2 aur 3 teeno mein).",
            workedExample:
              "Sales Book overcast by ₹2,000 (After TB) → `Sales A/c Dr. 2,000 To Suspense A/c 2,000`. Next year → `P&L Adj Dr. 2,000 To Suspense 2,000`!",
            examTrap:
              "'Credit sale of ₹4,000 to Priya recorded in Purchase Book' → `Priya Dr. 8,000 / To Sales 4,000 / To Purchases 4,000` (NO Suspense!).",
            chartId: "ch3-rectification-chart",
          },
          {
            id: "ch2u5-f2-suspense-ledger",
            topic: "Suspense Account T-Ledger",
            name: "Suspense Account T-Ledger Format (Stage 2: Finding Original TB Difference)",
            formatSpec: {
              kind: "ledger",
              entityHeader: "In the Books of M/s Horizon Traders",
              title: "Suspense Account (Dr. | Cr.)",
              periodHeader: "After Detecting & Rectifying Stage 2 Errors",
              subtitle:
                "Sabhi Stage 2 Suspense entries post hone ke baad agar TB difference nahin diya tha, toh Bal. Fig. Original TB Difference batata hai!",
              drRows: [
                {
                  date: "Mar 31",
                  particulars: "To Difference in Trial Balance (Bal. Fig. — Op. Dr. Bal)",
                  amount: "7,600",
                  isBalance: true,
                },
              ],
              crRows: [
                { date: "Mar 31", particulars: "By Sales A/c (Book overcast)", amount: "4,000" },
                {
                  date: "Mar 31",
                  particulars: "By Neha A/c (Excess credit rectified)",
                  amount: "3,600",
                },
              ],
              drTotal: "7,600",
              crTotal: "7,600",
              balanceNote:
                "Agar Opening Difference ₹7,600 Dr. in TB diya ho, toh dono sides ₹7,600 = ₹7,600 TALLY hokar Suspense A/c CLOSE ho jaata hai!",
            },
            decoders: [
              {
                symbolOrLine: "Suspense Tally Check",
                fullTitle: "Self-Verification Proof in Exam",
                side: "Both",
                meaning:
                  "Saari 1-sided errors rectify hone ke baad Suspense A/c zero ho jaana chahiye.",
                whyDrOrCr:
                  "TB mein Dr. side kam tha → Suspense Dr. mein khula (`To Difference in TB`).",
                howDerived:
                  "Cross-check tool: Agar Suspense close na ho toh koi 1-sided entry chhut gayi hai!",
              },
            ],
            hinglishOrigin:
              "Stage 2 mein examiner aksar poochhta hai 'Prepare Suspense Account' — cross-posting se yeh 100% check ho jaata hai.",
            whenToUse: "Stage 2 Rectification questions jab Suspense A/c banana maanga gaya ho.",
            workedExample:
              "Sales overcast ₹4k + Neha excess Cr ₹3.6k → Suspense Cr ₹7,600 ⇒ Original TB mein Dr. ₹7,600 short tha!",
            examTrap: "2-sided errors KABHI Suspense A/c ledger mein mat daalna!",
          },
          {
            id: "ch2u5-f3-pl-adj-ledger",
            topic: "P&L Adjustment T-Ledger",
            name: "Profit & Loss Adjustment Account Format (Stage 3: Next Year Capital Transfer)",
            formatSpec: {
              kind: "ledger",
              entityHeader: "In the Books of M/s Horizon Traders",
              title: "Profit & Loss Adjustment Account (Dr. | Cr.)",
              periodHeader: "Next Year (For Prior Period Errors Rectified After Final Accounts)",
              subtitle:
                "Nominal Errors ka net impact is T-Account mein ikattha hokar Capital A/c mein close hota hai!",
              drRows: [
                {
                  date: "Apr 01",
                  particulars: "To Furniture A/c (Repairs wrongly capitalised)",
                  amount: "2,500",
                },
                {
                  date: "Apr 01",
                  particulars: "To Capital A/c (Net Prior-Period Gain Transferred)",
                  amount: "12,500",
                  isBalance: true,
                },
              ],
              crRows: [
                {
                  date: "Apr 01",
                  particulars: "By Opening Stock A/c (Last yr Cl. Stock undervalued)",
                  amount: "15,000",
                },
              ],
              drTotal: "15,000",
              crTotal: "15,000",
              balanceNote:
                "Credit Total (₹15,000) > Debit Total (₹2,500) ⇒ Net Profit badha ₹12,500 → Closed by transfer to Capital A/c Cr.!",
            },
            decoders: [
              {
                symbolOrLine: "By / To Capital A/c (Closing Entry)",
                fullTitle: "Final Transfer of Prior-Period Net Effect",
                side: "Both",
                meaning:
                  "Stage 3 mein P&L Adjustment A/c khula nahin rehta — balancing figure Capital A/c ko transfer hota hai.",
                whyDrOrCr: "Surplus pichhle saal ke kam profit ko badhata hai → Capital Cr.",
                howDerived:
                  "Current year P&L disturb na ho isliye seedha Opening Capital adjust hota hai.",
              },
            ],
            hinglishOrigin:
              "Stage 3 ICAI New Scheme mein high-value questions mein aata hai — aakhri closing entry `To Capital A/c` bhoolna mat!",
            whenToUse: "Jab errors Final Accounts banne ke baad NEXT year mein detect hon.",
            workedExample:
              "Stock undervaluation (+15k Cr) minus Repair correction (−2.5k Dr) = ₹12,500 → Capital A/c Cr.!",
            examTrap:
              "P&L Adj B/S mein carry nahin hota — hamesha Capital A/c mein close hota hai!",
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules & Shortcuts",
        items: [
          {
            id: "ch2u5-r1-3step-method",
            title: "3-Line Rough Box Method: Kisi Bhi Galti ki Sahi Entry Kabhi Galat Nahin Hogi",
            mode: "working-shortcut",
            timeSaved: "100% Error-Free",
            problemType:
              "Complex mixed errors (Purchase Book mein Sales likh diya, ya wrong side posting)",
            ruleChain: [
              "Line 1: RIGHT Entry",
              "Line 2: WRONG Entry",
              "Line 3: Reverse Wrong + Merge",
              "= RECTIFYING Entry!",
            ],
            stepByStep: [
              "Rough margin mein likho **Right Entry** jo honi chahiye thi (e.g. `Ram Dr. 5,000 / To Sales 5,000`).",
              "Neeche likho **Wrong Entry** jo accountant ne kar di (e.g. `Purchases Dr. 5,000 / To Ram 5,000`).",
              "Ab Wrong ko ulta karo aur Right mein add karo: `Ram Dr. 10,000 / To Sales 5,000 / To Purchases 5,000`!",
            ],
            workedExample:
              "Credit purchase from Shyam ₹3,000 recorded as ₹300 in Sales Book! Right: Purch Dr 3000 To Shyam 3000. Wrong: Shyam Dr 300 To Sales 300. Merge: `Purchases A/c Dr. 3,000, Sales A/c Dr. 300 To Shyam 3,300`!",
            pitfallWarning:
              "'Recorded in Purchase Book' = TWO-SIDED error; sirf 'posted to Purchase A/c' = ONE-SIDED (Suspense) error!",
            chartId: "ch3-rectification-chart",
          },
          {
            id: "ch2u5-r2-book-vs-account",
            title: "'Recorded in Book' vs 'Posted to Account' Golden Distinction",
            mode: "golden-rule",
            timeSaved: "Saves 4–5 Marks",
            problemType: "Kahan Suspense A/c aayega aur kahan nahin?",
            ruleChain: [
              "'Book' wrong = 2-Sided (No Suspense)",
              "'Account / Totalling' wrong = 1-Sided (Suspense!)",
              "'Wrong Party Posted' = Check Party vs Book",
            ],
            stepByStep: [
              "`Purchase Book` undercast / overcast = Sirf Purchases A/c ke total mein galti hai → **1-Sided → Suspense A/c**.",
              "`Entered in Purchase Book` instead of Sales Book = Both Debit & Credit galat → **2-Sided → NO Suspense**.",
              "`Posted to X's A/c instead of Y's A/c` = Doosri side sahi hai → **2-Sided (Y Dr/Cr to X) → NO Suspense**.",
            ],
            workedExample:
              "Sales Book total carried forward ₹1,000 short → Only Sales A/c affected → `Suspense Dr. 1,000 To Sales 1,000`.",
            pitfallWarning:
              "Before Trial Balance agar 1-sided error mile toh Suspense A/c MAT likhna — sirf Ledger statement likho!",
          },
          {
            id: "ch2u5-r3-confuse-mat-hona",
            title:
              "Confuse Mat Hona (Unit 2.5 Traps): Stage 3 Real/Personal Names, B/R Book Totalling & Return vs Normal Book Mixup",
            mode: "golden-rule",
            timeSaved: "Zero Stage 3 Mistakes",
            problemType: "Subtle Stage 1/2/3 rectification & subsidiary book mixup traps",
            ruleChain: [
              "Stage 3: ONLY Nominal → P&L Adj (Real/Personal Stay Same!)",
              "B/R & B/P Book Overcast = 1-Sided Asset/Liab Error (Suspense!)",
              "Stage 1 1-Sided = NO Journal Entry (Direct Note!)",
            ],
            stepByStep: [
              "Trap 1 (Stage 3 Personal/Real vs Nominal): Next year rectification mein **sirf Nominal A/cs** (Purchases, Sales, Salary, Bad Debts, Discount, Opening Stock) ki jagah `P&L Adjustment A/c` likhna — **Debtors, Creditors, Cash, Machinery apne original naam se hi aayenge!**",
              "Trap 2 (Bills Receivable / Payable Book Error): Bills Receivable Book overcast by ₹2,000 = B/R A/c (Asset) zyada Dr hua → `Suspense Dr. To Bills Receivable A/c` (Personal accounts safe hain!).",
              "Trap 3 (Goods Return Book Mixup): Customer ne goods return kiye (Sales Return) par galti se **Purchase Return Book** mein likh diya → Right: `SR Dr To Customer`; Wrong: `Customer Dr To PR` ⇒ `Sales Return Dr., Purchase Return Dr. To Customer (2×)!`",
              "Trap 4 (Stage 1 1-Sided Statement): Before TB mein 1-sided error (e.g. Purchase Book undercast ₹1,000) par Journal mein entry nahin pass hoti — sirf Debit note likhte hain: `'Purchases A/c to be debited by ₹1,000'`!",
            ],
            workedExample:
              "Stage 3: Machinery ₹20,000 bought wrongly debited to Purchases last year → `Machinery A/c Dr. 20,000 / To P&L Adjustment A/c 20,000` (Machinery Real A/c apna naam rakhta hai!).",
            pitfallWarning:
              "Depreciation effect pichhle saal chhoot gaya ho (Stage 3 mein) toh usse bhoolna mat: `P&L Adj Dr. To Machinery`!",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory & True/False",
        items: [
          {
            id: "ch2u5-t1-4errors",
            topic: "Types of Errors & Suspense Account Nature",
            hinglishExplanation:
              "Errors 4 types ki hoti hain: Omission, Commission, Principle, Compensating. One-sided errors Trial Balance bigaadte hain; Two-sided errors aksar TB tally hone ke baad bhi chhupe rehte hain.",
            englishDefinition:
              "Errors may be classified into Errors of Omission (complete or partial), Errors of Commission, Errors of Principle, and Compensating Errors. Suspense Account is a temporary account opened to reconcile Trial Balance difference until all one-sided errors are located.",
            keywords: [
              "Omission",
              "Commission",
              "Principle",
              "Compensating Errors",
              "Suspense Account",
            ],
            propertiesOrRules: [
              {
                label: "Error of Principle",
                text: "Capital vs Revenue rule todna (e.g. Machine purchase debited to Purchases). TB TALLIES!",
              },
              {
                label: "Complete Omission",
                text: "Transaction record hi nahin hui. TB TALLIES! (Partial omission mein TB nahin milta).",
              },
              {
                label: "Compensating Error",
                text: "Do galtiyan ek doosre ka effect cancel kar dein. TB TALLIES!",
              },
            ],
            exceptionsOrTraps: [
              "True/False Trap: 'Wrong amount posted to BOTH accounts equally will affect Trial Balance agreement' → FALSE! Trial Balance will still tally.",
              "True/False Trap: 'Suspense Account is a Nominal Account and always transferred to P&L' → FALSE! Unadjusted Suspense balance appears on Balance Sheet (Asset if Dr, Liability if Cr).",
            ],
            exceptionKeywords: ["will still tally", "Balance Sheet"],
            example:
              "Wages paid for building construction ₹50,000 debited to Wages A/c = Error of Principle.",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "Error of Commission",
            aMeans:
              "Clerical galti: galat amount, galat totalling, ya Ram ki jagah Shyam mein daalna.",
            b: "Error of Principle",
            bMeans:
              "Accounting rule (GAAP) todna: Capital expenditure ko Revenue maanna ya vice versa.",
            whyDifferent:
              "Error of Principle se Trial Balance KABHI nahin bigadta kyunki Debit aur Credit equal rehte hain!",
            examTip: "Furniture purchased debited to Purchases = Error of Principle.",
          },
          {
            a: "Stage 2 (After TB, Before Final A/c)",
            aMeans:
              "Original Nominal A/c (Purchases, Sales, Salary) use karke rectifying entry pass hoti hai.",
            b: "Stage 3 (After Final Accounts / Next Year)",
            bMeans: "Sabhi Nominal Accounts ki jagah 'Profit & Loss Adjustment A/c' use hota hai.",
            whyDifferent:
              "Final Accounts banne ke baad Nominal A/cs close ho chuke hote hain — is saal ka profit kharab na ho isliye P&L Adj use hota hai!",
            examTip: "Stage 3 mein Real/Personal A/cs APNE HI NAAM se rehte hain!",
          },
          {
            a: "'Entered in Sales Book' (Wrong Subsidiary Book)",
            aMeans:
              "Purchase invoice ko Sales Book mein likh diya — Supplier ko Debit aur Sales ko Credit (2-Sided, NO Suspense!).",
            b: "'Posted to Sales A/c' (Wrong Ledger Posting)",
            bMeans:
              "Entry sahi Purchase Book mein thi (Supplier sahi Cr), bas posting Sales A/c mein ho gayi (1-Sided = Suspense A/c!).",
            whyDifferent:
              "Subsidiary book mein galat entry karne se personal party bhi galat post ho jaati hai; ledger posting word mein party account safe rehta hai!",
            examTip:
              "Verb check: `Recorded / Entered in Book` = 2-sided; `Posted / Cast` = 1-sided!",
          },
          {
            a: "Stage 1: Before Trial Balance (1-Sided)",
            aMeans:
              "Koi Journal entry pass nahin hoti — direct descriptive statement (`Debit/Credit ... A/c with ₹...`).",
            b: "Stage 2: After Trial Balance (1-Sided)",
            bMeans: "Proper Journal entry pass hoti hai with `Suspense A/c`!",
            whyDifferent: "TB se pehle Suspense Account paida hi nahin hua hota!",
            examTip:
              "Before TB sawal mein 2-sided error ho toh normal Journal Entry pass hoti hai!",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Examples & Practice",
        items: [
          {
            id: "ch2u5-ex1-suspense-set",
            topic: "Rectification After Trial Balance (Suspense A/c)",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "After preparing Trial Balance, following errors were found: (1) Sales Book overcast by ₹4,000; (2) Credit purchase from Arun ₹6,000 was recorded in Sales Book; (3) Goods returned by Neha ₹1,500 were posted to Credit of Neha's A/c as ₹5,100. What is the net effect on Suspense A/c to make it nil?",
            options: [
              "Suspense A/c is Cr. ₹4,000 + Cr. ₹3,600 → Total Cr. ₹7,600",
              "Suspense A/c is Dr. ₹4,000 + Cr. ₹3,600 → Net Dr. ₹400",
              "Suspense A/c is Cr. ₹4,000 + Dr. ₹3,600 → Net Cr. ₹400",
              "Suspense A/c has ₹0 effect across all three errors",
            ],
            correctIndex: 0,
            workingSteps: [
              "Error 1: Sales Book overcast by ₹4,000 (1-sided) → `Sales Dr. 4,000 / To Suspense 4,000`.",
              "Error 2: Credit purchase recorded in Sales Book (2-sided!) → `Purchases Dr. 6,000, Sales Dr. 6,000 / To Arun 12,000` (NO Suspense).",
              "Error 3: Sales Return to Neha (Right: Neha Cr 1,500; Wrong: Neha Cr 5,100) → Neha excess Cr ₹3,600 ⇒ `Neha Dr. 3,600 / To Suspense 3,600`.",
              "Total Credit to Suspense A/c = 4,000 + 3,600 = **₹7,600 Cr.**!",
            ],
            hinglishExplanation:
              "Option (A) **₹7,600 Cr.** bilkul sahi hai! Entry (1) aur (3) dono mein Suspense Credit ho raha hai!",
          },
          {
            id: "ch2u5-ex2-next-year-pl-adj",
            topic: "Stage 3: Next Year Rectification (P&L Adjustment A/c)",
            difficulty: "Tricky",
            questionType: "Practical Problem",
            question:
              "In Next Accounting Year (after Final Accounts of 2026–27), it was found that Closing Stock of 2026–27 was undervalued by ₹15,000, and Furniture repair ₹2,500 was debited to Furniture A/c (ignoring dep). What is the net effect on P&L Adjustment A/c?",
            options: [
              "Net Credit of ₹12,500 transferred to Capital A/c Cr.",
              "Net Debit of ₹12,500 transferred to Capital A/c Dr.",
              "Net Credit of ₹17,500 to P&L Adjustment A/c",
              "No entry needed for Closing Stock in next year",
            ],
            correctIndex: 0,
            workingSteps: [
              "1. Closing Stock pichhle saal kam tha ⇒ `Opening Stock A/c Dr. 15,000 / To P&L Adjustment A/c 15,000`.",
              "2. Furniture Repair asset mein gaya tha → `P&L Adjustment A/c Dr. 2,500 / To Furniture A/c 2,500`.",
              "3. Net P&L Adjustment = Cr 15,000 − Dr 2,500 = **₹12,500 Credit** → Capital A/c Cr.!",
            ],
            hinglishExplanation:
              "Option (A) sahi hai! Closing stock kam hone se pichhle saal profit kam dikha tha, ab badhao (`P&L Adj Cr.`)!",
          },
          {
            id: "ch2u5-ex3-purchase-return-omit",
            topic: "One-Sided Error Before vs After TB",
            difficulty: "Basic",
            questionType: "Concept Check",
            question:
              "Purchase Return Book was undercast by ₹3,200. How is this error rectified if detected BEFORE preparing Trial Balance vs AFTER preparing Trial Balance?",
            options: [
              "Before TB: Credit Purchase Return A/c by ₹3,200 (no entry); After TB: Suspense A/c Dr. 3,200 / To Purchase Return A/c 3,200",
              "Before TB: Suspense Dr. To Purchase Return; After TB: Purchase Return Dr. To Suspense",
              "Both stages: Purchase Return A/c Dr. 3,200 / To Suspense A/c 3,200",
              "Both stages: No rectification needed",
            ],
            correctIndex: 0,
            workingSteps: [
              "Purchase Return ka normal balance CREDIT hai; undercast = Credit kam hua.",
              "Before TB: Direct Purchase Return Cr. statement (No Suspense). After TB: `Suspense Dr. To Purchase Return`.",
            ],
            hinglishExplanation:
              "Option (A) sahi hai! Before TB one-sided error mein Suspense KABHI nahin khulta!",
          },
          {
            id: "ch2u5-ex4-return-book-mixup",
            topic: "Sales Return Recorded in Purchase Return Book",
            difficulty: "Tricky",
            questionType: "Practical Problem",
            question:
              "Goods returned by customer Meera ₹3,000 were wrongly entered in Purchase Return Book. Pass the Rectifying Journal Entry (After TB).",
            options: [
              "Sales Return A/c Dr. ₹3,000, Purchase Return A/c Dr. ₹3,000 / To Meera ₹6,000",
              "Meera Dr. ₹6,000 / To Sales Return ₹3,000 / To Purchase Return ₹3,000",
              "Sales Return A/c Dr. ₹3,000 / To Purchase Return ₹3,000",
              "Suspense A/c Dr. ₹6,000 / To Meera ₹6,000",
            ],
            correctIndex: 0,
            workingSteps: [
              "Right Entry: `Sales Return A/c Dr. 3,000 / To Meera 3,000`.",
              "Wrong Entry (in PR Book): `Meera Dr. 3,000 / To Purchase Return 3,000`.",
              "Reverse Wrong (`Purchase Return Dr. 3,000 To Meera 3,000`) + Right = `Sales Return Dr. 3,000, Purchase Return Dr. 3,000 / To Meera 6,000`!",
            ],
            hinglishExplanation:
              "Option (A) bilkul sahi hai! Meera ko Credit karna tha par galti se Debit kar diya tha → Meera ₹6,000 (2×) Credit hogi!",
          },
        ],
      },
    ],
  },
];
