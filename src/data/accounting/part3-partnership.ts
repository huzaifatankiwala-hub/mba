import type { StudyChapter } from "@/data/accounting-types";

export const part3PartnershipChapters: StudyChapter[] = [
  {
    id: "ch10u1-partnership-fundamentals",
    badge: "10.1",
    group: "partnership",
    moduleLabel: "Module 3 · Ch 10 Unit 1: Partnership Fundamentals",
    title: "Partnership Fundamentals (Deed, P&L App, Past Adj. & Guarantee)",
    marksWeightage: "5–8 Marks (Core Base)",
    updateNote:
      "Jan / May / Sept 2027 ICAI Pattern: Indian Partnership Act 1932 Sec 13 (Silent Deed = 6% Loan ONLY, 0% IOC/Salary!), P&L Charges vs Appropriations, Insufficient Profit Pro-Rata IOC Rule, Past Adjustments Table & Minimum Profit Guarantee!",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "ch11-partnership-reconst",
    diagramIds: ["ch11-partnership-reconst"],
    workingNotesBlueprint: {
      title: "ICAI Working Notes Blueprint (Unit 10.1 · Partnership Fundamentals)",
      subtitle:
        "Partnership Fundamentals mein examiner sabse pehle P&L Charge (Partner Loan 6% & Rent) ko Net Profit se alag ghatata dekhta hai, phir Average Period Drawings formula aur Past Adjustment Analytical Table par full step marks deta hai!",
      items: [
        {
          wnLabel: "W.N. 1 · True Net Profit",
          topic: "Deduct P&L Charges (Partner Loan 6% & Rent) BEFORE P&L Appropriation",
          howToMake:
            "Agar Net Profit given BEFORE Partner's Loan Interest (6% p.a.) ya Partner ko Rent diya ho, toh W.N. 1 mein `Corrected Net Profit = Net Profit − Loan Int − Partner Rent` dikhakar P&L Appropriation Cr. mein likho.",
          icaiPreference:
            "Loss hone par bhi Partner Loan Interest aur Rent dena compulsory hai (P&L A/c mein Loss badhega)!",
        },
        {
          wnLabel: "W.N. 2 · Drawings & IOC Pro-Rata",
          topic: "Average Period Formula + Insufficient Profit Appropriation Ratio",
          howToMake:
            "Drawings Interest mein `(Months left after 1st + Months left after last) ÷ 2` (6.5 / 6 / 5.5) dikhao. Agar Profit < (IOC + Salary), toh dono ke total entitlements ka ratio banakar available profit baanto.",
          icaiPreference:
            "Rate ke saath `'p.a.'` hai ya bina `'p.a.'` — yeh line W.N. mein explicitly underline karke likho!",
        },
        {
          wnLabel: "W.N. 3 · Past Adjustments Table",
          topic: "Rectification Table for Closed Years (Dr. / Cr. Net Effect)",
          howToMake:
            "Columns banao: `Particulars | Partner A (Dr/Cr) | Partner B (Dr/Cr) | Firm (Total)`. Pehle galat baanta profit wapas (Dr.) lo, phir sahi IOC/Salary (Cr.) aur bacha sahi profit (Cr.) dekar Net Effect se Single Entry pass karo!",
          icaiPreference:
            "Fixed Capital ho toh adjustment entry `Partner's Current A/c` ke through pass karna mat bhoolna!",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Formats & Dr/Cr Logic",
        items: [
          {
            id: "ch11-f1-pl-appropriation",
            topic: "P&L Appropriation Account",
            name: "Profit & Loss Appropriation A/c Format (Charge vs Appropriation Logic)",
            formatSpec: {
              kind: "t-statement",
              entityHeader: "In the Books of M/s A & B (Partnership Firm)",
              title: "Profit & Loss Appropriation Account",
              periodHeader: "For the year ended 31st March, 2027",
              subtitle:
                "Nominal Extension of P&L: Firm ke liye Partner ko dena = Dr. | Partner se lena (Drawings Int) = Cr.",
              leftHeading: "Particulars",
              rightHeading: "Particulars",
              leftRows: [
                { particulars: "To Interest on Capital — A", inner: "24,000", outer: "" },
                {
                  particulars: "To Interest on Capital — B",
                  inner: "16,000",
                  outer: "40,000",
                  indent: 1,
                },
                { particulars: "To Partner's Salary (A)", outer: "36,000" },
                { particulars: "To General Reserve Transfer", outer: "20,000" },
                {
                  particulars: "To Profit transferred to Capital (3:2):",
                  inner: "",
                  outer: "",
                  isBold: true,
                },
                {
                  particulars: "A's Capital A/c (3/5 share)",
                  inner: "66,000",
                  outer: "",
                  indent: 1,
                },
                {
                  particulars: "B's Capital A/c (2/5 share)",
                  inner: "44,000",
                  outer: "1,10,000",
                  indent: 1,
                },
                { particulars: "Total", outer: "2,06,000", isTotal: true },
              ],
              rightRows: [
                {
                  particulars: "By Profit & Loss A/c (Net Profit)",
                  outer: "2,00,000",
                  isBold: true,
                },
                { particulars: "(After Partner Loan Int & Rent)", inner: "", outer: "", indent: 1 },
                { particulars: "By Interest on Drawings — A", inner: "3,600", outer: "" },
                {
                  particulars: "By Interest on Drawings — B",
                  inner: "2,400",
                  outer: "6,000",
                  indent: 1,
                },
                { particulars: "", outer: "" },
                { particulars: "", outer: "" },
                { particulars: "", outer: "" },
                { particulars: "Total", outer: "2,06,000", isTotal: true },
              ],
            },
            decoders: [
              {
                symbolOrLine: "Rent to Partner & Interest on Partner's Loan",
                fullTitle: "CHARGES Against Profit (P&L A/c, NOT Appropriation!)",
                side: "Dr",
                meaning:
                  "Partner ko dukan ka kiraya (Rent) aur Partner ke Loan par 6% p.a. interest P&L A/c mein ghat-ta hai — Net Profit nikaalne se PEHLE!",
                whyDrOrCr:
                  "Yeh firm ki obligatory expense hai (loss mein bhi deni padti hai), profit division nahin!",
                howDerived:
                  "Net Profit given BEFORE Loan Interest ho, toh pehle subtract karke true Net Profit P&L Appropriation Cr. mein laao.",
              },
              {
                symbolOrLine: "Interest on Drawings (Cr.)",
                fullTitle: "Firm's Income from Partners",
                side: "Cr",
                meaning:
                  "Partner ne ghar ke liye paisa nikaala → Partner se interest wasoolna Firm ki kamai hai (+Revenue → Appropriation Cr., Partner Capital Dr.).",
                whyDrOrCr:
                  "Fixed monthly drawings ho: Beg = 6.5/12, Mid = 6/12, End = 5.5/12; Quarterly: Beg = 7.5/12, Mid = 6/12, End = 4.5/12; Dates silent = Flat 6/12!",
                howDerived:
                  "Average Period Formula = (Months left after 1st drawing + Months left after last drawing) ÷ 2.",
              },
            ],
            hinglishOrigin:
              "Sole trader mein saara Net Profit akela maalik le jaata hai (`Net Profit → Capital`). Partnership mein 2–3 partners hain — profit ko deed ke hisab se Interest on Capital, Salary aur Ratio mein baantne ke liye ek extra 'P&L Appropriation Account' banta hai!",
            whenToUse:
              "Fundamental Partnership questions, Insufficient Profit Appropriation, aur Guarantee of Profit.",
            workedExample:
              "Net Profit ₹2,00,000 + Int on Drawings ₹6,000 = ₹2,06,000 available. Less IOC ₹40k − Salary ₹36k − Reserve ₹20k = ₹1,10,000 Divisible Profit shared in 3:2 (A ₹66k, B ₹44k)!",
            examTrap:
              "Agar Partnership Deed SILENT hai: No IOC, No Salary, No Interest on Drawings, Equal Profit (1:1), aur **6% p.a. Interest on Partner's Loan** (only if loan given by partner to firm)!",
            workingNotesGuide: {
              title: "W.N. 1 — Interest on Partner's Loan (P&L Charge) & Avg Period Drawings",
              steps: [
                "Agar Net Profit given BEFORE Partner's Loan Interest ho, toh W.N. 1 mein `Net Profit − 6% Loan Interest` karke P&L Appropriation Cr. mein likho.",
                "Monthly/Quarterly Drawings par Average Period explicitly solve karke dikhao.",
              ],
              icaiTip:
                "Agar IOC ke liye `'as a charge'` likha ho toh P&L Appropriation ki jagah P&L A/c mein debit karna (even in loss)!",
            },
            chartId: "ch11-partnership-chart",
          },
          {
            id: "ch11-f5-fixed-vs-fluctuating-cap",
            topic: "Fixed Capital + Current A/c Format",
            name: "Fixed Capital A/c & Partners' Current A/c Format (Columnar Comparison)",
            formatSpec: {
              kind: "columnar-ledger",
              entityHeader: "In the Books of M/s Alpha & Beta",
              title: "Partners' Current Accounts (Under Fixed Capital Method)",
              periodHeader: "For the year ended 31st March, 2027",
              subtitle:
                "Fixed Capital A/c mein sirf Opening, Fresh Capital & Permanent Withdrawal aata hai; Baaki sab (IOC, Salary, Drawings, Profit) Current A/c mein!",
              partnerCols: ["Alpha (Cr. Op)", "Beta (Dr. Op!)"],
              drRows: [
                {
                  date: "Apr 01",
                  particulars: "To Balance b/d (Op. Dr. bal)",
                  amounts: ["—", "4,000"],
                },
                {
                  date: "Year",
                  particulars: "To Drawings & Int on Drawings",
                  amounts: ["21,500", "19,200"],
                },
                {
                  date: "Mar 31",
                  particulars: "To Balance c/d (Cr. Cl Bal)",
                  amounts: ["46,500", "16,800"],
                  isBalance: true,
                },
              ],
              crRows: [
                {
                  date: "Apr 01",
                  particulars: "By Balance b/d (Op. Cr. bal)",
                  amounts: ["12,000", "—"],
                },
                {
                  date: "Mar 31",
                  particulars: "By Interest on Capital & Salary",
                  amounts: ["28,000", "12,000"],
                },
                {
                  date: "Mar 31",
                  particulars: "By P&L Appropriation (Profit)",
                  amounts: ["28,000", "28,000"],
                },
              ],
              drTotals: ["68,000", "40,000"],
              crTotals: ["68,000", "40,000"],
              postTotalCrRows: [
                {
                  date: "Apr 01",
                  particulars: "By Balance b/d (Next Year Op.)",
                  amounts: ["46,500", "16,800"],
                  isBalance: true,
                },
              ],
              footnote:
                "Note: Fixed Capital A/c (Alpha ₹2,00,000 | Beta ₹1,50,000) saal bhar unchanged rehta hai (hamesha Credit balance!). Current A/c mein Beta ka Debit (Overdrawn) Opening balance ₹4,000 tha!",
            },
            decoders: [
              {
                symbolOrLine: "Current A/c Can Have Opening Debit OR Credit Balance!",
                fullTitle: "Fixed Capital = Permanent; Current A/c = Floating",
                side: "Both",
                meaning:
                  "Question ke Trial Balance mein agar `Capital A/c` aur `Current A/c` dono diye hon, toh check karo kisi partner ka Current A/c Debit balance toh nahin hai (`To Balance b/d`!).",
                whyDrOrCr:
                  "Current A/c ki Credit balance Balance Sheet Liabilities mein, aur Debit balance Balance Sheet Assets side dikhta hai.",
                howDerived: "Partnership Accounting Capital Maintenance System.",
              },
            ],
            hinglishOrigin:
              "Question mein Current A/c dekhte hi students saari entries galti se Capital A/c mein kar dete hain ya Beta ka Debit Current balance Credit side likh dete hain! Yeh columnar layout dono sides clear kar deta hai.",
            whenToUse:
              "Jab question bole 'Capitals are Fixed' ya Trial Balance mein Current Accounts given hon.",
            workedExample:
              "Alpha: 12k + 28k + 28k − 21.5k = ₹46,500 Cr.; Beta: (−4k) + 12k + 28k − 19.2k = ₹16,800 Cr.!",
            examTrap:
              "Fixed Capital Method mein Interest on Capital hamesha **Fixed Capital** par calculate hota hai, Current A/c balance par nahin!",
            workingNotesGuide: {
              title: "Separate 2 Ledgers: (1) Partners' Capital A/c, (2) Partners' Current A/c",
              steps: [
                "Jab Fixed Capital method specified ho, dono accounts alag-alag draw karo.",
                "Balance Sheet Liabilities mein `Fixed Capital` aur `Current A/c` alag lines par dikhao.",
              ],
              icaiTip:
                "Agar Capital permanent badhe/ghate (Fresh Cash introduced), toh wo Capital A/c mein jaayega — Drawings (against profit) Current A/c mein!",
            },
            chartId: "ch11-partnership-chart",
          },
          {
            id: "ch10u1-f3-past-adjustments",
            topic: "Past Adjustments Analytical Table & Single Entry",
            name: "Past Adjustments Statement Format (Closed Books Rectification)",
            formatSpec: {
              kind: "matrix",
              entityHeader: "Working Note · Past Adjustment Statement (M/s Ram & Shyam, PSR 1:1)",
              title: "Statement Showing Adjustment for Omitted IOC @ 10% & Wrong Profit Split",
              periodHeader:
                "Capitals: Ram ₹2,00,000 | Shyam ₹1,00,000 (Profit ₹90,000 distributed 1:1 without IOC)",
              subtitle:
                "Books already closed! Purani entries cancel karne ki jagah Partner-wise Net Dr./Cr. Effect table banakar EK Single Adjustment Entry pass karte hain!",
              headers: [
                "Particulars (Rule: Give Right = Cr. | Cancel Wrong = Dr.)",
                "Ram (₹)",
                "Shyam (₹)",
                "Firm Net Effect",
              ],
              rows: [
                [
                  "1. Right Credit: Omitted Interest on Capital @ 10% p.a.",
                  "+20,000 (Cr)",
                  "+10,000 (Cr)",
                  "−30,000 (Firm Dr)",
                ],
                [
                  "2. Right Share of Revised Profit (₹90k − ₹30k = ₹60k in 1:1)",
                  "+30,000 (Cr)",
                  "+30,000 (Cr)",
                  "−60,000 (Firm Dr)",
                ],
                ["   Total Right Amount Payable (A)", "50,000 (Cr)", "40,000 (Cr)", "90,000"],
                [
                  "3. Less: Wrongly Distributed Profit Taken Back (₹90k in 1:1) (B)",
                  "−45,000 (Dr)",
                  "−45,000 (Dr)",
                  "+90,000 (Firm Cr)",
                ],
                [
                  "Net Adjustment Effect (A − B) → Pass 1 Journal Entry ✓",
                  "+5,000 (Cr)",
                  "−5,000 (Dr)",
                  "NIL (Tallied ✓)",
                ],
              ],
            },
            decoders: [
              {
                symbolOrLine: "Single Adjustment Entry: Shyam's Cap/Curr Dr. ₹5,000 To Ram ₹5,000",
                fullTitle: "Right = Credit (+) | Wrong Already Given = Debit (−)",
                side: "Both",
                meaning:
                  "Partner ko jo MILNA chahiye tha (IOC, Salary, Correct Profit) usse **Credit (+)** karo. Jo GALAT mil gaya tha (Wrong Profit) ya IOC zyada lag gaya tha usse **Debit (−)** karo!",
                whyDrOrCr:
                  "Shyam ko ₹45,000 mila jabki hak ₹40,000 ka tha → Shyam se ₹5,000 wapas lo (Dr.) aur Ram ko ₹5,000 do (Cr.)!",
                howDerived: "Closed-book net settlement logic (avoids altering signed P&L).",
              },
            ],
            hinglishOrigin:
              "Saal ke accounts close hone ke baad yaad aaye ki IOC 10% dena bhool gaye ya profit 3:2 ki jagah 1:1 baant diya! Books phaadne ki jagah ICAI mein yeh 4-row Analytical Table banakar sirf EK Journal Entry pass karte hain.",
            whenToUse:
              "Past Adjustments questions (IOC omitted, Wrong IOC rate e.g. 9% instead of 10%, Wrong Ratio, Salary omitted).",
            workedExample:
              "Ram should get ₹20k IOC + ₹30k profit = ₹50k, got ₹45k → Credit ₹5k. Shyam should get ₹10k + ₹30k = ₹40k, got ₹45k → Debit ₹5k!",
            examTrap:
              "Opening Capital Missing Trap! Agar question mein **Closing Capital** di ho (after profit & drawings), toh **PEHLE Opening Capital nikaalo** (`Cl. Cap + Drawings − Profit`) aur phir IOC calculate karo!",
            workingNotesGuide: {
              title: "W.N. 1 — Opening Capital Reverse Working + Analytical Adjustment Table",
              steps: [
                "Check karo Balance Sheet/Question mein Capital `31st March` (Closing) ki hai ya `1st April` (Opening) ki. Closing ho toh Drawings add & Profit minus karke Opening Cap nikaalo!",
                "Analytical Table mein har row ka Total column zero hona zaroori hai, aur Single Journal Entry ke narration mein exact reason likho.",
              ],
              icaiTip:
                "Agar Fixed Capital di ho toh Adjustment Entry mein `Capital A/c` nahin, **`Current A/c`** use karna warna 1 mark kat jaata hai!",
            },
            chartId: "ch11-partnership-chart",
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules & Shortcuts",
        items: [
          {
            id: "ch10u1-r1-ioc-insufficient",
            title: "Insufficient Profit Rule for IOC & Salary + Fixed vs Fluctuating IOC Base",
            mode: "golden-rule",
            timeSaved: "Saves 4–5 Marks",
            problemType:
              "Net Profit is LESS than total Interest on Capital + Partner Salary (or Firm has Loss)",
            ruleChain: [
              "If Firm has Net Loss → NO IOC & NO Salary allowed (Unless 'Charge'!)",
              "If Profit < Total Appropriations → Split Profit in Entitlement Ratio (NOT PSR!)",
              "If IOC is 'Charge on Profit' → Allow FULL IOC in P&L A/c (Creates Loss!)",
            ],
            stepByStep: [
              "Step 1: Check karo kya Net Profit total Appropriations (`IOC + Salary`) se kam hai?",
              "Step 2: Agar kam hai (say Available Profit = ₹30,000, jabki A's IOC = ₹24,000 & B's IOC + Salary = ₹36,000 → Total Claim = ₹60,000), toh available ₹30,000 ko **24:36 = 2:3** ratio mein baanto (A ₹12,000, B ₹18,000)!",
              "Step 3: Agar word **'as a charge'** likha ho toh full ₹60,000 P&L A/c mein debit hoga aur ₹30,000 Loss PSR mein batega!",
            ],
            workedExample:
              "Profit ₹15,000; IOC claims A ₹12,000 & B ₹8,000 (Total ₹20,000). Claim Ratio = 12:8 = 3:2 ⇒ A gets ₹9,000 & B gets ₹6,000!",
            pitfallWarning:
              "Insufficient profit mein kabhi bhi Profit Sharing Ratio (PSR) use mat kar dena — hamesha **IOC/Appropriation Claims ke Ratio** mein hi baantna!",
            chartId: "ch11-partnership-chart",
          },
          {
            id: "ch10u1-r2-drawings-guarantee",
            title: "Interest on Drawings Average Periods + Minimum Profit Guarantee Order",
            mode: "working-shortcut",
            timeSaved: "Instant 4 Marks",
            problemType:
              "Regular monthly/quarterly drawings & Minimum Profit Guarantee to a Partner",
            ruleChain: [
              "Monthly (12m): Beg = 6.5 | Mid = 6.0 | End = 5.5",
              "Quarterly (4q): Beg = 7.5 | Mid = 6.0 | End = 4.5",
              "Guarantee: First give Guaranteed Partner share → Deduct Deficiency from Guarantor(s)!",
            ],
            stepByStep: [
              "Monthly Drawings formula: `(Months left after 1st + Months left after last) ÷ 2`: Beg = `(12+1)/2 = 6.5`; Mid = `(11.5+0.5)/2 = 6`; End = `(11+0)/2 = 5.5`.",
              "Quarterly Drawings: Beg = `(12+3)/2 = 7.5`; Mid = `(10.5+1.5)/2 = 6`; End = `(9+0)/2 = 4.5` (multiply on Total Yearly Drawings = `Quarterly × 4`!).",
              "Minimum Profit Guarantee: Agar C ko min ₹50,000 guaranteed hai aur uska actual share ₹38,000 aaya, toh `Deficiency ₹12,000` A & B apni agreed ratio (ya PSR if silent) mein apne profits se ghatakar C ko denge!",
            ],
            workedExample:
              "A, B, C (3:2:1) profit ₹1,80,000 → Shares: A ₹90k, B ₹60k, C ₹30k. C guaranteed min ₹40k (by A personally). Deficiency ₹10k minus from A ⇒ Final: A ₹80k, B ₹60k, C ₹40k!",
            pitfallWarning:
              "Agar guarantee **Firm ne** di ho par ek partner ko personal **Manager Commission / Fee** mil rahi ho, toh check karo guarantee 'excluding interest/salary' hai ya 'including everything'!",
          },
          {
            id: "ch10u1-r3-confuse-mat-hona",
            title:
              "Confuse Mat Hona (Unit 10.1 Fundamentals Traps): Silent Deed 6% Loan, '% vs % p.a.' Drawings & Closing Cap IOC",
            mode: "golden-rule",
            timeSaved: "Saves 6–8 Marks",
            problemType:
              "Silent Partnership Deed, Partner Rent/Loan Charge, Drawings '%', aur Closing Capital IOC",
            ruleChain: [
              "Deed Silent: 0% IOC, 0% Salary, 1:1 PSR, 6% ONLY on Partner's LOAN!",
              "Partner Loan 6% & Partner Rent = P&L Charge (Deduct BEFORE Profit!)",
              "Drawings '@ 10%' (No p.a.) = Flat 10% | '@ 10% p.a.' = Time Factor!",
              "Closing Capital Given → Compute Opening Cap FIRST for IOC!",
            ],
            stepByStep: [
              "Trap 1 (6% Rate Confusion): Student dekhte hi 6% IOC laga deta hai — GALAT! Sec 13 ke mutabik silent deed mein **0% IOC, 0% Salary, Equal Profit**, aur **6% p.a. SIRF Partner ke Loan/Advance par** milta hai!",
              "Trap 2 (Partner Loan Interest & Rent): Dono P&L A/c ke **Charges** hain! Agar Firm ko Loss ho, tab bhi Partner ke Loan par 6% interest aur uski dukan ka Rent poora dena padega (P&L A/c mein Loss badhega)!",
              "Trap 3 (`10%` vs `10% p.a.` on Drawings): Agar drawings ki date silent ho aur `'10% p.a.'` likha ho → `6/12` lagao; par agar `'p.a.'` word MISSING ho (`'10%'` flat) → **Poora 10% (NO 6/12!)** charge karo!",
              "Trap 4 (IOC on Closing Capital Trap): Question mein `Capitals on 31st March 2027` di hon toh IOC nikaalne ke liye pehle `Opening Capital = Closing Cap + Drawings − Profit` nikaalo! (Fixed Capital method mein Closing = Opening unless fresh cap/withdrawal).",
            ],
            workedExample:
              "Drawings ₹40,000 (no dates). At '12% p.a.' = ₹2,400; at '12%' (without p.a.) = **₹4,800**! Partner Loan ₹1,00,000, Firm Loss ₹2,000 → Total P&L Loss becomes ₹2,000 + ₹6,000 = **₹8,000** shared equally!",
            pitfallWarning:
              "Agar Firm ne Partner ko Loan **diya** ho (Asset side `Loan to Partner`), toh Deed silent hone par Firm usse **KOI Interest (0%) charge NAHIN** kar sakti!",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory & True/False",
        items: [
          {
            id: "ch10u1-t1-act1932-sec13",
            topic: "Indian Partnership Act, 1932 Provisions (In Absence of Deed — Sec 13)",
            hinglishExplanation:
              "Agar partners ke beech written Partnership Deed na ho (ya deed kisi point par chup ho), toh Indian Partnership Act, 1932 ke Section 13 aur Sec 4 rules automatically lag jaate hain. Yeh ICAI Q1 True/False ka sabse favourite topic hai!",
            englishDefinition:
              "Under Section 13 of the Indian Partnership Act, 1932, in the absence of a contract to the contrary: (a) no partner is entitled to remuneration; (b) profits and losses are shared equally; (c) no interest is allowed on capital; (d) a partner advancing money beyond subscribed capital is entitled to interest at 6% per annum.",
            keywords: [
              "Section 13",
              "no partner is entitled to remuneration",
              "shared equally",
              "no interest is allowed on capital",
              "6% per annum",
            ],
            propertiesOrRules: [
              {
                label: "Profit Sharing",
                text: "Always **Equal (1:1)** regardless of how much capital each partner brought!",
              },
              {
                label: "Interest on Loan",
                text: "**6% p.a.** ONLY when Partner gives loan TO the Firm (NOT when Firm gives loan to Partner!).",
              },
              {
                label: "Admission / Minor",
                text: "New partner admitted only with consent of ALL existing partners (Sec 31); Minor admitted ONLY to benefits of partnership (Sec 30).",
              },
            ],
            exceptionsOrTraps: [
              "True/False Trap: 'In absence of deed, a sleeping partner gets equal profits while active partner gets extra salary' → FALSE! Active partner gets NO salary and equal profit.",
              "True/False Trap: 'Interest on Partner's Loan is an appropriation of profit' → FALSE! It is a CHARGE against profit payable even in case of loss.",
            ],
            exceptionKeywords: ["NO salary", "CHARGE against profit"],
            example:
              "A contributed ₹5,00,000 capital, B contributed ₹50,000 capital (No Deed). Profit ₹1,00,000 → Divided ₹50,000 each!",
            chartId: "ch11-partnership-chart",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "Fixed Capital Method",
            aMeans:
              "Har partner ke 2 accounts: Capital A/c (permanent, unchanged) + Current A/c (IOC, Salary, Profit, Drawings).",
            b: "Fluctuating Capital Method",
            bMeans:
              "Sirf EK Capital A/c banta hai — saare IOC, Salary, Drawings, Profit usi mein aate hain.",
            whyDifferent:
              "Fixed Capital ka balance hamesha Credit hi rehta hai; Current A/c ya Fluctuating Capital Debit (negative) bhi ho sakte hain.",
            examTip:
              "Question mein Capital aur Current dono balances diye hon toh Fixed Capital Method lagao aur Past Adj. Current A/c se karo!",
          },
          {
            a: "Charge Against Profit (Partner Loan / Rent)",
            aMeans:
              "Obligatory kharcha jo P&L A/c mein debit hota hai — Profit ho ya Loss, POORA dena padega!",
            b: "Appropriation of Profit (IOC / Partner Salary)",
            bMeans:
              "Profit ka batwara jo P&L Appropriation A/c mein aata hai — sirf profit hone par hi milta hai!",
            whyDifferent:
              "Insufficient profit mein Charge poora milta hai (Loss create karke bhi), jabki Appropriation available profit ke ratio mein restrict ho jaata hai!",
            examTip:
              "Net Profit ke baad likha ho 'before charging Partner's Rent/Loan Int' → pehle P&L Charge subtract karo!",
          },
          {
            a: "Interest on Drawings @ '10% p.a.'",
            aMeans:
              "Per annum rate — exact period (6/12 if dates silent, 6.5/6/5.5 for monthly start/mid/end) lagana zaroori hai.",
            b: "Interest on Drawings @ '10%' (No 'p.a.')",
            bMeans:
              "Flat annual rate irrespective of withdrawal date — seedha `Total Drawings × 10%`!",
            whyDifferent:
              "Partnership Accounting mein `p.a.` missing hona ICAI exam ka classic hidden trap hai!",
            examTip: "Question padhte hi 'p.a.' likha hai ya nahin underline karo!",
          },
          {
            a: "Partner Gives Loan TO Firm",
            aMeans:
              "Firm par liability hai — silent deed mein Partner ko **6% p.a.** Interest milta hai!",
            b: "Firm Gives Loan TO Partner",
            bMeans:
              "Firm ka asset hai — silent deed mein Firm Partner se **0% (NO)** Interest charge kar sakti hai!",
            whyDifferent:
              "Sec 13 ka 6% p.a. rule sirf Partner ke advances TO the firm par lagta hai, reverse par nahin!",
            examTip: "Trial Balance mein Debit side 'Loan to Partner' dikhe toh 6% mat laga dena!",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Examples & Practice",
        items: [
          {
            id: "ch10u1-ex1-drawings-period",
            topic: "Interest on Monthly Drawings Shortcut",
            difficulty: "Basic",
            questionType: "Practical Problem",
            question:
              "Partner X withdraws ₹3,000 at the END of every month throughout FY 2026–27. Interest on drawings is @ 10% p.a. Calculate Interest on Drawings.",
            options: ["₹1,650", "₹1,800", "₹1,950", "₹3,600"],
            correctIndex: 0,
            workingSteps: [
              "Total Drawings = 3,000 × 12 = ₹36,000.",
              "At the END of every month: Average Period = (11 + 0) / 2 = **5.5 months**!",
              "Interest = 36,000 × 10% × (5.5 / 12) = 3,600 × 5.5 / 12 = **₹1,650**!",
            ],
            hinglishExplanation:
              "Option (A) **₹1,650** sahi hai! Beginning = 6.5/12, Middle = 6/12, End = 5.5/12!",
            calcHint: "36000 × 10 % × 5.5 ÷ 12 =",
          },
          {
            id: "ch10u1-ex2-ioc-insufficient",
            topic: "Insufficient Profit IOC + Salary Distribution",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "A and B share profits 3:2. Deed provides A: IOC ₹30,000; B: IOC ₹20,000 & Salary ₹10,000. Net Profit before appropriations is only ₹40,000. How much total amount does B get from P&L Appropriation A/c?",
            options: [
              "₹20,000 (Appropriation Ratio 30:30 = 1:1)",
              "₹16,000 (Profit Sharing Ratio 3:2)",
              "₹30,000 (Full IOC + Salary creating ₹20,000 Loss)",
              "₹24,000",
            ],
            correctIndex: 0,
            workingSteps: [
              "Total Claims of A = ₹30,000 (IOC); Total Claims of B = ₹20,000 (IOC) + ₹10,000 (Salary) = ₹30,000.",
              "Total Appropriations Needed = ₹60,000, whereas Available Profit is ONLY **₹40,000**!",
              "Available Profit ₹40,000 is divided in **Entitlement Ratio = 30,000 : 30,000 = 1:1** (NOT 3:2!).",
              "Therefore A gets ₹20,000 and B gets **₹20,000**!",
            ],
            hinglishExplanation:
              "Option (A) **₹20,000** bilkul sahi hai! Profit kam hone par available profit unke total IOC+Salary claims ke ratio (`1:1`) mein bant-ta hai, PSR `3:2` mein nahin!",
            calcHint: "40000 × 30000 ÷ 60000 =",
          },
          {
            id: "ch10u1-ex3-past-adjustment",
            topic: "Past Adjustment (Closing Capital Opening Extraction)",
            difficulty: "Tricky",
            questionType: "Practical Problem",
            question:
              "P and Q (Equal Partners) had Closing Capitals on 31st March 2027 of ₹1,40,000 and ₹1,10,000 after crediting Profit ₹60,000 (equally) and debiting Drawings of ₹20,000 each. Later it was noticed IOC @ 10% p.a. was omitted. What is the single adjustment entry?",
            options: [
              "Q's Capital Dr. ₹1,500 To P's Capital ₹1,500",
              "P's Capital Dr. ₹1,500 To Q's Capital ₹1,500",
              "Q's Capital Dr. ₹3,000 To P's Capital ₹3,000",
              "Q's Capital Dr. ₹2,500 To P's Capital ₹2,500",
            ],
            correctIndex: 0,
            workingSteps: [
              "Step 1 (Extract Opening Capitals!): P = 1,40,000 + 20,000 − 30,000 = **₹1,30,000**; Q = 1,10,000 + 20,000 − 30,000 = **₹1,00,000**!",
              "Step 2: Omitted IOC @ 10% on Opening Capital: P = ₹13,000 (Cr), Q = ₹10,000 (Cr); Total Firm Debit = ₹23,000.",
              "Step 3: Loss of ₹23,000 shared equally (1:1): P ₹11,500 (Dr), Q ₹11,500 (Dr).",
              "Step 4: Net Effect: P = +13,000 − 11,500 = **+₹1,500 (Cr)**; Q = +10,000 − 11,500 = **−₹1,500 (Dr)** ⇒ `Q's Capital Dr. ₹1,500 To P's Capital ₹1,500`!",
            ],
            hinglishExplanation:
              "Option (A) sahi hai! Sabse bada catch yahi tha ki question mein **Closing Capital** di thi — isliye pehle `+ Drawings − Profit` karke Opening Capital (`₹1.30L & ₹1.00L`) nikaali!",
            calcHint: "( 13000 - 10000 ) ÷ 2 =",
          },
          {
            id: "ch10u1-ex4-tf-deed-silent",
            topic: "Partnership Act Rules (ICAI Q1 True/False)",
            difficulty: "Basic",
            questionType: "True / False (ICAI Q1)",
            question:
              "State True or False: 'In the absence of any partnership agreement, a partner who devotes extra full time to the business is entitled to reasonable salary and 6% interest on his capital.'",
            options: [
              "FALSE — Without deed, NO salary and NO interest on capital is allowed (only equal profit sharing and 6% p.a. interest on partner's LOAN).",
              "TRUE — Indian Partnership Act 1932 grants 6% return on capital to active partners.",
            ],
            correctIndex: 0,
            workingSteps: [
              "Section 13 of Indian Partnership Act 1932: No remuneration, no interest on capital, equal profit sharing, and 6% p.a. ONLY on advances/loans beyond capital.",
            ],
            hinglishExplanation:
              "Statement **FALSE** hai! 6% p.a. sirf Loan par milta hai, Capital ya Salary bilkul zero hoti hai silent deed mein.",
          },
        ],
      },
    ],
  },

  {
    id: "ch10u2-goodwill-valuation",
    badge: "10.2",
    group: "partnership",
    moduleLabel: "Module 3 · Ch 10 Unit 2: Treatment of Goodwill",
    title: "Valuation & Treatment of Goodwill (FMP, 5 Methods & AS 26)",
    marksWeightage: "4–6 Marks (Guaranteed Step Q)",
    updateNote:
      "Jan / May / Sept 2027 ICAI Pattern: Future Maintainable Profit (FMP Normalization + Closing Stock 2-Year Flip), All 5 Methods (Simple/Weighted Avg, Super Profit, Capitalisation of Avg & Super, Annuity) & AS 26 Self-Generated Goodwill Ban!",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "ch11-partnership-reconst",
    diagramIds: ["ch11-partnership-reconst"],
    workingNotesBlueprint: {
      title: "ICAI Working Notes Blueprint (Unit 10.2 · Goodwill Valuation)",
      subtitle:
        "Goodwill ke numericals mein FMP Normalization table, Non-Trade Investments exclusion in Capital Employed, aur Weighted Average vs Simple Average selection justification par full marks milte hain!",
      items: [
        {
          wnLabel: "W.N. 1 · FMP Normalization",
          topic: "Past Profits → Normal Business Profit Statement",
          howToMake:
            "Year-wise table banakar Abnormal Loss (+) add karo, Abnormal Gain (−) ghatao, Non-Trade Investment Income (−) ghatao, aur Closing Stock error 2 consecutive years mein flip karo. Sabse last mein Partner's Future Remuneration (−) minus karo!",
          icaiPreference:
            "Closing Stock adjustment lagatar 2 saal par affect karta hai — arrow mark karke dono years mein dikhao.",
        },
        {
          wnLabel: "W.N. 2 · True Capital Employed",
          topic: "Asset Approach vs Liability Approach (Exclude Non-Trade & Goodwill!)",
          howToMake:
            "`Capital Employed = Revised Operating Assets (Excl. Existing Goodwill, Non-Trade Inv, Fictitious) − Outsider Liabilities`. Average Cap Emp = `Closing Cap Emp − (1/2 of Current Year Normal Profit)`!",
          icaiPreference:
            "Non-Trade Investments aur unki interest income dono ko alag-alag exclude dikhane par examiner turant full marks deta hai.",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Formats & Dr/Cr Logic",
        items: [
          {
            id: "ch10u2-f1-fmp-normalization",
            topic: "Future Maintainable Profit (FMP) Statement",
            name: "Past Profit Normalization Statement Format (FMP + Stock Error Flip)",
            formatSpec: {
              kind: "statement",
              entityHeader: "Working Note 1 · M/s Apex Traders (Goodwill Valuation)",
              title: "Statement of Adjusted Normal Profits & Future Maintainable Profit (FMP)",
              periodHeader: "3 Years Ended 31st March 2025, 2026 & 2027",
              subtitle:
                "Rule: Abnormal Loss = ADD (+) | Abnormal Gain & Non-Trade Income = LESS (−) | Closing Stock Overvalued Year 2 = Less in Yr 2, ADD in Yr 3!",
              headers: ["Particulars (Adjustments)", "2024–25 (₹)", "2025–26 (₹) | 2026–27 (₹)"],
              rows: [
                {
                  particulars: "Reported Net Profit as per P&L A/c",
                  outerCol: "1,00,000 | 1,30,000 | 1,45,000",
                  isHeader: true,
                },
                {
                  particulars: "Add: Abnormal Loss by Fire (2024–25 non-recurring)",
                  outerCol: "+20,000 | — | —",
                },
                {
                  particulars: "Less: Profit on Sale of Machinery (2025–26 Capital Gain)",
                  outerCol: "— | (10,000) | —",
                },
                {
                  particulars: "Less: Income from Non-Trade Investments (Every year!)",
                  outerCol: "(5,000) | (5,000) | (5,000)",
                },
                {
                  particulars: "Closing Stock Overvaluation ₹12,000 on 31.03.2026 (FLIP!)",
                  outerCol: "— | (12,000) | +12,000",
                  isSubTotal: true,
                },
                {
                  particulars: "Adjusted Normal Business Profit",
                  outerCol: "1,15,000 | 1,03,000 | 1,52,000",
                  isSubTotal: true,
                },
                {
                  particulars: "Average Normal Profit = (1,15,000 + 1,03,000 + 1,52,000) ÷ 3",
                  outerCol: "1,23,333",
                },
                {
                  particulars: "Less: Fair Remuneration of Active Partners (Future Exp.)",
                  outerCol: "(23,333)",
                },
                {
                  particulars: "Future Maintainable Profit (FMP ✓)",
                  outerCol: "1,00,000",
                  isTotal: true,
                },
              ],
            },
            decoders: [
              {
                symbolOrLine: "Closing Stock Overvaluation Flip (2025–26 −₹12k | 2026–27 +₹12k)",
                fullTitle: "Double-Year Domino Effect of Inventory Error",
                side: "Both",
                meaning:
                  "31.03.2026 ka Closing Stock ₹12,000 zyada dikhaya → 2025–26 ka profit ₹12,000 badh gaya (isliye LESS `-12,000`). Wahi stock 01.04.2026 ko **Opening Stock** bana → 2026–27 ka profit ₹12,000 kam hua (isliye ADD `+12,000`)!",
                whyDrOrCr:
                  "Trading Cr. (Closing Stock) up = Profit up; Trading Dr. (Opening Stock) up = Profit down!",
                howDerived: "Matching concept & Trading Account opening/closing continuity.",
              },
              {
                symbolOrLine: "Non-Trade Investment Income Deducted Every Year",
                fullTitle: "Core Operating Profit Alignment",
                side: "Dr",
                meaning:
                  "Goodwill sirf **Core Business** ki reputation ka hota hai, surplus FD/Shares dividend ka nahin! Isliye Capital Employed se Non-Trade Investment hatate hain aur Profit se unka interest/dividend!",
                whyDrOrCr:
                  "Consistent numerator (Operating FMP) & denominator (Operating Capital Employed).",
                howDerived: "ICAI Goodwill Valuation Core Principle.",
              },
            ],
            hinglishOrigin:
              "Goodwill ke 90% questions mein students average profit bina normalize kiye nikaal dete hain, ya 2026 ke Closing Stock error ko sirf 1 saal mein adjust karke 2027 ka Opening Stock effect bhool jaate hain! Yeh statement saare 5 adjustments line-wise lock karta hai.",
            whenToUse:
              "Har Goodwill calculation jahan past 3–5 saal ke profits + abnormal items/stock errors/partner salary diye hon.",
            workedExample:
              "3 yrs adjusted profits: ₹1,15k, ₹1,03k, ₹1,52k → Avg ₹1,23,333 − Partner Remuneration ₹23,333 = **FMP ₹1,00,000**!",
            examTrap:
              "Agar future mein Insurance Premium ya Manager Salary lagni ho toh Average Profit se ek baar minus karo; par agar koi kharcha pehle se har saal chal raha ho aur band hone wala ho toh ADD back karo!",
            workingNotesGuide: {
              title: "W.N. 1 — Show Every Adjustment Clearly Year-Wise Before Averaging",
              steps: [
                "Agar profits lagatar **increasing ya decreasing trend** mein hon (e.g., ₹80k → ₹1,00k → ₹1,30k), toh Simple Average ki jagah **Weighted Average (Weights 1, 2, 3)** use karo!",
                "Closing stock adjustment ka effect `Year N` aur `Year N+1` dono par clearly show karo.",
              ],
              icaiTip:
                "Remuneration agar past years mein har saal ke liye alag di ho toh saal-wise minus karo; agar future estimate ho toh Average Profit nikaalne ke baad ek baar minus karo!",
            },
            chartId: "ch10u2-goodwill-chart",
          },
          {
            id: "ch10u2-f2-goodwill-methods-matrix",
            topic: "All 5 Methods of Goodwill Valuation Matrix",
            name: "5 ICAI Goodwill Valuation Methods Comparison & Formula Matrix",
            formatSpec: {
              kind: "matrix",
              entityHeader: "Goodwill Formula Bank · CA Foundation Ch 10 Unit 2",
              title:
                "Complete Goodwill Valuation Methods Matrix (FMP ₹1,00,000 | Cap Emp ₹6,00,000 | NRR 10%)",
              periodHeader:
                "Example Base: Normal Profit = ₹60,000 | Super Profit = ₹40,000 | Years Purchase = 3",
              subtitle:
                "Simple Avg, Weighted Avg, Super Profit, Capitalisation (Avg & Super), Annuity & Hidden Goodwill ek table mein!",
              headers: [
                "Method Name",
                "Exact Formula",
                "Step-by-Step Worked Output",
                "When to Use / Watch-Out",
              ],
              rows: [
                [
                  "1. Average Profit Method (Simple / Weighted)",
                  "`GW = FMP × No. of Years' Purchase`",
                  "`₹1,00,000 × 3 yrs = ₹3,00,000`",
                  "Use **Weighted Avg** (`Sum(P×W) ÷ Sum(W)`) when profits show clear rising/falling trend!",
                ],
                [
                  "2. Super Profit Method",
                  "`SP = FMP − Normal Profit` (where `NP = Avg Cap Emp × NRR%`); `GW = SP × Yrs`",
                  "`SP = 1,00,000 − 60,000 = ₹40,000` → `GW = 40,000 × 3 = ₹1,20,000`",
                  "Sabse zyada aata hai! Use **Average Capital Employed** if current yr profit is known!",
                ],
                [
                  "3. Capitalisation of Average Profit",
                  "`Total Cap Value = FMP × (100 ÷ NRR)` → `GW = Total Value − Net Assets (Cl. Cap Emp)`",
                  "`Total Value = 1,00,000 × 100/10 = ₹10,00,000` → `GW = 10,00,000 − 6,00,000 = ₹4,00,000`",
                  "Subtracts **Closing Capital Employed / Net Tangible Assets** (NOT Average Cap Emp)!",
                ],
                [
                  "4. Capitalisation of Super Profit",
                  "`GW = Super Profit × (100 ÷ NRR)`",
                  "`GW = 40,000 × (100 ÷ 10) = ₹4,00,000`",
                  "Notice: No. of Years Purchase use NAHIN hota! Answer matches Method 3 if same Cap Emp!",
                ],
                [
                  "5. Annuity Method (Time Value of Money)",
                  "`GW = Super Profit × PVAF(NRR%, n yrs)`",
                  "`If PVAF(10%, 3 yrs) = 2.4868 → GW = 40,000 × 2.4868 = ₹99,472`",
                  "Watch trap: If question gives PV of ₹1 at **less than 1** (`0.402`), divide (`SP ÷ 0.402`); if `> 1` (`2.487`), multiply!",
                ],
              ],
            },
            decoders: [
              {
                symbolOrLine: "Annuity Table Trap: Annuity Factor > 1 vs < 1",
                fullTitle: "Multiply vs Divide Check (Saves 4 Marks!)",
                side: "Both",
                meaning:
                  "Agar question mein Present Value of ₹1 annuity diya ho (`> 1`, e.g. `2.4868` for 3 yrs @ 10%), toh `SP × 2.4868` karo. Par agar Sinking Fund / Re. 1 annuity table diya ho (`< 1`, e.g. `0.4021` to recover Re 1), toh `SP ÷ 0.4021` karo!",
                whyDrOrCr:
                  "Goodwill future super profits ka Present Value hota hai — value hamesha `SP × 1 yr` se zyada aur `SP × n yrs` se kam honi chahiye!",
                howDerived: "Discounted Cash Flow Annuity Present Value logic.",
              },
            ],
            hinglishOrigin:
              "Saare 5 methods ke formulas ek saath yaad rakhne mein students aksar Method 3 aur Method 4 mix kar dete hain ya Annuity factor `< 1` hone par multiply karke absurdly kam answer nikaal dete hain! Yeh matrix har formula lock kar deta hai.",
            whenToUse: "Har Goodwill computation aur MCQs/Short practicals mein.",
            workedExample:
              "Super Profit = ₹40,000, NRR = 10% ⇒ Capitalisation of Super Profit = `40,000 × 100 / 10 = ₹4,00,000`!",
            examTrap:
              "**AS 26 Rule**: Books mein sirf **Purchased Goodwill** (jiske liye money/worth pay kiya ho) hi Balance Sheet mein dikhaya ja sakta hai! Reconstitution par **Self-Generated Goodwill** Balance Sheet mein open karke chhoda NAHIN jaata — turant Capital Accounts ke through write-off (`Gaining Dr. To Sacrificing`) hota hai!",
            workingNotesGuide: {
              title: "W.N. 2 — State Method Chosen, NRR & Exact Capital Employed Base",
              steps: [
                "Normal Profit nikaalte waqt `Capital Employed × NRR%` dikhao.",
                "Agar current year ka profit Capital balance mein shamil ho aur Average Capital Employed poocha ho toh `Closing Cap Emp − (1/2 × Current Year Normal Profit)` use karo!",
              ],
              icaiTip:
                "Check karo question 'Super Profit' ke baad 'Capitalisation' bol raha hai ya 'Years Purchase' — dono mein bilkul alag formula lagta hai!",
            },
            chartId: "ch10u2-goodwill-chart",
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules & Shortcuts",
        items: [
          {
            id: "ch10u2-r1-capital-employed",
            title: "True Capital Employed Formula (Assets Approach vs Liabilities Approach)",
            mode: "golden-rule",
            timeSaved: "Zero Calculation Error",
            problemType: "Balance Sheet di ho aur Goodwill ke liye Capital Employed nikaalna ho",
            ruleChain: [
              "Assets Approach: Revalued Operating Assets − Outsider Liabilities",
              "Liabilities Approach: Partners' Cap + Free Reserves + Rev Profit − GW − Non-Trade Inv − Fictitious",
              "Avg Cap Emp = Closing Cap Emp − (1/2 × Current Yr Normal Profit)",
            ],
            stepByStep: [
              "Step 1 (Assets Side): Sabhi Tangible Operating Assets ko **Revalued Value** par jodo (Existing **Goodwill**, **Non-Trade Investments**, aur **P&L Dr./Advt Suspense** ko EXCLUDE karo!).",
              "Step 2: Isme se sabhi **Outsider Liabilities** (Creditors, Bills Payable, Bank Loan, EPF, Outstanding Exp) minus karo = **Closing Capital Employed**.",
              "Step 3: Agar Opening Capital Employed bhi given ho toh `(Op + Cl) ÷ 2` lo; warna `Closing Cap Emp − 1/2 Current Year Operating Profit` = **Average Capital Employed**!",
            ],
            workedExample:
              "Total Assets ₹10,00,000 (incl. Goodwill ₹80k & Non-Trade Inv ₹1,20k), Creditors ₹2,00,000. Current yr profit ₹1,00,000 (incl. ₹10k Non-Trade income). Cl Cap Emp = (10,00k − 80k − 1,20k) − 2,00k = ₹6,00,000; Avg Cap Emp = 6,00k − 1/2(90k) = **₹5,55,000**!",
            pitfallWarning:
              "Closing Capital Employed se `1/2 Current Year Profit` ghatate waqt bhi **Non-Trade Income minus karne ke baad wala** Normal Business Profit hi half karna!",
            chartId: "ch10u2-goodwill-chart",
          },
          {
            id: "ch10u2-r2-goodwill-reconstitution",
            title: "Journal Entry for Goodwill on Admission, Retirement & Change in PSR (AS 26)",
            mode: "working-shortcut",
            timeSaved: "Saves 3 Mins",
            problemType: "Existing Goodwill write-off vs New Goodwill adjustment entry",
            ruleChain: [
              "1. Existing B/S Goodwill → ALWAYS Write Off: Old Partners Dr. (Old Ratio) To Goodwill Cr.",
              "2. Self-Generated GW: Gaining Partners Dr. (Gaining) To Sacrificing/Retiring Cr.",
              "3. Raised & Written Off Method: Raise in Old Ratio → Write off in New Ratio (Net Effect = Same!)",
            ],
            stepByStep: [
              "Step 1: Balance Sheet Assets mein agar pehle se Goodwill dikhe, toh sabse pehle use **Old Ratio** mein right off karo (`Old Partners Dr. To Goodwill Cr.`).",
              "Step 2: Nayi valued Goodwill ke liye `Gaining Partners Capital/Current Dr. To Sacrificing Partners Capital/Current Cr.` pass karo.",
              "Step 3: Admission mein agar naya partner Cash laaye: `Bank Dr. To Premium for GW` → `Premium for GW Dr. To Sacrificing Partners`; Cash NA laaye toh `New Partner's Current A/c Dr. To Sacrificing Partners`!",
            ],
            workedExample:
              "Valued GW ₹1,20,000; Old PSR 3:2, New PSR 1:1. A's change = 3/5 − 1/2 = +1/10 (Sacrifice); B's = 2/5 − 1/2 = −1/10 (Gain) ⇒ Entry: `B's Capital Dr. ₹12,000 To A's Capital ₹12,000`!",
            pitfallWarning:
              "Admission mein agar naya partner Goodwill Cash mein na laaye toh `Current A/c Dr.` karna behtar hai taaki uska original Capital intact rahe (unless question Current A/c na rakhe).",
          },
          {
            id: "ch10u2-r3-confuse-mat-hona",
            title:
              "Confuse Mat Hona (Unit 10.2 Goodwill Traps): Closing Stock 2-Yr Flip, Non-Trade Inv, AS 26 & Annuity Check",
            mode: "golden-rule",
            timeSaved: "Saves 5–6 Marks",
            problemType:
              "FMP Stock error, Non-Trade Inv exclusion, Capitalisation base & Annuity factor < 1 trap",
            ruleChain: [
              "Closing Stock Overvalued in Year N → Minus in Year N AND Plus in Year N+1!",
              "Non-Trade Investments: Remove Value from Cap Emp + Remove Income from Profit!",
              "AS 26: Self-Generated Goodwill CANNOT stay in Balance Sheet!",
              "Capitalisation of Avg Profit subtracts CLOSING Cap Emp (NOT Avg Cap Emp)!",
            ],
            stepByStep: [
              "Trap 1 (2-Year Stock Domino Effect): Year 2 Closing Stock **Undervalued** ₹10,000 tha → Year 2 profit kam raha so **ADD +10,000** in Year 2, AND Year 3 Opening Stock undervalued hone se Year 3 profit badha so **LESS −10,000** in Year 3!",
              "Trap 2 (Non-Trade Investments): Balance Sheet mein `'Investments (outside business)'` ya `'Govt Bonds'` hon → Capital Employed se value minus karo AND Profit se interest/dividend minus karo!",
              "Trap 3 (Weights When Clear Trend Exists): Agar profits steadily `40k, 50k, 65k, 85k` badh rahe hon toh **Weighted Average (1, 2, 3, 4)** use karna — Simple Average nahin!",
              "Trap 4 (AS 26 Violation): Question poochhe 'Goodwill raised in books without paying cash and shown as Asset' → **FALSE / Violates AS 26!** Only Purchased Goodwill is recognised as an intangible asset.",
            ],
            workedExample:
              "2026 Cl Stock undervalued by ₹15,000: 2026 Profit `+15,000`, 2027 Profit `−15,000`! (Net 2-year sum unchanged, par Weighted Avg mein heavy impact padta hai!).",
            pitfallWarning:
              "Partner ki Fair Remuneration agar past mein nahin di gayi thi, toh average profit se minus karna zaroori hai — par agar pehle se P&L mein minus ho chuki ho toh dubara minus MAT karna!",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory & True/False",
        items: [
          {
            id: "ch10u2-t1-as26-goodwill",
            topic: "Nature of Goodwill, Factors & AS 26 Treatment (Purchased vs Self-Generated)",
            hinglishExplanation:
              "Goodwill ek Intangible Fixed Asset hai jo business ki acchi reputation, location aur loyal customers se normal se zyada profit (Super Profit) kamane ki power dikhata hai. AS 26 kehta hai ki sirf **Purchased Goodwill** (business kharidte waqt extra paisa dekar kharida hua) Balance Sheet mein dikhaya ja sakta hai!",
            englishDefinition:
              "Goodwill is the present value of a firm's anticipated excess earnings. As per Accounting Standard (AS) 26 'Intangible Assets', internally generated (self-generated) goodwill shall NOT be recognised as an asset; only Purchased Goodwill is recorded in the Balance Sheet.",
            keywords: [
              "AS 26",
              "Intangible Assets",
              "internally generated",
              "NOT be recognised",
              "Purchased Goodwill",
            ],
            propertiesOrRules: [
              {
                label: "Purchased Goodwill",
                text: "Purchase Consideration − Net Assets Acquired (Recorded in books & tested/amortised as per AS 26).",
              },
              {
                label: "Inherent / Self-Generated",
                text: "Adjusted directly through Partners' Capital Accounts (`Gaining Dr. To Sacrificing Cr.`) — NEVER carried in Balance Sheet!",
              },
              {
                label: "Types of Goodwill",
                text: "Cat (High value — loyal to place), Dog (Loyal to person), Rat (Fickle), Rabbit (Local habit).",
              },
            ],
            exceptionsOrTraps: [
              "True/False Trap: 'When a firm raises Goodwill Account on admission of a partner, it is permanently shown in the new Balance Sheet' → FALSE! Under AS 26, self-generated goodwill cannot remain in books and must be immediately written off in New Ratio!",
              "True/False Trap: 'Super Profit = Normal Profit − Average Profit' → FALSE! Super Profit = Actual/Average Maintainable Profit − Normal Profit.",
            ],
            exceptionKeywords: ["AS 26", "Average Maintainable Profit − Normal Profit"],
            example:
              "Business Net Assets = ₹10,00,000 acquired for ₹12,50,000 → Purchased Goodwill = **₹2,50,000** (Valid Asset u/s AS 26!).",
            chartId: "ch10u2-goodwill-chart",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "Purchased Goodwill",
            aMeans:
              "Kisi running business ko Net Assets se zyada price par kharidne par diya gaya extra consideration (`PC − Net Assets`).",
            b: "Self-Generated (Inherent) Goodwill",
            bMeans:
              "Apne hi business ki mehnat se bani reputation jiske liye koi cash price pay nahin hui.",
            whyDifferent:
              "AS 26 sirf Purchased Goodwill ko Balance Sheet mein Asset dikhane deta hai; Self-Generated Goodwill Balance Sheet mein **prohibited** hai!",
            examTip:
              "Reconstitution par agar Goodwill raise karein toh turant New Ratio mein write-off karo!",
          },
          {
            a: "Trade Investments",
            aMeans:
              "Business operations se jude investments (jaise subsidiary/supplier shares) — Capital Employed ka part rehte hain!",
            b: "Non-Trade Investments",
            bMeans:
              "Surplus cash se bahar ki FD/Shares kharidna — Core business ke bahar ki asset!",
            whyDifferent:
              "Non-Trade Investments ko Capital Employed se **exclude** karte hain aur unki interest/dividend income ko FMP se **minus** karte hain!",
            examTip:
              "Question mein sirf `'Investments'` likha ho toh ICAI convention mein **Non-Trade** maana jaata hai (unless Trade specified)!",
          },
          {
            a: "Simple Average vs Weighted Average Profit",
            aMeans:
              "Simple Avg: Har saal ko equal weight (`Sum ÷ n`). Weighted Avg: Latest years ko zyada weight (`1, 2, 3...`).",
            b: "When Weighted Average is Compulsory",
            bMeans:
              "Jab profits mein lagatar rising ya falling trend ho (e.g. ₹50k → ₹70k → ₹95k), toh latest profit zyada realistic hota hai!",
            whyDifferent:
              "Increasing trend mein Simple Avg profit kam dikhata hai aur Weighted Avg current earning power sahi capture karta hai!",
            examTip:
              "Adjusted profits nikaalne ke baad hi check karo ki trend hai ya nahin — pehle nahin!",
          },
          {
            a: "Capitalisation of Average Profit vs Capitalisation of Super Profit",
            aMeans:
              "Avg Profit Cap: `(FMP × 100/NRR) − Closing Capital Employed`. Super Profit Cap: `SP × 100/NRR`.",
            b: "Why Closing vs Average Capital Employed Matters",
            bMeans:
              "Super Profit nikaalne ke liye agar Average Cap Emp use ho aur Capitalisation of Avg mein Closing Cap Emp, toh dono values thodi alag aayengi!",
            whyDifferent:
              "Jab dono same Cap Emp par compute hon toh Goodwill bilkul identical aati hai (`SP × 100/NRR = (FMP − Cap×NRR%) × 100/NRR`).",
            examTip:
              "Super Profit Method mein Average Capital Employed prefer hota hai jab Current Year profit include ho!",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Examples & Practice",
        items: [
          {
            id: "ch10u2-ex1-fmp-stock-flip",
            topic: "FMP Normalization (Abnormal Item + Closing Stock 2-Year Flip)",
            difficulty: "Tricky",
            questionType: "Practical Problem",
            question:
              "Reported profits: 2025 = ₹90,000 (after ₹10,000 loss by theft); 2026 = ₹1,25,000 (Closing stock on 31.03.2026 was OVERVALUED by ₹15,000); 2027 = ₹1,05,000. Partner remuneration is ₹15,000 p.a. (not yet charged). Find Goodwill at 2 years' purchase of Simple Average FMP.",
            options: ["₹1,90,000", "₹2,20,000", "₹2,00,000", "₹1,80,000"],
            correctIndex: 0,
            workingSteps: [
              "2025 Normal Profit = 90,000 + 10,000 (Abnormal theft loss added back) = **₹1,00,000**.",
              "2026 Normal Profit = 1,25,000 − 15,000 (31.03.2026 Closing Stock overvaluation minus!) = **₹1,10,000**.",
              "2027 Normal Profit = 1,05,000 (reported) + 15,000 (2026 Cl. Stock became 2027 Op. Stock → profit dabaya tha!) = **₹1,20,000**!",
              "Average Profit = (1,00k + 1,10k + 1,20k) ÷ 3 = ₹1,10,000 → Less Remuneration ₹15,000 = **FMP ₹95,000** ⇒ Goodwill (× 2) = **₹1,90,000**!",
            ],
            hinglishExplanation:
              "Option (A) **₹1,90,000** bilkul sahi hai! Super point: 2026 ka Closing Stock error automatic 2027 ka Opening Stock ban kar opposite effect deta hai (`−15k` in 2026, `+15k` in 2027)!",
            calcHint: "( 100000 + 110000 + 120000 ) ÷ 3 − 15000 × 2 =",
          },
          {
            id: "ch10u2-ex2-super-profit",
            topic: "Super Profit & Average Capital Employed",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "A firm has Total Assets ₹8,50,000 (including Non-Trade Investments ₹50,000) and Outsider Liabilities ₹2,00,000. Normal Rate of Return is 12%. Average Net Profit is ₹1,14,000 (including ₹6,000 interest on Non-Trade Investments). Calculate Goodwill at 3 years' purchase of Super Profit.",
            options: ["₹90,000", "₹1,08,000", "₹72,000", "₹1,26,000"],
            correctIndex: 1,
            workingSteps: [
              "Operating Capital Employed = (₹8,50,000 − ₹50,000 Non-Trade Inv) − ₹2,00,000 = **₹6,00,000**.",
              "Normal Profit = 12% of ₹6,00,000 = **₹72,000**.",
              "Operating FMP = ₹1,14,000 − ₹6,000 (Non-Trade investment income excluded!) = **₹1,08,000**.",
              "Super Profit = ₹1,08,000 − ₹72,000 = **₹36,000** ⇒ Goodwill (× 3 years) = 36,000 × 3 = **₹1,08,000**!",
            ],
            hinglishExplanation:
              "Option (B) **₹1,08,000** sahi hai! Non-Trade Investment (`₹50,000`) Capital Employed se hataya aur uski income (`₹6,000`) FMP se hatayi — tab exact Super Profit ₹36,000 aaya!",
            calcHint: "( ( 114000 - 6000 ) - ( 600000 × 12 % ) ) × 3 =",
          },
          {
            id: "ch10u2-ex3-capitalisation",
            topic: "Capitalisation of Average Profit vs Super Profit",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "Average Maintainable Profit = ₹1,50,000, Normal Rate of Return = 10%, Total Tangible Operating Assets = ₹16,00,000, Outsider Liabilities = ₹4,00,000. Find Goodwill by Capitalisation Method.",
            options: ["₹3,00,000", "₹15,00,000", "₹12,00,000", "₹2,00,000"],
            correctIndex: 0,
            workingSteps: [
              "Capitalised Value of Firm = ₹1,50,000 × (100 / 10) = **₹15,00,000**.",
              "Net Operating Capital Employed = ₹16,00,000 − ₹4,00,000 = **₹12,00,000**.",
              "Goodwill = Capitalised Value − Net Assets = 15,00,000 − 12,00,000 = **₹3,00,000**!",
              "Cross-check via Capitalisation of Super Profit: Normal Profit = 10% of 12L = ₹1,20k → SP = ₹30k → `30,000 × 100/10 = ₹3,00,000` ✓!",
            ],
            hinglishExplanation:
              "Option (A) **₹3,00,000** dono methods (Capitalisation of Avg Profit & Capitalisation of Super Profit) se identical aaya!",
            calcHint: "150000 × 100 ÷ 10 − ( 1600000 − 400000 ) =",
          },
          {
            id: "ch10u2-ex4-tf-as26",
            topic: "AS 26 Goodwill Rule (ICAI Q1 True/False)",
            difficulty: "Basic",
            questionType: "True / False (ICAI Q1)",
            question:
              "State True or False: 'Under AS 26, a partnership firm can permanently show self-generated Goodwill in its Balance Sheet on admission of a new partner.'",
            options: [
              "FALSE — AS 26 strictly prohibits recognising internally/self-generated Goodwill in books; only Purchased Goodwill is recognised as an asset.",
              "TRUE — Valued Goodwill can always stay in the Balance Sheet as an Intangible Asset.",
            ],
            correctIndex: 0,
            workingSteps: [
              "Accounting Standard (AS) 26 'Intangible Assets': Self-generated goodwill cannot be carried in the Balance Sheet; any goodwill raised on reconstitution must be immediately written off in New Ratio.",
            ],
            hinglishExplanation:
              "Statement **FALSE** hai! AS 26 ke tahat sirf Purchased Goodwill hi Balance Sheet mein dikh sakti hai.",
          },
        ],
      },
    ],
  },

  {
    id: "ch10u3-admission-partner",
    badge: "10.3",
    group: "partnership",
    moduleLabel: "Module 3 · Ch 10 Unit 3: Admission of a Partner",
    title: "Admission of a Partner (Revaluation, Hidden GW & Cap Adjustment)",
    marksWeightage: "8–12 Marks (High Frequency)",
    updateNote:
      "Jan / May / Sept 2027 ICAI Pattern: Sacrificing Ratio ('of' vs 'from'), Revaluation vs Memorandum Revaluation, EPF vs WCR/IFF Rules, Over/Undervaluation % Trick (×100/120 vs ×100/80), Hidden Goodwill & Proportionate Capital Adjustment (Type 1 & Type 2)!",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "ch11-partnership-reconst",
    diagramIds: ["ch11-partnership-reconst"],
    workingNotesBlueprint: {
      title: "ICAI Working Notes Blueprint (Unit 10.3 · Admission of a Partner)",
      subtitle:
        "Admission ke 10–12 mark question mein Sacrificing Ratio, Hidden Goodwill, Revaluation Over/Undervaluation adjustment, aur Proportionate Capital Adjustment ke liye alag clean Working Notes par 4–5 step marks milte hain!",
      items: [
        {
          wnLabel: "W.N. 1 · New Ratio & Sacrificing Ratio",
          topic: "'Of' vs 'From' Share Language + Goodwill Split",
          howToMake:
            "`'1/4th FROM A'` = seedhe minus karo; `'1/4th OF A's share'` = pehle multiply (`A's Old × 1/4`) karke minus karo! Phir `Sacrifice = Old − New` prove karke Goodwill usi mein baanto.",
          icaiPreference:
            "Goodwill entry mein New Partner cash na laaye toh `New Partner's Current A/c Dr.` likhna.",
        },
        {
          wnLabel: "W.N. 2 · Hidden Goodwill & Reserves",
          topic: "Implied Total Capital − Actual Adjusted Capitals (After Reserves & Losses)",
          howToMake:
            "`Implied Cap = New Cap × Reciprocal Share`. Actual Cap = `Old Adjusted Cap (incl. Reserve + Rev Profit − Advt Susp) + New Cap`. Difference = Hidden Goodwill!",
          icaiPreference:
            "EPF aur Employee Savings Fund ko reserves samajhkar distribute mat karna — wo Outsider Liability hain.",
        },
        {
          wnLabel: "W.N. 3 · Proportionate Capital Adj.",
          topic: "Type 1 (New Cap from Old) vs Type 2 (Old Adjusted to New)",
          howToMake:
            "Type 1: `Combined Adj Old Cap × Reciprocal of Old Combined Share × New Share`. Type 2: `Total Firm Cap = New Cap × Reciprocal` → Split in New Ratio → Surplus/Deficit Cash OR Current A/c!",
          icaiPreference:
            "Columnar Capital Account ke andar hi Capital Adjustment ka Cash/Current row highlight karo.",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Formats & Dr/Cr Logic",
        items: [
          {
            id: "ch11-f2-revaluation-realisation",
            topic: "Revaluation Account (Normal vs Memorandum)",
            name: "Revaluation Account Format (Reconstitution — Only Change Recorded)",
            formatSpec: {
              kind: "t-statement",
              entityHeader: "In the Books of M/s A & B (Admission of C)",
              title: "Revaluation Account",
              periodHeader: "On Date of Admission (31st March, 2027)",
              subtitle:
                "Admission par Assets/Liabilities ko aaj ki market value par laane ke liye (Nominal A/c: Gain Cr., Loss Dr.)!",
              leftHeading: "Losses on Revaluation (Dr.)",
              rightHeading: "Gains on Revaluation (Cr.)",
              leftRows: [
                { particulars: "To Stock / Machinery (Decrease in Asset)", outer: "12,000" },
                {
                  particulars: "To Provision for Bad Debts (Increase in Liab/Prov)",
                  outer: "5,000",
                },
                { particulars: "To Unrecorded Liability (Creditor found)", outer: "8,000" },
                {
                  particulars: "To Old Partners' Capital A/c (Profit in OLD Ratio)",
                  outer: "35,000",
                  isBold: true,
                },
                { particulars: "Total (Dr.)", outer: "60,000", isTotal: true },
              ],
              rightRows: [
                { particulars: "By Land & Building (Increase in Asset)", outer: "50,000" },
                {
                  particulars: "By Sundry Creditors (Liability decreased/written back)",
                  outer: "6,000",
                },
                {
                  particulars: "By Unrecorded Asset (Typewriter/Investment found)",
                  outer: "4,000",
                },
                { particulars: "—", outer: "—" },
                { particulars: "Total (Cr.)", outer: "60,000", isTotal: true },
              ],
            },
            decoders: [
              {
                symbolOrLine: "Revaluation Profit → OLD Partners, OLD Ratio",
                fullTitle: "Naye Partner ka Koi Haq Nahin!",
                side: "Dr",
                meaning:
                  "Land pehle se thi jab purane partners kaam kar rahe the — isliye Revaluation ka profit/loss HAMESHA Old Partners ko Old Ratio mein milta hai!",
                whyDrOrCr:
                  "Gain = Revaluation Cr. → Balance left on Dr. side transfers to Old Partners' Capital Cr. (`Revaluation Dr. To Old Partners`).",
                howDerived: "Nominal A/c principle: Gain Cr., Loss Dr.",
              },
              {
                symbolOrLine: "Memorandum Revaluation A/c (When Books Values Unchanged!)",
                fullTitle: "Two-Part Revaluation (Old Ratio Profit → New Ratio Reverse)",
                side: "Both",
                meaning:
                  "Jab partners chahein ki Assets/Liabilities Nayi Balance Sheet mein bhi PURANI Book Value par hi rahein: Part 1 mein normal Revaluation Profit Old Ratio mein Cr. karo, aur Part 2 mein usi entries ko ulat (reverse) karke New Ratio mein ALL Partners (incl. C!) se Dr. karo!",
                whyDrOrCr:
                  "Part 1 + Part 2 ka net effect sirf Gaining vs Sacrificing capital adjustment ban jaata hai, aur Balance Sheet figures same rehte hain!",
                howDerived: "Partnership Reconstitution Non-Alteration Agreement.",
              },
            ],
            hinglishOrigin:
              "Jab naya partner aata hai, purani Assets ki book value aur market value mein farak hota hai. Revaluation A/c sirf CHANGE (Difference) record karta hai taaki kisi ka haq na maara jaaye.",
            whenToUse:
              "Har Admission (aur Retirement/Death) question mein jahan assets/liabilities revalue hon.",
            workedExample:
              "Building ₹2,00,000 revalued to ₹2,50,000 → Revaluation Cr. ₹50,000 (only increase!).",
            examTrap:
              "Wording Trap: `'Furniture is overvalued by 20%'` (Book Value ₹1,20,000) means True Value = `1,20,000 × 100/120 = ₹1,00,000` (Loss = ₹20,000 — NOT 20% of 1,20,000 = ₹24,000!).",
            workingNotesGuide: {
              title: "Profit/Loss Transferred to OLD Partners in OLD Ratio ONLY",
              steps: [
                "Revaluation ke Dr./Cr. par har old partner ka exact share `(3/5, 2/5)` inner column mein dikhao.",
                "Overvaluation (`× 100/120`) ya Undervaluation (`× 100/80`) ka working formula side note mein zaroor likho.",
              ],
              icaiTip:
                "Agar `'Bad Debts Recovered'` ya `'Provision reduced'` ho toh Cr. side aayega — `'Provision created on Debtors'` Dr. side!",
            },
            chartId: "ch11-partnership-chart",
          },
          {
            id: "ch10u3-f2-admission-capital-adj",
            topic: "Columnar Capital A/c with Proportionate Capital Adjustment",
            name: "Partners' Capital Accounts (Admission + Proportionate Capital Adjustment Format)",
            formatSpec: {
              kind: "columnar-ledger",
              entityHeader: "In the Books of M/s A, B & New Partner C (New PSR 3:3:2)",
              title: "Partners' Capital Accounts (With Type 2 Capital Adjustment via Bank)",
              periodHeader: "As on Date of Admission (31st March, 2027)",
              subtitle:
                "C brings ₹1,00,000 for 1/4th share ⇒ Total Firm Capital = ₹4,00,000 → A (₹1,50k) & B (₹1,50k) adjust surplus/deficit via Bank!",
              partnerCols: ["A (3/8)", "B (3/8)", "C (2/8 = 1/4)"],
              drRows: [
                {
                  date: "Adj",
                  particulars: "To Bank A/c (A's Excess Cap Withdrawn)",
                  amounts: ["25,000", "—", "—"],
                },
                {
                  date: "Mar 31",
                  particulars: "To Balance c/d (Reqd in New Ratio ✓)",
                  amounts: ["1,50,000", "1,50,000", "1,00,000"],
                  isBalance: true,
                },
              ],
              crRows: [
                {
                  date: "Apr 01",
                  particulars: "By Balance b/d (Before Adj.)",
                  amounts: ["1,40,000", "90,000", "—"],
                },
                {
                  date: "Admit",
                  particulars: "By Bank A/c (C's Capital)",
                  amounts: ["—", "—", "1,00,000"],
                },
                {
                  date: "Res/Rev",
                  particulars: "By General Reserve + Revaluation Profit",
                  amounts: ["25,000", "25,000", "—"],
                },
                {
                  date: "GW",
                  particulars: "By Premium for Goodwill (Sacrificing Ratio)",
                  amounts: ["10,000", "10,000", "—"],
                },
                {
                  date: "Adj",
                  particulars: "By Bank A/c (B Brings Shortage Cash!)",
                  amounts: ["—", "25,000", "—"],
                },
              ],
              drTotals: ["1,75,000", "1,50,000", "1,00,000"],
              crTotals: ["1,75,000", "1,50,000", "1,00,000"],
              postTotalCrRows: [
                {
                  date: "Apr 01",
                  particulars: "By Balance b/d (New B/S Capitals)",
                  amounts: ["1,50,000", "1,50,000", "1,00,000"],
                  isBalance: true,
                },
              ],
              footnote:
                "W.N. 3 Check: A's Adjusted Cap = 1,75k vs Required 1,50k → Withdraws ₹25k; B's Adjusted Cap = 1,25k vs Required 1,50k → Brings ₹25k! (If question says 'Adjust via Current A/c', write `To/By Current A/c` instead of `Bank A/c`!).",
            },
            decoders: [
              {
                symbolOrLine: "Two-Step Capital Adjustment Balance Check",
                fullTitle: "Calculate Adjusted Capital BEFORE Final c/d",
                side: "Both",
                meaning:
                  "Pehle rough mein (ya pencil total se) A aur B ka Adjusted Capital nikaalo (Opening + Reserves + Rev + GW − Drawings/Losses), phir usse Required New Ratio Capital (`₹1,50,000`) se compare karke Surplus (`To Bank/Current`) ya Deficit (`By Bank/Current`) nikalo!",
                whyDrOrCr:
                  "Surplus withdraw karna → Capital ghat-ti hai (`Partner Cap Dr. To Bank`); Shortage laana → Capital badhti hai (`Bank Dr. To Partner Cap`).",
                howDerived: "Proportionate Capital Realignment at Admission.",
              },
            ],
            hinglishOrigin:
              "12-mark Admission ke aakhri 2 lines mein likha hota hai: 'Capitals of A and B shall be adjusted on the basis of C's capital by bringing in or withdrawing cash (or opening Current Accounts)'. Yeh columnar layout exact balancing aur `postTotalCrRows` dikhata hai!",
            whenToUse: "Har Type 1 & Type 2 Admission Capital Adjustment problem mein.",
            workedExample:
              "C's Capital = ₹1,00,000 for 1/4 share ⇒ Total Firm Cap = ₹4,00,000. Remaining 3/4 = ₹3,00,000 split equally between A (₹1,50k) & B (₹1,50k)!",
            examTrap:
              "Agar question mein likha ho `'adjust through Current Accounts'` toh `To/By Bank` ki jagah **`To/By Partner's Current A/c`** likhna (Credit Current → B/S Liabilities; Debit Current → B/S Assets)!",
            workingNotesGuide: {
              title: "W.N. 3 — Adjusted Old Capitals vs Required New Ratio Capitals",
              steps: [
                "Mini-table mein dikhao: `A Adjusted ₹1,75,000 − Req ₹1,50,000 = ₹25,000 Withdraw`; `B Adjusted ₹1,25,000 − Req ₹1,50,000 = ₹25,000 Bring`.",
                "Agar Cash/Bank adjustment ho toh Nayi Balance Sheet ke Cash/Bank balance mein +25k −25k + C's 1L update karna mat bhoolna!",
              ],
              icaiTip:
                "Columnar Ledger mein `To Balance c/d` totals ke upar aata hai aur next period `By Balance b/d` totals ke NEECHE likha jaata hai!",
            },
            chartId: "ch11-partnership-chart",
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules & Shortcuts",
        items: [
          {
            id: "ch10u3-r1-hidden-goodwill",
            title: "Hidden Goodwill at Admission Zero-Fail Formula + Existing Goodwill Write-Off",
            mode: "golden-rule",
            timeSaved: "Saves 4–6 Marks",
            problemType:
              "Goodwill value na di ho par Naya Partner bada capital laaye (Hidden Goodwill)",
            ruleChain: [
              "Total Implied Firm Cap = New Partner Cap × Reciprocal Share",
              "− Actual Combined Adjusted Cap (Old + Reserves + Rev − Losses + New Cap)",
              "= Hidden Goodwill!",
              "Entry: New Cap/Curr Dr. To Old in Sacrificing Ratio",
            ],
            stepByStep: [
              "Step 1: Maan lo C aaya 1/4 share ke liye aur ₹2,00,000 Capital laaya ⇒ Firm ki Implied Total Capital = `2,00,000 × 4/1 = ₹8,00,000`.",
              "Step 2: Sabhi partners ki actual adjusted capital (A + B + C's ₹2L + Reserves + Revaluation Profit − Existing GW/Advt Suspense) jodo (maan lo `₹6,80,000`).",
              "Step 3: `Hidden Goodwill = 8,00,000 − 6,80,000 = ₹1,20,000`! C's share = `1/4 of 1,20,000 = ₹30,000` → `C's Current/Cap Dr. 30,000 To A & B (Sacrificing Ratio)`!",
            ],
            workedExample:
              "A (₹2,50k) & B (₹2,30k) admit C (1/4) with ₹2,00k → Actual = ₹6,80k; Implied = ₹8,00k ⇒ Hidden GW = ₹1,20,000!",
            pitfallWarning:
              "Actual capital calculate karte waqt General Reserve & Revaluation Profit add karna aur **Existing Goodwill / Advertisement Suspense / P&L Dr.** minus karna mat bhoolna!",
            chartId: "ch11-partnership-chart",
          },
          {
            id: "ch10u3-r2-proportionate-cap",
            title: "Admission Proportionate Capital Rules (Type 1 vs Type 2) & Reserves Split",
            mode: "working-shortcut",
            timeSaved: "Saves 5–6 Marks",
            problemType:
              "New partner ko 'Proportionate Capital' laani ho (Type 1) ya Old partners adjust karein (Type 2)",
            ruleChain: [
              "Type 1 (C brings proportionate cap): C Cap = (A_adj + B_adj) × (C_share / Combined Old New Share)",
              "Type 2 (Old adjusted to C): Total Cap = C Cap × Reciprocal → Split in New PSR!",
              "WCR Surplus = (WCR − Claim); IFF Surplus = (IFF − Market Value Drop)!",
            ],
            stepByStep: [
              "Type 1 Example: A_adj = ₹1,80,000, B_adj = ₹1,20,000 (Combined = ₹3,00,000). C comes for 1/4 share (Remaining share of A+B = 3/4). ⇒ Total Cap = `3,00,000 × 4/3 = ₹4,00,000` ⇒ C brings `4,00,000 × 1/4 = ₹1,00,000`!",
              "Type 2 Example: C brings ₹1,00,000 for 1/5 share → Total Firm Cap = ₹5,00,000 → A & B adjust to their exact New Ratio share of ₹5,00,000!",
              "Reserves: WCR ₹20k, Claim ₹8k → ₹12k distributed in Old Ratio (₹8k stays Liability!). Agar Claim ₹25k ho toh ₹5k extra **Revaluation Dr.** se poora karo!",
            ],
            workedExample:
              "IFF = ₹20,000; Investments Book Value ₹1,00,000, Market Value ₹88,000 (Drop ₹12,000) ⇒ IFF se ₹12,000 cover karo, bacha `₹8,000` Old Partners mein Old Ratio mein baanto!",
            pitfallWarning:
              "Type 1 mein A aur B ke **Adjusted** Capitals (after Reserves, Revaluation & Goodwill) jodne hain, Balance Sheet wale purane Opening Capitals nahin!",
          },
          {
            id: "ch10u3-r3-confuse-mat-hona",
            title:
              "Confuse Mat Hona (Unit 10.3 Admission Traps): EPF vs WCR, Over/Undervaluation %, 'Of' vs 'From' Share",
            mode: "golden-rule",
            timeSaved: "Saves 8–10 Marks",
            problemType:
              "EPF liability, Stock Over/Undervaluation %, Sacrificing Ratio phrasing & Unpaid Goodwill Current A/c",
            ruleChain: [
              "EPF = Outsider Liability (NEVER Distribute to Partners!)",
              "Overvalued by r% → True = BV × 100/(100+r) | Undervalued by r% → BV × 100/(100−r)!",
              "'1/4th FROM A' = Direct Subtraction | '1/4th OF A's share' = Multiply First!",
              "Existing B/S Goodwill → Write Off in OLD Ratio FIRST!",
            ],
            stepByStep: [
              "Trap 1 (EPF vs WCR/IFF): `Employees' Provident Fund (EPF)` aur `Taxation Provision` outsider liability hain — kabhi distribute mat karna! Sirf Free Reserves (Gen Res, P&L Cr., Surplus WCR/IFF) Old Ratio mein bante hain!",
              "Trap 2 (Overvalued vs Undervalued %): Stock Book Value = ₹54,000, `'Stock is UNDERVALUED by 10%'`. Student 10% of 54,000 = ₹5,400 badha deta hai — GALAT! True Value = `54,000 × 100 / 90 = ₹60,000` ⇒ Revaluation Cr. **₹6,000** (not ₹5,400!)!",
              "Trap 3 (`'of'` vs `'from'` Share): `'C takes 1/3rd OF A's share'` (A was 3/5) → A sacrifices `3/5 × 1/3 = 1/5`! Par `'C takes 1/3rd FROM A'` → A sacrifices seedhe `1/3`!",
              "Trap 4 (Unrecorded Liability vs Provision): `'Provision for Doubtful Debts to be increased BY ₹2,000'` = Revaluation Dr. ₹2,000; `'Provision to be brought UP TO ₹5,000'` (existing ₹3,000) = Revaluation Dr. only ₹2,000!",
            ],
            workedExample:
              "Building BV ₹2,70,000 undervalued by 10% ⇒ True Value = `2,70,000 × 100/90 = ₹3,00,000` ⇒ Revaluation Cr. **₹30,000**! Machinery BV ₹1,20,000 overvalued by 20% ⇒ True Value = `1,20,000 × 100/120 = ₹1,00,000` ⇒ Revaluation Dr. **₹20,000**!",
            pitfallWarning:
              "Agar question mein `'by'` vs `'to'` likha ho (e.g. `Stock reduced BY ₹5,000` vs `Stock reduced TO ₹45,000`), toh hamesha difference vs direct amount carefully check karo!",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory & True/False",
        items: [
          {
            id: "ch10u3-t1-admission-sec31",
            topic: "Admission of Partner (Sec 31), Sacrificing Ratio & Reserve Accounting",
            hinglishExplanation:
              "Section 31 ke mutabik naya partner tabhi admit ho sakta hai jab **sabhi existing partners** agree karein (unless deed allows). Naya partner do rights kharidta hai: (1) Firm ke future profits mein share (jiske liye wo **Goodwill Premium** laata hai), aur (2) Firm ke net assets mein share (jiske liye wo **Capital** laata hai).",
            englishDefinition:
              "Under Section 31 of the Indian Partnership Act, 1932, a new partner shall not be introduced into a firm without the consent of all existing partners. The incoming partner compensates the old partners in their Sacrificing Ratio (Old Share − New Share) for the share of profit sacrificed in his favour.",
            keywords: [
              "Section 31",
              "consent of all existing partners",
              "Sacrificing Ratio",
              "Old Share − New Share",
            ],
            propertiesOrRules: [
              {
                label: "Two Rights Acquired",
                text: "Right to share Assets (brings Capital) + Right to share Future Profits (brings Goodwill Premium).",
              },
              {
                label: "Liability Before Admission",
                text: "Incoming partner is NOT liable for acts of the firm done BEFORE his admission (Sec 31(2)).",
              },
              {
                label: "Goodwill & Revaluation",
                text: "Revaluation goes in **Old Ratio**; Goodwill Premium goes in **Sacrificing Ratio**!",
              },
            ],
            exceptionsOrTraps: [
              "True/False Trap: 'At the time of admission, General Reserve is distributed among ALL partners including the new partner in New Profit Sharing Ratio' → FALSE! Accumulated past reserves belong solely to Old Partners in OLD Ratio!",
              "True/False Trap: 'An incoming partner becomes personally liable for all past debts incurred by the firm before he joined' → FALSE! Sec 31(2) states he is not liable for pre-admission acts unless he expressly agrees (novation).",
            ],
            exceptionKeywords: ["OLD Ratio", "not liable"],
            example:
              "Old Partners A & B (3:2) admit C (1/5). General Reserve ₹50,000 → A ₹30,000, B ₹20,000, C ₹0!",
            chartId: "ch11-partnership-chart",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "Revaluation Account (Normal)",
            aMeans:
              "Assets & Liabilities ko revised market values par Balance Sheet mein update kiya jaata hai; Sirf gain/loss Old Ratio mein banta hai.",
            b: "Memorandum Revaluation Account",
            bMeans:
              "Partners chahte hain Nayi Balance Sheet mein bhi PURANI Book Values hi rahein — Part 1 Old Ratio mein profit, Part 2 New Ratio mein reverse!",
            whyDifferent:
              "Normal Revaluation New Balance Sheet ki asset values badal deta hai; Memorandum Revaluation unhe unchanged rakhta hai!",
            examTip:
              "Question mein likha ho `'Assets and liabilities are not to be altered in the new Balance Sheet'` → Memorandum Revaluation banao!",
          },
          {
            a: "Employees' Provident Fund (EPF)",
            aMeans:
              "Workers ki salary se kata statutory contribution — Firm par outsider debt hai.",
            b: "Workmen Compensation Reserve (WCR)",
            bMeans:
              "Partners ke past profits se banaya contingency reserve — Claim ghatakar bacha hissa Partners ka hai!",
            whyDifferent:
              "EPF kabhi partners mein distribute nahin hota; WCR ka surplus (`WCR − Claim`) Old Partners mein Old Ratio se distribute hota hai!",
            examTip:
              "Check karo WCR Claim zyada toh nahin — excess claim Revaluation Dr. mein jaata hai!",
          },
          {
            a: "C Acquires 1/4th 'FROM' A & B Equally",
            aMeans:
              "Direct subtraction: A sacrifices 1/8, B sacrifices 1/8 ⇒ Sacrificing Ratio = 1:1.",
            b: "A Surrenders 1/4th 'OF' His Share in Favour of C",
            bMeans: "Multiplication first: A's sacrifice = `A's Old Share × 1/4`!",
            whyDifferent:
              "`FROM` seedhe fraction batata hai; `OF` old share ka percentage batata hai!",
            examTip: "Always compute New Share AND prove `(Old − New) = Sacrifice` in W.N. 1!",
          },
          {
            a: "Overvaluation by 20% (Book Value Given)",
            aMeans: "Book Value = 120% of True Cost ⇒ True Value = `BV × 100 / 120`.",
            b: "Undervaluation by 20% (Book Value Given)",
            bMeans: "Book Value = 80% of True Cost ⇒ True Value = `BV × 100 / 80`.",
            whyDifferent:
              "Over/Undervaluation hamesha **True Value** ke base par hoti hai, inflated/deflated Book Value ke seedhe 20% par nahin!",
            examTip:
              "True Value nikaalkar BV se compare karo tabhi exact Revaluation Dr./Cr. aayega!",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Examples & Practice",
        items: [
          {
            id: "ch11-ex1-admission-reval-gw",
            topic: "Admission: Revaluation + Reserves + Goodwill Entry",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "A and B share profits 3:2 with Capitals ₹1,20,000 & ₹80,000 and General Reserve ₹30,000. C is admitted for 1/4th share (which he acquires equally from A & B). C brings ₹1,00,000 Capital and ₹20,000 for his share of Goodwill. Building appreciated by ₹25,000, Stock depreciated by ₹5,000. Find Closing Capitals of A, B, and C.",
            options: [
              "A: ₹1,60,000; B: ₹1,10,000; C: ₹1,00,000",
              "A: ₹1,62,000; B: ₹1,08,000; C: ₹1,00,000",
              "A: ₹1,58,000; B: ₹1,12,000; C: ₹1,00,000",
              "A: ₹1,50,000; B: ₹1,00,000; C: ₹1,20,000",
            ],
            correctIndex: 0,
            workingSteps: [
              "1. Revaluation Profit = Building +25,000 − Stock −5,000 = ₹20,000. Shared in OLD Ratio (3:2): A +12,000, B +8,000.",
              "2. General Reserve ₹30,000 shared in OLD Ratio (3:2): A +18,000, B +12,000.",
              "3. Sacrificing Ratio: Question clearly says C acquires 1/4 **EQUALLY** from A and B ⇒ **Sacrificing Ratio = 1:1** (NOT 3:2!)! So Goodwill ₹20,000 split 1:1: A +10,000, B +10,000!",
              "4. Final Capitals: A = 1,20,000 + 12,000 + 18,000 + 10,000 = **₹1,60,000**; B = 80,000 + 8,000 + 12,000 + 10,000 = **₹1,10,000**; C = **₹1,00,000**!",
            ],
            solutionFormat: {
              kind: "columnar-ledger",
              title: "Partners' Capital Accounts (Admission of C)",
              subtitle:
                "2-Sided Columnar T-Ledger: Reserves & Revaluation Old Ratio (3:2) | Goodwill Sacrificing Ratio (1:1)",
              partnerCols: ["A (₹)", "B (₹)", "C (₹)"],
              drRows: [
                {
                  date: "Mar 31",
                  particulars: "To Balance c/d",
                  amounts: ["1,60,000", "1,10,000", "1,00,000"],
                  isBalance: true,
                },
              ],
              crRows: [
                {
                  date: "Apr 01",
                  particulars: "By Balance b/d",
                  amounts: ["1,20,000", "80,000", "—"],
                },
                {
                  date: "Mar 31",
                  particulars: "By Bank A/c (New Cap)",
                  amounts: ["—", "—", "1,00,000"],
                },
                {
                  date: "Mar 31",
                  particulars: "By Revaluation A/c (3:2)",
                  amounts: ["12,000", "8,000", "—"],
                },
                {
                  date: "Mar 31",
                  particulars: "By General Reserve (3:2)",
                  amounts: ["18,000", "12,000", "—"],
                },
                {
                  date: "Mar 31",
                  particulars: "By Premium for GW (1:1)",
                  amounts: ["10,000", "10,000", "—"],
                },
              ],
              drTotals: ["1,60,000", "1,10,000", "1,00,000"],
              crTotals: ["1,60,000", "1,10,000", "1,00,000"],
              postTotalCrRows: [
                {
                  date: "Apr 01",
                  particulars: "By Balance b/d",
                  amounts: ["1,60,000", "1,10,000", "1,00,000"],
                  isBalance: true,
                },
              ],
              footnote:
                "Check: Opening Cap + Revaluation + Reserve + Premium for Goodwill = Closing Capitals (A ₹1,60,000, B ₹1,10,000, C ₹1,00,000)!",
            },
            hinglishExplanation:
              "Option (A) bilkul sahi hai! Super catch dekho: Reserve & Revaluation **Old Ratio (3:2)** mein bante, par Goodwill **Sacrificing Ratio (1:1)** mein banta kyunki C ne equally acquire kiya tha!",
          },
          {
            id: "ch10u3-ex2-hidden-goodwill",
            topic: "Hidden Goodwill at Admission (Incl. Reserves & Losses)",
            difficulty: "Tricky",
            questionType: "Practical Problem",
            question:
              "X and Y have Capitals ₹1,80,000 & ₹1,40,000, General Reserve ₹40,000 and Advertisement Suspense (Asset side) ₹20,000. Z is admitted for 1/5th share and brings ₹1,40,000 as his Capital. Find Z's share of Hidden Goodwill.",
            options: ["₹44,000", "₹36,000", "₹2,20,000", "₹40,000"],
            correctIndex: 0,
            workingSteps: [
              "Total Implied Capital of Firm = ₹1,40,000 × (5/1) = **₹7,00,000**.",
              "Actual Adjusted Capital of X & Y = ₹1,80,000 + ₹1,40,000 + ₹40,000 (Reserve) − ₹20,000 (Advt Suspense Loss!) = ₹3,40,000.",
              "Actual Total Capital incl. Z = ₹3,40,000 + ₹1,40,000 (Z's Cap) = **₹4,80,000**.",
              "Total Firm Hidden Goodwill = ₹7,00,000 − ₹4,80,000 = ₹2,20,000 ⇒ Z's 1/5th share = 2,20,000 ÷ 5 = **₹44,000**!",
            ],
            hinglishExplanation:
              "Option (A) **₹44,000** bilkul exact hai! Notice Advertisement Suspense (`₹20,000`) minus karna zaroori tha actual combined net worth nikaalne ke liye!",
            calcHint: "( 140000 × 5 − ( 180000 + 140000 + 40000 - 20000 + 140000 ) ) ÷ 5 =",
          },
          {
            id: "ch10u3-ex3-over-undervalued",
            topic: "Overvaluation & Undervaluation % Revaluation Trap",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "At admission, Balance Sheet shows Stock ₹90,000 (found to be UNDERVALUED by 10%) and Plant ₹1,20,000 (found to be OVERVALUED by 20%). Find Net Revaluation Profit or Loss.",
            options: [
              "Revaluation Loss ₹10,000 (Stock +10,000, Plant −20,000)",
              "Revaluation Loss ₹15,000 (Stock +9,000, Plant −24,000)",
              "Revaluation Profit ₹10,000",
              "Revaluation Loss ₹14,000",
            ],
            correctIndex: 0,
            workingSteps: [
              "Stock True Value = `90,000 × 100 / (100 − 10) = 90,000 × 100 / 90 = ₹1,00,000` ⇒ Gain = **+₹10,000** (Cr.).",
              "Plant True Value = `1,20,000 × 100 / (100 + 20) = 1,20,000 × 100 / 120 = ₹1,00,000` ⇒ Loss = **−₹20,000** (Dr.).",
              "Net Revaluation Result = +₹10,000 − ₹20,000 = **Net Loss ₹10,000**!",
            ],
            hinglishExplanation:
              "Option (A) **Loss ₹10,000** sahi hai! Undervalued ke liye `100/90` aur Overvalued ke liye `100/120` formula lagana hamesha exact figure deta hai!",
            calcHint: "( 90000 × 100 ÷ 90 − 90000 ) − ( 120000 − 120000 × 100 ÷ 120 ) =",
          },
          {
            id: "ch10u3-ex4-proportionate-cap",
            topic: "Type 1 Proportionate Capital Brought by New Partner",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "After all Revaluation, Reserves and Goodwill adjustments, Old Partners P and Q have Adjusted Capitals of ₹2,40,000 and ₹1,60,000 respectively. R is admitted for 1/5th share and is required to bring Proportionate Capital. How much capital will R bring?",
            options: ["₹1,00,000", "₹80,000", "₹1,20,000", "₹2,00,000"],
            correctIndex: 0,
            workingSteps: [
              "Combined Adjusted Capital of P & Q = ₹2,40,000 + ₹1,60,000 = **₹4,00,000**.",
              "R's share = 1/5 ⇒ Remaining share for P & Q together = `1 − 1/5 = 4/5`.",
              "Total Implied Capital of New Firm = `₹4,00,000 × (5/4) = ₹5,00,000`.",
              "R's Proportionate Capital (1/5th) = `₹5,00,000 × 1/5 = ₹1,00,000`!",
            ],
            hinglishExplanation:
              "Option (A) **₹1,00,000** bilkul sahi hai! `4/5` ke liye ₹4,00,000 toh `1/5` ke liye `4,00,000 × 1/4 = ₹1,00,000`!",
            calcHint: "( 240000 + 160000 ) ÷ 4 =",
          },
        ],
      },
    ],
  },

  {
    id: "ch10u4-retirement-death",
    badge: "10.4",
    group: "partnership",
    moduleLabel: "Module 3 · Ch 10 Unit 4: Retirement & Death",
    title: "Retirement & Death of a Partner (JLP, Executor & Sec 37)",
    marksWeightage: "8–12 Marks (JLP + Sec 37 Special)",
    updateNote:
      "Jan / May / Sept 2027 ICAI Pattern: Gaining Ratio (incl. Gaining-cum-Sacrificing Trap!), Joint Life Policy (All 3 Methods on Retirement vs Death!), Deceased Partner Interim Profit (Time vs Turnover + P&L Suspense vs Gaining), Retiring Loan/Executor Account & Sec 37 Option (6% p.a. vs Profit Earned)!",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "ch11-partnership-reconst",
    diagramIds: ["ch11-partnership-reconst"],
    workingNotesBlueprint: {
      title: "ICAI Working Notes Blueprint (Unit 10.4 · Retirement & Death)",
      subtitle:
        "Retirement aur Death mein examiner Gaining Ratio (check if any continuing partner also sacrifices!), Joint Life Policy Method (Expense / SV Asset / JLP Reserve), aur Sec 37 Executor comparison ke alag W.N. check karta hai!",
      items: [
        {
          wnLabel: "W.N. 1 · Gaining Ratio Check",
          topic: "Compute (New − Old) for EVERY Continuing Partner Individually",
          howToMake:
            "Har bache huye partner ka `New − Old` nikaalo. Agar kisi partner ka negative aaye (matlab usne bhi SACRIFICE kiya!), toh Goodwill entry mein use bhi **Credit** karo (`Gaining Partner Dr. To Retiring & Sacrificing Cr.`)!",
          icaiPreference:
            "Is reverse-sacrifice trap par ICAI 4–5 marks ka dedicated sub-part deta hai!",
        },
        {
          wnLabel: "W.N. 2 · Interim Profit & JLP Method",
          topic: "Time vs Sales Profit + Surrender Value vs Maturity Claim",
          howToMake:
            "Death tak ke months/sales ka profit nikaalkar decide karo: Ratio unchanged → `P&L Suspense Dr.`; Ratio changed → `Gaining Partners Dr.`. JLP mein **Retirement = Surrender Value**, **Death = Full Policy Sum Assured**!",
          icaiPreference:
            "JLP Reserve Method mein Policy Asset + Reserve dono ko balance karke net Old Ratio mein distribute karo.",
        },
        {
          wnLabel: "W.N. 3 · Sec 37 Executor Option",
          topic: "Compare 6% p.a. Interest vs Profit Share on Unpaid Balance",
          howToMake:
            "`Option 1 = Unpaid Bal × 6% × (Months/12)`; `Option 2 = Subsequent Profit × (Unpaid Bal ÷ Total Capital Employed incl. Unpaid Bal)` → Executor selects whichever is HIGHER!",
          icaiPreference:
            "Dono options alag calculate karke conclude karo: `'Executor will opt for Option X as it is higher'`!",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Formats & Dr/Cr Logic",
        items: [
          {
            id: "ch10u4-f1-jlp-3methods",
            topic: "Joint Life Policy (All 3 ICAI Accounting Methods)",
            name: "Joint Life Policy (JLP): 3 Methods Matrix (At Payment, Retirement & Death)",
            formatSpec: {
              kind: "matrix",
              entityHeader:
                "ICAI Syllabus Matrix · Joint Life Policy (Premium ₹10k | SV ₹25k | Policy ₹2,00,000)",
              title: "All 3 Methods of JLP Accounting: Expense vs Surrender Value vs JLP Reserve",
              periodHeader:
                "A, B & C (2:2:1) — Distinguish Between RETIREMENT (Surrender Value) & DEATH (Full Claim)",
              subtitle:
                "Sabse zyada mistakes JLP ke Method 2 aur Method 3 mein hoti hain — ek saath journal rules dekho!",
              headers: [
                "Stage / Event",
                "Method 1: Premium as Expense",
                "Method 2: Surrender Value (Asset)",
                "Method 3: JLP Asset + JLP Reserve",
              ],
              rows: [
                [
                  "1. Annual Premium Paid (₹10k)",
                  "`JLP Premium Dr. 10k / To Bank 10k` → Close to `P&L Dr.`",
                  "`JLP Policy A/c Dr. 10k / To Bank 10k`; Yr-end adjust `P&L Dr.` to bring JLP A/c down to Surrender Value!",
                  "`JLP A/c Dr. To Bank 10k` + `P&L App Dr. To JLP Reserve 10k` → Yr-end write down both Asset & Reserve to **Surrender Value**!",
                ],
                [
                  "2. On RETIREMENT of C (No Claim Yet!)",
                  "**Only Surrender Value** (₹25k) adjusted: `Gaining Dr. To Retiring` (OR `JLP Dr. ₹25k To All Old Partners 2:2:1`)!",
                  "JLP A/c Balance Sheet mein PEHLE SE Surrender Value (₹25k) par dikh raha hai → **NO extra profit entry** (unless closed)!",
                  "JLP Asset = ₹25k, JLP Reserve = ₹25k Cr. → **Distribute JLP Reserve ₹25k** among All Old Partners (`JLP Reserve Dr. To A, B, C 2:2:1`)!",
                ],
                [
                  "3. On DEATH of Partner (Full ₹2,00,000 Claim Due!)",
                  "`Ins Co. Dr. ₹2,00,000 / To A, B, C Capital (2:2:1)` (Saara ₹2L partners mein bat-ta hai!)",
                  "Extra Gain = `Policy ₹2,00,000 − SV Book Value ₹25,000 = ₹1,75,000` → Distribute **₹1,75,000** in Old Ratio (`2:2:1`)!",
                  "1st: `Ins Co. Dr. ₹2L To JLP A/c` (Gain `₹1,75k` → Partners 2:2:1); 2nd: Close `JLP Reserve ₹25k Dr. → Partners 2:2:1` (Total gain still **₹2,00,000** ✓!)",
                ],
              ],
            },
            decoders: [
              {
                symbolOrLine:
                  "Death Claim = Full Sum Assured (₹2L); Retirement = Surrender Value (₹25k)!",
                fullTitle: "No Insurance Maturity on Retirement!",
                side: "Cr",
                meaning:
                  "Kisi partner ke **Retire** hone par zinda logon ka insurance claim nahin milta — sirf policy ki **Surrender Value** mein se retiring partner ko hissa milta hai! **Death** par poora Sum Assured (+ Bonus) milta hai.",
                whyDrOrCr:
                  "Method 2 & 3 mein Surrender Value pehle se B/S Asset mein hai, isliye Death par sirf `(Claim − B/S Surrender Value)` extra gain JLP A/c se partners ko milta hai (plus Reserve in Method 3)!",
                howDerived: "ICAI CA Foundation Module 2 Ch 10 Unit 4 JLP Framework.",
              },
            ],
            hinglishOrigin:
              "JLP (Joint Life Policy) 10-mark Death/Retirement questions mein students Method 1, 2 aur 3 ki entries mix kar dete hain — specially Method 3 mein Reserve distribute karna bhool jaate hain. Yeh 3-row matrix saare differences lock karta hai!",
            whenToUse:
              "Har Retirement ya Death problem jisme Joint Life Policy (ya Individual Life Policies) ho.",
            workedExample:
              "Death Claim ₹2,00,000; Method 3 mein B/S mein JLP Asset ₹25,000 aur JLP Reserve ₹25,000 → Total Distributed to A, B, C (2:2:1) = ₹1,75,000 (from JLP A/c) + ₹25,000 (from JLP Reserve) = **₹2,00,000** ✓!",
            examTrap:
              "Agar question mein **Individual Life Policies** (alag-alag policy A, B, C par) hon aur C ki Death ho jaaye, toh **C ki policy par FULL Sum Assured**, par **zinda A & B ki policies par sirf unki Surrender Value** mein C ka hissa milega!",
            workingNotesGuide: {
              title: "W.N. 1 — Identify JLP Accounting Policy Used in Past Balance Sheet",
              steps: [
                "Pehle purani Balance Sheet check karo: (a) JLP Asset NAHIN hai = Method 1 (Expense); (b) Sirf JLP Asset hai = Method 2 (SV Asset); (c) JLP Asset + JLP Reserve dono hain = Method 3!",
                "Zinda partners ki policies (ILP) mein **Surrender Value** aur deceased ki policy par **Sum Assured** lena mat bhoolna!",
              ],
              icaiTip:
                "Agar Method 2 mein retiring partner ke baad policy continue rakhni ho bina asset dikhaye, toh sirf `Gaining Dr. To Retiring` (for retiring partner's share of SV) entry pass karke JLP close/avoid kar sakte hain.",
            },
            chartId: "ch10u4-jlp-chart",
          },
          {
            id: "ch10u4-f2-retiring-loan-executor",
            topic: "Retiring Partner's Loan / Executor Installment T-Ledger",
            name: "Deceased Partner's Executor / Retiring Partner's Loan Account (Installment T-Ledger)",
            formatSpec: {
              kind: "ledger",
              entityHeader: "In the Books of M/s X, Y & Z (Z Retired on 31.03.2026)",
              title: "Z's Loan Account (3 Annual Equal Principal Installments + 10% Interest)",
              periodHeader: "FY 2026–27 (Year 1) & FY 2027–28 (Year 2) — Principal ₹3,00,000",
              subtitle:
                "Har saal 31 March ko `₹1,00,000 Principal + Interest on Reducing Balance` pay hota hai!",
              drRows: [
                {
                  date: "2027 Mar 31",
                  particulars: "To Bank A/c (₹1,00,000 Prin + ₹30,000 Int)",
                  amount: "1,30,000",
                },
                {
                  date: "2027 Mar 31",
                  particulars: "To Balance c/d (Remaining Principal)",
                  amount: "2,00,000",
                  isBalance: true,
                },
              ],
              crRows: [
                {
                  date: "2026 Apr 01",
                  particulars: "By Z's Capital A/c (Amount Transferred on Ret.)",
                  amount: "3,00,000",
                },
                {
                  date: "2027 Mar 31",
                  particulars: "By Interest A/c (10% on ₹3,00,000 for 1 yr)",
                  amount: "30,000",
                },
              ],
              drTotal: "3,30,000",
              crTotal: "3,30,000",
              postTotalCrRows: [
                {
                  date: "2027 Apr 01",
                  particulars: "By Balance b/d (Year 2 Opening Principal)",
                  amount: "2,00,000",
                  isBalance: true,
                },
                {
                  date: "2028 Mar 31",
                  particulars: "By Interest A/c (10% on ₹2,00,000 → Pay ₹1,20,000!)",
                  amount: "20,000",
                },
              ],
              balanceNote:
                "Distinction Check: '3 equal annual installments of ₹1,00,000 PLUS interest' means pay ₹1,30k, ₹1,20k, ₹1,10k. '3 equal annual installments INCLUDING interest' means fixed EMI (interest pehle ghat-ta hai, principal bachta hai)!",
            },
            decoders: [
              {
                symbolOrLine: "Plus Interest vs Including Interest (Equated Installment)",
                fullTitle: "Sabse Famous Loan Ledger Mistake!",
                side: "Dr",
                meaning:
                  "`'In 3 equal annual installments PLUS interest'` = `Principal ÷ 3` har saal fix, aur reducing balance ka interest add karo (`₹1,30k → ₹1,20k → ₹1,10k`). `'Including interest'` = Fixed cash payment given in question (har saal same cheque!)!",
                whyDrOrCr:
                  "Interest due = Firm expense (`Interest Dr. To Loan A/c Cr.`); Payment = `Loan A/c Dr. To Bank A/c Cr.`.",
                howDerived: "Reducing Balance Loan Amortisation Ledger.",
              },
            ],
            hinglishOrigin:
              "Retirement/Death ke baad agle 5–6 marks ka fixed sawal aata hai: 'Prepare Retiring Partner's Loan A/c / Executor's Account for 3 years until final settlement!' Student interest galat date ya galat closing balance par laga dete hain — yeh T-Ledger Year 1 aur Year 2 post-total opening seamlessly dikhata hai.",
            whenToUse:
              "Har Retirement Loan Account aur Deceased Partner Executor Account problem mein.",
            workedExample:
              "₹3,00,000 Loan @ 10% in 3 equal principal installments plus interest: Yr 1 Int ₹30k (Pay ₹1,30k, Cl ₹2L); Yr 2 Int ₹20k (Pay ₹1,20k, Cl ₹1L); Yr 3 Int ₹10k (Pay ₹1,10k, Cl ₹0 ✓)!",
            examTrap:
              "Accounting Year (31 March) aur Death Date (e.g. **30 Sept**) alag-alag hon toh Pehle **31 March** par Interest **Accrue (`By Interest` for 6 months)** karo — bina pay kiye Balance c/d mein jodo, phir **30 Sept** ko payment karo!",
            workingNotesGuide: {
              title: "Watch Out for Calendar Mismatch Between Death Date & 31st March!",
              steps: [
                "Agar death 1 July ko hui aur annual installment agle saal 30 June ko deni hai, toh **31st March** ko **9 months ka Interest accrue** karke Balance c/d mein add karna compulsory hai!",
                "Phir 30 June ko remaining **3 months** ka interest credit karke `To Bank` payment karo!",
              ],
              icaiTip:
                "Ledger close karte waqt `To Balance c/d` totals ke upar aur next period `By Balance b/d` totals ke NEECHE hi likhna!",
            },
            chartId: "ch10u4-jlp-chart",
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules & Shortcuts",
        items: [
          {
            id: "ch10u4-r1-gaining-sacrifice-trap",
            title: "Gaining Ratio Formula + Continuing Partner Sacrificing Reversal Trap",
            mode: "golden-rule",
            timeSaved: "Saves 4–5 Marks",
            problemType:
              "Retirement/Death mein New Ratio given ho aur koi bacha partner bhi share kho de (sacrifice)",
            ruleChain: [
              "Gain = New Share − Old Share",
              "Positive (+) = GAINED (Debit in Goodwill Entry!)",
              "Negative (−) = SACRIFICED (Credit alongside Retiring Partner!)",
            ],
            stepByStep: [
              "Step 1: Har continuing partner ke liye `New Share − Old Share` alag se compute karo.",
              "Step 2: Maan lo A, B, C (3:2:1) mein B retire hua aur New Ratio between A & C became `1:1`. Check karo: A's change = `1/2 − 3/6 = 0` (no gain!); C's change = `1/2 − 1/6 = +2/6` (Sole Gainer!).",
              "Step 3: Agar kisi continuing partner ka `(New − Old)` **NEGATIVE** aaye (e.g. `-1/10`), toh Goodwill entry mein use **CREDIT** karo (`Gaining Partner Dr. To Retiring Partner & To Sacrificing Continuing Partner Cr.`)!",
            ],
            workedExample:
              "A, B, C (5:3:2). B retires; New Ratio A:C = 2:3. A's Gain = `2/5 − 5/10 = -1/10` (SACRIFICED!). C's Gain = `3/5 − 2/10 = +4/10` ⇒ C compensates BOTH B (3/10) AND A (1/10)!",
            pitfallWarning:
              "Aankh band karke sabhi continuing partners ko Debit mat kar dena — hamesha sign check karo!",
            chartId: "ch10u4-jlp-chart",
          },
          {
            id: "ch10u4-r2-death-profit-sec37",
            title: "Deceased Partner Interim Profit (Time vs Turnover) & Sec 37 Executor Choice",
            mode: "working-shortcut",
            timeSaved: "Guaranteed 4–6 Marks",
            problemType:
              "Partner saal ke beech mein expire ho aur unpaid amount baad mein settle ho",
            ruleChain: [
              "Time Basis: Avg Profit × (Months/12) × Share",
              "Sales Basis: (Last Profit ÷ Last Sales) × Interim Sales × Share",
              "Ratio Unchanged → P&L Suspense Dr. | Ratio Changed → Gaining Partners Dr.",
              "Sec 37 Option = Higher of: 6% p.a. Interest OR Profit × (Unpaid Amt ÷ Total Cap Employed)",
            ],
            stepByStep: [
              "Step 1 (Interim Profit): Agar continuing partners ka ratio **unchanged** ho → `Profit & Loss Suspense A/c Dr. To Deceased Partner's Capital A/c` (P&L Suspense B/S Assets mein dikhta hai!).",
              "Step 2: Agar continuing partners ka New Ratio **change** hua ho → `Gaining Partners Dr. To Deceased Partner` (Gaining Ratio mein!).",
              "Step 3 (Section 37 Option): Jab tak Executor/Retiring partner ka paisa chukaya na jaaye, uske paas choice hai: **(a) 6% p.a. Interest** on unpaid dues, OR **(b) Share of subsequent profits earned using his unpaid share**: `Profit × (Unpaid Dues ÷ Total Adjusted Capitals + Unpaid Dues)` — whichever is HIGHER!",
            ],
            workedExample:
              "C died with ₹1,00,000 unpaid; A & B's capitals ₹2,00,000 & ₹1,00,000 (Total Capital Employed = ₹4,00,000). Next 6 months profit = ₹80,000 ⇒ Sec 37 Option (a) 6% = ₹3,000; Option (b) Profit share = `80,000 × (1,00,000 / 4,00,000) = ₹20,000` ⇒ Executor chooses **₹20,000**!",
            pitfallWarning:
              "Sec 37 profit proportion nikaalte waqt denominator mein sirf A & B ki capitals nahin, **Unpaid Retiring/Deceased amount bhi ADD** karni hoti hai (`₹4,00,000`)!",
          },
          {
            id: "ch10u4-r3-confuse-mat-hona",
            title:
              "Confuse Mat Hona (Unit 10.4 Retirement & Death Traps): Sec 37 Base, JLP Retirement vs Death, P&L Suspense & Gaining Reversal",
            mode: "golden-rule",
            timeSaved: "Saves 6–10 Marks",
            problemType:
              "Sec 37 denominator trap, JLP Surrender vs Sum Assured, Executor Loan accrued interest & P&L Suspense",
            ruleChain: [
              "Sec 37 Denominator = Continuing Capitals + Unpaid Retiring/Deceased Amount!",
              "JLP on Retirement = Surrender Value | JLP on Death = Full Sum Assured!",
              "Death Interim Profit: Ratio Changed → Gaining Cap Dr. (NOT P&L Suspense!)",
              "Year-End 31 March Accrued Interest Must Be Credited to Loan Before Payment Date!",
            ],
            stepByStep: [
              "Trap 1 (Sec 37 Denominator Mistake): Unpaid amount ₹1L, Continuing Cap ₹3L ⇒ Capital Employed = **₹4L** (1L / 4L = 1/4th share!), na ki 1L / 3L!",
              "Trap 2 (JLP Method 2 & 3 on Death): Agar Balance Sheet mein ₹25k JLP Asset hai aur Death par ₹2,00,000 claim mile, toh partners mein ₹2,00,000 dubara mat baant dena — JLP Asset se sirf `2,00,000 − 25,000 = ₹1,75,000` (aur Method 3 mein Reserve se `₹25,000`) credit hoga!",
              "Trap 3 (P&L Suspense Balance Sheet Side): Agar `P&L Suspense A/c Dr.` se **Profit** diya gaya hai → Balance Sheet **Assets** side dikhao! Agar firm ko interim **Loss** hua ho (`Deceased Dr. To P&L Suspense`) → Balance Sheet **Liabilities** side dikhao!",
              "Trap 4 (Gaining Partner Negative): Agar kisi continuing partner ka share Retirement ke baad **kam** ho gaya (`New < Old`), toh wo bhi Sacrificing partner hai — Goodwill use **Credit** karna mat bhoolna!",
            ],
            workedExample:
              "Death 30 Sept (6 months), Last Yr Sales ₹10L, Profit ₹2L (20%). Interim Sales ₹4L ⇒ Est. Profit = ₹80,000 × Share! (Sales basis par `× 6/12` DUBARA mat lagana — ₹4L already 6 months ki hi sales hai!).",
            pitfallWarning:
              "**Turnover/Sales Basis** par `× Months/12` KABHI mat lagana kyunki interim period ki sales already sirf us period ki hoti hai!",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory & True/False",
        items: [
          {
            id: "ch10u4-t1-sec37-retire",
            topic:
              "Retirement Rights, Outgoing Liability (Sec 32) & Sec 37 Subsequent Profits Option",
            hinglishExplanation:
              "Section 32 ke mutabik partner sabhi partners ke consent se (ya Notice dekar At Will mein) retire ho sakta hai, par Public Notice na dene tak third parties ke liye liable rehta hai. Aur jab tak uska ya deceased ke legal heir (Executor) ka paisa unpaid rahe, **Section 37** use 6% p.a. interest YA business ke subsequent profit ka proportional hissa choose karne ka haq deta hai!",
            englishDefinition:
              "Under Section 37 of the Indian Partnership Act, 1932, where any member of a firm has died or otherwise ceased to be a partner and the surviving/continuing partners carry on business without any final settlement of accounts, the outgoing partner or his estate is entitled at his option to such share of profits attributable to the use of his share of property OR to interest at 6% per annum on the amount of his share.",
            keywords: [
              "Section 37",
              "final settlement of accounts",
              "at his option",
              "profits attributable",
              "6% per annum",
            ],
            propertiesOrRules: [
              {
                label: "Public Notice (Sec 32/35)",
                text: "Retiring partner must give Public Notice to avoid liability for future firm acts; **Deceased Partner's Estate** is automatically NOT liable after death (NO Public Notice needed!).",
              },
              {
                label: "Sec 37 Choice",
                text: "Whichever is higher: `6% p.a. Interest` vs `Profit × (Unpaid Dues / Total Funds Used)`.",
              },
            ],
            exceptionsOrTraps: [
              "True/False Trap: 'The estate of a deceased partner is liable for acts of the firm done after his death until public notice is given' → FALSE! Under Sec 35, death automatically ends future liability without any public notice (unlike retirement!).",
              "True/False Trap: 'Under Sec 37, a retiring partner can claim BOTH 6% p.a. interest and proportionate profit simultaneously' → FALSE! It is an OPTION — either 6% interest OR share of profit, not both.",
            ],
            exceptionKeywords: ["Sec 35", "either"],
            example:
              "Partner dies on 30th June with ₹2,00,000 unpaid; firm earns huge profit using his money → Executor picks Profit Share over 6% interest!",
            chartId: "ch10u4-jlp-chart",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "Interim Profit on Time Basis",
            aMeans:
              "Last year/Avg annual profit ko `× (Months alive / 12)` karke time-proportionate estimate nikaalte hain.",
            b: "Interim Profit on Turnover (Sales) Basis",
            bMeans:
              "`(Last Profit / Last Sales) × Sales till Death` — yahan time fraction `× Months/12` NAHIN lagta!",
            whyDifferent:
              "Sales till date of death already exact time period ke sales represent karti hai; time factor dubara multiply karne se double deduction ho jaata hai!",
            examTip: "Check karo death ke din tak ki Sales di hai ya Average Monthly Profit!",
          },
          {
            a: "P&L Suspense A/c (No Ratio Change)",
            aMeans:
              "Jab continuing partners purana mutual ratio maintain rakhein → `P&L Suspense Dr. To Deceased Cap`.",
            b: "Gaining Partners' Capital (Ratio Changed)",
            bMeans:
              "Jab continuing partners ka New Ratio alag ho jaaye → `Gaining Partners Dr. To Deceased Cap`!",
            whyDifferent:
              "Ratio change hone par continuing partners ne extra profit acquire kiya hai, isliye unke Capital directly debit hote hain instead of P&L Suspense!",
            examTip:
              "Agar New Ratio na diya ho toh mutual ratio same maankar P&L Suspense use karo!",
          },
          {
            a: "Joint Life Policy on RETIREMENT",
            aMeans:
              "Zinda logon ko claim nahin milta — sirf Policy ki **Surrender Value** adjust hoti hai!",
            b: "Joint Life Policy on DEATH",
            bMeans: "Insurance Company poori **Sum Assured (Policy Value)** pay karti hai!",
            whyDifferent:
              "Retiring partner ko ₹2L claim ka hissa mat de dena; uska haq sirf aaj ki Surrender Value (₹25k) mein hota hai!",
            examTip:
              "Individual Life Policies mein Zinda partners = Surrender Value, Deceased = Full Policy Value!",
          },
          {
            a: "Sec 37: 6% p.a. Interest",
            aMeans:
              "Fixed return on unpaid dues (`Unpaid × 6% × Months/12`) — loss hone par bhi milta hai!",
            b: "Sec 37: Profit Share Using Unpaid Share",
            bMeans: "`Subsequent Profit × (Unpaid Dues ÷ [Continuing Capitals + Unpaid Dues])`.",
            whyDifferent:
              "Executor dono compute karke jo zyada ho wo choose karta hai (if firm earns high profit, Profit option wins!).",
            examTip: "Always show BOTH calculations side by side before declaring final choice!",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Examples & Practice",
        items: [
          {
            id: "ch10u4-ex1-death-sales-basis",
            topic: "Deceased Partner Interim Profit (Turnover / Sales Basis)",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "A, B, C share profits 3:2:1. C dies on 30th September 2026. Last year's Sales (2025–26) were ₹12,00,000 and Net Profit was ₹1,80,000. Sales from 1st April 2026 to 30th September 2026 were ₹5,00,000. Calculate C's share of profit till death.",
            options: ["₹12,500", "₹6,250", "₹15,000", "₹25,000"],
            correctIndex: 0,
            workingSteps: [
              "Step 1: Profit-to-Sales Ratio of Last Year = `(₹1,80,000 ÷ ₹12,00,000) × 100 = 15%`.",
              "Step 2: Estimated Firm Profit till Death (1 Apr – 30 Sept) = `15% of ₹5,00,000 = ₹75,000` (NO `× 6/12` needed!).",
              "Step 3: C's Share (1/6th) = `₹75,000 × 1/6 = ₹12,500`! (Entry: `P&L Suspense A/c Dr. ₹12,500 To C's Capital A/c ₹12,500`).",
            ],
            hinglishExplanation:
              "Option (A) **₹12,500** bilkul sahi hai! Super catch: Sales ₹5,00,000 pehle se hi 6 months ki hai — galti se `× 6/12` lagakar `₹6,250` mat nikaal dena!",
            calcHint: "500000 × ( 180000 ÷ 1200000 ) ÷ 6 =",
          },
          {
            id: "ch10u4-ex2-sec37-option",
            topic: "Section 37 Executor Option (6% p.a. vs Profit Share)",
            difficulty: "Tricky",
            questionType: "Practical Problem",
            question:
              "M retires on 1st April 2026 with ₹1,00,000 unpaid by N & O (whose Capitals are ₹1,80,000 & ₹1,20,000). Without settling M, N & O continue and earn ₹80,000 profit during 6 months ending 30th Sept 2026. Under Sec 37, what maximum amount can M claim?",
            options: [
              "₹20,000 (Share of Profit > ₹3,000 Interest)",
              "₹26,667 (1,00,000 ÷ 3,00,000 × 80,000)",
              "₹3,000 (6% p.a. for 6 months)",
              "₹23,000 (Both Interest and Profit)",
            ],
            correctIndex: 0,
            workingSteps: [
              "Option 1 (6% p.a. Interest): `₹1,00,000 × 6% × 6/12 = ₹3,000`.",
              "Option 2 (Share of Profit): Total Capital Employed = `N ₹1,80,000 + O ₹1,20,000 + M's Unpaid ₹1,00,000 = ₹4,00,000`!",
              "M's Profit Share = `₹80,000 × (₹1,00,000 ÷ ₹4,00,000) = ₹20,000`.",
              "Higher Option u/s 37 = **₹20,000**!",
            ],
            hinglishExplanation:
              "Option (A) **₹20,000** sahi hai! Denominator mein N+O (₹3L) ke saath M ka unpaid ₹1L jodkar `₹4,00,000` lena sabse important step hai!",
            calcHint: "80000 × 100000 ÷ ( 180000 + 120000 + 100000 ) =",
          },
          {
            id: "ch10u4-ex3-gaining-sacrifice-trap",
            topic: "Retirement Goodwill — Continuing Partner Also Sacrifices!",
            difficulty: "Tricky",
            questionType: "Practical Problem",
            question:
              "P, Q and R share profits 5:3:2. Q retires and P & R decide to share future profits in 2:3. Firm's Goodwill is valued at ₹1,00,000. Who gets CREDITED for Goodwill in addition to Q?",
            options: [
              "P is ALSO Credited ₹10,000 (since P sacrificed 1/10); R alone is Debited ₹40,000",
              "Both P and R are Debited for Q's ₹30,000 share",
              "Only Q is Credited ₹30,000; P ₹0, R ₹30,000 Dr.",
              "P is Debited ₹20,000 & R is Debited ₹10,000",
            ],
            correctIndex: 0,
            workingSteps: [
              "Q's retiring share = `3/10` → Q gets Credited `3/10 × ₹1,00,000 = ₹30,000`.",
              "Check P: `New − Old = 2/5 − 5/10 = 4/10 − 5/10 = −1/10` ⇒ P **SACRIFICED 1/10** (`₹10,000`)!",
              "Check R: `New − Old = 3/5 − 2/10 = 6/10 − 2/10 = +4/10` ⇒ R **GAINED 4/10** (`₹40,000`)!",
              "Journal Entry: `R's Capital Dr. ₹40,000 / To Q's Capital ₹30,000 / To P's Capital ₹10,000`!",
            ],
            hinglishExplanation:
              "Option (A) sahi hai! Retirement mein zaroori nahin sabhi bache huye partners gain karein — P ka share 50% se ghatkar 40% ho gaya, isliye R ne P aur Q dono ko compensate kiya!",
          },
          {
            id: "ch10u4-ex4-jlp-method3-death",
            topic: "JLP Method 3 (Surrender Value + Reserve) on Death",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "X, Y, Z (equal partners) maintain JLP under Reserve Method (JLP Asset ₹45,000 & JLP Reserve ₹45,000 in Balance Sheet). Z dies and Insurance Co. admits full Policy claim of ₹1,80,000. How much TOTAL JLP gain is credited to Z's Capital Account?",
            options: [
              "₹60,000 (1/3 of ₹1,35,000 Asset Gain + 1/3 of ₹45,000 Reserve)",
              "₹45,000 (1/3 of ₹1,35,000 only)",
              "₹75,000 (1/3 of ₹1,80,000 + ₹45,000)",
              "₹15,000 (1/3 of Surrender Value only)",
            ],
            correctIndex: 0,
            workingSteps: [
              "1. JLP Account Net Gain on Death Claim = Policy Claim ₹1,80,000 − B/S Book Asset ₹45,000 = **₹1,35,000** → X, Y, Z get ₹45,000 each.",
              "2. JLP Reserve Account (already credited out of earlier profits) = **₹45,000** → Closed to X, Y, Z equally = ₹15,000 each.",
              "3. Total Credited to Z's Capital = `₹45,000 + ₹15,000 = ₹60,000` (which equals exact `1/3 × ₹1,80,000`!)!",
            ],
            hinglishExplanation:
              "Option (A) **₹60,000** sahi hai! Method 3 mein Asset gain (`₹1,35k`) plus Reserve (`₹45k`) milkar poora ₹1,80,000 teeno partners mein bant-ta hai!",
            calcHint: "( ( 180000 - 45000 ) + 45000 ) ÷ 3 =",
          },
        ],
      },
    ],
  },

  {
    id: "ch10u5-dissolution-llp",
    badge: "10.5",
    group: "partnership",
    moduleLabel: "Module 3 · Ch 10 Unit 5: Dissolution & LLP",
    title: "Dissolution of Firm (Realisation, Garner vs Murray, Piecemeal) & LLP",
    marksWeightage: "10–15 Marks (ICAI Major Unit)",
    updateNote:
      "Jan / May / Sept 2027 ICAI Pattern: Complete Realisation A/c (Gross Debtors + PDD, Creditor Takeover NO Entry, 4 Expense Cases), Garner vs Murray Insolvency (Debit-Cap Solvent Exception), Piecemeal Distribution (Highest Relative Capital) & LLP Act 2008 Form 8 (30 Oct), Form 11 (30 May) & Audit (> ₹40L OR > ₹25L)!",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "ch11-dissolution-flow",
    diagramIds: ["ch11-dissolution-flow"],
    workingNotesBlueprint: {
      title: "ICAI Working Notes Blueprint (Unit 10.5 · Dissolution & LLP)",
      subtitle:
        "Dissolution mein Gross Debtors vs PDD separation, Garner vs Murray Capital Ratio proof, Piecemeal Surplus Capital table, aur Bank A/c Zero-Tally check par full step marks milte hain!",
      items: [
        {
          wnLabel: "W.N. 1 · Realisation & Partner's Loan",
          topic: "Gross Debtors Dr. / PDD Cr. + Sec 48 Payment Sequence",
          howToMake:
            "Debtors ko Gross Book Value par Dr. aur PDD ko Cr. likho (PDD kabhi pay nahin hota!). Partner ka Loan Realisation mein MAT daalo — alag Partner's Loan A/c banao (`After Outsiders, Before Capital`).",
          icaiPreference:
            "Agar question mein Partner's Wife's Loan ho toh Outsider Liability maankar Realisation Cr. mein daalo!",
        },
        {
          wnLabel: "W.N. 2 · Garner vs Murray & Bank ₹0 Tally",
          topic: "Insolvent Deficiency Split + Final Bank Reconciliation",
          howToMake:
            "Fixed Cap ho toh Fixed Capital Ratio lo; Fluctuating ho toh `(Cap + Reserves − Fictitious)` Ratio lo. Solvent partner ka Realisation loss Cash mein laao (`By Bank`), aur Bank A/c ko ₹0 close karo!",
          icaiPreference:
            "Solvent partner whose Capital is ALREADY Debit does NOT bring loss in Cash and does NOT bear insolvency deficiency!",
        },
        {
          wnLabel: "W.N. 3 · Piecemeal Surplus Cap / LLP Rules",
          topic: "Highest Relative Capital Method + LLP Statutory Limits",
          howToMake:
            "Piecemeal Distribution mein `Capital ÷ PSR` nikalkar Minimum Capital Base se Excess (Absolute Surplus) pehle pay karo. LLP mein `Form 8 (30 Oct)`, `Form 11 (30 May)`, `Audit > ₹40L Turnover OR > ₹25L Contribution` cite karo!",
          icaiPreference:
            "Realisation instalments distribute karte waqt pehle Outsiders, phir Partner Loan, phir Surplus Capital dikhana zaroori hai!",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Formats & Dr/Cr Logic",
        items: [
          {
            id: "ch11-f3-realisation-account",
            topic: "Dissolution · Realisation A/c (T-Ledger)",
            name: "Realisation Account Complete Handwritten T-Ledger Format (Dissolution of Firm)",
            formatSpec: {
              kind: "ledger",
              entityHeader: "In the Books of M/s P, Q & R (Firm Under Dissolution)",
              title: "Realisation Account",
              periodHeader: "As on Date of Dissolution (31st March, 2027)",
              subtitle:
                "Books Band! Non-Cash Assets Book Value par Dr. | Outsider Liab & Prov Cr. | Cash Realised Cr. | Liab & Exp Paid Dr. | Bal = Realisation Profit/Loss!",
              drRows: [
                {
                  date: "Close",
                  particulars: "To Sundry Assets (Transferred at Book Value):",
                  amount: "",
                },
                {
                  date: "—",
                  particulars: "   Building ₹1,50,000 + Stock ₹60,000 + Debtors (Gross) ₹50,000",
                  amount: "2,60,000",
                },
                {
                  date: "Pay",
                  particulars: "To Bank A/c (Creditors Paid ₹56k + Unrec. Tax ₹4k)",
                  amount: "60,000",
                },
                {
                  date: "Exp",
                  particulars: "To P's Capital A/c (Realisation Exp paid by Partner P)",
                  amount: "4,000",
                },
                {
                  date: "—",
                  particulars: "To Bank A/c (Workmen Comp. / Bills Payable Paid)",
                  amount: "16,000",
                },
              ],
              crRows: [
                {
                  date: "Close",
                  particulars: "By Sundry Creditors (Book Value)",
                  amount: "60,000",
                },
                {
                  date: "Close",
                  particulars: "By Provision for Doubtful Debts (Auto Closed!)",
                  amount: "5,000",
                },
                {
                  date: "Close",
                  particulars: "By Bills Payable (Outsider Liability)",
                  amount: "15,000",
                },
                {
                  date: "Realise",
                  particulars: "By Bank A/c (Assets Realised: Bldg ₹1,65k + Debtors ₹42k)",
                  amount: "2,07,000",
                },
                {
                  date: "Partner",
                  particulars: "By Q's Capital A/c (Stock Taken Over by Q at Agreed ₹48k)",
                  amount: "48,000",
                },
                {
                  date: "Loss",
                  particulars: "By Partners' Capital A/c (Loss 2:2:1 — P ₹2k, Q ₹2k, R ₹1k)",
                  amount: "5,000",
                  isBalance: true,
                },
              ],
              drTotal: "3,40,000",
              crTotal: "3,40,000",
              balanceNote:
                "Checklist: (1) Cash/Bank, P&L Dr., Advt Suspense & Partner's Loan KABHI Realisation mein nahin aate! (2) Provision for Bad Debts Cr. mein transfer hota hai par kabhi pay nahin hota! (3) Realisation Loss ₹5,000 sabhi partners (even Insolvent R!) mein PSR mein bant-ta hai!",
            },
            decoders: [
              {
                symbolOrLine: "Debtors at GROSS (₹50k Dr.) & PDD Separate (₹5k Cr.)",
                fullTitle: "Kabhi Net ₹45,000 Transfer Mat Karna!",
                side: "Both",
                meaning:
                  "Balance Sheet mein `Debtors 50,000 Less Provision 5,000 = 45,000` diya ho, toh Realisation Dr. par **Gross ₹50,000** aur Cr. side **Provision ₹5,000** transfer karo! Provision ki payment side par koi entry nahin hoti.",
                whyDrOrCr:
                  "Same rule Investment Fluctuation Fund aur Provision for Depreciation par lagta hai — asset Gross Dr. par, reserve/provision Cr. par!",
                howDerived: "Closing all asset & contra-asset accounts together.",
              },
              {
                symbolOrLine: "Creditor Takes Over Asset = NO ENTRY!",
                fullTitle: "Sabse Famous Dissolution Exam Trap",
                side: "Both",
                meaning:
                  "Creditors (₹60,000) pehle hi Cr. par hain aur Stock (₹60,000) Dr. par. Agar Creditor ₹55,000 ka Stock full settlement mein le jaaye, toh **NO ENTRY**! Sirf agar baad mein kuch balance cash dena pade, tab `To Bank` pass karo.",
                whyDrOrCr:
                  "Realisation ke Dr. aur Cr. mein pehle se dono closed hain — dono ke beech internal settlement zero net effect deta hai.",
                howDerived: "Transfer-and-settle double entry property.",
              },
              {
                symbolOrLine: "Partner Bears & Pays Realisation Exp = NO ENTRY",
                fullTitle: "4 Cases of Realisation Expenses",
                side: "Dr",
                meaning:
                  "(1) Firm bears & Firm pays → `Realisation Dr. To Bank`; (2) Firm bears & Partner pays → `Realisation Dr. To Partner's Cap`; (3) Partner bears (on fixed remuneration) & Partner pays personally → **NO ENTRY**; (4) Partner bears par Firm pays → `Partner's Cap Dr. To Bank`!",
                whyDrOrCr: "Realisation A/c tabhi Debit hota hai jab kharcha FIRM ka ho!",
                howDerived: "Agreement between firm and partner conducting dissolution.",
              },
            ],
            hinglishOrigin:
              "Revaluation A/c (Admission/Retirement) aur Realisation A/c (Dissolution) bilkul alag beasts hain! Realisation A/c mein saari dukaan permanently band hoti hai — har non-cash asset aur outsider liability ko Book Value par Realisation mein transfer karke close karte hain, phir cash sale aur payment dikhate hain.",
            whenToUse:
              "Har Dissolution of Partnership Firm problem (normal ya Garner vs Murray insolvency).",
            workedExample:
              "Assets Dr. ₹2,60k + Liab Paid ₹76k + Exp ₹4k = ₹3,40k Dr. vs Liab Cr. ₹80k + Bank Realised ₹2,07k + Q Stock ₹48k = ₹3,35k Cr. ⇒ **Realisation Loss = ₹5,000**!",
            examTrap:
              "Agar question mein kisi **Outsider Liability** (e.g., Creditors ya Bank Loan) ki payment ke baare mein kuch na likha ho, toh use chhod mat dena — **100% Book Value par PAY (`To Bank`) karna compulsory hai**! (Jabki silent Intangible/Tangible Asset = ₹0 realised).",
            workingNotesGuide: {
              title: "W.N. 1 — Partner's Loan A/c + Bank A/c Zero-Tally Verification",
              steps: [
                "Realisation ke baad (1) Partner's Loan A/c, (2) Partners' Capital A/c, aur (3) Bank/Cash A/c banao.",
                "Bank A/c ka Dr. aur Cr. total bina Balance c/d ke **100% barabar** aana chahiye!",
              ],
              icaiTip:
                "Assets ke naam ek-ek line par detail mein (`To Land`, `To Stock`, `To Debtors Gross`) likhne se step-marking mein koi confusion nahin hota.",
            },
            chartId: "ch11-dissolution-chart",
          },
          {
            id: "ch11-f4-dissolution-cap-garner",
            topic: "Dissolution Capital & Garner vs Murray",
            name: "Garner vs Murray Insolvency Matrix + Partners' Capital & Loan Settlement",
            formatSpec: {
              kind: "columnar-ledger",
              entityHeader: "In the Books of M/s P, Q & R (R Insolvent — 2:2:1)",
              title: "Partners' Capital Accounts (Dissolution — Garner vs Murray Rule)",
              periodHeader: "As on Date of Dissolution (31st March, 2027)",
              subtitle:
                "Rule: (1) Solvent Partners (P & Q) Realisation Loss CASH mein laayein! (2) R ki Deficiency (₹22k) P & Q ke Pre-Dissolution Capital Ratio (3:2) mein share hogi!",
              partnerCols: ["P (Solvent)", "Q (Solvent)", "R (Insolvent)"],
              drRows: [
                {
                  date: "Bal",
                  particulars: "To Balance b/d (Insolvent Dr.)",
                  amounts: ["—", "—", "18,000"],
                },
                {
                  date: "Real",
                  particulars: "To Realisation A/c (Loss 2:2:1)",
                  amounts: ["10,000", "10,000", "5,000"],
                },
                {
                  date: "Asset",
                  particulars: "To Realisation (Stock Taken)",
                  amounts: ["—", "20,000", "—"],
                },
                {
                  date: "G vs M",
                  particulars: "To R's Capital (Deficiency 3:2)",
                  amounts: ["13,200", "8,800", "—"],
                },
                {
                  date: "Final",
                  particulars: "To Bank A/c (Final Settlement Paid ✓)",
                  amounts: ["76,800", "41,200", "—"],
                  isBalance: true,
                },
              ],
              crRows: [
                {
                  date: "Bal",
                  particulars: "By Balance b/d (Capital Ratio 3:2!)",
                  amounts: ["75,000", "50,000", "—"],
                },
                {
                  date: "Res",
                  particulars: "By General Reserve (2:2:1 → Adj Cap 9:6!)",
                  amounts: ["15,000", "10,000", "1,000"],
                },
                {
                  date: "Cash",
                  particulars: "By Bank A/c (Solvent Real. Loss Brought!)",
                  amounts: ["10,000", "10,000", "—"],
                },
                {
                  date: "G vs M",
                  particulars: "By P (3/5) & Q (2/5) Cap (R's Deficiency)",
                  amounts: ["—", "—", "22,000"],
                },
              ],
              drTotals: ["1,00,000", "80,000", "23,000"],
              crTotals: ["1,00,000", "80,000", "23,000"],
              footnote:
                "Garner vs Murray W.N.: R's Debit Deficiency = (18,000 + 5,000 − 1,000) = ₹22,000. P's Pre-Dissolution Adjusted Cap = 75k + 15k = ₹90,000; Q's = 50k + 10k = ₹60,000 ⇒ Ratio = 90:60 = **3:2**! Note: Agar P aur Q mein kisi ka **Debit** balance hota (solvent having Dr. bal), toh wo R ki deficiency share NAHIN karta!",
            },
            decoders: [
              {
                symbolOrLine: "Partner's Loan A/c Paid SEPARATELY (Sec 48)",
                fullTitle:
                  "Never Transfer Partner's Loan to Realisation or Capital (Unless Deficit)!",
                side: "Dr",
                meaning:
                  "Pehle Outsiders pay karo, phir **Partner's Loan A/c** pay karo (`Partner's Loan Dr. To Bank`), aur sabse aakhri mein Partner's Capital! Note: Agar kisi partner ka Capital Debit (negative) ho, toh firm uske Loan mein se utna set-off (Right of Set-off) rok sakti hai.",
                whyDrOrCr:
                  "Partner ka Loan Firm ke liye Liability hai (By Balance b/d Cr., To Bank A/c Dr. when paid).",
                howDerived: "Section 48(b) of Indian Partnership Act 1932.",
              },
              {
                symbolOrLine: "Fixed vs Fluctuating Capital Ratio for Garner vs Murray",
                fullTitle: "Capital Ratio Kaise Nikaalte Hain?",
                side: "Both",
                meaning:
                  "**Fixed Capital** ho toh Original Balance Sheet wali Capital (e.g. 75k : 50k) bina Reserve add kiye lo! **Fluctuating Capital** ho toh Last B/S Capital + Free Reserves − Fictitious Losses (Dissolution se just pehle ka adjusted balance) ka ratio lo!",
                whyDrOrCr:
                  "Solvent partners Realisation Loss CASH mein laate hain (`Bank Dr. To Partner's Cap`) EXCEPT jis solvent partner ka Capital already Debit ho!",
                howDerived: "Garner vs Murray (1904) English Equity Rule adopted in India.",
              },
            ],
            hinglishOrigin:
              "Dissolution with Insolvency (Garner vs Murray) CA Foundation mein students ka sabse daraawna 15-mark topic hai! Par sirf 2 steps yaad rakhne hain: Solvent partners Cash mein Realisation Loss laayenge, aur Insolvent ki deficiency Capital Ratio mein bategi — poora ledger khud-ba-khud Bank ₹0 par tally ho jaata hai!",
            whenToUse:
              "Jab Dissolution mein koi ek partner Insolvent ho aur Garner vs Murray applicable ho.",
            workedExample:
              "R deficiency = ₹22,000 shared in 3:2 → P bears ₹13,200, Q bears ₹8,800 → P ko final Bank pay ₹76,800 & Q ko ₹41,200!",
            examTrap:
              "Super Catch: Agar koi Solvent Partner Q ne **Asset (Stock ₹20,000) take over kiya**, toh usse Q ki **Garner vs Murray Capital Ratio kam NAHIN hoti** — Capital Ratio hamesha **Dissolution shuru hone se pehle** ki capital se nikalti hai!",
            workingNotesGuide: {
              title: "W.N. 2 — Calculation of Solvent Partners' Capital Ratio & Deficiency Split",
              steps: [
                "Jab koi partner insolvent ho, separate mini-table mein `Pre-Dissolution Capital + Reserves − P&L Dr.` likhkar exact ratio `90,000 : 60,000 = 3:2` derive karo.",
                "Insolvent partner ki net debit deficiency calculate karke usi ratio mein Solvent partners par distribute karo.",
              ],
              icaiTip:
                "Agar Capital balance already Fixed ho toh Current A/c balances ko Capital Ratio mein add MAT karna — sirf Fixed Capital ratio lena!",
            },
            chartId: "ch11-dissolution-chart",
          },
          {
            id: "ch10u5-f4-piecemeal-distribution",
            topic: "Piecemeal Distribution (Highest Relative Capital Method)",
            name: "Piecemeal Distribution Working Table (Surplus Capital / Proportionate Capital)",
            formatSpec: {
              kind: "matrix",
              entityHeader: "Working Note · Piecemeal Distribution (M/s A, B, C — PSR 3:2:1)",
              title: "Statement of Surplus (Excess) Capital — Highest Relative Capital Method",
              periodHeader: "Adjusted Capitals: A ₹90,000 | B ₹80,000 | C ₹50,000",
              subtitle:
                "Assets dheere-dheere bikte hain! Outsiders & Partner Loan chukane ke baad kis partner ko PEHLE cash mile? Sabse zyada Surplus Capital wale ko!",
              headers: ["Step / Calculation", "A (Share 3)", "B (Share 2)", "C (Share 1)"],
              rows: [
                ["1. Adjusted Capitals (After Reserves − Losses)", "₹90,000", "₹80,000", "₹50,000"],
                [
                  "2. Divide Capital by PSR (`Cap ÷ Share`)",
                  "90,000 ÷ 3 = ₹30,000 (MIN ✓)",
                  "80,000 ÷ 2 = ₹40,000",
                  "50,000 ÷ 1 = ₹50,000",
                ],
                [
                  "3. Proportionate Capital Taking ₹30,000 as Base (× PSR)",
                  "30k × 3 = ₹90,000",
                  "30k × 2 = ₹60,000",
                  "30k × 1 = ₹30,000",
                ],
                ["4. First Surplus Capital (`Step 1 − Step 3`)", "NIL", "₹20,000", "₹20,000"],
                [
                  "5. Round 2 Base for B & C (`Cap ÷ Share` on Surplus)",
                  "—",
                  "20k ÷ 2 = ₹10,000 (MIN ✓)",
                  "20k ÷ 1 = ₹20,000",
                ],
                [
                  "6. Absolute Surplus Paid FIRST (`Step 4 − Round 2 Base`)",
                  "—",
                  "NIL",
                  "**1st Pay: ₹10,000 to C!**",
                ],
                [
                  "Order of Partner Cash Payout ✓",
                  "3rd: All in PSR (3:2:1)",
                  "2nd: ₹30,000 to B & C (2:1)",
                  "1st: ₹10,000 to C ONLY",
                ],
              ],
            },
            decoders: [
              {
                symbolOrLine: "Smallest Capital-per-Share = Base Partner!",
                fullTitle: "Why Highest Relative Capital Pays Surplus First",
                side: "Both",
                meaning:
                  "C ke paas 1 share ke liye ₹50,000 hain jabki A ke paas 1 share ke hisab se sirf ₹30,000 (`90k/3`) hain! Agar cash khatam ho gaya toh A ko kam loss hoga aur C ka zyada paisa doob jaayega — isliye pehle C ko ₹10k dekar `20k:20k` (2:1) balance laate hain, phir B & C ko ₹30k dekar teeno ko `90:60:30 = 3:2:1` par le aate hain!",
                whyDrOrCr:
                  "Jab teeno ki capitals exact PSR (3:2:1) mein aa jaati hain, uske baad har agla ₹1 seedhe 3:2:1 mein bant-ta hai!",
                howDerived: "Proportionate Equity Loss-Sharing Protection Rule.",
              },
            ],
            hinglishOrigin:
              "Piecemeal Distribution mein agar sabhi assets ek din mein na bikein aur installments mein cash aaye, toh Highest Relative Capital Method ensure karta hai ki kisi bhi point par unpaid loss automatic Profit Sharing Ratio mein rahe!",
            whenToUse:
              "Piecemeal Distribution questions (Highest Relative Capital ya Maximum Loss Method).",
            workedExample:
              "C ko pehle ₹10,000 do → fir B & C ko 2:1 mein ₹30,000 (B ₹20k, C ₹10k) do → fir bacha har rupaya A:B:C mein 3:2:1 mein baanto!",
            examTrap:
              "Maximum Loss Method mein har cash installment par maan lete hain ki baki saare assets `₹0` bikenge (Maximum Possible Loss = Total Unpaid Cap − Cash Available) aur loss ko PSR mein baantkar cash pay karte hain!",
            workingNotesGuide: {
              title:
                "Payment Order: 1. Realisation Exp → 2. Outsiders → 3. Partner Loan → 4. Surplus Cap",
              steps: [
                "Statement of Surplus Capital alag W.N. mein banakar 1st, 2nd & Final Payment rounds lock karo.",
                "Main Cash Distribution Statement mein pehle Realisation Expense Reserve/Provision alag rakhkar Creditors aur Partner Loan poora chukana!",
              ],
              icaiTip:
                "Agar Partner Loan + Capital dono ho toh Partner Loan POORA pay hone ke baad hi Capital distribution shuru hota hai!",
            },
            chartId: "ch11-dissolution-chart",
          },
          {
            id: "ch11-f6-llp-statements",
            topic: "LLP Act 2008 Financial Statements (Form 8 & 11)",
            name: "LLP Statement of Assets & Liabilities + Income & Expenditure (Form 8 Structure)",
            formatSpec: {
              kind: "matrix",
              entityHeader: "In the Books of M/s Verve Advisory LLP (LLP Act, 2008)",
              title: "LLP Statutory Financial Statements & Compliance Matrix (2027)",
              periodHeader: "Financial Year ended 31st March, 2027",
              subtitle:
                "ICAI New Scheme Syllabus: LLP ko Balance Sheet ki jagah Form 8 Part A (Statement of Assets & Liabilities) aur I&E file karna hota hai!",
              headers: [
                "LLP Statutory Requirement",
                "Form / Rule / Threshold",
                "Key Contents & Accounting Treatment",
                "Due Date / Exam Note",
              ],
              rows: [
                [
                  "1. Form 8: Statement of Account & Solvency",
                  "Rule 24 · Signed by 2 Designated Partners",
                  "Part A: Statement of Solvency | Part B: Statement of Assets & Liabilities (Partners' Contribution + Reserves + Liabilities vs Fixed + Current Assets) & Income & Expenditure",
                  "Within 30 days from end of 6 months of FY = **30th October**!",
                ],
                [
                  "2. Form 11: Annual Return of LLP",
                  "Sec 35 · Mandatory even if ZERO business!",
                  "Details of all Partners, Contributions, Designated Partners & any penalties/compounding",
                  "Within 60 days of closure of FY = **30th May**!",
                ],
                [
                  "3. Statutory Audit Limit (LLP Rules)",
                  "Rule 24(8) Exemption Threshold",
                  "Audit MANDATORY ONLY IF: Turnover > **₹40 Lakhs** OR Partners' Total Contribution > **₹25 Lakhs**",
                  "If BOTH <= limit, Audit is optional (unless partners opt)",
                ],
                [
                  "4. Basis & Preservation of Books",
                  "Sec 34 · Cash OR Accrual",
                  "Double Entry System mandatory; Books preserved for **8 Years** from date made",
                  "Traditional Firm max partners = 50; LLP = Min 2, **No Max Limit**!",
                ],
              ],
            },
            decoders: [
              {
                symbolOrLine: "Partner's Contribution (Not 'Share Capital')",
                fullTitle: "LLP Balance Sheet Terminology",
                side: "Cr",
                meaning:
                  "Form 8 ke Statement of Assets & Liabilities mein Equity ki jagah **Contribution Received** + **Reserves & Surplus** + **Secured/Unsecured Loans** + **Current Liabilities** aate hain.",
                whyDrOrCr:
                  "Partners' Remuneration & Interest on Contribution LLP Agreement ke hisab se I&E / P&L Appropriation mein charge hote hain.",
                howDerived: "LLP Act, 2008 Sections 23, 34, 35 & LLP Rules 2009 Form 8/11.",
              },
            ],
            hinglishOrigin:
              "ICAI New Scheme 2027 mein Partnership module ke saath LLP Act 2008 accounting basics aur Form 8 / Form 11 statutory requirements specifically jode gaye hain — 4–5 marks ke theory/practical questions seedhe is matrix se aate hain!",
            whenToUse: "Har LLP theory, True/False, aur LLP Statement presentation question mein.",
            workedExample:
              "ABC LLP Turnover = ₹38 Lakhs, Total Partner Contribution = ₹30 Lakhs → Kya Audit compulsory hai? **YES!** Kyunki 'OR' condition hai — Contribution ₹25L cross kar gaya!",
            examTrap:
              "Rule 24(8) mein **OR** shabd hai, AND nahin! Turnover ₹40L se kam ho par Contribution ₹25L se zyada ho tab bhi Statutory Audit mandatory hai!",
            workingNotesGuide: {
              title: "Cite Exact Thresholds: Turnover > ₹40L OR Contribution > ₹25L",
              steps: [
                "Jab LLP Audit applicability ya Form 8/11 due dates puchhi jaayein, statutory Rule aur Section number quote karo.",
                "Answer mein `Rule 24(8) of LLP Rules, 2009`, `Form 8 (30 Oct)`, aur `Form 11 (30 May)` highlight karo.",
              ],
              icaiTip:
                "True/False mein agar likha ho 'LLP can maintain accounts on Single Entry basis' → **FALSE!** Double Entry mandatory hai (Cash ya Accrual basis option hai).",
            },
            chartId: "ch11-dissolution-chart",
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules & Shortcuts",
        items: [
          {
            id: "ch11-r3-realisation-garner",
            title: "Dissolution Sec 48 Payment Priority + Garner vs Murray 3-Step Rule",
            mode: "golden-rule",
            timeSaved: "Saves 10–15 Marks",
            problemType: "Firm Dissolve ho aur Assets kam padein ya koi Partner Insolvent ho jaaye",
            ruleChain: [
              "1. Realisation Expenses",
              "2. Outsider Debts (Secured → Unsecured Creditors/Loan)",
              "3. Partner's Loan A/c (Rateably if shortage)",
              "4. Partner's Capital (+ Garner vs Murray if Insolvent!)",
            ],
            stepByStep: [
              "Step 1 (Sec 48 Order): Sabse pehle Realisation expenses → phir Outsider Liabilities (Bank Loan, Creditors, Wife's Loan!) → phir **Partner's Own Loan** → aakhir mein Partners' Capital pay hota hai.",
              "Step 2 (Garner vs Murray Trigger): Agar kisi partner ka Capital final account Debit (negative) ho aur wo insolvent ho kar paisa na la sake, toh:",
              "  (a) Sabhi Solvent Partners (jinka Credit capital balance ho) apna-apna **Realisation Loss CASH mein** firm mein jama karenge (`By Bank A/c`)!",
              "  (b) Insolvent partner ki net Debit deficiency ko **Solvent Partners apne Pre-Dissolution Capital Ratio** (Fixed Capital, ya Adjusted Capital BEFORE Realisation) mein bear karenge!",
            ],
            workedExample:
              "Solvent P (Cap ₹90k) & Q (Cap ₹60k) vs Insolvent R (Deficiency ₹22k). Ratio = 90:60 = 3:2 ⇒ P absorbs ₹13,200, Q absorbs ₹8,800!",
            pitfallWarning:
              "Agar kisi Solvent partner ka pehle se hi **Debit Capital Balance** ho (e.g. heavy Drawings), toh wo Realisation Loss cash mein bhi NAHIN layega aur Insolvent ki deficiency bhi share NAHIN karega!",
            chartId: "ch11-dissolution-chart",
          },
          {
            id: "ch10u5-r2-piecemeal-steps",
            title: "Piecemeal Distribution (Surplus Cap vs Max Loss) & Bank ₹0 Tally Check",
            mode: "working-shortcut",
            timeSaved: "Zero Ledger Errors",
            problemType: "Installment realizations ya Dissolution Bank Tally verification",
            ruleChain: [
              "Cash Available = Op Cash + Installment Realised − Realisation Exp Reserve",
              "Pay Creditors (Pro-rata if short) → Pay Partner Loans → Pay Capital",
              "Final Bank A/c Dr. Total === Bank A/c Cr. Total (ZERO Balance c/d!)",
            ],
            stepByStep: [
              "Piecemeal Distribution mein agar multiple creditors (e.g. Bank Loan ₹40k Secured on Building + Unsecured Creditors ₹60k) hon, toh Building bikne par pehle Secured Bank Loan ko pay karo!",
              "Partner Loan aur Creditors sab chukne ke baad hi Surplus Capital payout table shuru karo.",
              "Normal Dissolution mein Bank A/c banate waqt Opening Cash + Assets Realised + Solvent Cash Brought = Creditors Paid + Exp + Partner Loan + Final Capitals Paid (100% tally!).",
            ],
            workedExample:
              "Creditors ₹50k, Partner A Loan ₹20k. First realization = ₹55k (after ₹5k exp) ⇒ Pay ₹50k Creditors fully + ₹5k towards A's Loan (₹15k Loan stays pending until next cash!).",
            pitfallWarning:
              "Unrecorded Asset ya Unrecorded Liability ki entries seedhe Realisation mein (`By Bank` / `To Bank`) hoti hain — unhe pehle Realisation mein Transfer nahin karte!",
          },
          {
            id: "ch11-r4-confuse-mat-hona",
            title:
              "Confuse Mat Hona (Unit 10.5 Dissolution & LLP Traps): Gross Debtors/PDD, Silent Liability 100%, Creditor Takeover & LLP Audit OR",
            mode: "golden-rule",
            timeSaved: "Saves 8–12 Marks",
            problemType:
              "Realisation PDD, Silent Asset vs Liability, Creditor Asset Takeover, Garner Debit Cap & LLP Audit OR limit",
            ruleChain: [
              "Gross Debtors Dr. & PDD Cr. (NEVER Pay PDD!)",
              "Silent Asset = ₹0 Realised | Silent Outsider Liability = 100% Paid!",
              "Creditor Takes Asset in Full Settlement = NO ENTRY!",
              "LLP Audit Mandatory If Turnover > ₹40L OR Contribution > ₹25L!",
            ],
            stepByStep: [
              "Trap 1 (Gross Debtors & PDD): Balance Sheet mein `Debtors 50,000 Less PDD 5,000 = 45,000` ho toh Realisation Dr. ₹50k aur Cr. ₹5k likho! PDD ke liye `To Bank` kabhi mat karna!",
              "Trap 2 (Silent Asset vs Silent Outsider Liability): Tangible/Intangible Asset (e.g. Goodwill/Furniture) ke bikne par question silent = **₹0**; Outsider Liability (Creditors/Bills Payable) par silent = **100% Book Value PAID (`To Bank`)**!",
              "Trap 3 (Creditor Takeover & 4 Exp Cases): Creditor full settlement mein asset le jaaye = **NO ENTRY**! Realisation Exp Partner bear & Partner pay = **NO ENTRY**!",
              "Trap 4 (Partner Wife Loan vs Own Loan): **Wife's Loan** = Outsider Liability (Realisation Cr.); **Partner's Own Loan** = Separate Loan A/c (Sec 48 Step 3)!",
              "Trap 5 (Garner Debit Balance & LLP): Solvent partner with Debit Cap brings NO Cash & bears NO deficiency! LLP mein **No Maximum Partner Limit** aur Audit trigger **`OR`** condition par hai!",
            ],
            workedExample:
              "ABC LLP Turnover = ₹32 Lakhs, Contribution = ₹28 Lakhs → Audit **COMPULSORY** (Contribution > ₹25L crossed!). Garner vs Murray mein Q took Stock ₹20k: Q's Capital Ratio pre-dissolution balance par hi rehti hai!",
            pitfallWarning:
              "Agar question mein likha ho `'Building was mortgaged against Bank Loan ₹1L and Creditors took over Building'` — sirf **Net balance** cash entry mein check karo (Asset takeover settlement pehle adjust karke)!",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory & True/False",
        items: [
          {
            id: "ch11-t1-llp-vs-partnership",
            topic:
              "LLP (Limited Liability Partnership Act, 2008) vs Traditional Partnership (1932)",
            hinglishExplanation:
              "ICAI New Scheme mein LLP accounting aur theory shaamil hai! LLP dono ka best mix hai: Company jaisi **Separate Legal Entity & Limited Liability** (partners ke ghar ki property safe!), par Partnership jaisi flexible internal agreement. LLP mein kam se kam **2 Designated Partners** (ek resident in India) zaroori hain.",
            englishDefinition:
              "A Limited Liability Partnership (LLP) is a body corporate formed and incorporated under the LLP Act, 2008, which is a legal entity separate from that of its partners and has perpetual succession with limited liability of partners.",
            keywords: [
              "body corporate",
              "LLP Act, 2008",
              "separate from that of its partners",
              "perpetual succession",
              "limited liability",
            ],
            propertiesOrRules: [
              {
                label: "Max Partners",
                text: "Traditional Partnership: Max 50 partners (Companies Act Sec 464). LLP: Minimum 2, **NO Maximum limit**!",
              },
              {
                label: "Books & Audit",
                text: "LLP can keep books on Cash or Accrual basis (Double Entry mandatory!); Audit compulsory only if Turnover > ₹40 Lakhs OR Contribution > ₹25 Lakhs.",
              },
              {
                label: "Garner vs Murray",
                text: "Insolvency of a partner at Dissolution: Solvent partners bring their Realisation loss in Cash, and share insolvent partner's capital deficiency in their **Capital Ratio** (Fixed Cap, or Adjusted Cap before realisation!).",
              },
            ],
            exceptionsOrTraps: [
              "True/False Trap: 'An LLP can maintain its books of accounts on Single Entry system' → FALSE! Section 34 requires Double Entry System (Cash or Accrual basis option).",
              "True/False Trap: 'In an LLP, maximum number of partners allowed is 50' → FALSE! There is NO maximum limit on partners in an LLP (limit of 50 applies to regular Partnership firms).",
            ],
            exceptionKeywords: ["Double Entry", "NO maximum limit"],
            example: "LLP with Turnover ₹55 Lakhs → Statutory Audit is mandatory under LLP Rules!",
            chartId: "ch11-dissolution-chart",
          },
          {
            id: "ch11-t2-dissolution-sec48",
            topic: "Dissolution of Partnership vs Dissolution of Firm (Sec 39 & Sec 48)",
            hinglishExplanation:
              "Admission/Retirement/Death mein sirf purana agreement khatam hota hai aur business chalta rehta hai — yeh **Dissolution of Partnership** hai. Jab poore firm ka business hi band hokar saare assets bik jaayein aur sab partners ke beech rishta khatam ho jaaye — wo **Dissolution of Firm (Sec 39)** hai!",
            englishDefinition:
              "The dissolution of partnership between all the partners of a firm is called the dissolution of the firm (Section 39, Indian Partnership Act, 1932), wherein the business stops, assets are realised, liabilities are paid off in Section 48 priority, and accounts are finally settled.",
            keywords: [
              "dissolution of the firm",
              "Section 39",
              "Section 48",
              "assets are realised",
              "finally settled",
            ],
            propertiesOrRules: [
              {
                label: "Court Closure",
                text: "Realisation A/c closes ALL non-cash assets and outsider liabilities at Book Value forever.",
              },
              {
                label: "Wife/Relative Loan",
                text: "Partner's Wife/Relative Loan is an OUTSIDER Liability (transferred to Realisation Cr.), settled before Partner's Own Loan!",
              },
              {
                label: "Silent Liability",
                text: "If question is silent on payment of an Outsider Liability, assume 100% Book Value PAID in cash (`To Bank`).",
              },
            ],
            exceptionsOrTraps: [
              "True/False Trap: 'At the time of dissolution, Partner's Loan to the firm is transferred to the Credit of Realisation Account' → FALSE! Partner's Loan is an internal/quasi liability settled in a separate Partner's Loan A/c after outsiders and before Partner's Capital.",
              "True/False Trap: 'In case a creditor accepts an asset in full settlement of his dues, Realisation A/c is debited with the difference' → FALSE! No entry is required when a creditor takes over a transferred asset in full settlement.",
            ],
            exceptionKeywords: ["Partner's Loan", "No entry"],
            example:
              "Creditors ₹50,000 took Machinery (BV ₹45,000) in full settlement → NO ENTRY in Realisation A/c!",
            chartId: "ch11-dissolution-chart",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "Realisation Expenses: Firm Bears & Partner Pays",
            aMeans:
              "Kharcha Firm ka hai par cash Partner ne diya → `Realisation A/c Dr. To Partner's Capital A/c`.",
            b: "Realisation Expenses: Partner Bears & Partner Pays",
            bMeans:
              "Partner ne commission/lump-sum par kharcha khud uthane ka contract liya aur khud pay kiya → **NO ENTRY**!",
            whyDifferent:
              "Firm ka Realisation A/c sirf tab Debit hota hai jab kharcha Firm ke hisse ka ho; agar Partner ke hisse ka kharcha Firm pay kar de, toh `Partner's Capital Dr. To Bank` hota hai!",
            examTip:
              "4 cases ke liye hamesha do sawal poochho: (1) Who BORNE it? (Debit side) aur (2) Who PAID it? (Credit side)!",
          },
          {
            a: "Silent Asset on Dissolution",
            aMeans:
              "Agar asset (e.g. Patents, Goodwill, Old Typewriter) ki sale value question mein na di ho → Realised = **₹0 (Nil)**.",
            b: "Silent Outsider Liability on Dissolution",
            bMeans:
              "Agar Creditors/Outstanding Expense ke payment par question silent ho → **100% Book Value PAID** (`Realisation Dr. To Bank`)!",
            whyDifferent:
              "Prudence ke mutabik asset bechkar cash mile ya na mile assume nahin karte, par outsiders ka karz chukaye bina firm band nahin ho sakti!",
            examTip: "Creditors taking over asset in full settlement = NO Entry!",
          },
          {
            a: "Garner vs Murray: Fixed Capital Ratio",
            aMeans:
              "Reserves & P&L add/subtract NAHIN hote — Original Fixed Capital ratio (e.g. 75k:50k) lagti hai!",
            b: "Garner vs Murray: Fluctuating Capital Ratio",
            bMeans:
              "Pre-Dissolution Capital + Free Reserves − Fictitious Losses (before Realisation!) ki ratio lagti hai!",
            whyDifferent:
              "Fixed Capital method mein Reserves Current A/c mein jaate hain, Fixed Capital account untouched rehta hai!",
            examTip:
              "Asset take over by Solvent Partner during dissolution never reduces his Garner ratio!",
          },
          {
            a: "Traditional Partnership (1932 Act)",
            aMeans:
              "Max 50 Partners, Unlimited Personal Liability, No Form 8/11 filing, No Audit Threshold by turnover alone.",
            b: "LLP (2008 Act)",
            bMeans:
              "Min 2, NO Max Partners, Limited Liability, Form 8 (30 Oct) & Form 11 (30 May), Audit if TO > ₹40L OR Contrib > ₹25L!",
            whyDifferent:
              "LLP is a Separate Legal Body Corporate whereas Traditional Partnership has no separate legal existence from partners!",
            examTip: "LLP Audit threshold mein `OR` rule yaad rakhna!",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Examples & Practice",
        items: [
          {
            id: "ch11-ex2-dissolution-realisation",
            topic: "Dissolution Realisation Profit/Loss",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "On dissolution of firm P & Q (equal partners): Sundry Assets transferred to Realisation ₹2,40,000; Creditors transferred ₹60,000. Assets realised ₹2,10,000. Creditors accepted ₹56,000 in full settlement. Realisation expenses ₹4,000 paid by P. Find Realisation Profit or Loss.",
            options: [
              "Realisation Loss ₹30,000 (₹15,000 each)",
              "Realisation Loss ₹26,000 (₹13,000 each)",
              "Realisation Profit ₹30,000",
              "Realisation Loss ₹34,000",
            ],
            correctIndex: 0,
            workingSteps: [
              "Realisation Dr. side: Assets ₹2,40,000 + Bank (Creditors Paid) ₹56,000 + P's Capital (Expenses paid by P) ₹4,000 = Total Dr. ₹3,00,000.",
              "Realisation Cr. side: Creditors ₹60,000 + Bank (Assets Realised) ₹2,10,000 = Total Cr. ₹2,70,000.",
              "Loss = Dr. ₹3,00,000 − Cr. ₹2,70,000 = **₹30,000 Loss** (P ₹15,000, Q ₹15,000)!",
            ],
            hinglishExplanation:
              "Sahi jawab **Loss ₹30,000**! Realisation expenses P ne pay kiye toh `Realisation Dr. To P's Capital ₹4,000` (Bank nahin P's Capital Cr. hota hai!).",
          },
          {
            id: "ch11-ex5-garner-murray",
            topic: "Garner vs Murray Insolvency Deficiency Share",
            difficulty: "Tricky",
            questionType: "Practical Problem",
            question:
              "P, Q and R (PSR 2:2:1) dissolve their firm. Fixed Capitals: P ₹1,20,000; Q ₹80,000; R ₹4,000 (General Reserve ₹20,000). Realisation Loss = ₹50,000. R became completely insolvent and nothing was recovered from his estate. Applying Garner vs Murray, how much of R's deficiency is borne by P and Q?",
            options: [
              "R's Deficiency ₹2,000 → P bears ₹1,200; Q bears ₹800 (Fixed Capital Ratio 3:2)",
              "R's Deficiency ₹2,000 → P bears ₹1,000; Q bears ₹1,000 (PSR 1:1)",
              "R's Deficiency ₹6,000 → P bears ₹3,600; Q bears ₹2,400",
              "R's Deficiency ₹2,000 → P bears ₹1,182; Q bears ₹818 (Adjusted Capital Ratio)",
            ],
            correctIndex: 0,
            workingSteps: [
              "Step 1: R's Adjusted Capital before insolvency = Fixed Cap ₹4,000 + Share of General Reserve (1/5 of ₹20,000 = ₹4,000) = ₹8,000 Credit.",
              "Step 2: Less R's Share of Realisation Loss = 1/5 of ₹50,000 = ₹10,000 Debit ⇒ R's Net Debit Deficiency = ₹10,000 − ₹8,000 = **₹2,000**!",
              "Step 3: Capitals are **FIXED**! Under Garner vs Murray, when capitals are fixed, General Reserve is NOT added for computing the Capital Ratio → Ratio = P ₹1,20,000 : Q ₹80,000 = **3:2**!",
              "Step 4: P bears 3/5 of ₹2,000 = **₹1,200**; Q bears 2/5 of ₹2,000 = **₹800** (and P & Q bring ₹20,000 each in Cash for Realisation Loss!).",
            ],
            hinglishExplanation:
              "Option (A) **P ₹1,200; Q ₹800** bilkul sahi hai! Super ICAI catch: Jab Fixed Capital di ho, toh General Reserve Partners ke Current/Capital mein settle zaroor hota hai R ki deficiency nikaalne ke liye, par **Solvent Partners ka sharing ratio sirf Fixed Capital (1,20,000 : 80,000 = 3:2)** hi rehta hai!",
            calcHint: "( 50000 ÷ 5 - 4000 - 4000 ) × 3 ÷ 5 =",
          },
          {
            id: "ch10u5-ex3-creditor-takeover-silent",
            topic: "Dissolution Silent Liability & Creditor Asset Takeover",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "On Dissolution, Debtors ₹40,000 (PDD ₹4,000), Furniture ₹15,000 (silent on realisation), Creditors ₹50,000, Bills Payable ₹10,000 (silent on payment). Debtors realised ₹34,000 and Creditors took over Stock (BV ₹45,000) in FULL settlement. Total cash outflow for Liabilities (`To Bank`) is:",
            options: [
              "₹10,000 (Only Bills Payable paid at 100%; Creditors = NO Entry; PDD = ₹0)",
              "₹60,000 (Both Creditors and Bills Payable paid)",
              "₹14,000 (Bills Payable + PDD ₹4,000)",
              "₹5,000 (Creditors balance ₹5,000 + Bills Payable)",
            ],
            correctIndex: 0,
            workingSteps: [
              "1. Provision for Doubtful Debts (`₹4,000`) is a contra-asset reserve transferred to Realisation Cr. — it is NEVER paid in cash!",
              "2. Creditors (`₹50,000`) took over Stock (`₹45,000`) in **FULL settlement** → **NO ENTRY** (zero cash paid!).",
              "3. Bills Payable (`₹10,000`) is a **Silent Outsider Liability** → must be **100% PAID (`To Bank ₹10,000`)**!",
              "4. Furniture (Silent Asset) = ₹0 realised (not a cash outflow).",
            ],
            hinglishExplanation:
              "Option (A) **₹10,000** sahi hai! Silent Outsider Liability 100% pay hoti hai, par full settlement mein asset lene wale Creditor par ZERO cash lagta hai!",
          },
          {
            id: "ch10u5-ex4-llp-audit-forms",
            topic: "LLP Statutory Audit Limit & Forms (ICAI New Scheme)",
            difficulty: "Basic",
            questionType: "True / False (ICAI Q1)",
            question:
              "Veritas LLP has Annual Turnover of ₹34 Lakhs and Total Partners' Contribution of ₹28 Lakhs. State whether Statutory Audit is mandatory and which form is due by 30th October.",
            options: [
              "Audit IS Mandatory (Contribution > ₹25L triggers Rule 24(8) 'OR' rule); Form 8 (Statement of Account & Solvency) is due by 30th October.",
              "Audit is NOT Mandatory (since Turnover is below ₹40L); Form 11 is due by 30th October.",
            ],
            correctIndex: 0,
            workingSteps: [
              "Rule 24(8) of LLP Rules, 2009: Audit is mandatory if Turnover > ₹40 Lakhs **OR** Partners' Total Contribution > ₹25 Lakhs.",
              "Here Turnover (₹34L) is below ₹40L, BUT Contribution (₹28L) exceeds ₹25L ⇒ **Audit is MANDATORY!**",
              "Due Dates: **Form 11** (Annual Return) = **30th May**; **Form 8** (Statement of Account & Solvency) = **30th October**.",
            ],
            hinglishExplanation:
              "Option (A) bilkul sahi hai! Rule 24(8) mein **OR** hai — Turnover aur Contribution mein se koi EK bhi limit paar kar jaaye toh Audit compulsory hai!",
          },
        ],
      },
    ],
  },
];
