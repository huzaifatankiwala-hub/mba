import type { StudyChapter } from "@/data/accounting-types";

export const ch0BasicsLab: StudyChapter = {
  id: "ch0-basics-lab",
  badge: "00",
  group: "basics",
  moduleLabel: "Foundation Lab · Start From Zero",
  title: "Accounting Basics Lab · Kyu Dr/Cr? Golden Rules, DEALER & Complete Cycle",
  marksWeightage: "Base of all 100 Marks",
  updateNote:
    "Jan / May / Sept 2027 New Scheme ka base: Har chapter ke Debit (Dr.), Credit (Cr.), 'To'/'By', 'b/d'/'c/d' aur ICAI answer presentation ('In the Books of...', Working Notes cross-reference, Narration) bilkul zero level se samjho.",
  sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
  diagramId: "acct-cycle-flow",
  diagramIds: ["acct-cycle-flow", "dealer-golden-flow"],
  workingNotesBlueprint: {
    title: "ICAI Answer Sheet Presentation & Working Notes Rules (Ch 00)",
    subtitle:
      "Paper 1 mein 15–20 extra marks sirf neat format headings, narrations aur clear Working Notes cross-referencing se aate hain.",
    items: [
      {
        wnLabel: "Heading Rule",
        topic: "In the Books of ... & Period Line",
        howToMake:
          "Har Journal, Ledger aur Balance Sheet ke upar entity ka naam (`In the Books of M/s ...`) aur date/period (`For the year ended 31st March 2027` ya `As at 31st March 2027`) likhna zaroori hai.",
        icaiPreference:
          "Examiner sabse pehle entity heading, Dr./Cr. corners aur L.F./J.F. columns check karta hai.",
      },
      {
        wnLabel: "W.N. Cross-Ref",
        topic: "Bracket Reference inside Main Format",
        howToMake:
          "Jahan bhi koi figure direct question mein nahin di ho (jaise Trade Discount, Capital Bal. Fig., Depreciation), wahan bracket mein `(W.N. 1)` likhkar neeche neatly calculate dikhao.",
        icaiPreference:
          "Agar final answer galat bhi ho jaaye toh clear W.N. par full step-marks milte hain.",
      },
      {
        wnLabel: "Narration & Lines",
        topic: "Being... + Closing c/d → b/d",
        howToMake:
          "Har Journal entry ke neeche `(Being ...)` narration likho. Har Ledger mein totals ke upar single line aur neeche double underline lagao; `By Balance c/d` ke baad `To Balance b/d` totals ke neeche dikhao.",
        icaiPreference:
          "Bina narration ya unclosed T-accounts par ICAI 0.5–1 mark per mistake kaat sakta hai.",
      },
    ],
  },
  views: [
    {
      kind: "formats",
      label: "Formats & Dr/Cr Logic",
      items: [
        {
          id: "ch0-f1-journal-anatomy",
          topic: "Book of Original Entry",
          name: "5-Column Journal Format: Kaise Bana aur Dr. / To (Cr.) Kyu Likhte Hain?",
          formatSpec: {
            kind: "journal",
            entityHeader: "In the Books of M/s Aarav Traders",
            title: "Journal Proper / General Journal",
            periodHeader: "For the month of April 2027",
            subtitle: "5 ICAI Columns: Date | Particulars | L.F. | Debit (₹) | Credit (₹)",
            entries: [
              {
                date: "2027 Apr 01",
                lines: [
                  { side: "Dr", account: "Cash A/c", lf: "12", amount: "5,00,000" },
                  { side: "Cr", account: "Capital A/c", lf: "15", amount: "5,00,000" },
                ],
                narration: "Being business started with cash by proprietor",
                logicTip:
                  "Cash (Asset) business mein aaya (+A → Dr.); Proprietor ne diya aur business par Owner's Equity/Liability bani (+E → Cr.)",
              },
              {
                date: "2027 Apr 04",
                lines: [
                  { side: "Dr", account: "Purchases A/c", lf: "21", amount: "60,000" },
                  { side: "Cr", account: "Bank A/c", lf: "08", amount: "40,000" },
                  { side: "Cr", account: "Rohan Traders A/c", lf: "34", amount: "20,000" },
                ],
                narration: "Being goods purchased, ₹40,000 paid by cheque and balance on credit",
                logicTip:
                  "Goods kharide = Expense (+E → Dr. ₹60,000); Bank se paise gaye (−A → Cr. ₹40,000); Rohan ko dena baaki = Creditor (+L → Cr. ₹20,000)",
              },
            ],
          },
          decoders: [
            {
              symbolOrLine: "Dr. (Debit)",
              fullTitle: "Debere (Latin: 'To Owe' / Left Side Record)",
              side: "Dr",
              meaning:
                "Journal mein first line ke right corner par 'Dr.' aur amount Dr. column mein.",
              whyDrOrCr:
                "Jab Asset ya Expense badhe (DEALER ka D-E-A), ya Liability/Capital ghate, tab Debit hota hai.",
              howDerived:
                "Italian double-entry (Luca Pacioli, 1494) mein left side ko 'Debere' aur right side ko 'Credere' naam diya gaya.",
            },
            {
              symbolOrLine: "To ... A/c (Credit)",
              fullTitle: "Traditional Credit Prefix (Right Side Record)",
              side: "Cr",
              meaning: "Credit account ko thoda indent (space) dekar 'To' se start karte hain.",
              whyDrOrCr:
                "Jab Liability, Equity/Capital ya Revenue badhe (DEALER ka L-E-R), ya Asset ghate, tab Credit hota hai.",
              howDerived:
                "Journal ki line ka poora sentence tha: 'Cash A/c owes TO Capital A/c' — wahi 'To' aaj tak format mein chalta aa raha hai!",
            },
            {
              symbolOrLine: "L.F. (Ledger Folio)",
              fullTitle: "Ledger Page Number Reference",
              side: "Both",
              meaning: "Wo page number jahan yeh entry Ledger mein post hui hai.",
              whyDrOrCr: "Is column mein koi amount nahin likhte — sirf audit trail link hota hai.",
              howDerived:
                "Journal se Ledger dhundhne ke liye page index (exam mein column blank chhodte hain par heading banana zaroori hai).",
            },
            {
              symbolOrLine: "(Being ... )",
              fullTitle: "Narration (Transaction Proof Summary)",
              side: "Both",
              meaning: "Har entry ke neeche bracket mein chhoti explanation.",
              whyDrOrCr:
                "Bina narration ke ICAI examiner marks kaat sakta hai kyunki proof adhoora rehta hai.",
              howDerived: "Voucher ke reason ko 'Being ...' ya 'For ...' se summarise karte hain.",
            },
          ],
          hinglishOrigin:
            "Journal word French 'Jour' (meaning: Day) se aaya hai — yaani roz-roz (date-wise) likhne ki kitab! Yahan har transaction ke do equal sides (Dr = Cr) record hote hain taaki kisi ek side ki galti na ho.",
          whenToUse:
            "Har chapter mein — Chahe Bills of Exchange ho, Rectification ho, Partnership ho ya Shares — 80% marks Journal format aur exact narration ke hi milte hain!",
          workedExample:
            "Apr 4 mein compound entry dekho: Total Debit ₹60,000 = Total Credit ₹40,000 + ₹20,000. Har entry mein Sum(Dr) hamesha Sum(Cr) ke barabar hoga!",
          workingNotesGuide: {
            title: "Journal Mein Working Note & Narration Kaise Likhein?",
            steps: [
              "Agar kisi Journal entry mein GST, Trade/Cash Discount ya Pro-Rata calculation ho, toh entry ke Particulars mein `(W.N. 1)` likh do.",
              "Answer sheet par Journal khatam hone ke baad `Working Notes:` heading daalkar `W.N. 1: Calculation of Cash Discount...` dikhao.",
              "Har entry ke neeche ek crisp line narration `(Being ...)` zaroor likho aur line khinch kar entry separate karo.",
            ],
            icaiTip:
              "ICAI marking scheme mein narration + proper 5-column ruling ke alag marks hote hain — bina narration entry adhoori maani jaati hai.",
          },
          examTrap:
            "Kabhi bhi 'Capital A/c Cr.' mat likhna — Credit line sirf 'To Capital A/c' se likhi jaati hai, 'Cr.' word use nahin hota.",
          chartId: "ch0-golden-dealer-chart",
        },
        {
          id: "ch0-f2-ledger-t-shape",
          topic: "Principal Book · T-Account",
          name: "T-Shaped Ledger Format: 'To', 'By', 'c/d' aur 'b/d' Kaise Aaye?",
          formatSpec: {
            kind: "ledger",
            entityHeader: "In the Books of M/s Aarav Traders",
            title: "Cash Account (Dr. | Cr.)",
            periodHeader: "For the month ended 30th April 2027",
            subtitle: "8 Handwritten ICAI Columns: Left 4 (Debit) | Right 4 (Credit)",
            drRows: [
              { date: "Apr 01", particulars: "To Capital A/c", jf: "J1", amount: "5,00,000" },
              { date: "Apr 10", particulars: "To Sales A/c", jf: "J2", amount: "1,20,000" },
            ],
            crRows: [
              {
                date: "Apr 04",
                particulars: "By Purchases A/c",
                jf: "J1",
                amount: "25,000",
              },
              { date: "Apr 20", particulars: "By Rent A/c", jf: "J3", amount: "15,000" },
              {
                date: "Apr 30",
                particulars: "By Balance c/d (Bal. Fig.)",
                jf: "—",
                amount: "5,80,000",
                isBalance: true,
              },
            ],
            drTotal: "6,20,000",
            crTotal: "6,20,000",
            postTotalDrRows: [
              {
                date: "May 01",
                particulars: "To Balance b/d",
                jf: "—",
                amount: "5,80,000",
                isBalance: true,
              },
            ],
            balanceNote:
              "Dr Total ₹6,20,000 > Cr Total ₹40,000 → Difference ₹5,80,000 Cr side par 'By Balance c/d' likhkar dono side equal kiye, phir Totals ke neeche May 1 ko Dr par 'To Balance b/d' aaya (Debit Balance!).",
          },
          decoders: [
            {
              symbolOrLine: "To ... (Left Side)",
              fullTitle: "Debit Side Posting Prefix",
              side: "Dr",
              meaning: "Ledger ke Debit side har entry 'To' se start hoti hai.",
              whyDrOrCr:
                "Cash A/c Debit hua tha ('Cash A/c Dr. To Capital A/c'), isliye Cash A/c ke Dr side uska partner 'To Capital A/c' likha jaata hai!",
              howDerived:
                "Opposite account ka naam uthao: Cash Dr. hua → Cash ke Dr. mein Credit wala partner 'To ...' likho.",
            },
            {
              symbolOrLine: "By ... (Right Side)",
              fullTitle: "Credit Side Posting Prefix",
              side: "Cr",
              meaning: "Ledger ke Credit side har entry 'By' se start hoti hai.",
              whyDrOrCr:
                "Jab Cash Credit hua ('Rent A/c Dr. To Cash A/c'), toh Cash ke Cr side 'By Rent A/c' likhte hain (Cash paid BY Rent).",
              howDerived:
                "Opposite account ka naam uthao: Cash Cr. hua → Cash ke Cr. mein Debit wala partner 'By ...' likho.",
            },
            {
              symbolOrLine: "Balance c/d & b/d",
              fullTitle: "Carried Down (End) & Brought Down (Next Opening)",
              side: "Both",
              meaning:
                "c/d = Mahine/Saal ke end ka closing balance; b/d = Agle din ka opening balance.",
              whyDrOrCr:
                "Agar Dr side heavy hai (Asset/Expense), toh closing 'By Balance c/d' chhoti side (Cr) par likha jaata hai, par asli balance DEBIT hota hai → next month Dr side par 'To Balance b/d'!",
              howDerived:
                "T-account ko equal karne ka tareeka — jis side kam pade wahan 'c/d' likho, agli date mein opposite side 'b/d' le jao!",
            },
          ],
          hinglishOrigin:
            "Journal mein saari transactions mix hoti hain (dates ke hisab se). Agar maalik poochhe 'Aaj mere paas kitna Cash hai?' ya 'Ram se kitna lena hai?', toh Journal dekhkar mushkil hogi. Isliye har account ka alag T-shape page (Ledger) banta hai!",
          whenToUse:
            "Machinery A/c, Debtors/Creditors A/c, Subscription A/c, Revaluation A/c, Partners' Capital A/c — har jagah yahi T-Ledger aur c/d → b/d rule chalta hai.",
          workedExample:
            "Above Cash A/c mein Total Receipts (Dr) = ₹6,20,000, Payments (Cr) = ₹40,000. Closing Cash = ₹5,80,000. Kyunki Dr side zyada tha, isse 'Debit Balance' bolenge!",
          workingNotesGuide: {
            title: "T-Ledger Balancing & c/d → b/d Presentation Rule",
            steps: [
              "Pehle dono sides ka pencil/calculator total rough mein check karo — jo total BADA hai wo dono sides ke bottom Total line par ek hi horizontal level par likho.",
              "Chhoti side par month/year ke LAST date par `By Balance c/d` (ya `To Balance c/d`) balancing figure likho.",
              "Totals ke neeche double underline zaroor lagao aur NEXT day/year par opposite side `To Balance b/d` / `By Balance b/d` uthao (Nominal A/c mein c/d ki jagah `To/By Trading or P&L A/c` likhte hain!).",
            ],
            icaiTip:
              "Bina `Balance b/d` totals ke neeche dikhaye ya dono totals ko alag-alag lines par likhne se ledger format incomplete dikhta hai.",
          },
          examTrap:
            "Sabse badi beginner galti: Cr side par 'By Balance c/d' dekhkar student sochta hai ki Credit Balance hai — GALAT! Balance ka naam hamesha us side se hota hai jo HEAVY tha (jahan next period ka b/d khulega).",
          chartId: "ch0-golden-dealer-chart",
        },
        {
          id: "ch0-f3-accounting-equation",
          topic: "Dual Aspect Equation",
          name: "Accounting Equation & Balance Sheet Origin: Assets = Capital + Liabilities",
          formatSpec: {
            kind: "matrix",
            entityHeader: "In the Books of M/s Aarav Traders",
            title: "Accounting Equation Live Proof (Har Transaction par L = R!)",
            periodHeader: "Dual Aspect Verification Sheet",
            subtitle: "A = C + L (Business ke paas jo hai = Kahan se aaya: Owner + Outsiders)",
            headers: ["Transaction", "Assets (₹)", "=", "Capital (₹)", "+", "Liabilities (₹)"],
            numericCols: [1, 3, 5],
            hasTotalRow: true,
            rows: [
              [
                "1. Started business with Cash ₹1,00,000",
                "+1,00,000 (Cash)",
                "=",
                "+1,00,000",
                "+",
                "0",
              ],
              [
                "2. Bought Goods on Credit ₹30,000",
                "+30,000 (Stock)",
                "=",
                "0",
                "+",
                "+30,000 (Creditors)",
              ],
              [
                "3. Sold Goods costing ₹20,000 for ₹28,000 Cash",
                "+28,000 Cash − 20,000 Stock",
                "=",
                "+8,000 (Profit)",
                "+",
                "0",
              ],
              ["4. Paid Rent ₹3,000 in Cash", "−3,000 (Cash)", "=", "−3,000 (Expense)", "+", "0"],
              ["FINAL BALANCES (Tally Check!)", "1,35,000", "=", "1,05,000", "+", "30,000 ✓"],
            ],
          },
          decoders: [
            {
              symbolOrLine: "Assets (Left / Dr.)",
              fullTitle: "Resources Owned by Business",
              side: "Dr",
              meaning: "Cash, Bank, Stock, Debtors, Machinery — jinse future benefit milega.",
              whyDrOrCr: "Equation ke LHS par hain → Assets hamesha Debit balance dikhate hain.",
              howDerived:
                "Owner + Outsiders ke paise se hi business mein Assets kharide jaate hain.",
            },
            {
              symbolOrLine: "Capital + Liabilities (Right / Cr.)",
              fullTitle: "Claims Against the Business",
              side: "Cr",
              meaning: "Owner ka haq (Capital) + Bahar walon ka haq (Liabilities).",
              whyDrOrCr:
                "Business Entity Concept ke mutabik Owner aur Business alag hain, isliye Capital bhi business par ek internal liability (Credit) hai.",
              howDerived:
                "Profit Capital ko badhata hai (+Cr.), Expenses aur Drawings Capital ko kam karte hain (−Cr. = Dr.).",
            },
          ],
          hinglishOrigin:
            "Balance Sheet aur Accounting Equation ek hi sikke ke do pehlu hain! Business ke paas kuch bhi apna nahin hota — har ₹1 ki Asset ya toh Maalik (Capital) ne di hai ya Bahar wale (Liability) ne udhaar di hai.",
          whenToUse:
            "Single Entry / Missing Capital nikaalne (Opening Assets − Opening Liabilities = Opening Capital) aur kisi bhi adjustment ka dual effect check karne ke liye.",
          workedExample:
            "Transaction 3 mein ₹20,000 ka maal ₹28,000 mein bika: Cash +28k, Stock −20k → Net Assets +₹8,000. Profit = ₹8,000 Capital mein +₹8,000 add hua. Equation ₹1,35,000 = ₹1,05,000 + ₹30,000 match!",
          examTrap:
            "Credit purchase ya Loan lene par Owner ki Capital par koi asar nahin padta — Assets aur Liabilities dono equal amount se badhte hain.",
        },
        {
          id: "ch0-f4-opening-compound",
          topic: "Opening Balance Journal",
          name: "Opening Compound Journal Entry (Last Year B/S se New Year Shuru Karna)",
          formatSpec: {
            kind: "journal",
            entityHeader: "In the Books of M/s Aarav Traders",
            title: "Opening Entry in Journal Proper",
            periodHeader: "As on 1st April 2027 (Beginning of New Financial Year)",
            subtitle:
              "Real & Personal Assets = Dr. | External Liabilities + Capital (Bal. Fig.) = Cr.",
            entries: [
              {
                date: "2027 Apr 01",
                lines: [
                  { side: "Dr", account: "Cash A/c", lf: "01", amount: "40,000" },
                  { side: "Dr", account: "Bank A/c", lf: "02", amount: "1,10,000" },
                  { side: "Dr", account: "Stock-in-Trade A/c", lf: "04", amount: "90,000" },
                  { side: "Dr", account: "Sundry Debtors A/c", lf: "08", amount: "60,000" },
                  { side: "Dr", account: "Machinery A/c", lf: "11", amount: "2,00,000" },
                  { side: "Cr", account: "Sundry Creditors A/c", lf: "14", amount: "80,000" },
                  { side: "Cr", account: "Bank Loan A/c", lf: "16", amount: "70,000" },
                  {
                    side: "Cr",
                    account: "Capital A/c (Bal. Fig. — W.N. 1)",
                    lf: "18",
                    amount: "3,50,000",
                  },
                ],
                narration: "Being opening balances of assets and liabilities brought forward",
                logicTip:
                  "Total Assets (₹5,00,000) > External Liabilities (₹1,50,000) ⇒ Capital (Bal. Fig.) Cr. ₹3,50,000! Agar Liabilities > Assets hota, toh Goodwill A/c Dr. hota.",
              },
            ],
          },
          decoders: [
            {
              symbolOrLine: "Capital = Assets − Liabilities",
              fullTitle: "Balancing Figure on Credit Side",
              side: "Cr",
              meaning:
                "Jab question mein Opening Assets aur Liabilities diye hon par Capital missing ho, toh Credit difference 'Capital A/c' hota hai.",
              whyDrOrCr: "Owner's Net Worth = Assets − External Liabilities (+Equity → Cr.).",
              howDerived:
                "Reverse case: Agar Credit total (Capital + Liabilities) Assets se BADA ho, toh Debit side par balancing figure 'Goodwill A/c Dr.' aata hai!",
            },
          ],
          hinglishOrigin:
            "Har 1st April ko pichhle saal ke Balance Sheet ke saare Assets aur Liabilities naye saal ki books mein ek compound Opening Entry se bring forward (b/d) hote hain.",
          whenToUse:
            "Journal Proper mein New Financial Year shuru karte waqt ya Single Entry ke Opening Capital verification mein.",
          workedExample:
            "Total Assets = 40k + 1.1L + 90k + 60k + 2L = ₹5,00,000. External Liab = 80k + 70k = ₹1,50,000. Capital = 5,00,000 − 1,50,000 = ₹3,50,000!",
          workingNotesGuide: {
            title: "W.N. 1: Opening Capital Calculation Kaise Dikhayein",
            steps: [
              "Total Assets = Cash 40,000 + Bank 1,10,000 + Stock 90,000 + Debtors 60,000 + Machinery 2,00,000 = ₹5,00,000.",
              "Total External Liabilities = Creditors 80,000 + Loan 70,000 = ₹1,50,000.",
              "Opening Capital (Bal. Fig.) = Assets − Liabilities = 5,00,000 − 1,50,000 = ₹3,50,000.",
            ],
            icaiTip:
              "Compound Opening Entry ke baad Cash aur Bank directly Cash Book mein 'To Balance b/d' jaate hain — baaki accounts Ledger mein khulte hain.",
          },
          examTrap:
            "Opening Entry mein kabhi bhi Nominal Accounts (Rent, Salary, Sales) mat laana — wo pichhle saal hi Trading/P&L mein zero ho chuke hote hain!",
        },
      ],
    },
    {
      kind: "rules",
      label: "Working Rules & Shortcuts",
      items: [
        {
          id: "ch0-r1-dealer-steps",
          title: "Kisi Bhi Transaction ki Journal Entry 10 Seconds Mein Kaise Banayein?",
          mode: "golden-rule",
          timeSaved: "100% Accuracy",
          problemType: "Confused ki kaun sa A/c Debit hoga aur kaun sa Credit?",
          ruleChain: [
            "1. Identify 2 Accounts",
            "2. Classify (D-E-A vs L-E-R)",
            "3. Check + or −",
            "4. Post Dr = Cr",
          ],
          stepByStep: [
            "Step 1: Transaction padho aur kam se kam 2 accounts dhoondho jo affect ho rahe hain (e.g. 'Paid Salary ₹10,000 by Cheque' → `Salary A/c` aur `Bank A/c`).",
            "Step 2: Har account ko DEALER bucket mein daalo: `Salary` = Expense (E in DEA); `Bank` = Asset (A in DEA).",
            "Step 3: Check karo kya badha (+) aur kya ghata (−): `Salary` kharcha badha (+E → Dr.), `Bank` balance kam hua (−A → Cr.).",
            "Step 4: Likh do: `Salary A/c Dr. 10,000 / To Bank A/c 10,000`!",
          ],
          workedExample:
            "Received Commission ₹5,000 in Cash → `Cash` (+Asset → Dr.) & `Commission Received` (+Revenue → Cr.) ⇒ `Cash A/c Dr. 5,000 / To Commission Received A/c 5,000`.",
          pitfallWarning:
            "Jab party ka naam diya ho aur 'Cash/Bank' na likha ho (e.g. 'Sold goods to Mohit ₹8,000'), toh hamesha CREDIT transaction maano (`Mohit Dr. To Sales`).",
          chartId: "ch0-golden-dealer-chart",
        },
        {
          id: "ch0-r2-ledger-posting-rule",
          title: "Journal se T-Ledger Posting ka 'Cross-Bridge' Shortcut",
          mode: "working-shortcut",
          timeSaved: "Zero Posting Errors",
          problemType: "Journal entry sahi hoti hai par T-Account mein To/By ulta ho jaata hai",
          ruleChain: [
            "Open Target Ledger",
            "Check Dr or Cr in Entry",
            "Go to SAME Side",
            "Write OPPOSITE Name",
          ],
          stepByStep: [
            "Step 1: Jis Account ka Ledger bana rahe ho (maan lo `Machinery A/c`), entry mein uski position dekho.",
            "Step 2: Agar entry mein `Machinery A/c Dr.` hua hai → toh `Machinery A/c` ke **Dr. (Left)** side par jao!",
            "Step 3: Par naam **opposite (Credit)** account ka likho `To` lagakar (e.g. `To Bank A/c`), khud `Machinery` mat likho!",
            "Step 4: Agar entry mein `To Machinery A/c` (Cr.) hai → toh **Cr. (Right)** side par jao aur `By` lagakar Debit wale ka naam likho (`By Depreciation A/c`).",
          ],
          workedExample:
            "Entry: `Depreciation A/c Dr. 5,000 / To Machinery A/c 5,000`. Machinery Cr. hai → Machinery A/c ke Cr. side likhenge: `By Depreciation A/c 5,000`.",
          pitfallWarning:
            "Apne hi ledger ke andar kabhi us ledger ka khud ka naam (`To Machinery` inside `Machinery A/c`) nahin aata!",
        },
        {
          id: "ch0-r3-outstanding-prepaid",
          title: "Nominal vs Representative Personal A/c Trap (O/S, Prepaid, Accrued)",
          mode: "golden-rule",
          timeSaved: "Saves 4–6 Marks",
          problemType: "Rent, Salary, Insurance par Outstanding ya Prepaid lag jaaye",
          ruleChain: [
            "Plain Expense = Nominal",
            "+ Prefix/Suffix = Personal",
            "Prepaid = Asset (Dr.)",
            "Outstanding = Liability (Cr.)",
          ],
          stepByStep: [
            "`Rent` akela Nominal Account hai (Expense → Dr.).",
            "Par jaise hi aage `Outstanding`, `Prepaid`, `Accrued` ya `Unearned` lagta hai, wo kisi INSAN/PARTY ko represent karne lagta hai → `Representative Personal Account`!",
            "Logic yaad rakho: `Prepaid Expense` & `Accrued Income` = Business ka haq = **Asset (Debit Balance)**.",
            "`Outstanding Expense` & `Income Received in Advance` = Business ka karz = **Liability (Credit Balance)**.",
          ],
          workedExample:
            "Closing adjustment: Rent ₹2,000 still unpaid → `Rent A/c Dr. 2,000` (expense badha) / `To Outstanding Rent A/c 2,000` (liability badhi).",
          pitfallWarning:
            "ICAI Q1 True/False mein baar-baar poochhta hai: 'Outstanding Wages is a Nominal Account' → FALSE! It is a Representative Personal Account.",
        },
        {
          id: "ch0-r4-confuse-mat-hona",
          title:
            "Confuse Mat Hona (Ch 00 Traps): Goods Out at Cost Price, Bad Debts Recovered & Office vs Personal Cash",
          mode: "golden-rule",
          timeSaved: "Zero Silly Mistakes",
          problemType:
            "Kahan Purchases Cr. hoga vs Sales Cr., aur kahan Party A/c vs Bad Debts Recovered",
          ruleChain: [
            "Goods Drawings/Charity/Samples/Fire = Purchases Cr. at COST",
            "Bad Debts Recovered = Bad Debts Recovered A/c Cr. (NOT Party!)",
            "Cash Withdrawn: Office = Contra, Personal = Drawings",
          ],
          stepByStep: [
            "Trap 1 (Goods Given Away Without Sale): Owner ki Drawings, Charity/Donation, Free Samples (Advertisement), ya Loss by Fire/Theft → Hamesha `Purchases A/c Cr.` **COST PRICE** par hoga, KABHI `Sales A/c Cr.` aur KABHI Selling Price par mat karna!",
            "Trap 2 (Bad Debts Recovered): Written-off debtor se baad mein paisa mile toh `Cash A/c Dr. / To Bad Debts Recovered A/c` likhna — **Customer ka naam Credit MAT karna** (wo ledger pehle hi nil ho chuka hai!).",
            "Trap 3 (Party Name Given, Cash Silent): `'Sold goods to Ravi ₹5,000'` = Credit Sale (`Ravi Dr. To Sales`). `'Sold goods to Ravi for cash ₹5,000'` = Cash Sale (`Cash Dr. To Sales` — Ravi ko bhool jao!).",
            "Trap 4 (Office vs Personal Cash): Bank se paisa **Office use** ke liye nikala (`Cash Dr. To Bank`, Contra), par **Personal/Domestic use** ya **Life Insurance Premium / Income Tax** ke liye nikala = `Drawings A/c Dr. To Cash/Bank` (P&L Expense nahin!).",
          ],
          workedExample:
            "Goods costing ₹8,000 (Sale Value ₹10,000) given as Charity ₹3,000 & Free Samples ₹5,000 → `Charity A/c Dr. 3,000, Advertisement A/c Dr. 5,000 / To Purchases A/c 8,000` (Cost price ₹8,000!).",
          pitfallWarning:
            "Proprietor ki Life Insurance Premium (LIC) aur Personal Income Tax business expense NAHIN hote — dono `Drawings A/c Dr.` hote hain!",
        },
      ],
    },
    {
      kind: "theory",
      label: "Theory & True/False",
      items: [
        {
          id: "ch0-t1-double-entry",
          topic: "Double Entry System & Meaning of Accounting",
          hinglishExplanation:
            "Double entry ka matlab ek entry ko do baar likhna NAHIN hai! Iska matlab hai har transaction ke do opposite aspects (ek Debit aur ek equal Credit) ko record karna, kyunki har len-den mein ek 'Give' aur ek 'Take' hota hai.",
          englishDefinition:
            "Accounting is the art of recording, classifying and summarising in a significant manner and in terms of money, transactions and events which are, in part at least, of a financial character, and interpreting the results thereof.",
          keywords: ["recording", "classifying", "summarising", "terms of money", "interpreting"],
          propertiesOrRules: [
            {
              label: "Step 1",
              title: "Identifying & Measuring",
              text: "Sirf financial transactions jo ₹ (money) mein measure ho sakein record hoti hain (e.g., Manager ki honesty record nahin hogi).",
            },
            {
              label: "Step 2",
              title: "Recording & Classifying",
              text: "Journal/Subsidiary Books mein record karna aur Ledger mein classify karna.",
            },
            {
              label: "Step 3",
              title: "Summarising & Communicating",
              text: "Trial Balance, Trading, P&L aur Balance Sheet banakar users (Bank, Investors, Govt) ko communicate karna.",
            },
          ],
          exceptionsOrTraps: [
            "True/False Trap: 'Book-keeping and Accounting are synonymous terms' → FALSE! Book-keeping sirf recording/classifying tak hai; Accounting mein summarising, analysis aur interpretation bhi aata hai.",
            "True/False Trap: 'Double entry means recording the same transaction twice' → FALSE! It records dual aspects (Debit and Credit) of every transaction once.",
          ],
          exceptionKeywords: ["synonymous", "twice", "dual aspects"],
          example:
            "Purchase of Machinery for ₹50,000 cash → Machine comes in (+Asset Dr.) and Cash goes out (−Asset Cr.).",
          chartId: "ch0-golden-dealer-chart",
        },
        {
          id: "ch0-t2-three-accounts",
          topic: "Classification of Accounts (Personal, Real, Nominal)",
          hinglishExplanation:
            "Traditional approach ke hisab se duniya ke har account ko 3 buckets mein baanta gaya hai: (1) Personal (Insan, Company, Bank, Capital, O/S), (2) Real (Assets jo chhu sakte hain ya rights — Cash, Land, Goodwill), (3) Nominal (Kharche aur Kamai jo saal ke end mein P&L mein close ho jaate hain).",
          englishDefinition:
            "Personal accounts relate to persons (natural, artificial or representative); Real accounts relate to tangible and intangible assets excluding debtors; Nominal accounts relate to expenses, losses, incomes and gains.",
          keywords: ["Personal", "Real", "Nominal", "representative", "tangible and intangible"],
          propertiesOrRules: [
            {
              label: "Natural Personal",
              text: "Ram, Sita, Drawings A/c, Capital A/c (Owner ko represent karte hain).",
            },
            {
              label: "Artificial Personal",
              text: "HDFC Bank, Tata Ltd., Reliance Club, ICAI (Legal entities).",
            },
            {
              label: "Representative Personal",
              text: "Outstanding Salary, Prepaid Rent, Accrued Commission, Unearned Fees.",
            },
            {
              label: "Real vs Nominal",
              text: "Bank A/c Personal hai (Real nahin!), jabki Cash A/c Real hai. Debtors bhi Personal hain, Real nahin.",
            },
          ],
          exceptionsOrTraps: [
            "Exam Trap: 'Bank Account is a Real Account' → FALSE! Bank is an Artificial Personal Account (Bank receives/gives money on our behalf).",
            "Exam Trap: 'Goodwill and Patents are Nominal Accounts' → FALSE! Goodwill, Patents, Trademarks are Intangible Real Accounts.",
          ],
          exceptionKeywords: ["Artificial Personal", "Intangible Real"],
          example:
            "HDFC Bank = Artificial Personal; Cash in Hand = Tangible Real; Goodwill = Intangible Real; Electricity Bill = Nominal.",
        },
      ],
    },
    {
      kind: "pairs",
      label: "Farak Samjho",
      items: [
        {
          a: "Debit (Dr.) vs Credit (Cr.)",
          aMeans:
            "Debit = Left side of an account. Asset, Expense, Drawings badhne par Debit hota hai.",
          b: "Credit (Cr.)",
          bMeans:
            "Credit = Right side of an account. Liability, Capital, Revenue badhne par Credit hota hai.",
          whyDifferent:
            "Aam zindagi mein log sochte hain 'Credit matlab achha / Debit matlab kharab' — Accountancy mein yeh GALAT hai! Bank jab aapke passbook mein 'Credit' karta hai toh Bank ke liye aap Liability ho (+L → Cr.), jabki aapki apni Cash Book mein Bank badhne par DEBIT (+A → Dr.) hota hai!",
          examTip: "Apni books mein hamesha DEALER rule dekho: D-E-A (+) = Dr., L-E-R (+) = Cr.",
        },
        {
          a: "Book-keeping",
          aMeans:
            "Primary stage: transactions ko voucher se Journal aur Ledger mein record aur balance karna (clerical).",
          b: "Accounting",
          bMeans:
            "Secondary stage: Book-keeping jahan khatam hoti hai wahan se Trial Balance, Final Accounts, Analysis & Interpretation.",
          whyDifferent:
            "Book-keeping ka objective sirf systematic record rakhna hai; Accounting ka objective Financial Profit/Loss nikaalna aur decision-making mein help karna hai.",
          examTip: "ICAI True/False: 'Accounting starts where book-keeping ends' → TRUE!",
        },
        {
          a: "Balance c/d (Carried Down)",
          aMeans:
            "Period ke last date par dono sides ko barabar karne ke liye chhoti side par likha closing balance.",
          b: "Balance b/d (Brought Down)",
          bMeans:
            "Next day/month ke start mein opposite side (asli heavy side) par khola gaya opening balance.",
          whyDifferent:
            "c/d sirf T-account close karne ka bridge hai; b/d asli balance nature (Dr. ya Cr.) batata hai jo Trial Balance mein jaata hai.",
          examTip:
            "Agar Closing stock ya Cash A/c mein Cr side 'By Balance c/d ₹50,000' likha hai, toh Trial Balance ke DR column mein ₹50,000 jaayega!",
        },
        {
          a: "Purchases A/c Credit (Goods Out Without Sale)",
          aMeans:
            "Drawings of goods, Charity, Free Samples, ya Loss by Fire/Theft — hamesha COST PRICE par `Purchases A/c` ko Credit karte hain.",
          b: "Sales A/c Credit (Normal Customer Sale)",
          bMeans:
            "Sirf tab jab goods customer ko beche jayein (Cash ya Credit) — tab SELLING PRICE par `Sales A/c` Credit hota hai.",
          whyDifferent:
            "Owner, Charity ya Fire se business profit nahin kamata; isliye Sale value (profit) record karna galat hoga — Purchases mein se Cost ghataate hain!",
          examTip:
            "Agar question mein Cost ₹4,000 aur Sale Price ₹5,000 dono dein drawings/samples par → Selling Price ko IGNORE karo!",
        },
        {
          a: "Bad Debts (Written Off)",
          aMeans:
            "Jab debtor paisa dene se mana kare: `Bad Debts A/c Dr. To Customer A/c` (Loss Dr., Debtor band).",
          b: "Bad Debts Recovered",
          bMeans:
            "Pichhle saal dooba hua paisa achanak mil gaya: `Cash A/c Dr. To Bad Debts Recovered A/c` (Income Cr.).",
          whyDifferent:
            "Customer A/c pehle hi close ho chuka hai; agar wapas Customer ko Cr kiya toh wo Creditor dikhne lagega — isliye Bad Debts Recovered A/c khulta hai!",
          examTip:
            "Total Debtors Account (Single Entry) mein bhi Bad Debts Recovered KABHI nahin aata!",
        },
      ],
    },
    {
      kind: "examples",
      label: "Solved Examples & Practice",
      items: [
        {
          id: "ch0-ex1-journal-full",
          topic: "Complete Journal Entries (DEALER Application)",
          difficulty: "Basic",
          questionType: "Practical Problem",
          question:
            "Pass Journal entries for M/s Kabir Store (April 2027): (1) Started business with Cash ₹2,00,000 & Furniture ₹50,000; (2) Purchased goods on credit from Raj ₹40,000; (3) Paid Raj ₹38,500 in full settlement; (4) Withdrew goods costing ₹4,000 (Sale price ₹5,000) for personal use. Discount Received kitna aur Drawings kitne se debit hoga?",
          options: [
            "Discount Received ₹1,500 (Cr.); Drawings ₹4,000 (Dr.)",
            "Discount Received ₹1,500 (Dr.); Drawings ₹5,000 (Dr.)",
            "Discount Allowed ₹1,500 (Dr.); Drawings ₹4,000 (Dr.)",
            "Discount Received ₹1,500 (Cr.); Drawings ₹5,000 (Dr.)",
          ],
          correctIndex: 0,
          workingSteps: [
            "Entry 1: Cash (+Asset Dr. 2,00,000) & Furniture (+Asset Dr. 50,000) To Capital (+Equity Cr. 2,50,000).",
            "Entry 2: Purchases (+Expense Dr. 40,000) To Raj (+Liability Cr. 40,000).",
            "Entry 3: Full settlement to creditor Raj: Liability poori ₹40,000 khatam (−L → Dr. ₹40,000); Cash gaya ₹38,500 (−A → Cr.); ₹1,500 bach gaya = Discount Received (+Income → Cr.).",
            "Entry 4: Personal use ke liye goods liye → Drawings (+D → Dr.) aur Purchases kam hui (−E → Cr.) hamesha COST PRICE ₹4,000 par (owner ko profit par sale nahin karte!).",
          ],
          solutionFormat: {
            kind: "journal",
            title: "Solved Journal in the Books of M/s Kabir Store",
            entries: [
              {
                date: "Apr 01",
                lines: [
                  { side: "Dr", account: "Cash A/c", amount: "2,00,000" },
                  { side: "Dr", account: "Furniture A/c", amount: "50,000" },
                  { side: "Cr", account: "Capital A/c", amount: "2,50,000" },
                ],
                narration: "Being business commenced with cash and furniture",
                logicTip: "Dono Assets aaye (+A Dr.); Owner ne diya (+E Cr.)",
              },
              {
                date: "Apr 05",
                lines: [
                  { side: "Dr", account: "Purchases A/c", amount: "40,000" },
                  { side: "Cr", account: "Raj A/c", amount: "40,000" },
                ],
                narration: "Being goods purchased on credit from Raj",
              },
              {
                date: "Apr 12",
                lines: [
                  { side: "Dr", account: "Raj A/c", amount: "40,000" },
                  { side: "Cr", account: "Cash A/c", amount: "38,500" },
                  { side: "Cr", account: "Discount Received A/c", amount: "1,500" },
                ],
                narration: "Being cash paid to Raj in full settlement, discount received",
                logicTip:
                  "Creditor Raj ₹40,000 se khatam (−L Dr.); Cash ₹38,500 (−A Cr.); ₹1,500 gain (+R Cr.)",
              },
              {
                date: "Apr 18",
                lines: [
                  { side: "Dr", account: "Drawings A/c", amount: "4,000" },
                  { side: "Cr", account: "Purchases A/c", amount: "4,000" },
                ],
                narration: "Being goods withdrawn by proprietor for personal use at cost",
                logicTip:
                  "Goods drawings hamesha Cost (₹4,000) par record hoti hain, Sales A/c nahin Purchases Cr. hota hai!",
              },
            ],
          },
          hinglishExplanation:
            "Option (A) bilkul sahi hai! Raj ko ₹40,000 dene the, ₹38,500 dekar settle kiya → ₹1,500 ka fayda hua, toh `Discount Received A/c Cr.`. Aur maalik ne khud goods use kiye toh business ne sale profit nahin kamaya, isliye `Purchases` ko Cost ₹4,000 se Cr. karenge.",
          whyDrCrLogic:
            "Purchases reduce isliye Cr. hua kyunki goods sale se nahin, owner ki drawings se gaye.",
        },
        {
          id: "ch0-ex2-ledger-balancing",
          topic: "Ledger Posting & Balancing",
          difficulty: "Basic",
          questionType: "Practical Problem",
          question:
            "Mohan's Account (a Customer/Debtor) has: Apr 1 Opening Dr. Balance ₹12,000; Apr 6 Credit Sales to Mohan ₹25,000; Apr 14 Goods returned by Mohan ₹3,000; Apr 22 Cash received from Mohan ₹20,000 & Discount Allowed ₹500. April end par Mohan's A/c ka Closing Balance aur side kya hoga?",
          options: [
            "₹13,500 Debit Balance (shown as 'By Balance c/d' on Cr. side)",
            "₹13,500 Credit Balance (shown as 'To Balance c/d' on Dr. side)",
            "₹14,000 Debit Balance",
            "₹14,500 Credit Balance",
          ],
          correctIndex: 0,
          workingSteps: [
            "Mohan humara Debtor (Asset) hai → Opening balance Dr. side: `To Balance b/d ₹12,000`.",
            "Credit Sales: `Mohan Dr. To Sales` → Mohan A/c Dr. side `To Sales A/c ₹25,000`. Total Dr. = ₹37,000.",
            "Sales Return: `Sales Return Dr. To Mohan` → Mohan A/c Cr. side `By Sales Return A/c ₹3,000`.",
            "Cash + Discount: `Cash Dr. 20,000, Discount Allowed Dr. 500 To Mohan 20,500` → Cr. side `By Cash ₹20,000` & `By Discount Allowed ₹500`. Total Cr. = ₹23,500.",
            "Difference = ₹37,000 (Dr) − ₹23,500 (Cr) = ₹13,500 Debit Balance!",
          ],
          solutionFormat: {
            kind: "ledger",
            title: "Mohan's Account (Debtor · Personal A/c)",
            drRows: [
              { date: "Apr 01", particulars: "To Balance b/d", amount: "12,000" },
              { date: "Apr 06", particulars: "To Sales A/c", amount: "25,000" },
            ],
            crRows: [
              { date: "Apr 14", particulars: "By Sales Return A/c", amount: "3,000" },
              { date: "Apr 22", particulars: "By Cash A/c", amount: "20,000" },
              { date: "Apr 22", particulars: "By Discount Allowed A/c", amount: "500" },
              { date: "Apr 30", particulars: "By Balance c/d", amount: "13,500", isBalance: true },
            ],
            drTotal: "37,000",
            crTotal: "37,000",
            postTotalDrRows: [
              { date: "May 01", particulars: "To Balance b/d", amount: "13,500", isBalance: true },
            ],
            balanceNote:
              "Dr. side (₹37,000) > Cr. side (₹23,500) ⇒ ₹13,500 Debit Balance (Totals ke neeche May 01 ko 'To Balance b/d' khula!).",
          },
          hinglishExplanation:
            "Option (A) sahi hai! Kyunki Mohan A/c ka Debit total ₹37,000 Credit total ₹23,500 se bada hai, closing entry Cr side par `By Balance c/d ₹13,500` likhkar match hogi — aur May 1 ko Dr side par `To Balance b/d ₹13,500` khulega (Debit Balance).",
        },
        {
          id: "ch0-ex3-bad-debt-recovery",
          topic: "Bad Debts & Bad Debts Recovered",
          difficulty: "Exam",
          questionType: "Practical Problem",
          question:
            "Last year ₹10,000 due from Suresh were written off as Bad Debts. This year, Suresh unexpectedly pays ₹6,000 in cash. Credit kis account ko milega aur kyun?",
          options: [
            "Credit Bad Debts Recovered A/c (Nominal Income) — Suresh A/c pehle hi close ho chuka hai!",
            "Credit Suresh A/c (Personal A/c) kyunki paise Suresh se aaye hain",
            "Credit Bad Debts A/c kyunki pichhle saal debit hua tha",
            "Credit Capital A/c directly as capital gain",
          ],
          correctIndex: 0,
          workingSteps: [
            "Jab pichhle saal Bad Debts write-off hua tha (`Bad Debts Dr. To Suresh`), Suresh ka account ZERO hokar close ho chuka tha.",
            "Aaj jab ₹6,000 mile, toh Cash aaya (`Cash A/c Dr. 6,000`).",
            "Agar Suresh ko Credit karenge toh Suresh humara Creditor ban jaayega (galat!). Isliye recovery ko `Bad Debts Recovered A/c` (Nominal Income → P&L Cr.) mein Credit karte hain.",
          ],
          hinglishExplanation:
            "Sahi jawab (A)! Exam mein har student jaldbazi mein 'To Suresh A/c' kar deta hai — yaad rakho, dead/written-off debtor se paisa aaye toh `Cash A/c Dr. / To Bad Debts Recovered A/c` hota hai!",
          whyDrCrLogic: "Cash (+Asset → Dr.); Bad Debts Recovered (+Revenue/Gain → Cr.)",
        },
        {
          id: "ch0-ex4-tf-bank-personal",
          topic: "Account Classification (ICAI Q1)",
          difficulty: "Tricky",
          questionType: "True / False (ICAI Q1)",
          question:
            "State True or False with Reason: 'Bank Account and Outstanding Wages Account are both Real Accounts because they appear in the Balance Sheet.'",
          options: [
            "FALSE — Bank is an Artificial Personal A/c and Outstanding Wages is a Representative Personal A/c.",
            "TRUE — All Balance Sheet Assets and Liabilities are classified as Real Accounts.",
          ],
          correctIndex: 0,
          workingSteps: [
            "Step 1: Check Bank A/c — Bank ek corporate body/institution hai jo hamare behalf par paisa rakhti hai → Artificial Personal Account.",
            "Step 2: Check Outstanding Wages A/c — Yeh un workers/employees ko represent karta hai jinko mazdoori dena baaki hai → Representative Personal Account.",
            "Step 3: Sirf Balance Sheet mein aane se koi account Real nahin banta (Debtors & Creditors bhi Personal Accounts hain).",
          ],
          hinglishExplanation:
            "Statement **FALSE** hai! Cash = Real A/c, par Bank = Artificial Personal A/c, aur Outstanding/Prepaid = Representative Personal A/c. ICAI 2-mark True/False mein reason ke bina marks nahin milte!",
        },
        {
          id: "ch0-ex5-tf-double-entry",
          topic: "Accounting Equation & Capital",
          difficulty: "Exam",
          questionType: "Practical Problem",
          question:
            "On 31st March 2027, Total Assets of a firm are ₹4,80,000, Outside Liabilities are ₹1,40,000. During the year proprietor introduced ₹50,000 fresh capital, earned Net Profit ₹90,000, and withdrew ₹30,000 drawings. Find Opening Capital on 1st April 2026.",
          options: ["₹2,30,000", "₹3,40,000", "₹2,90,000", "₹2,50,000"],
          correctIndex: 0,
          workingSteps: [
            "Step 1: Closing Capital = Total Assets − Outside Liabilities = 4,80,000 − 1,40,000 = ₹3,40,000.",
            "Step 2: Closing Capital = Opening Capital + Fresh Capital + Profit − Drawings.",
            "Step 3: 3,40,000 = Opening Cap + 50,000 + 90,000 − 30,000 ⇒ Opening Cap = 3,40,000 − 1,10,000 = ₹2,30,000.",
          ],
          hinglishExplanation:
            "Sahi jawab **₹2,30,000**! Reverse equation use karni hai: Closing Cap = ₹3,40,000 → Drawings (+30k) wapas add karo, Profit (−90k) aur Fresh Cap (−50k) less karo = ₹2,30,000!",
          calcHint: "480000 - 140000 = 340000 + 30000 - 90000 - 50000 =",
        },
      ],
    },
  ],
};
