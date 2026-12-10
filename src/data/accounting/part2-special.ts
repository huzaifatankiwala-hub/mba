import type { StudyChapter } from "@/data/accounting-types";

export const part2SpecialChapters: StudyChapter[] = [
  {
    id: "ch7u1-final-accounts-trading",
    badge: "7.1",
    group: "final",
    moduleLabel: "Ch 7 · Unit 1 · Trading & Services",
    title: "Final Accounts of Non-Manufacturing Entities (Trading, P&L, B/S & 18+ Adjustments)",
    marksWeightage: "15–20 Marks (Super High-Yield!)",
    updateNote:
      "Jan / May / Sept 2027 ICAI 20-Marker: Trading & P&L + Balance Sheet (without To/By or Dr/Cr), 4-Step Debtors Waterfall (Approval → Further BD → New Prov → Discount), Hidden Loan/FD/Prepaid dates, Manager Commission & Complete 18+ Adjustments Master Checklist!",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "ch8-final-accounts-flow",
    diagramIds: ["ch8-final-accounts-flow"],
    workingNotesBlueprint: {
      title: "ICAI Working Notes & Step-Marks Blueprint (Ch 7.1 · Non-Mfg Final Accounts)",
      subtitle:
        "20-mark Final Accounts question mein examiner Trading/P&L/B/S ke clean figures dekhta hai — par Bad Debts/Provision cascade, Hidden Interest, Manager Commission, Reserve on Creditors, aur Sale on Approval sab `(W.N. 1, 2, 3...)` tag ke saath niche alag prove hone chahiye!",
      items: [
        {
          wnLabel: "W.N. 1 · Debtors Waterfall",
          topic: "Approval → Further BD → New Prov → Discount on Debtors",
          howToMake:
            "Exact sequential calculation dikhao aur P&L net Bad Debts line `Bad Debts + Further BD + New Prov − Old Prov` derive karo.",
          icaiPreference:
            "Inner column mein poora sequence likhne aur B/S Assets mein net Debtors dikhane par full marks milte hain.",
        },
        {
          wnLabel: "W.N. 2 · Hidden Dates Check",
          topic: "10% Bank Loan / 8% Investments / Prepaid Ins. Months",
          howToMake:
            "Trial Balance mein brackets ke dates check karo (`Loan taken 1 Oct` = 6 months interest; `Insurance till 30 June` = 3 months Prepaid!).",
          icaiPreference:
            "Hidden interest ko bina kahe P&L + B/S dono mein adjust karna topper habit hai.",
        },
        {
          wnLabel: "W.N. 3 · Manager Commission",
          topic: "Before vs After Charging Such Commission",
          howToMake:
            "Saari adjustments complete hone par `NP before Commission` nikaalkar `× R/(100+R)` (for After Charging) dikhao aur B/S Outstanding Liability mein daalo.",
          icaiPreference:
            "Trading & P&L mein 'For the year ended 31st March, 2027' aur Balance Sheet mein 'As at 31st March, 2027' (bina To/By aur bina Dr./Cr. ke!) likho.",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Formats & Dr/Cr Logic",
        items: [
          {
            id: "ch8-f1-trading-pl",
            topic: "Trading & Profit & Loss Account",
            name: "Trading & P&L T-Format: Direct vs Indirect & Kyu Dr / Kyu Cr?",
            formatSpec: {
              kind: "t-statement",
              entityHeader: "In the Books of M/s Aarav Enterprises",
              title: "Trading & Profit and Loss Account",
              periodHeader: "For the year ended 31st March, 2027",
              subtitle:
                "Nominal Account: All Expenses/Losses on Dr. (Left) | All Incomes/Gains on Cr. (Right)",
              leftHeading: "Particulars",
              rightHeading: "Particulars",
              leftRows: [
                { particulars: "To Opening Stock", outer: "50,000" },
                { particulars: "To Purchases", inner: "3,10,000", outer: "" },
                {
                  particulars: "Less: Returns & Free Samples / Drawings",
                  inner: "(20,000)",
                  outer: "2,90,000",
                  indent: 1,
                },
                { particulars: "To Wages & Carriage Inward", outer: "40,000" },
                {
                  particulars: "To Gross Profit c/d (→ P&L Cr.)",
                  outer: "1,70,000",
                  isBold: true,
                },
                { particulars: "Total (Trading A/c)", outer: "5,50,000", isTotal: true },
                { particulars: "Profit & Loss A/c Section", outer: "", isSection: true },
                { particulars: "To Salaries", inner: "60,000", outer: "" },
                {
                  particulars: "Add: Outstanding Salaries",
                  inner: "5,000",
                  outer: "65,000",
                  indent: 1,
                },
                {
                  particulars: "To Bad Debts + Further BD + New Prov.",
                  inner: "14,000",
                  outer: "",
                },
                {
                  particulars: "Less: Old Provision (from TB)",
                  inner: "(6,000)",
                  outer: "8,000",
                  indent: 1,
                },
                {
                  particulars: "To Depreciation, Advt (Samples) & Carriage Outward",
                  outer: "22,000",
                },
                {
                  particulars: "To Net Profit (→ Capital A/c)",
                  outer: "85,000",
                  isBold: true,
                },
                { particulars: "Total (Profit & Loss A/c)", outer: "1,80,000", isTotal: true },
              ],
              rightRows: [
                { particulars: "By Sales", inner: "4,50,000", outer: "" },
                {
                  particulars: "Less: Sales Return & Unapproved Sale (SP)",
                  inner: "(20,000)",
                  outer: "4,30,000",
                  indent: 1,
                },
                { particulars: "By Abnormal Loss of Goods by Fire", outer: "15,000" },
                {
                  particulars: "By Closing Stock (incl. Approval Goods at Cost)",
                  outer: "1,05,000",
                },
                { particulars: "", outer: "" },
                { particulars: "Total (Trading A/c)", outer: "5,50,000", isTotal: true },
                { particulars: "Profit & Loss A/c Section", outer: "", isSection: true },
                { particulars: "By Gross Profit b/d", outer: "1,70,000", isBold: true },
                { particulars: "By Discount Received & Reserve on Creditors", outer: "10,000" },
                { particulars: "", outer: "" },
                { particulars: "", outer: "" },
                { particulars: "", outer: "" },
                { particulars: "", outer: "" },
                { particulars: "Total (Profit & Loss A/c)", outer: "1,80,000", isTotal: true },
              ],
            },
            decoders: [
              {
                symbolOrLine: "Closing Stock & Abnormal Loss on Trading Cr.",
                fullTitle: "Why Credit Side? (Cost Removal Logic!)",
                side: "Cr",
                meaning:
                  "Purchases Dr. side mein 100% maal likha gaya tha. Par jo maal bika hi nahin (Closing Stock) ya aag mein jal gaya (Abnormal Loss) ya free baanta gaya, uski Cost Trading Cr. par dikhakar (ya Purchases se minus karke) hatate hain taaki sirf SOLD goods ka Gross Profit nikle!",
                whyDrOrCr:
                  "Trading A/c `Cost of Goods SOLD` vs `Sales` compare karta hai — unsold/lost goods ki cost minus karne ke liye Credit!",
                howDerived:
                  "GP = Sales − (Op Stock + Net Purchases + Direct Exp − Cl Stock − Abnormal Loss).",
              },
              {
                symbolOrLine: "Carriage Inward vs Carriage Outward",
                fullTitle: "Trading Dr. vs P&L Dr.",
                side: "Dr",
                meaning:
                  "Carriage Inward = Maal factory/dukaan tak laane ka bhada (Direct → Trading Dr.). Carriage Outward = Customer ko becha maal bhejne ka bhada (Selling → P&L Dr.).",
                whyDrOrCr:
                  "Dono kharche hain (Dr.), par Gross Profit sirf factory/purchase cost ke baad nikalta hai!",
                howDerived:
                  "Wages & Salaries = Trading; Salaries & Wages = P&L (Pehla word decide karta hai!).",
              },
            ],
            hinglishOrigin:
              "Trading A/c dikhata hai 'Sirf kharidne-bechne mein kitna Gross margin kamaya', aur P&L A/c dikhata hai 'Office rent, salary, depreciation aur adjustments ke baad owner ke haath mein asli Net Profit kitna bacha'!",
            whenToUse:
              "Har 15–20 mark Non-Manufacturing Final Accounts question mein (Trading + P&L ek saath combined format mein).",
            workedExample:
              "Trading Cr. total ₹5,50,000 − Dr. ₹3,80,000 = GP ₹1,70,000 → P&L Cr. par 'By GP b/d' bankar ₹10,000 other income ke saath ₹1,80,000 banata hai → Net Profit ₹85,000!",
            examTrap:
              "Trial Balance mein `Adjusted Purchases` diya ho toh Opening Stock Trading mein NAHIN aata aur Closing Stock Trading Cr. mein NAHIN aata (Closing Stock sirf Balance Sheet Asset mein jaata hai!).",
            workingNotesGuide: {
              title: "P&L Bad Debts Inner-Column Reconciliation + W.N. Cross-Ref",
              steps: [
                "Har Trading & P&L question mein Bad Debts + Further BD + New Prov − Old Prov ko P&L Dr. ke inner column mein reconcile karo.",
                "Manager Commission aur Abnormal Loss ke saamne `(W.N. 3)`, `(W.N. 4)` tag likhkar niche proof dikhao.",
              ],
              icaiTip:
                "Trading aur P&L ek hi continuous T-table mein banao, beech mein `Gross Profit c/d` aur `By Gross Profit b/d` ke saath clear section break rakho.",
            },
            chartId: "ch8-adjustments-chart",
          },
          {
            id: "ch8-f2-balance-sheet",
            topic: "Balance Sheet Format (Marshalling)",
            name: "Balance Sheet Format: Liabilities (Left) vs Assets (Right) + Order",
            formatSpec: {
              kind: "t-statement",
              entityHeader: "In the Books of M/s Aarav Enterprises",
              title: "Balance Sheet",
              periodHeader: "As at 31st March, 2027 (Order of Permanence)",
              subtitle:
                "Yeh Account nahin Statement hai — isliye 'To' / 'By' ya 'Dr.' / 'Cr.' KABHI mat likhna!",
              isBalanceSheet: true,
              leftHeading: "Liabilities & Capital",
              rightHeading: "Assets",
              leftRows: [
                {
                  particulars: "Capital (Opening Balance)",
                  inner: "4,00,000",
                  outer: "",
                  isBold: true,
                },
                {
                  particulars: "Add: Net Profit for the year",
                  inner: "85,000",
                  outer: "",
                  indent: 1,
                },
                {
                  particulars: "Less: Drawings (Cash + Goods + LIC / Tax)",
                  inner: "(30,000)",
                  outer: "4,55,000",
                  indent: 1,
                },
                { particulars: "10% Bank Loan", inner: "1,00,000", outer: "" },
                {
                  particulars: "Add: Accrued Interest Unpaid",
                  inner: "5,000",
                  outer: "1,05,000",
                  indent: 1,
                },
                {
                  particulars: "Sundry Creditors (Less: Reserve for Disc.)",
                  outer: "82,000",
                },
                { particulars: "Outstanding Salaries & Unearned Income", outer: "8,000" },
                { particulars: "Total Liabilities", outer: "6,50,000", isTotal: true },
              ],
              rightRows: [
                { particulars: "Plant & Machinery (Cost / WDV)", inner: "3,00,000", outer: "" },
                {
                  particulars: "Less: Depreciation @ 10%",
                  inner: "(30,000)",
                  outer: "2,70,000",
                  indent: 1,
                },
                { particulars: "Sundry Debtors", inner: "1,60,000", outer: "" },
                { particulars: "Less: Further Bad Debts", inner: "(5,000)", outer: "", indent: 1 },
                {
                  particulars: "Less: New Provision for Doubtful Debts",
                  inner: "(10,000)",
                  outer: "1,45,000",
                  indent: 1,
                },
                { particulars: "Closing Stock & Approval Goods (Cost)", outer: "1,15,000" },
                { particulars: "Prepaid Exp, Ins. Claim & Cash / Bank", outer: "1,20,000" },
                { particulars: "Total Assets", outer: "6,50,000", isTotal: true },
              ],
            },
            decoders: [
              {
                symbolOrLine: "NO 'To' or 'By' in Balance Sheet",
                fullTitle: "Statement of Financial Position (Not a Ledger)",
                side: "Both",
                meaning:
                  "Balance Sheet ek snapshot statement hai — isme Liabilities left side aur Assets right side likhte hain without To/By.",
                whyDrOrCr:
                  "Liabilities = Credit balances; Assets = Debit balances. Double entry guarantee karti hai ki Total L = Total A hamesha match hoga!",
                howDerived:
                  "Marshalling: Order of Permanence (Fixed Assets → Current) ya Order of Liquidity (Cash → Fixed).",
              },
              {
                symbolOrLine: "Net Debtors Waterfall",
                fullTitle: "4-Step Subtraction Order",
                side: "Dr",
                meaning:
                  "1. Debtors (Given) → 2. Less: Wrong Credit Sale on Approval (at SP!) → 3. Less: Further Bad Debts → 4. Less: New Provision % → 5. Less: Provision for Discount on Debtors %.",
                whyDrOrCr:
                  "Hamesha isi order mein ghatana padta hai kyunki jo paisa doob gaya ya approval par hai us par discount/provision nahin banta!",
                howDerived: "Prudence + Matching principle.",
              },
            ],
            hinglishOrigin:
              "Trading aur P&L poore saal ki movie hai (Flow: 'For the year ended'); Balance Sheet 31 March raat 12 baje ki photograph hai (Position: 'As at 31st March')!",
            whenToUse: "Every Sole Proprietor Final Accounts problem.",
            workedExample: "Assets ₹6,50,000 = Liabilities & Capital ₹6,50,000 ✓",
            examTrap:
              "Hidden Adjustment check karo: Agar Trial Balance mein '10% Loan ₹1,00,000 (taken on 1 Oct 2026)' diya hai aur 'Interest on Loan ₹2,000' hai → Total interest due = ₹5,000 (6 months), matlab ₹3,000 Outstanding Interest automatically adjust karna hai!",
            workingNotesGuide: {
              title: "W.N. 1 (Debtors) & W.N. 2 (Capital Statement) Inside Balance Sheet",
              steps: [
                "Balance Sheet ke Liabilities mein `Opening Cap + Net Profit − Drawings − Life Ins/Income Tax` inner column mein dikhao.",
                "Assets mein `Debtors − Approval − FBD − New Prov − Disc Prov` inner column mein step-by-step dikhao.",
              ],
              icaiTip:
                "Heading mein 'As at 31st March, 2027' likhna compulsory hai ('For the year ended' likhne par marks kat-te hain!).",
            },
            chartId: "ch8-adjustments-chart",
          },
          {
            id: "ch7u1-f4-all-adjustments-18",
            topic: "Master Checklist: All 18+ ICAI Adjustments",
            name: "Complete 18+ Final Accounts Adjustments Sheet (Every Single Trap Covered!)",
            formatSpec: {
              kind: "matrix",
              entityHeader: "CA Foundation · Ch 7 Unit 1 · Master Reference",
              title: "All 18+ Adjustments & Their Exact Dual Treatments",
              periodHeader: "Jan / May / Sept 2027 ICAI Complete Coverage",
              subtitle:
                "Har adjustment (Outside Trial Balance) ke exactly 2 effects hote hain — ek bhi chhuta toh Balance Sheet tally nahin hogi!",
              headers: [
                "# · Adjustment Item",
                "Trading / P&L Effect",
                "Balance Sheet Effect",
                "Subtle Trap / Note",
              ],
              rows: [
                [
                  "1. Closing Stock (Lower of Cost/NRV)",
                  "Trading Cr.",
                  "Current Asset",
                  "If INSIDE TB → B/S Asset ONLY!",
                ],
                [
                  "2. Outstanding Expenses",
                  "Add to Exp (Tr/P&L Dr.)",
                  "Current Liability",
                  "Check hidden monthly rent/salary (e.g. 11m paid)!",
                ],
                [
                  "3. Prepaid / Unexpired Expenses",
                  "Less from Exp (Tr/P&L Dr.)",
                  "Current Asset",
                  "Check hidden policy period (e.g. till 30 June = 3/12)!",
                ],
                [
                  "4. Accrued Income (Earned, Due)",
                  "Add to Income (P&L Cr.)",
                  "Current Asset",
                  "Hidden FD/Investment interest rate × time!",
                ],
                [
                  "5. Income Received in Advance",
                  "Less from Income (P&L Cr.)",
                  "Current Liability",
                  "Liability because service yet to be given",
                ],
                [
                  "6. Depreciation on Fixed Assets",
                  "P&L Dr. (or Mfg Dr. if Factory)",
                  "Less from Asset",
                  "On addition: count exact months from put-to-use!",
                ],
                [
                  "7. Further Bad Debts (Outside TB)",
                  "Add to BD in P&L Dr.",
                  "Less from Debtors",
                  "Inside TB Bad Debts: P&L Dr. ONLY (never deduct from Debtors!)",
                ],
                [
                  "8. New Prov for Doubtful Debts",
                  "Add to BD (New − Old) P&L Dr.",
                  "Less from Debtors",
                  "Calculate AFTER deducting Approval Sale & FBD!",
                ],
                [
                  "9. Prov for Discount on Debtors",
                  "P&L Dr. (Add to Disc Allowed)",
                  "Less from Debtors",
                  "Calculate on (Debtors − FBD − New Prov)!",
                ],
                [
                  "10. Reserve for Discount on Creditors",
                  "P&L Cr. (Gain)",
                  "Less from Creditors",
                  "Conservatism exception (syllabus standard)",
                ],
                [
                  "11. Abnormal Loss of Stock (Insured)",
                  "Trading Cr. (Full Cost); P&L Dr. (Unrecovered)",
                  "Asset: Claim Admitted",
                  "Don't deduct claim before Trading Cr.!",
                ],
                [
                  "12. Goods as Free Samples / Charity",
                  "Less from Purchases (or Trading Cr.) + P&L Dr.",
                  "No B/S effect",
                  "Always at COST PRICE (never Selling Price!)",
                ],
                [
                  "13. Goods Drawn for Personal Use",
                  "Less from Purchases (or Trading Cr.)",
                  "Less from Capital (Drawings)",
                  "Always at COST PRICE!",
                ],
                [
                  "14. Goods Used to Build Fixed Asset",
                  "Less from Purchases",
                  "Add to Fixed Asset (+Dep!)",
                  "E.g. Timber used to make shop furniture",
                ],
                [
                  "15. Goods on Sale or Return (Unapproved)",
                  "Less Sales (at SP) + Add Cl Stock (at Cost)",
                  "Less Debtors (SP) + Add Stock (Cost)",
                  "4-place adjustment — most repeated ICAI trap!",
                ],
                [
                  "16. Manager Commission (After Charging)",
                  "P&L Dr. = NP × R/(100+R)",
                  "Current Liability (O/S)",
                  "Before = R/100; After = R/(100+R)",
                ],
                [
                  "17. Proprietor LIC / Personal Income Tax",
                  "NO Trading / P&L Entry!",
                  "Less from Capital (Drawings)",
                  "Business Fire Insurance = P&L Dr.; LIC = Drawings!",
                ],
                [
                  "18. Interest on Capital & Drawings",
                  "P&L Dr. (IOC) / P&L Cr. (IOD)",
                  "Capital: +IOC / −IOD",
                  "Net Capital effect balances out; Profit splits clean",
                ],
              ],
            },
            decoders: [
              {
                symbolOrLine: "18 Adjustments = 100% Exam Coverage",
                fullTitle: "Outside TB = 2 Places | Inside TB = 1 Place",
                side: "Both",
                meaning:
                  "Yeh 18 adjustments chhodkar ICAI CA Foundation Final Accounts mein lagbhag kuch bhi bahar se nahin aata! Bas Inside TB vs Outside TB dhyan rakho.",
                whyDrOrCr:
                  "Items #12, #13, #14 sab **Purchases kam (Trading Cr.)** karte hain kyunki maal bika nahin, par unka second destination alag hai (#12 P&L Dr., #13 Capital −, #14 Fixed Asset +).",
                howDerived: "Dual Aspect Concept + Accrual & Matching Principles.",
              },
            ],
            hinglishOrigin:
              "Students Final Accounts karte waqt ek-do uncommon adjustments (jaise Reserve for Discount on Creditors, Goods used in Asset construction, ya Proprietor Income Tax) dekhkar ghabra jaate hain. Yeh 18-row Master Checklist saare possible adjustments ek jagah lock kar deti hai!",
            whenToUse: "Exam se pehle 5-minute Final Accounts full adjustment revision ke liye.",
            workedExample:
              "Timber ₹20,000 used by staff to build office counter: `Purchases − ₹20,000`, `Office Furniture + ₹20,000` (aur agar year start mein bana toh Furniture par Depreciation bhi lagao!).",
            examTrap:
              "Check **Discount on Creditors** vs **Discount on Debtors**: Provision for Discount on **Debtors** P&L Dr. + Debtors Less; Reserve for Discount on **Creditors** P&L Cr. + Creditors Less!",
            workingNotesGuide: {
              title: "Tick-Off Every Adjustment Twice Before Totalling",
              steps: [
                "Question paper mein har adjustment par `(1) Trading/P&L` aur `(2) B/S` tick lagao — jab tak 2 ticks na lagein, next adjustment par mat badho.",
                "Trial Balance mein brackets ke dates (e.g. `10% Loan 1.10.2026`, `Salaries for 11 months`) ko adjustment #2, #3, #4 ki tarah treat karo.",
              ],
              icaiTip:
                "Contingent Liability (e.g. Bills Discounted not yet matured) Balance Sheet ke andar nahin, balki Balance Sheet ke NEECCHE Footnote mein likha jaata hai!",
            },
            chartId: "ch8-adjustments-chart",
          },
          {
            id: "ch8-f3-working-notes-sheet",
            topic: "Exam Master Working Notes Schedule",
            name: "ICAI Answer-Sheet Master Format: Final Accounts Working Notes (W.N. 1 to W.N. 5)",
            formatSpec: {
              kind: "matrix",
              entityHeader: "Working Notes · Annexed to Final Accounts",
              title: "Standard Working Notes Layout for 20-Mark ICAI Questions",
              periodHeader: "As at 31st March, 2027",
              subtitle:
                "Har complicated adjustment ko Answer Sheet ke neeche is tarah W.N. 1–5 mein solve dikhao!",
              headers: [
                "W.N. Ref",
                "Adjustment Topic",
                "Step-by-Step Calculation Shown to Examiner",
                "Dual Final Effect (Tr/P&L | B/S)",
              ],
              rows: [
                [
                  "W.N. 1",
                  "Debtors & Provisions Waterfall",
                  "TB Debtors ₹1,25,000 − Approval Sale (SP) ₹20,000 − Further BD ₹5,000 = ₹1,00,000 → New Prov 5% = ₹5,000 → Good ₹95,000 → Disc 2% = ₹1,900",
                  "P&L Dr: BD + FBD + New − Old + ₹1,900 | B/S Asset: ₹93,100",
                ],
                [
                  "W.N. 2",
                  "Hidden Bank Loan Interest (1 Oct)",
                  "10% Loan ₹1,00,000 × 10% × 6/12 = ₹5,000 Due − ₹2,000 Already Paid in TB = ₹3,000 Outstanding",
                  "P&L Dr: ₹5,000 total | B/S Liab: Loan ₹1,00k + O/S Int ₹3k",
                ],
                [
                  "W.N. 3",
                  "Goods on Sale or Return (GP 20% Sales)",
                  "SP ₹20,000 (Less Sales & Debtors); Cost = 20,000 × 80% = ₹16,000 (Add to Closing Stock)",
                  "Trading Cr: Sales −₹20k, Cl Stock +₹16k | B/S: Debtors −₹20k, Stock +₹16k",
                ],
                [
                  "W.N. 4",
                  "Abnormal Loss by Fire (Insured 70%)",
                  "Cost Destroyed ₹40,000; Insurance Claim Admitted = ₹28,000; Unrecovered Net Loss = ₹12,000",
                  "Trading Cr: ₹40,000; P&L Dr: ₹12,000 | B/S Asset: Claim ₹28,000",
                ],
                [
                  "W.N. 5",
                  "Manager Commission (10% After)",
                  "Net Profit before Commission = ₹1,10,000 → Commission = 1,10,000 × 10/110 = ₹10,000",
                  "P&L Dr: ₹10,000 (Net Profit ₹1,00,000) | B/S Liab: O/S Comm ₹10,000",
                ],
              ],
            },
            decoders: [
              {
                symbolOrLine: "4-Column Working Note Proof",
                fullTitle: "Balance Sheet Tally Na Ho Toh Bhi 16–18/20 Pakke!",
                side: "Both",
                meaning:
                  "Final Accounts 20-mark question mein agar ek minor mistake se B/S match na ho, toh bhi agar W.N. 1–5 crisp likhe hain toh har item ke full step marks milte hain!",
                whyDrOrCr:
                  "Every adjustment shows exact double-entry destinations (`Trading/P&L` + `B/S`), guaranteeing zero one-sided omissions.",
                howDerived: "ICAI Suggested Answers standard presentation blueprint.",
              },
            ],
            hinglishOrigin:
              "Students Final Accounts karte waqt rough margins mein calculations gich-pich kar dete hain — examiner ko samajh hi nahin aata ki ₹93,100 aur ₹5,000 kaise aaye! Yeh structured W.N. 1–5 sheet dikhati hai ki har tricky adjustment ko clean paper par kaise likhna hai.",
            whenToUse: "Har 15–20 mark Final Accounts question ke end mein.",
            workedExample:
              "Dekho W.N. 1 (₹93,100), W.N. 2 (₹3,000 O/S Int), W.N. 3 (₹20k SP vs ₹16k Cost) — sab ek nazar mein clear!",
            examTrap:
              "Manager Commission nikaalte waqt `After Charging` aur `Before Charging` word 2 baar padhna, aur W.N. mein formula (`10/110`) clearly likhna!",
            workingNotesGuide: {
              title: "Put '(W.N. 1)', '(W.N. 2)' Tags in Trading/P&L/B/S",
              steps: [
                "Har full-length Final Accounts question mein Balance Sheet ke baad 'Working Notes:' heading daalkar W.N. 1 se W.N. 5 sequentially likho.",
                "Har adjustment ki exact calculation aur uska dual destination (`Trading/P&L` + `B/S`) ek saath verify karo.",
              ],
              icaiTip:
                "ICAI step marking mein W.N. 1 (Debtors waterfall) aur W.N. 3 (Approval Stock) ke 2–3 dedicated marks hote hain!",
            },
            chartId: "ch8-adjustments-chart",
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules & Shortcuts",
        items: [
          {
            id: "ch8-r1-bad-debts-formula",
            title: "Bad Debts + Provision for Doubtful Debts + Discount on Debtors Exact Order",
            mode: "golden-rule",
            timeSaved: "Saves 4–6 Marks",
            problemType:
              "Trial Balance mein Bad Debts & Old Prov aur Adjustment mein Further BD + New Prov + Disc on Debtors diya ho",
            ruleChain: [
              "1. Less: Sale on Approval (SP)",
              "2. Less: Further Bad Debts",
              "3. New Prov % on Balance",
              "4. P&L Dr = BD + FBD + New − Old",
            ],
            stepByStep: [
              "Balance Sheet Debtors Waterfall: `Trial Balance Debtors` − `Unapproved Sale (at Selling Price!)` − `Further Bad Debts (only outside TB!)` = `Net Debtors for Provision`.",
              "`New Provision` = `Net Debtors × New Prov %`.",
              "`Good Debtors for Discount` = `Net Debtors − New Provision` ⇒ `New Discount Provision = Good Debtors × Disc %`.",
              "P&L Dr. Line: `Bad Debts (TB) + Further BD (Adj) + New Provision − Old Provision (TB Cr.)`! (Agar Old Prov bada ho toh P&L Cr. mein likho!).",
            ],
            workedExample:
              "TB Debtors ₹1,05,000, BD ₹3,000, Old Prov ₹6,000. Adj: Further BD ₹5,000, New Prov 5%, Discount on Debtors 2%. Net Debtors = 1,05,000 − 5,000 = 1,00,000. New Prov = 5,000. Good Debtors = 95,000 → Disc Prov = 1,900. P&L Dr (BD) = 3,000 + 5,000 + 5,000 − 6,000 = ₹7,000 + Disc Prov ₹1,900!",
            pitfallWarning:
              "Trial Balance ke andar diye gaye `Bad Debts` ko kabhi bhi Debtors se dobara minus MAT karna — wo pehle hi Debtors se ghat chuka hai!",
            chartId: "ch8-adjustments-chart",
          },
          {
            id: "ch8-r2-manager-commission",
            title: "Manager's Commission: 'Before Charging' vs 'After Charging Such Commission'",
            mode: "working-shortcut",
            timeSaved: "Instant Exact Figure",
            problemType: "Net profit ke baad manager ko % commission dena ho",
            ruleChain: [
              "Before Charging: NP × R / 100",
              "After Charging: NP × R / (100 + R)",
              "1. P&L Dr.",
              "2. B/S Current Liability",
            ],
            stepByStep: [
              "Saari other P&L incomes aur expenses daalne ke baad `Net Profit BEFORE Commission` nikaalo.",
              "Agar bole `10% BEFORE charging commission`: `NP × 10 / 100`.",
              "Agar bole `10% AFTER charging such commission`: `NP × 10 / 110`!",
            ],
            workedExample:
              "NP before commission = ₹2,20,000. 10% AFTER charging = 2,20,000 × 10 / 110 = ₹20,000! Remaining Net Profit = ₹2,00,000 (check: 10% of 2,00,000 = ₹20,000 ✓).",
            calcHint: "220000 × 10 ÷ 110 =",
          },
          {
            id: "ch8-r3-confuse-mat-hona",
            title:
              "Confuse Mat Hona (Ch 7.1 Final Accounts Traps): Debtors 4-Step Order, LIC/Income Tax Drawings & Inside-TB Items",
            mode: "golden-rule",
            timeSaved: "Tally in 1st Try",
            problemType:
              "Debtors deduction sequence, Discount on Creditors, Proprietor LIC/Tax vs Business Insurance & TB inside traps",
            ruleChain: [
              "Debtors Order: −Approval(SP) → −FBD → ×New Prov% → ×Discount%",
              "Proprietor LIC & Income Tax = DRAWINGS (NOT P&L Dr.!)",
              "Closing Stock / O/S / Prepaid INSIDE TB = 1 Effect (B/S ONLY!)",
            ],
            stepByStep: [
              "Trap 1 (Exact 4-Step Debtors Waterfall): Pehle Sale on Approval cancel (Selling Price par!) → Phir Further Bad Debts ghatao → Phir New Provision for Doubtful Debts % lagao → Aakhir mein `Provision for Discount on Debtors %` hamesha `(Good Debtors − New Prov)` par lagao, gross par nahin!",
              "Trap 2 (Old Provision > Bad Debts + New Provision): Agar P&L mein Old Provision Cr. bada hai (`₹12,000`) aur `TB Bad Debts + FBD + New Prov` total chhota hai (`₹9,000`), toh extra **₹3,000 P&L Credit side** mein likho!",
              "Trap 3 (Reserve for Discount on Creditors): Contra-Liability hai — Creditors se B/S mein MINUS karo aur **P&L Credit side** par Gain dikhao!",
              "Trap 4 (Proprietor LIC / Personal Income Tax): Proprietor ka Life Insurance Premium (LIC) aur Income Tax business expense NAHIN hote → P&L mein mat daalna, seedha **Capital se Drawings** ke roop mein minus karo! (Fire Insurance & Goods Insurance P&L Dr. hain!).",
              "Trap 5 (Adjusted Purchases inside TB): Agar TB mein `Adjusted Purchases` aur `Closing Stock` dono diye hon, toh Trading A/c mein Op Stock aur Cl Stock dono nahin aayenge — Cl Stock seedha Balance Sheet Asset side mein jaayega!",
            ],
            workedExample:
              "Debtors ₹1,15,000; Approval goods ₹15,000 (Cost ₹12k); FBD ₹5,000; Prov 10%; Disc Prov 2%. Step 1: 1,15,000 − 15,000 = 1,00,000. Step 2: − 5,000 = 95,000. Step 3: − 9,500 (10%) = 85,500. Step 4: − 1,710 (2% of 85,500) = Net Debtors ₹83,790!",
            pitfallWarning:
              "Carriage Inward = Trading Dr.; Carriage Outward = P&L Dr.; Carriage on New Machine = Capitalise in Machine Asset (NOT Trading/P&L)!",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory & True/False",
        items: [
          {
            id: "ch7u1-t1-trading-pl-bs",
            topic: "Operating Cycle, COGS, Marshalling of Balance Sheet & Accrual Basis",
            hinglishExplanation:
              "Non-manufacturing entities (traders & service businesses) seedhe Trading Account, Profit & Loss Account aur Balance Sheet banati hain. Trading Account sirf direct purchase & sales ka Gross Profit dikhata hai; Balance Sheet Order of Permanence ya Order of Liquidity mein arrange ki jaati hai.",
            englishDefinition:
              "Final Accounts of non-manufacturing entities comprise the Trading Account (to ascertain Gross Profit/Loss), Profit and Loss Account (to ascertain Net Profit/Loss), and Balance Sheet (showing Assets and Liabilities as at the end of the accounting year).",
            keywords: [
              "Gross Profit",
              "Net Profit",
              "Balance Sheet",
              "Marshalling",
              "Accrual Basis",
            ],
            propertiesOrRules: [
              {
                label: "COGS Equation",
                text: "Cost of Goods Sold = Opening Stock + Net Purchases + Direct Expenses − Closing Stock.",
              },
              {
                label: "Marshalling Order",
                text: "Permanence (Fixed Assets/Capital first → Cash/Creditors last) OR Liquidity (Cash/Creditors first → Fixed/Capital last).",
              },
              {
                label: "Provision vs Reserve",
                text: "Provision is a mandatory charge against profit for known liability/loss; Reserve is appropriation of profit for strengthening financial position.",
              },
            ],
            exceptionsOrTraps: [
              "True/False Trap: 'Goods sent on sale or return basis, pending approval at year end, should be left in Sales and excluded from Closing Stock' → FALSE! Reverse from Sales & Debtors at Selling Price and include in Closing Stock at Cost.",
              "True/False Trap: 'Life insurance premium paid on proprietor's life is debited to Profit & Loss Account' → FALSE! It is personal expenditure treated as Drawings deducted from Capital.",
            ],
            exceptionKeywords: ["Cost", "Drawings"],
            example:
              "Opening Stock ₹40k + Net Purch ₹2,00k + Wages ₹20k − Cl Stock ₹50k = COGS ₹2,10,000.",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "Trial Balance Item (Inside TB)",
            aMeans: "Sirf EK jagah jaata hai — ya toh Trading/P&L mein OR Balance Sheet mein.",
            b: "Adjustment Item (Outside TB)",
            bMeans:
              "HAMESHA DO jagah (Dual Effect) jaata hai — ek Trading/P&L aur ek Balance Sheet!",
            whyDifferent:
              "Inside TB items pehle hi Double Entry se pass ho chuke hain; Outside Adjustments abhi pass karne baaki hain!",
            examTip:
              "Agar Closing Stock TB ke ANDAR diya ho toh sirf Balance Sheet Asset mein jaayega (Trading Cr. mein nahin!).",
          },
          {
            a: "Wages & Salaries",
            aMeans: "Pehla shabd 'Wages' hai → Factory Direct Expense → Trading A/c Dr.",
            b: "Salaries & Wages",
            bMeans: "Pehla shabd 'Salaries' hai → Office Indirect Expense → Profit & Loss A/c Dr.",
            whyDifferent:
              "ICAI convention ke mutabik dominant/first word decide karta hai ki wo direct hai ya office/indirect.",
            examTip: "Same rule: Coal/Gas/Water = Trading; Printing/Postage = P&L.",
          },
          {
            a: "Sole Proprietor LIC / Personal Income Tax",
            aMeans:
              "Owner ki personal life protection ya individual tax — Business expense NAHIN hai.",
            b: "Fire Insurance / Marine Insurance / GST",
            bMeans:
              "Business assets/stock ki safety aur business indirect tax adjustment — Business expenses.",
            whyDifferent:
              "Business Entity Concept ke under owner ka LIC aur Income Tax **Drawings** hai (Capital se minus in B/S, P&L mein ₹0); jabki Fire/Transit Insurance P&L Dr. hota hai!",
            examTip:
              "TB mein 'Income Tax' ya 'Life Insurance Premium' dikhe toh P&L mein mat daalna!",
          },
          {
            a: "Carriage Inward / Freight on Purchases",
            aMeans: "Goods godown tak laane ka direct kharcha → Trading Account Dr.",
            b: "Carriage Outward vs Carriage on Machinery",
            bMeans:
              "Carriage Outward = Sales delivery cost (P&L Dr.); Carriage on Machinery = Capital Expenditure (Add to Asset Cost in B/S)!",
            whyDifferent:
              "Sirf 'Carriage' likha ho bina Inward/Outward ke toh ICAI convention se **Inward (Trading Dr.)** maante hain!",
            examTip:
              "Machinery freight par Depreciation bhi calculate hota hai kyunki wo Asset Cost ban jaata hai!",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Examples & Practice",
        items: [
          {
            id: "ch8-ex1-sale-on-approval",
            topic: "Goods Sent on Sale or Return Basis Adjustment",
            difficulty: "Tricky",
            questionType: "Practical Problem",
            question:
              "Trial Balance shows Sales ₹6,00,000 and Sundry Debtors ₹1,20,000. Adjustment: Goods costing ₹20,000 were sent to a customer on 'Sale or Return' basis for ₹25,000 and recorded as Credit Sales. By 31 March, customer neither approved nor returned them. Closing Stock in godown = ₹80,000. Find Final Debtors & Final Closing Stock for Balance Sheet.",
            options: [
              "Debtors = ₹95,000; Closing Stock = ₹1,00,000",
              "Debtors = ₹1,00,000; Closing Stock = ₹1,05,000",
              "Debtors = ₹95,000; Closing Stock = ₹1,05,000",
              "Debtors = ₹1,20,000; Closing Stock = ₹80,000",
            ],
            correctIndex: 0,
            workingSteps: [
              "Step 1: Unapproved sale cancel karo (Selling Price ₹25,000 par!): Sales (Trading Cr.) − ₹25,000 = ₹5,75,000; Debtors (B/S Asset) − ₹25,000 = **₹95,000**!",
              "Step 2: Ownership abhi bhi humari hai → Goods with Customer at COST (₹20,000) Closing Stock mein add karo: 80,000 + 20,000 = **₹1,00,000** (Trading Cr. & B/S Asset)!",
            ],
            hinglishExplanation:
              "Option (A) bilkul sahi hai! Sale aur Debtors **Selling Price (₹25,000)** par kam hote hain, jabki Closing Stock **Cost Price (₹20,000)** par add hota hai (double-entry ke saath 4 jagah impact!).",
          },
          {
            id: "ch8-ex2-bad-debts-chain",
            topic: "Debtors Provision & Discount Adjustment",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "TB: Debtors ₹1,04,000; Bad Debts ₹2,000; Provision for Doubtful Debts (Old) ₹5,000. Adjustments: Write off Further Bad Debts ₹4,000; Maintain Provision for Doubtful Debts @ 5% and Provision for Discount on Debtors @ 2%. What is the Net Debtors shown in Balance Sheet?",
            options: ["₹93,100", "₹95,000", "₹98,800", "₹91,200"],
            correctIndex: 0,
            workingSteps: [
              "Step 1: Debtors = 1,04,000 − Further Bad Debts 4,000 = ₹1,00,000.",
              "Step 2: New Provision for Doubtful Debts = 5% of 1,00,000 = ₹5,000. Remaining Good Debtors = 1,00,000 − 5,000 = ₹95,000.",
              "Step 3: Provision for Discount on Debtors = 2% of 95,000 = ₹1,900.",
              "Step 4: Net Debtors in Balance Sheet = 95,000 − 1,900 = **₹93,100**!",
            ],
            hinglishExplanation:
              "Sahi jawab **₹93,100**! Step order dekho: `1,04,000 − 4,000 (FBD) = 1,00,000 → − 5,000 (5% Prov) = 95,000 → − 1,900 (2% Disc) = 93,100`!",
            calcHint: "100000 × 0.95 × 0.98 =",
          },
          {
            id: "ch8-ex3-abnormal-fire-loss",
            topic: "Abnormal Loss of Stock (Insured Partly)",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "Goods costing ₹50,000 were destroyed by fire on 20th March. Insurance company admitted a claim of ₹38,000 (payment pending on 31 March). How will this appear across Trading, P&L and Balance Sheet?",
            options: [
              "Trading Cr. ₹50,000 (or Less from Purchases); P&L Dr. ₹12,000 (Net Loss); Balance Sheet Asset ₹38,000 (Insurance Claim)",
              "Trading Cr. ₹38,000; P&L Dr. ₹12,000; Balance Sheet Asset ₹0",
              "Only P&L Dr. ₹12,000 and B/S Asset ₹38,000 (nothing in Trading)",
              "Trading Dr. ₹50,000 and P&L Cr. ₹38,000",
            ],
            correctIndex: 0,
            workingSteps: [
              "Entry: `Loss by Fire A/c Dr. 50,000 To Trading/Purchases A/c 50,000` (Trading Cr. par poori cost ₹50,000 hatao taaki Gross Profit exact nikle).",
              "Claim admitted: `Insurance Claim Receivable Dr. 38,000 (B/S Asset), P&L A/c Dr. 12,000 (Unrecovered Net Loss) To Loss by Fire 50,000`.",
            ],
            hinglishExplanation:
              "Option (A) 100% accurate hai! Teen jagah effect dekho: Trading Cr. ₹50,000, P&L Dr. ₹12,000, Balance Sheet Asset ₹38,000!",
          },
          {
            id: "ch8-ex4-tf-adjusted-purch",
            topic: "Adjusted Purchases Rule (ICAI Q1)",
            difficulty: "Basic",
            questionType: "True / False (ICAI Q1)",
            question:
              "State True or False: 'When Adjusted Purchases is shown in the Trial Balance, Closing Stock still appears on the Credit side of the Trading Account.'",
            options: [
              "FALSE — Closing Stock is already deducted inside Adjusted Purchases, so it goes ONLY to Balance Sheet (Assets).",
              "TRUE — Closing Stock must always appear in both Trading Account Cr. and Balance Sheet.",
            ],
            correctIndex: 0,
            workingSteps: [
              "Adjusted Purchases = Opening Stock + Net Purchases − Closing Stock.",
              "Kyunki Closing Stock pehle hi minus ho chuka hai, agar Trading Cr. mein firse likh diya toh Gross Profit double count ho jaayega!",
            ],
            hinglishExplanation:
              "Statement **FALSE** hai! Adjusted Purchases TB ke andar ho toh Closing Stock sirf Balance Sheet Asset side mein jaata hai!",
          },
        ],
      },
    ],
  },

  {
    id: "ch7u2-manufacturing-accounts",
    badge: "7.2",
    group: "final",
    moduleLabel: "Ch 7 · Unit 2 · Manufacturing",
    title: "Financial Statements of Manufacturing Entities (Manufacturing A/c, WIP & Scrap)",
    marksWeightage: "10–15 Marks",
    updateNote:
      "Jan / May / Sept 2027 ICAI Focus: Jab 3 inventories (Raw Material, WIP, Finished Goods) aur Factory Overheads diye hon toh Manufacturing A/c + Trading & P&L + B/S step-by-step banana hota hai. Production Royalty, By-product Scrap Credit, aur Factory vs Office Depreciation splits guaranteed puchhe jaate hain!",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "ch8-final-accounts-flow",
    diagramIds: ["ch8-final-accounts-flow"],
    workingNotesBlueprint: {
      title: "ICAI Working Notes & Cost Flow Blueprint (Ch 7.2 · Manufacturing Entities)",
      subtitle:
        "Manufacturing questions mein examiners 3 distinct inventories ka separation aur Prime Cost / Factory Overheads / Sale of Scrap calculation dekhte hain.",
      items: [
        {
          wnLabel: "W.N. 1 · Raw Material Consumed",
          topic: "Opening RM + Purchases − Returns + Freight In − Closing RM",
          howToMake:
            "Manufacturing A/c ke inner column mein ya W.N. 1 mein `RM Consumed` cleanly derive karo (Freight on Raw Material ismein add hoti hai!).",
          icaiPreference:
            "Opening & Closing Finished Goods ko galti se Manufacturing A/c mein mat daalna — wo sirf Trading A/c mein jaate hain.",
        },
        {
          wnLabel: "W.N. 2 · Factory vs Office Split",
          topic: "Machinery Dep, Factory Rent & Power vs Office Overheads",
          howToMake:
            "Building Rent / Power / Depreciation ko diye gaye ratio (e.g. `3/4 Factory : 1/4 Office`) mein baant kar Factory part Manufacturing Dr. aur Office part P&L Dr. mein daalo.",
          icaiPreference:
            "Allocation calculation neat W.N. 2 mein dikhane par full step marks milte hain.",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Formats & Dr/Cr Logic",
        items: [
          {
            id: "ch8-f0-manufacturing-acct",
            topic: "Manufacturing Account (Factories Only)",
            name: "Manufacturing Account Format: Raw Material Consumed, Prime Cost & WIP",
            formatSpec: {
              kind: "t-statement",
              entityHeader: "In the Books of M/s Apex Engineering Works",
              title: "Manufacturing Account",
              periodHeader: "For the year ended 31st March, 2027",
              subtitle:
                "Step before Trading A/c: Raw Material + Direct Wages + Factory Overheads + Op WIP − Cl WIP − Scrap = Cost of Production!",
              leftHeading: "Particulars",
              rightHeading: "Particulars",
              leftRows: [
                { particulars: "To Opening Work-in-Progress (WIP)", outer: "40,000" },
                { particulars: "To Raw Material Consumed:", inner: "", outer: "", isBold: true },
                {
                  particulars: "Opening Stock of Raw Material",
                  inner: "60,000",
                  outer: "",
                  indent: 1,
                },
                {
                  particulars: "Add: Net Purchases + Carriage Inward on RM",
                  inner: "2,20,000",
                  outer: "",
                  indent: 1,
                },
                {
                  particulars: "Less: Closing Stock of Raw Material",
                  inner: "(50,000)",
                  outer: "2,30,000",
                  indent: 1,
                },
                { particulars: "To Direct Wages & Production Royalty", outer: "1,10,000" },
                {
                  particulars: "To Factory Overheads (Power, Repairs, Factory Dep)",
                  outer: "75,000",
                },
                { particulars: "Total (Dr.)", outer: "4,55,000", isTotal: true },
              ],
              rightRows: [
                { particulars: "By Sale of Scrap / By-Product (NRV)", outer: "10,000" },
                { particulars: "By Closing Work-in-Progress (WIP)", outer: "55,000" },
                {
                  particulars: "By Trading A/c (Cost of Goods Manufactured — Bal. Fig)",
                  outer: "3,90,000",
                  isBold: true,
                },
                { particulars: "", outer: "" },
                {
                  particulars: "(Transferred to Trading A/c Debit!)",
                  inner: "",
                  outer: "",
                  indent: 1,
                },
                { particulars: "", outer: "" },
                { particulars: "", outer: "" },
                { particulars: "Total (Cr.)", outer: "4,55,000", isTotal: true },
              ],
            },
            decoders: [
              {
                symbolOrLine: "3 Separate Inventories!",
                fullTitle: "Raw Material + WIP in Mfg A/c; Finished Goods in Trading A/c",
                side: "Both",
                meaning:
                  "Manufacturing A/c mein sirf Raw Material aur WIP aate hain; Finished Goods ka Opening & Closing Stock seedhe Trading A/c mein jaata hai!",
                whyDrOrCr:
                  "Sale of Scrap Factory production cost ko kam karta hai, isliye Manufacturing A/c ke Cr. par dikhate hain (Sales mein nahin!).",
                howDerived:
                  "Balancing figure `Cost of Goods Manufactured ₹3,90,000` Trading A/c Dr. par jaata hai.",
              },
            ],
            hinglishOrigin:
              "Agar question mein teeno stocks (Raw Material, WIP, Finished Goods) aur Factory expenses diye hon, toh Trading A/c se pehle Manufacturing A/c banana compulsory hota hai taaki per-unit production cost sahi nikle!",
            whenToUse:
              "Jab entity ek Manufacturer ho (Question explicitly asks for Manufacturing, Trading, P&L & B/S).",
            workedExample:
              "RM Consumed ₹2,30k + Direct Wages ₹1,10k (= Prime Cost ₹3,40k) + Factory OH ₹75k + Op WIP ₹40k − Cl WIP ₹55k − Scrap ₹10k = ₹3,90,000 Cost of Goods Produced!",
            examTrap:
              "Machinery Depreciation = Factory Overhead (Manufacturing A/c Dr.); Office Furniture Depreciation = Admin Expense (P&L A/c Dr.)!",
            workingNotesGuide: {
              title: "Raw Material Consumed Inner-Column Breakdown",
              steps: [
                "Jab Raw Material Purchases ke saath Purchase Return, Freight Inward & Drawings of RM diye hon, Manufacturing A/c ke inner column mein hi `Op RM + Purchases − Returns + Freight − Cl RM` neat show karo.",
                "`Closing RM`, `Closing WIP` aur `Closing Finished Goods` TEENO Balance Sheet Current Assets mein dikhana mat bhoolna!",
              ],
              icaiTip:
                "Sale of Scrap ko galti se Trading ya P&L Cr. mein mat daalna — ICAI Manufacturing A/c ke Cr. side hi check karta hai!",
            },
            chartId: "ch7u2-mfg-chart",
          },
          {
            id: "ch7u2-f2-allocation-matrix",
            topic: "Cost Allocation Across Mfg, Trading, P&L & B/S",
            name: "Manufacturing Cost Classification & 3-Inventory Balance Sheet Placement Matrix",
            formatSpec: {
              kind: "matrix",
              entityHeader: "ICAI CA Foundation · Ch 7 Unit 2",
              title: "Where Every Manufacturing Item Goes (Zero Confusion Map)",
              periodHeader: "FY 2026–27",
              subtitle:
                "Manufacturing → Trading → P&L → Balance Sheet pipeline ek nazar mein dekho!",
              headers: [
                "Cost / Inventory Item",
                "Account & Side",
                "Also in Closing Balance Sheet?",
                "Reason / Rule",
              ],
              rows: [
                [
                  "Opening & Closing Raw Material",
                  "Manufacturing Dr. (inside RM Consumed)",
                  "ONLY Closing RM → Asset",
                  "Opening RM consumed; Closing RM Asset",
                ],
                [
                  "Opening & Closing WIP",
                  "Op WIP → Mfg Dr. | Cl WIP → Mfg Cr.",
                  "ONLY Closing WIP → Asset",
                  "Unfinished goods lying on shop floor",
                ],
                [
                  "Opening & Closing Finished Goods",
                  "Trading A/c (Op Dr. / Cl Cr.)",
                  "ONLY Closing FG → Asset",
                  "NEVER inside Manufacturing A/c!",
                ],
                [
                  "Factory Power, Coal, Oil & Supervisors",
                  "Manufacturing A/c Dr.",
                  "Prepaid / O/S only",
                  "Indirect Factory / Works Overheads",
                ],
                [
                  "Royalty Paid per Unit PRODUCED",
                  "Manufacturing A/c Dr. (Direct Exp)",
                  "O/S Royalty → Liability",
                  "Directly tied to manufacturing volume!",
                ],
                [
                  "Royalty Paid per Unit SOLD",
                  "Trading / P&L Dr. (Selling Exp)",
                  "O/S Royalty → Liability",
                  "Tied to sales volume, not manufacturing",
                ],
                [
                  "Sale of Scrap / Wastage Credit",
                  "Manufacturing A/c Cr.",
                  "No (Cash already recd)",
                  "Reduces cost of goods manufactured",
                ],
                [
                  "Office Staff Salary, Packing Sales, Bad Debts",
                  "Profit & Loss A/c Dr.",
                  "No (only O/S / Debtors)",
                  "Admin & Selling overheads",
                ],
              ],
            },
            decoders: [
              {
                symbolOrLine: "Royalty on Production vs Royalty on Sales",
                fullTitle: "High-Frequency MCQ / Adjustment Trap",
                side: "Dr",
                meaning:
                  "Agar Royalty 'per unit produced' par lage toh wo Direct Manufacturing Cost hai (Manufacturing A/c Dr.); agar 'per unit sold' par lage toh P&L (Selling Expense)!",
                whyDrOrCr: "Production se juda kharcha Factory cost badhata hai.",
                howDerived: "ICAI Study Material Ch 7 Unit 2 Cost Elements.",
              },
            ],
            hinglishOrigin:
              "Students saare expenses aur teeno stocks ko ek hi Trading A/c mein mix kar dete hain ya Finished Goods ko Manufacturing A/c mein daal dete hain. Yeh matrix exact 4-destination segregation fix karta hai.",
            whenToUse: "Har Manufacturing entity Trial Balance reading aur sorting step mein.",
            workedExample:
              "Trial Balance mein Op RM ₹40k, Op WIP ₹25k, Op FG ₹60k → Mfg Dr. mein ₹40k RM & ₹25k WIP jaayega; Trading Dr. mein ₹60k FG jaayega!",
            examTrap:
              "Agar `Hire Charges of Special Manufacturing Machine` diya ho → Direct Expense in Manufacturing A/c Dr.!",
            workingNotesGuide: {
              title: "Balance Sheet Closing Inventory (3-Line Sum in Current Assets)",
              steps: [
                "Balance Sheet Assets side par Closing Stock ke andar teeno alag dikhao: `Raw Materials + Work-in-Progress + Finished Goods`.",
                "Agar kisi Factory building/machine par shared depreciation ho, toh W.N. 2 mein split ratio dikhao.",
              ],
              icaiTip:
                "Trading Account mein Purchases of Finished Goods (agar trading goods alag se kharide hain) `Cost of Goods Manufactured` ke niche alag dikhao.",
            },
            chartId: "ch7u2-mfg-chart",
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules & Shortcuts",
        items: [
          {
            id: "ch7u2-r1-3tier-cost",
            title: "3-Tier Cost Bridge: Raw Material Consumed → Prime Cost → Cost of Production",
            mode: "working-shortcut",
            timeSaved: "100% Flow Clarity",
            problemType: "Manufacturing Account items ko logical sequence mein arrange karna",
            ruleChain: [
              "1. RM Consumed = Op RM + Net RM Purch + Freight In − Cl RM",
              "2. Prime Cost = RM Consumed + Direct Wages + Direct Exp",
              "3. Factory Cost = Prime Cost + Factory OH + Op WIP − Cl WIP − Scrap",
            ],
            stepByStep: [
              "Step 1: `Raw Material Consumed` nikaalo (`Op RM + Purch RM − Returns + Freight on RM − Cl RM`).",
              "Step 2: Direct Wages + Hire of Special Machinery + Royalty on Production jodo = **Prime Cost**.",
              "Step 3: Factory Overheads (Power, Fuel, Factory Rent, Factory Insurance, Machine Dep, Repairs) + `Opening WIP` add karo, aur `Closing WIP` + `Sale of Scrap / By-product` minus karo = **Cost of Goods Produced → Trading A/c Dr.!**",
            ],
            workedExample:
              "RM Consumed ₹3,00,000 + Wages ₹1,20,000 (= Prime Cost ₹4,20,000) + Factory OH ₹80,000 + Op WIP ₹30,000 − Cl WIP ₹45,000 − Scrap ₹15,000 = ₹4,70,000 → Transferred to Trading A/c Dr.!",
            pitfallWarning:
              "Manufacturing Account mein kabhi bhi **Gross Profit ya Net Profit** mat likhna — iska balancing figure hamesha **Cost of Goods Manufactured (or Produced)** hota hai!",
            chartId: "ch7u2-mfg-chart",
          },
          {
            id: "ch7u2-r2-byproduct-scrap",
            title: "By-Product & Scrap Valuation Rule in Manufacturing A/c",
            mode: "golden-rule",
            timeSaved: "Saves 3–4 Marks",
            problemType: "Factory scrap sold vs unsold closing scrap/by-product at year-end",
            ruleChain: [
              "Scrap Sold → Mfg A/c Cr. (Cash/Debtors)",
              "Unsold Scrap / By-Product → Valued at NRV (Mfg A/c Cr. & B/S Asset)",
              "Never Put Factory Scrap in Trading Sales!",
            ],
            stepByStep: [
              "Jo scrap bik gaya usse `By Sale of Scrap` likhkar Manufacturing A/c ke Credit side dikhao.",
              "Agar year-end par unsold scrap ya by-product bacha ho jiski sale value significant na ho, use `Net Realisable Value (NRV)` par Manufacturing Cr. aur Balance Sheet Current Assets mein dikhate hain!",
            ],
            workedExample:
              "Scrap sold ₹8,000, Closing stock of scrap NRV ₹2,000 ⇒ Manufacturing A/c Cr. total ₹10,000 reduction, aur B/S Asset mein Closing Scrap ₹2,000!",
            pitfallWarning:
              "Normal wastage alag se credit nahin hota (uske cost ko remaining good units absorb karti hain); sirf Scrap Realisation value credit hoti hai!",
          },
          {
            id: "ch7u2-r3-confuse-mat-hona",
            title:
              "Confuse Mat Hona (Ch 7.2 Manufacturing Traps): 3 Inventories Mix-Up, Factory vs Office Dep & Royalty Split",
            mode: "golden-rule",
            timeSaved: "Zero Misclassification",
            problemType:
              "Manufacturing vs Trading vs P&L items jahan students items galat account mein daalte hain",
            ruleChain: [
              "RM & WIP = Manufacturing ONLY | Finished Goods = Trading ONLY",
              "Plant & Machinery Dep = Manufacturing Dr. | Office / Delivery Van Dep = P&L Dr.",
              "Secondary Packing (for delivery) = P&L Dr. | Primary Container (to hold product) = Mfg Dr.",
            ],
            stepByStep: [
              "Trap 1 (Finished Goods inside Manufacturing A/c): Opening ya Closing **Finished Goods** ko galti se bhi Manufacturing A/c mein mat daalna — wo sirf Trading A/c ka hissa hain!",
              "Trap 2 (Primary vs Secondary Packing): Toothpaste ki tube / biscuit wrapper jiske bina product bik hi nahin sakta = **Manufacturing A/c (Direct)**. Cartoon box / parcel wrapper jisme showroom bheja jaata hai = **P&L A/c (Selling Expense)**!",
              "Trap 3 (Works Manager Salary vs General Manager Salary): Factory / Works Manager salary = **Manufacturing A/c Dr.**; Office Admin / General Manager salary = **P&L A/c Dr.**!",
              "Trap 4 (Abnormal Loss of Raw Material): Agar Raw Material godown mein aag lag jaaye, toh Manufacturing A/c se Purchases/RM Consumed kam karo (Cost hatakar P&L / Insurance Claim mein bhejo) taaki inflated cost finished goods par na chadh jaaye!",
            ],
            workedExample:
              "Factory Shed Dep ₹20,000 + Plant Dep ₹40,000 → Manufacturing A/c Dr. ₹60,000! Office Computers Dep ₹12,000 + Delivery Tempo Dep ₹18,000 → P&L A/c Dr. ₹30,000!",
            pitfallWarning:
              "Trial Balance mein agar WIP + RM + FG teenon stocks hon, toh **Opening & Closing RM** ko Purchases adjustment ke andar dikhao aur **Opening & Closing WIP** ko alag lines mein!",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory & True/False",
        items: [
          {
            id: "ch7u2-t1-mfg-purpose",
            topic: "Purpose of Manufacturing Account & Treatment of WIP / By-Products",
            hinglishExplanation:
              "Factories mein sirf Trading Account banane se pata nahin chalta ki khud factory mein maal banane ka asali kharcha kitna aaya. Manufacturing Account factory-floor ke saare direct aur indirect production costs, Raw Material Consumed aur WIP changes ko jodkar `Cost of Goods Manufactured` nikaalta hai!",
            englishDefinition:
              "A Manufacturing Account is prepared by manufacturing concerns prior to the Trading Account in order to ascertain the Cost of Goods Produced during the accounting period by matching Direct Materials Consumed, Direct Labour, Direct Expenses, and Factory Overheads adjusted for Opening and Closing Work-in-Progress and Scrap.",
            keywords: [
              "Cost of Goods Produced",
              "Direct Materials Consumed",
              "Work-in-Progress",
              "Factory Overheads",
              "By-Products",
            ],
            propertiesOrRules: [
              {
                label: "3 Inventories",
                text: "Raw Materials & WIP belong to Manufacturing A/c; Finished Goods belong to Trading A/c.",
              },
              {
                label: "Primary Output",
                text: "Balancing figure is ALWAYS 'Cost of Goods Produced', transferred to Debit of Trading A/c.",
              },
              {
                label: "Scrap vs By-Product",
                text: "Proceeds from sale of scrap & NRV of by-products are credited to Manufacturing A/c to reduce production cost.",
              },
            ],
            exceptionsOrTraps: [
              "True/False Trap: 'Closing Work-in-Progress is credited to the Trading Account' → FALSE! WIP belongs strictly to the Manufacturing Account (Finished Goods belong to Trading A/c).",
              "True/False Trap: 'Depreciation on Delivery Van used for supplying goods to customers is debited to Manufacturing Account' → FALSE! It is a selling expense debited to Profit & Loss Account.",
            ],
            exceptionKeywords: ["Manufacturing Account", "Profit & Loss Account"],
            example:
              "RM Consumed ₹2,10k + Direct Wages ₹90k + Factory OH ₹50k + Op WIP ₹20k − Cl WIP ₹30k = Cost of Goods Produced ₹3,40,000.",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "Manufacturing Account",
            aMeans:
              "Factory floor ka kharcha jodne wala account — output = Cost of Goods Manufactured.",
            b: "Trading Account",
            bMeans:
              "Finished goods ki bech-kharid (Sales vs Cost of Goods Sold) dikhane wala account — output = Gross Profit/Loss.",
            whyDifferent:
              "Manufacturing cost efficiency measure karta hai; Trading commercial selling margin measure karta hai!",
            examTip:
              "Manufacturing ka output (Cost of Production) hamesha Trading ke Debit side opening Finished Goods ke niche aata hai!",
          },
          {
            a: "Work-in-Progress (WIP)",
            aMeans: "Adha bana maal jo factory machine par abhi process ho raha hai.",
            b: "Finished Goods",
            bMeans: "Poora tayyar maal jo godown mein bikne ke liye ready rakha hai.",
            whyDifferent:
              "WIP Manufacturing A/c mein adjust hota hai; Finished Goods Trading A/c mein! Balance Sheet mein dono Current Assets bante hain.",
            examTip: "Raw Material + WIP + Finished Goods = Total Inventories on Balance Sheet!",
          },
          {
            a: "Sale of Scrap / By-Product",
            aMeans:
              "Production ke dauran nikli kachra/side-material ki kamai → Manufacturing A/c Cr.",
            b: "Sale of Finished Goods (Main Revenue)",
            bMeans: "Primary business turnover → Trading A/c Credit side.",
            whyDifferent:
              "Scrap revenue nahin balki manufacturing cost ki recovery (reduction) maana jaata hai — isliye Manufacturing Cr. par dikhta hai!",
            examTip: "Galti se Trading Cr. (Sales) mein add mat karna!",
          },
          {
            a: "Royalty on Production (Per Unit Manufactured)",
            aMeans: "Har banana unit par lagne wala direct kharcha → Manufacturing A/c Dr.",
            b: "Royalty on Sales (Per Unit Sold)",
            bMeans: "Bikne par lagne wala kharcha → Trading / Profit & Loss A/c Dr.",
            whyDifferent:
              "Direct manufacturing expenses Prime Cost badhate hain; selling expenses P&L mein jaate hain.",
            examTip:
              "Agar question mein sirf 'Royalty' likha ho bina sales word ke → Direct Manufacturing Expense!",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Examples & Practice",
        items: [
          {
            id: "ch7u2-ex1-cost-of-prod",
            topic: "Computing Cost of Goods Manufactured (RM + WIP + Scrap)",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "From the following data find Cost of Goods Manufactured: Op. Raw Material ₹45,000; Purchases of RM ₹2,80,000; Carriage Inward on RM ₹15,000; Cl. Raw Material ₹55,000; Direct Wages ₹1,15,000; Factory Overheads ₹85,000; Op. WIP ₹32,000; Cl. WIP ₹42,000; Sale of Scrap ₹12,000.",
            options: ["₹4,63,000", "₹4,75,000", "₹4,83,000", "₹4,53,000"],
            correctIndex: 0,
            workingSteps: [
              "Step 1: Raw Material Consumed = 45,000 + 2,80,000 + 15,000 − 55,000 = ₹2,85,000.",
              "Step 2: Prime Cost = RM Consumed ₹2,85,000 + Direct Wages ₹1,15,000 = ₹4,00,000.",
              "Step 3: Total Debits in Manufacturing A/c = Op WIP ₹32,000 + Prime Cost ₹4,00,000 + Factory OH ₹85,000 = ₹5,17,000.",
              "Step 4: Less Credits = Cl WIP ₹42,000 + Sale of Scrap ₹12,000 = ₹54,000.",
              "Step 5: Cost of Goods Manufactured = 5,17,000 − 54,000 = **₹4,63,000**!",
            ],
            hinglishExplanation:
              "Option (A) **₹4,63,000** sahi hai! Sequence pakad lo: `Op WIP + RM Consumed + Direct Wages + Factory OH − Cl WIP − Scrap = Cost of Production`!",
            calcHint: "32000 + (45000 + 280000 + 15000 - 55000) + 115000 + 85000 - 42000 - 12000 =",
          },
          {
            id: "ch7u2-ex2-mfg-trading-gp",
            topic: "Manufacturing Cost → Trading A/c Gross Profit",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "Cost of Goods Produced transferred from Manufacturing A/c = ₹4,63,000. Opening Stock of Finished Goods = ₹65,000; Closing Stock of Finished Goods = ₹78,000; Sales = ₹6,10,000; Office Rent = ₹40,000. Find Gross Profit.",
            options: ["₹1,60,000", "₹1,20,000", "₹1,47,000", "₹1,34,000"],
            correctIndex: 0,
            workingSteps: [
              "Trading A/c Dr.: Opening FG ₹65,000 + Cost of Goods Produced ₹4,63,000 = ₹5,28,000.",
              "Trading A/c Cr.: Sales ₹6,10,000 + Closing FG ₹78,000 = ₹6,88,000.",
              "Gross Profit = 6,88,000 − 5,28,000 = **₹1,60,000**! (Office Rent ₹40,000 P&L A/c mein jaayega, Trading mein nahin!).",
            ],
            hinglishExplanation:
              "Option (A) **₹1,60,000** bilkul sahi hai! Office Rent indirect expense hai isliye Gross Profit ko affect nahin karta.",
            calcHint: "610000 + 78000 - 65000 - 463000 =",
          },
          {
            id: "ch7u2-ex3-dep-allocation",
            topic: "Splitting Shared Factory & Office Expenses",
            difficulty: "Tricky",
            questionType: "Practical Problem",
            question:
              "Factory & Office occupy one building (Rent ₹1,20,000 shared 3:1). Plant & Machinery = ₹4,00,000 (Dep 15%), Office Furniture = ₹1,00,000 (Dep 10%), Delivery Van = ₹2,00,000 (Dep 20%). How much goes to Manufacturing A/c Dr. vs P&L A/c Dr.?",
            options: [
              "Manufacturing A/c Dr. ₹1,50,000; P&L A/c Dr. ₹80,000",
              "Manufacturing A/c Dr. ₹1,90,000; P&L A/c Dr. ₹40,000",
              "Manufacturing A/c Dr. ₹1,20,000; P&L A/c Dr. ₹1,10,000",
              "Manufacturing A/c Dr. ₹90,000; P&L A/c Dr. ₹1,40,000",
            ],
            correctIndex: 0,
            workingSteps: [
              "Rent split 3:1 → Factory Rent = 1,20,000 × 3/4 = ₹90,000 (Mfg); Office Rent = ₹30,000 (P&L).",
              "Plant Dep (15% of 4,00,000) = ₹60,000 → Mfg A/c Dr.",
              "Office Furniture Dep (10% of 1,00,000) = ₹10,000 + Delivery Van Dep (20% of 2,00,000) = ₹40,000 → P&L Dr.",
              "Total Manufacturing Dr. = 90,000 + 60,000 = **₹1,50,000**; Total P&L Dr. = 30,000 + 10,000 + 40,000 = **₹80,000**!",
            ],
            hinglishExplanation:
              "Option (A) sahi hai! Delivery Van selling expense hai (P&L Dr.), factory manufacturing nahin!",
          },
          {
            id: "ch7u2-ex4-tf-wip",
            topic: "WIP & Scrap Placement (ICAI Q1)",
            difficulty: "Basic",
            questionType: "True / False (ICAI Q1)",
            question:
              "State True or False: 'Closing stock of Work-in-Progress is shown on the Credit side of the Trading Account.'",
            options: [
              "FALSE — Closing WIP is credited to the Manufacturing Account (and shown as a Current Asset in Balance Sheet); Finished Goods go to Trading A/c.",
              "TRUE — All closing inventories are credited to the Trading Account.",
            ],
            correctIndex: 0,
            workingSteps: [
              "Manufacturing A/c handles Raw Material & Work-in-Progress (WIP).",
              "Trading A/c handles Finished Goods only.",
            ],
            hinglishExplanation:
              "Statement **FALSE** hai! WIP Manufacturing A/c ke Cr. mein aur Finished Goods Trading A/c ke Cr. mein jaate hain!",
          },
        ],
      },
    ],
  },

  {
    id: "ch8-npo",
    badge: "08",
    group: "final",
    moduleLabel: "Module 2 · Clubs, Hospitals & Trusts",
    title: "Financial Statements of Not-for-Profit Organisations (R&P, I&E & Subscription)",
    marksWeightage: "10–15 Marks (Guaranteed!)",
    updateNote:
      "Jan / May / Sept 2027 ICAI Focus: Receipts & Payments A/c + Opening Balance Sheet (for Missing Capital Fund) + Subscription T-Account + Medicines/Stationery Consumed + Special Fund Accounting + Closing Balance Sheet complete package!",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "ch9-npo-subscription",
    diagramIds: ["ch9-npo-subscription"],
    workingNotesBlueprint: {
      title: "ICAI Working Notes & Tally Guide (Ch 08 · NPO Accounts)",
      subtitle:
        "NPO 15-mark exam questions mein examiner 3 compulsory Working Notes expect karta hai: Opening Balance Sheet (Capital Fund), Subscription Account, aur Consumables (Creditors + Stock) Account!",
      items: [
        {
          wnLabel: "W.N. 1 · Opening Balance Sheet",
          topic: "Find Missing Opening Capital Fund",
          howToMake:
            "Question ke opening balances (1 April Cash, Furniture, Building, O/S Sub vs Op Advance Sub, Bank Loan) se `Assets − Liabilities = Capital Fund` derive karo.",
          icaiPreference:
            "Closing B/S ke andar `Opening Cap Fund + Surplus + Life Membership + Capitalised Entrance Fee` inner-column mein dikhao.",
        },
        {
          wnLabel: "W.N. 2 · Subscription A/c",
          topic: "Current Year Earned Income vs Total Cl. Arrears",
          howToMake:
            "T-Account mein 4 corners daalo: `Op O/S Dr. | Cl Adv Dr. | Op Adv Cr. | Cl O/S Cr.` — remember purane arrears 'still in arrear' closing B/S mein judte hain!",
          icaiPreference:
            "Statement se zyada Subscription T-Ledger format examiners ko pasand aata hai.",
        },
        {
          wnLabel: "W.N. 3 · Consumables & Funds",
          topic: "Medicines/Stationery Consumed & Tournament Fund",
          howToMake:
            "Creditors A/c se Credit Purchases nikaalkar `Op Stock + Total Purchases − Cl Stock = I&E Dr.` dikhao. Special Funds ko B/S mein hi Plus/Minus rakho.",
          icaiPreference:
            "Receipts & Payments se non-cash aur Capital items ko I&E mein mat daalna; har Fund Asset opposite Assets side dikhao.",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Formats & Dr/Cr Logic",
        items: [
          {
            id: "ch9-f0-receipts-payments",
            topic: "Receipts & Payments Account (Real Cash A/c)",
            name: "Receipts & Payments Account Format (Cash Basis Summary A/c)",
            formatSpec: {
              kind: "ledger",
              entityHeader: "In the Books of Star Sports & Cultural Club",
              title: "Receipts & Payments Account",
              periodHeader: "For the year ended 31st March, 2027",
              subtitle:
                "Summarised Cash Book (Real Account): All Cash/Bank Inflows Dr. | All Cash/Bank Outflows Cr. (Capital + Revenue, Any Year!)",
              drRows: [
                { date: "Apr 01", particulars: "To Balance b/d (Cash + Bank)", amount: "45,000" },
                {
                  date: "Year",
                  particulars: "To Subscriptions (Prev + Curr + Next Yr)",
                  amount: "1,47,000",
                },
                {
                  date: "Year",
                  particulars: "To General Donations & Locker Rent",
                  amount: "47,000",
                },
                {
                  date: "Year",
                  particulars: "To Life Membership Fees (Capital Receipt)",
                  amount: "30,000",
                },
                {
                  date: "Year",
                  particulars: "To Sale of Old Furniture (Cash Proceeds)",
                  amount: "6,000",
                },
              ],
              crRows: [
                { date: "Year", particulars: "By Salaries & Honorarium Paid", amount: "1,10,000" },
                {
                  date: "Year",
                  particulars: "By Creditors for Sports Material Paid",
                  amount: "35,000",
                },
                {
                  date: "Year",
                  particulars: "By New Sports Equipment Purchased (Capital)",
                  amount: "60,000",
                },
                {
                  date: "Year",
                  particulars: "By Match Expenses (Tournament Fund)",
                  amount: "22,000",
                },
                {
                  date: "Mar 31",
                  particulars: "By Balance c/d (Closing Cash + Bank)",
                  amount: "48,000",
                  isBalance: true,
                },
              ],
              drTotal: "2,75,000",
              crTotal: "2,75,000",
              postTotalDrRows: [
                {
                  date: "Apr 01",
                  particulars: "To Balance b/d (Goes to Closing B/S Asset!)",
                  amount: "48,000",
                  isBalance: true,
                },
              ],
              balanceNote:
                "Notice: Sale of Furniture ₹6,000 aur Purchase of Equipment ₹60,000 R&P mein aaye (Cash flow!), par Income & Expenditure mein nahin jaate (sirf unka Loss/Dep jaata hai!).",
            },
            decoders: [
              {
                symbolOrLine: "All Years + Both Capital & Revenue Cash",
                fullTitle: "Real Account Cash Summary (No Accruals, No Depreciation!)",
                side: "Both",
                meaning:
                  "R&P mein pichhle saal ke arrears, agle saal ke advance, aur Building/Equipment jaise Capital items — sab aate hain basharte CASH aaya ya gaya ho!",
                whyDrOrCr:
                  "Real Account Rule: Cash/Bank Receipt = Debit (Left); Cash/Bank Payment = Credit (Right).",
                howDerived:
                  "Opening Balance b/d (₹45k) Opening Balance Sheet mein jaata hai aur Closing Balance c/d (₹48k) Closing Balance Sheet mein jaata hai.",
              },
            ],
            hinglishOrigin:
              "Kayi baar ICAI ulta question deta hai: Income & Expenditure A/c aur Adjustments dekar poochhta hai 'Prepare Receipts & Payments Account'! Ya I&E banane se pehle R&P ke har item ko classify karne ke liye iska exact handwritten format samajhna zaroori hai.",
            whenToUse: "Jab R&P se I&E banana ho OR I&E se R&P reverse-engineer karna ho.",
            workedExample:
              "Opening ₹45,000 + Total Receipts ₹2,30,000 − Total Payments ₹2,27,000 = Closing Cash/Bank **₹48,000**!",
            examTrap:
              "R&P mein kabhi bhi `Depreciation`, `Outstanding Salary`, ya `Bad Debts` mat daalna — yeh sab Non-Cash items hain!",
            workingNotesGuide: {
              title: "Every I&E Item → Cash Conversion via Op/Cl O/S & Advance",
              steps: [
                "Jab I&E se R&P banana ho ya Cash balance missing ho, har receipt/payment ka exact accrual-to-cash bridge dikhao.",
                "`Income + Op O/S − Cl O/S − Op Adv + Cl Adv` aur Capital purchases/sales alag W.N. mein show karo.",
              ],
              icaiTip:
                "R&P heading mein 'Receipts (Dr.)' aur 'Payments (Cr.)' clear columns rakhna ('Particulars' mat likh dena!).",
            },
            chartId: "ch9-npo-chart",
          },
          {
            id: "ch9-f1-subscription-ledger",
            topic: "Subscription Account (T-Form)",
            name: "Subscription A/c Format: Op/Cl Outstanding & Advance Kyu Dr/Cr Hote Hain?",
            formatSpec: {
              kind: "ledger",
              entityHeader: "In the Books of Star Sports & Cultural Club",
              title: "Subscription Account",
              periodHeader: "For the year ended 31st March, 2027",
              subtitle: "4 Corners Rule: Op O/S (Dr.) | Cl Adv (Dr.) | Op Adv (Cr.) | Cl O/S (Cr.)",
              drRows: [
                {
                  date: "Apr 01",
                  particulars: "To Outstanding Subscription b/d (Op. Asset)",
                  amount: "12,000",
                },
                {
                  date: "Mar 31",
                  particulars: "To Income & Expenditure A/c (Bal. Fig ✓)",
                  amount: "1,50,000",
                  isBalance: true,
                },
                {
                  date: "Mar 31",
                  particulars: "To Advance Subscription c/d (Cl. Liability)",
                  amount: "8,000",
                },
              ],
              crRows: [
                {
                  date: "Apr 01",
                  particulars: "By Advance Subscription b/d (Op. Liability)",
                  amount: "5,000",
                },
                {
                  date: "Year",
                  particulars: "By Bank / Receipts & Payments (Cash Recd)",
                  amount: "1,47,000",
                },
                {
                  date: "Mar 31",
                  particulars: "By Outstanding Subscription c/d (Cl. Asset)",
                  amount: "18,000",
                },
              ],
              drTotal: "1,70,000",
              crTotal: "1,70,000",
              postTotalDrRows: [
                {
                  date: "Apr 01",
                  particulars: "To O/S Subscription b/d (Closing Asset)",
                  amount: "18,000",
                  isBalance: true,
                },
              ],
              postTotalCrRows: [
                {
                  date: "Apr 01",
                  particulars: "By Advance Subscription b/d (Closing Liab)",
                  amount: "8,000",
                  isBalance: true,
                },
              ],
              balanceNote:
                "Cross-Check Formula: 1,47,000 (Recd) − 12,000 (Op O/S) + 18,000 (Cl O/S) + 5,000 (Op Adv) − 8,000 (Cl Adv) = ₹1,50,000 Income!",
            },
            decoders: [
              {
                symbolOrLine: "Opening O/S on Dr. (Asset)",
                fullTitle: "Asset Account Ka Normal Opening Balance",
                side: "Dr",
                meaning:
                  "Saal ke start mein members se jo subscription lena baaki tha = Club ka Asset (+A → Dr. b/d).",
                whyDrOrCr:
                  "Closing O/S isi wajah se opposite side Cr. mein 'c/d' banta hai aur Closing Balance Sheet mein Asset side jaata hai!",
                howDerived: "Real/Personal Asset balance rule.",
              },
              {
                symbolOrLine: "Opening Advance on Cr. (Liability)",
                fullTitle: "Unearned Income Liability Ka Opening Balance",
                side: "Cr",
                meaning:
                  "Pichhle saal hi is saal ka paisa advance mil gaya tha = Liability (+L → Cr. b/d).",
                whyDrOrCr:
                  "Closing Advance opposite side Dr. mein 'c/d' likhkar Closing Balance Sheet ki Liability side jaata hai!",
                howDerived:
                  "Current year ka paisa pichhle saal mila tha, toh is saal ki income mein +ADD (Cr.) hota hai!",
              },
            ],
            hinglishOrigin:
              "Receipts & Payments mein pichhle saal, is saal aur agle saal teeno ka cash ek saath mila hota hai. Income & Expenditure mein sirf **is saal ki earned subscription** dikhane ke liye Subscription T-Account sabse clean machine hai!",
            whenToUse:
              "Har NPO question mein — especially jab '200 Members × ₹750 = ₹1,50,000' dekar Closing O/S balancing figure nikaalni ho!",
            workedExample:
              "Agar question de: 200 members @ ₹750 = ₹1,50,000 (To I&E fixed!), toh Closing O/S balancing figure nikal aayega — aur purane arrears 'still in arrear' alag se add honge!",
            examTrap:
              "'Subscription in arrears for 2025-26 ₹12,000, out of which ₹10,000 received during 2026-27' ⇒ Matlab ₹2,000 ABHI BHI arrear (receivable) hai! Closing Balance Sheet mein `2025-26 arrears ₹2,000 + 2026-27 arrears` dono milakar dikhengi!",
            workingNotesGuide: {
              title: "W.N. 2 — Subscription T-Account with Year-Wise Arrears Breakup",
              steps: [
                "Har NPO question mein Subscription T-Account W.N. 2 ke roop mein dikhao — especially jab `Member Count × Fee` diya ho.",
                "Agar pichhle saal ka kuch hissa abhi bhi baki ho, toh Closing O/S ke bracket mein `(2025–26: ₹2,000 + 2026–27: ₹16,000)` alag likho!",
              ],
              icaiTip:
                "Examiner ko Statement approach se zyada **T-Account format** pasand aata hai kyunki isse Closing O/S directly Balancing Figure nikalta hai!",
            },
            chartId: "ch9-npo-chart",
          },
          {
            id: "ch9-f2-ie-format",
            topic: "Income & Expenditure Account",
            name: "Income & Expenditure A/c Format (Expenditure = Dr. | Income = Cr.)",
            formatSpec: {
              kind: "t-statement",
              entityHeader: "In the Books of Star Sports & Cultural Club",
              title: "Income & Expenditure Account",
              periodHeader: "For the year ended 31st March, 2027",
              subtitle:
                "Bilkul P&L A/c jaisa Nominal Account: Dr. = Expenses (Revenue) | Cr. = Incomes (Revenue)",
              leftHeading: "Expenditure",
              rightHeading: "Income",
              leftRows: [
                { particulars: "To Salaries", inner: "1,10,000", outer: "" },
                {
                  particulars: "Add: Closing O/S − Less: Op. O/S",
                  inner: "10,000",
                  outer: "1,20,000",
                  indent: 1,
                },
                { particulars: "To Sports Material / Stationery Consumed", outer: "38,000" },
                { particulars: "To Depreciation on Sports Equip / Building", outer: "15,000" },
                { particulars: "To Loss on Sale of Old Furniture (BV − Sale)", outer: "3,000" },
                {
                  particulars: "To Surplus (Excess of Income over Exp → Cap Fund)",
                  outer: "29,000",
                  isBold: true,
                },
                { particulars: "Total (Expenditure)", outer: "2,05,000", isTotal: true },
              ],
              rightRows: [
                { particulars: "By Subscription (Current Year Earned)", outer: "1,50,000" },
                { particulars: "", outer: "" },
                { particulars: "By General Donations & Entrance Fees", outer: "35,000" },
                { particulars: "By Sale of Old Newspapers / Locker Rent", outer: "12,000" },
                { particulars: "By Profit on Annual Sports Event", outer: "8,000" },
                { particulars: "", outer: "" },
                { particulars: "Total (Income)", outer: "2,05,000", isTotal: true },
              ],
            },
            decoders: [
              {
                symbolOrLine: "Surplus / Deficit (Not Net Profit)",
                fullTitle: "Excess of Income over Expenditure",
                side: "Dr",
                meaning:
                  "NPO profit kamane ke liye nahin banta, isliye Profit ko 'Surplus' aur Capital ko 'Capital Fund' (General Fund) bolte hain.",
                whyDrOrCr:
                  "Surplus Balance Sheet ke Capital Fund mein ADD hota hai; Deficit LESS hota hai.",
                howDerived:
                  "Receipts & Payments ka Opening/Closing Cash I&E mein KABHI nahin aata — Opening Cash Opening Balance Sheet mein aur Closing Cash Closing B/S mein jaata hai!",
              },
            ],
            hinglishOrigin:
              "Club/Trust ko Tax aur Members ko dikhana hota hai ki saal bhar ke operational kharche members ki subscription aur general income se poore hue ya deficit aaya. Wahi Accrual report Income & Expenditure A/c hai!",
            whenToUse: "Every NPO financial statements problem.",
            workedExample:
              "Total Revenue Income ₹2,05,000 − Total Revenue Expenditure ₹1,76,000 = Surplus ₹29,000 → Added to Opening Capital Fund in Closing Balance Sheet!",
            examTrap:
              "Special Donation (e.g., Donation for Building / Pavilion) aur Endowment Fund I&E Cr. mein KABHI nahin jaate — seedha Balance Sheet Liabilities mein capitalise hote hain!",
            workingNotesGuide: {
              title: "Cross-Reference Every Adjusted Line to W.N. 2 & W.N. 3",
              steps: [
                "Har NPO Final Accounts question mein Expenditure aur Income items ke saamne W.N. tags daalo.",
                "`To Sports Material Consumed (W.N. 3)` aur `By Subscription (W.N. 2)` dikhakar neat inner column adjustments show karo.",
              ],
              icaiTip:
                "Surplus ke bracket mein '(Excess of Income over Expenditure transferred to Capital Fund)' likhna proper ICAI terminology hai.",
            },
            chartId: "ch9-npo-chart",
          },
          {
            id: "ch9-f3-npo-balance-sheets",
            topic: "NPO Opening & Closing Balance Sheets",
            name: "NPO Balance Sheet Format (Capital Fund + Special Funds + Assets)",
            formatSpec: {
              kind: "t-statement",
              entityHeader: "In the Books of Star Sports & Cultural Club",
              title: "Balance Sheet",
              periodHeader: "As at 31st March, 2027",
              subtitle:
                "NO 'To/By' & NO 'Dr./Cr.': Liabilities par Capital Fund + Surplus + Special Funds (Tournament) | Assets par Fixed + Cl. Stock + O/S Sub!",
              isBalanceSheet: true,
              leftHeading: "Liabilities & Funds",
              rightHeading: "Assets",
              leftRows: [
                {
                  particulars: "Capital Fund (Opening — from W.N. 1)",
                  inner: "3,40,000",
                  outer: "",
                  isBold: true,
                },
                {
                  particulars: "Add: Surplus for the year (from I&E)",
                  inner: "29,000",
                  outer: "",
                  indent: 1,
                },
                {
                  particulars: "Add: Life Membership Fees (Capitalised)",
                  inner: "30,000",
                  outer: "3,99,000",
                  indent: 1,
                },
                { particulars: "Tournament / Match Fund (Opening)", inner: "80,000", outer: "" },
                {
                  particulars: "Add: Fund Donations & Fund Interest",
                  inner: "22,000",
                  outer: "",
                  indent: 1,
                },
                {
                  particulars: "Less: Tournament Expenses Paid",
                  inner: "(22,000)",
                  outer: "80,000",
                  indent: 1,
                },
                { particulars: "Creditors for Sports Material (Closing)", outer: "18,000" },
                { particulars: "O/S Salaries & Advance Subscription (Closing)", outer: "18,000" },
                { particulars: "Total Liabilities", outer: "5,15,000", isTotal: true },
              ],
              rightRows: [
                { particulars: "Furniture (Op ₹80k − Sold BV ₹8k − Dep ₹7k)", outer: "65,000" },
                { particulars: "Sports Equipment (Op + ₹60k Add − ₹8k Dep)", outer: "1,42,000" },
                { particulars: "Tournament Fund Investments (Specific Asset)", outer: "80,000" },
                { particulars: "Stock of Sports Material (Closing — W.N. 3)", outer: "22,000" },
                { particulars: "Outstanding Subscription (Closing — W.N. 2)", outer: "18,000" },
                { particulars: "10% Fixed Deposit + Accrued Interest", outer: "1,40,000" },
                { particulars: "Cash & Bank Balances (from R&P c/d)", outer: "48,000" },
                { particulars: "", outer: "" },
                { particulars: "Total Assets", outer: "5,15,000", isTotal: true },
              ],
            },
            decoders: [
              {
                symbolOrLine: "Capital Fund = NPO's Capital (Not 'Owner's Capital')",
                fullTitle: "Surplus + Life Membership + Legacy Added Inside Inner Column",
                side: "Cr",
                meaning:
                  "NPO mein koi ek maalik nahin hota, isliye Net Worth ko **Capital Fund (ya General Fund)** kehte hain — jo Opening Balance Sheet (Assets − Liabilities) se nikalta hai.",
                whyDrOrCr:
                  "Tournament Fund ke Investments Assets side alag dikhte hain aur Tournament Fund Liabilities side alag chalta hai.",
                howDerived: "Opening B/S (W.N. 1) → I&E Surplus → Closing B/S tally!",
              },
            ],
            hinglishOrigin:
              "NPO mein students ko I&E banana toh aata hai par Closing Balance Sheet tally nahin hoti kyunki Opening Capital Fund (W.N. 1), Life Membership, Sold Asset Book Value deduction, aur Tournament Fund Investments ko bhool jaate hain!",
            whenToUse: "Har 10–15 mark NPO problem jisme Balance Sheet banana ho.",
            workedExample:
              "Opening Cap Fund ₹3,40,000 + Surplus ₹29,000 + Life Membership ₹30,000 = ₹3,99,000 → Total Liabilities ₹5,15,000 = Total Assets ₹5,15,000 ✓",
            examTrap:
              "Furniture sale par R&P mein ₹6,000 cash dikha par uski **Book Value ₹8,000** thi → Closing B/S mein Furniture se poori **₹8,000 Book Value** ghatana (₹6,000 nahin!), aur ₹2,000 Loss I&E Dr. mein daalna!",
            workingNotesGuide: {
              title: "W.N. 1 — Statement of Affairs / Opening Balance Sheet (1st April 2026)",
              steps: [
                "Jab Opening Capital Fund question mein na diya ho, pehle W.N. 1 mein Opening Balance Sheet (1st April 2026) banao.",
                "Same 2-column Liabilities/Assets layout banakar `Capital Fund (Balancing Figure)` nikaalo aur Closing B/S mein transfer karo.",
              ],
              icaiTip:
                "Opening B/S mein `Opening O/S Subscription` aur `Opening Advance Subscription` lena mat bhoolna — warna Closing B/S kabhi tally nahin hogi!",
            },
            chartId: "ch9-npo-chart",
          },
          {
            id: "ch9-f4-consumables-format",
            topic: "W.N. 3: Consumables Creditors + Stock",
            name: "Creditors for Medicines / Stationery A/c + Material Consumed Statement Format",
            formatSpec: {
              kind: "ledger",
              entityHeader: "Working Note 3 · Star Hospital / Club",
              title: "Creditors for Medicines Account + Consumed Computation",
              periodHeader: "For the year ended 31st March, 2027",
              subtitle:
                "Step 1: Creditors T-Account se Credit Purchases (₹1,92,000) nikaalo → Step 2: Op Stock + Purchases − Cl Stock = Consumed!",
              drRows: [
                {
                  date: "Apr 01",
                  particulars: "To Advance to Suppliers b/d (Op Adv)",
                  amount: "5,000",
                },
                {
                  date: "Year",
                  particulars: "To Bank / R&P (Cash Paid to Creditors)",
                  amount: "1,80,000",
                },
                {
                  date: "Mar 31",
                  particulars: "To Balance c/d (Closing Creditors)",
                  amount: "34,000",
                },
              ],
              crRows: [
                {
                  date: "Apr 01",
                  particulars: "By Balance b/d (Opening Creditors)",
                  amount: "22,000",
                },
                {
                  date: "Year",
                  particulars: "By Purchases / Stock A/c (Credit Purch — Bal Fig ✓)",
                  amount: "1,92,000",
                  isBalance: true,
                },
                {
                  date: "Mar 31",
                  particulars: "By Advance to Suppliers c/d (Cl Adv)",
                  amount: "5,000",
                },
              ],
              drTotal: "2,19,000",
              crTotal: "2,19,000",
              postTotalCrRows: [
                {
                  date: "Apr 01",
                  particulars: "By Balance b/d (Closing Creditors to B/S)",
                  amount: "34,000",
                  isBalance: true,
                },
              ],
              balanceNote:
                "Step 2 (Material Consumed Statement → I&E Dr.): Opening Stock ₹30,000 + Credit Purchases ₹1,92,000 (above) + Cash Purchases ₹20,000 − Closing Stock ₹42,000 = ₹2,00,000 Medicines Consumed!",
            },
            decoders: [
              {
                symbolOrLine: "Two-Stage Working: Creditors → Stock Consumed",
                fullTitle: "Don't Mix Creditors & Stock in One Formula Blindly!",
                side: "Both",
                meaning:
                  "Creditors A/c batata hai saal bhar mein kitne ki **Purchases** hui; Stock reconciliation batata hai un purchases aur opening stock mein se asli mein kitna **Consume (use)** hua!",
                whyDrOrCr:
                  "Advance paid to suppliers Asset hai (Opening Dr., Closing Cr. in Creditors A/c, aur Closing Balance Sheet Assets mein jaata hai!).",
                howDerived: "Credit Purchases = Paid + Cl Cred + Op Adv − Op Cred − Cl Adv.",
              },
            ],
            hinglishOrigin:
              "Hospital aur Clubs mein `Amount paid for Medicines/Stationery` ke saath Opening/Closing Stock aur Creditors (aur kabhi-kabhi Advance to Suppliers!) diya hota hai. Single formula mein plus/minus bhool jaate hain — yeh T-Account + 2-Step bridge 100% safe hai!",
            whenToUse:
              "Jab question mein 'Payment for Medicines/Sports Material' aur Stock/Creditors balances diye hon.",
            workedExample:
              "Credit Purch ₹1,92,000 + Cash Purch ₹20,000 = Total Purchases ₹2,12,000 → Consumed = ₹30k + ₹2,12k − ₹42k = **₹2,00,000** (I&E Dr.)!",
            examTrap:
              "Agar `Cash Purchases` alag se question mein di hon, toh wo Creditors A/c mein nahin aati — seedhe Step 2 (Total Purchases) mein Credit Purchases ke saath add hoti hai!",
            workingNotesGuide: {
              title: "W.N. 3 — Calculation of Cost of Material Consumed",
              steps: [
                "Jab Medicines, Stationery ya Sports Material ke liye payment aur creditors balances diye hon, pehle `Creditors Account` T-ledger banao.",
                "Neeche 4-line statement likho: `Op Stock + Credit Purch + Cash Purch − Cl Stock = Amount to I&E Dr.`.",
              ],
              icaiTip:
                "Closing Stock, Closing Creditors aur Closing Advance to Suppliers teeno ko Closing Balance Sheet mein place karna mat bhoolna!",
            },
            chartId: "ch9-npo-chart",
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules & Shortcuts",
        items: [
          {
            id: "ch9-r1-consumables-consumed",
            title: "Stationery / Medicines / Sports Material Consumed 2-Step Bridge",
            mode: "working-shortcut",
            timeSaved: "Saves 4 Marks",
            problemType:
              "Amount paid to creditors + Opening/Closing Stock + Opening/Closing Creditors diya ho",
            ruleChain: [
              "1. Find Credit Purchases via Creditors A/c",
              "2. Consumed = Op Stock + Purchases − Cl Stock",
              "3. Consumed → I&E Dr.",
              "4. Cl Stock & Cl Cred → Closing B/S",
            ],
            stepByStep: [
              "Step 1 (Creditors A/c): `Cash Paid + Closing Creditors + Opening Advance − Opening Creditors − Closing Advance = Credit Purchases`.",
              "Step 2 (Add Cash Purchases if any) → `Total Purchases`.",
              "Step 3 (Stock Consumed): `Opening Stock + Total Purchases − Closing Stock = Consumed` (goes to I&E Dr.!).",
            ],
            workedExample:
              "Paid for medicines ₹1,00,000; Op Cred ₹10k, Cl Cred ₹18k ⇒ Purchases = 1,00,000 + 18k − 10k = ₹1,08,000. Op Stock ₹25k, Cl Stock ₹15k ⇒ Consumed = 25k + 1,08k − 15k = **₹1,18,000** (I&E Dr.)!",
            pitfallWarning:
              "Agar question mein 'Purchases of Sports Material' pehle se diya ho, toh Creditors ko dubara adjust MAT karna!",
            chartId: "ch9-npo-chart",
          },
          {
            id: "ch9-r2-fund-accounting",
            title: "Special Fund (Tournament / Prize / Match Fund) Zero-Error Rule",
            mode: "golden-rule",
            timeSaved: "100% Accuracy",
            problemType:
              "Tournament Fund, Donations for Tournament, Interest on Tournament Fund Inv, Tournament Expenses",
            ruleChain: [
              "Keep Inside Balance Sheet Liability",
              "Add: Fund Donations & Fund Inv. Interest",
              "Less: Fund Expenses",
              "Only If Negative → Balance to I&E Dr.!",
            ],
            stepByStep: [
              "Balance Sheet Liability Side mein `Opening Fund + Specific Donations + Fund Investment Interest − Fund Expenses` dikhao.",
              "I&E Account mein iska EK BHI RUPAYA nahin jaayega (jab tak Fund positive rahe)!",
              "Sirf agar `Fund Expenses > Total Fund` ho jaaye, tab excess kharcha (Deficit) I&E Expenditure (Dr.) mein jaata hai aur Fund B/S mein Nil ho jaata hai!",
            ],
            workedExample:
              "Match Fund ₹80,000 + Sale of Match Tickets ₹25,000 − Match Expenses ₹1,20,000 = Negative ₹15,000 ⇒ B/S mein Match Fund = ₹0, aur ₹15,000 I&E Dr. mein!",
            pitfallWarning:
              "General 'Interest on Investments' (without 'Fund' word) I&E Cr. mein jaata hai; sirf 'Interest on Match Fund Investments' Match Fund mein add hota hai!",
          },
          {
            id: "ch9-r3-confuse-mat-hona",
            title:
              "Confuse Mat Hona (Ch 08 NPO Traps): Still-in-Arrear Subscription, Specific Fund Deficit, Asset Sale & Cash Consumables",
            mode: "golden-rule",
            timeSaved: "Saves 5–7 Marks",
            problemType:
              "NPO adjustments jahan Old Arrears, Fund Interest, Old Asset vs Scrap Sale, aur Consumables galat hote hain",
            ruleChain: [
              "Uncollected Old Arrear = STILL Asset in Closing B/S!",
              "Specific Fund Deficit ONLY → I&E Dr. (Excess stays Liability!)",
              "Consumables Cash Purchases → Skip Creditors A/c, Add Direct!",
            ],
            stepByStep: [
              "Trap 1 (Last Year Arrear 'Still in Arrear'): Agar 1.4.2026 ko arrear ₹22,000 tha aur ₹15,000 mila → Bacha **₹7,000** khatam nahin hua! Closing B/S Asset mein `Current Yr O/S + ₹7,000` dono likho (aur Subscription A/c mein Member × Rate ke time yeh ₹7,000 dhyaan rakhna!).",
              "Trap 2 (Specific Fund Surplus vs Excess Expense Deficit): Match Fund ₹80,000 − Expenses ₹70,000 = +₹10,000 B/S Liability (I&E mein ₹0). Agar Expenses ₹95,000 > Fund ₹80,000 → **SIRF ₹15,000 Deficit I&E Expenditure (Dr.)** mein jaayega, B/S mein Fund ₹0!",
              "Trap 3 (Sale of Old Asset vs Old Newspaper): R&P Receipt mein `'Sale of Old Furniture ₹9,000 (Book Value ₹12,000)'` dikhe → I&E Cr. mein ₹9,000 MAT likhna! Asset se **₹12,000 BV minus** aur I&E Dr. mein sirf **Loss ₹3,000** dikhao! (Par `'Sale of Old Newspapers / Grass'` poora I&E Cr. jaata hai).",
              "Trap 4 (Consumables with Cash Purchases): Sports Material / Medicines ka Creditors A/c sirf **Credit Purchases** deta hai. Agar R&P mein `'Cash Purchases'` alag diye hon, toh unhe Creditors A/c mein mat daalna — seedha `Op Stock + Cash Purch + Credit Purch − Cl Stock` karo!",
              "Trap 5 (Government Grant for Building vs Maintenance): Capital Grant for Building/Equipment = **B/S Capital Fund/Grant Liability**; Maintenance/Salary Grant = **I&E Credit**!",
            ],
            workedExample:
              "Medicines Opening Stock ₹20k, Cl Stock ₹30k; Paid to Creditors ₹1,00k (Op Cred ₹15k, Cl Cred ₹25k) + Cash Purchases ₹40k. Credit Purch = 1,00k + 25k − 15k = ₹1,10k. Total Purch = 1,10k + 40k = ₹1,50k. Consumed in I&E Dr. = 20k + 1,50k − 30k = ₹1,40,000!",
            pitfallWarning:
              "Subscriptions 'for the year 2025–26' aur Opening O/S compare karna mat bhoolna — agar wording 'received IN respect of 2025–26' vs 'still in arrear for 2025–26' ho toh T-ledger bilkul exact nikaalta hai!",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory & True/False",
        items: [
          {
            id: "ch9-t1-rp-vs-ie",
            topic: "Nature of Receipts & Payments vs Income & Expenditure & Capital Fund",
            hinglishExplanation:
              "Receipts & Payments sirf ek summarized Cash Book hai (Opening Cash se Closing Cash tak). Isme Capital items (Machinery kharidi, Building donation) aur pichhle/agle saal ka cash sab aata hai. Income & Expenditure accrual basis par sirf Current Year Revenue items dikhata hai.",
            englishDefinition:
              "Receipts and Payments Account is a summary of cash and bank transactions prepared on cash basis; Income and Expenditure Account is a nominal account prepared on accrual basis to ascertain surplus or deficit of a not-for-profit organisation.",
            keywords: [
              "summary of cash",
              "cash basis",
              "nominal account",
              "accrual basis",
              "surplus or deficit",
            ],
            propertiesOrRules: [
              {
                label: "Opening Capital Fund",
                text: "Agar missing ho toh Opening Balance Sheet (All Opening Assets − All Opening Liabilities) banakar Balancing Figure nikaalte hain!",
              },
              {
                label: "Legacy",
                text: "Will se mila daan — general purpose ho toh Capitalised (unless specifically stated recurring revenue).",
              },
              {
                label: "Life Membership",
                text: "Once-in-a-lifetime fee → Always Capitalised (Balance Sheet Capital Fund / Life Membership Fund)!",
              },
            ],
            exceptionsOrTraps: [
              "True/False Trap: 'Receipts and Payments Account records only revenue receipts and revenue payments' → FALSE! It records BOTH capital and revenue cash receipts/payments of all periods.",
              "True/False Trap: 'Depreciation on Fixed Assets is recorded on the Payment side of Receipts & Payments Account' → FALSE! Depreciation is a non-cash item, so it appears ONLY in Income & Expenditure A/c (and B/S).",
            ],
            exceptionKeywords: ["BOTH capital and revenue", "non-cash"],
            example:
              "Purchase of Sports Equipment ₹50,000 → R&P Payment side ₹50,000; I&E Dr. ONLY Depreciation; Closing B/S Asset Equipment!",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "Receipts & Payments A/c",
            aMeans:
              "Real Account (Cash Basis). Capital + Revenue + All years included. Opening & Closing Cash/Bank balance dikhata hai.",
            b: "Income & Expenditure A/c",
            bMeans:
              "Nominal Account (Accrual Basis). Only Revenue + Only Current Year. Surplus/Deficit dikhata hai (no Cash balance!).",
            whyDifferent:
              "R&P Cash flow summary hai; I&E P&L ki tarah operational performance summary hai.",
            examTip:
              "Non-cash items (Depreciation, Loss on sale of asset, O/S expenses) sirf I&E mein aate hain, R&P mein kabhi nahin!",
          },
          {
            a: "General Donation / Entrance Fee (Revenue)",
            aMeans: "Normal recurring income without specific condition → I&E Cr. side.",
            b: "Specific Donation (e.g., Library / Building)",
            bMeans:
              "Khaas purpose ke liye tied donation → Balance Sheet Liability Side (Capital Receipt).",
            whyDifferent:
              "Specific donation ko club apni marzi se aam kharchon mein use nahin kar sakta, isliye wo Liability hai.",
            examTip: "Life Membership Fee hamesha Capitalised hota hai!",
          },
          {
            a: "Sale of Old Fixed Asset (e.g. Furniture / Sports Equip)",
            aMeans:
              "Capital Asset becha — Cash R&P Receipt mein aaya, Asset Book Value B/S se ghati, sirf Profit/Loss I&E mein gaya!",
            b: "Sale of Old Newspapers / Periodicals / Grass",
            bMeans:
              "Inki koi Asset value B/S mein nahin hoti — poora Cash Receipt seedha I&E Credit side Income ban jaata hai!",
            whyDifferent:
              "Fixed Asset pehle se Balance Sheet mein khada tha isliye poori sale price Income nahin hai (double counting hogi!); Newspapers kabhi Asset nahin the!",
            examTip:
              "Auction / Charity show proceeds I&E Cr. hote hain jab tak specific Building Fund na likha ho!",
          },
          {
            a: "Interest on Specific Fund Investments (e.g. Tournament Fund Inv)",
            aMeans:
              "Yeh kamai sirf usi Special Fund ke liye tied hai → B/S Liability mein **Usi Fund mein ADD** hogi (I&E mein nahin!).",
            b: "General Interest on Investments / Bank FD",
            bMeans:
              "Kisi fund ke saath tag nahin hai → Club ki aam kamai → **Income & Expenditure A/c Credit** side!",
            whyDifferent:
              "Earmarked fund se earned income bhi earmarked (restricted) hoti hai; general interest unrestricted revenue hai!",
            examTip:
              "Tournament Fund Expenses agar Fund + Interest se zyada hon tabhi excess I&E Dr. mein aata hai!",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Examples & Practice",
        items: [
          {
            id: "ch9-ex1-sub-members-trick",
            topic: "Subscription A/c with Member Count & Arrears Still Due",
            difficulty: "Tricky",
            questionType: "Practical Problem",
            question:
              "A club has 250 members each paying ₹1,000 annual subscription. R&P shows ₹2,35,000 received during 2026–27 (including ₹15,000 for 2025–26 and ₹10,000 in advance for 2027–28). On 1.4.2026, Subscriptions in Arrear were ₹22,000 and Advance was ₹5,000. Find Closing O/S Subscription (Total Arrears) in Balance Sheet on 31.3.2027.",
            options: ["₹42,000 (₹7,000 old + ₹35,000 current)", "₹35,000", "₹45,000", "₹30,000"],
            correctIndex: 0,
            workingSteps: [
              "Step 1: Current Year I&E Income FIXED = 250 members × ₹1,000 = ₹2,50,000!",
              "Step 2: Current Year 2026–27 ke liye actual cash kitna mila? Total ₹2,35,000 − ₹15,000 (last yr) − ₹10,000 (next yr) = ₹2,10,000!",
              "Step 3: Pichhle saal (2025–26) ka Advance jo is saal ke liye mila tha = ₹5,000 ⇒ Current year ki total receipt = 2,10,000 + 5,000 = ₹2,15,000.",
              "Step 4: Is saal (2026–27) ka Closing O/S = 2,50,000 − 2,15,000 = **₹35,000**.",
              "Step 5: Pichhle saal (2025–26) ke ₹22,000 mein se ₹15,000 mile → **₹7,000 ABHI BHI arrear** hai! Total Closing O/S in Balance Sheet = 35,000 + 7,000 = **₹42,000**!",
            ],
            solutionFormat: {
              kind: "ledger",
              title: "Subscription Account (Check Every Figure!)",
              drRows: [
                {
                  date: "Apr 01",
                  particulars: "To O/S Subscription b/d (2025–26)",
                  amount: "22,000",
                },
                {
                  date: "Mar 31",
                  particulars: "To Income & Expenditure (250 × 1,000)",
                  amount: "2,50,000",
                },
                {
                  date: "Mar 31",
                  particulars: "To Advance Subscription c/d (2027–28)",
                  amount: "10,000",
                },
              ],
              crRows: [
                { date: "Apr 01", particulars: "By Advance Subscription b/d", amount: "5,000" },
                {
                  date: "Year",
                  particulars: "By Bank / R&P (Total Cash Recd)",
                  amount: "2,35,000",
                },
                {
                  date: "Mar 31",
                  particulars: "By O/S Subscription c/d (Bal. Fig ✓)",
                  amount: "42,000",
                  isBalance: true,
                },
              ],
              drTotal: "2,82,000",
              crTotal: "2,82,000",
              postTotalDrRows: [
                {
                  date: "Apr 01",
                  particulars: "To O/S Subscription b/d",
                  amount: "42,000",
                  isBalance: true,
                },
              ],
              postTotalCrRows: [
                {
                  date: "Apr 01",
                  particulars: "By Advance Subscription b/d",
                  amount: "10,000",
                  isBalance: true,
                },
              ],
              balanceNote:
                "Dekho T-Account ne bina kisi jhanjhat ke exact ₹42,000 Total Closing O/S nikaal diya (2,82,000 − 2,40,000 = 42,000)!",
            },
            hinglishExplanation:
              "Option (A) **₹42,000** bilkul sahi hai! Jab T-Account banate ho toh pichhle saal ke bache ₹7,000 aur is saal ke ₹35,000 dono automatically ₹42,000 mein merge hokar sahi Total Closing O/S de dete hain!",
            calcHint: "22000 + 250000 + 10000 - 5000 - 235000 =",
          },
          {
            id: "ch9-ex2-medicines-consumed",
            topic: "Hospital Medicines Consumed (Stock + Creditors + Advances)",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "Payment for medicines during 2026–27 = ₹1,80,000. On 1.4.2026: Stock ₹30,000, Creditors ₹22,000. On 31.3.2027: Stock ₹42,000, Creditors ₹34,000. Also Cash purchases of medicines = ₹20,000. Find amount debited to Income & Expenditure A/c.",
            options: ["₹2,00,000", "₹1,80,000", "₹1,92,000", "₹1,76,000"],
            correctIndex: 0,
            workingSteps: [
              "Step 1: Credit Purchases (from Creditors A/c) = Cash Paid ₹1,80,000 + Cl Creditors ₹34,000 − Op Creditors ₹22,000 = ₹1,92,000.",
              "Step 2: Total Purchases = Credit ₹1,92,000 + Cash Purchases ₹20,000 = ₹2,12,000.",
              "Step 3: Medicines Consumed = Op Stock ₹30,000 + Total Purchases ₹2,12,000 − Cl Stock ₹42,000 = **₹2,00,000**!",
            ],
            hinglishExplanation:
              "Option (A) **₹2,00,000** sahi hai! Yaad rakho: Cash purchases + Credit purchases dono add karke Stock adjust karne par exact Consumed nikalta hai.",
            calcHint: "180000 + 34000 - 22000 + 20000 + 30000 - 42000 =",
          },
          {
            id: "ch9-ex3-tf-npo-asset",
            topic: "Sale of Old Asset in NPO (ICAI Q1)",
            difficulty: "Basic",
            questionType: "True / False (ICAI Q1)",
            question:
              "State True or False: 'The entire sale proceeds of old furniture (Book Value ₹8,000 sold for ₹6,000) appearing in Receipts & Payments Account should be credited to Income & Expenditure Account.'",
            options: [
              "FALSE — Sale proceeds ₹6,000 are Capital Receipts (never I&E); ONLY the Loss on sale ₹2,000 (8,000 − 6,000) is debited to Income & Expenditure A/c.",
              "TRUE — All receipts in R&P except donations are transferred to I&E Cr.",
            ],
            correctIndex: 0,
            workingSteps: [
              "Furniture asset bikne par ₹6,000 milna Capital Receipt hai (Asset kam hua ₹8,000 se).",
              "Sirf Loss (₹2,000) ya Profit I&E A/c mein jaata hai.",
            ],
            hinglishExplanation:
              "Statement **FALSE** hai! Asset sale ke poore proceeds kabhi I&E mein nahin jaate — sirf Profit/Loss jaata hai!",
          },
          {
            id: "ch9-ex4-opening-cap-fund",
            topic: "Finding Opening Capital Fund",
            difficulty: "Basic",
            questionType: "Practical Problem",
            question:
              "On 1.4.2026, a Sports Club has Cash in Hand ₹15,000, Furniture ₹60,000, Outstanding Subscription ₹8,000, Subscription Received in Advance ₹4,000, and Bank Loan ₹25,000. Find Opening Capital Fund.",
            options: ["₹54,000", "₹62,000", "₹46,000", "₹79,000"],
            correctIndex: 0,
            workingSteps: [
              "Opening Assets = Cash 15,000 + Furniture 60,000 + O/S Sub 8,000 = ₹83,000.",
              "Opening Liabilities = Sub Advance 4,000 + Bank Loan 25,000 = ₹29,000.",
              "Opening Capital Fund = 83,000 − 29,000 = **₹54,000**!",
            ],
            hinglishExplanation:
              "Sahi jawab **₹54,000**! Opening Balance Sheet mein Assets − Liabilities = Capital Fund!",
          },
        ],
      },
    ],
  },

  {
    id: "ch9-incomplete-records",
    badge: "09",
    group: "final",
    moduleLabel: "Module 2 · Single Entry System",
    title: "Accounts from Incomplete Records (Statement of Affairs & Conversion)",
    marksWeightage: "5–10 Marks",
    updateNote:
      "Jan / May / Sept 2027 ICAI Pattern: Single Entry Conversion Method (Opening Statement of Affairs → B/R & B/P A/c → Total Debtors & Creditors A/c → Cash/Bank Summary → Trading, P&L & Closing B/S) fix step-by-step pattern par chalta hai!",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "ch10-single-entry-hub",
    diagramIds: ["ch10-single-entry-hub"],
    workingNotesBlueprint: {
      title: "ICAI Working Notes & Missing-Figure Pipeline (Ch 09 · Single Entry)",
      subtitle:
        "Conversion Method 10–15 mark question mein Trading/P&L/B/S se zyada Working Notes (Opening SOA, B/R-B/P, Total Debtors, Total Creditors, Cash Summary) mein 6–8 marks hote hain!",
      items: [
        {
          wnLabel: "W.N. 1 · Opening SOA",
          topic: "Find Missing Opening Capital (Assets − Liabilities)",
          howToMake:
            "1st April ke sabhi Assets (Cash, Bank, Debtors, Stock, Furniture) minus Liabilities (Creditors, Bank Loan, O/S Exp) banakar `Opening Capital (Bal. Fig)` nikaalo.",
          icaiPreference:
            "Opening Statement of Affairs mein Depreciation ya Provision minus MAT karna — sirf Closing par minus hota hai.",
        },
        {
          wnLabel: "W.N. 2 · B/R & B/P First",
          topic: "Bills Received / Accepted before Debtors & Creditors",
          howToMake:
            "Agar Bills Receivable ya Bills Payable ke balances diye hon toh PEHLE B/R & B/P accounts close karo taaki `B/R received from Debtors` aur `B/P accepted for Creditors` mil sakein!",
          icaiPreference:
            "Har T-Account mein Balancing Figure ke saamne `(Balancing Figure)` aur post-total `Balance b/d` dikhao.",
        },
        {
          wnLabel: "W.N. 3 · Control A/cs + Cash",
          topic: "Credit Sales, Credit Purchases & Missing Cash Item",
          howToMake:
            "Total Debtors (`Credit Sales`), Total Creditors (`Credit Purchases`), aur Cash & Bank Summary A/c (`Cash Sales / Drawings / Closing Bank`) banakar Trading/P&L ke liye saare inputs ikattha karo.",
          icaiPreference:
            "Trading A/c mein `Total Sales = Cash Sales + Credit Sales` (bracket mein W.N. ref) likhne par full marks milte hain.",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Formats & Dr/Cr Logic",
        items: [
          {
            id: "ch10-f0-statement-of-affairs",
            topic: "Opening & Closing Statement of Affairs",
            name: "Statement of Affairs Format (T-Form Balance Sheet Substitute — Find Capital!)",
            formatSpec: {
              kind: "t-statement",
              entityHeader: "In the Books of M/s Vikram Stores (Single Entry)",
              title: "Opening Statement of Affairs",
              periodHeader: "As at 1st April, 2026 (To Ascertain Opening Capital)",
              subtitle:
                "Balance Sheet jaisa T-Form (NO To/By & NO Dr./Cr.): Assets Total − Liabilities Total = Capital (Balancing Figure)!",
              isBalanceSheet: true,
              leftHeading: "Liabilities",
              rightHeading: "Assets",
              leftRows: [
                { particulars: "Sundry Creditors (Opening)", outer: "65,000" },
                { particulars: "Bills Payable (Opening)", outer: "15,000" },
                { particulars: "Outstanding Rent & Salaries", outer: "10,000" },
                { particulars: "10% Bank Loan", outer: "40,000" },
                {
                  particulars: "Capital (Balancing Figure ✓)",
                  outer: "3,50,000",
                  isBold: true,
                },
                { particulars: "Total", outer: "4,80,000", isTotal: true },
              ],
              rightRows: [
                { particulars: "Cash in Hand & Cash at Bank", outer: "45,000" },
                { particulars: "Sundry Debtors (Opening)", outer: "80,000" },
                { particulars: "Bills Receivable (Opening)", outer: "20,000" },
                { particulars: "Stock-in-Trade (Opening)", outer: "1,15,000" },
                { particulars: "Furniture & Shop Fittings", outer: "2,20,000" },
                { particulars: "Total", outer: "4,80,000", isTotal: true },
              ],
            },
            decoders: [
              {
                symbolOrLine: "Capital = Assets − Liabilities (Balancing Figure)",
                fullTitle: "Statement of Affairs Balance Sheet Nahin Hai (Memory + Estimates!)",
                side: "Cr",
                meaning:
                  "Single Entry mein Capital Account properly maintained nahin hota, isliye 1st April aur 31st March dono par Assets minus Liabilities karke Opening & Closing Capital nikaalte hain.",
                whyDrOrCr:
                  "Statement format mein koi Dr./Cr. ya To/By nahin likhte — left side Liabilities aur right side Assets!",
                howDerived: "Accounting Equation: `Capital = Assets − Outsider Liabilities`.",
              },
            ],
            hinglishOrigin:
              "Chhote vyapari ke paas pichhle saal ki Balance Sheet nahin hoti — question mein bas 1 April aur 31 March ki assets/liabilities ki list milti hai. Opening Capital dhoondhne ke liye sabse pehle yeh T-Form Statement of Affairs banta hai!",
            whenToUse:
              "Jab Capital Comparison Method ho OR Conversion Method mein Opening Capital missing ho.",
            workedExample:
              "Opening Assets ₹4,80,000 − Opening Liabilities ₹1,30,000 = Opening Capital **₹3,50,000**!",
            examTrap:
              "Depreciation aur Provision for Doubtful Debts sirf **Closing** Statement of Affairs mein ghatate hain — **Opening** Statement of Affairs mein nahin!",
            workingNotesGuide: {
              title: "W.N. 1 — Statement of Affairs as at 1st April, 2026",
              steps: [
                "Jab Opening Capital question mein direct na diya ho, pehle 1st April ki Statement of Affairs banao.",
                "Capital ke bracket mein `(Balancing Figure)` likhna compulsory hai aur wahi figure Closing B/S / Statement of P&L mein carry forward karo.",
              ],
              icaiTip:
                "ICAI marking scheme mein Opening Statement of Affairs banane ke 2–3 guaranteed marks hote hain!",
            },
          },
          {
            id: "ch10-f1-statement-of-profit",
            topic: "Net Worth / Capital Comparison Method",
            name: "Statement of Profit or Loss Format (Capital Comparison Method)",
            formatSpec: {
              kind: "statement",
              entityHeader: "In the Books of M/s Vikram Stores",
              title: "Statement of Profit or Loss",
              periodHeader: "For the year ended 31st March, 2027",
              subtitle:
                "Drawings ADD kyu hoti hain aur Fresh Capital LESS kyu hota hai? Logic dekho!",
              headers: ["Particulars", "Working", "Amount (₹)"],
              rows: [
                {
                  particulars: "Closing Capital (from Closing Statement of Affairs)",
                  outerCol: "4,80,000",
                  isHeader: true,
                },
                {
                  particulars: "Add: Drawings made during the year (Cash + Goods)",
                  innerCol: "60,000",
                  sideHint: "Add",
                  indent: 1,
                },
                { particulars: "Subtotal", outerCol: "5,40,000", isSubTotal: true },
                {
                  particulars: "Less: Additional / Fresh Capital introduced during year",
                  innerCol: "(50,000)",
                  sideHint: "Less",
                  indent: 1,
                },
                { particulars: "Adjusted Closing Capital", outerCol: "4,90,000", isSubTotal: true },
                {
                  particulars: "Less: Opening Capital (from Opening Statement of Affairs)",
                  outerCol: "(3,50,000)",
                  sideHint: "Less",
                },
                {
                  particulars: "Profit Before Adjustments (or Net Profit if no adjustments)",
                  outerCol: "1,40,000",
                  isTotal: true,
                },
              ],
            },
            decoders: [
              {
                symbolOrLine: "Add: Drawings (+)",
                fullTitle: "Reversed Back to Find True Earnings",
                side: "Dr",
                meaning:
                  "Owner ne ₹60,000 nikaal liye the isliye Closing Capital kam dikh rahi hai — agar nahin nikaalta toh Closing Capital ₹60k zyada hoti!",
                whyDrOrCr: "Isliye Asli Profit nikaalne ke liye Drawings ko wapas ADD karte hain.",
                howDerived:
                  "Closing Cap = Opening Cap + Fresh Cap + Profit − Drawings ⇒ Profit = Closing Cap + Drawings − Fresh Cap − Opening Cap!",
              },
              {
                symbolOrLine: "Less: Fresh Capital (−)",
                fullTitle: "Owner's New Deposit is NOT Profit",
                side: "Cr",
                meaning:
                  "Saal ke beech mein ghar se ₹50,000 laane se Closing Capital badh gayi — par wo kamai (Profit) nahin hai!",
                whyDrOrCr: "Isliye Fresh Capital ko LESS karke nikaal dete hain.",
                howDerived:
                  "Statement of Affairs mein Opening aur Closing dono dates par Assets − Liabilities = Capital banta hai.",
              },
            ],
            hinglishOrigin:
              "Jab chhota dukandar sirf Cash aur Personal accounts rakhta hai (Nominal/Real accounts nahin), toh Trading/P&L banana mushkil hota hai. Isliye Saal ke start ki Capital aur End ki Capital compare karke Profit nikaalte hain!",
            whenToUse:
              "Jab sales/purchases missing hon aur sirf Opening & Closing Assets/Liabilities diye hon.",
            workedExample: "4,80,000 + 60,000 − 50,000 − 3,50,000 = ₹1,40,000 Profit!",
            examTrap:
              "Agar question mein Depreciation, Bad Debts ya Interest on Capital diya ho, toh pehle Closing Statement of Affairs ke Assets/Liabilities ko adjust karo (ya Profit before adjustments ke baad minus karo) — DONO mein double mat kaat dena!",
            workingNotesGuide: {
              title: "Profit Before Adjustments vs Net Divisible Profit",
              steps: [
                "Pehle Adjusted Closing Capital nikaalo, phir `Less: Opening Capital` karke `Trading Profit before adjustments` dikhao.",
                "Uske neeche `Less: Depreciation, Bad Debts, Interest on Capital` ghatakar final Net Profit dikhao.",
              ],
              icaiTip:
                "Monthly drawings (e.g. ₹4,000 p.m.) ko `× 12 = ₹48,000` outer/working column mein explicitly likho.",
            },
          },
          {
            id: "ch10-f2-total-debtors",
            topic: "Conversion Method · Total Debtors A/c",
            name: "Total Debtors Account Format (Find Missing Credit Sales)",
            formatSpec: {
              kind: "ledger",
              entityHeader: "Working Note 2 · M/s Vikram Stores",
              title: "Total Debtors Account",
              periodHeader: "For the year ended 31st March, 2027",
              subtitle: "Debtors badhane wale items Dr. | Debtors ghatane wale items Cr.",
              drRows: [
                {
                  date: "Apr 01",
                  particulars: "To Balance b/d (Opening Debtors)",
                  amount: "80,000",
                },
                {
                  date: "Year",
                  particulars: "To Credit Sales A/c (Bal. Fig ✓)",
                  amount: "4,20,000",
                  isBalance: true,
                },
                {
                  date: "Year",
                  particulars: "To Bank / B/R A/c (Cheque/B/R Dishonoured)",
                  amount: "15,000",
                },
              ],
              crRows: [
                {
                  date: "Year",
                  particulars: "By Cash / Bank (Received from Debtors)",
                  amount: "3,60,000",
                },
                { date: "Year", particulars: "By Discount Allowed & Bad Debts", amount: "12,000" },
                { date: "Year", particulars: "By Sales Return & B/R Received", amount: "43,000" },
                {
                  date: "Mar 31",
                  particulars: "By Balance c/d (Closing Debtors)",
                  amount: "1,00,000",
                },
              ],
              drTotal: "5,15,000",
              crTotal: "5,15,000",
              postTotalDrRows: [
                {
                  date: "Apr 01",
                  particulars: "To Balance b/d (Closing Debtors)",
                  amount: "1,00,000",
                  isBalance: true,
                },
              ],
              balanceNote:
                "Rule: Bad Debts Recovered aur Cash Sales KABHI Total Debtors A/c mein nahin aate! Total Sales = Cash Sales (from Cash Book) + Credit Sales (₹4,20,000).",
            },
            decoders: [
              {
                symbolOrLine: "Dishonoured B/R & Cheque on Dr.",
                fullTitle: "Debtor Liability Revived",
                side: "Dr",
                meaning:
                  "Customer ka B/R ya Cheque bounce hone par wo firse humara Debtor ban jaata hai (+A → Dr.).",
                whyDrOrCr:
                  "B/R Received Cr. par tha (Debtors ghat gaya), dishonour par Dr. par wapas badh gaya!",
                howDerived:
                  "Note: Agar B/R A/c alag bana rahe ho toh B/R A/c ke Cr. se `By Debtors` Total Debtors ke Dr. mein aata hai.",
              },
              {
                symbolOrLine: "Total Creditors A/c (Opposite!)",
                fullTitle: "Liability Ledger → Cr. Increases, Dr. Decreases",
                side: "Cr",
                meaning:
                  "Opening Creditors Cr. b/d; Cash paid, Discount Recd, Purchase Return, B/P Accepted Dr.; Credit Purchases Cr. Balancing Figure!",
                whyDrOrCr: "Creditors Liability hai (L-E-R → Cr. positive, Dr. negative).",
                howDerived: "Total Purchases = Cash Purchases + Credit Purchases.",
              },
            ],
            hinglishOrigin:
              "Conversion Method mein hum adhuri kitabon ko complete Double Entry mein badal dete hain — taaki Trading, P&L aur Balance Sheet poore 100% ban sakein!",
            whenToUse:
              "Jab question mein Trading, P&L aur Balance Sheet banane ko bole (Conversion Method).",
            workedExample:
              "Total Cr (5,15,000) − Opening Debtors (80,000) − Dishonoured B/R (15,000) = Credit Sales ₹4,20,000!",
            examTrap:
              "Provision for Doubtful Debts KABHI bhi Total Debtors A/c mein nahin aata! Sirf actual Bad Debts aate hain.",
            workingNotesGuide: {
              title: "W.N. 2 — Total Debtors A/c → Total Sales = Cash Sales + Credit Sales",
              steps: [
                "Har Conversion Method problem mein jahan Credit Sales ya Closing Debtors missing hon, Total Debtors T-Ledger banao.",
                "Account close karne ke baad ek line add karo: `Total Sales = Cash Sales (from Cash Summary) + Credit Sales (above) = ₹X`.",
              ],
              icaiTip:
                "Bad Debts Recovered, Discount Allowed to Cash Customers aur Provision for Bad Debts ko Total Debtors mein bilkul mat daalna!",
            },
          },
          {
            id: "ch10-f3-total-creditors",
            topic: "Conversion Method · Total Creditors A/c",
            name: "Total Creditors Account Format (Find Missing Credit Purchases)",
            formatSpec: {
              kind: "ledger",
              entityHeader: "Working Note 3 · M/s Vikram Stores",
              title: "Total Creditors Account",
              periodHeader: "For the year ended 31st March, 2027",
              subtitle:
                "Liability Ledger (Opposite of Debtors!): Opening & Credit Purchases Cr. | Payments, Returns, Discount & B/P Accepted Dr.",
              drRows: [
                {
                  date: "Year",
                  particulars: "To Cash / Bank A/c (Paid to Creditors)",
                  amount: "1,84,000",
                },
                {
                  date: "Year",
                  particulars: "To Bills Payable A/c (B/P Accepted)",
                  amount: "25,000",
                },
                { date: "Year", particulars: "To Discount Received A/c", amount: "4,000" },
                { date: "Year", particulars: "To Purchase Returns A/c", amount: "7,000" },
                {
                  date: "Mar 31",
                  particulars: "To Balance c/d (Closing Creditors)",
                  amount: "52,000",
                  isBalance: true,
                },
              ],
              crRows: [
                {
                  date: "Apr 01",
                  particulars: "By Balance b/d (Opening Creditors)",
                  amount: "38,000",
                },
                {
                  date: "Year",
                  particulars: "By Credit Purchases A/c (Bal. Fig ✓)",
                  amount: "2,34,000",
                  isBalance: true,
                },
                {
                  date: "Year",
                  particulars: "By B/P Dishonoured (if any liability revived)",
                  amount: "—",
                },
              ],
              drTotal: "2,72,000",
              crTotal: "2,72,000",
              postTotalCrRows: [
                {
                  date: "Apr 01",
                  particulars: "By Balance b/d (Closing Creditors to Closing B/S)",
                  amount: "52,000",
                  isBalance: true,
                },
              ],
              balanceNote:
                "Total Purchases = Cash Purchases (from Cash Book) + Credit Purchases (₹2,34,000 above) → Trading A/c Dr.!",
            },
            decoders: [
              {
                symbolOrLine: "B/P Accepted on Dr. Side",
                fullTitle: "Liability Transformed From Open Creditor to Written Bills Payable",
                side: "Dr",
                meaning:
                  "Jab hum supplier ke naam Bill accept karte hain, toh Creditors liability ghat jaati hai (`Creditors Dr. To B/P`) aur Bills Payable badh jaati hai!",
                whyDrOrCr:
                  "Creditors Liability hai (L-E-R: Increase Cr., Decrease Dr.), isliye Payments, Returns, Discount aur B/P Accepted Dr. par aate hain.",
                howDerived:
                  "Credit Purchases = Dr. Total (₹2,72,000) − Opening Creditors (₹38,000) = ₹2,34,000.",
              },
            ],
            hinglishOrigin:
              "Total Debtors toh student bana lete hain, par Total Creditors banate waqt B/P Accepted aur B/P Dishonoured ki side ulta kar dete hain! Alag full T-Ledger format dekhne se Creditor side kabhi confuse nahin hogi.",
            whenToUse:
              "Jab Conversion Method mein Credit Purchases ya Cash Paid to Creditors missing ho.",
            workedExample:
              "Paid ₹1,84k + B/P ₹25k + Disc ₹4k + Returns ₹7k + Closing Bal ₹52k − Opening Bal ₹38k = Credit Purchases **₹2,34,000**!",
            examTrap:
              "Cash Purchases kabhi Total Creditors A/c mein mat daalna — wo sidhe Cash Summary Cr. se aati hain!",
            workingNotesGuide: {
              title: "W.N. 3 — Total Creditors A/c → Total Purchases",
              steps: [
                "Har Conversion Method question mein Total Creditors A/c banakar Credit Purchases (ya Cash Paid) derive karo.",
                "Agar B/P accepted question mein directly na diya ho toh pehle B/P A/c (next format) banakar `By Creditors (B/P Accepted)` nikaalo.",
              ],
              icaiTip:
                "Closing Creditors `₹52,000` ko Closing Balance Sheet Liabilities side le jaana mat bhoolna!",
            },
          },
          {
            id: "ch10-f4-br-bp-ledger",
            topic: "B/R & B/P A/c + Cash/Bank Summary",
            name: "Bills Receivable, Bills Payable & Cash Summary Working Formats",
            formatSpec: {
              kind: "matrix",
              entityHeader: "Working Notes 4 & 5 · Conversion Prerequisites",
              title: "B/R, B/P & Cash/Bank Summary Balancing Figures Matrix",
              periodHeader: "For the year ended 31st March, 2027",
              subtitle:
                "Yeh 3 accounts pehle banoge toh Total Debtors, Total Creditors & Closing Cash kabhi stuck nahin honge!",
              headers: [
                "Account Name",
                "Debit (Dr.) Side Items",
                "Credit (Cr.) Side Items",
                "Common Missing Bal. Fig",
              ],
              rows: [
                [
                  "1. Bills Receivable (B/R) A/c (Asset)",
                  "To Balance b/d (Op B/R) + To Total Debtors (B/R Received ✓)",
                  "By Cash/Bank (B/R Honoured) + By Debtors (B/R Dishonoured) + By Balance c/d",
                  "B/R Received from Debtors (→ Debtors Cr.) OR Cash Collected on B/R",
                ],
                [
                  "2. Bills Payable (B/P) A/c (Liability)",
                  "To Cash/Bank (B/P Paid) + To Creditors (B/P Dishonoured) + To Balance c/d",
                  "By Balance b/d (Op B/P) + By Total Creditors (B/P Accepted ✓)",
                  "B/P Accepted (→ Creditors Dr.) OR B/P Paid during year",
                ],
                [
                  "3. Cash & Bank Summary A/c (Real)",
                  "To Bal b/d + Cash Sales + Recd from Debtors + B/R Honoured + Fresh Cap",
                  "By Cash Purch + Paid to Creditors + B/P Paid + Expenses + Drawings + Bal c/d",
                  "Closing Cash/Bank OR Cash Drawings OR Missing Cash Sales/Expenses",
                ],
              ],
            },
            decoders: [
              {
                symbolOrLine: "Order Matters: B/R & B/P → Debtors & Creditors → Cash Summary",
                fullTitle: "Double-Check Linkages Across All 4 Working Accounts",
                side: "Both",
                meaning:
                  "B/R A/c se nikli `B/R Received` figure seedhe Total Debtors ke Cr. mein jaati hai; B/R Dishonoured figure B/R Cr. aur Debtors Dr. dono mein aati hai!",
                whyDrOrCr:
                  "Agar sab balances diye hon except Drawings ya Cash Sales, toh Cash/Bank Summary A/c automatically use balancing figure pakad leta hai!",
                howDerived: "Dual-posting check across incomplete ledger stubs.",
              },
            ],
            hinglishOrigin:
              "ICAI ke 15-mark Single Entry questions mein aksar 1 figure Cash Book se aur 1 figure B/R A/c se missing hoti hai. Is 3-row blueprint se har missing figure ka exact route turant pata chal jaata hai.",
            whenToUse:
              "Jab Conversion question mein Bills Receivable / Bills Payable ya Cash Summary missing ho.",
            workedExample:
              "Op B/R ₹20k − Collected ₹35k − Cl B/R ₹25k ⇒ B/R Received from Debtors = **₹40,000** (post to Debtors Cr.)!",
            examTrap:
              "Bank aur Cash columns ko ek saath 'Cash & Bank Summary' mein bana rahe ho toh Contra entries (Cash deposited/withdrawn) SKIP ho jaati hain (ya dono sides par cancel hoti hain)!",
            workingNotesGuide: {
              title:
                "Sequential W.N. Labeling: W.N. 1 SOA → W.N. 2 B/R & B/P → W.N. 3 Debtors/Creditors → W.N. 4 Cash",
              steps: [
                "Chhote T-accounts isi strict order mein banao taaki ek account ki balancing figure agle account mein seedhe feed ho sake.",
                "Har arrow link par `(to Total Debtors A/c)` / `(from B/R A/c)` bracket mein cross-reference note likho.",
              ],
              icaiTip:
                "Even agar Closing B/S tally mein 1–2k difference aaye, toh sahi B/R, Debtors, Creditors aur Cash Summary T-accounts aapko 8–10 marks bacha kar dete hain!",
            },
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules & Shortcuts",
        items: [
          {
            id: "ch10-r1-4ledger-pipeline",
            title: "Conversion Method 4-Step Pipeline (Never Miss a Balancing Figure!)",
            mode: "working-shortcut",
            timeSaved: "Saves 5 Mins",
            problemType:
              "Single Entry mein Trading, P&L & Balance Sheet banana ho aur multiple figures missing hon",
            ruleChain: [
              "1. B/R & B/P A/c (if given)",
              "2. Total Debtors & Creditors A/c",
              "3. Cash & Bank Summary A/c",
              "4. Opening SOA → Final Accounts",
            ],
            stepByStep: [
              "Step 1: Agar Bills Receivable (B/R) ya Bills Payable (B/P) ka opening/closing/cash diya ho, toh PEHLE B/R & B/P A/c banao taaki `B/R received from Debtors` aur `B/P accepted` mile!",
              "Step 2: Un figures ko Total Debtors (to get Credit Sales) & Total Creditors (to get Credit Purchases) mein daalo.",
              "Step 3: Cash & Bank Summary A/c banao → `Opening/Closing Cash` ya `Drawings` ya `Cash Sales/Expenses` jo missing ho wo balancing figure niklegi!",
              "Step 4: Opening Statement of Affairs se `Opening Capital` nikaalo → Ab Trading, P&L aur Closing B/S 100% tally hoga!",
            ],
            workedExample:
              "Opening B/R ₹10k + B/R Received (Bal Fig) − B/R Collected ₹35k − B/R Dishonoured ₹5k = Closing B/R ₹15k ⇒ `B/R Received = ₹45,000` → Post to Debtors Cr.!",
            pitfallWarning:
              "B/R & B/P accounts hamesha Total Debtors & Creditors se PEHLE banana, warna Debtors/Creditors mein 'B/R received' missing rahega!",
          },
          {
            id: "ch10-r3-confuse-mat-hona",
            title:
              "Confuse Mat Hona (Ch 09 Single Entry Traps): Opening vs Closing SOA Adjustments, Debtors Exclusions & Contra",
            mode: "golden-rule",
            timeSaved: "Zero Double Deductions",
            problemType:
              "Incomplete records mein adjustments kahan ghataayein, Total Debtors mein kya chhodein aur Cash/Bank contra",
            ruleChain: [
              "Dep / Bad Debts / IOC → Closing SOA OR Profit Stmt (NEVER Opening SOA!)",
              "Total Debtors = NO Cash Sales, NO Bad Debts Recovered, NO Provision!",
              "Combined Cash + Bank Summary = Ignore Contra Transfers!",
            ],
            stepByStep: [
              "Trap 1 (Depreciation / Bad Debts / New Provision in Net Worth Method): Yeh year-end adjustments **KABHI Opening SOA mein nahin** jaate! Aur agar aapne inhe **Closing SOA mein ghatakar Adjusted Closing Capital** le liya hai, toh dobara Profit Statement mein minus MAT karna (warna Double Deduction ho jaayega!).",
              "Trap 2 (3 Items Strictly Excluded from Total Debtors A/c): **Cash Sales**, **Bad Debts Recovered**, aur **Provision for Doubtful Debts** KABHI Total Debtors A/c mein nahin aate! (Provision sirf B/S mein Debtors se minus aur P&L mein charge hota hai).",
              "Trap 3 (Combined Cash & Bank Summary vs Separate Columns): Agar Cash aur Bank ka EK combined account bana rahe ho, toh 'Cash Deposited into Bank' ya 'Cash Withdrawn for Office Use' **Contra cancel** ho jaate hain — mat likhna! Par 'Withdrawn for Personal Use' = **Drawings (Cr.)**!",
              "Trap 4 (Returns & Endorsed B/R Dishonour): Sales Return = Debtors Cr.; Purchase Return = Creditors Dr.; **Endorsed B/R Dishonoured** = Debtors Dr. BHI aur Creditors Cr. BHI (dono accounts badhte hain!).",
            ],
            workedExample:
              "Debtors Bal check: Question mein 'Cash Sales ₹80,000, Bad Debts Recovered ₹4,000, Provision for BD 5%' diya ho → Teeno ko Total Debtors A/c se BAHAR rakho! Cash Sales Trading Cr. aur Cash Dr. mein jaayegi; Bad Debts Recovered Cash Dr. aur P&L Cr. mein!",
            pitfallWarning:
              "Agar Total Debtors mein B/R Dishonoured dikhana ho toh Debtors DEBIT side (`To B/R / Bank`) mein likhna, Credit side mein nahin!",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory & True/False",
        items: [
          {
            id: "ch10-t1-features-limits",
            topic: "Features & Limitations of Single Entry (Incomplete Records)",
            hinglishExplanation:
              "Single Entry koi naya scientific system nahin hai — yeh toh bas 'Pure Double Entry' aur 'No Entry' ka mix (Incomplete Records) hai jisme sirf Cash Book aur Personal Accounts (Debtors/Creditors) rakhe jaate hain, Nominal aur Real (Stock/Assets) track nahin hote.",
            englishDefinition:
              "Accounts from Incomplete Records (popularly termed Single Entry System) is a system where only cash and personal accounts are maintained and impersonal (nominal and most real) accounts are ignored, making it impossible to prepare a Trial Balance.",
            keywords: ["Incomplete Records", "cash and personal accounts", "Trial Balance"],
            propertiesOrRules: [
              {
                label: "Suitable For",
                text: "Small sole proprietors / partnership firms with limited transactions.",
              },
              {
                label: "Company Law",
                text: "Companies Act 2013 Section 128 PROHIBITS companies from keeping books under Single Entry.",
              },
              {
                label: "Major Defect",
                text: "No Trial Balance check → Arithmetical accuracy verify nahin ho sakti; fraud/theft pakadna mushkil.",
              },
            ],
            exceptionsOrTraps: [
              "True/False Trap: 'Statement of Affairs is identical to a Balance Sheet prepared under Double Entry' → FALSE! Statement of Affairs is prepared from incomplete records using estimates, whereas Balance Sheet is backed by tallied Ledger accounts.",
              "True/False Trap: 'Under Single Entry, Trial Balance can easily be prepared' → FALSE! Without complete double entry ledgers, Trial Balance cannot be prepared.",
            ],
            exceptionKeywords: ["incomplete records", "cannot be prepared"],
            example:
              "Small kirana store tracking only Cash register and Udhaar (Customer/Supplier) diary.",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "Statement of Affairs",
            aMeans:
              "Incomplete records + estimates se banaya gaya Assets vs Liabilities statement; Capital = Balancing Figure.",
            b: "Balance Sheet",
            bMeans:
              "Complete Double Entry Ledger & tallied Trial Balance se banaya gaya verified statement.",
            whyDifferent:
              "Statement of Affairs unreliable estimates par based hota hai; Balance Sheet exact double-entry proof par!",
            examTip:
              "ICAI short note (4 marks) aksar 'Distinguish between Statement of Affairs and Balance Sheet' poochhta hai!",
          },
          {
            a: "Capital Comparison Method",
            aMeans:
              "Opening aur Closing Statement of Affairs banakar Profit = Cl Cap + Drawings − Fresh Cap − Op Cap.",
            b: "Conversion Method",
            bMeans:
              "Debtors/Creditors/Cash summary se missing Sales/Purchases dhoondhkar poora Trading, P&L & Balance Sheet banana.",
            whyDifferent:
              "Capital Comparison se Gross Profit aur expenses breakdown nahin milta; Conversion se poora Trading & P&L milta hai!",
            examTip:
              "Agar question mein GP ratio ya Cash received from debtors diya ho toh wo Conversion Method hai!",
          },
          {
            a: "Included in Total Debtors A/c (Credit Sales Bal Fig)",
            aMeans:
              "Opening/Closing Debtors, Cash/Cheques Received, Discount Allowed, Bad Debts, Sales Return, B/R Received, B/R Dishonoured.",
            b: "Strictly EXCLUDED from Total Debtors A/c",
            bMeans:
              "Cash Sales, Bad Debts Recovered, Provision for Doubtful Debts, Trade Discount!",
            whyDifferent:
              "Bad Debts Recovered pehle se closed debtor se aata hai (P&L income), aur Cash Sales mein debtor banta hi nahin — inhe Debtors A/c mein daalne se Credit Sales galat aayegi!",
            examTip:
              "Same for Creditors: Cash Purchases aur Trade Discount Total Creditors A/c mein NAHIN aate!",
          },
          {
            a: "Adjustment Inside Closing Statement of Affairs",
            aMeans:
              "Assets − Dep aur Debtors − FBD ghata kar seedha Adjusted Closing Capital nikaalna.",
            b: "Adjustment Inside Statement of Profit or Loss",
            bMeans:
              "Gross Unadjusted Closing Capital lena, aur phir Dep/FBD/IOC alag se Statement of Profit mein minus karna.",
            whyDifferent:
              "Dono tareeke sahi hain par EK SAATH dono mat lagana — Closing B/S mein toh hamesha Adjusted Assets hi jaayenge!",
            examTip:
              "ICAI standard: Statement of Profit mein Adjustments minus karo taaki step marks clean dikhein!",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Examples & Practice",
        items: [
          {
            id: "ch10-ex1-conversion-debtors",
            topic: "Finding Total Sales (B/R + Total Debtors)",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "From incomplete records: Opening Debtors ₹45,000, Closing Debtors ₹60,000, Cash received from Debtors ₹2,50,000, Discount Allowed ₹5,000, Bad Debts ₹3,000, B/R received from Debtors ₹40,000, B/R dishonoured ₹7,000. Cash Sales were 25% of Total Sales. Find Total Sales.",
            options: ["₹3,94,667", "₹4,08,000", "₹3,06,000", "₹4,12,000"],
            correctIndex: 1,
            workingSteps: [
              "Step 1: Total Debtors A/c Cr. items = Cash Recd 2,50,000 + Disc 5,000 + BD 3,000 + B/R Recd 40,000 + Cl Debtors 60,000 = ₹3,58,000.",
              "Step 2: Less Dr. items = Op Debtors 45,000 + B/R Dishonoured 7,000 = ₹52,000.",
              "Step 3: Credit Sales (Bal Fig) = 3,58,000 − 52,000 = **₹3,06,000**!",
              "Step 4: Cash Sales = 25% of Total Sales ⇒ Credit Sales = **75%** of Total Sales! Total Sales = 3,06,000 ÷ 0.75 = **₹4,08,000** (Cash Sales = ₹1,02,000)!",
            ],
            hinglishExplanation:
              "Option (B) **₹4,08,000** bilkul sahi hai! Exam trick dekho: Jab Cash Sales = 25% of Total Sales ho, toh Credit Sales = 75% (3/4) hoti hai → `3,06,000 × 4 / 3 = ₹4,08,000`!",
            calcHint: "( 250000 + 5000 + 3000 + 40000 + 60000 - 45000 - 7000 ) ÷ 0.75 =",
          },
          {
            id: "ch10-ex2-networth-profit",
            topic: "Statement of Profit or Loss with Adjustments",
            difficulty: "Basic",
            questionType: "Practical Problem",
            question:
              "Opening Assets ₹2,20,000 & Liabilities ₹70,000. Closing Assets ₹3,40,000 & Liabilities ₹90,000 (before charging ₹15,000 Depreciation on Closing Assets). Proprietor withdrew ₹4,000 per month and introduced ₹30,000 fresh capital. Find Net Profit.",
            options: ["₹1,03,000", "₹1,18,000", "₹1,33,000", "₹73,000"],
            correctIndex: 0,
            workingSteps: [
              "Opening Capital = 2,20,000 − 70,000 = ₹1,50,000.",
              "Closing Capital (before Dep) = 3,40,000 − 90,000 = ₹2,50,000. After ₹15,000 Dep = ₹2,35,000.",
              "Annual Drawings = 4,000 × 12 = ₹48,000.",
              "Net Profit = Closing Cap (2,35,000) + Drawings (48,000) − Fresh Cap (30,000) − Opening Cap (1,50,000) = **₹1,03,000**!",
            ],
            hinglishExplanation:
              "Option (A) **₹1,03,000** sahi hai! Monthly drawings ko `× 12` (₹48,000) karna aur Depreciation ₹15,000 ghatana bilkul mat bhoolna!",
            calcHint: "235000 + 48000 - 30000 - 150000 =",
          },
          {
            id: "ch10-ex3-tf-single-entry",
            topic: "Incomplete Records Theory (ICAI Q1)",
            difficulty: "Basic",
            questionType: "True / False (ICAI Q1)",
            question:
              "State True or False: 'Under Single Entry System, if Cash Sales are not given, they can be found as the balancing figure from Total Debtors Account.'",
            options: [
              "FALSE — Total Debtors A/c gives Credit Sales; Cash Sales are found from the Cash Book / Cash Summary A/c.",
              "TRUE — Total Debtors Account records both Cash Sales and Credit Sales.",
            ],
            correctIndex: 0,
            workingSteps: [
              "Cash Sales mein customer ka udhaar khata khulta hi nahin (`Cash Dr. To Sales`).",
              "Total Debtors A/c mein sirf Credit Sales aati hain; Cash Sales Cash Summary A/c ke Dr. side se nikalti hain.",
            ],
            hinglishExplanation:
              "Statement **FALSE** hai! Total Debtors = Credit Sales; Cash Summary = Cash Sales.",
          },
          {
            id: "ch10-ex4-creditors-purchases",
            topic: "Total Creditors A/c — Finding Credit Purchases",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "Under Conversion Method: Opening Creditors ₹38,000; Closing Creditors ₹52,000; Cash Paid to Creditors ₹1,84,000; Bills Payable Accepted ₹25,000; Discount Received ₹4,000; Purchase Return ₹7,000. Find Credit Purchases during the year.",
            options: ["₹2,34,000", "₹2,09,000", "₹2,20,000", "₹2,48,000"],
            correctIndex: 0,
            workingSteps: [
              "Creditors Liability hain (Cr. balance): Payments, Returns, Discount aur BP acceptance Liability ghatate hain → Dr. side of Total Creditors A/c.",
              "Dr. side sum = Paid ₹1,84,000 + BP Accepted ₹25,000 + Discount ₹4,000 + Returns ₹7,000 + Closing Balance ₹52,000 = **₹2,72,000**.",
              "Less Opening Creditors (Cr. side) = ₹38,000 ⇒ Balancing Figure **Credit Purchases = ₹2,72,000 − ₹38,000 = ₹2,34,000**!",
            ],
            hinglishExplanation:
              "Option (A) **₹2,34,000** bilkul sahi hai! Yaad rakho: Bills Payable accepted (liability conversion) aur Purchase Returns dono Creditors balance kam karte hain, isliye Total Creditors ke Dr. mein aate hain.",
            whyDrCrLogic:
              "Creditors Liability hai (Increase Cr., Decrease Dr.): Credit Purchases Cr. side par aati hain aur Payment/Return/Discount/BP Dr. side par.",
            calcHint: "184000 + 25000 + 4000 + 7000 + 52000 - 38000 =",
          },
        ],
      },
    ],
  },
];
