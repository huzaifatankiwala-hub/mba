import type { StudyChapter } from "@/data/accounting-types";

export const part3CompanyChapters: StudyChapter[] = [
  {
    id: "ch11u1-shares-issue-forfeiture",
    badge: "11.1",
    group: "company",
    moduleLabel: "Module 3 · Ch 11 Unit 1: Issue, Forfeiture & Reissue of Shares",
    title: "Issue, Pro-Rata, Forfeiture, Reissue & Schedule III Share Capital",
    marksWeightage: "12–15 Marks (Guaranteed Full Q)",
    updateNote:
      "Jan / May / Sept 2027 ICAI Pattern: 6-Col Pro-Rata Analytical Table, WITH vs WITHOUT Calls-in-Arrears A/c Consistency, Sec 52 Unpaid-Only Premium Rule, Capital-First Excess Adjustment, Business Purchase (Other than Cash), Partial Reissue Capital Reserve & Schedule III Note 1!",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "ch12-share-forfeiture",
    diagramIds: ["ch12-share-forfeiture", "ch12-calls-arrears-methods"],
    workingNotesBlueprint: {
      title: "ICAI Working Notes & Schedule III Blueprint (Unit 11.1 · Shares)",
      subtitle:
        "Shares ke 15-mark question mein Pro-Rata Analytical Table, Calls-in-Arrears method consistency (With vs Without), Applied↔Allotted conversion, Capital-first excess split, aur Proportionate Capital Reserve par 5–6 dedicated step marks milte hain!",
      items: [
        {
          wnLabel: "W.N. 1 · Pro-Rata Table",
          topic: "Category-Wise Excess Application & Net Allotment Due",
          howToMake:
            "Columns banao: `Category | Applied | Allotted | App Recd | Share Cap | Excess → Allotment | Refund`. Yahi table total Bank Receipt & Refund directly nikaalta hai!",
          icaiPreference:
            "Analytical Table ke total row se directly 2nd Journal Entry match hona chahiye.",
        },
        {
          wnLabel: "W.N. 2 · Defaulter Excess & Method",
          topic: "Unpaid Allotment (Capital-First!) + Calls-in-Arrears Consistency",
          howToMake:
            "`Applied = Allotted × (Cat App/Cat Allot)` → Excess App = `(Applied − Allotted) × App Rate`. Excess pehle Share Capital par adjust karo, phir Securities Premium par! Agar Receipt mein `Calls-in-Arrears Dr.` open kiya toh Forfeiture mein `To Calls-in-Arrears Cr.` close karo!",
          icaiPreference:
            "With vs Without Calls-in-Arrears A/c mein ek consistent note likho aur Table F `10% Arrears / 12% Advance` dikhao.",
        },
        {
          wnLabel: "W.N. 3 · Proportionate Cap Reserve & Note 1",
          topic: "Partial Reissue Gain Formula & Schedule III Note 1 vs Note 2",
          howToMake:
            "`(Total Forfeited Amt × Reissued Shares ÷ Forfeited Shares) − Reissue Discount = Capital Reserve (Note 2)`. Un-reissued shares ka balance Schedule III Note 1 mein 'Add: Share Forfeited A/c' dikhao!",
          icaiPreference:
            "Schedule III Division I Balance Sheet mein Note 1 (Share Capital) aur Note 2 (Reserves & Surplus) alag dikhane par full marks milte hain.",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Formats & Dr/Cr Logic",
        items: [
          {
            id: "ch12-f0-prorata-working-table",
            topic: "W.N. 1 · Pro-Rata Analytical Table",
            name: "Pro-Rata Over-Subscription Analytical Working Table Format",
            formatSpec: {
              kind: "matrix",
              entityHeader: "Working Note 1 · M/s ZenTech Ltd. (Issue: 50,000 Shares @ ₹10)",
              title: "Analytical Table for Over-Subscription & Pro-Rata Adjustment",
              periodHeader: "App ₹3 | Allot ₹4 (incl. ₹1 SP) | First & Final Call ₹4",
              subtitle:
                "80,000 Applications Received for 50,000 Shares: Cat I (10k Rejected), Cat II (40k → 30k), Cat III (30k → 20k)",
              headers: [
                "Category",
                "Applied | Allotted",
                "App Money Recd (₹3)",
                "App Transfer Share Cap (₹3)",
                "Excess → Allotment",
                "Refund (Bank Cr.)",
              ],
              rows: [
                ["Cat I (Rejected)", "10,000 | Nil", "₹30,000", "₹0", "₹0", "₹30,000"],
                [
                  "Cat II (4:3 Pro-Rata)",
                  "40,000 | 30,000",
                  "₹1,20,000",
                  "₹90,000",
                  "₹30,000 (Adj)",
                  "₹0",
                ],
                [
                  "Cat III (3:2 Pro-Rata)",
                  "30,000 | 20,000",
                  "₹90,000",
                  "₹60,000",
                  "₹30,000 (Adj)",
                  "₹0",
                ],
                [
                  "Total Check",
                  "80,000 | 50,000",
                  "₹2,40,000 (Bank Dr)",
                  "₹1,50,000 (Cap Cr)",
                  "₹60,000 (Allot Cr)",
                  "₹30,000 (Bank Cr)",
                ],
              ],
            },
            decoders: [
              {
                symbolOrLine: "Row Totals = Direct 2nd Journal Entry Amounts!",
                fullTitle: "Share App Dr. ₹2,40k To Share Cap ₹1,50k To Allot ₹60k To Bank ₹30k",
                side: "Cr",
                meaning:
                  "Is Analytical Table ke last 'Total Check' row ke numbers sidhe aapki 2nd Journal Entry (`Share Application A/c Dr. To Share Capital To Share Allotment To Bank`) ban jaate hain!",
                whyDrOrCr:
                  "Allotment Due = 50,000 × ₹4 = ₹2,00,000. Excess already received = ₹60,000 → Net Allotment Receivable = ₹1,40,000 (minus any defaulter's net arrear!).",
                howDerived: "ICAI top-scorer Pro-Rata tabulating technique.",
              },
            ],
            hinglishOrigin:
              "Pro-rata ke 15-mark question mein bina table banaye journal entry karne par Applied aur Allotted shares mix ho jaate hain! Pehle yeh 4-row Analytical Table banakar saare figures lock karo, phir ek single Journal Entry bhi galat nahin hogi.",
            whenToUse:
              "Har Over-subscription + Pro-rata allotment problem mein (before passing Journal!).",
            workedExample:
              "Total App Recd ₹2,40,000 = Share Capital ₹1,50,000 + Excess to Allotment ₹60,000 + Refund ₹30,000 ✓",
            examTrap:
              "Check Allotment Cap Limit: Agar excess ₹1,50,000 ho par kisi category par Allotment Due sirf ₹1,20,000 ho, toh excess ₹30,000 **Refund** (ya Calls-in-Advance agar question bole!) karna padta hai!",
            workingNotesGuide: {
              title: "W.N. 1 — Pro-Rata Allotment & Excess Application Adjustment Table",
              steps: [
                "Har Pro-Rata Allotment question mein Journal shuru karne se pehle yeh 6-column table draw karo.",
                "Allotment Cash Receipt entry ke aage `(W.N. 1 & W.N. 2)` cross-reference zaroor likho.",
              ],
              icaiTip:
                "Category II vs III ka exact pro-rata ratio (`4:3` and `3:2`) table ke 2nd column mein likhne se defaulter working turant verify ho jaati hai!",
            },
            chartId: "ch12-shares-chart",
          },
          {
            id: "ch12-f1-prorata-forfeiture",
            topic: "Share Pro-Rata, Forfeiture & Partial Reissue",
            name: "Pro-Rata Forfeiture & Partial Reissue Journal Format",
            formatSpec: {
              kind: "journal",
              entityHeader: "In the Books of M/s ZenTech Ltd.",
              title:
                "Complete Forfeiture → Reissue → Capital Reserve Cycle (₹10 Share + ₹2 Premium on Allotment)",
              periodHeader: "FY 2026–27 (Without Calls-in-Arrears A/c Method)",
              subtitle:
                "400 shares forfeited (Allotted from 600 applied); Paid ONLY App ₹3; Failed Allot ₹5 (₹3+₹2 SP) & Call ₹4. 300 Reissued @ ₹9 fully paid.",
              entries: [
                {
                  date: "1. Forfeit",
                  lines: [
                    {
                      side: "Dr",
                      account: "Share Capital A/c (400 × ₹10 Called-up)",
                      amount: "4,000",
                    },
                    {
                      side: "Dr",
                      account: "Securities Premium A/c (400 × ₹2 UNPAID!)",
                      amount: "800",
                    },
                    {
                      side: "Cr",
                      account: "Share Forfeited A/c (600 Applied × ₹3 App Recd)",
                      amount: "1,800",
                    },
                    {
                      side: "Cr",
                      account: "Share Allotment A/c (2,000 Due − 600 Excess)",
                      amount: "1,400",
                    },
                    {
                      side: "Cr",
                      account: "Share First & Final Call A/c (400 × ₹4)",
                      amount: "1,600",
                    },
                  ],
                  narration:
                    "Being 400 shares forfeited for non-payment of allotment (incl. premium) & call",
                  logicTip:
                    "Check Sum Dr (4,800) = Sum Cr (1,800 + 1,400 + 1,600 = 4,800) ✓ Excess ₹600 automatically saved in Share Forfeited Cr.!",
                },
                {
                  date: "2. Reissue",
                  lines: [
                    { side: "Dr", account: "Bank A/c (300 × ₹9)", amount: "2,700" },
                    {
                      side: "Dr",
                      account: "Share Forfeited A/c (300 × ₹1 Discount)",
                      amount: "300",
                    },
                    {
                      side: "Cr",
                      account: "Share Capital A/c (300 × ₹10 Paid-up)",
                      amount: "3,000",
                    },
                  ],
                  narration: "Being 300 forfeited shares reissued @ ₹9 per share as fully paid-up",
                  logicTip:
                    "Reissue par Discount Share Forfeited A/c se cover hota hai (Discount on Issue nahin likhte!).",
                },
                {
                  date: "3. Cap Res",
                  lines: [
                    { side: "Dr", account: "Share Forfeited A/c", amount: "1,050" },
                    { side: "Cr", account: "Capital Reserve A/c", amount: "1,050" },
                  ],
                  narration:
                    "Being proportionate gain on 300 reissued shares transferred to Capital Reserve",
                  logicTip:
                    "Working: (1,800 × 300 / 400) − 300 = 1,350 − 300 = ₹1,050! Bache 100 shares ka ₹450 Share Forfeited mein rahega!",
                },
              ],
            },
            decoders: [
              {
                symbolOrLine: "Securities Premium Dr. ONLY When Unpaid",
                fullTitle: "Section 52 Restriction Trap",
                side: "Dr",
                meaning:
                  "Agar Securities Premium MIL CHUKA hai (e.g. Application par ya Allotment paid ho gaya), toh forfeiture par Securities Premium Dr. KABHI nahin hota! Sirf jab Premium DUE ho aur NA MILA ho tabhi cancel (Dr.) karte hain.",
                whyDrOrCr:
                  "Section 52 of Companies Act 2013 received premium ko capital lock kar deta hai.",
                howDerived:
                  "Agar pro-rata excess ne Premium ka kuch hissa cover kar liya ho, toh sirf UNPAID balance of Premium debit karna!",
              },
              {
                symbolOrLine: "Proportionate Capital Reserve",
                fullTitle: "(Forfeited Amt × Reissued / Forfeited) − Reissue Discount",
                side: "Cr",
                meaning:
                  "400 forfeit karke 300 reissue kiye → sirf 300 shares ka profit hi Capital Reserve (Cr.) mein ja sakta hai!",
                whyDrOrCr:
                  "Share Forfeited A/c ka capital profit hai, isliye P&L mein nahin balki Capital Reserve mein transfer hota hai.",
                howDerived:
                  "Bache 100 un-reissued shares ka ₹450 Balance Sheet ke Share Capital note mein 'Add: Share Forfeited' dikhta hai!",
              },
            ],
            hinglishOrigin:
              "Company shareholders se instalments (Application, Allotment, Calls) mein paise mangti hai. Agar koi shareholder call na de toh Company uske shares cancel (Forfeit) karke ab tak ka mila paisa zabt kar leti hai — wahi zabt paisa 'Share Forfeited A/c' mein jama hota hai!",
            whenToUse: "Har Share Capital 15-mark Pro-Rata + Forfeiture + Reissue problem mein.",
            workedExample:
              "600 applied, 400 allotted @ ₹3 App → Excess App = 200×3 = ₹600. Allotment due = 400×5 = ₹2,000 (₹1,200 Cap + ₹800 SP). Excess ₹600 pehle Share Capital part mein adjust hoga, matlab ₹800 SP poora UNPAID hai!",
            examTrap:
              "Super ICAI Rule: Pro-rata excess money hamesha **pehle Share Capital (Face Value)** of Allotment par adjust hota hai, phir agar kuch bache toh Securities Premium par!",
            workingNotesGuide: {
              title: "W.N. 2 — Defaulter Allotment Split (Capital Part vs Securities Premium Part)",
              steps: [
                "Likho: `Excess App ₹600 adjusts first against Share Capital Due ₹1,200 (₹600 still unpaid Cap) → Balance ₹800 Securities Premium is 100% UNPAID → Cancel Sec Prem Dr. ₹800!`.",
                "Partial reissue hone par `(Total Forfeited × Reissued ÷ Forfeited) − Reissue Discount` alag W.N. 3 mein solve karo.",
              ],
              icaiTip:
                "Always show `(Forfeited Amt × Reissued ÷ Forfeited) − Reissue Discount = Cap Res` formula clearly in W.N. 3!",
            },
            chartId: "ch12-shares-chart",
          },
          {
            id: "ch12-f1b-calls-in-arrears-methods",
            topic: "WITH vs WITHOUT Calls-in-Arrears A/c",
            name: "Two Methods of Calls-in-Arrears: With Calls-in-Arrears A/c vs Without Calls-in-Arrears A/c",
            formatSpec: {
              kind: "journal",
              entityHeader: "In the Books of M/s ZenTech Ltd. (Comparison of Method 1 & Method 2)",
              title: "Calls-in-Arrears: Method 1 (Open Arrears A/c) vs Method 2 (Direct Stage A/c)",
              periodHeader: "10,000 Shares; First Call ₹3 Due (₹30,000) — Ram (500 shares) Failed",
              subtitle:
                "Question silent ho toh dono 100% valid hain! Bas Receipt aur Forfeiture mein consistent rehna zaroori hai!",
              entries: [
                {
                  date: "M1: Receipt",
                  lines: [
                    { side: "Dr", account: "Bank A/c (9,500 × ₹3 Received)", amount: "28,500" },
                    {
                      side: "Dr",
                      account: "Calls-in-Arrears A/c (500 × ₹3 — OPENED!)",
                      amount: "1,500",
                    },
                    {
                      side: "Cr",
                      account: "Share First Call A/c (Full Due Closed!)",
                      amount: "30,000",
                    },
                  ],
                  narration:
                    "[METHOD 1 — WITH Calls-in-Arrears A/c]: First Call A/c closes to ₹0; ₹1,500 moves to Calls-in-Arrears Dr.",
                  logicTip:
                    "Calls-in-Arrears A/c mein Debit balance ₹1,500 khada hai → Isliye Forfeiture aur Recovery dono mein `To Calls-in-Arrears A/c` hi Credit hoga!",
                },
                {
                  date: "M1: Forfeit",
                  lines: [
                    { side: "Dr", account: "Share Capital A/c (500 × ₹10)", amount: "5,000" },
                    {
                      side: "Cr",
                      account: "Share Forfeited A/c (Paid ₹7 till Allot)",
                      amount: "3,500",
                    },
                    {
                      side: "Cr",
                      account: "Calls-in-Arrears A/c (CLOSED by Cr.!)",
                      amount: "1,500",
                    },
                  ],
                  narration:
                    "[METHOD 1 Forfeiture]: Notice 'Share First Call A/c' is NOT credited — 'Calls-in-Arrears A/c' is credited!",
                },
                {
                  date: "M2: Receipt",
                  lines: [
                    {
                      side: "Dr",
                      account: "Bank A/c (9,500 × ₹3 Actual Cash Received)",
                      amount: "28,500",
                    },
                    {
                      side: "Cr",
                      account: "Share First Call A/c (Leaves ₹1,500 Dr. open!)",
                      amount: "28,500",
                    },
                  ],
                  narration:
                    "[METHOD 2 — WITHOUT Calls-in-Arrears A/c]: No separate Arrears A/c opened; First Call keeps ₹1,500 Dr. balance.",
                  logicTip:
                    "Agar shareholder baad mein 2 months delay se pay kare + Table F 10% p.a. interest: `Bank Dr. ₹1,525 / To Calls-in-Arrears ₹1,500 (or To Share First Call) / To Interest on Calls-in-Arrears ₹25`!",
                },
                {
                  date: "M2: Forfeit",
                  lines: [
                    { side: "Dr", account: "Share Capital A/c (500 × ₹10)", amount: "5,000" },
                    { side: "Cr", account: "Share Forfeited A/c (Paid ₹7)", amount: "3,500" },
                    {
                      side: "Cr",
                      account: "Share First Call A/c (Stage A/c CLOSED!)",
                      amount: "1,500",
                    },
                  ],
                  narration:
                    "[METHOD 2 Forfeiture]: Directly credits 'Share First Call A/c' (and Allotment if unpaid) to close open Debit balances!",
                },
              ],
            },
            decoders: [
              {
                symbolOrLine: "Never Mix Method 1 & Method 2 Mid-Question!",
                fullTitle: "Golden Consistency Rule (Saves 3–4 Marks!)",
                side: "Both",
                meaning:
                  "Agar aapne Allotment/Call receipt mein `Calls-in-Arrears A/c Dr.` open kiya hai, toh Forfeiture par `To Share Allotment / To Share First Call` likhna BLUNDER hai (kyunki wo accounts toh pehle hi closed the!).",
                whyDrOrCr:
                  "Dono methods mein Balance Sheet final figure Bilkul IDENTICAL aata hai: Subscribed but not fully paid Capital mein se `Less: Calls-in-Arrears ₹1,500` minus hota hai!",
                howDerived: "Companies Act Schedule III Note 1 & ICAI Module 2.",
              },
              {
                symbolOrLine: "Interest on Calls-in-Arrears = Table F Max 10% p.a.",
                fullTitle: "Journal & Period Calculation",
                side: "Cr",
                meaning:
                  "Due date se Actual Receipt date tak exact months/days par `Arrear Amt × 10% × Months/12`. Company ke liye Gain hai → `Shareholder/Bank Dr. To Interest on Calls-in-Arrears Cr.` (P&L Cr.!).",
                whyDrOrCr:
                  "Notice: Calls-in-Arrears par interest RECEIVABLE (10%) aur Calls-in-Advance par PAYABLE (12%) hota hai!",
                howDerived: "Schedule I, Table F of Companies Act, 2013.",
              },
            ],
            hinglishOrigin:
              "Student aksar poochhte hain: 'Bhaiya, Calls-in-Arrears A/c banakar karna hai ya bina banaye seedhe Bank Dr To Share First Call?' ICAI mein DONO tarike allowed hain (unless question specifically bole 'Open Calls-in-Arrears Account'), par Forfeiture + Later Receipt + Balance Sheet mein apna chosen method consistent rakhna compulsory hai!",
            whenToUse:
              "Har Share Issue question jisme koi shareholder Allotment ya Call pay na kare (with or without forfeiture).",
            workedExample:
              "500 shares @ ₹3 unpaid (₹1,500) paid 2 months late with Table F 10% interest → Interest = 1,500 × 10% × 2/12 = **₹25**; Cash received = **₹1,525**!",
            examTrap:
              "Agar question explicitly likhe `'Company maintains Calls-in-Arrears Account'`, toh Method 1 (Calls-in-Arrears A/c Dr. at Receipt & Cr. at Forfeiture) MANDATORY ho jaata hai!",
            workingNotesGuide: {
              title: "Note Method Choice at Top of Journal + Compute 10% Interest Days/Months",
              steps: [
                "Journal ke niche ek note daalo: `'Note: Calls-in-Arrears Account has been opened/not opened consistently across receipt and forfeiture'`.",
                "Balance Sheet Note 1 mein `Less: Calls-in-Arrears` (sirf unforfeited shares ka) aur Table F `10% p.a.` interest working dikhao.",
              ],
              icaiTip:
                "Agar forfeited shares balance sheet date tak reissue nahin huye, toh unka `Calls-in-Arrears` Forfeiture entry se pehle hi close ho chuka hai!",
            },
            chartId: "ch12-arrears-chart",
          },
          {
            id: "ch11u1-f4-consideration-other-cash",
            topic: "Issue of Shares for Consideration Other Than Cash",
            name: "Business Purchase & Issue of Shares to Vendors (Goodwill vs Capital Reserve)",
            formatSpec: {
              kind: "journal",
              entityHeader: "In the Books of M/s Metro Steel Ltd.",
              title: "Acquisition of Running Business & Issue of Equity Shares @ Premium",
              periodHeader:
                "Net Assets Acquired = ₹10,00,000 | Purchase Consideration (PC) = ₹11,00,000",
              subtitle:
                "Rule: `PC > Net Assets` = **Goodwill Dr.** | `Net Assets > PC` = **Capital Reserve Cr.** | `No. of Shares = PC ÷ Issue Price`!",
              entries: [
                {
                  date: "1. Purchase",
                  lines: [
                    {
                      side: "Dr",
                      account: "Sundry Assets A/c (Agreed/Market Value)",
                      amount: "12,50,000",
                    },
                    {
                      side: "Dr",
                      account: "Goodwill A/c (Balancing Fig: PC ₹11L > Net ₹10L!)",
                      amount: "1,00,000",
                    },
                    { side: "Cr", account: "Sundry Liabilities A/c (Assumed)", amount: "2,50,000" },
                    {
                      side: "Cr",
                      account: "Vendor (X Ltd.) A/c (Purchase Consideration)",
                      amount: "11,00,000",
                    },
                  ],
                  narration:
                    "Being business taken over; excess paid over Net Assets (₹10L) debited to Purchased Goodwill",
                  logicTip:
                    "Agar PC ₹9,00,000 hoti (Net Assets ₹10L se kam), toh balancing figure Credit side **`To Capital Reserve A/c ₹1,00,000`** aata!",
                },
                {
                  date: "2. Shares",
                  lines: [
                    {
                      side: "Dr",
                      account: "Vendor (X Ltd.) A/c (Settled by Shares)",
                      amount: "11,00,000",
                    },
                    {
                      side: "Cr",
                      account: "Equity Share Capital A/c (1,00,000 × ₹10 FV)",
                      amount: "10,00,000",
                    },
                    {
                      side: "Cr",
                      account: "Securities Premium A/c (1,00,000 × ₹1 SP)",
                      amount: "1,00,000",
                    },
                  ],
                  narration:
                    "Being 1,00,000 Equity Shares of ₹10 each issued at ₹11 (10% premium) in full discharge",
                  logicTip:
                    "Working: `No. of Shares Issued = ₹11,00,000 ÷ (₹10 FV + ₹1 Prem) = 1,00,000 Shares`! (Under Schedule III Note 1, disclose `'Issued for consideration other than cash'` separately!).",
                },
              ],
            },
            decoders: [
              {
                symbolOrLine: "Number of Shares = Purchase Consideration ÷ Issue Price",
                fullTitle: "Hamesha Issue Price (FV + Premium) se Divide Karo!",
                side: "Cr",
                meaning:
                  "Share ₹10 ka hai aur 25% Premium (₹12.50) par issue ho raha hai, toh ₹10 se divide mat karna — `PC ÷ 12.50` se exact shares niklenge! Fraction bache toh Cash (`To Bank`) pay karte hain.",
                whyDrOrCr:
                  "Share Capital mein Face Value (`Shares × ₹10`) aur Securities Premium mein (`Shares × ₹2.50`) jaata hai.",
                howDerived: "Schedule III Disclosure + Purchased Goodwill Accounting.",
              },
            ],
            hinglishOrigin:
              "4–5 marks ke standalone questions mein Company machinery ya poora running business kharidkar Vendor ko cash ki jagah Shares deti hai! Student `Net Assets − PC` mein Goodwill vs Capital Reserve confuse kar dete hain — is format mein dono sides aur Schedule III footnote locked hain.",
            whenToUse:
              "Asset purchase / Business takeover settled by issuing Shares (Par or Premium).",
            workedExample:
              "Assets ₹12.5L, Liabilities ₹2.5L (Net Assets ₹10L). PC ₹11L → Goodwill ₹1L. Issued ₹10 shares @ 10% premium (₹11) ⇒ `11,00,000 ÷ 11 = 1,00,000 Shares`!",
            examTrap:
              "**Sec 63 Bonus / Cash Restriction Trap**: Vendor ko business kharidne ke badle mile Shares par bani Securities Premium **Cash mein NAHIN mili hoti** — Schedule III Note 1 mein isse `'Shares allotted as fully paid-up without payment being received in cash'` dikhana compulsory hai!",
            workingNotesGuide: {
              title: "W.N. 1 — Net Assets Check & Exact No. of Shares Issued Formula",
              steps: [
                "`Net Assets = Agreed Assets Taken Over − Agreed Liabilities Taken Over` compare with `Purchase Consideration`.",
                "`No. of Shares = Amount Payable in Shares ÷ Issue Price per Share` alag se dikhao.",
              ],
              icaiTip:
                "Agar PC question mein na di ho aur likha ho `'issued 50,000 shares of ₹10 at 20% prem'`, toh PC = `₹6,00,000` nikaal kar Net Assets se compare karo!",
            },
            chartId: "ch12-shares-chart",
          },
          {
            id: "ch12-f3-share-cap-note",
            topic: "Schedule III Div I · Balance Sheet Note 1",
            name: "Company Balance Sheet (Schedule III) + Note 1 Share Capital & Note 2 Reserves Format",
            formatSpec: {
              kind: "statement",
              entityHeader: "In the Books of M/s ZenTech Ltd. (Schedule III, Div I)",
              title: "Extract of Balance Sheet & Notes to Accounts (Share Capital)",
              periodHeader: "As at 31st March, 2027",
              subtitle:
                "Authorized (Double-Underlined!) → Issued → Subscribed & Fully Paid → Subscribed but Not Fully Paid Less Calls-in-Arrears + Add: Share Forfeited!",
              headers: [
                "Particulars (Note 1: Share Capital & B/S Extract)",
                "Details (₹)",
                "Amount (₹)",
              ],
              rows: [
                {
                  particulars: "I. EQUITY & LIABILITIES (Balance Sheet Extract)",
                  outerCol: "",
                  isHeader: true,
                },
                {
                  particulars: "   1. Shareholders' Funds: (a) Share Capital [Note 1]",
                  outerCol: "4,90,050",
                },
                {
                  particulars: "   (b) Reserves & Surplus [Note 2: Sec Prem + Cap Res]",
                  outerCol: "61,050",
                },
                {
                  particulars: "Note 1: Share Capital — Break-up Schedule",
                  outerCol: "",
                  isHeader: true,
                },
                {
                  particulars: "Authorised: 1,00,000 Equity Shares of ₹10 each (Double Underline!)",
                  outerCol: "10,00,000",
                  isSubTotal: true,
                },
                {
                  particulars: "Issued: 50,000 Equity Shares of ₹10 each",
                  outerCol: "5,00,000",
                  isSubTotal: true,
                },
                {
                  particulars: "Subscribed & Fully Paid: 48,000 Shares of ₹10 each",
                  outerCol: "4,80,000",
                  indent: 1,
                },
                {
                  particulars: "Subscribed but Not Fully Paid: 1,200 Shares @ ₹10 called",
                  innerCol: "12,000",
                  indent: 1,
                },
                {
                  particulars: "Less: Calls-in-Arrears (1,200 unforfeited × ₹2 unpaid)",
                  innerCol: "(2,400)",
                  outerCol: "9,600",
                  indent: 2,
                },
                {
                  particulars: "Add: Share Forfeited A/c (100 un-reissued shares balance)",
                  outerCol: "450",
                  indent: 1,
                },
                {
                  particulars: "Total Share Capital (Shown on Face of Balance Sheet ✓)",
                  outerCol: "4,90,050",
                  isTotal: true,
                },
              ],
            },
            decoders: [
              {
                symbolOrLine: "Authorised & Issued Capital = Informational Only (Double Line!)",
                fullTitle: "Kabhi Total Share Capital Mein Add Mat Karna!",
                side: "Cr",
                meaning:
                  "Authorised (₹10,00,000) aur Issued (₹5,00,000) sirf statutory disclosure ke liye note ke upar likhte hain aur neeche double line lagakar band kar dete hain — Balance Sheet face par sirf **Subscribed Capital + Share Forfeited** jaata hai!",
                whyDrOrCr:
                  "Unforfeited defaulter shares ka unpaid paisa `Less: Calls-in-Arrears` karke ghatate hain; Forfeited (par abhi tak un-reissued) shares ka zabt paisa `Add: Share Forfeited A/c` karke jodte hain!",
                howDerived: "Companies Act, 2013 Schedule III Division I Disclosure Rules.",
              },
            ],
            hinglishOrigin:
              "ICAI 15-mark Share Capital question ke aakhri 3–4 marks 'Show the Share Capital in the Balance Sheet as per Schedule III' ke hote hain! Share Forfeited Note 1 mein add hota hai, jabki Capital Reserve Note 2 Reserves & Surplus mein jaata hai!",
            whenToUse:
              "Har question jo 'Prepare Balance Sheet / Notes to Accounts as per Schedule III' poochhe.",
            workedExample:
              "Subscribed & Fully Paid ₹4,80,000 + Not Fully Paid (Net of ₹2,400 Arrears) ₹9,600 + Share Forfeited (100 un-reissued shares) ₹450 = **₹4,90,050**!",
            examTrap:
              "Subscribed & Fully Paid shares ka number check karo: `Issued − Un-reissued Forfeited − Unforfeited with Arrears` = Exact active shares count verify zaroor karna!",
            workingNotesGuide: {
              title:
                "Note 1 (Share Capital) + Note 2 (Reserves: Sec Prem + Cap Res) + Note 3 (Cash at Bank)",
              steps: [
                "Balance Sheet ke vertical Schedule III extract (`Equity & Liabilities` vs `Assets: Cash & Bank`) ke niche Note 1, Note 2, Note 3 alag-alag neat tables banao.",
                "Note 1 mein Authorised (double-underlined), Issued, Subscribed & Fully Paid, Not Fully Paid Less Arrears, aur Add: Share Forfeited dikhao.",
              ],
              icaiTip:
                "Share Forfeited balance `Add` karna **Note 1 Share Capital** mein aur Capital Reserve dikhana **Note 2 Reserves & Surplus** mein — examiner sabse pehle yahi 2 lines check karta hai!",
            },
            chartId: "ch12-shares-chart",
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules & Shortcuts",
        items: [
          {
            id: "ch12-r1-prorata-defaulter",
            title: "Pro-Rata Defaulter 'Unpaid Allotment & Calls-in-Arrears' 3-Step Shortcut",
            mode: "working-shortcut",
            timeSaved: "Saves 4 Mins",
            problemType:
              "Pro-rata allotment mein Ram (who applied or was allotted shares) allotment pay na kare",
            ruleChain: [
              "1. Find Applied vs Allotted Ratio",
              "2. Excess App = (Applied − Allotted) × App Rate",
              "3. Net Arrear = Allotment Due − Excess App",
            ],
            stepByStep: [
              "Check wording carefully: Kya Ram ke **Applied** shares diye hain ya **Allotted** shares?",
              "Formula: `Applied / Allotted = Total Pro-rata Applied / Total Allotted`.",
              "`Excess Application Money = (Ram's Applied − Ram's Allotted) × Application Rate`.",
              "`Ram's Allotment Due = Ram's Allotted × Allotment Rate` → `Actual Default = Allotment Due − Excess Application Money`!",
              "Total Cash Received on Allotment = `(Total Allotment Due − Total Excess Adjusted) − Ram's Net Default`!",
            ],
            workedExample:
              "60,000 applied for 40,000 shares (3:2). App ₹3, Allot ₹4. Mohan (Allotted 600 shares) failed Allotment. Applied = 600 × 3/2 = 900. Excess App = 300 × ₹3 = ₹900. Allot Due = 600 × ₹4 = ₹2,400 ⇒ Mohan's Arrear = 2,400 − 900 = **₹1,500**!",
            pitfallWarning:
              "Jab total cash received on allotment nikaalo toh Ram/Mohan ka `Net Arrear (₹1,500)` minus karna, poora `₹2,400` nahin — kyunki ₹900 pehle hi Excess App mein minus ho chuka hai!",
            calcHint: "600 × 60000 ÷ 40000 =",
            chartId: "ch12-shares-chart",
          },
          {
            id: "ch12-r3-calls-arrears-methods",
            title: "Calls-in-Arrears: With A/c vs Without A/c Selection & Consistency Rule",
            mode: "golden-rule",
            timeSaved: "Zero Journal Mismatch",
            problemType:
              "Receipt aur Forfeiture entry mein 'Calls-in-Arrears A/c' use karein ya direct 'Share Call A/c'?",
            ruleChain: [
              "Choice 1 (Open Arrears A/c): Receipt Dr. → Forfeiture Cr. Calls-in-Arrears",
              "Choice 2 (No Arrears A/c): Short Receipt → Forfeiture Cr. Allotment/Call",
              "NEVER mix Choice 1 Receipt with Choice 2 Forfeiture!",
              "Table F Interest = 10% Arrears | 12% Advance",
            ],
            stepByStep: [
              "Step 1: Agar question specifically bole `'Open Calls-in-Arrears Account'` ya `'Pass entries using Calls-in-Arrears A/c'` → Method 1 compulsory hai.",
              "Step 2: Agar question silent ho → aap koi bhi ek method choose kar sakte ho (ICAI Method 1 prefer karta hai jab baad mein Arrears Interest/Recovery ho!).",
              "Step 3: Golden Consistency Check — Receipt entry mein jo account DEBIT (or unpaid) chhoda tha (`Calls-in-Arrears` ya `Share Call A/c`), Forfeiture entry mein BILKUL WAHI account CREDIT karna!",
            ],
            workedExample:
              "Ram failed ₹1,600 on Allotment + ₹2,400 on Final Call. Method 1 Forfeiture Cr.: `To Calls-in-Arrears ₹4,000`. Method 2 Forfeiture Cr.: `To Share Allotment ₹1,600 / To Share Final Call ₹2,400`!",
            pitfallWarning:
              "Galti se Receipt mein `Bank Dr. ₹28,500 To First Call ₹28,500` pass karke Forfeiture mein `To Calls-in-Arrears ₹1,500` mat likh dena — books mein First Call debit aur Arrears credit mismatch ho jaayenge!",
            chartId: "ch12-arrears-chart",
          },
          {
            id: "ch12-r4-confuse-mat-hona",
            title:
              "Confuse Mat Hona (Unit 11.1 Share Capital Traps): Capital-First Excess Order, Sec 52 Unpaid Premium, Reissue Cap & Note 1 vs 2",
            mode: "golden-rule",
            timeSaved: "Saves 8–12 Marks",
            problemType:
              "Pro-rata excess allocation, Forfeiture Sec Prem condition, Partial Reissue Note 1 & Max Discount on Reissue",
            ruleChain: [
              "Pro-Rata Excess → Capital First, THEN Securities Premium",
              "Sec Prem Dr. on Forfeiture = ONLY If Unpaid (Sec 52!)",
              "Max Reissue Discount = Amount Forfeited Per Share (Capital Paid!)",
              "Un-reissued Forfeited Balance → Note 1 (Share Capital), NOT Note 2!",
            ],
            stepByStep: [
              "Trap 1 (Pro-Rata Excess Adjustment Order — Capital First!): Jab pro-rata excess Allotment par adjust ho aur Allotment mein Share Capital + Securities Premium dono hon (e.g. ₹2 Cap + ₹3 Prem), toh excess paisa **PEHLE Share Capital** cover karega, aur SIRF uske baad bacha excess **Securities Premium** mein jaayega!",
              "Trap 2 (Securities Premium on Forfeiture): `Securities Premium A/c Dr.` SIRF tab karo jab defaulter ne Premium **NAHI diya ho**! Agar Premium pehle hi mil chuka hai, toh Sec 52 ke under kabhi Dr. (cancel) mat karna!",
              "Trap 3 (Reissue Discount Limit & Note 1 vs Note 2): Max Discount on Reissue = **Amount Forfeited per share**. Reissue ke baad sirf **Reissued shares** ka gain `Capital Reserve (Note 2)` mein jaata hai; **Un-reissued shares** ka Share Forfeited balance B/S ke **Note 1 (Subscribed Capital mein Add)** mein rehta hai!",
              "Trap 4 (Reissue at Premium / Over Called-up Value): Agar ₹8 called-up share ko ₹9 mein `₹8 paid-up` reissue karein → ₹1 extra **Securities Premium Cr.** mein jaata hai (`Bank ₹9 Dr. / To Share Cap ₹8 / To Sec Prem ₹1`)!",
            ],
            workedExample:
              "Forfeited 500 shares (Paid ₹3 App only; ₹10 FV). Reissued 300 shares @ ₹8 fully paid → Discount ₹2/sh = ₹600. Proportionate Forfeited on 300 = `300×3 = ₹900` → Cap Res (Note 2) = `₹300`. Bache 200 shares ka `₹600` Note 1 Share Capital mein Add rahega!",
            pitfallWarning:
              "Under-subscription (90% minimum subscription Sec 39): Agar public subscription 90% se kam ho toh allotment valid nahin hota aur saara Application money refund karna padta hai!",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory & True/False",
        items: [
          {
            id: "ch12-t1-sec52-53-55",
            topic:
              "Companies Act 2013 Rules: Securities Premium (Sec 52), Discount Ban (Sec 53) & Table F",
            hinglishExplanation:
              "Sec 53 ke mutabik Companies ab apne **Shares Discount par fresh issue NAHIN kar saktin** (sirf Sweat Equity Sec 54 ya Forfeited Shares ka Reissue allow hai!). Securities Premium (Sec 52) sirf 5 kaamon mein use ho sakta hai: Fully paid Bonus shares, Preliminary expenses write-off, Share/Debenture issue expense/discount write-off, Preference/Debenture redemption premium, aur Buy-back of shares!",
            englishDefinition:
              "Under Section 53 of the Companies Act, 2013, a company shall NOT issue shares at a discount except Sweat Equity shares (Sec 54) or reissue of forfeited shares. Section 52 restricts the application of Securities Premium Account to five specified purposes.",
            keywords: [
              "Section 53",
              "NOT issue shares at a discount",
              "Sweat Equity",
              "Section 52",
              "five specified purposes",
            ],
            propertiesOrRules: [
              {
                label: "Calls-in-Arrears",
                text: "Table F Interest Rate = Maximum **10% p.a.** (Deducted from Subscribed Capital in B/S).",
              },
              {
                label: "Calls-in-Advance",
                text: "Table F Interest Rate = Maximum **12% p.a.** (Shown under Other Current Liabilities; NO voting rights or dividend!).",
              },
              {
                label: "Reserve Capital vs Capital Reserve",
                text: "Reserve Capital = Uncalled part locked ONLY for **Winding Up (Sec 65)** — no entry passed until winding up! Capital Reserve = Actual capital profit already earned!",
              },
            ],
            exceptionsOrTraps: [
              "True/False Trap: 'A company can issue fresh shares at a discount to the public' → FALSE! Prohibited under Sec 53 (except Sweat Equity Sec 54; reissue of forfeited shares is allowed up to forfeited credit).",
              "True/False Trap: 'Share Forfeited balance on un-reissued shares is shown under Reserves & Surplus' → FALSE! Un-reissued Share Forfeited balance is ADDED under Share Capital (Note 1), NOT Note 2!",
            ],
            exceptionKeywords: ["Sec 53", "Note 1"],
            example:
              "₹10 share forfeited after receiving ₹4 can be reissued at minimum ₹6 (max discount = ₹4 forfeited!).",
            chartId: "ch12-shares-chart",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "Calls-in-Arrears",
            aMeans:
              "Shareholder ne call pay nahin ki → Debit Balance (Reduction in Subscribed Capital). Table F Max Interest = 10% p.a. received.",
            b: "Calls-in-Advance",
            bMeans:
              "Shareholder ne future call pehle hi bhej di → Credit Balance (Other Current Liability). Table F Max Interest = 12% p.a. paid.",
            whyDifferent:
              "Advance par koi dividend nahin milta, aur Arrears par interest receivable company ki income hoti hai!",
            examTip: "Table F rates yaad rakho: Arrears = 10%, Advance = 12%!",
          },
          {
            a: "Method 1: With Calls-in-Arrears A/c",
            aMeans:
              "Receipt par `Calls-in-Arrears Dr.` karke Call A/c close kar dete hain; Forfeiture par `To Calls-in-Arrears` credit hota hai.",
            b: "Method 2: Without Calls-in-Arrears A/c",
            bMeans:
              "Sirf `Bank Dr. To Call A/c` (actual cash) likhte hain, Call A/c mein debit bachta hai; Forfeiture par `To Allotment / First Call` credit hota hai.",
            whyDifferent:
              "Dono methods ICAI mein 100% valid hain aur Final Balance Sheet bilkul same aati hai — sirf journal consistency maintain rakhni hoti hai!",
            examTip:
              "Question mein Interest on Calls-in-Arrears (10%) ya Calls-in-Arrears A/c explicit bole toh Method 1 hi use karna!",
          },
          {
            a: "Securities Premium RECEIVED before Forfeiture",
            aMeans:
              "Defaulter ne Application/Allotment ke waqt Premium pay kar diya tha, sirf aage ki Call fail ki.",
            b: "Securities Premium UNPAID at Forfeiture",
            bMeans: "Defaulter ne Allotment/Call fail ki jisme Securities Premium shaamil tha.",
            whyDifferent:
              "Section 52 ke mutabik ek baar Securities Premium mil jaaye toh usse reverse/forfeit nahin kar sakte — Forfeiture entry mein `Securities Premium Dr.` SIRF tab hota hai jab wo UNPAID ho!",
            examTip:
              "Pro-rata partial excess mein Capital part pehle cover karne ke baad hi check karo ki Premium paid hua ya unpaid!",
          },
          {
            a: "Share Forfeited A/c (Un-reissued Shares Balance)",
            aMeans:
              "Forfeit kiye gaye shares jo year-end par ABHI BHI reissue nahin huye — Schedule III **Note 1 (Share Capital)** mein Paid-up Capital mein ADD hote hain!",
            b: "Capital Reserve A/c (Gain on Reissued Shares)",
            bMeans:
              "Reissued shares par Forfeited surplus minus Reissue Discount — Schedule III **Note 2 (Reserves & Surplus)** mein jaata hai!",
            whyDifferent:
              "Jab tak shares reissue na hon, unka profit realise nahin hua — isliye Note 1 mein rehta hai; reissue hote hi Capital Reserve (Note 2) ban jaata hai!",
            examTip:
              "800 forfeit mein se 600 reissue → Note 2 mein 600 ka net gain, Note 1 mein 200 ka Share Forfeited balance!",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Examples & Practice",
        items: [
          {
            id: "ch12-ex1-prorata-cap-res",
            topic: "Pro-Rata Forfeiture & Partial Reissue (Classic 15-Marker Core)",
            difficulty: "Tricky",
            questionType: "Practical Problem",
            question:
              "Z Ltd issued shares of ₹10 each (App ₹4, Allot ₹3, Final Call ₹3). Pro-rata allotment was made in 5:4 ratio. Ram, who had APPLIED for 1,000 shares, failed to pay Allotment & Call, and his 800 shares were forfeited. Later, 600 of Ram's shares were reissued @ ₹9 fully paid. Find amount transferred to Capital Reserve.",
            options: ["₹2,400", "₹3,400", "₹2,600", "₹1,800"],
            correctIndex: 0,
            workingSteps: [
              "Step 1: Ram Applied = 1,000 shares. Pro-rata 5:4 ⇒ Ram Allotted = 1,000 × (4/5) = **800 shares**.",
              "Step 2: Total Money Received from Ram on Application = 1,000 × ₹4 = **₹4,000** (₹3,200 towards App + ₹800 excess adjusted on Allotment; net Allotment unpaid = ₹2,400 − ₹800 = ₹1,600; Final Call unpaid = 800 × ₹3 = ₹2,400).",
              "Step 3: Proportionate Forfeited amount on **600 reissued shares** (out of 800 forfeited) = 4,000 × (600 / 800) = **₹3,000**.",
              "Step 4: Less Reissue Discount = 600 × (₹10 − ₹9) = **₹600** ⇒ Capital Reserve = 3,000 − 600 = **₹2,400**! (Bache 200 shares ka ₹1,000 Share Forfeited A/c mein rahega).",
            ],
            solutionFormat: {
              kind: "journal",
              title: "Forfeiture, Partial Reissue & Capital Reserve Entries (Ram's 800 Shares)",
              entries: [
                {
                  date: "1. Forfeit",
                  lines: [
                    { side: "Dr", account: "Share Capital A/c (800 × ₹10)", amount: "8,000" },
                    {
                      side: "Cr",
                      account: "Share Forfeited A/c (1,000 × ₹4 recd)",
                      amount: "4,000",
                    },
                    {
                      side: "Cr",
                      account: "Share Allotment A/c (2,400 − 800 excess)",
                      amount: "1,600",
                    },
                    { side: "Cr", account: "Share Final Call A/c (800 × ₹3)", amount: "2,400" },
                  ],
                  narration:
                    "Being 800 shares of Ram forfeited for non-payment of allotment & call",
                },
                {
                  date: "2. Reissue",
                  lines: [
                    { side: "Dr", account: "Bank A/c (600 × ₹9)", amount: "5,400" },
                    { side: "Dr", account: "Share Forfeited A/c (600 × ₹1)", amount: "600" },
                    { side: "Cr", account: "Share Capital A/c (600 × ₹10)", amount: "6,000" },
                  ],
                  narration: "Being 600 forfeited shares reissued @ ₹9 per share as fully paid",
                },
                {
                  date: "3. Cap Res",
                  lines: [
                    { side: "Dr", account: "Share Forfeited A/c", amount: "2,400" },
                    { side: "Cr", account: "Capital Reserve A/c", amount: "2,400" },
                  ],
                  narration:
                    "Being gain on 600 reissued shares transferred: (4,000 × 600/800) − 600",
                },
              ],
            },
            hinglishExplanation:
              "Option (A) **₹2,400** bilkul exact hai! Hamesha dhyan rakho: agar 800 forfeit karke sirf 600 reissue huye, toh Capital Reserve sirf 600 shares ke proportionate forfeited paisa (`₹3,000`) minus discount (`₹600`) se hi nikalta hai!",
            whyDrCrLogic:
              "Reissue par discount ke liye 'Share Forfeited A/c Dr.' karte hain kyunki wahi purana surplus loss absorb karta hai.",
            calcHint: "4000 × 600 ÷ 800 − 600 =",
          },
          {
            id: "ch12-ex6-calls-arrears-method",
            topic: "With vs Without Calls-in-Arrears A/c + Table F Interest",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "A company called ₹4 on First Call for 20,000 shares (₹80,000 due). Sohan (600 shares) failed to pay First Call. Two months later, Sohan paid his arrears along with maximum Table F interest, OR assume his shares were forfeited instead using WITH Calls-in-Arrears A/c method. What are (a) the 2-month Table F Interest amount, and (b) the Cr. account on forfeiture?",
            options: [
              "(a) Interest = ₹40 (10% p.a.); (b) Forfeiture Credits 'Calls-in-Arrears A/c ₹2,400'",
              "(a) Interest = ₹48 (12% p.a.); (b) Forfeiture Credits 'Share First Call A/c ₹2,400'",
              "(a) Interest = ₹40 (10% p.a.); (b) Forfeiture Credits 'Share First Call A/c ₹2,400'",
              "(a) Interest = ₹240 (10% flat); (b) Forfeiture Credits 'Calls-in-Arrears A/c ₹2,400'",
            ],
            correctIndex: 0,
            workingSteps: [
              "Step 1: Unpaid First Call (Arrears) = 600 shares × ₹4 = **₹2,400**.",
              "Step 2: Table F Maximum Interest Rate on Calls-in-Arrears = **10% p.a.** (12% p.a. is for Calls-in-Advance!).",
              "Step 3: 2 Months Interest = ₹2,400 × 10% × (2/12) = **₹40**!",
              "Step 4: Under **WITH Calls-in-Arrears A/c Method**, First Call A/c receipt wale din hi close ho gaya tha (`Calls-in-Arrears Dr. ₹2,400`), isliye Forfeiture par **'To Calls-in-Arrears A/c ₹2,400'** credit hota hai!",
            ],
            hinglishExplanation:
              "Option (A) 100% accurate hai! Table F mein Arrears par 10% p.a. aur Advance par 12% p.a. interest lagta hai, aur With Calls-in-Arrears A/c method mein forfeiture entry mein hamesha `To Calls-in-Arrears A/c` credit hota hai.",
            calcHint: "2400 × 10 % × 2 ÷ 12 =",
          },
          {
            id: "ch11u1-ex3-other-than-cash",
            topic: "Issue of Shares for Consideration Other Than Cash",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "Omega Ltd took over Assets worth ₹15,00,000 and Liabilities of ₹3,00,000 from Star Traders for an agreed Purchase Consideration of ₹13,20,000, payable by issuing Equity Shares of ₹10 each at 10% Premium. Find Goodwill/Capital Reserve and Number of Shares issued.",
            options: [
              "Goodwill Dr. ₹1,20,000; 1,20,000 Equity Shares issued (@ ₹11)",
              "Capital Reserve Cr. ₹1,20,000; 1,20,000 Equity Shares issued",
              "Goodwill Dr. ₹1,20,000; 1,32,000 Equity Shares issued (@ ₹10)",
              "Goodwill Dr. ₹1,80,000; 1,20,000 Equity Shares issued",
            ],
            correctIndex: 0,
            workingSteps: [
              "Net Assets Acquired = Assets ₹15,00,000 − Liabilities ₹3,00,000 = **₹12,00,000**.",
              "Purchase Consideration (PC) Paid = **₹13,20,000**.",
              "Since `PC > Net Assets` (13,20,000 > 12,00,000), difference = **Goodwill Dr. ₹1,20,000**!",
              "Issue Price per Share = ₹10 + 10% of ₹10 = **₹11** ⇒ No. of Shares = `₹13,20,000 ÷ ₹11 = 1,20,000 Shares` (`Share Cap ₹12L + Sec Prem ₹1.20L`)!",
            ],
            hinglishExplanation:
              "Option (A) bilkul sahi hai! Net Assets se zyada dene par Goodwill Dr. hoti hai, aur shares nikaalte waqt Issue Price (`₹11`) se divide karte hain!",
            calcHint: "1320000 ÷ 11 =",
          },
          {
            id: "ch12-ex5-tf-sec53-discount",
            topic: "Issue at Discount & Reissue (ICAI Q1 True/False)",
            difficulty: "Basic",
            questionType: "True / False (ICAI Q1)",
            question:
              "State True or False: 'A company can issue fresh equity shares at a discount to the public by passing an ordinary resolution, whereas forfeited shares cannot be reissued at a discount.'",
            options: [
              "FALSE — Sec 53 prohibits fresh share issue at discount (except Sweat Equity u/s 54), whereas forfeited shares CAN be reissued at a discount up to the amount already received/forfeited.",
              "TRUE — Ordinary resolution permits fresh discount up to 10% under Companies Act 2013.",
            ],
            correctIndex: 0,
            workingSteps: [
              "1st Half Wrong: Section 53 of Companies Act, 2013 voids any issue of shares at a discount (except Sweat Equity Shares u/s 54).",
              "2nd Half Wrong: Reissue of forfeited shares is NOT a fresh issue — discount up to credit balance in Share Forfeited A/c is completely legal!",
            ],
            hinglishExplanation:
              "Statement poori tarah **FALSE** hai — dono parts ulte likhe hain! Fresh issue par discount banned hai (Sec 53), par forfeited shares ka reissue discount par allow hai.",
          },
        ],
      },
    ],
  },

  {
    id: "ch11u2-debentures-issue",
    badge: "11.2",
    group: "company",
    moduleLabel: "Module 3 · Ch 11 Unit 2: Issue of Debentures",
    title: "Issue of Debentures (6 Terms, Collateral Security & 10% TDS Interest)",
    marksWeightage: "6–10 Marks (High Scoring Unit)",
    updateNote:
      "Jan / May / Sept 2027 ICAI Pattern: All 6 Issue × Redemption Terms, Debentures as Collateral Security (Method 1 No Entry vs Method 2 Debenture Suspense Dr.), Issue Other Than Cash (`PC ÷ Issue Price`), Year-1 Loss Write-Off Order (Sec Prem → Cap Res → P&L) & Half-Yearly Interest with 10% TDS on Face Value!",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "ch12-debenture-redemption",
    diagramIds: ["ch12-debenture-redemption"],
    workingNotesBlueprint: {
      title: "ICAI Working Notes Blueprint (Unit 11.2 · Issue of Debentures)",
      subtitle:
        "Debentures mein examiner Issue Discount + Future Redemption Premium ko ek 'Loss on Issue Dr.' mein combine hote, Collateral Method 2 ki Schedule III zero-netting, aur Gross Interest par 10% TDS check karta hai!",
      items: [
        {
          wnLabel: "W.N. 1 · Loss on Issue & Write-Off Order",
          topic: "Discount on Issue + Premium on Redemption → Year 1 Write-Off Priority",
          howToMake:
            "`Total Loss = Issue Discount + Redemption Premium`. Write-off Year 1 order: `(1) Securities Premium → (2) Capital Reserve → (3) Statement of P&L` (under Finance Costs).",
          icaiPreference:
            "ICAI 2027 standard practice: Saara Loss on Issue/Discount Year 1 mein hi write-off kar do!",
        },
        {
          wnLabel: "W.N. 2 · Collateral & Debenture Interest",
          topic: "Debenture Suspense Zero-Netting + Interest on Face Value",
          howToMake:
            "Collateral Security par ₹0 interest lagta hai. Issued Debentures par Interest hamesha **Face Value** par calculate hota hai (`100` par, `95` issue price par nahin!), aur P&L mein **GROSS** debit hota hai (Net + TDS)!",
          icaiPreference:
            "Balance Sheet Extract mein Long-Term Borrowings Note dikha kar `Premium on Redemption of Debentures` ko Non-Current Liabilities mein show karo.",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Formats & Dr/Cr Logic",
        items: [
          {
            id: "ch11u2-f1-all6-issue-redemption",
            topic: "All 6 Cases of Issue × Terms of Redemption",
            name: "6 Standard Cases of Debenture Issue & Redemption Terms Matrix (₹100 FV)",
            formatSpec: {
              kind: "matrix",
              entityHeader:
                "ICAI Master Reference · M/s Nova Infra Ltd. (Face Value = ₹100 per Debenture)",
              title: "Complete 6-Case Issue Terms × Redemption Terms Matrix",
              periodHeader:
                "Prudence Rule: Future Redemption Premium = Recorded Today (`Loss Dr.` & `Prem on Red Cr.`)",
              subtitle:
                "Shares par Discount banned hai (Sec 53), par Debentures Par, Discount, ya Premium par issue ho sakte hain (no limit on discount!)!",
              headers: [
                "Case (Issue | Redeem)",
                "Cash Recd (Bank Dr.)",
                "Loss on Issue (Dr.) / Sec Prem (Cr.)",
                "Liability Side (`x% Deb` + `Prem on Red`)",
              ],
              rows: [
                ["1. Par (₹100) | Par (₹100)", "₹100", "Loss ₹0 | SP ₹0", "Deb Cr. ₹100"],
                [
                  "2. Discount (₹95) | Par (₹100)",
                  "₹95",
                  "Discount on Issue Dr. ₹5",
                  "Deb Cr. ₹100",
                ],
                [
                  "3. Premium (₹110) | Par (₹100)",
                  "₹110",
                  "Securities Premium Cr. ₹10",
                  "Deb Cr. ₹100",
                ],
                [
                  "4. Par (₹100) | Premium (₹108)",
                  "₹100",
                  "Loss on Issue Dr. ₹8",
                  "Deb Cr. ₹100 + Prem on Red Cr. ₹8",
                ],
                [
                  "5. Discount (₹95) | Premium (₹108)",
                  "₹95",
                  "Loss on Issue Dr. ₹13 (`5 Disc + 8 Red Prem`!)",
                  "Deb Cr. ₹100 + Prem on Red Cr. ₹8",
                ],
                [
                  "6. Premium (₹105) | Premium (₹108)",
                  "₹105",
                  "Loss on Issue Dr. ₹8 | Sec Prem Cr. ₹5!",
                  "Deb Cr. ₹100 + Prem on Red Cr. ₹8",
                ],
              ],
            },
            decoders: [
              {
                symbolOrLine:
                  "Case 6 Golden Rule: Don't Net Off Sec Prem Cr. (₹5) with Loss Dr. (₹8)!",
                fullTitle: "Record Gross First, Write Off Later!",
                side: "Both",
                meaning:
                  "Case 6 mein ₹5 ka Securities Premium mila aur ₹8 future Redemption Premium dena hai. Entry mein pehle **dono alag dikhao** (`Loss on Issue Dr. ₹8` AND `Securities Premium Cr. ₹5`), phir Year-end entry mein `Sec Prem` se `Loss` write off karo (`₹5 Sec Prem + ₹3 P&L`)!",
                whyDrOrCr:
                  "9% Debentures A/c har case mein HAMESHA **₹100 Face Value** se Credit hota hai!",
                howDerived: "Prudence Concept + Companies Act Schedule III Gross Disclosure.",
              },
            ],
            hinglishOrigin:
              "Debentures ke 6 cases mein Case 5 aur Case 6 sabse zyada aate hain! Students aksar Case 6 mein `Loss ₹8 − Prem ₹5 = Net ₹3` direct entry mein likh kar step marks gawa dete hain — yeh matrix gross accounting dikhata hai.",
            whenToUse: "Har Debenture allotment & redemption terms journal problem mein.",
            workedExample:
              "Case 5 (₹100 FV issued at ₹95, redeemed at ₹108): `Bank/App Dr. ₹95 / Loss on Issue Dr. ₹13 / To 9% Debentures ₹100 / To Premium on Redemption ₹8`!",
            examTrap:
              "Debentureholders ko **Discount** par issue karna 100% LEGAL hai (Sec 53 discount restriction sirf SHARES par hai, Debentures par nahin!).",
            workingNotesGuide: {
              title: "W.N. 1 — Combined Loss on Issue & Year-1 Write-off Order",
              steps: [
                "`Loss on Issue of Debentures = Issue Discount + Future Redemption Premium` alag line par compute karo.",
                "Year-1 end par write-off entry: `Sec Prem → Cap Res → Statement of P&L` pass karna mat bhoolna!",
              ],
              icaiTip:
                "`Premium on Redemption of Debentures` Balance Sheet mein **Other Non-Current Liabilities** (ya Other Long-Term Liabilities) mein dikhta hai until redemption!",
            },
            chartId: "ch12-shares-chart",
          },
          {
            id: "ch12-f2-debentures-issue-redprem",
            topic: "Issue at Discount Redeemable at Premium Journal",
            name: "Debenture Issue (Discount + Redemption Premium) & Year-1 Write-Off Journal",
            formatSpec: {
              kind: "journal",
              entityHeader: "In the Books of M/s Nova Infra Ltd.",
              title: "Debenture Issue with Future Redemption Premium + Year-End Write-Off",
              periodHeader: "FY 2026–27 (1,000 × 9% Debentures @ ₹100)",
              subtitle:
                "Issued 1,000 (9% Debentures of ₹100) at 5% Discount, Redeemable after 5 yrs at 10% Premium",
              entries: [
                {
                  date: "1. Allotment",
                  lines: [
                    {
                      side: "Dr",
                      account: "Debenture Application & Allotment A/c (Cash ₹95k)",
                      amount: "95,000",
                    },
                    {
                      side: "Dr",
                      account: "Loss on Issue of Debentures A/c (Disc ₹5k + Red Prem ₹10k)",
                      amount: "15,000",
                    },
                    {
                      side: "Cr",
                      account: "9% Debentures A/c (ALWAYS Face Value!)",
                      amount: "1,00,000",
                    },
                    {
                      side: "Cr",
                      account: "Premium on Redemption of Debentures A/c (Liability!)",
                      amount: "10,000",
                    },
                  ],
                  narration:
                    "Being 1,000 9% debentures issued at 5% discount, redeemable at 10% premium",
                  logicTip:
                    "Prudence Concept! 5 saal baad ₹10,000 extra dena aaj hi pakka hai → 'Loss on Issue Dr.' & 'Premium on Redemption Cr.' (Non-Current Liability)!",
                },
                {
                  date: "2. Write-off",
                  lines: [
                    {
                      side: "Dr",
                      account: "Securities Premium / Capital Reserve / Statement of P&L",
                      amount: "15,000",
                    },
                    { side: "Cr", account: "Loss on Issue of Debentures A/c", amount: "15,000" },
                  ],
                  narration:
                    "Being Loss on Issue written off in Year 1 in order: Sec Prem → Cap Res → P&L",
                },
              ],
            },
            decoders: [
              {
                symbolOrLine: "9% Debentures = ALWAYS Face Value",
                fullTitle: "Nominal Par Credit Rule",
                side: "Cr",
                meaning:
                  "Debentures A/c hamesha **Face Value (₹100)** se hi Credit hota hai — discount/premium alag accounts mein jaate hain!",
                whyDrOrCr: "Liability par value par hi redeem/record hoti hai.",
                howDerived:
                  "Debenture Interest bhi hamesha Face Value (₹1,00,000 × 9%) par lagta hai, issue price ₹95,000 par nahin!",
              },
            ],
            hinglishOrigin:
              "Debentures loan certificate hain (interest dena compulsory hai even loss mein). Future ka ₹10,000 extra redemption premium Prudence Concept ki wajah se Day 1 par hi book hota hai!",
            whenToUse:
              "Har Debenture issue with future redemption premium + Year-end write-off problem mein.",
            workedExample:
              "1,000 Debentures @ ₹100 at 5% disc (₹95k), redeem at 10% prem (₹10k) ⇒ Loss Dr. `5k + 10k = ₹15,000`!",
            examTrap:
              "Question mein agar `Securities Premium ₹8,000` pehle se ho toh pehle ₹8,000 Sec Prem use karo aur sirf bacha ₹7,000 `Statement of P&L` se write off karo!",
            workingNotesGuide: {
              title: "W.N. 1 — Write-Off Order & Balance Sheet Placement",
              steps: [
                "Year 1 ke end mein `Loss on Issue` ko poora write off karke `₹0` kar do (Fictitious asset carry nahin karte!).",
                "`Premium on Redemption ₹10,000` ko Balance Sheet Non-Current Liabilities mein dikhao.",
              ],
              icaiTip:
                "Vendor ko Debentures issue other than cash at discount karne par `No. of Debentures = PC ÷ Discounted Issue Price` (e.g. `÷ 95`) lagta hai!",
            },
          },
          {
            id: "ch12-f5-debenture-collateral-interest",
            topic: "Collateral Security & Debenture Interest (10% TDS)",
            name: "Debentures as Collateral Security (2 Methods) + Half-Yearly Interest with TDS",
            formatSpec: {
              kind: "journal",
              entityHeader: "In the Books of M/s Nova Infra Ltd.",
              title: "Collateral Debentures + Debenture Interest (10% TDS) & Year-End Write-Off",
              periodHeader:
                "FY 2026–27 (Bank Loan ₹5L + Collateral ₹6L | 10% Debentures ₹2L, TDS 10%)",
              subtitle:
                "Collateral Method 1 (No Entry) vs Method 2 (Debenture Suspense Dr.) + Half-Yearly Interest Accrual!",
              entries: [
                {
                  date: "Collateral M2",
                  lines: [
                    {
                      side: "Dr",
                      account: "Debenture Suspense A/c (Asset/Contra Note)",
                      amount: "6,00,000",
                    },
                    {
                      side: "Cr",
                      account: "9% Debentures A/c (Collateral Issued)",
                      amount: "6,00,000",
                    },
                  ],
                  narration:
                    "[Method 2 Collateral]: Shown under Long-Term Borrowings as '₹6,00,000 Less: Debenture Suspense ₹6,00,000 = NIL'!",
                  logicTip:
                    "Method 1 mein koi entry pass NAHIN karte — sirf Bank Loan ke neeche footnote likhte hain! Note: Collateral Debentures par KOI Interest pay nahin hota!",
                },
                {
                  date: "30 Sep Int.",
                  lines: [
                    {
                      side: "Dr",
                      account: "Debenture Interest A/c (2,00,000 × 10% × 6/12)",
                      amount: "10,000",
                    },
                    {
                      side: "Cr",
                      account: "Debentureholders A/c (90% Net Payable)",
                      amount: "9,000",
                    },
                    {
                      side: "Cr",
                      account: "TDS Payable A/c (10% Tax Deducted at Source)",
                      amount: "1,000",
                    },
                  ],
                  narration:
                    "Being half-yearly interest due on 10% debentures after 10% TDS deduction",
                  logicTip:
                    "Payment entries: `Debentureholders Dr. ₹9,000 To Bank ₹9,000` & `TDS Payable Dr. ₹1,000 To Bank ₹1,000`. Same repeat on 31 March!",
                },
                {
                  date: "31 Mar Close",
                  lines: [
                    { side: "Dr", account: "Statement of Profit & Loss", amount: "20,000" },
                    {
                      side: "Cr",
                      account: "Debenture Interest A/c (10,000 + 10,000)",
                      amount: "20,000",
                    },
                  ],
                  narration:
                    "Being total annual debenture interest (gross!) transferred to Statement of P&L",
                },
              ],
            },
            decoders: [
              {
                symbolOrLine: "Statement of P&L Gets GROSS Interest (₹20k), NOT Net ₹18k!",
                fullTitle: "TDS Is Part of Interest Expense Remitted to Govt",
                side: "Dr",
                meaning:
                  "Company ke liye total kharcha poora **₹20,000** (10% of Face Value ₹2,00,000) hai — ₹18,000 Debentureholder ko milta hai aur ₹2,000 uske PAN par Government ko jama hota hai.",
                whyDrOrCr:
                  "Collateral Security debentures par interest nahin lagta — sirf Bank Loan par interest pay hota hai!",
                howDerived:
                  "Income Tax Act Sec 193 TDS on Securities + Schedule III Borrowing Note.",
              },
            ],
            hinglishOrigin:
              "Exam mein Debenture Interest with Half-Yearly dates (30 Sept & 31 March) + 10% TDS, aur Collateral Security ke Method 1 vs Method 2 presentation par seedhe 5–6 marks aate hain!",
            whenToUse:
              "Collateral security disclosure questions aur Debenture Interest + TDS Journal entries mein.",
            workedExample:
              "₹2,00,000 10% Debentures, TDS 10%: Har 6 months par `Interest Dr. ₹10,000 / To Debentureholders ₹9,000 / To TDS Payable ₹1,000`; Year-end P&L Dr. **₹20,000**!",
            examTrap:
              "Agar question mein Debentures Discount par (e.g. ₹95) issue huye hon, toh Interest hamesha **Face Value (₹100)** par lagta hai, Issue Price (₹95) par nahin!",
            workingNotesGuide: {
              title: "Balance Sheet Note 3 (Long-Term Borrowings) for Collateral Debentures",
              steps: [
                "Method 2 mein Long-Term Borrowings Note mein dikhao: `Bank Loan ₹5,00,000` + `9% Debentures ₹6,00,000 Less: Debenture Suspense ₹6,00,000 = NIL`.",
                "Half-yearly Interest par Gross Interest (`₹10,000`) = Net to Holders (`₹9,000`) + TDS (`₹1,000`) alag show karo.",
              ],
              icaiTip:
                "31 March ko agar Interest DUE par UNPAID (or TDS pending) ho, toh Balance Sheet Other Current Liabilities mein dikhana mat bhoolna!",
            },
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules & Shortcuts",
        items: [
          {
            id: "ch11u2-r1-writeoff-order",
            title: "Debenture Loss Write-Off Priority + Vendor Other-Than-Cash Formula",
            mode: "golden-rule",
            timeSaved: "Saves 4 Marks",
            problemType:
              "Discount / Loss on Issue of Debentures write off karna ho ya Vendor ko Discount par Debentures dene hon",
            ruleChain: [
              "Write-Off Order: 1. Securities Premium → 2. Capital Reserve → 3. Statement of P&L",
              "Vendor No. of Debentures = Purchase Consideration ÷ Effective Issue Price",
              "If Effective Issue Price = ₹95 (5% Disc), Discount = Shares × ₹5!",
            ],
            stepByStep: [
              "Step 1: `Loss on Issue = Discount on Issue + Redemption Premium`. Isse Year 1 ke end mein hi write-off karte hain (AS 16 / ICAI New Scheme).",
              "Step 2: Vendor ko ₹1,90,000 dene hain by issuing ₹100 Debentures at 5% Discount (`₹95`): `No. of Debentures = 1,90,000 ÷ 95 = 2,000 Debentures` (`9% Deb Cr. ₹2,00,000`, `Discount Dr. ₹10,000`)!",
              "Step 3: Agar Loan ke saath **Collateral Security** issue hui ho: Loan repay karte waqt Collateral entry reverse (`Debentures Dr. To Debenture Suspense`) ho jaati hai!",
            ],
            workedExample:
              "PC = ₹4,50,000 settled via ₹100 Debentures at 10% Discount (`₹90`) ⇒ `4,50,000 ÷ 90 = 5,000 Debentures` (FV ₹5,00,000, Discount ₹50,000)!",
            pitfallWarning:
              "Debentures issued at Discount to Vendor par Discount ko Face Value ₹4,50,000 par mat nikaal dena — hamesha **Issue Price (₹90)** se divide karke pehle exact number of debentures (`5,000`) nikaalo!",
          },
          {
            id: "ch11u2-r2-interest-tds",
            title: "Half-Yearly Debenture Interest, 10% TDS & Accrued Interest at Year-End",
            mode: "working-shortcut",
            timeSaved: "Saves 3–4 Marks",
            problemType: "Debenture Interest dates 30 Sept/31 Dec vs Year-end 31 March alag hon",
            ruleChain: [
              "Interest Base = ALWAYS Face Value (Never Issue Price or Market Price!)",
              "P&L Charge = GROSS Interest (Net Paid + TDS Deducted!)",
              "If Coupon Dates are 30 June & 31 Dec → Accrue 3 Months Interest on 31 March!",
            ],
            stepByStep: [
              "Step 1: Check coupon dates! Agar dates 30 June & 31 Dec hain aur books 31 March ko close hoti hain, toh **Jan–Mar (3 months)** ka accrued interest (`Interest Accrued but NOT due`) record karo!",
              "Step 2: Collateral Debentures par **₹0 Interest** lagta hai — interest sirf main Bank Loan par pay hota hai.",
              "Step 3: Year-end par P&L (Finance Cost) mein **GROSS** interest transfer hota hai, TDS ghatane ke baad wala Net interest nahin!",
            ],
            workedExample:
              "₹5,00,000 12% Debentures (issued at ₹90) paying interest 30 June & 31 Dec. P&L annual expense = `5,00,000 × 12% = ₹60,000` (with 3 months ₹15,000 accrued & not due in Current Liabilities on 31 March)!",
            pitfallWarning:
              "Collateral Security wale debentures par kabhi bhi % rate dekh kar interest calculate mat kar dena!",
          },
          {
            id: "ch11u2-r3-confuse-mat-hona",
            title:
              "Confuse Mat Hona (Unit 11.2 Debentures Traps): Sec 53 Discount Legality, Face Value Interest, Collateral Zero Int & Case 6 Gross Split",
            mode: "golden-rule",
            timeSaved: "Saves 6–8 Marks",
            problemType:
              "Debenture discount rules, Collateral interest trap, Interest on discounted debentures & TDS",
            ruleChain: [
              "Debentures CAN Be Issued at Discount (Sec 53 Applies ONLY to Shares!)",
              "Debenture Interest = ALWAYS on Face Value (Even if Issued at Discount/Prem!)",
              "Collateral Security Debentures Carry ZERO Interest (Only Bank Loan Bears Int!)",
              "Case 6 (Prem Issue + Prem Red): Show Sec Prem Cr. & Loss Dr. SEPARATELY!",
            ],
            stepByStep: [
              "Trap 1 (Discount Issue Legality): Shares par Discount Sec 53 se BANNED hai, par **Debentures** kisi bhi % discount par issue kiye ja sakte hain (10%, 15% all legal)!",
              "Trap 2 (Interest on Issue Price Error): ₹100 Debenture ₹90 par issue hua → Student interest ₹90 par nikalte hain — GALAT! Coupon rate hamesha **Face Value (₹100)** par lagta hai!",
              "Trap 3 (Collateral Security Double Interest): Bank Loan ₹5L @ 10% + Collateral 9% Debentures ₹6L → Annual interest sirf Bank Loan (`₹50,000`) par lagega, Debentures par **₹0**!",
              "Trap 4 (TDS Netting in P&L): `Debenture Interest Dr. ₹20k / To Holders ₹18k / To TDS ₹2k` ⇒ Statement of P&L mein poora **₹20,000** jaata hai (`₹18,000` nahin!).",
            ],
            workedExample:
              "Issued 2,000 × 10% Debentures of ₹100 each at 10% Discount (₹1,80,000 raised). Annual Interest = `10% of ₹2,00,000 = ₹20,000` (NOT ₹18,000!).",
            pitfallWarning:
              "Debenture Suspense A/c koi real asset nahin hai — Balance Sheet ke Assets side mat likh dena; isse **Long-Term Borrowings Note** mein Debentures se **less** karke NIL dikhate hain!",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory & True/False",
        items: [
          {
            id: "ch11u2-t1-debentures-rules",
            topic: "Nature of Debentures, Types, Collateral Security & Zero Voting Rights (Sec 71)",
            hinglishExplanation:
              "Debenture ek written acknowledgement of debt (loan) hai jisme Company fixed rate of interest (bhale profit ho ya loss!) aur repayment terms promise karti hai. Section 71(2) ke mutabik company kabhi **Voting Rights wale Debentures** issue nahin kar sakti!",
            englishDefinition:
              "A Debenture is an instrument of debt executed by a company acknowledging its obligation to repay the principal along with fixed interest at stipulated intervals. Under Section 71(2) of the Companies Act, 2013, no company shall issue any debentures carrying any voting rights.",
            keywords: [
              "acknowledgement of debt",
              "Section 71(2)",
              "no company shall issue",
              "voting rights",
              "fixed interest",
            ],
            propertiesOrRules: [
              {
                label: "Voting & Charge",
                text: "NO voting rights u/s 71(2). Debentureholders are **Creditors** of the company (unlike Shareholders = Owners).",
              },
              {
                label: "Collateral Security",
                text: "Secondary security deposited with Bank over & above primary mortgage — carries **NO interest liability** unless Bank invokes on default.",
              },
              {
                label: "Convertibility",
                text: "FCD (Fully Convertible), PCD (Partly Convertible) & NCD (Non-Convertible).",
              },
            ],
            exceptionsOrTraps: [
              "True/False Trap: 'Like Equity Shares, Debentures cannot be issued at a discount under the Companies Act, 2013' → FALSE! Section 53 prohibits discount ONLY on Shares; Debentures CAN freely be issued at a discount!",
              "True/False Trap: 'Debentures issued as collateral security earn interest at the coupon rate from the date of deposit' → FALSE! No interest is payable on debentures issued as collateral security.",
            ],
            exceptionKeywords: ["ONLY on Shares", "No interest"],
            example:
              "Bank gives ₹10L Loan against Building (Primary) + ₹12L 9% Debentures (Collateral) → Company pays interest ONLY on ₹10L Bank Loan!",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "Shares Issue at Discount (Sec 53)",
            aMeans:
              "Fresh equity/preference shares discount par issue karna STRICTLY PROHIBITED hai (except Sweat Equity Sec 54).",
            b: "Debentures Issue at Discount",
            bMeans:
              "Debentures Par, Premium, YA kisi bhi Discount par issue karna 100% LEGAL hai (Sec 53 does not apply!).",
            whyDifferent:
              "Share Capital permanent owner cushion hai jise dilute nahin kar sakte; Debentures sirf debt borrowing hai jahan discount ek borrowing cost/interest adjustment hai.",
            examTip: "True/False mein aaye 'Debentures cannot be issued at discount' → FALSE!",
          },
          {
            a: "Collateral Security Method 1 (No Entry)",
            aMeans:
              "Koi Journal entry pass nahin hoti — sirf Long-Term Borrowings Note mein Bank Loan ke neeche footnote likhte hain.",
            b: "Collateral Security Method 2 (Debenture Suspense)",
            bMeans:
              "`Debenture Suspense A/c Dr. To Debentures A/c` pass karke Note mein Debentures se Debenture Suspense minus (NIL) dikhate hain!",
            whyDifferent:
              "Dono methods Balance Sheet total bilkul SAME (`₹0 net impact`) rakhte hain — bas Method 2 ledger record banata hai.",
            examTip:
              "Method 2 mein Debenture Suspense ko Asset side mat daal dena — hamesha Borrowings Note mein deduct hota hai!",
          },
          {
            a: "Loss on Issue of Debentures (Dr.)",
            aMeans:
              "Day 1 par `Issue Discount + Future Redemption Premium` ka combined expense/loss — Year 1 end par Sec Prem/P&L se write off hota hai.",
            b: "Premium on Redemption of Debentures (Cr.)",
            bMeans:
              "Redemption par future mein pay hone wala extra paisa — Non-Current Liability jo redemption date tak Balance Sheet mein rehti hai!",
            whyDifferent:
              "Loss on Issue ek expense hai jo Year 1 mein write-off ho jaata hai; Premium on Redemption ek real payable liability hai!",
            examTip: "Kabhi bhi in dono ko aapas mein cancel mat kar dena!",
          },
          {
            a: "Gross Debenture Interest (P&L Debit)",
            aMeans:
              "Total `Face Value × Coupon Rate` — poora company ka Finance Cost hai aur Statement of P&L mein debit hota hai!",
            b: "Net Interest Paid to Holders (After 10% TDS)",
            bMeans:
              "90% paisa Debentureholders ko milta hai aur bacha 10% `TDS Payable` govt ko jama hota hai.",
            whyDifferent:
              "Tax deduct karne se company ka total kharcha kam nahin hota — bas paisa 2 logon (Holders + Govt) mein split hota hai!",
            examTip:
              "Interest hamesha **Face Value** par calculate karna, discounted issue price par nahin!",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Examples & Practice",
        items: [
          {
            id: "ch12-ex2-debentures-loss",
            topic: "Issue of Debentures with Redemption Premium",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "Alpha Ltd issued 2,000 (10% Debentures of ₹100 each) at 6% Discount, redeemable after 4 years at 5% Premium. On allotment, what amounts are debited to 'Loss on Issue of Debentures A/c' and credited to '10% Debentures A/c'?",
            options: [
              "Loss Dr. ₹22,000; 10% Debentures Cr. ₹2,00,000",
              "Loss Dr. ₹12,000; 10% Debentures Cr. ₹1,88,000",
              "Loss Dr. ₹10,000; 10% Debentures Cr. ₹2,10,000",
              "Loss Dr. ₹2,000; 10% Debentures Cr. ₹2,00,000",
            ],
            correctIndex: 0,
            workingSteps: [
              "Face Value of 2,000 Debentures = 2,000 × ₹100 = **₹2,00,000** → 10% Debentures A/c hamesha Face Value (₹2,00,000) se Credit hota hai!",
              "Discount on Issue = 6% of ₹2,00,000 = ₹12,000 (Loss).",
              "Premium payable on Redemption = 5% of ₹2,00,000 = ₹10,000 (Prudence principle se aaj hi Loss mana jaata hai!).",
              "Combined `Loss on Issue of Debentures A/c Dr.` = 12,000 + 10,000 = **₹22,000** (and `Premium on Redemption Cr. ₹10,000`).",
            ],
            hinglishExplanation:
              "Option (A) sahi hai! Debentures A/c hamesha Face Value (`₹2,00,000`) se Cr. hota hai, aur Issue Discount + Redemption Premium dono milkar `Loss on Issue (₹22,000)` bante hain!",
            whyDrCrLogic:
              "Prudence Concept: Future mein ₹10,000 extra pay karna aaj hi pakka liability hai, isliye aaj Loss Dr. aur Premium on Redemption Liability Cr. karte hain.",
          },
          {
            id: "ch11u2-ex2-vendor-discount-deb",
            topic: "Issue of Debentures Other Than Cash at Discount",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "Delta Ltd purchased Machinery worth ₹5,40,000 from Orion Machines and settled the payment by issuing 9% Debentures of ₹100 each at 10% Discount. How many debentures were issued and what is the Discount debited?",
            options: [
              "6,000 Debentures issued; Discount on Issue Dr. ₹60,000",
              "5,400 Debentures issued; Discount on Issue Dr. ₹54,000",
              "6,000 Debentures issued; Securities Premium Cr. ₹60,000",
              "5,940 Debentures issued; Discount on Issue Dr. ₹54,000",
            ],
            correctIndex: 0,
            workingSteps: [
              "Effective Issue Price per Debenture = ₹100 − 10% Discount = **₹90**.",
              "Number of Debentures Issued = `Purchase Consideration ÷ Effective Issue Price = ₹5,40,000 ÷ ₹90 = 6,000 Debentures`!",
              "Entry: `Orion Machines Dr. ₹5,40,000 / Discount on Issue of Debentures Dr. ₹60,000 (6,000 × ₹10) / To 9% Debentures A/c ₹6,00,000 (6,000 × ₹100)`!",
            ],
            hinglishExplanation:
              "Option (A) sahi hai! ₹5,40,000 ka 10% (`₹54,000`) mat nikaalna — pehle ₹90 se divide karke **6,000 Debentures** nikaalo, tab `6,000 × ₹10 = ₹60,000` sahi Discount aata hai!",
            calcHint: "540000 ÷ 90 =",
          },
          {
            id: "ch11u2-ex3-interest-tds-discount",
            topic: "Debenture Interest on Discounted Issue + 10% TDS",
            difficulty: "Tricky",
            questionType: "Practical Problem",
            question:
              "Gama Ltd issued 5,000 (12% Debentures of ₹100 each) at 8% Discount (raising ₹4,60,000). Income tax TDS is 10%. For the full year, what is (a) the Gross Debenture Interest charged to Statement of P&L, and (b) the Net Cash paid to Debentureholders?",
            options: [
              "P&L Charge = ₹60,000 (12% on ₹5L FV); Net to Holders = ₹54,000 (TDS ₹6,000)",
              "P&L Charge = ₹55,200 (12% on ₹4.6L proceeds); Net to Holders = ₹49,680",
              "P&L Charge = ₹54,000 (Net); Net to Holders = ₹54,000",
              "P&L Charge = ₹60,000; Net to Holders = ₹60,000",
            ],
            correctIndex: 0,
            workingSteps: [
              "Interest Base = **Face Value** = 5,000 × ₹100 = **₹5,00,000** (Discount ₹40k does NOT reduce interest!).",
              "Gross Annual Interest (P&L Finance Cost Dr.) = `₹5,00,000 × 12% = ₹60,000`!",
              "Less 10% TDS Payable to Govt = `₹6,000` ⇒ Net Cash Paid to Holders = **₹54,000**!",
            ],
            hinglishExplanation:
              "Option (A) **P&L ₹60,000; Net ₹54,000** bilkul exact hai! Double trap clear: Interest Face Value (`₹5L`) par lagta hai aur P&L mein poora Gross (`₹60k`) debit hota hai!",
            calcHint: "500000 × 12 % =",
          },
          {
            id: "ch11u2-ex4-tf-collateral",
            topic: "Collateral Security & Voting Rights (ICAI Q1 True/False)",
            difficulty: "Basic",
            questionType: "True / False (ICAI Q1)",
            question:
              "State True or False: 'A company must pay coupon interest on Debentures issued as Collateral Security to a bank, and Debentureholders enjoy voting rights at Annual General Meetings.'",
            options: [
              "FALSE — Collateral debentures carry NO interest liability (only Bank Loan bears interest), and Sec 71(2) prohibits voting rights on any debentures.",
              "TRUE — All issued debentures carry interest and voting rights u/s 71.",
            ],
            correctIndex: 0,
            workingSteps: [
              "Collateral Security = Secondary backing for primary Bank Loan; NO interest is paid on collateral debentures unless invoked.",
              "Section 71(2) Companies Act, 2013 strictly bans issuing debentures carrying voting rights.",
            ],
            hinglishExplanation:
              "Statement **FALSE** hai! Collateral debentures par ₹0 interest aur Sec 71(2) se zero voting rights hote hain.",
          },
        ],
      },
    ],
  },

  {
    id: "ch11u3-bonus-rights-issue",
    badge: "11.3",
    group: "company",
    moduleLabel: "Module 3 · Ch 11 Unit 3: Bonus & Rights Issue",
    title: "Bonus Issue (Sec 63 Reserves Order) & Rights Issue (Sec 62 Value of Right)",
    marksWeightage: "5–8 Marks (Formula & Law Unit)",
    updateNote:
      "Jan / May / Sept 2027 ICAI Pattern: Sec 63 Bonus Issue Capitalisation Priority (CRR → Sec Prem → Cap Res → Gen Res), Revaluation Reserve Ban, Partly-Paid Final Call Maafi Restriction (Free Reserves ONLY!), & Sec 62 Rights Issue Ex-Right Valuation Formula!",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "ch12-debenture-redemption",
    diagramIds: ["ch12-debenture-redemption"],
    workingNotesBlueprint: {
      title: "ICAI Working Notes Blueprint (Unit 11.3 · Bonus & Rights Issue)",
      subtitle:
        "Bonus Issue aur Rights Issue mein examiner Sec 63 statutory reserve priority, Revaluation Reserve exclusion, Partly-Paid call maafi vs fresh bonus distinction, aur Ex-Right Price formula par direct marks deta hai!",
      items: [
        {
          wnLabel: "W.N. 1 · Bonus Reserves Waterfall",
          topic: "CRR → Sec Prem → Cap Res (Cash) → Gen Res / P&L (Exclude Revaluation!)",
          howToMake:
            "Bonus Requirement (`No. of Bonus Shares × FV`) nikaalkar reserves use karne ka exact order dikhao. Agar shares **Partly-Paid** hon aur bonus se call maaf karni ho, toh **CRR & Sec Prem use MAT karna** — sirf Free Reserves use honge!",
          icaiPreference:
            "Footnote mein explicitly likho: `'Revaluation Reserve is NOT eligible for Bonus Issue u/s 63(1)'`!",
        },
        {
          wnLabel: "W.N. 2 · Ex-Right Price & Value of Right",
          topic: "Cum-Right Market Price vs Offer Price Weighted Average",
          howToMake:
            "`Theoretical Ex-Right Price = (Existing Shares × Cum-Right Price + Rights Shares × Offer Price) ÷ (Existing Shares + Rights Shares)`. Phir `Value of Right = Cum-Right Price − Ex-Right Price`!",
          icaiPreference:
            "Show BOTH `Total Post-Rights Wealth` and `Value of Right per Existing Share` clearly.",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Formats & Dr/Cr Logic",
        items: [
          {
            id: "ch12-f4-bonus-rights",
            topic: "Bonus Issue (Sec 63) & Rights Issue (Sec 62)",
            name: "Bonus Issue Journal (CRR/Sec Prem Priority) & Rights Issue Entry",
            formatSpec: {
              kind: "journal",
              entityHeader: "In the Books of M/s Horizon Corp Ltd.",
              title: "Bonus Issue (Sec 63) Capitalisation & Rights Issue Working",
              periodHeader:
                "FY 2026–27 (1:2 Bonus on 1,00,000 Shares of ₹10; Partly Paid Made Full)",
              subtitle:
                "Partly paid shares ko Bonus dene se pehle Final Call due + receive karo; CRR → Sec Prem → Gen Reserve priority use karo!",
              entries: [
                {
                  date: "1. Bonus Decl.",
                  lines: [
                    {
                      side: "Dr",
                      account: "Capital Redemption Reserve (CRR) A/c (1st!)",
                      amount: "2,00,000",
                    },
                    {
                      side: "Dr",
                      account: "Securities Premium A/c (Cash collected — 2nd!)",
                      amount: "1,50,000",
                    },
                    {
                      side: "Dr",
                      account: "General Reserve A/c (Balance Free Reserve)",
                      amount: "1,50,000",
                    },
                    {
                      side: "Cr",
                      account: "Bonus to Shareholders A/c (50,000 × ₹10)",
                      amount: "5,00,000",
                    },
                  ],
                  narration:
                    "Being reserves capitalised for issue of 1:2 fully paid bonus shares u/s 63",
                  logicTip:
                    "Revaluation Reserve use NAHIN kar sakte! Aur agar partly-paid shares ko final call maafi se fully paid banana ho, toh SIRF General Reserve/P&L (not CRR/Sec Prem) use hoga!",
                },
                {
                  date: "2. Bonus Issue",
                  lines: [
                    { side: "Dr", account: "Bonus to Shareholders A/c", amount: "5,00,000" },
                    { side: "Cr", account: "Equity Share Capital A/c", amount: "5,00,000" },
                  ],
                  narration: "Being 50,000 fully paid bonus equity shares of ₹10 each allotted",
                },
                {
                  date: "3. Rights Issue",
                  lines: [
                    {
                      side: "Dr",
                      account: "Bank A/c (25,000 Rights Shares @ ₹16 incl. ₹6 SP)",
                      amount: "4,00,000",
                    },
                    {
                      side: "Cr",
                      account: "Equity Share Capital A/c (25,000 × ₹10 FV)",
                      amount: "2,50,000",
                    },
                    {
                      side: "Cr",
                      account: "Securities Premium A/c (25,000 × ₹6 SP)",
                      amount: "1,50,000",
                    },
                  ],
                  narration:
                    "Being 1:4 Rights Issue subscribed and allotted u/s 62 @ ₹16 per share",
                  logicTip:
                    "Rights W.N.: Cum-Right Market Price = ₹26 (1,00k shares). Theoretical Ex-Right Price = (1,00k×26 + 25k×16) ÷ 1,25k = ₹24! Value of Right = Cum-Right ₹26 − Ex-Right ₹24 = **₹2 per existing share**!",
                },
              ],
            },
            decoders: [
              {
                symbolOrLine: "Value of Right = Cum-Right Price − Ex-Right Price",
                fullTitle: "Sec 62 Rights Issue Exam Numerical Formula",
                side: "Both",
                meaning:
                  "Ex-Right Price = `(Existing Shares × Cum-Right Price + Rights Shares × Offer Price) ÷ (Existing Shares + Rights Shares)`. Phir `Value of Right = Cum-Right Price − Ex-Right Price`!",
                whyDrOrCr:
                  "Agar existing shareholder Right renounce (bech) de, toh uske original share ki market value mein jo drop aata hai (₹26 → ₹24 = ₹2) wahi Right ki fair value hai!",
                howDerived: "Companies Act 2013 Sec 62 & Sec 63 capital maintenance provisions.",
              },
            ],
            hinglishOrigin:
              "CA Foundation New Scheme mein Bonus & Rights Issue ek independent scoring chapter/unit hai! Journal entries simple hain, par CRR/Sec Prem ki statutory priority (Revaluation Reserve prohibited!) aur Rights ka Ex-Right/Value of Right W.N. 100% poochhe jaate hain.",
            whenToUse:
              "Bonus Shares declaration/capitalisation aur Rights Issue valuation problems mein.",
            workedExample:
              "1,00,000 shares Cum-Right ₹26, Rights 1:4 @ ₹16 → Ex-Right = (26,00,000 + 4,00,000) ÷ 1,25,000 = ₹24 → Value of 1 Right = **₹2**!",
            examTrap:
              "Bonus Shares + Final Call trap: Agar existing shares `₹8 paid up` hon, toh Bonus Capitalisation ke saath pehle `Final Call ₹2` due karke `Bonus to Shareholders` se set-off karo (ya call cash mein collect karo) — partly paid shares par bonus shares issue nahin ho sakte!",
            workingNotesGuide: {
              title: "W.N. 1 — Reserves Utilisation Priority & Ex-Right Price Formula",
              steps: [
                "Bonus reserves ko step-by-step order `(1) CRR → (2) Sec Prem → (3) Cap Res → (4) Gen Res` likhkar remaining balance show karo.",
                "Rights issue ke liye `(Existing × Cum-Right + Rights × Offer) ÷ Total Shares = Ex-Right Price` solve karo.",
              ],
              icaiTip:
                "Balance Sheet footnote mein likho: `'Revaluation Reserve ₹X is not eligible for bonus issue u/s 63(1)'`!",
            },
            chartId: "ch11u3-bonus-redemption-chart",
          },
          {
            id: "ch11u3-f2-rights-exright-valuation",
            topic: "Rights Issue Valuation & Investor Choices Matrix",
            name: "Rights Issue Sec 62 Matrix: Subscribe vs Renounce vs Value of Right Formula",
            formatSpec: {
              kind: "matrix",
              entityHeader: "Unit 11.3 Reference · Sec 62 Pre-Emptive Rights Analysis",
              title: "Rights Issue Shareholder Options & Market Price Dilution Check",
              periodHeader:
                "Example: Holds 400 Shares (Cum-Right ₹26) | Offered 1:4 @ ₹16 (Total 100 Rights)",
              subtitle:
                "Rights Issue mein Shareholder ke paas 3 options hote hain: Khud kharido, Kisi aur ko Right becho (Renounce), ya Lapse hone do!",
              headers: [
                "Shareholder Action / Metric",
                "Calculation Formula",
                "Investor Portfolio Effect",
                "Exam Numerical Check",
              ],
              rows: [
                [
                  "1. Theoretical Ex-Right Price",
                  "`(4 × ₹26 + 1 × ₹16) ÷ (4 + 1)`",
                  "Market price adjusts down from ₹26 to ₹24 post-rights!",
                  "`(104 + 16) ÷ 5 = ₹24.00`",
                ],
                [
                  "2. Value of 1 Right (Per Existing Share)",
                  "`Cum-Right Price − Ex-Right Price`",
                  "Loss in value per old share = Fair sale price of Right!",
                  "`₹26 − ₹24 = ₹2 per existing share` (400 × ₹2 = ₹800)",
                ],
                [
                  "3. Value of Right per Offered Share",
                  "`Ex-Right Price − Offer Price`",
                  "Gain per new rights share purchased at discount!",
                  "`₹24 − ₹16 = ₹8 per new share` (100 × ₹8 = ₹800!)",
                ],
                [
                  "4. Option A: Subscribes All 100 Rights",
                  "Pays `100 × ₹16 = ₹1,600` Cash",
                  "New Worth = `500 shares × ₹24 = ₹12,000` (Initial ₹10,400 + Cash ₹1,600 = NIL Loss!)",
                  "Original % Voting Power Maintained ✓",
                ],
                [
                  "5. Option B: Renounces 100 Rights @ ₹8",
                  "Receives `400 × ₹2 = ₹800` Cash",
                  "Shares Worth = `400 × ₹24 = ₹9,600` + Cash ₹800 = `₹10,400` (NIL Loss!)",
                  "**Lapsing Rights = Loss of ₹800 Wealth!**",
                ],
              ],
            },
            decoders: [
              {
                symbolOrLine: "Value of Right Per Existing Share vs Per New Share!",
                fullTitle: "Don't Mix ₹2 vs ₹8 in MCQs!",
                side: "Both",
                meaning:
                  "1:4 Rights mein har **4 old shares** ko 1 new share milta hai. So **Value of Right per EXISTING share** = `₹26 − ₹24 = ₹2`, aur **Value of Right to buy 1 NEW share** = `₹24 − ₹16 = ₹8` (`4 × ₹2 = ₹8` ✓)!",
                whyDrOrCr:
                  "ICAI questions normally `'Value of Right = Cum-Right − Ex-Right'` (`₹2`) ko standard formula maanta hai unless explicitly `'per right/new share'` bole!",
                howDerived: "No-arbitrage market wealth conservation identity.",
              },
            ],
            hinglishOrigin:
              "Rights Issue mein `₹2` aur `₹8` ka farak students ko sabse zyada confuse karta hai! Row 2 aur Row 3 check kar lo — investor ke paas 400 old shares hon ya 100 new rights, total value `₹800` bilkul equal rehti hai!",
            whenToUse: "Sec 62 Rights Issue wealth conservation aur theoretical price problems.",
            workedExample:
              "Cum-Right ₹26, Ex-Right ₹24, Offer ₹16 (Ratio 1:4): Right Value per old share = ₹2; Total wealth saved = ₹800!",
            examTrap:
              "Rights Issue ke Journal Entry mein Bonus Issue jaisa koi 'Rights to Shareholders' reserve capitalisation nahin hota — seedhe **`Bank A/c Dr. To Equity Share Capital To Securities Premium`** pass hota hai kyunki real cash aata hai!",
            workingNotesGuide: {
              title: "State Formula & Show Wealth Before vs After Check",
              steps: [
                "`Ex-Right Price = (Existing × Cum-Right + Rights × Offer) ÷ Total Shares` formula likho.",
                "`Value of Right = Cum-Right − Ex-Right` step alag highlight karo.",
              ],
              icaiTip:
                "Agar shareholder Rights **na kharide na beche (Ignore/Lapse)**, toh uski wealth `₹2 × 400 = ₹800` se gir jaati hai — yahi T/F concept aata hai!",
            },
            chartId: "ch11u3-bonus-redemption-chart",
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules & Shortcuts",
        items: [
          {
            id: "ch12-r2-bonus-reserves-order",
            title:
              "Bonus Shares Issue (Sec 63) Reserves Priority Order & Partly-Paid Call Maafi Rule",
            mode: "golden-rule",
            timeSaved: "Full Concept Clarity",
            problemType:
              "Bonus shares kis reserve se issue ho sakte hain aur partly-paid shares ko call maafi se kaise full paid karein?",
            ruleChain: [
              "Fresh Fully Paid Bonus Order: 1. CRR → 2. Sec Prem (Cash!) → 3. Cap Res (Realised) → 4. Gen Res / P&L",
              "Partly-Paid Call Maafi (Extinguish Uncalled Liability): ONLY Free Reserves (Gen Res / P&L)!",
              "Revaluation Reserve = STRICTLY PROHIBITED u/s 63(1)!",
            ],
            stepByStep: [
              "Rule 1: Naye **Fully Paid Bonus Shares** issue karne ke liye CRR, Securities Premium (cash collected), Capital Reserve (cash realised), aur General Reserve / P&L sab use ho sakte hain.",
              "Rule 2 (CRITICAL!): Agar Company existing **Partly Paid shares** (₹8 paid) par ₹2 ki **Final Call maaf (Capitalisation)** karke unhe ₹10 fully paid banana chahti hai, toh **`CRR` aur `Securities Premium` USE NAHIN HO SAKTE** (Sec 52 & Sec 55 strictly restrict CRR/Sec Prem to *unissued* fully paid bonus shares ONLY!)!",
              "Rule 3: Isliye Partly-Paid Call Maafi ke liye SIRF **General Reserve / Surplus (P&L)** use karo — aur naye fresh bonus shares ke liye CRR & Sec Prem bacha kar rakho!",
            ],
            workedExample:
              "Company has 10k partly-paid shares (₹8 paid, need ₹20k Call Maafi) + declares 1:1 Fresh Bonus (₹1,00,000). Reserves: CRR ₹60k, Sec Prem ₹40k, Gen Res ₹50k. Use **Gen Res ₹20k** for Final Call Maafi; then **CRR ₹60k + Sec Prem ₹40k** for Fresh Bonus ₹1,00,000 ✓!",
            pitfallWarning:
              "Kabhi bhi `CRR` ya `Securities Premium` se Final Call Maafi (`To Share Final Call A/c`) mat kar dena — ICAI turant 0 marks deta hai!",
            chartId: "ch11u3-bonus-redemption-chart",
          },
          {
            id: "ch11u3-r2-sec63-conditions",
            title: "Statutory Conditions for Bonus Issue (Sec 63(2)) & Rights Renunciation Entry",
            mode: "working-shortcut",
            timeSaved: "Saves Q1 True/False",
            problemType: "When can a company legally issue Bonus Shares u/s 63?",
            ruleChain: [
              "1. Authorised by Articles (AoA) + Recommended by Board + Approved in General Meeting",
              "2. NO Default in Interest/Principal on Deposits or Debt Securities & Employee Statutory Dues (PF/Gratuity)",
              "3. Partly-Paid Shares Must Be Made Fully Paid First!",
              "4. Cannot Be Issued in Lieu of Dividend!",
            ],
            stepByStep: [
              "Check karo: Kya AoA allow karta hai? Kya Company ne PF/Gratuity/Fixed Deposit repayment default kiya hai? Agar haan, bonus illegal hai!",
              "Rights Issue mein agar shareholder apna right bech de (renounce to third party), toh Company ki books mein **koi extra entry** nahin hoti — bas Company naye buyer (renouncee) se cash le kar shares issue (`Bank Dr. To Cap/SP`) karti hai!",
            ],
            workedExample:
              "Company has ₹1,00,000 Revaluation Reserve + ₹2,00,000 Gen Reserve. Bonus needed = ₹2,50,000 → Maximum legal bonus possible = ONLY **₹2,00,000**!",
            pitfallWarning:
              "Capital Reserve jo **Assets ke revaluation ya non-cash vendor deal** se bana ho, usse bhi Bonus issue nahin ho sakta — sirf Cash-realised Capital Reserve valid hai!",
          },
          {
            id: "ch11u3-r3-confuse-mat-hona",
            title:
              "Confuse Mat Hona (Unit 11.3 Bonus & Rights Traps): Partly-Paid Call Maafi Ban on CRR/SP, Revaluation Reserve & Rights Cash",
            mode: "golden-rule",
            timeSaved: "Saves 5–6 Marks",
            problemType:
              "Bonus vs Dividend, CRR on Partly-Paid, Non-Cash Sec Prem & Ex-Right dilution",
            ruleChain: [
              "CRR & Sec Prem = ONLY for Unissued Fully Paid Bonus (NEVER Final Call Maafi!)",
              "Sec Prem Collected in Kind (Vendor Shares) = Cannot Issue Bonus!",
              "Revaluation Reserve & Statutory Reserve = BANNED u/s 63!",
              "Bonus Issue = Zero Cash Inflow | Rights Issue = Cash Raised!",
            ],
            stepByStep: [
              "Trap 1 (Partly-Paid Call Maafi Order): Question mein `₹8 paid-up shares` + CRR ₹50k + Gen Res ₹50k ho → Pehle Gen Res se Call Maafi karo (`Gen Res Dr. To Bonus → Bonus Dr. To Share Final Call`), phir CRR se Fresh Bonus issue karo!",
              "Trap 2 (Bonus in Lieu of Dividend): Company cash bachane ke liye 'Bonus instead of Dividend' declare nahin kar sakti (Sec 63(3))!",
              "Trap 3 (Sec Prem for Vendor Consideration): Agar Securities Premium Business purchase ya Machinery kharidte waqt bana tha (no cash received), toh SEBI/ICAI guidelines mein wo **cash realised** nahin maana jaata!",
              "Trap 4 (Rights Issue Price Trap): Theoretical Ex-Right Price hamesha **Cum-Right Market Price** aur **Rights Offer Price** ke beech mein aata hai — agar aapka answer Cum-Right se zyada ya Offer Price se kam aaye, toh calculation dubara check karo!",
            ],
            workedExample:
              "Shares Cum-Right ₹50, Rights 1:1 @ ₹30 → Ex-Right MUST lie between ₹30 & ₹50 = `(50+30)÷2 = ₹40` → Value of Right = `50 − 40 = ₹10`!",
            pitfallWarning:
              "Board of Directors bonus recommend karne ke baad usse **withdraw** nahin kar sakte once announced (after AGM approval)!",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory & True/False",
        items: [
          {
            id: "ch11u3-t1-sec63-sec62",
            topic: "Bonus Issue (Sec 63) & Rights Issue (Sec 62) Statutory Conditions",
            hinglishExplanation:
              "Bonus Shares existing equity shareholders ko bina kisi extra cash ke Reserves ko Share Capital mein convert karke milte hain (Section 63). Rights Issue mein existing shareholders ko pehle adhikar milta hai discounted market price par naye shares kharidne ka (Section 62) taaki unka ownership % dilute na ho!",
            englishDefinition:
              "Under Section 63 of the Companies Act, 2013, a company may issue fully paid-up bonus shares to its members out of free reserves, the securities premium account, or the capital redemption reserve account, provided no reserves created by revaluation of assets are capitalised. Under Section 62, further shares must first be offered to existing equity shareholders in proportion to their paid-up capital.",
            keywords: [
              "Section 63",
              "fully paid-up bonus shares",
              "free reserves",
              "revaluation of assets",
              "Section 62",
            ],
            propertiesOrRules: [
              {
                label: "Sec 63 Prohibited Reserves",
                text: "**Revaluation Reserve** can NEVER be capitalised for bonus shares!",
              },
              {
                label: "Partly-Paid Constraint",
                text: "All existing partly-paid shares must be made **fully paid-up** before issuing bonus shares.",
              },
              {
                label: "Right of Renunciation",
                text: "Under Sec 62(1)(a)(ii), unless Articles prohibit, an existing shareholder can **renounce** his right shares in favour of any other person.",
              },
            ],
            exceptionsOrTraps: [
              "True/False Trap: 'CRR and Securities Premium can be used for making existing partly-paid shares fully paid up by way of bonus call' → FALSE! Only Free Reserves (General Reserve / P&L) can be used to extinguish uncalled liability via bonus; CRR and Sec Prem can ONLY be used for unissued fully paid bonus shares!",
              "True/False Trap: 'Bonus issue increases the total net worth (Shareholders Funds) of a company' → FALSE! Reserves decrease and Share Capital increases by the exact same amount — Total Net Worth stays unchanged!",
            ],
            exceptionKeywords: ["unissued fully paid", "stays unchanged"],
            example:
              "Reserves ₹10L + Cap ₹10L = Net Worth ₹20L. After ₹4L Bonus: Reserves ₹6L + Cap ₹14L = Net Worth STILL **₹20L**!",
            chartId: "ch11u3-bonus-redemption-chart",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "Bonus Issue (Sec 63)",
            aMeans:
              "Existing shareholders ko FREE additional shares dena (Reserves → Share Capital). **No Cash Inflow**; Net Worth unchanged!",
            b: "Rights Issue (Sec 62)",
            bMeans:
              "Existing shareholders ko PAISON par (normally below market price) naye shares offer karna. **Cash Increases & Net Worth Increases!**",
            whyDifferent:
              "Bonus sirf book capitalisation hai; Rights Issue fresh financing hai jisme shareholder apna right renounce bhi kar sakta hai!",
            examTip: "Ex-Right Price = (Existing Cap + Rights Cash) ÷ Total Post-Rights Shares.",
          },
          {
            a: "CRR & Securities Premium in Bonus",
            aMeans:
              "SIRF naye **Unissued Fully Paid Bonus Shares** issue karne ke liye use ho sakte hain (1st Priority!).",
            b: "General Reserve / P&L Surplus in Bonus",
            bMeans:
              "Fresh Bonus AND **Partly-Paid Shares ki Final Call Maafi** dono ke liye use ho sakte hain!",
            whyDifferent:
              "Sec 52 & Sec 55 CRR/Sec Prem ko existing unpaid call maafi mein use karne se strictly rokte hain!",
            examTip:
              "Partly-paid call maafi ho toh pehle Free Reserves use karna, CRR/SP bacha rakhna!",
          },
          {
            a: "Cum-Right Market Price",
            aMeans:
              "Rights entitlement ke SAATH share ki current market price (pehle wali higher price, e.g. ₹26).",
            b: "Ex-Right Theoretical Price",
            bMeans: "Discounted rights issue ke BAAD adjusted weighted market price (e.g. ₹24).",
            whyDifferent:
              "`Cum-Right − Ex-Right = Value of Right` (`₹2`), jo batata hai right renounce karne par per old share kitna value drop hua!",
            examTip: "Ex-Right hamesha Cum-Right se kam aur Offer Price se zyada hota hai!",
          },
          {
            a: "Renunciation of Rights",
            aMeans:
              "Shareholder apna Rights form kisi teesre buyer ko cash (Value of Right) le kar transfer kar deta hai — wealth preserved!",
            b: "Lapsing (Ignoring) of Rights",
            bMeans:
              "Shareholder na khud apply kare na renounce kare → Ex-Right par uske shares ka price gir jaata hai (`Loss of Wealth`)!",
            whyDifferent:
              "Subscribe ya Renounce dono investor ke liye zero-loss strategies hain; sirf Ignore karne par actual loss hota hai.",
            examTip: "True/False: Shareholder loses if he sells/renounces rights → FALSE!",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Examples & Practice",
        items: [
          {
            id: "ch12-ex4-bonus-reserves",
            topic: "Bonus Shares Reserves Priority (Sec 63)",
            difficulty: "Tricky",
            questionType: "Practical Problem",
            question:
              "Beta Ltd (1,00,000 Equity Shares of ₹10 fully paid) declares a 1:4 Bonus Issue (₹2,50,000). Reserves: CRR ₹1,00,000; Securities Premium (received in cash) ₹80,000; Revaluation Reserve ₹1,50,000; General Reserve ₹2,00,000. Using statutory priority so General Reserve stays maximum intact, how much General Reserve is utilised?",
            options: [
              "₹70,000 (Revaluation Reserve prohibited u/s 63)",
              "₹0 (Use ₹70,000 from Revaluation Reserve)",
              "₹2,50,000 (Only General Reserve allowed)",
              "₹1,50,000",
            ],
            correctIndex: 0,
            workingSteps: [
              "Bonus Shares needed = 1,00,000 × (1/4) = 25,000 shares × ₹10 = **₹2,50,000**.",
              "Order of Capitalising Reserves: 1st CRR `₹1,00,000` + 2nd Securities Premium (Cash) `₹80,000` = `₹1,80,000`.",
              "Revaluation Reserve (`₹1,50,000`) is **STRICTLY PROHIBITED** for Bonus Issue under Section 63!",
              "Balance from General Reserve = 2,50,000 − 1,80,000 = **₹70,000**!",
            ],
            hinglishExplanation:
              "Option (A) **₹70,000** sahi hai! Revaluation Reserve ek paper profit hai — Companies Act Sec 63 isse bonus shares dene ki sakht manaahi karta hai!",
          },
          {
            id: "ch11u3-ex2-partly-paid-maafi",
            topic: "Partly-Paid Final Call Maafi vs Fresh Bonus Reserve Split",
            difficulty: "Tricky",
            questionType: "Practical Problem",
            question:
              "Kiran Ltd has 20,000 Equity Shares of ₹10 each (₹8 paid-up). Reserves: CRR ₹90,000, Securities Premium ₹60,000, General Reserve ₹1,10,000. Company decides to: (1) Make shares fully paid by bonus call (₹40,000), AND (2) Issue 1:2 Fresh Fully Paid Bonus Shares (₹1,00,000). Minimum General Reserve used in total is:",
            options: [
              "₹40,000 (Used ONLY for ₹2 Call Maafi; CRR ₹90k + Sec Prem ₹10k cover Fresh Bonus!)",
              "₹0 (CRR covers Call Maafi ₹40k + part Fresh Bonus)",
              "₹1,40,000",
              "₹50,000",
            ],
            correctIndex: 0,
            workingSteps: [
              "Step 1 (Partly-Paid Final Call Maafi ₹40,000): Sec 52 & Sec 55 PROHIBIT using CRR & Securities Premium to pay uncalled money on partly-paid shares!",
              "Therefore, **₹40,000 MUST come from General Reserve** (`Gen Res ₹1,10,000 − ₹40,000 = ₹70,000 left`)!",
              "Step 2 (Fresh Bonus Issue ₹1,00,000): For unissued fully paid bonus shares, use **1st CRR ₹90,000 + 2nd Securities Premium ₹10,000** = ₹1,00,000!",
              "Total General Reserve used = Only **₹40,000** (`₹70,000` stays safe in General Reserve)!",
            ],
            hinglishExplanation:
              "Option (A) **₹40,000** bilkul sahi hai! Super ICAI catch: Final call maafi (`Bonus to Shareholders`) sirf Free Reserves (`General Reserve / P&L`) se hi ho sakti hai — CRR/Sec Prem sirf naye unissued bonus shares mein lagta hai!",
            calcHint: "20000 × 2 =",
          },
          {
            id: "ch11u3-ex3-rights-valuation",
            topic: "Sec 62 Theoretical Ex-Right Price & Value of Right",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "A company offers 2 New Equity Shares for every 5 Existing Shares held (2:5 Rights Issue) at ₹35 per share. Current Cum-Right Market Price is ₹70 per share. Calculate (a) Theoretical Ex-Right Market Price and (b) Value of Right per existing share.",
            options: [
              "Ex-Right Price = ₹60; Value of Right = ₹10",
              "Ex-Right Price = ₹52.50; Value of Right = ₹17.50",
              "Ex-Right Price = ₹60; Value of Right = ₹25",
              "Ex-Right Price = ₹55; Value of Right = ₹15",
            ],
            correctIndex: 0,
            workingSteps: [
              "For every 5 Existing Shares (`5 × ₹70 = ₹350`), shareholder buys 2 Rights Shares (`2 × ₹35 = ₹70`).",
              "Total Value of `5 + 2 = 7 Shares` = `₹350 + ₹70 = ₹420`.",
              "Theoretical Ex-Right Price = `₹420 ÷ 7 = ₹60 per share`!",
              "Value of Right per Existing Share = `Cum-Right ₹70 − Ex-Right ₹60 = ₹10`!",
            ],
            hinglishExplanation:
              "Option (A) **Ex-Right ₹60; Value of Right ₹10** sahi hai! Weighted average formula `(5×70 + 2×35) ÷ 7 = ₹60` lagao!",
            calcHint: "( 5 × 70 + 2 × 35 ) ÷ 7 =",
          },
          {
            id: "ch11u3-ex4-tf-bonus-networth",
            topic: "Bonus Shares True/False (ICAI Q1)",
            difficulty: "Basic",
            questionType: "True / False (ICAI Q1)",
            question:
              "State True or False: 'A company can capitalise its Revaluation Reserve to issue fully paid bonus shares, which increases the total Shareholders Funds in its Balance Sheet.'",
            options: [
              "FALSE — Both parts wrong: Section 63 prohibits using Revaluation Reserve for bonus issue, and bonus issue keeps total Shareholders Funds unchanged.",
              "TRUE — Revaluation Reserve is part of Reserves & Surplus and increases Net Worth on capitalisation.",
            ],
            correctIndex: 0,
            workingSteps: [
              "Part 1 Wrong: Section 63(1) expressly excludes reserves created by revaluation of assets.",
              "Part 2 Wrong: Bonus issue converts Reserves into Share Capital within Shareholders' Funds — Net Worth stays identical.",
            ],
            hinglishExplanation:
              "Statement poori tarah **FALSE** hai! Revaluation Reserve allowed nahin aur bonus se Net Worth bilkul nahin badhti.",
          },
        ],
      },
    ],
  },

  {
    id: "ch11u4-redemption-pref-shares",
    badge: "11.4",
    group: "company",
    moduleLabel: "Module 3 · Ch 11 Unit 4: Redemption of Preference Shares",
    title: "Redemption of Preference Shares (Sec 55 CRR & Minimum Fresh Issue)",
    marksWeightage: "8–10 Marks (Guaranteed Sec 55 Q)",
    updateNote:
      "Jan / May / Sept 2027 ICAI Pattern: Sec 55 Nominal CRR Formula (FV Redeemed − Fresh Issue FV EXCL. Premium!), Minimum Fresh Issue Equation (Exact Share Count Rounding!), Divisible vs Non-Divisible Profits, Partly-Paid Call Before Redemption, Redemption Premium Priority & Untraceable Holders!",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "ch12-debenture-redemption",
    diagramIds: ["ch12-debenture-redemption"],
    workingNotesBlueprint: {
      title: "ICAI Working Notes Blueprint (Unit 11.4 · Sec 55 Preference Redemption)",
      subtitle:
        "Preference Redemption mein examiner sabse pehle check karta hai ki aapne CRR mein Fresh Issue ki ONLY Face Value minus ki (not Premium!), Partly-Paid shares ko fully paid kiya, aur Minimum Fresh Issue sahi equation se nikaali!",
      items: [
        {
          wnLabel: "W.N. 1 · Sec 55 CRR & Premium Sources",
          topic: "Nominal Value vs Redemption Premium Two-Bucket Rule",
          howToMake:
            "Bucket A (Nominal Value Redeemed): `Fresh Issue FACE VALUE + Transfer to CRR (from Divisible Profits)`. Bucket B (Premium on Redemption): `Securities Premium (for non-Sec 133 cos) OR Divisible Profits (Gen Res / P&L)`!",
          icaiPreference:
            "Dono buckets (`Face Value` vs `Redemption Premium`) alag table mein map karne par full marks pakke hote hain!",
        },
        {
          wnLabel: "W.N. 2 · Minimum Fresh Issue Equation",
          topic: "Simultaneous Equation When Available Profits Must Cover BOTH CRR & Prem",
          howToMake:
            "Agar Premium on Redemption + Nominal Value milkar Free Reserves se zyada hon (and cash/minimum fresh issue poocha ho): `Total Needed (Nominal + Red Prem) = Divisible Profits + Eligible Sec Prem + Fresh Issue Proceeds (or FV)` → Solve & Round UP to whole shares!",
          icaiPreference:
            "Note likho: `'CRR is strictly restricted to Nominal Value; Securities Premium on fresh issue cannot reduce CRR requirement u/s 55'`!",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Formats & Dr/Cr Logic",
        items: [
          {
            id: "ch11u4-f1-sec55-crr-journal",
            topic: "Complete Sec 55 Redemption Cycle Journal Format",
            name: "Redemption of Preference Shares (Final Call → Investments Sale → Fresh Issue → CRR → Pay)",
            formatSpec: {
              kind: "journal",
              entityHeader: "In the Books of M/s Apex Industries Ltd.",
              title: "Complete Section 55 Preference Share Redemption Journal Cycle",
              periodHeader:
                "Redeem ₹5,00,000 Pref Shares @ 10% Premium (₹5,50,000) | Fresh Issue ₹2L FV @ 10% Prem",
              subtitle:
                "Step-by-step exact ICAI order: Call Due/Recd → Asset Sale → Fresh Issue → Red Due → Prem Write-off → CRR Transfer → Payment!",
              entries: [
                {
                  date: "1. Pref Due",
                  lines: [
                    {
                      side: "Dr",
                      account: "10% Redeemable Pref. Share Capital A/c (FV)",
                      amount: "5,00,000",
                    },
                    {
                      side: "Dr",
                      account: "Premium on Redemption of Pref. Shares A/c (10%)",
                      amount: "50,000",
                    },
                    { side: "Cr", account: "Preference Shareholders A/c", amount: "5,50,000" },
                  ],
                  narration:
                    "Being preference capital & 10% redemption premium transferred as payable (Note: Partly paid shares must be fully paid first!)",
                  logicTip:
                    "Agar ₹5,00,000 mein se ₹10,000 par **Calls-in-Arrears** hon (unpaid!), toh sirf fully paid shares hi redeem ho sakte hain!",
                },
                {
                  date: "2. Fresh Issue",
                  lines: [
                    {
                      side: "Dr",
                      account: "Bank A/c (20,000 Eq Shares @ ₹11)",
                      amount: "2,20,000",
                    },
                    {
                      side: "Cr",
                      account: "Equity Share Capital A/c (FACE VALUE ONLY!)",
                      amount: "2,00,000",
                    },
                    {
                      side: "Cr",
                      account: "Securities Premium A/c (Ignore for CRR!)",
                      amount: "20,000",
                    },
                  ],
                  narration:
                    "Being fresh equity shares issued; ONLY ₹2,00,000 Face Value reduces CRR burden!",
                },
                {
                  date: "3. Write-Off Prem",
                  lines: [
                    {
                      side: "Dr",
                      account: "Securities Premium / Statement of P&L",
                      amount: "50,000",
                    },
                    {
                      side: "Cr",
                      account: "Premium on Redemption of Pref. Shares A/c",
                      amount: "50,000",
                    },
                  ],
                  narration:
                    "Being redemption premium provided out of Securities Premium / Free Reserves u/s 55(2)(d)",
                  logicTip:
                    "Sec 133 prescribed companies (AS compliant) write off Redemption Premium from **Free Reserves/P&L**; non-Sec 133 companies can use existing Securities Premium (check question assumption!).",
                },
                {
                  date: "4. Create CRR",
                  lines: [
                    {
                      side: "Dr",
                      account: "General Reserve / Statement of P&L (Divisible Profit)",
                      amount: "3,00,000",
                    },
                    {
                      side: "Cr",
                      account: "Capital Redemption Reserve (CRR) A/c",
                      amount: "3,00,000",
                    },
                  ],
                  narration:
                    "Being CRR created u/s 55: Nominal Redeemed ₹5,00,000 − Fresh Issue FV ₹2,00,000 = ₹3,00,000",
                  logicTip:
                    "Notice: CRR can ONLY be created out of **Divisible Profits** (General Reserve, P&L, Dividend Equalisation Reserve — NEVER from Sec Prem or Cap Res!).",
                },
                {
                  date: "5. Payment",
                  lines: [
                    {
                      side: "Dr",
                      account: "Preference Shareholders A/c (Paid)",
                      amount: "5,44,500",
                    },
                    {
                      side: "Cr",
                      account: "Bank A/c (Untraceable ₹5,500 stays in Pref Holders Liab!)",
                      amount: "5,44,500",
                    },
                  ],
                  narration:
                    "Being payment made to traceable preference shareholders; unpaid ₹5,500 shown as Current Liability",
                },
              ],
            },
            decoders: [
              {
                symbolOrLine: "CRR = Nominal Value Redeemed − Fresh Issue FACE VALUE",
                fullTitle: "Sec 55(2)(c) Capital Maintenance Core Formula",
                side: "Cr",
                meaning:
                  "Permanent Capital Buffer kabhi ghatna nahin chahiye! ₹5,00,000 Preference Capital band hui → ₹2,00,000 naya Equity Capital aaya → Bacha `₹3,00,000` Divisible Profits se `CRR` mein lock karna padega!",
                whyDrOrCr:
                  "Fresh Issue par mila ₹20,000 Securities Premium `Share Capital` nahin hai — isliye CRR calculation mein count NAHIN hota!",
                howDerived: "Companies Act, 2013 Section 55(2) Creditor Protection Rule.",
              },
            ],
            hinglishOrigin:
              "Preference Share Redemption ke 10-mark question mein students 3 galti karte hain: (1) Partly-paid shares ko call kiye bina redeem karna, (2) Fresh issue ke Securities Premium ko bhi CRR se minus karna, aur (3) Untraceable shareholders ka unpaid balance bhool jaana! Yeh 5-entry format teeno fix karta hai.",
            whenToUse:
              "Har Section 55 Preference Share Redemption journal + Balance Sheet problem mein.",
            workedExample:
              "Redeem ₹5,00,000 at 10% prem; Fresh issue 20,000 Eq shares of ₹10 at ₹11 ⇒ CRR = `5,00,000 − 2,00,000 = ₹3,00,000`!",
            examTrap:
              "Agar question mein likha ho `'2,000 Preference shares were NOT paid as holders could not be traced'`, toh `Preference Shareholders` Credit Entry poore ₹5,50,000 se pass karo, par `Bank Cr.` sirf traceable holders (`₹5,44,500`) se karo — bacha ₹5,500 Balance Sheet **Other Current Liabilities** mein dikhega!",
            workingNotesGuide: {
              title: "W.N. 1 — Capital Conservation Table (Nominal vs Premium Buckets)",
              steps: [
                "Table 1 (Nominal): `Redeemed ₹5,00,000 = Fresh Equity FV ₹2,00,000 + CRR ₹3,00,000`.",
                "Table 2 (Cash Check): Agar Bank balance kam ho toh Investment sell karke cash reserve check karo before paying!",
              ],
              icaiTip:
                "Section 55 ke niche note likho: `'CRR ₹3,00,000 can henceforth ONLY be utilised for issuing fully paid bonus shares'`!",
            },
            chartId: "ch11u3-bonus-redemption-chart",
          },
          {
            id: "ch11u4-f2-minimum-fresh-issue-eq",
            topic: "Minimum Fresh Issue Equation & Divisible vs Non-Divisible Profits",
            name: "Minimum Fresh Issue Equation + Divisible vs Non-Divisible Reserves Matrix",
            formatSpec: {
              kind: "matrix",
              entityHeader: "Working Note · Minimum Fresh Issue Calculator (Sec 55)",
              title: "Divisible Profits Checklist & Minimum Fresh Issue Simultaneous Formula",
              periodHeader:
                "Use When Question Asks: 'Find Minimum Number of Equity Shares to Be Issued'",
              subtitle:
                "Jab Company ke paas reserves kam hon aur kam se kam Fresh Shares issue karne hon — yeh 2-bucket checklist lagao!",
              headers: [
                "Classification / Formula Rule",
                "Allowed Accounts (YES ✓)",
                "Prohibited Accounts (NO ✗)",
                "Worked Illustration",
              ],
              rows: [
                [
                  "1. Divisible Profits (Valid for CRR!)",
                  "General Reserve, Statement of P&L (Surplus), Reserve Fund, Dividend Equalisation Reserve",
                  "Securities Premium, Capital Reserve, Revaluation Reserve, Share Forfeited A/c, Investment Allowance Res.",
                  "Available Divisible Profits = Gen Res ₹1.2L + P&L ₹80k = **₹2,00,000**",
                ],
                [
                  "2. Minimum Fresh Issue (When Red at PAR)",
                  "`Min Fresh FV = Nominal Redeemed − Divisible Profits`",
                  "Ignore fresh premium if redeemed at Par!",
                  "Redeem ₹5,00,000 − ₹2,00,000 = `₹3,00,000 FV` (`30,000 shares @ ₹10`)",
                ],
                [
                  "3. Minimum Fresh Issue (At PREMIUM — Sec 133 Compliant Cos!)",
                  "If Red Prem MUST come from Free Reserves: `Max CRR Available = Divisible Profits − Red Prem` → `Min Fresh FV = Nominal − Max CRR`!",
                  "Wait: If question allows NEW Securities Premium to cover Red Prem → `(Nominal + Red Prem − Divisible Profits − Old SP) = Fresh FV + Fresh SP`!",
                  "Redeem ₹5L @ 10% Prem (`₹50k`). Free Res = ₹2L → After paying ₹50k Prem, ₹1.5L left for CRR ⇒ Min Fresh FV = `5L − 1.5L = ₹3,50,000`!",
                ],
                [
                  "4. Minimum Fresh Issue for CASH Shortage",
                  "`Cash Needed = Pref Payout + Min Cash Kept − Opening Cash − Asset Sales` → Divide Cash Needed by **Issue Price (FV+SP)**!",
                  "Check BOTH limits (Sec 55 Legal Limit vs Cash Liquidity Limit) — take **HIGHER** of the two!",
                  "Legal Min = 35,000 shares; Cash Min = 38,000 shares ⇒ Issue **38,000 shares**!",
                ],
              ],
            },
            decoders: [
              {
                symbolOrLine: "Sec 133 vs Non-Sec 133 Premium on Redemption Rule (ICAI Note!)",
                fullTitle: "Kab Securities Premium Use Kar Sakte Hain aur Kab Nahin?",
                side: "Dr",
                meaning:
                  "Companies Act Sec 55(2)(d): Section 133 Accounting Standards follow karne wali companies (almost all listed/major companies) ko Redemption Premium **Divisible Profits (P&L/Gen Res)** se dena padta hai (existing Sec Prem nahin!). Jabki other companies existing Sec Prem use kar sakti hain — par **FRESH issue ka Securities Premium bhi non-133 mein use ho sakta hai**!",
                whyDrOrCr:
                  "Minimum Fresh Issue ke question mein apna assumption (`'Assuming Sec 133 applies / does not apply'`) 1 line mein likhne par ICAI 100% full marks deta hai!",
                howDerived: "Companies Act 2013 Sec 55(2)(d)(i) vs (ii).",
              },
            ],
            hinglishOrigin:
              "Minimum Fresh Issue ke numericals mein student atak jaate hain jab Redemption par Premium bhi ho aur Fresh Issue par bhi Premium ho! Yeh 4-row matrix Sec 55 legal minimum AND Cash minimum dono ek saath solve karta hai.",
            whenToUse:
              "Har 'Minimum Fresh Issue of Equity Shares required for Redemption' question mein.",
            workedExample:
              "Redeem ₹5,00,000 @ 10% prem (`₹50k`). Divisible Profits = ₹2,00,000 (Sec 133 compliant). Available for CRR = `2,00,000 − 50,000 = ₹1,50,000` ⇒ Min Fresh Issue FV = `5,00,000 − 1,50,000 = ₹3,50,000` (`35,000 shares @ ₹10`)!",
            examTrap:
              "Agar `Min Fresh FV ÷ ₹10` fraction mein aaye (e.g. `31,254.3 shares`), toh **ROUND UP** karke `31,255 shares` lena — kabhi round down mat karna warna Sec 55 CRR kam pad jaayega!",
            workingNotesGuide: {
              title: "W.N. 2 — State Sec 133 Assumption & Round UP Share Count",
              steps: [
                "Pehle Divisible Profits list karke unka total (`Gen Res + P&L`) dikhao.",
                "Agar Cash/Bank minimum balance condition bhi di ho (`maintain ₹20k Bank bal`), toh Liquidity Requirement alag check karke dono mein jo HIGHER ho wo issue karo!",
              ],
              icaiTip:
                "`Workmen Compensation Fund` (excess over liability) aur `Dividend Equalisation Reserve` Divisible Profits hain, par **`Development Rebate Reserve` / `Capital Reserve` / `Revaluation Reserve` Divisible NAHIN hain!**",
            },
            chartId: "ch11u3-bonus-redemption-chart",
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules & Shortcuts",
        items: [
          {
            id: "ch11u4-r1-sec55-partly-paid",
            title: "Partly-Paid Preference Shares & Final Call Recovery Before Redemption Rule",
            mode: "golden-rule",
            timeSaved: "Saves 4–5 Marks",
            problemType:
              "Preference Shares ₹100 ke hain par ₹80 paid-up hain, ya kuch shares par Calls-in-Arrears hain",
            ruleChain: [
              "Sec 55(2)(a): NO Preference Share Can Be Redeemed Unless It Is FULLY PAID!",
              "Step 1: Make Final Call Due & Receive Cash (`Pref Final Call Dr. → Bank Dr.`)",
              "Step 2: If Holder Defaults on Final Call → Redeem ONLY Fully Paid Shares (Leave Arrears Unredeemed!)",
            ],
            stepByStep: [
              "Case A (General Final Call): 5,000 Pref shares @ ₹100 (₹80 paid) → Redemption se pehle ₹20 Final Call due aur receive karke ₹100 fully paid banao, tab poore ₹5,00,000 redeem karo!",
              "Case B (Some Calls-in-Arrears Unpaid!): Maan lo 5,000 mein se 200 shares par Call unpaid reh gaya → Sirf **4,800 fully paid shares** hi redeem honge! Bache 200 shares Balance Sheet Share Capital mein khade rahenge (or forfeit then redeem nahi hote).",
            ],
            workedExample:
              "5,000 Pref shares (₹100 FV, ₹75 paid). Final Call ₹25 received on 4,900 shares (100 shares in arrears) ⇒ Redeem ONLY `4,900 × ₹100 = ₹4,90,000`!",
            pitfallWarning:
              "Kabhi bhi partly paid amount (`₹75`) par partial redemption mat kar dena — Sec 55(2)(a) strictly forbidden hai!",
            chartId: "ch11u3-bonus-redemption-chart",
          },
          {
            id: "ch11u4-r2-crr-bonus-chain",
            title: "Redemption Followed Immediately by Bonus Issue + Cash Balance Reconstruction",
            mode: "working-shortcut",
            timeSaved: "Saves 6 Marks",
            problemType:
              "Ek hi question mein Preference Redemption ke turant baad Bonus Issue diya ho",
            ruleChain: [
              "1. Complete Preference Redemption & Create CRR FIRST!",
              "2. Use Newly Created CRR First for Bonus Issue (`CRR Dr. To Bonus`)!",
              "3. Check Bank A/c: Op Cash + Investment Sale + Fresh Issue − Pref Payout!",
            ],
            stepByStep: [
              "Step 1: Preference Redemption complete hone par CRR A/c mein balance jama ho jaata hai.",
              "Step 2: Jab agle hi adjustment mein Company Bonus Shares declare kare (`e.g. 1:5`), toh is naye **CRR** ko **1st priority** par bonus ke liye use kar lo (isse General Reserve aur bach jaata hai!).",
              "Step 3: Note that **Fresh Equity Shares** issued BEFORE Bonus declaration normally count for Bonus eligibility unless question explicitly says `'existing holders before fresh issue'`!",
            ],
            workedExample:
              "Created ₹3,00,000 CRR on redemption; then declared ₹2,00,000 Bonus Issue → Use `CRR Dr. ₹2,00,000` ⇒ Only ₹1,00,000 CRR remains in Balance Sheet Note 2!",
            pitfallWarning:
              "Investments bech kar profit/loss aaye toh P&L (Surplus) ko CRR calculations mein adjust karne ke baad use karo!",
          },
          {
            id: "ch11u4-r3-confuse-mat-hona",
            title:
              "Confuse Mat Hona (Unit 11.4 Preference Redemption Traps): Exclude Fresh Issue Premium from CRR, Irredeemable Ban & Untraceable Holders",
            mode: "golden-rule",
            timeSaved: "Saves 6–10 Marks",
            problemType:
              "CRR fresh premium exclusion, Sec Prem vs Free Res for CRR, Irredeemable pref shares & Untraceable holders",
            ruleChain: [
              "CRR = Nominal Redeemed − Fresh Issue FACE VALUE (NEVER Deduct Fresh Premium!)",
              "Securities Premium & Capital Reserve CANNOT Create CRR!",
              "NO Company Can Issue Irredeemable Preference Shares (Max 20 Yrs u/s 55!)",
              "Untraceable Holders → Due to `Pref Shareholders`, Unpaid Balance Stays Current Liability!",
            ],
            stepByStep: [
              "Trap 1 (Fresh Premium in CRR): Redeem ₹6L; Fresh Issue 20k Equity @ ₹10 at ₹2.50 Premium (Total ₹2.50L cash). Student `6L − 2.5L = 3.5L` CRR likh deta hai — GALAT! Correct CRR = `6,00,000 − 2,00,000 (FV only!) = ₹4,00,000`!",
              "Trap 2 (Capital Reserve / Sec Prem in CRR): Existing Securities Premium ya Capital Reserve se **CRR KABHI nahin ban sakta** (sirf Divisible Profits: Gen Res, P&L, Div Equalisation Res)!",
              "Trap 3 (Debenture Issue Proceeds): Agar Preference Redemption ke cash ke liye **Debentures** issue kiye jaayein, toh usse **Cash aata hai**, par **CRR bilkul kam NAHIN hota** (kyunki Sec 55 sirf *Fresh Issue of SHARES* ko deduct karta hai, Debentures ko nahin!)!",
              "Trap 4 (Redeemable Tenure): Max tenure for Preference Shares is **20 Years** (30 Years ONLY for Infrastructure companies redeeming min 10% per yr from 21st yr!).",
            ],
            workedExample:
              "Redeem ₹4,00,000 Pref Shares; Company issues **₹4,00,000 Debentures** for cash! CRR required = Still full **₹4,00,000** (Debentures don't reduce CRR u/s 55!).",
            pitfallWarning:
              "Agar `Bank Overdraft` lena pade ya Investments Loss par bikein (`Investments ₹1L sold for ₹90k`), toh `₹10,000 Loss` pehle Statement of P&L se minus hoga before checking Divisible Profit left for CRR!",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory & True/False",
        items: [
          {
            id: "ch11u4-t1-sec55-conditions",
            topic: "Section 55 Conditions for Redemption of Preference Shares & Uses of CRR",
            hinglishExplanation:
              "Section 55 ke tahat koi bhi Indian company ab **Irredeemable Preference Shares** issue nahin kar sakti (max life 20 years, infra 30 years). Redeem karne se pehle shares **Fully Paid** hone chahiye, aur Capital kam na ho isliye ya toh naye shares issue karo ya Divisible Profits se CRR banao!",
            englishDefinition:
              "Under Section 55 of the Companies Act, 2013, no company limited by shares shall issue irredeemable preference shares or preference shares redeemable after 20 years (except 30 years for specified infrastructure projects). Shares redeemed out of profits require transfer of an amount equal to the nominal value of shares redeemed to the Capital Redemption Reserve (CRR) Account, which may ONLY be applied in paying up unissued shares as fully paid bonus shares.",
            keywords: [
              "Section 55",
              "irredeemable preference shares",
              "20 years",
              "Capital Redemption Reserve",
              "fully paid bonus shares",
            ],
            propertiesOrRules: [
              {
                label: "4 Mandatory Conditions",
                text: "(1) Must be **Fully Paid-up**; (2) Redeemed ONLY out of Fresh Issue of Shares OR Divisible Profits; (3) Transfer Nominal difference to **CRR**; (4) Redemption Premium paid per Sec 55(2)(d).",
              },
              {
                label: "Sole Use of CRR",
                text: "Section 55(4): CRR can **ONLY** be used to issue **fully paid bonus shares** to members (not even partly-paid call maafi or dividend!).",
              },
            ],
            exceptionsOrTraps: [
              "True/False Trap: 'Proceeds of a fresh issue of Debentures can be used to reduce the transfer to CRR on redemption of Preference Shares' → FALSE! Only fresh issue of SHARES reduces CRR; issuing debentures does NOT reduce CRR!",
              "True/False Trap: 'Capital Redemption Reserve can be used to declare cash dividend or write off preliminary expenses' → FALSE! Sec 55(4) allows CRR ONLY for issuing fully paid bonus shares.",
            ],
            exceptionKeywords: ["Shares", "ONLY for issuing fully paid bonus shares"],
            example:
              "Redeem ₹5L Pref Shares by issuing ₹5L Debentures → Still must transfer full ₹5L from P&L/Gen Res to CRR!",
            chartId: "ch11u3-bonus-redemption-chart",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "Fresh Issue Nominal (Face) Value in Sec 55 CRR",
            aMeans: "Fresh Issue Shares × Face Value — SIRF yahi CRR requirement ko kam karta hai!",
            b: "Fresh Issue Securities Premium",
            bMeans:
              "Fresh issue par mila extra premium — yeh Sec 55 CRR kam karne mein **COUNT NAHIN HOTA**!",
            whyDifferent:
              "Sec 55 Capital Maintenance rule kehta hai ki Capital ko sirf naye Share Capital (Face Value) ya CRR se replace kiya ja sakta hai — Premium se nahin!",
            examTip: "20k Equity @ ₹10 at ₹5 Prem = ₹3L Cash, par CRR se sirf **₹2L** ghat-ta hai!",
          },
          {
            a: "Divisible Profits (Valid for CRR)",
            aMeans:
              "General Reserve, Statement of P&L, Dividend Equalisation Reserve, Reserve Fund — CRR bana sakte hain!",
            b: "Non-Divisible Reserves (Invalid for CRR)",
            bMeans:
              "Securities Premium, Capital Reserve, Revaluation Reserve, Share Forfeited — CRR nahin bana sakte!",
            whyDifferent:
              "CRR sirf un profits se ban sakta hai jo otherwise Equity Dividend baantne ke liye free hote.",
            examTip:
              "Investment sale profit becomes Divisible Profit ONLY if realised in cash & credited to P&L!",
          },
          {
            a: "Fresh Issue of SHARES vs Fresh Issue of DEBENTURES",
            aMeans:
              "Fresh Equity/Pref Shares issue karne se Cash bhi aata hai AND CRR requirement bhi kam hota hai!",
            b: "Fresh Issue of Debentures",
            bMeans:
              "Issuing Debentures sirf Bank/Cash balance badhata hai — **CRR bilkul kam NAHIN hota!**",
            whyDifferent:
              "Debentures loan hain, Share Capital cushion nahin; isliye CRR poori face value par banana padta hai.",
            examTip:
              "ICAI frequently puts a ₹2L Debenture issue in Preference Redemption to trap students!",
          },
          {
            a: "Sec 133 Compliant vs Non-Sec 133 Premium Write-Off",
            aMeans:
              "Sec 133 Cos: Redemption Premium **Free Reserves/P&L** se write-off hota hai (existing Sec Prem use nahin!).",
            b: "Non-Sec 133 Cos (Sec 55(2)(d)(ii))",
            bMeans:
              "Existing Securities Premium (and in fresh issue cases, Sec Prem) bhi Redemption Premium write off kar sakta hai.",
            whyDifferent:
              "Companies Act mein dono sub-clauses hain — question agar Sec 133 silent ho toh note dekar treat karo!",
            examTip:
              "Safe note: Mention `'In view of Sec 133 AS compliance, premium written off out of P&L/Gen Res'`!",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Examples & Practice",
        items: [
          {
            id: "ch12-ex3-pref-crr",
            topic: "Redemption of Preference Shares (Sec 55 CRR)",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "A Company redeems ₹6,00,000 Preference Shares at 10% Premium. To finance part of it, the company makes a fresh issue of 20,000 Equity Shares of ₹10 each at 25% Premium (total cash raised ₹2,50,000). Find the minimum transfer required to Capital Redemption Reserve (CRR) u/s 55.",
            options: ["₹4,00,000", "₹3,50,000", "₹4,10,000", "₹6,00,000"],
            correctIndex: 0,
            workingSteps: [
              "Section 55 Rule: `CRR Required = Nominal (Face) Value of Preference Shares Redeemed − Nominal (Face) Value of Fresh Issue`.",
              "Nominal Value Redeemed = **₹6,00,000** (Redemption premium ₹60,000 ko CRR mein nahin jodte — wo Securities Premium/P&L se alag set off hota hai).",
              "Nominal Value of Fresh Equity Issue = 20,000 × ₹10 = **₹2,00,000** (₹50,000 Securities Premium CRR ke liye deduct NAHIN hota!).",
              "Minimum CRR = 6,00,000 − 2,00,000 = **₹4,00,000**!",
            ],
            hinglishExplanation:
              "Option (A) **₹4,00,000** bilkul pakka! Sec 55 mein fresh issue ki sirf **Face Value (₹2,00,000)** minus hoti hai, cash proceeds `₹2,50,000` nahin!",
            calcHint: "600000 − 200000 =",
          },
          {
            id: "ch11u4-ex2-minimum-fresh-issue",
            topic: "Minimum Fresh Issue of Equity Shares (With Redemption Premium)",
            difficulty: "Tricky",
            questionType: "Practical Problem",
            question:
              "Surya Ltd (Sec 133 compliant) wants to redeem ₹4,00,000 Preference Shares at 10% Premium. Available Balances: General Reserve ₹1,20,000; Statement of P&L ₹70,000; Securities Premium ₹50,000; Capital Reserve ₹60,000. Find the Minimum Number of Equity Shares of ₹10 each to be issued at Par.",
            options: [
              "25,000 Equity Shares (Free Res ₹1.90L − ₹40k Red Prem = ₹1.50L for CRR ⇒ ₹4L − ₹1.5L)",
              "21,000 Equity Shares (Used ₹1.90L fully for CRR & Sec Prem ₹40k for Red Prem)",
              "15,000 Equity Shares (Counted Capital Reserve ₹60k)",
              "20,000 Equity Shares",
            ],
            correctIndex: 0,
            workingSteps: [
              "Divisible Profits Available = General Reserve ₹1,20,000 + P&L ₹70,000 = **₹1,90,000** (`Capital Reserve` & `Securities Premium` are NOT Divisible Profits for CRR!).",
              "Because Company is **Sec 133 Compliant**, Redemption Premium (`10% of ₹4,00,000 = ₹40,000`) MUST be provided out of Free Reserves (`₹1,90,000 − ₹40,000 = ₹1,50,000 left`)!",
              "Maximum CRR possible from remaining Free Reserves = **₹1,50,000**.",
              "Minimum Fresh Issue Face Value = ₹4,00,000 − ₹1,50,000 = **₹2,50,000** ⇒ `2,50,000 ÷ ₹10 = 25,000 Equity Shares`!",
            ],
            hinglishExplanation:
              "Option (A) **25,000 Shares** bilkul exact hai! Sec 133 ke mutabik ₹40k Redemption Premium Free Reserves se ghatane ke baad bacha ₹1.50L hi CRR ban sakta hai!",
            calcHint: "( 400000 − ( 120000 + 70000 − 40000 ) ) ÷ 10 =",
          },
          {
            id: "ch11u4-ex3-partly-paid-deb-trap",
            topic: "Partly-Paid Preference Shares & Debenture Proceeds CRR Check",
            difficulty: "Tricky",
            questionType: "Practical Problem",
            question:
              "Nav Ltd has 3,000 Pref Shares of ₹100 each (₹80 paid-up). After making the final call of ₹20, 2,800 holders paid while 200 holders remained in arrears. To pay off redemption, Nav Ltd issued ₹1,00,000 of 10% Debentures. What is the maximum Nominal Value redeemable and CRR required?",
            options: [
              "Redeem ONLY ₹2,80,000 (2,800 fully paid shares); CRR required = ₹2,80,000 (Debentures don't reduce CRR!)",
              "Redeem ₹3,00,000; CRR required = ₹2,00,000",
              "Redeem ₹2,80,000; CRR required = ₹1,80,000 (Deducting ₹1L Debentures)",
              "Redeem ₹2,96,000 (incl. ₹80 paid on 200 shares); CRR = ₹2,96,000",
            ],
            correctIndex: 0,
            workingSteps: [
              "Sec 55(2)(a): Only **Fully Paid-up** Preference Shares can be redeemed → 200 shares in arrears CANNOT be redeemed (`Redeemable = 2,800 × ₹100 = ₹2,80,000`)!",
              "Debentures (`₹1,00,000`) are Debt, NOT Fresh Issue of Shares u/s 55 — so Debentures do **NOT** reduce CRR!",
              "Minimum CRR required = Full **₹2,80,000** out of Divisible Profits!",
            ],
            hinglishExplanation:
              "Option (A) sahi hai! Do classic ICAI traps ek saath: Partly-paid/Arrears wale 200 shares redeem nahin honge, aur Debentures issue karne se CRR bilkul kam nahin hota!",
          },
          {
            id: "ch11u4-ex4-tf-sec55-crr",
            topic: "Sec 55 CRR & Irredeemable Shares (ICAI Q1 True/False)",
            difficulty: "Basic",
            questionType: "True / False (ICAI Q1)",
            question:
              "State True or False: 'Capital Redemption Reserve Account created u/s 55 can be utilised by a company to declare cash dividend or to write off accumulated goodwill.'",
            options: [
              "FALSE — Section 55(4) restricts utilisation of CRR strictly to issuing fully paid-up bonus shares to equity shareholders.",
              "TRUE — Once created, CRR behaves identically to General Reserve.",
            ],
            correctIndex: 0,
            workingSteps: [
              "Section 55(4) of Companies Act, 2013: The Capital Redemption Reserve Account may be applied by the company in paying up unissued shares of the company to be issued to members as fully paid bonus shares — and for NO other purpose.",
            ],
            hinglishExplanation:
              "Statement **FALSE** hai! CRR ka ek hi use legally allowed hai: **Fully paid Bonus Shares** issue karna!",
          },
        ],
      },
    ],
  },

  {
    id: "ch11u5-redemption-debentures",
    badge: "11.5",
    group: "company",
    moduleLabel: "Module 3 · Ch 11 Unit 5: Redemption of Debentures",
    title: "Redemption of Debentures (DRR 10%, DRI 15% by 30 Apr & Open Market)",
    marksWeightage: "6–10 Marks (DRR/DRI + Cancellation)",
    updateNote:
      "Jan / May / Sept 2027 ICAI Pattern (Rule 18(7) Amended): Unlisted Non-NBFC = 10% DRR (Listed/NBFC/HFC = 0% DRR!), 15% DRI Investment on/before 30th April on Debentures Maturing by Next 31 March, Open Market Purchase for Immediate Cancellation (Cum-Interest vs Ex-Interest!) & DRR Transfer to General Reserve!",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "ch12-debenture-redemption",
    diagramIds: ["ch12-debenture-redemption"],
    workingNotesBlueprint: {
      title: "ICAI Working Notes Blueprint (Unit 11.5 · Sec 71 Debenture Redemption)",
      subtitle:
        "Debenture Redemption mein examiner check karta hai ki Company Listed/NBFC hai ya Unlisted Non-NBFC (10% DRR vs 0%), 15% DRI 30th April tak kharidi ya nahin, aur Open Market Purchase mein Cum-Interest vs Ex-Interest price sahi alag kiya ya nahin!",
      items: [
        {
          wnLabel: "W.N. 1 · Statutory DRR (10%) & DRI (15%)",
          topic: "Check Company Status (Rule 18(7) Amended Thresholds!)",
          howToMake:
            "(1) Listed Companies, NBFCs, HFCs, Banking Cos, AIFIs = **0% DRR** (exempt!); (2) Unlisted Non-NBFC/HFC Companies = **10% DRR** of Outstanding Debentures! (3) **15% DRI** before **30th April** applies to Unlisted Non-NBFCs AND Listed Companies doing *Public Issue* (Privately placed Listed = 0% DRI!).",
          icaiPreference:
            "DRI 15% sirf un debentures par lagti hai jo **agle 31st March tak mature** hone wale hon!",
        },
        {
          wnLabel: "W.N. 2 · Cum-Interest vs Ex-Interest Split",
          topic: "Separate Principal Cancellation Price from Accrued Coupon Interest",
          howToMake:
            "`Cum-Interest Total Cash Paid − Accrued Interest (Last Coupon Date → Purchase Date) = Principal Cost of Debentures Purchased`! Compare Principal Cost with Face Value: `Face Value − Cost = Profit on Cancellation → Capital Reserve`!",
          icaiPreference:
            "Cancellation profit hamesha Capital Reserve mein transfer karo aur proportional DRR ko **General Reserve** mein!",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Formats & Dr/Cr Logic",
        items: [
          {
            id: "ch11u5-f1-drr-dri-cycle",
            topic: "Sec 71(4) & Rule 18(7) Complete DRR & DRI Lifecycle Journal",
            name: "Debenture Redemption Lifecycle: 10% DRR + 15% DRI (30 April) → Redemption → Gen Res",
            formatSpec: {
              kind: "journal",
              entityHeader: "In the Books of M/s Bharat Manufacturing Ltd. (Unlisted Non-NBFC)",
              title: "Complete Statutory DRR (10%), DRI (15%) & Redemption Settlement Journal",
              periodHeader:
                "10,000 × 9% Debentures of ₹100 each (₹10,00,000) Maturing 31st March, 2027",
              subtitle:
                "Unlisted Non-NBFC Company: Mandatory 10% DRR (₹1,00,000) + Mandatory 15% DRI Investment on/before 30th April, 2026 (₹1,50,000)!",
              entries: [
                {
                  date: "2026 Mar 31",
                  lines: [
                    {
                      side: "Dr",
                      account: "Surplus in Statement of P&L / Gen Res",
                      amount: "1,00,000",
                    },
                    {
                      side: "Cr",
                      account: "Debenture Redemption Reserve (DRR) A/c (10% ✓)",
                      amount: "1,00,000",
                    },
                  ],
                  narration:
                    "Being 10% DRR created out of divisible profits prior to redemption (Unlisted Non-NBFC rule)",
                  logicTip:
                    "IMPORTANT AMENDMENT: Pehle 25% DRR tha — Amended Rule 18(7) (2019 onwards, valid for 2027!) mein yeh **10%** hai aur Listed/NBFC/HFC ke liye **0% (NIL)** hai!",
                },
                {
                  date: "2026 Apr 30",
                  lines: [
                    {
                      side: "Dr",
                      account: "Debenture Redemption Investment (DRI) A/c (15%)",
                      amount: "1,50,000",
                    },
                    {
                      side: "Cr",
                      account: "Bank A/c (Invested in Govt Bonds on/before 30 Apr)",
                      amount: "1,50,000",
                    },
                  ],
                  narration:
                    "Being 15% of maturing ₹10,00,000 debentures invested in specified securities by 30th April",
                  logicTip:
                    "DRI **Non-Current/Current Asset** hai (Bank se cash jaata hai); DRR **Reserves & Surplus** hai!",
                },
                {
                  date: "2027 Mar 31",
                  lines: [
                    {
                      side: "Dr",
                      account: "Bank A/c (DRI Encashed on Maturity Date)",
                      amount: "1,50,000",
                    },
                    {
                      side: "Cr",
                      account: "Debenture Redemption Investment A/c",
                      amount: "1,50,000",
                    },
                  ],
                  narration:
                    "Being DRI realised on maturity date (Plus any interest earned credited to P&L Cr.)",
                },
                {
                  date: "2027 Mar 31",
                  lines: [
                    { side: "Dr", account: "9% Debentures A/c (Redeemed)", amount: "10,00,000" },
                    {
                      side: "Cr",
                      account: "Debentureholders A/c → To Bank A/c",
                      amount: "10,00,000",
                    },
                  ],
                  narration: "Being 9% debentures redeemed and paid off via Bank",
                },
                {
                  date: "2027 Mar 31",
                  lines: [
                    {
                      side: "Dr",
                      account: "Debenture Redemption Reserve (DRR) A/c",
                      amount: "1,00,000",
                    },
                    { side: "Cr", account: "General Reserve A/c (Unlocked!)", amount: "1,00,000" },
                  ],
                  narration:
                    "Being DRR transferred to General Reserve upon complete redemption of debentures",
                  logicTip:
                    "Agar sirf **40% debentures** draw-of-lots se redeem hon, toh sirf proportional **40% DRR (`₹40,000`)** hi General Reserve mein transfer hoga!",
                },
              ],
            },
            decoders: [
              {
                symbolOrLine: "10% DRR (Unlisted Non-NBFC) vs 0% DRR (Listed & NBFC/HFC)!",
                fullTitle: "Companies (Share Capital & Debentures) Amendment Rules — Rule 18(7)",
                side: "Cr",
                meaning:
                  "**0% DRR** for: AIFIs, Banking Cos, Listed Companies (Public OR Private), Unlisted NBFCs & HFCs! **10% DRR** ONLY for: Unlisted Other Companies (Non-NBFC/Non-HFC manufacturing/trading cos)!",
                whyDrOrCr:
                  "DRI (15% by 30th April) applies to Unlisted Other Cos AND Listed Cos (for *Public Issue* only — Privately Placed debentures of Listed Cos = 0% DRI!).",
                howDerived:
                  "MCA Notification G.S.R. 574(E) Rule 18(7) applicable for 2027 CA Exams.",
              },
            ],
            hinglishOrigin:
              "Purane books mein abhi bhi `25% DRR` likha mil jaata hai — ICAI 2027 New Scheme mein **10% DRR (only for Unlisted Non-NBFC)** aur **0% DRR for Listed/NBFC** check hota hai! Is 5-entry format mein poora cycle 30 April DRI date ke saath locked hai.",
            whenToUse:
              "Har Section 71 Debenture Redemption (Lump sum ya Draw of Lots) question mein.",
            workedExample:
              "Unlisted Manufacturing Co. redeeming ₹10L debentures in FY 2026–27: DRR = `10% × 10L = ₹1,00,000`; DRI by 30 Apr 2026 = `15% × 10L = ₹1,50,000`; After redemption, DRR ₹1L → **General Reserve**!",
            examTrap:
              "Check **Existing DRR**! Agar question bole `'Company already has DRR ₹60,000'`, toh sirf balance `₹40,000` (`1,00,000 − 60,000`) create karna — poora ₹1L dubara mat bana dena!",
            workingNotesGuide: {
              title: "W.N. 1 — Statutory Check: Entity Type → DRR % & DRI 15% Maturing Year",
              steps: [
                "Answer ke top par 2 lines likho: `Status: Unlisted Non-NBFC ⇒ DRR = 10% of Outstanding; DRI = 15% of Debentures maturing during FY`.",
                "Redemption complete hote hi proportional DRR ko **General Reserve** mein transfer karna kabhi mat bhoolna!",
              ],
              icaiTip:
                "Agar Draw of Lots (installment redemption) ho, toh 15% DRI sirf **us saal mature hone wale** debentures par calculate hota hai (total debentures par nahin)!",
            },
            chartId: "ch11u3-bonus-redemption-chart",
          },
          {
            id: "ch11u5-f2-open-market-cancellation",
            topic: "Open Market Purchase for Immediate Cancellation (Cum vs Ex-Interest)",
            name: "Purchase of Own Debentures in Open Market (Cum-Interest Cancellation Format)",
            formatSpec: {
              kind: "journal",
              entityHeader: "In the Books of M/s Summit Infra Ltd.",
              title: "Open Market Purchase & Immediate Cancellation (Cum-Interest Example)",
              periodHeader:
                "Coupon Dates: 30 Sep & 31 Mar | Purchase on 1st Jan: 1,000 (12% Deb @ ₹100) @ ₹96 Cum-Interest",
              subtitle:
                "1st Oct se 1st Jan = 3 Months Accrued Interest PEHLE separate karo (`₹96,000 Cum − ₹3,000 Int = ₹93,000 Ex-Interest Principal Cost`)!",
              entries: [
                {
                  date: "1. Purchase",
                  lines: [
                    {
                      side: "Dr",
                      account: "12% Debentures A/c (Face Value Cancelled!)",
                      amount: "1,00,000",
                    },
                    {
                      side: "Dr",
                      account: "Debenture Interest A/c (3m Accrued: 1L × 12% × 3/12)",
                      amount: "3,000",
                    },
                    {
                      side: "Cr",
                      account: "Bank A/c (Total Cash Paid: 1,000 × ₹96)",
                      amount: "96,000",
                    },
                    {
                      side: "Cr",
                      account: "Profit on Cancellation of Debentures A/c (₹1L − ₹93k!)",
                      amount: "7,000",
                    },
                  ],
                  narration:
                    "Being 1,000 debentures purchased @ ₹96 cum-interest & immediately cancelled; ₹7,000 profit earned",
                  logicTip:
                    "Check Sum: Dr (1,00k + 3k = 1,03,000) = Cr (96k + 7k = 1,03,000) ✓! Agar Ex-Interest ₹96 hota toh total Bank paid ₹99,000 (₹96k + ₹3k int) aur Profit sirf ₹4,000 hota!",
                },
                {
                  date: "2. Cap Res",
                  lines: [
                    {
                      side: "Dr",
                      account: "Profit on Cancellation of Debentures A/c",
                      amount: "7,000",
                    },
                    {
                      side: "Cr",
                      account: "Capital Reserve A/c (Capital Profit!)",
                      amount: "7,000",
                    },
                  ],
                  narration:
                    "Being capital profit on cancellation of own debentures transferred to Capital Reserve",
                  logicTip:
                    "Notice: Profit on Cancellation → **Capital Reserve** (NOT P&L!), whereas DRR Balance on cancelled debentures → **General Reserve**!",
                },
              ],
            },
            decoders: [
              {
                symbolOrLine:
                  "Cum-Interest vs Ex-Interest Price (Sabse Bada Market Purchase Trap!)",
                fullTitle: "Separate Interest Before Comparing with Face Value!",
                side: "Both",
                meaning:
                  "**Cum-Interest ₹96**: ₹96,000 mein last coupon date ke baad ka ₹3,000 interest ALREADY INCLUDED hai → Principal Price = `96,000 − 3,000 = ₹93,000` (Profit = `1,00,000 − 93,000 = ₹7,000`). **Ex-Interest ₹96**: ₹96,000 sirf Principal hai, ₹3,000 interest EXTRA dena hai (`Total Cheque = ₹99,000`, Profit = `₹4,000`)!",
                whyDrOrCr:
                  "Cancelled Debentures par aage 31 March ko fir se interest nahin milta — sirf remaining live debentures par hi coupon pay hota hai!",
                howDerived: "Accrued Coupon Bond Pricing Arithmetic.",
              },
            ],
            hinglishOrigin:
              "Open Market Cancellation mein students `₹1,00,000 − ₹96,000 = ₹4,000` profit likh kar aa jaate hain bina check kiye ki ₹96 Cum-Interest hai ya Ex-Interest! Is 2-entry format mein exact split aur Capital Reserve transfer crystal clear hai.",
            whenToUse:
              "Har Open Market Purchase of Own Debentures (for Immediate Cancellation) problem mein.",
            workedExample:
              "Face Value ₹1,00,000 bought at ₹96 Cum-Interest (3 months since last coupon @ 12% = ₹3,000 accrued): True Debenture Cost = `96,000 − 3,000 = ₹93,000` ⇒ Profit to Capital Reserve = **₹7,000**!",
            examTrap:
              "31st March coupon date aane par dhyan rakhna: Cancelled ₹1,00,000 par interest pehle hi `₹3,000` de kar account band kar chuke hain, isliye 31 March ko sirf **Remaining Uncancelled Debentures** par hi interest due hoga!",
            workingNotesGuide: {
              title:
                "W.N. 1 — Count Exact Months Since Last Interest Date → Split Principal vs Interest",
              steps: [
                "Last Interest Payment Date (e.g. 30 Sep) se Purchase Date (1 Jan) tak exact months (`3 months`) count karo.",
                "Interest on Cancelled FV = `FV × Rate × (3/12)` dikhakar `Cum-Interest` se ghatakar Principal Cost nikaalo, ya `Ex-Interest` mein jodkar Bank outflow nikaalo!",
              ],
              icaiTip:
                "Cancellation Profit hamesha **Capital Reserve** mein jaata hai aur cancelled debentures ka proportionate DRR **General Reserve** mein!",
            },
            chartId: "ch11u3-bonus-redemption-chart",
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules & Shortcuts",
        items: [
          {
            id: "ch11u5-r1-drr-dri-matrix",
            title: "Rule 18(7) DRR (10% vs 0%) & DRI (15% on/before 30 April) Quick Checklist",
            mode: "golden-rule",
            timeSaved: "Saves 5 Marks Instantly",
            problemType: "Pehchanna ho ki kis company ko 10% DRR ya 15% DRI banana zaroori hai",
            ruleChain: [
              "Listed Cos + NBFCs + HFCs + Banks = **0% DRR** (Fully Exempt!)",
              "Unlisted Non-NBFC/Non-HFC Cos = **10% DRR** of Outstanding Debentures!",
              "15% DRI by 30th April = Maturing by Next 31st March (Unlisted Non-NBFC & Listed Public Issue!)",
            ],
            stepByStep: [
              "Check 1 (DRR): Kya Company Listed hai ya NBFC/HFC/Bank hai? Agar YES → `0% DRR`! Agar Unlisted Non-NBFC manufacturing/service company hai → `10% DRR`!",
              "Check 2 (DRI 15%): Current FY (1 Apr 2026 – 31 Mar 2027) mein jitne debentures mature ho rahe hain, unki Face Value ka **15%** aapko **30th April 2026** (latest!) tak specified bank/govt securities mein invest karna zaroori hai!",
              "Check 3 (Fully Convertible Debentures - FCD): **Convertible part** of Debentures par na DRR lagta hai na DRI — sirf **Non-Convertible (Redeemable)** hisse par lagta hai!",
            ],
            workedExample:
              "Unlisted Non-NBFC has ₹20L Debentures (50% maturing 31.03.2027, 50% next yr): DRR = 10% of ₹20L = ₹2,00,000; DRI by 30 Apr 2026 = 15% of ₹10L (ONLY maturing!) = **₹1,50,000**!",
            pitfallWarning:
              "Privately Placed Debentures of Listed Companies par **DRI 15% bhi 0% (exempt)** hota hai — sirf Listed Public Issue & Unlisted Non-NBFC par 15% DRI lagta hai!",
            chartId: "ch11u3-bonus-redemption-chart",
          },
          {
            id: "ch11u5-r2-open-market-profit",
            title:
              "Open Market Purchase: Immediate Cancellation vs Held as Own Debentures Investment",
            mode: "working-shortcut",
            timeSaved: "Saves 4–5 Marks",
            problemType: "Cum-interest vs Ex-interest & Own Debentures Investment accounting",
            ruleChain: [
              "Cum-Interest: Bank = Quoted Price | Principal Cost = Quoted − Accrued Int",
              "Ex-Interest: Bank = Quoted Price + Accrued Int | Principal Cost = Quoted Price",
              "Profit on Cancellation → Capital Reserve | Proportional DRR → General Reserve",
            ],
            stepByStep: [
              "Immediate Cancellation: `Debentures Dr. (FV) + Debenture Int Dr. (Accrued) / To Bank / To Profit on Cancellation (if gain)` → `Profit on Cancellation Dr. To Capital Reserve`.",
              "Held as Investment ('Investment in Own Debentures'): Jab tak cancel na hon, entry = `Own Debentures A/c Dr. + Int Dr. To Bank`. Next coupon date par Company apni hi debentures par `Interest on Own Debentures` credit (income!) karti hai!",
              "Baad mein cancel karne par: `Debentures Dr. (FV) To Own Debentures (Cost) To Capital Reserve (Gain)`!",
            ],
            workedExample:
              "1,000 Debentures (₹100 FV, 10% interest paid 30 Jun & 31 Dec) bought 31 Oct @ ₹95 Ex-Interest: Accrued Int (4m) = 1L×10%×4/12 = ₹3,333. Total Bank Paid = `95,000 + 3,333 = ₹98,333`; Profit = `1,00,000 − 95,000 = ₹5,000` (Capital Reserve)!",
            pitfallWarning:
              "Notice: Question mein `'Cum-Interest'` aur `'Ex-Interest'` kuch na likha ho toh ICAI convention ke mutabik **Ex-Interest** maana jaata hai (par working note mein assumption zaroor likho)!",
          },
          {
            id: "ch11u5-r3-confuse-mat-hona",
            title:
              "Confuse Mat Hona (Unit 11.5 Debenture Redemption Traps): 10% vs Old 25% DRR, Capital Reserve vs Gen Res Transfer & Sinking Fund",
            mode: "golden-rule",
            timeSaved: "Saves 6–8 Marks",
            problemType:
              "Amended DRR percentage, Profit on Cancellation destination vs DRR destination, & Convertible debentures exemption",
            ruleChain: [
              "Amended DRR = 10% (Unlisted Non-NBFC ONLY) | Listed & NBFC = 0%!",
              "Profit on Open Market Cancellation → Capital Reserve | Redeemed DRR → General Reserve!",
              "Convertible Debentures (Conversion Portion) → 0% DRR & 0% DRI!",
              "30th April Deadline for 15% DRI Is on MATURING Amount, Not Total!",
            ],
            stepByStep: [
              "Trap 1 (Capital Reserve vs General Reserve Swap): Students dono ko ulta kar dete hain! Yaad rakho: Saste mein open market se kharidkar cancel karne ka faayda = **Capital Reserve**; jabki Redemption ke baad unlock hone wala DRR = **General Reserve**!",
              "Trap 2 (Old 25% DRR Trap): Purane practice manuals dekhkar 25% DRR mat nikaal dena — Jan/May/Sept 2027 ke liye statutory rate **10%** (Unlisted Non-NBFC) aur **0%** (Listed/NBFC) hai!",
              "Trap 3 (Debentures Converted into Shares): Agar debentureholders redemption par cash ki jagah **Equity Shares** le lein (`Conversion`), toh us par **DRR/DRI nahin banta** aur Sec 52 ke under shares par premium bhi lag sakta hai!",
              "Trap 4 (DRI Last Date): 31 March 2027 ko redeem hone wale debentures ke liye DRI **30th April 2026** tak kharidni hai (30 April 2027 nahin!).",
            ],
            workedExample:
              "₹5,00,000 Debentures redeemed via Conversion into 40,000 Equity Shares of ₹10 each → Entry: `Debentures Dr. ₹5,00,000 / To Equity Share Cap ₹4,00,000 / To Securities Premium ₹1,00,000` (Zero DRR needed!).",
            pitfallWarning:
              "Open Market Cancellation par bhi **15% DRI** rule (before 30 April) pehle fulfill hona zaroori hai unless exempted!",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory & True/False",
        items: [
          {
            id: "ch11u5-t1-sec71-rule18",
            topic: "Methods of Redemption of Debentures, Sec 71(4) DRR & Rule 18(7) DRI",
            hinglishExplanation:
              "Debentures 4 tarikon se redeem ho sakte hain: (1) Lump Sum on maturity, (2) Annual Draw of Lots (installments), (3) Open Market Purchase (immediate cancellation ya investment), aur (4) Conversion into Shares. Section 71(4) aur Rule 18(7) creditors ko protect karne ke liye **10% DRR** (Unlisted Non-NBFC) aur **15% DRI** (by 30th April) mandatory banate hain!",
            englishDefinition:
              "Under Section 71(4) of the Companies Act, 2013 read with Rule 18(7) of the Companies (Share Capital and Debentures) Rules, unlisted companies (other than NBFCs/HFCs) shall create a Debenture Redemption Reserve (DRR) equal to 10% of outstanding debentures out of divisible profits, and eligible companies shall invest/deposit at least 15% of debentures maturing during the year ending 31st March on or before 30th April.",
            keywords: [
              "Section 71(4)",
              "Rule 18(7)",
              "10% of outstanding debentures",
              "15%",
              "30th April",
            ],
            propertiesOrRules: [
              {
                label: "4 Redemption Methods",
                text: "Lump Sum Payment, Draw of Lots, Open Market Purchase (Immediate Cancel/Investment), Conversion into Shares/New Debs.",
              },
              {
                label: "Sinking Fund Method",
                text: "Cumulative allocation every year invested outside business (`DRF + DRFI`) so lump sum cash is ready at maturity.",
              },
            ],
            exceptionsOrTraps: [
              "True/False Trap: 'All listed companies must create a DRR equal to 25% of outstanding debentures before redemption' → FALSE! Listed companies (as well as NBFCs/HFCs) require 0% DRR; only unlisted non-NBFC companies require 10% DRR!",
              "True/False Trap: 'Profit arising on cancellation of own debentures purchased in the open market is transferred to General Reserve' → FALSE! Profit on cancellation is a capital profit transferred to CAPITAL RESERVE (only DRR transfers to General Reserve!).",
            ],
            exceptionKeywords: ["0% DRR", "CAPITAL RESERVE"],
            example:
              "Listed Steel Ltd issues ₹50 Cr Public Debentures → Required DRR = **₹0**; Required DRI by 30th April = **₹7.5 Cr (15%)**!",
            chartId: "ch11u3-bonus-redemption-chart",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "Listed Companies & NBFCs/HFCs (DRR Rule)",
            aMeans: "**0% DRR** required (completely exempt under amended Rule 18(7))!",
            b: "Unlisted Non-NBFC Companies (DRR Rule)",
            bMeans:
              "**10% DRR** of value of outstanding debentures mandatory out of Divisible Profits!",
            whyDifferent:
              "MCA removed DRR burden on regulated NBFCs/Listed firms to reduce cost of borrowing in bond markets.",
            examTip:
              "Always check first word of question: 'Listed' vs 'Unlisted' & 'NBFC' vs 'Manufacturing'!",
          },
          {
            a: "DRR (Debenture Redemption Reserve)",
            aMeans:
              "10% Reserve from Divisible Profits (Equity/Reserves & Surplus) — transferred to **General Reserve** on redemption.",
            b: "DRI (Debenture Redemption Investment)",
            bMeans:
              "15% Cash Deposit/Investment by **30th April** (Asset!) — encashed for Cash on redemption!",
            whyDifferent:
              "DRR ek internal profit lock hai (zero cash spent); DRI ek real liquid investment hai (15% cash blocked in bank/bonds)!",
            examTip:
              "DRI `15%` har saal sirf **maturing debentures** par nikalta hai, total outstanding par nahin!",
          },
          {
            a: "Cum-Interest Purchase Price",
            aMeans:
              "Quoted price mein accrued interest INCLUDED hai → `Principal Cost = Quoted − Accrued Interest`.",
            b: "Ex-Interest Purchase Price",
            bMeans:
              "Quoted price SIRF Principal hai → Seller ko `Quoted + Accrued Interest` total cash pay karna padta hai!",
            whyDifferent:
              "Same quoted ₹96 price par Cum-Interest mein sasta padta hai (higher Capital Reserve) aur Ex-Interest mein total cash zyada jaata hai!",
            examTip:
              "Hamesha Last Coupon Date se Purchase Date tak ke months count karke Interest alag nikaalo!",
          },
          {
            a: "Profit on Cancellation of Own Debentures",
            aMeans:
              "Capital gain (`FV − Ex-Interest Purchase Cost`) → Transfers to **Capital Reserve**!",
            b: "DRR Balance on Redeemed Debentures",
            bMeans:
              "Free profit se lock kiya gaya 10% reserve → Unlock hokar **General Reserve** mein wapas jaata hai!",
            whyDifferent:
              "Cancellation discount capital saving hai (not distributed as dividend easily), jabki DRR pehle se hi divisible profit tha!",
            examTip:
              "Capital Reserve vs General Reserve swap mistake sabse common hai — double check!",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Examples & Practice",
        items: [
          {
            id: "ch11u5-ex1-drr-dri-calc",
            topic: "Unlisted Non-NBFC 10% DRR & 15% DRI Calculation",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "Zenith Infra Ltd (an UNLISTED manufacturing company) has ₹20,00,000 of 9% Debentures outstanding, out of which ₹8,00,000 mature on 31st March 2027 (and remaining ₹12,00,000 next year). Existing DRR balance is ₹50,000. Find (a) Additional DRR required, and (b) DRI to be invested on/before 30th April 2026.",
            options: [
              "Additional DRR = ₹1,50,000 (10% of ₹20L − ₹50k); DRI = ₹1,20,000 (15% of maturing ₹8L)",
              "Additional DRR = ₹30,000 (10% of ₹8L − ₹50k); DRI = ₹3,00,000 (15% of ₹20L)",
              "Additional DRR = ₹2,00,000; DRI = ₹1,20,000",
              "Additional DRR = ₹0 (Exempt); DRI = ₹1,20,000",
            ],
            correctIndex: 0,
            workingSteps: [
              "Step 1 (Status): Unlisted Non-NBFC manufacturing company → Statutory DRR = **10% of Total Outstanding Debentures** (`10% × ₹20,00,000 = ₹2,00,000`).",
              "Step 2: Existing DRR = ₹50,000 ⇒ Additional DRR to be created = `₹2,00,000 − ₹50,000 = ₹1,50,000`!",
              "Step 3 (15% DRI by 30th April 2026): Computed ONLY on debentures **maturing during FY 2026–27 (`₹8,00,000`)** ⇒ `15% × ₹8,00,000 = ₹1,20,000`!",
            ],
            hinglishExplanation:
              "Option (A) **Additional DRR ₹1,50,000; DRI ₹1,20,000** bilkul sahi hai! Super point: DRR **Total Outstanding (₹20L)** par banta hai, par DRI **Maturing Amount (₹8L)** par banta hai!",
            calcHint: "2000000 × 10 % − 50000 =",
          },
          {
            id: "ch11u5-ex2-cum-interest-cancel",
            topic: "Open Market Purchase (Cum-Interest Cancellation)",
            difficulty: "Tricky",
            questionType: "Practical Problem",
            question:
              "Kaveri Ltd has 12% Debentures (Interest paid on 30th Sept & 31st March). On 1st January 2027, the company purchased 2,000 of its own ₹100 Debentures in the open market @ ₹94 **Cum-Interest** for immediate cancellation. Find (a) Accrued Interest debited, and (b) Profit transferred to Capital Reserve.",
            options: [
              "Interest Dr. ₹6,000; Profit to Capital Reserve = ₹18,000",
              "Interest Dr. ₹6,000; Profit to Capital Reserve = ₹12,000",
              "Interest Dr. ₹12,000; Profit to Capital Reserve = ₹18,000",
              "Interest Dr. ₹6,000; Profit to Capital Reserve = ₹6,000",
            ],
            correctIndex: 0,
            workingSteps: [
              "Face Value of Debentures Purchased = 2,000 × ₹100 = **₹2,00,000**.",
              "Total Cum-Interest Cash Paid = 2,000 × ₹94 = **₹1,88,000**.",
              "Months from Last Interest Date (30 Sept 2026) to Purchase (1 Jan 2027) = **3 months** (Oct, Nov, Dec).",
              "Accrued Interest included in ₹1,88,000 = `₹2,00,000 × 12% × (3/12) = ₹6,000` (`Debenture Interest Dr. ₹6,000`).",
              "Ex-Interest Principal Cost = `₹1,88,000 − ₹6,000 = ₹1,82,000` ⇒ Profit on Cancellation to **Capital Reserve** = `₹2,00,000 − ₹1,82,000 = ₹18,000`!",
            ],
            hinglishExplanation:
              "Option (A) **Interest ₹6,000; Capital Reserve ₹18,000** bilkul exact hai! Cum-Interest hone ki wajah se ₹6k interest alag karke real cost `₹1,82,000` nikli, jisse `₹18,000` ka capital profit bana!",
            calcHint: "200000 − ( 2000 × 94 − ( 200000 × 12 % × 3 ÷ 12 ) ) =",
          },
          {
            id: "ch11u5-ex3-partial-drr-gen-res",
            topic: "Partial Redemption DRR Transfer to General Reserve",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "Apex Unlisted Ltd created ₹1,00,000 DRR (10%) against ₹10,00,000 Debentures. On 31st March 2027, ₹4,00,000 Debentures were redeemed by draw of lots. How much DRR should be transferred to General Reserve now?",
            options: [
              "₹40,000 (Proportional 40% of DRR matching redeemed debentures)",
              "₹1,00,000 (Full DRR transferred on first installment)",
              "₹40,000 transferred to Capital Reserve",
              "₹0 (Wait until all ₹10L debentures are redeemed)",
            ],
            correctIndex: 0,
            workingSteps: [
              "Rule: Proportionate DRR corresponding to the debentures actually redeemed is transferred from `DRR A/c Dr.` to **`General Reserve A/c Cr.`**.",
              "Proportion Redeemed = `₹4,00,000 ÷ ₹10,00,000 = 40%` ⇒ `40% of ₹1,00,000 = ₹40,000` transfers to General Reserve (remaining ₹60,000 DRR stays for remaining ₹6,00,000 debentures = 10% ✓)!",
            ],
            hinglishExplanation:
              "Option (A) **₹40,000** sahi hai! Remaining ₹6,00,000 debentures par minimum 10% (`₹60,000`) DRR maintain rehna zaroori hai, isliye sirf redeemed hisse ka ₹40,000 General Reserve mein unlock hota hai!",
            calcHint: "100000 × 400000 ÷ 1000000 =",
          },
          {
            id: "ch11u5-ex4-tf-listed-nbfc",
            topic: "Rule 18(7) Listed & NBFC DRR Exemption (ICAI Q1 True/False)",
            difficulty: "Basic",
            questionType: "True / False (ICAI Q1)",
            question:
              "State True or False: 'Under the amended Companies (Share Capital and Debentures) Rules, a Listed NBFC must create Debenture Redemption Reserve (DRR) of at least 10% before redeeming its public debentures.'",
            options: [
              "FALSE — Both Listed companies AND NBFCs/HFCs are completely EXEMPT (0% DRR) under amended Rule 18(7); 10% DRR applies ONLY to Unlisted Non-NBFC/Non-HFC companies.",
              "TRUE — 10% DRR is mandatory for all companies issuing public debentures.",
            ],
            correctIndex: 0,
            workingSteps: [
              "Amended Rule 18(7): Listed Companies, NBFCs, HFCs, Banking Cos and AIFIs require **NIL (0%) DRR**.",
              "Only Unlisted Companies (other than NBFCs/HFCs) require 10% DRR. Note: Listed companies (public issue) still need 15% DRI by 30 April!",
            ],
            hinglishExplanation:
              "Statement **FALSE** hai! Listed aur NBFC dono **0% DRR** category mein aate hain.",
          },
        ],
      },
    ],
  },
];
