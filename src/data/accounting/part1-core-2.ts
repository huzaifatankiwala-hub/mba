import type { StudyChapter } from "@/data/accounting-types";

export const part1Core2Chapters: StudyChapter[] = [
  {
    id: "ch3-brs",
    badge: "03",
    group: "core",
    moduleLabel: "Module 1 · Bank Control",
    title: "Bank Reconciliation Statement (BRS & Adjusted Cash Book)",
    marksWeightage: "5–10 Marks (Guaranteed!)",
    updateNote:
      "Jan / May / Sept 2027 ICAI Pattern: Overdraft BRS aur 31st March Adjusted Cash Book dono high-yield hain. Rough mein 'Minus (−) Sign Method' se check karo, aur fair answer mein Add/Less headings + Working Note (CB vs PB Mirror) neat likho!",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "ch4-brs-bridge",
    diagramIds: ["ch4-brs-bridge"],
    workingNotesBlueprint: {
      title: "ICAI Working Notes & Step-Marks Blueprint (Ch 03 · BRS)",
      subtitle:
        "ICAI BRS solutions mein 2–3 marks Adjusted Cash Book (agar year-end adjustment puchha ho) aur 7–8 marks proper Add/Less statement with clear timing-vs-error reason narration par milte hain.",
      items: [
        {
          wnLabel: "W.N. 1 · Filter First",
          topic: "Adjusted Cash Book vs BRS Only Split",
          howToMake:
            "Pehle decide karo: Bank Charges, Interest, Direct Deposit, Dishonoured Cheque, aur CB errors → Adjusted Cash Book mein. Unpresented/Uncleared cheques & Bank's own errors → SIRF BRS mein!",
          icaiPreference:
            "Statement ke upar 'Bank Reconciliation Statement as on 31st March 2027' aur 'Details | Amount (₹)' 2 columns zaroor banao.",
        },
        {
          wnLabel: "W.N. 2 · Rough Sign Check",
          topic: "Overdraft Sign Verification (100% Error-Free)",
          howToMake:
            "Rough sheet par Favourable = (+) aur Overdraft = (−) likhkar normal target-book plus/minus apply karo; final sign bata dega ki answer Favourable hai ya Overdraft!",
          icaiPreference:
            "Final balance ke aage '(Cr. / Favourable)' ya '(Dr. / Overdraft)' clearly mention karna mandatory hai.",
        },
        {
          wnLabel: "W.N. 3 · Narration Precision",
          topic: "Cheque Issued vs Cleared Partial Amounts",
          howToMake:
            "Agar ₹22,000 ke cheques issue hue aur ₹14,000 31 March tak present hue → Working mein `(₹22,000 − ₹14,000) = ₹8,000 Unpresented` explicitly dikhao.",
          icaiPreference:
            "Single column mein Add/Less mix karne par marks kat-te hain — clean inner & outer amount columns maintain karo.",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Formats & Dr/Cr Logic",
        items: [
          {
            id: "ch4-f1-brs-statement",
            topic: "BRS (+/- Statement Format)",
            name: "Bank Reconciliation Statement Format: Start from Cash Book Dr. (Favourable)",
            formatSpec: {
              kind: "statement",
              entityHeader: "In the Books of M/s Aarav Traders",
              title: "Bank Reconciliation Statement",
              periodHeader: "As on 31st March, 2027",
              subtitle: "Starting with Debit (Favourable) Balance as per Cash Book = ₹1,20,000",
              headers: ["Particulars (Reason of Difference)", "Details (₹)", "Amount (₹)"],
              rows: [
                {
                  particulars: "Balance as per Cash Book (Dr. / Favourable)",
                  outerCol: "1,20,000",
                  isHeader: true,
                },
                {
                  particulars: "Add: Cheques issued but not yet presented for payment",
                  innerCol: "35,000",
                  sideHint: "Add",
                  indent: 1,
                },
                {
                  particulars: "Add: Interest credited by Bank (not in Cash Book)",
                  innerCol: "4,500",
                  sideHint: "Add",
                  indent: 1,
                },
                {
                  particulars: "Add: Direct deposit by customer Mr. X into Bank",
                  innerCol: "18,000",
                  sideHint: "Add",
                  indent: 1,
                },
                { particulars: "Total Additions", outerCol: "57,500", isSubTotal: true },
                { particulars: "Subtotal", outerCol: "1,77,500", isSubTotal: true },
                {
                  particulars: "Less: Cheques deposited into bank, not yet cleared",
                  innerCol: "28,000",
                  sideHint: "Less",
                  indent: 1,
                },
                {
                  particulars: "Less: Bank charges & Standing order Insurance paid by Bank",
                  innerCol: "7,500",
                  sideHint: "Less",
                  indent: 1,
                },
                { particulars: "Total Deductions", outerCol: "(35,500)", isSubTotal: true },
                {
                  particulars: "Balance as per Pass Book (Cr. / Favourable)",
                  outerCol: "1,42,000",
                  isTotal: true,
                },
              ],
            },
            decoders: [
              {
                symbolOrLine: "Cash Book Dr. vs Passbook Cr.",
                fullTitle: "Ulta Mirror Relationship!",
                side: "Both",
                meaning:
                  "Hamare liye Bank paisa = Asset (Cash Book Dr. = Favourable). Bank ke liye hamara paisa = Liability (Passbook Cr. = Favourable)!",
                whyDrOrCr:
                  "Jab aap paise jama karte ho: Aapke Cash Book mein DEBIT (+Asset), par Bank aapke Passbook mein CREDIT (+Liability) karta hai!",
                howDerived:
                  "Bank Overdraft mein bilkul ulta: Cash Book Cr. = Passbook Dr. (Unfavourable).",
              },
              {
                symbolOrLine: "Unpresented Cheques (+ Add)",
                fullTitle: "Cash Book Kam Ho Gaya, Passbook Abhi Bada Hai",
                side: "Dr",
                meaning:
                  "Humne supplier ko cheque kaatkar diya → Cash Book mein TURANT minus kar diya, par supplier abhi bank nahin gaya → Passbook abhi bhi bada hai!",
                whyDrOrCr: "Cash Book se Passbook par pahunchne ke liye Cash Book ko badhao → ADD!",
                howDerived:
                  "Target book (Passbook) check karo — agar Target bada hai toh ADD, Target chhota hai toh LESS.",
              },
            ],
            hinglishOrigin:
              "BRS koi Ledger Account ya Journal entry nahin hai! Yeh mahine ke end mein trader aur bank ke records ke beech time-lag (cheque clearing delay) aur bank charges ki wajah se aaye difference ko match karne ki ek statement hai.",
            whenToUse:
              "Jab question mein dono Cash Book aur Pass Book ke beech differences diye hon (either normal balance ya Overdraft).",
            workedExample:
              "CB = ₹1,20,000 → +35,000 (Unpresented) +4,500 (Int) +18,000 (Direct) −28,000 (Uncleared) −7,500 (Charges) = ₹1,42,000 Passbook Cr.!",
            examTrap:
              "Agar question mein 'Balance as per Cash Book (Cr.) / Overdraft' diya ho, toh ya toh saare Add/Less ulte karo YA 'Minus (−) Sign Method' use karo (sabse safe!).",
            workingNotesGuide: {
              title: "W.N. 1 — Difference Extraction & Partial Cheque Schedule",
              steps: [
                "Jab partial clearing (e.g. ₹22k issued, ₹14k presented), CB casting error, ya wrong carry-forward diya ho, pehle W.N. 1 mein difference amount derive karo.",
                "BRS ke neeche 3-line working note mein `(Cheques Issued − Cleared before 31 Mar)` aur `Cash Book Casting Error (+/−)` ka calculation dikhao.",
              ],
              icaiTip:
                "ICAI mein har valid Add/Less item ko 1 mark aur final Passbook balance label ('Cr. / Favourable' vs 'Dr. / Overdraft') ko 1 mark milta hai!",
            },
            chartId: "ch4-brs-chart",
          },
          {
            id: "ch4-f2-adjusted-cb",
            topic: "Adjusted Cash Book (Year-End)",
            name: "Adjusted Cash Book Format + Final BRS (What Goes Where?)",
            formatSpec: {
              kind: "ledger",
              entityHeader: "In the Books of M/s Aarav Traders",
              title: "Adjusted Cash Book (Bank Column Only)",
              periodHeader: "For the period ended 31st March, 2027",
              subtitle: "Sirf Cash Book ke omissions aur Cash Book ki galtiyan yahan aati hain!",
              drRows: [
                { date: "Mar 31", particulars: "To Balance b/d (Unadjusted)", amount: "1,20,000" },
                { date: "Mar 31", particulars: "To Interest Credited by Bank", amount: "4,500" },
                { date: "Mar 31", particulars: "To Customer Direct Deposit", amount: "18,000" },
              ],
              crRows: [
                { date: "Mar 31", particulars: "By Bank Charges", amount: "1,500" },
                {
                  date: "Mar 31",
                  particulars: "By Insurance Premium (Standing Order)",
                  amount: "6,000",
                },
                {
                  date: "Mar 31",
                  particulars: "By Balance c/d (Adjusted CB)",
                  amount: "1,35,000",
                  isBalance: true,
                },
              ],
              drTotal: "1,42,500",
              crTotal: "1,42,500",
              postTotalDrRows: [
                {
                  date: "Apr 01",
                  particulars: "To Balance b/d (Adjusted CB for B/S!)",
                  amount: "1,35,000",
                  isBalance: true,
                },
              ],
              balanceNote:
                "Adjusted Cash Book = ₹1,35,000 (yahi Balance Sheet mein jaayega!). Ab BRS mein sirf Unpresented (+₹35,000) aur Uncleared (−₹28,000) bache ⇒ 1,35,000 + 35,000 − 28,000 = ₹1,42,000 Passbook!",
            },
            decoders: [
              {
                symbolOrLine: "Items Inside Adjusted CB",
                fullTitle: "Cash Book Errors & Bank Advices Already Processed",
                side: "Both",
                meaning:
                  "Bank charges, Interest credited/debited, Dishonoured cheque/B/R, Direct customer payment, Cash Book casting/posting error.",
                whyDrOrCr:
                  "Bank ne asli mein paisa kaata/jodha hai par humari Cash Book mein entry chhoot gayi thi — Balance Sheet ke liye sahi Bank balance chahiye!",
                howDerived:
                  "31st March ko Final Accounts banane se pehle Cash Book update karna mandatory hota hai.",
              },
              {
                symbolOrLine: "Items ONLY in BRS (Never in Adjusted CB)",
                fullTitle: "Timing Differences & Bank's Own Errors",
                side: "Both",
                meaning:
                  "(1) Cheques issued but not presented, (2) Cheques deposited but not cleared, (3) Wrong debit/credit by Bank in Passbook.",
                whyDrOrCr:
                  "Kyunki hum apni Cash Book mein Sahi entries pehle hi kar chuke hain — ab galti ya delay Bank side par hai!",
                howDerived:
                  "Cash Book ko galat cheez ke liye change nahin karte, sirf BRS mein reconcile karte hain.",
              },
            ],
            hinglishOrigin:
              "Saal ke beech mein normal BRS banakar kaam chal jaata hai, par 31 March ko Balance Sheet mein 'Cash at Bank' ka TRUE balance likhne ke liye pehle Cash Book ko update (Adjust) karna zaroori hota hai!",
            whenToUse:
              "Jab question explicitly bole: 'Prepare Adjusted Cash Book and then BRS on 31st March'.",
            workedExample:
              "Adjusted CB balance ₹1,35,000 + ₹35,000 (Unpresented) − ₹28,000 (Uncleared) = ₹1,42,000 Passbook!",
            examTrap:
              "Kabhi bhi 'Cheques issued not yet presented' ko Adjusted Cash Book mein mat daal dena — yeh timing difference hai, sirf BRS mein jaata hai!",
            workingNotesGuide: {
              title: "Step 1: Adjusted CB → Step 2: BRS with Timing Items ONLY",
              steps: [
                "Jab question mein 'as on 31st March prepare Adjusted Cash Book and BRS' likha ho, pehle Bank Column Ledger close karke `By Balance c/d ₹1,35,000` nikaalo (yahi Balance Sheet Asset banega).",
                "Phir BRS mein starting balance `Adjusted Cash Book ₹1,35,000` rakhkar SIRF unpresented & uncleared cheques dikhao!",
              ],
              icaiTip:
                "Adjusted CB ke baad wali BRS bahut chhoti (3–4 lines) hoti hai — galti se Bank Charges dubara BRS mein mat daal dena!",
            },
            chartId: "ch4-brs-chart",
          },
          {
            id: "ch4-f3-passbook-brs",
            topic: "Reverse Start: Passbook (Cr. / Overdraft)",
            name: "BRS Starting from Pass Book Balance (Favourable Cr. & Overdraft Dr.)",
            formatSpec: {
              kind: "statement",
              entityHeader: "In the Books of M/s Kunal Enterprises",
              title: "Bank Reconciliation Statement (Pass Book Start)",
              periodHeader: "As on 31st March, 2027",
              subtitle: "Starting with Overdraft (Debit) Balance as per Pass Book = ₹45,000",
              headers: ["Particulars (Target: Reach Cash Book)", "Details (₹)", "Amount (₹)"],
              rows: [
                {
                  particulars: "Overdraft (Dr. / Unfavourable) Balance as per Pass Book",
                  outerCol: "45,000",
                  isHeader: true,
                },
                {
                  particulars: "Add: Cheques issued but not yet presented for payment",
                  innerCol: "18,000",
                  sideHint: "Add",
                  indent: 1,
                },
                {
                  particulars: "Add: Wrong Credit given by Bank in Pass Book (reduces CB bal)",
                  innerCol: "3,000",
                  sideHint: "Add",
                  indent: 1,
                },
                {
                  particulars: "Add: Payment side of Cash Book overcast",
                  innerCol: "2,000",
                  sideHint: "Add",
                  indent: 1,
                },
                { particulars: "Total Additions", outerCol: "23,000", isSubTotal: true },
                { particulars: "Subtotal", outerCol: "68,000", isSubTotal: true },
                {
                  particulars: "Less: Cheques deposited, not yet cleared by bank",
                  innerCol: "14,000",
                  sideHint: "Less",
                  indent: 1,
                },
                {
                  particulars: "Less: Overdraft interest & charges debited in Pass Book only",
                  innerCol: "4,000",
                  sideHint: "Less",
                  indent: 1,
                },
                { particulars: "Total Deductions", outerCol: "(18,000)", isSubTotal: true },
                {
                  particulars: "Overdraft (Cr. / Unfavourable) Balance as per Cash Book",
                  outerCol: "50,000",
                  isTotal: true,
                },
              ],
            },
            decoders: [
              {
                symbolOrLine: "Passbook Overdraft (Dr.) → Target = Cash Book",
                fullTitle: "Ulte Direction Mein Sochne Ka Tarika",
                side: "Both",
                meaning:
                  "Jab starting point Pass Book ho, toh poochho: 'Cash Book mein kya balance hai?' Cheques issued par Cash Book ne OD badha diya (+18k OD), par Pass Book mein kam OD dikh raha hai — isliye CB tak aane ke liye OD mein ADD (+18k) kiya!",
                whyDrOrCr:
                  "Overdraft minus-sign check: −45,000 (PB OD) − 18,000 (Chq issued, CB aur neeche!) − 3,000 (Wrong PB Cr) − 2,000 (CB payment overcast) + 14,000 (Uncleared chq, CB mein +14k tha) + 4,000 (Bank charges, CB mein +4k upar tha) = −50,000 ⇒ ₹50,000 Cash Book Overdraft!",
                howDerived:
                  "Minus-sign check kabhi dhokha nahin deta — chahe starting Pass Book ho ya Cash Book!",
              },
            ],
            hinglishOrigin:
              "Exam mein 50% questions Pass Book balance (Cr. Favourable ya Dr. Overdraft) se shuru hote hain! Students Cash Book ke rules rat-te hain aur Passbook start aane par ulta kar baith-te hain — yeh dedicated format aur minus-sign verification us error ko zero kar deta hai.",
            whenToUse:
              "Jab question mein 'Balance as per Pass Book (Cr.)' ya 'Overdraft as per Pass Book (Dr.)' starting figure diya ho.",
            workedExample:
              "PB Overdraft ₹45,000 + ₹18,000 (Unpresented) + ₹3,000 (Wrong Bank Cr) + ₹2,000 (CB Pay Overcast) − ₹14,000 (Uncleared) − ₹4,000 (Bank Int/Chg) = **₹50,000 Cash Book Overdraft (Cr.)**!",
            examTrap:
              "Wrong Credit by Bank in Passbook: Passbook balance favourable side (+3,000) chala gaya (OD ghat gaya), par Cash Book waisa ka waisa hai (OD zyada hai) → Passbook OD se CB OD aane par ADD (+3,000) hoga!",
            workingNotesGuide: {
              title: "Rough Sign Check: PB (−45,000) → CB (−50,000)",
              steps: [
                "Jab Pass Book balance se shuru karke Cash Book balance dhoondhna ho, top margin mein rough signs `(+), (−)` check kar lo.",
                "Fair copy mein clean Add/Less table likhkar final line par `(Cr. / Overdraft)` ya `(Dr. / Favourable)` zaroor likho.",
              ],
              icaiTip:
                "Final balance ke aage '(Cr. / Overdraft)' ya '(Dr. / Favourable)' likhna mandatory hai — sirf ₹50,000 likhne par 1 mark kat jaata hai!",
            },
            chartId: "ch4-brs-chart",
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules & Shortcuts",
        items: [
          {
            id: "ch4-r1-golden-plus-minus",
            title: "BRS 'Target Book Mirror' + Overdraft Minus-Sign Hack (100% Guarantee)",
            mode: "working-shortcut",
            timeSaved: "Zero Sign Confusion",
            problemType: "Har baar Overdraft wale BRS mein Add aur Less ulta ho jaata hai!",
            ruleChain: [
              "Fav Start: Normal (+/−)",
              "OD Start: Put (−) Sign in front",
              "Apply SAME Fav (+/−) rules",
              "Final (−) = Opposite Book OD!",
            ],
            stepByStep: [
              "Step 1: Normal Favourable rule yaad rakho: Jo action target book ko **badhaye** → **+**, jo **ghataye** → **−**.",
              "Step 2: Agar question mein **Overdraft (Unfavourable)** balance diya ho, toh apni rough calculation mein starting balance ko **NEGATIVE (`−`)** likh lo (e.g. `−50,000`)!",
              "Step 3: Ab bina kuch ulta soche **Wahi Normal + / −** lagao (`+Unpresented`, `−Uncleared`, `−Bank Charges`, `+Interest Cr`)!",
              "Step 4: Jo sign final answer mein aaye — agar `−` bacha toh **Overdraft in Other Book**, agar `+` ho gaya toh **Favourable Balance in Other Book**!",
            ],
            workedExample:
              "Overdraft as per Cash Book = ₹40,000 (`−40,000`). Chq issued not presented ₹12,000 (`+12,000`); Chq deposited not cleared ₹8,000 (`−8,000`); Bank charges ₹1,000 (`−1,000`). Net = −40,000 + 12,000 − 8,000 − 1,000 = `−37,000` ⇒ **Overdraft as per Passbook ₹37,000**! (Exam format mein `Overdraft 40,000` ko positive rakhkar Add `8k + 1k` aur Less `12k` likh dena = `37,000`!).",
            pitfallWarning:
              "Exam mein presentation Overdraft (Add/Less) headings ke saath neat likhna — rough mein `−` sign check karne se answer 100% kabhi galat nahin hoga!",
            chartId: "ch4-brs-chart",
          },
          {
            id: "ch4-r2-adjusted-cb-filter",
            title: "Adjusted Cash Book vs BRS-Only 10-Second Sorting Rule",
            mode: "golden-rule",
            timeSaved: "Saves 4 Marks",
            problemType:
              "31st March ke question mein confuse hona ki kaun sa item Adjusted CB mein jaayega aur kaun sa BRS mein",
            ruleChain: [
              "CB Omissions / CB Errors → Adjusted Cash Book",
              "Unpresented / Uncleared Cheques → ONLY BRS",
              "Bank's Own Wrong Debit/Credit → ONLY BRS",
              "Dishonoured Cheque / Bills → Adjusted Cash Book!",
            ],
            stepByStep: [
              "Step 1: Har item se poochho: 'Kya meri Cash Book mein asli entry chhoot gayi ya galat hui?' Haan → **Adjusted Cash Book**!",
              "Step 2: Bank Charges, Overdraft Interest, Direct Deposit, Standing Order LIC, Dividend collected, Dishonoured Cheque, Cash Book Undercast/Overcast → sab Adjusted Cash Book mein!",
              "Step 3: Agar cheque sahi date par CB mein likha gaya aur sirf Bank clearing pending hai (Unpresented / Uncleared), ya Bank ne khud galti ki → **SIRF BRS** mein!",
            ],
            workedExample:
              "Cheque ₹5,000 recorded in CB, omitted to be sent to bank → Cash Book galti se bada dikh raha hai → Adjusted CB Cr. (`By Contra/Rectification ₹5,000`)!",
            pitfallWarning:
              "Adjusted Cash Book banne ke baad BRS mein BHI wahi item dubara mat likh dena — double effect ho jaayega!",
            chartId: "ch4-brs-chart",
          },
          {
            id: "ch4-r3-confuse-mat-hona",
            title:
              "Confuse Mat Hona (Ch 03 BRS Traps): 'Omitted to Bank', Overcast/Undercast & Wrong Bank Entry",
            mode: "golden-rule",
            timeSaved: "Saves 4–5 Marks",
            problemType:
              "Subtle CB/PB errors jahan BRS aur Adjusted Cash Book ki entries mix ho jaati hain",
            ruleChain: [
              "Recorded in CB, Omitted to Bank → Adjusted CB Cr. (NOT BRS!)",
              "Receipt Overcast = CB (+) | Payment Overcast = CB (−)",
              "Bank's Own Wrong Dr/Cr → ONLY BRS (NEVER Adjusted CB!)",
            ],
            stepByStep: [
              "Trap 1 ('Cheque Recorded in CB but Omitted to be Banked' vs 'Deposited, Not Yet Cleared'): Normal BRS mein dono same (`−` from CB Fav) behave karte hain; PAR **Adjusted Cash Book** wale sawal mein 'Omitted to bank' **Cash Book ki galti hai (Adjusted CB Cr.)**, jabki 'Deposited not cleared' **SIRF BRS** mein jaata hai!",
              "Trap 2 (Overcast vs Undercast Direction): CB **Receipt (Dr)** overcast → CB balance badha hua hai (`+`). CB **Payment (Cr)** overcast → CB balance ghata hua hai (`−`). PB **Withdrawal** overcast → PB kam hua (`−`); PB **Deposit** overcast → PB badha (`+`).",
              "Trap 3 (Discounted Bill Dishonoured + Noting Charges): Bank turant Passbook se kaat leta hai (PB ↓). Agar Adjusted CB bana rahe ho toh Cash Book Cr. mein Party/Debtors ke naam se record karo!",
              "Trap 4 (Cheque Issued ₹10,000, Entered in CB Cash Column / Wrong Amount ₹1,000): Bank column mein kam likha ya likha hi nahin → Yeh Cash Book error hai → Adjusted CB mein rectify hoga!",
            ],
            workedExample:
              "Starting CB Fav: Bank wrongly credited our a/c ₹4,000 (PB +4,000 upar) & CB payment side overcast ₹1,500 (CB −1,500 neeche). Normal BRS to PB: Add +4,000 & Add +1,500! Adjusted CB case: ₹1,500 CB Receipt Dr. side fix hoga, aur ₹4,000 sirf BRS mein Add hoga!",
            pitfallWarning:
              "Bank ki galti (e.g. 'Bank wrongly debited ₹2,000 belonging to another customer') ko KABHI Adjusted Cash Book mein mat likhna — bank khud rectify karega, hum sirf BRS mein dikhate hain!",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory & True/False",
        items: [
          {
            id: "ch4-t1-causes-purpose",
            topic: "Why Differences Arise Between Cash Book & Pass Book",
            hinglishExplanation:
              "BRS isliye banaya jaata hai kyunki: (1) Timing differences (cheque issue kiya par party bank nahin gayi, ya deposit kiya par clear nahin hua), (2) Bank ne kuch entries sidhe ki (charges, interest, standing instruction, ECS) jo humein Passbook dekhne par pata chalin, (3) Clerical errors (casting/wrong entry by trader or bank).",
            englishDefinition:
              "A Bank Reconciliation Statement is a statement prepared mainly to reconcile the difference between the Bank balance shown by the Cash Book and Bank Pass Book on a particular date due to timing differences, unrecorded bank transactions, and errors.",
            keywords: ["Timing differences", "Bank Pass Book", "Cash Book", "reconcile"],
            propertiesOrRules: [
              {
                label: "Prepared By",
                text: "Always prepared by the CUSTOMER (Account Holder / Business), NOT by the Bank!",
              },
              {
                label: "Part of Ledger?",
                text: "NO — BRS is merely a memorandum statement, NOT a part of double entry books.",
              },
              {
                label: "Credit Bal in PB",
                text: "Means Favourable Deposit balance for customer; Debit Bal in PB = Bank Overdraft.",
              },
            ],
            exceptionsOrTraps: [
              "True/False Trap: 'Bank Reconciliation Statement is prepared by the Bank at the end of every month' → FALSE! It is prepared by the business/account holder.",
              "True/False Trap: 'Debit balance in Passbook indicates favourable balance' → FALSE! Debit balance in Passbook is Bank Overdraft (unfavourable).",
            ],
            exceptionKeywords: ["account holder", "Bank Overdraft"],
            example:
              "Cheque issued on 29 March, presented on 3 April → Causes BRS difference on 31 March.",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "Debit Balance in Cash Book",
            aMeans: "Favourable Balance (Asset — humara paisa bank mein jama hai).",
            b: "Debit Balance in Pass Book",
            bMeans: "Unfavourable Balance / Bank Overdraft (Bank humse paisa maang raha hai).",
            whyDifferent:
              "Dono books opposite perspectives se likhi jaati hain: Customer ki book mein Bank = Asset (Dr+), jabki Bank ki book mein Customer = Liability (Cr+).",
            examTip: "CB Dr. = PB Cr. (Favourable); CB Cr. = PB Dr. (Overdraft).",
          },
          {
            a: "Normal BRS",
            aMeans:
              "Sabhi timing differences, bank items aur errors ek hi BRS statement mein Add/Less hote hain.",
            b: "Adjusted Cash Book + BRS",
            bMeans:
              "Bank charges, interest, direct deposits & CB errors pehle Cash Book mein post hote hain; BRS mein sirf unpresented, uncleared & bank errors jaate hain.",
            whyDifferent:
              "31 March Balance Sheet mein sahi Cash at Bank figure dikhane ke liye Adjusted Cash Book zaroori hai.",
            examTip:
              "Agar question mein 'after adjusting cash book' likha ho toh Adjusted CB zaroor banana!",
          },
          {
            a: "Cheque Recorded in CB, Omitted to be Sent to Bank",
            aMeans:
              "Cheque office drawer mein hi padha hai — bank bheja hi nahin gaya, par CB Bank column Dr. kar diya!",
            b: "Cheque Deposited into Bank, Not Yet Cleared",
            bMeans: "Bank mein jama ho gaya hai, bas clearing ke 2–3 din lag rahe hain.",
            whyDifferent:
              "Adjusted Cash Book question mein 'Omitted to bank' humari apni book ki galti hai isliye **Adjusted CB Cr.** mein jaata hai; jabki 'Not yet cleared' **SIRF BRS** mein rehta hai!",
            examTip:
              "Note: Agar cheque deposited date 31 March se PEHLE ki ho aur sirf clearing 3 April ko hui → SIRF BRS!",
          },
          {
            a: "CB Receipt Side Overcast vs Payment Side Overcast",
            aMeans:
              "Receipt (Dr.) overcast = CB balance zyada dikh raha hai; Payment (Cr.) overcast = CB balance kam dikh raha hai.",
            b: "PB Deposit Side Overcast vs Withdrawal Side Overcast",
            bMeans:
              "Passbook Credit (Deposit) overcast = PB zyada; Passbook Debit (Withdrawal) overcast = PB kam.",
            whyDifferent:
              "Bank ki Passbook mein columns CB se ulte hote hain (Receipt = Cr Deposit, Payment = Dr Withdrawal) — pehle balance upar gaya ya neeche ye check karo, phir Target Book rule lagao!",
            examTip:
              "CB Credit side overcast means Cash Book is LESS (not more!) — signs dhyan se check karo!",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Examples & Practice",
        items: [
          {
            id: "ch4-ex1-overdraft-brs",
            topic: "Overdraft BRS (Cash Book Cr. to Pass Book)",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "On 31st March 2027, Bank Cash Book showed an Overdraft (Cr.) of ₹54,000. (1) Cheques issued ₹22,000 of which ₹14,000 were presented by 31 March; (2) Cheques deposited ₹18,000 not yet collected; (3) Bank debited ₹1,200 as overdraft interest & ₹300 as charges; (4) Receipt side of Cash Book was undercast by ₹2,000. Find Balance as per Pass Book.",
            options: [
              "₹63,500 Overdraft (Dr.) as per Pass Book",
              "₹44,500 Overdraft (Dr.) as per Pass Book",
              "₹67,500 Overdraft (Dr.) as per Pass Book",
              "₹59,500 Favourable (Cr.) as per Pass Book",
            ],
            correctIndex: 0,
            workingSteps: [
              "Minus-Sign Check Method: Start CB Overdraft = −54,000.",
              "(1) Unpresented cheques = 22,000 − 14,000 = ₹8,000 (Passbook abhi +8,000 upar hai → +8,000).",
              "(2) Uncleared cheques = ₹18,000 (Passbook mein abhi jama nahin hue → −18,000).",
              "(3) Bank debited Interest ₹1,200 + Charges ₹300 = ₹1,500 (Passbook aur kam hua → −1,500).",
              "(4) Receipt side of CB undercast ₹2,000 (CB ₹2,000 kam dikh raha hai → Passbook +2,000 upar hai → +2,000).",
              "Final = −54,000 + 8,000 − 18,000 − 1,500 + 2,000 = −63,500 ⇒ **₹63,500 Overdraft (Dr.) as per Pass Book**!",
            ],
            solutionFormat: {
              kind: "statement",
              title: "Bank Reconciliation Statement (Overdraft Presentation)",
              subtitle: "Starting with Overdraft as per Cash Book (Cr.)",
              headers: ["Particulars", "Details (₹)", "Amount (₹)"],
              rows: [
                {
                  particulars: "Overdraft as per Cash Book (Cr.)",
                  outerCol: "54,000",
                  isHeader: true,
                },
                {
                  particulars: "Add: Cheques deposited, not yet cleared",
                  innerCol: "18,000",
                  sideHint: "Add",
                  indent: 1,
                },
                {
                  particulars: "Add: Bank interest & charges debited by Bank (1,200 + 300)",
                  innerCol: "1,500",
                  sideHint: "Add",
                  indent: 1,
                },
                { particulars: "Subtotal", outerCol: "73,500", isSubTotal: true },
                {
                  particulars: "Less: Cheques issued, not yet presented (22,000 − 14,000)",
                  innerCol: "8,000",
                  sideHint: "Less",
                  indent: 1,
                },
                {
                  particulars: "Less: Receipt side of Cash Book undercast",
                  innerCol: "2,000",
                  sideHint: "Less",
                  indent: 1,
                },
                {
                  particulars: "Overdraft as per Pass Book (Dr.)",
                  outerCol: "63,500",
                  isTotal: true,
                },
              ],
            },
            hinglishExplanation:
              "Option (A) **₹63,500 Overdraft** 100% accurate hai! Dekho Minus-Sign method ne seconds mein exact Add/Less nikaal diya!",
            calcHint: "-54000 + 8000 - 18000 - 1500 + 2000 =",
          },
          {
            id: "ch4-ex2-adjusted-cb-calc",
            topic: "Adjusted Cash Book & Pass Book Balance",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "Unadjusted Cash Book shows Dr. balance ₹85,000. On scrutiny: (a) Bank paid LIC premium ₹4,000 under standing order; (b) Customer directly paid ₹11,000 into bank; (c) Cheque of ₹6,000 issued to supplier not yet presented; (d) Bank wrongly credited ₹3,000 belonging to another customer. Find Adjusted Cash Book Balance for Balance Sheet.",
            options: ["₹92,000", "₹98,000", "₹95,000", "₹89,000"],
            correctIndex: 0,
            workingSteps: [
              "Adjusted Cash Book mein sirf CB omissions/errors aate hain: (a) LIC paid ₹4,000 (−) & (b) Direct deposit ₹11,000 (+).",
              "(c) Unpresented cheque ₹6,000 = Timing diff → ONLY BRS (Adjusted CB mein NAHIN).",
              "(d) Bank's wrong credit ₹3,000 = Bank error → ONLY BRS (Adjusted CB mein NAHIN).",
              "Adjusted CB = 85,000 + 11,000 − 4,000 = **₹92,000**!",
            ],
            hinglishExplanation:
              "Sahi jawab **₹92,000**! Agar kisi ne ₹6,000 ya ₹3,000 ko Adjusted CB mein daal diya toh galat ho jaayega — wo dono sirf BRS mein adjust honge!",
          },
          {
            id: "ch4-ex3-tf-brs",
            topic: "BRS Concept (ICAI Q1)",
            difficulty: "Basic",
            questionType: "True / False (ICAI Q1)",
            question:
              "State True or False: 'Cheques deposited in bank and dishonoured by the bank are not recorded in the Adjusted Cash Book.'",
            options: [
              "FALSE — Dishonoured cheque must be credited in the Adjusted Cash Book (reversing the earlier debit when deposited).",
              "TRUE — Dishonour is a timing difference shown only in BRS.",
            ],
            correctIndex: 0,
            workingSteps: [
              "Jab customer ka cheque mila tha, humne Cash Book Debit (Bank +) kiya tha.",
              "Agar wo dishonour ho gaya, toh asli Bank balance kam hai — Adjusted Cash Book mein Credit (`By Customer A/c`) karke reverse karna zaroori hai!",
            ],
            hinglishExplanation:
              "Statement **FALSE** hai! Cheque dishonour koi timing difference nahin hai — wo sach mein bounce ho chuka hai, isliye Adjusted CB mein aata hai.",
          },
          {
            id: "ch4-ex4-passbook-start",
            topic: "Reverse Start: Pass Book Cr. to Cash Book",
            difficulty: "Tricky",
            questionType: "Practical Problem",
            question:
              "Pass Book shows Cr. (Favourable) balance ₹60,000. (1) Cheque deposited ₹15,000 not yet collected by bank; (2) Cheque issued ₹9,000 not yet presented; (3) Payment side of Cash Book was overcast by ₹1,000. Find Balance as per Cash Book.",
            options: ["₹65,000 Dr.", "₹55,000 Dr.", "₹67,000 Dr.", "₹53,000 Dr."],
            correctIndex: 0,
            workingSteps: [
              "Start = Pass Book ₹60,000 (Target = Cash Book!).",
              "(1) Cheque deposited not cleared: CB bada hai (+15,000) ⇒ +15,000.",
              "(2) Cheque issued not presented: CB chhota hai (−9,000) ⇒ −9,000.",
              "(3) Payment side of CB overcast ₹1,000: CB mein zyada payment likhi gayi thi toh CB ₹1,000 chhota dikh raha hai ⇒ −1,000!",
              "Cash Book Balance = 60,000 + 15,000 − 9,000 − 1,000 = **₹65,000 Dr.**!",
            ],
            hinglishExplanation:
              "Sahi jawab **₹65,000 Dr.**! Trick dekho: Jab Target = Cash Book ho, toh har item mein bas poochho 'Cash Book Passbook se bada hai ya chhota?' Payment overcast hone se CB aur ghat gaya tha (−1,000)!",
          },
        ],
      },
    ],
  },

  {
    id: "ch4-inventories",
    badge: "04",
    group: "core",
    moduleLabel: "Module 1 · AS 2 Valuation",
    title: "Inventories (FIFO, Weighted Average, NRV & Stock Date Reconciliation)",
    marksWeightage: "5–10 Marks",
    updateNote:
      "Jan / May / Sept 2027 ICAI Focus: Physical Stock Count BEFORE (e.g., 25 Mar) ya AFTER (e.g., 5 Apr) 31st March, Abnormal/Slow-moving stock separation, aur Perpetual Weighted Average Store Ledger (FIFO + WAvg only; AS 2 mein LIFO prohibited hai).",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "ch5-inventory-timeline",
    diagramIds: ["ch5-inventory-timeline"],
    workingNotesBlueprint: {
      title: "ICAI Working Notes & Valuation Blueprint (Ch 04 · Inventories)",
      subtitle:
        "ICAI Stock Valuation questions mein COGS computation (GP% on Cost vs Sales conversion), Abnormal goods adjustment, aur NRV comparison sab alag Working Notes mein maange jaate hain.",
      items: [
        {
          wnLabel: "W.N. 1 · GP Margin Split",
          topic: "Normal Sales vs Abnormal/Loss Sales Separation",
          howToMake:
            "Total Sales mein se pehle Abnormal goods ki actual sale price hatao, phir bachi Normal Sales par `GP%` lagakar Cost of Normal Goods Sold nikaalo (`1/4 on Cost = 1/5 on Sales`).",
          icaiPreference:
            "Statement heading ke upar clearly likho: 'Statement of Valuation of Inventory as on 31st March, 2027' with Working & Amount columns.",
        },
        {
          wnLabel: "W.N. 2 · Ownership Test",
          topic: "Goods in Transit, Consignment & Sale on Approval",
          howToMake:
            "Show separate working for Goods sent on Approval (add at Cost) and Goods lying with Consignee (Cost + proportionate non-recurring expenses, NOT Selling Price!).",
          icaiPreference:
            "Physical custody ki jagah legal ownership basis cite karne par full step marks milte hain.",
        },
        {
          wnLabel: "W.N. 3 · AS 2 NRV Test",
          topic: "Item-by-Item Lower of Cost or NRV",
          howToMake:
            "Normal stock ke saath damaged/slow-moving lots merge mat karo — table banakar har item ka Lower(Cost, NRV) alag dikhao.",
          icaiPreference:
            "LIFO AS 2 mein invalid hai; closing stock valuation ke saath 'as per AS 2' footnote likho.",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Formats & Dr/Cr Logic",
        items: [
          {
            id: "ch5-f1-stock-recon",
            topic: "Counted AFTER 31st March (Backward Roll-Back)",
            name: "Stock Date Reconciliation Format (Counted After 31 March: 5 Apr → 31 Mar)",
            formatSpec: {
              kind: "statement",
              entityHeader: "In the Books of M/s Horizon Traders",
              title: "Statement of Valuation of Inventory",
              periodHeader: "As on 31st March, 2027",
              subtitle:
                "Physical Verification took place AFTER Year-End on 5th April 2027 = ₹2,40,000",
              headers: ["Particulars (Adjustments from 1 Apr to 5 Apr)", "Working", "Amount (₹)"],
              rows: [
                {
                  particulars: "Physical Stock as on 5th April 2027 (Given)",
                  outerCol: "2,40,000",
                  isHeader: true,
                },
                {
                  particulars:
                    "Add: Cost of Goods Sold between 1–5 April (Sales ₹50k, GP 20% on Sales)",
                  innerCol: "50,000 × 80%",
                  sideHint: "Add",
                  indent: 1,
                },
                {
                  particulars:
                    "Add: Goods sent on Sale or Return basis (at Cost, awaiting approval)",
                  innerCol: "12,000",
                  sideHint: "Add",
                  indent: 1,
                },
                {
                  particulars: "Total Additions (40,000 + 12,000)",
                  outerCol: "52,000",
                  isSubTotal: true,
                },
                {
                  particulars: "Less: Purchases received & included in stock between 1–5 April",
                  innerCol: "(30,000)",
                  sideHint: "Less",
                  indent: 1,
                },
                {
                  particulars: "Less: Sales Returns received back between 1–5 April (at Cost)",
                  innerCol: "(8,000)",
                  sideHint: "Less",
                  indent: 1,
                },
                {
                  particulars: "Value of Closing Inventory as on 31st March 2027",
                  outerCol: "2,54,000",
                  isTotal: true,
                },
              ],
            },
            decoders: [
              {
                symbolOrLine: "Sales Added Back at COST",
                fullTitle: "Why Cost Price (Never Selling Price!)?",
                side: "Dr",
                meaning:
                  "1–5 April ke beech ₹50,000 ki sales hui (GP 20% on sales). 31 March ko wo goods godown mein the, toh hum unka COST (₹40,000) add karenge.",
                whyDrOrCr:
                  "Inventory AS-2 mein Cost ya NRV par value hoti hai, Profit margin include nahin karte!",
                howDerived:
                  "GP Margin Conversion: 20% on Sales = 25% on Cost! (GP / Cost = 20 / 80 = 1/4).",
              },
              {
                symbolOrLine: "Goods on Approval (Customer's Hand)",
                fullTitle: "Ownership Still With Seller → Add Back!",
                side: "Dr",
                meaning:
                  "Customer ne abhi approve nahin kiya, par physical count mein humare godown mein nahin dikhe. Ownership humari hai → Closing Stock mein ADD karo!",
                whyDrOrCr: "Closing Stock Trading A/c Cr. aur Asset badhta hai.",
                howDerived: "Legal ownership test (not mere physical custody!).",
              },
            ],
            hinglishOrigin:
              "Badi factories mein ek hi din (31 March raat 12 baje) sab kuch count karna impossible hota hai. Isliye counting 4–5 din aage ya peeche hoti hai — par Balance Sheet mein exact 31 March ka figure dikhane ke liye beech ki transactions adjust karte hain.",
            whenToUse:
              "Har Stock-taking date mismatch question mein (Ch 5 ka 80% exam weightage yahi hai!).",
            workedExample:
              "5 Apr Stock ₹2,40,000 + Cost of Apr Sales ₹40,000 + Goods on Approval ₹12,000 − Apr Purchases ₹30,000 − Apr Sales Returns Cost ₹8,000 = ₹2,54,000!",
            examTrap:
              "Read carefully: GP '25% on COST' diya hai ya '25% on SALES'! Agar Sales ₹1,00,000 par GP = 25% on Cost diya ho, toh Cost = 1,00,000 × 100/125 = ₹80,000 (GP ₹20,000), ₹75,000 nahin!",
            workingNotesGuide: {
              title: "W.N. 1 — Cost of Goods Sold (1–5 Apr) & GP Conversion",
              steps: [
                "Jab GP on Cost diya ho, Abnormal sale/loss included ho, ya invoice receipt vs physical receipt dates alag hon, tab alag W.N. 1 banao.",
                "Table ke neeche likho: `(i) Normal Sales = Total Sales − Abnormal Sales`, `(ii) GP = 20% on Sales`, `(iii) Cost of Sales Added Back = Normal Cost + Abnormal Cost`.",
              ],
              icaiTip:
                "Step marking mein sirf final figure sahi hone ke alawa har sahi adjustment line (Purchases, Sales Cost, Returns Cost) ko alag 1–2 marks milte hain!",
            },
          },
          {
            id: "ch5-f3-stock-forward",
            topic: "Counted BEFORE 31st March (Forward Roll)",
            name: "Stock Date Reconciliation Format (Counted Before 31 March: 25 Mar → 31 Mar)",
            formatSpec: {
              kind: "statement",
              entityHeader: "In the Books of M/s Horizon Traders",
              title: "Statement of Valuation of Inventory (Forward Method)",
              periodHeader: "As on 31st March, 2027",
              subtitle:
                "Physical Verification took place BEFORE Year-End on 25th March 2027 = ₹1,80,000",
              headers: ["Particulars (Adjustments from 26 Mar to 31 Mar)", "Working", "Amount (₹)"],
              rows: [
                {
                  particulars: "Physical Stock as on 25th March 2027 (Given)",
                  outerCol: "1,80,000",
                  isHeader: true,
                },
                {
                  particulars: "Add: Purchases received into godown (26–31 March)",
                  innerCol: "45,000",
                  sideHint: "Add",
                  indent: 1,
                },
                {
                  particulars: "Add: Sales Returns received back (26–31 March) at Cost",
                  innerCol: "12,000 × 80%",
                  sideHint: "Add",
                  indent: 1,
                },
                {
                  particulars: "Total Additions (45,000 + 9,600)",
                  outerCol: "54,600",
                  isSubTotal: true,
                },
                {
                  particulars:
                    "Less: Cost of Goods Sold delivered (26–31 March) (Sales ₹60k, GP 20%)",
                  innerCol: "60,000 × 80%",
                  sideHint: "Less",
                  indent: 1,
                },
                {
                  particulars: "Less: Purchase Returns dispatched out (26–31 March)",
                  innerCol: "5,000",
                  sideHint: "Less",
                  indent: 1,
                },
                {
                  particulars: "Total Deductions (48,000 + 5,000)",
                  outerCol: "(53,000)",
                  isSubTotal: true,
                },
                {
                  particulars: "Value of Closing Inventory as on 31st March 2027",
                  outerCol: "1,81,600",
                  isTotal: true,
                },
              ],
            },
            decoders: [
              {
                symbolOrLine: "Forward Roll = Chronological Time Flow!",
                fullTitle: "25 March se 31 March Aage Badho (Opposite of 5 April Roll-Back!)",
                side: "Both",
                meaning:
                  "25 March ke baad jo maal godown mein AAYA (Purchases + Sales Returns) wo 31 March ko stock badhata hai (+ADD). Jo maal godown se GAYA (COGS + Purchase Returns) wo stock ghatata hai (−LESS)!",
                whyDrOrCr:
                  "5 April wale backward statement ka bilkul ulta hota hai kyunki yahan hum Future (31 Mar) ki taraf ja rahe hain, Past ki taraf nahin!",
                howDerived:
                  "Real-life rule: `Closing Stock (31 Mar) = Stock (25 Mar) + Inflows (26–31 Mar) − Outflows (26–31 Mar)`.",
              },
            ],
            hinglishOrigin:
              "Kai baar ICAI exam mein 5 April (After 31 March) ke badle **25 March (Before 31 March)** ka physical stock de deta hai! Agar kisi student ne sirf backward rule rata hai toh wo Purchases minus kar dega aur answer galat ho jaayega — isliye Forward Reconciliation format alag se yaad rakhna zaroori hai.",
            whenToUse: "Jab physical stock taking 31 March se pehle (23–28 March) hui ho.",
            workedExample:
              "25 Mar Stock ₹1,80,000 + Purchases ₹45,000 + Sales Returns Cost ₹9,600 − COGS ₹48,000 − Purchase Return ₹5,000 = ₹1,81,600!",
            examTrap:
              "Sales Return ₹12,000 par customer ne wapas bheja — usse Selling Price ₹12,000 par nahin, **Cost Price (₹9,600)** par add karna!",
            workingNotesGuide: {
              title: "W.N. 1 — Cost of Sales & Sales Return (26–31 March)",
              steps: [
                "Jab stock verification 31 March se pehle (e.g. 25 March) hui ho, Forward Roll use karo.",
                "Inflows (Purchases, Sales Returns at Cost) aur Outflows (Cost of Sales, Purchase Returns) ko chronological 26–31 March bracket mein check karo.",
              ],
              icaiTip:
                "Date bracket '26th March to 31st March' heading mein likhne se examiner turant samajh jaata hai ki aapne Forward method sahi lagaya hai.",
            },
          },
          {
            id: "ch5-f2-fifo-store-ledger",
            topic: "Store Ledger (FIFO Method)",
            name: "FIFO Perpetual Store Ledger Card Format",
            formatSpec: {
              kind: "matrix",
              entityHeader: "In the Stores Dept. of M/s Omega Manufacturing",
              title: "Stores Ledger Card (FIFO Method — First In, First Out)",
              periodHeader: "For the month of April, 2027",
              subtitle:
                "Purana batch pehle issue hoga; Closing Stock hamesha LATEST purchase rates par bachta hai!",
              headers: [
                "Date",
                "Receipts (Qty × Rate)",
                "Issues (Qty × Rate)",
                "Closing Balance (Qty × Rate = ₹)",
              ],
              rows: [
                ["Apr 01", "Op. Stock: 100 @ ₹10", "—", "100 @ ₹10 = ₹1,000"],
                ["Apr 05", "200 @ ₹12 = ₹2,400", "—", "100 @ ₹10 + 200 @ ₹12 = ₹3,400"],
                ["Apr 10", "—", "150 units: (100@10 + 50@12) = ₹1,600", "150 @ ₹12 = ₹1,800"],
                ["Apr 18", "100 @ ₹14 = ₹1,400", "—", "150 @ ₹12 + 100 @ ₹14 = ₹3,200"],
              ],
            },
            decoders: [
              {
                symbolOrLine: "FIFO Lot Tracking",
                fullTitle: "Batch-Wise Layers Kept Separate",
                side: "Both",
                meaning:
                  "FIFO mein alag-alag price wale batches ko merge nahin karte — purana khatam hone par naya batch touch hota hai.",
                whyDrOrCr:
                  "Rising prices (Inflation) mein FIFO sabse kam Cost of Goods Sold (COGS) aur sabse zyada Closing Stock + Profit dikhata hai!",
                howDerived: "Physical flow assumption: Pehle aaya maal pehle bika.",
              },
              {
                symbolOrLine: "Weighted Average Rate",
                fullTitle: "Recalculate Rate ONLY on New Purchase!",
                side: "Both",
                meaning:
                  "Weighted Avg Rate = Total Balance ₹ ÷ Total Balance Qty. Issue karte waqt rate change NAHIN hota, sirf naya purchase aane par update hota hai!",
                whyDrOrCr:
                  "Price fluctuations ko smooth karta hai aur AS-2 ke mutabik valid method hai (LIFO AS-2 mein banned hai!).",
                howDerived: "Moving Weighted Average formula.",
              },
            ],
            hinglishOrigin:
              "Saal bhar alag-alag daam par raw material aata rehta hai. Year-end par bache huye 250 units ki value kis rate par lagayein? FIFO aur Weighted Average uska systematic Store Ledger tareeka hain.",
            whenToUse: "Store Ledger numericals aur Periodic vs Perpetual Inventory comparison.",
            workedExample:
              "Apr 10 ko 150 units issue kiye: FIFO se 100 purane ₹10 wale + 50 naye ₹12 wale = ₹1,600 COGS. Agar Weighted Avg hota toh Apr 05 ke baad avg rate = 3,400 ÷ 300 = ₹11.33/unit!",
            examTrap:
              "AS 2 (Valuation of Inventories) ke mutabik **LIFO allowed NAHIN hai** — sirf FIFO, Specific Identification ya Weighted Average allowed hain!",
            workingNotesGuide: {
              title: "Lot Break-Up Column inside Issues & Balance",
              steps: [
                "Jab ek issue mein 2 alag-alag purane lots mix hokar jaayein (e.g., 100 @ ₹10 + 50 @ ₹12), issue column mein bracket break-up dikhao.",
                "Balance column mein har bache hue lot ko `+` ya new line par alag rate ke saath likho taaki agle issue mein galti na ho.",
              ],
              icaiTip:
                "AS 2 footnote zaroor add karo: 'Closing inventory is valued on FIFO basis as permitted by AS 2'.",
            },
          },
          {
            id: "ch5-f4-weighted-avg-ledger",
            topic: "Store Ledger (Moving Weighted Avg)",
            name: "Weighted Average Perpetual Store Ledger Card Format",
            formatSpec: {
              kind: "matrix",
              entityHeader: "In the Stores Dept. of M/s Omega Manufacturing",
              title: "Stores Ledger Card (Moving Weighted Average Method)",
              periodHeader: "For the month of April, 2027",
              subtitle:
                "Rule: Rate SIRF naye Purchase par recalculate hota hai — Issue karte waqt wahi running average rate lagta hai!",
              headers: [
                "Date",
                "Receipts (Qty × Rate = ₹)",
                "Issues (Qty × W.Avg Rate = ₹)",
                "Balance (Qty | Total ₹ | Avg Rate)",
              ],
              rows: [
                ["Apr 01", "Op. Stock: 100 @ ₹10 = ₹1,000", "—", "100 units | ₹1,000 | @ ₹10.00"],
                ["Apr 05", "200 @ ₹13 = ₹2,600", "—", "300 units | ₹3,600 | @ ₹12.00 (3,600÷300)"],
                [
                  "Apr 10",
                  "—",
                  "150 @ ₹12.00 = ₹1,800",
                  "150 units | ₹1,800 | @ ₹12.00 (No Recalc!)",
                ],
                ["Apr 18", "100 @ ₹16 = ₹1,600", "—", "250 units | ₹3,400 | @ ₹13.60 (3,400÷250)"],
              ],
            },
            decoders: [
              {
                symbolOrLine: "Weighted Avg Rate = Total ₹ ÷ Total Qty",
                fullTitle: "Kabh Recalculate Karna Hai & Kabh Nahin?",
                side: "Both",
                meaning:
                  "Apr 05 ko ₹1,000 + ₹2,600 = ₹3,600 divided by 300 units = **₹12.00**. Apr 10 ko 150 units issue huye @ ₹12.00 = ₹1,800 (bache 150 units ₹1,800 par). Apr 18 ko naya purchase ₹1,600 aate hi naya avg = ₹3,400 ÷ 250 = **₹13.60**!",
                whyDrOrCr:
                  "Yeh cost fluctuations ko smooth karta hai aur AS 2 ke mutabik FIFO ke saath standard recommended cost formula hai!",
                howDerived: "Moving Weighted Average Perpetual Inventory formula.",
              },
            ],
            hinglishOrigin:
              "Chemicals, liquids, aur bulk raw material mein alag-alag batches mix ho jaate hain — wahan FIFO practical nahin hota! Isliye ICAI Perpetual Weighted Average Store Ledger alag se poochhta hai.",
            whenToUse:
              "Jab question bole 'Value issues and closing stock under Weighted Average Method (Perpetual)'.",
            workedExample:
              "Apr 18 Closing Stock = 250 units @ ₹13.60 = **₹3,400** (jabki same data FIFO par Closing Stock ₹3,700 aaya hota!).",
            examTrap:
              "Simple Average `(₹10 + ₹13) ÷ 2 = ₹11.50` MAT laga dena! Hamesha **Weighted Average (Total Cost ÷ Total Units)** lagana hota hai!",
            workingNotesGuide: {
              title: "Rate Update Formula inside Balance Column",
              steps: [
                "Har naye purchase row ke baad Balance cell mein `(Previous Value + New Purchase Cost) ÷ (Prev Qty + New Qty)` neatly bracket mein show karo.",
                "Issue date par rate recalculate MAT karo — pichhle closing balance wale weighted rate par hi issue value karo.",
              ],
              icaiTip:
                "Rounding difference (₹1–₹2) hone par Total Balance ₹ sahi rakho — rate ko 2 decimals aur final stock value ko exact `Prev ₹ + Receipts ₹ − Issues ₹` check karo!",
            },
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules & Shortcuts",
        items: [
          {
            id: "ch5-r1-nrv-item-by-item",
            title: "AS-2 Item-by-Item NRV Comparison Rule (Global Total Rule TRAP!)",
            mode: "golden-rule",
            timeSaved: "Saves 4–5 Marks",
            problemType: "3–4 items ka Cost aur NRV diya ho — total compare karein ya alag-alag?",
            ruleChain: [
              "Compare EACH Item Individually",
              "Take Lower(Cost, NRV) per item",
              "Sum them up!",
              "NEVER compare Total Cost vs Total NRV",
            ],
            stepByStep: [
              "Step 1: Har product (Item A, Item B, Item C) ka Cost aur NRV alag line mein likho.",
              "Step 2: Har item ke liye individually `Min(Cost, NRV)` select karo.",
              "Step 3: Un sab selected values ko add karo — wahi AS-2 Closing Inventory hai!",
              "Step 4: Abnormal / Damaged goods ko normal stock se alag karke unki exact NRV (Selling Price − Repair/Selling Cost) par value karo!",
            ],
            workedExample:
              "Item A (Cost 100, NRV 120 → 100); Item B (Cost 100, NRV 70 → 70). Correct AS-2 Value = 100 + 70 = **170**! (Total Cost 200 vs Total NRV 190 dekhkar 190 mat likh dena!).",
            pitfallWarning:
              "Raw Material Special Rule: Agar Finished Product Cost par ya usse upar bik raha hai, toh Raw Material ko Cost par hi rakho (bhale uski replacement cost gir gayi ho)!",
          },
          {
            id: "ch5-r2-gp-margin-fraction",
            title: "GP % on Cost ↔ GP % on Sales 1-Second Fraction Table",
            mode: "calc-trick",
            timeSaved: "Saves 2 Mins",
            problemType:
              "Question mein 'GP is 25% on Cost' diya ho par tumhare paas Sales figure ho",
            ruleChain: [
              "1/4 on Cost = 1/5 on Sales",
              "1/3 on Cost = 1/4 on Sales",
              "1/5 on Cost = 1/6 on Sales",
              "Formula: r/(100+r) on Sales",
            ],
            stepByStep: [
              "Agar GP **on Cost** = `1/x` hai, toh GP **on Sales** = `1/(x+1)` ban jaata hai!",
              "20% on Cost (1/5) = 16.67% on Sales (1/6). 25% on Cost (1/4) = 20% on Sales (1/5). 33.33% on Cost (1/3) = 25% on Sales (1/4).",
              "Isse turant `Cost of Goods Sold = Sales − GP` mil jaata hai!",
            ],
            workedExample:
              "Sales = ₹1,50,000, GP = 25% on Cost (1/4) ⇒ GP = 1/5 of 1,50,000 = ₹30,000 ⇒ COGS = ₹1,20,000!",
            pitfallWarning:
              "Agar 1/4 on Sales diya hai toh seedha Sales × 25% kar dena — koi conversion nahin chahiye!",
          },
          {
            id: "ch5-r3-confuse-mat-hona",
            title:
              "Confuse Mat Hona (Ch 04 Inventory Traps): Forward vs Backward Signs, Goods-in-Transit, Consignment & Raw Material NRV",
            mode: "golden-rule",
            timeSaved: "Saves 5–6 Marks",
            problemType:
              "Stock reconciliation date direction, Sales Cost vs SP, Raw Material replacement price drop & Consignment stock",
            ruleChain: [
              "Backward (5 Apr → 31 Mar): +Sales Cost, −Purchases",
              "Forward (25 Mar → 31 Mar): +Purchases, −Sales Cost",
              "Goods Invoiced Pre-31 Mar Delivered Post-31 Mar → ADD!",
            ],
            stepByStep: [
              "Trap 1 (Backward vs Forward Sign Flip): Jab count 31 March ke **BAAD** (e.g. 5 April) ho toh 1–5 April ki Sales (Cost par!) **ADD** aur Purchases **LESS** karo. Par jab count 31 March se **PEHLE** (e.g. 25 March) hua ho toh 26–31 March ki Purchases **ADD** aur Sales (Cost par!) **LESS** karo!",
              "Trap 2 (Sales Returns Between Dates): Agar 1–5 April ke beech customer ne maal return kiya toh godown stock 5 April ko badh gaya tha → Backward (`5 Apr → 31 Mar`) jaate waqt Sales Return ka **Cost LESS** karo!",
              "Trap 3 (Invoice Received Before 31 Mar, Physical Delivery in April): Agar supplier ne 29 March ko bill kaat kar goods bhej diye (risk humara, Purchase Book mein record ho chuka) aur goods 3 April ko pahunche → 31 March stock mein **ADD (Goods-in-Transit)** karo!",
              "Trap 4 (Consignment Inventory Expenses): Consignee ke paas bache stock mein sirf Consignor ke + Consignee ke **Non-Recurring** expenses (Freight, Octroi, Unloading) add hote hain — **Godown Rent, Selling/Advertising, Storage Insurance KABHI add nahin hote!**",
              "Trap 5 (Raw Material NRV Exception): Agar Raw Material ka market price ₹100 se gir kar ₹80 ho jaaye, par usse banne wala Finished Product ₹150 Cost ke mukable ₹165 mein bik raha ho → Raw Material ko **Cost ₹100** par hi value karo (₹80 par nahin!).",
            ],
            workedExample:
              "Stock on 25 Mar = ₹2,00,000 (Forward!). Purchases 26–31 Mar = ₹40,000, Sales = ₹75,000 (GP 20% on Sales ⇒ Cost = ₹60,000). Stock on 31 Mar = 2,00,000 + 40,000 − 60,000 = ₹1,80,000!",
            pitfallWarning:
              "Reconciliation mein Sales aur Sales Return HAMESHA **COST PRICE** par adjust hote hain — Selling Price par kabhi mat add/less karna!",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory & True/False",
        items: [
          {
            id: "ch5-t1-as2-exclusions",
            topic: "Cost of Inventory & What is EXCLUDED (AS 2)",
            hinglishExplanation:
              "Inventory ki Cost mein Purchase Price + Non-refundable Taxes + Freight Inward + Conversion Cost (Direct Labour & Production Overheads) aate hain. Par 4 cheezein Cost mein KABHI add nahin hotin: Abnormal wastage, Storage cost (unless production stage mein zaroori ho), Admin overheads, aur Selling/Distribution overheads!",
            englishDefinition:
              "Inventories should be valued at the lower of cost and net realisable value (NRV). Net Realisable Value is the estimated selling price in the ordinary course of business less the estimated costs of completion and the estimated costs necessary to make the sale.",
            keywords: ["lower of cost and net realisable value", "NRV", "Abnormal", "Selling"],
            propertiesOrRules: [
              {
                label: "Include",
                text: "Purchase cost (net of Trade Discount), Import Duty, Carriage Inward, Direct Manufacturing Overheads.",
              },
              {
                label: "Exclude",
                text: "Abnormal loss, General Admin overheads, Selling & Distribution cost, Interest (normally), GST input credit refundable.",
              },
              {
                label: "LIFO Rule",
                text: "LIFO (Last In First Out) is NOT permitted under AS 2 / Ind AS 2.",
              },
            ],
            exceptionsOrTraps: [
              "True/False Trap: 'Goods lying with consignee at year end are included in consignor's inventory at Invoice Price' → FALSE! Included at Cost (or NRV if lower), NOT Invoice Price.",
              "True/False Trap: 'Periodic inventory system gives continuous stock balance after every transaction' → FALSE! Perpetual system gives continuous balance; Periodic relies on physical count.",
            ],
            exceptionKeywords: ["Cost", "Perpetual"],
            example:
              "Selling price ₹100, Broker commission ₹10, Freight to buyer ₹5 → NRV = 100 − 10 − 5 = ₹85.",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "Periodic Inventory System",
            aMeans:
              "Saal ke end mein godown ginkar Closing Stock nikaalna; COGS = Op Stock + Purch − Cl Stock.",
            b: "Perpetual Inventory System",
            bMeans:
              "Har purchase aur sale par turant Store Ledger update karna (real-time running balance).",
            whyDifferent:
              "Periodic mein normal wastage/theft alag se nahin dikhta (COGS mein chhup jaata hai); Perpetual har loss ko turant pakad leta hai.",
            examTip:
              "Perpetual mein physical count sirf verification/audit ke liye hota hai, periodic ki tarah value dhoondhne ke liye nahin!",
          },
          {
            a: "Cost of Inventory",
            aMeans: "Purchase + Conversion + Bringing inventory to present location & condition.",
            b: "Net Realisable Value (NRV)",
            bMeans:
              "Estimated Selling Price − Estimated Completion Cost − Estimated Selling Expenses.",
            whyDifferent:
              "NRV Market Value nahin hai — Market Replacement Cost raw material kharidne ka price hai, jabki NRV bechkar net haath mein aane wala paisa hai.",
            examTip:
              "Closing Stock Trading A/c mein Lower of Cost or NRV par aata hai (Prudence!).",
          },
          {
            a: "Backward Reconciliation (5 Apr → 31 Mar)",
            aMeans:
              "Physical stock 31 March ke BAAD count hua — ab pichhe 31 March ki taraf aana hai.",
            b: "Forward Reconciliation (25 Mar → 31 Mar)",
            bMeans:
              "Physical stock 31 March se PEHLE count hua — ab aage 31 March ki taraf badhna hai.",
            whyDifferent:
              "Backward mein pichhe jaane ke liye beech mein biki cheezein wapas jodo (`+Cost of Sales`) aur kharidi cheezein hatao (`−Purchases`); Forward mein exact ulta (`+Purchases, −Cost of Sales`)!",
            examTip:
              "Question ki counting date sabse pehle circle karo — March 25 aur April 5 mein poora sign ulta ho jaata hai!",
          },
          {
            a: "Normal Stock Sales Adjustment",
            aMeans: "Sales × (1 − GP% on Sales) se Cost nikaalkar add/less karte hain.",
            b: "Abnormal / Slow-Moving Goods Included in Period Sales",
            bMeans:
              "In par normal GP% mat lagao! Pehle Total Sales se Abnormal Sale Price ghatao, phir Abnormal ka Exact Cost alag add/less karo!",
            whyDifferent:
              "Abnormal goods profit par nahin balki discount/loss par bikte hain — un par normal 25% GP lagane se Cost galat niklegi!",
            examTip:
              "ICAI 10-marker Stock Reconciliation mein ek Abnormal Stock item almost fixed hota hai!",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Examples & Practice",
        items: [
          {
            id: "ch5-ex1-abnormal-stock-recon",
            topic: "Stock Date Reconciliation + Abnormal Goods (Classic ICAI 10-Marker)",
            difficulty: "Tricky",
            questionType: "Practical Problem",
            question:
              "Physical Stock on 7th April 2027 was valued at ₹3,60,000. Between 1st April & 7th April: (1) Sales were ₹91,000 (Normal GP = 25% on Cost); (2) Purchases made were ₹50,000 out of which ₹10,000 goods arrived on 9th April; (3) Goods costing ₹20,000 were sold on 4th April at a special loss of ₹4,000 (included in ₹91,000 sales above!). Find Inventory as on 31st March 2027.",
            options: ["₹4,00,000", "₹3,90,000", "₹3,92,800", "₹3,84,000"],
            correctIndex: 0,
            workingSteps: [
              "Step 1: Total Apr 1–7 Sales = ₹91,000. Abnormal goods sold = Cost ₹20,000 − Loss ₹4,000 = ₹16,000 Selling Price.",
              "Step 2: Normal Sales = 91,000 − 16,000 = ₹75,000. Since GP = 25% on Cost (1/4) = 20% on Sales (1/5), Cost of Normal Sales = 75,000 × 80% = ₹60,000!",
              "Step 3: Total Cost of Goods Sold (1–7 Apr) = Normal ₹60,000 + Abnormal ₹20,000 = ₹80,000.",
              "Step 4: Purchases actually received & counted in 7 Apr stock = 50,000 − 10,000 (received on 9 Apr) = ₹40,000.",
              "Step 5: Stock on 31 March = 3,60,000 + 80,000 (COGS Add back) − 40,000 (Apr Purchases Less) = ₹4,00,000!",
            ],
            solutionFormat: {
              kind: "statement",
              title: "Inventory Valuation Statement as on 31st March 2027",
              headers: ["Particulars", "Working", "Amount (₹)"],
              rows: [
                {
                  particulars: "Physical Stock as on 7th April 2027",
                  outerCol: "3,60,000",
                  isHeader: true,
                },
                {
                  particulars: "Add: Cost of Normal Goods Sold (1–7 Apr)",
                  innerCol: "75,000 × 80%",
                  sideHint: "Add",
                  indent: 1,
                },
                {
                  particulars: "Add: Cost of Abnormal Goods Sold (1–7 Apr)",
                  innerCol: "20,000",
                  sideHint: "Add",
                  indent: 1,
                },
                {
                  particulars: "Total Cost of Goods Sold Added Back",
                  outerCol: "80,000",
                  isSubTotal: true,
                },
                {
                  particulars: "Less: Purchases received between 1–7 Apr (excl. 9 Apr)",
                  innerCol: "50,000 − 10,000",
                  outerCol: "(40,000)",
                  sideHint: "Less",
                  indent: 1,
                },
                {
                  particulars: "Value of Closing Stock as on 31st March 2027",
                  outerCol: "4,00,000",
                  isTotal: true,
                },
              ],
            },
            hinglishExplanation:
              "Option (A) **₹4,00,000** bilkul sahi hai! Yaad rakho: Abnormal sale ko pehle Total Sales se alag karna zaroori hai warna us par bhi GP% lagkar calculation bigad jaati! Aur ₹10,000 ke goods 9 April ko aaye the toh wo 7 April ke count mein the hi nahin — isliye unhe minus mat karna.",
            calcHint: "360000 + 60000 + 20000 - 40000 =",
          },
          {
            id: "ch5-ex2-itemwise-nrv",
            topic: "AS-2 Item-by-Item Valuation",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "Calculate Inventory value under AS 2: Item X (Cost ₹50,000, NRV ₹46,000); Item Y (Cost ₹80,000, NRV ₹95,000); Item Z (Cost ₹30,000, Est. Selling Price ₹34,000, Selling Commission ₹6,000).",
            options: ["₹1,54,000", "₹1,56,000", "₹1,60,000", "₹1,69,000"],
            correctIndex: 0,
            workingSteps: [
              "Item X: Lower of Cost (50,000) & NRV (46,000) = ₹46,000.",
              "Item Y: Lower of Cost (80,000) & NRV (95,000) = ₹80,000.",
              "Item Z: NRV = 34,000 − 6,000 (Selling cost) = ₹28,000. Lower of Cost (30,000) & NRV (28,000) = ₹28,000.",
              "Total AS-2 Inventory Value = 46,000 + 80,000 + 28,000 = ₹1,54,000!",
            ],
            hinglishExplanation:
              "Sahi jawab **₹1,54,000**! Har item alag compare hua aur Item Z mein NRV = Selling Price − Selling Expense (₹28,000) liya gaya.",
          },
          {
            id: "ch5-ex3-fifo-weighted",
            topic: "FIFO vs Weighted Average Closing Stock",
            difficulty: "Basic",
            questionType: "Practical Problem",
            question:
              "Opening Stock: 100 units @ ₹20. Purchases: Apr 5 — 200 units @ ₹22; Apr 12 — 100 units @ ₹26. On Apr 15, 250 units were issued. Find Closing Stock Value under FIFO.",
            options: ["₹3,700", "₹3,375", "₹3,000", "₹3,900"],
            correctIndex: 0,
            workingSteps: [
              "Total units available = 100 + 200 + 100 = 400 units. Issued = 250 units ⇒ Closing Qty = 150 units.",
              "Under FIFO, purane batches pehle gaye: 100 (@ ₹20) + 150 (@ ₹22) = 250 units issued.",
              "Bache 150 units: 50 units (@ ₹22) = ₹1,100 + 100 units (@ ₹26) = ₹2,600 ⇒ Total = ₹3,700!",
            ],
            hinglishExplanation:
              "Option (A) **₹3,700** sahi hai! FIFO mein Closing Stock hamesha sabse aakhri (latest) purchases mein se bachta hai.",
          },
          {
            id: "ch5-ex4-tf-lifo",
            topic: "AS-2 Valuation Rules (ICAI Q1)",
            difficulty: "Basic",
            questionType: "True / False (ICAI Q1)",
            question:
              "State True or False: 'Under AS 2, LIFO method is a standard recommended cost formula for valuing finished goods inventory.'",
            options: [
              "FALSE — AS 2 permits FIFO, Specific Identification, or Weighted Average; LIFO is NOT permitted.",
              "TRUE — Any cost formula including FIFO and LIFO is allowed under AS 2.",
            ],
            correctIndex: 0,
            workingSteps: [
              "Accounting Standard 2 (Valuation of Inventories) explicitly excludes LIFO because it leaves outdated costs in the Balance Sheet.",
            ],
            hinglishExplanation:
              "Statement **FALSE** hai! AS 2 aur Ind AS 2 dono mein **LIFO banned** hai.",
          },
        ],
      },
    ],
  },

  {
    id: "ch5-depreciation",
    badge: "05",
    group: "core",
    moduleLabel: "Module 1 · Fixed Assets (AS 10)",
    title: "Depreciation & Amortisation (SLM, WDV, Provision & Disposal A/c)",
    marksWeightage: "5–10 Marks (Guaranteed!)",
    updateNote:
      "Jan / May / Sept 2027 ICAI Pattern: Machinery A/c (Original Cost) + Provision for Depreciation A/c + Asset Disposal A/c trio, Machine-wise M1/M2/M3 Working Note table, aur Revised AS 10 Prospective Method/Life Change mandatory practice karo!",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "ch6-depreciation-flow",
    diagramIds: ["ch6-depreciation-flow"],
    workingNotesBlueprint: {
      title: "ICAI Working Notes & Depreciation Matrix Guide (Ch 05 · Depreciation)",
      subtitle:
        "Depreciation 10-marker questions mein adhe marks (4–5 marks) Machine-wise Working Note Table (M1, M2, M3) ke hote hain! Ledger mein seedhe figures dalne ki jagah pehle W.N. 1 table banao.",
      items: [
        {
          wnLabel: "W.N. 1 · Put-to-Use Date",
          topic: "Months Calculation for Additions & Disposals",
          howToMake:
            "Har machine ke liye exact months gino — Purchase/Installation ready date se 31st March tak (e.g., 1 Oct → 6/12, 1 July → 9/12). Idle machine ready for use par bhi dep lagta hai!",
          icaiPreference:
            "Balance c/d ke bracket mein har saal `(M1: ₹X + M2: ₹Y)` likhna examiners ko bahut pasand hai.",
        },
        {
          wnLabel: "W.N. 2 · Machine-Wise Matrix",
          topic: "Separate Column Tracking (M1 | M2 | M3 | Total)",
          howToMake:
            "Table columns banao: `Particulars | M1 (₹) | M2 (₹) | M3 (₹) | Total (₹)`. Agar M1 aadhe saal mein bik jaaye, toh sirf M1 column mein pro-rata dep aur Profit/Loss on Sale niklega!",
          icaiPreference:
            "Multi-year questions mein yeh table ledger posting ko 100% error-free bana deta hai.",
        },
        {
          wnLabel: "W.N. 3 · Disposal Transfer",
          topic: "Provision for Depreciation Split",
          howToMake:
            "Provision Method mein bikne wali machine ka SAARA pichhla + current-year depreciation jodkar `Provision for Dep A/c Dr. To Asset Disposal A/c` dikhao.",
          icaiPreference:
            "Sale wale din Book Value vs Sale Proceeds comparison alag W.N. mein show karo.",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Formats & Dr/Cr Logic",
        items: [
          {
            id: "ch6-f1-machinery-vs-provision",
            topic: "Asset Disposal A/c (Provision Method)",
            name: "Machinery Disposal Account Format (Cost, Accumulated Dep & Profit/Loss)",
            formatSpec: {
              kind: "ledger",
              entityHeader: "In the Books of M/s Sterling Industries Ltd.",
              title: "Machinery Disposal Account",
              periodHeader: "For the year ended 31st March, 2027",
              subtitle:
                "Teeno cheezein (Original Cost, Accumulated Dep, Sale Price) ek hi A/c mein aati hain!",
              drRows: [
                {
                  date: "Oct 01",
                  particulars: "To Machinery A/c (Original Cost transferred)",
                  amount: "1,00,000",
                },
              ],
              crRows: [
                {
                  date: "Oct 01",
                  particulars: "By Provision for Depreciation A/c (Total Dep till date)",
                  amount: "36,000",
                },
                { date: "Oct 01", particulars: "By Bank A/c (Sale Proceeds)", amount: "55,000" },
                {
                  date: "Oct 01",
                  particulars: "By Profit & Loss A/c (Loss on Sale — Bal. Fig.)",
                  amount: "9,000",
                  isBalance: true,
                },
              ],
              drTotal: "1,00,000",
              crTotal: "1,00,000",
              balanceNote:
                "Book Value on sale date = 1,00,000 − 36,000 = ₹64,000. Sold for ₹55,000 → Loss ₹9,000 directly Cr. side 'By P&L A/c' par nikla!",
            },
            decoders: [
              {
                symbolOrLine: "Original Cost Transfer (Dr.)",
                fullTitle: "Asset Disposal A/c Dr. To Machinery A/c",
                side: "Dr",
                meaning:
                  "Machinery A/c hamesha Original Cost par chalta hai. Bikne wali machine ki cost wahan se hatane ke liye Machinery Cr. aur Disposal Dr. hota hai.",
                whyDrOrCr:
                  "Bikne wali machine ka Cost balance Machinery A/c se exit karna zaroori hai (−Asset → Cr.).",
                howDerived:
                  "Baki bachi machines abhi bhi Original Cost par Machinery A/c mein dikhengi.",
              },
              {
                symbolOrLine: "Provision for Dep. Transfer (Cr.)",
                fullTitle: "Provision for Dep. A/c Dr. To Asset Disposal A/c",
                side: "Cr",
                meaning:
                  "Jitni machine biki, SIRF USI ka aaj tak ka total depreciation Provision A/c se nikaalkar Disposal ke Cr. mein daalo.",
                whyDrOrCr:
                  "Provision A/c ka normal balance Credit hota hai — use kam karne ke liye Debit aur Disposal Credit!",
                howDerived:
                  "Sale ke saal mein sale date tak ka current-year depreciation pehle lagana mat bhoolna!",
              },
            ],
            hinglishOrigin:
              "Jab company chahati hai ki Balance Sheet ke Notes mein Asset ki Original Cost aur Total Accumulated Depreciation dono alag-alag dikhein, tab seedhe Asset se depreciation nahin ghatate — balki ek alag 'Provision for Depreciation A/c' banate hain!",
            whenToUse:
              "Jab Balance Sheet ya question mein 'Provision for Depreciation A/c' (Accumulated Depreciation) balance diya ho aur partial asset sale ho.",
            workedExample:
              "Cost ₹1,00,000, Total Dep ₹36,000 (incl. current 6 months), Sale ₹55,000 → Book Value ₹64,000 vs ₹55,000 = Loss ₹9,000!",
            examTrap:
              "Sale ke din **1 April se Sale Date tak ka Depreciation** calculate karke pehle `Depreciation A/c Dr. To Provision for Dep.` pass karna zaroori hai — tabhi Total Accumulated Dep complete hoga!",
            workingNotesGuide: {
              title: "W.N. 1 — Accumulated Depreciation on Sold Machine Only",
              steps: [
                "Jab question mein 'Provision for Depreciation A/c' diya ho aur partial asset bika ho, pehle sold machine ka accumulated dep alag jodo.",
                "Year 1 + Year 2 + Current Period (till sale date) depreciation list karke total `₹36,000` derive karo.",
              ],
              icaiTip:
                "Disposal A/c mein P&L profit/loss ko `Balancing Figure` likhna aur date column mein exact sale date (`Oct 01`) dalna mat bhoolna.",
            },
            chartId: "ch6-dep-chart",
          },
          {
            id: "ch6-f3-machinery-prov-pair",
            topic: "Provision for Depreciation Ledger (T-Form)",
            name: "Provision for Depreciation A/c (Accumulated Dep Ledger Format)",
            formatSpec: {
              kind: "ledger",
              entityHeader: "In the Books of M/s Sterling Industries Ltd.",
              title: "Provision for Depreciation Account (10% SLM)",
              periodHeader: "For the year ended 31st March, 2027",
              subtitle:
                "Liability/Contra-Asset Ledger: Opening Balance Cr. | Sale par Disposal Transfer Dr. | Closing Balance c/d Dr.!",
              drRows: [
                {
                  date: "2026 Oct 01",
                  particulars: "To Machinery Disposal A/c (Acc. Dep on Sold M1)",
                  amount: "36,000",
                },
                {
                  date: "2027 Mar 31",
                  particulars: "To Balance c/d (Remaining M2 Acc. Dep)",
                  amount: "45,000",
                  isBalance: true,
                },
              ],
              crRows: [
                {
                  date: "2026 Apr 01",
                  particulars: "By Balance b/d (M1: 31,000 + M2: 30,000)",
                  amount: "61,000",
                },
                {
                  date: "2026 Oct 01",
                  particulars: "By Depreciation A/c (M1 6m till sale)",
                  amount: "5,000",
                },
                {
                  date: "2027 Mar 31",
                  particulars: "By Depreciation A/c (M2 Full Yr)",
                  amount: "15,000",
                },
              ],
              drTotal: "81,000",
              crTotal: "81,000",
              postTotalCrRows: [
                {
                  date: "2027 Apr 01",
                  particulars: "By Balance b/d (M2 Acc. Dep c/f to B/S)",
                  amount: "45,000",
                  isBalance: true,
                },
              ],
              balanceNote:
                "Balance Sheet Presentation (31 Mar 2027): Machinery at Original Cost (M2) ₹1,50,000 Less: Provision for Dep ₹45,000 = Net WDV ₹1,05,000!",
            },
            decoders: [
              {
                symbolOrLine: "Opening Balance on Cr. (Contra-Asset)",
                fullTitle: "Provision Hamesha Credit Balance Hota Hai",
                side: "Cr",
                meaning:
                  "Asset (Machinery) Debit hota hai; uska Accumulated Depreciation opposite Credit side jama hota rehta hai (`By Balance b/d` & `By Depreciation`).",
                whyDrOrCr:
                  "Jab koi machine bikti hai, sirf uski accumulated dep (₹31k + ₹5k = ₹36k) Dr. side `To Machinery Disposal` likhkar nikaal dete hain!",
                howDerived:
                  "Machinery A/c mein sirf Original Cost `₹2,50,000 − Disposal Cost ₹1,00,000 = Closing Cost ₹1,50,000` dikhta hai.",
              },
            ],
            hinglishOrigin:
              "Pichhle card mein humne Machinery Disposal A/c dekha — par ICAI exam mein aam taur par teenon accounts ek saath banane aate hain: (1) Machinery A/c (at Cost), (2) Provision for Depreciation A/c, aur (3) Machinery Disposal A/c. Yahan Provision A/c ka complete handwritten layout diya hai!",
            whenToUse:
              "Jab question bole: 'Prepare Machinery A/c, Provision for Depreciation A/c and Machinery Disposal A/c'.",
            workedExample:
              "M1 Acc. Dep on 1 Apr = ₹31,000 + 6m Dep till 1 Oct ₹5,000 = ₹36,000 transferred to Disposal Dr.; M2 ₹30,000 + ₹15,000 = ₹45,000 Balance c/d!",
            examTrap:
              "Students M1 ke current 6 months (`₹5,000`) ko seedhe Disposal mein credit kar dete hain aur Provision A/c mein nahin dikhate — hamesha pehle `By Depreciation ₹5,000` Provision mein laao, phir full `₹36,000` ek saath Disposal mein transfer karo!",
            workingNotesGuide: {
              title: "Companion Trio Check: Cost − Provision = Net B/S WDV",
              steps: [
                "Har Provision for Depreciation problem mein Machinery A/c (Original Cost), Provision A/c, aur Disposal A/c teeno aapas mein cross-tally hone chahiye.",
                "Closing Machinery A/c (`₹1,50,000`) aur Closing Provision (`₹45,000`) ke saamne M2 tag zaroor likho taaki tally verify ho jaaye.",
              ],
              icaiTip:
                "Post-total `2027 Apr 01 By Balance b/d ₹45,000` dikhana proper ICAI ledger discipline hai.",
            },
            chartId: "ch6-dep-chart",
          },
          {
            id: "ch6-f2-direct-machinery-ledger",
            topic: "Direct Asset Account (No Provision)",
            name: "Standard Machinery Account Format (SLM / WDV Direct Method)",
            formatSpec: {
              kind: "ledger",
              entityHeader: "In the Books of M/s Zenith Logistics",
              title: "Machinery Account — Year 2 (WDV @ 10% p.a. — Without Provision)",
              periodHeader: "For the year ended 31st March, 2027",
              subtitle:
                "Op. WDV 1 Apr 2026: M1 ₹90,000 + M2 ₹57,000 = ₹1,47,000 (Year 1 closing); M1 sold 1 Oct 2026 ₹75,000",
              drRows: [
                {
                  date: "2026 Apr 01",
                  particulars: "To Balance b/d (M1: 90,000 + M2: 57,000)",
                  amount: "1,47,000",
                },
              ],
              crRows: [
                { date: "2026 Oct 01", particulars: "By Bank A/c (M1 Sold)", amount: "75,000" },
                {
                  date: "2026 Oct 01",
                  particulars: "By Depreciation (M1 6m: 90,000 × 10% × 6/12)",
                  amount: "4,500",
                },
                {
                  date: "2026 Oct 01",
                  particulars: "By P&L A/c (Loss on Sale: 85,500 − 75,000)",
                  amount: "10,500",
                },
                {
                  date: "2027 Mar 31",
                  particulars: "By Depreciation (M2 Full Yr: 57,000 × 10%)",
                  amount: "5,700",
                },
                {
                  date: "2027 Mar 31",
                  particulars: "By Balance c/d (M2 Closing WDV)",
                  amount: "51,300",
                  isBalance: true,
                },
              ],
              drTotal: "1,47,000",
              crTotal: "1,47,000",
              postTotalDrRows: [
                {
                  date: "2027 Apr 01",
                  particulars: "To Balance b/d (M2 Opening WDV)",
                  amount: "51,300",
                  isBalance: true,
                },
              ],
              balanceNote:
                "Year 1 (2025–26): M1 ₹1,00,000 + M2 ₹60,000 − Dep (₹10,000 + ₹3,000) = ₹1,47,000 c/d. Year 2 mein M1 bikne aur M2 par ₹5,700 dep ke baad 2027 Apr 01 par sirf M2 = ₹51,300 carry forward hua!",
            },
            decoders: [
              {
                symbolOrLine: "By Balance c/d Split",
                fullTitle: "Separate Tracking M1 + M2 Inside Inner Working",
                side: "Cr",
                meaning: "Balance c/d ke bracket mein hamesha M1, M2, M3 ka separate WDV likho!",
                whyDrOrCr:
                  "Agar M1 bik jaaye toh humein turant pata hoga M1 ki exact WDV ₹90,000 thi aur M2 ki ₹57,000!",
                howDerived:
                  "Examiner split balance dikhane par extra clarity ke full working marks deta hai.",
              },
            ],
            hinglishOrigin:
              "Chhote businesses mein alag Provision account nahin banate — har saal ke end mein seedhe Asset A/c ke Cr. side `By Depreciation` likhkar value ghata dete hain.",
            whenToUse:
              "Jab question mein Provision for Depreciation ka zikr na ho (normal Machinery A/c).",
            workedExample:
              "M1 WDV on 1 Apr 2026 = 90,000. Used for 6 months till 1 Oct 2026 ⇒ Dep = 4,500. Book Value on 1 Oct = 85,500. Sold for 75,000 ⇒ Loss = ₹10,500!",
            examTrap:
              "WDV mein kabhi bhi 6 months ka depreciation Original Cost par mat laga dena — hamesha 1 April ki **Opening WDV** par lagta hai!",
            workingNotesGuide: {
              title: "W.N. 1 — Machine-Wise WDV Split Table (See Next Format!)",
              steps: [
                "Jab ek saal mein 1 se zyada machines active hon ya partial sale ho, har year ke Balance c/d mein `(M1 + M2)` breakup likho.",
                "Sale wale din 3 entries ek hi date (`2026 Oct 01`) par dikhao: `By Bank (Sale)`, `By Depreciation (6m)`, aur `By P&L (Loss)` — teeno ka sum = `₹90,000` M1 Opening WDV!",
              ],
              icaiTip:
                "Agar profit on sale hota, toh Debit side par `2026 Oct 01 To P&L A/c (Profit on Sale)` aata!",
            },
            chartId: "ch6-dep-chart",
          },
          {
            id: "ch6-f4-dep-working-note",
            topic: "Exam Working Note: Machine-Wise Matrix",
            name: "ICAI W.N. 1 Format: Multi-Year Machine-Wise Working Schedule (M1, M2, M3)",
            formatSpec: {
              kind: "matrix",
              entityHeader: "Working Note 1 · Answer Sheet Reference",
              title: "Machine-Wise Depreciation & WDV Computation Schedule (10% WDV)",
              periodHeader: "FY 2024–25 to FY 2026–27",
              subtitle:
                "Fair Ledger banane se pehle yeh table banao — har step ke marks pakke aur zero calculation error!",
              headers: [
                "Date / Particulars",
                "M1 (Bought 1.4.24)",
                "M2 (Bought 1.10.25)",
                "M3 (Bought 1.1.27)",
                "Total Dep / Bal",
              ],
              rows: [
                ["2024–25 Cost (1 Apr 2024)", "₹1,00,000", "—", "—", "₹1,00,000"],
                ["Less: Dep @ 10% (Full Yr)", "(10,000)", "—", "—", "₹10,000 (Yr 1 Dep)"],
                ["WDV as on 1 Apr 2025", "₹90,000", "—", "—", "₹90,000"],
                ["2025–26 Additions (1 Oct 2025)", "—", "₹60,000", "—", "+₹60,000"],
                [
                  "Less: Dep 2025–26 (M1 12m | M2 6m)",
                  "(9,000)",
                  "(3,000)",
                  "—",
                  "₹12,000 (Yr 2 Dep)",
                ],
                ["WDV as on 1 Apr 2026", "₹81,000", "₹57,000", "—", "₹1,38,000"],
                ["2026–27 Addition (1 Jan 2027)", "—", "—", "₹80,000", "+₹80,000"],
                [
                  "1 Oct 2026: M1 Dep (6m) & Sale ₹70k",
                  "(4,050) → Loss ₹6,950",
                  "—",
                  "—",
                  "M1 Exit (BV ₹76,950)",
                ],
                [
                  "31 Mar 2027: Closing Dep (M2 12m | M3 3m)",
                  "—",
                  "(5,700)",
                  "(2,000)",
                  "₹11,750 (Total Yr 3 Dep)",
                ],
                [
                  "Closing WDV as on 31 Mar 2027",
                  "₹0 (Sold)",
                  "₹51,300",
                  "₹78,000",
                  "₹1,29,300 (c/d)",
                ],
              ],
            },
            decoders: [
              {
                symbolOrLine: "Column-per-Machine Schedule",
                fullTitle: "ICAI Examiners Ka Sabse Pasandida Working Note!",
                side: "Both",
                meaning:
                  "Jab 3–4 saalon mein alag-alag dates par machines aati aur bikti hain, toh seedhe T-Ledger mein calculations karna risky hota hai. Is matrix mein M1, M2, M3 ke vertical columns aapke T-Ledger ka blueprint ban jaate hain!",
                whyDrOrCr:
                  "Har saal ke 'Total Dep' column se sidha `By Depreciation` milta hai aur 'Closing WDV' row se exact `By Balance c/d` match hota hai!",
                howDerived:
                  "Partial sale par sirf us machine ke column mein 6 months ka dep ghatakar BV nikalti hai (81,000 − 4,050 = ₹76,950 vs Sale ₹70,000 = Loss ₹6,950).",
              },
            ],
            hinglishOrigin:
              "Student aksar poochhte hain 'Sir, ICAI exam mein 10 marks wale Depreciation question ka Working Note kaise dikhayein?' Yahi vertical Machine-wise W.N. 1 table hai jo topper answer sheets mein hota hai — pehle 2 minute is table ko do, phir 3 minute mein Machinery A/c copy kar do!",
            whenToUse: "Har multi-year, multiple-machine Purchase & Partial Sale question mein.",
            workedExample:
              "2026–27 Total Dep = M1 (6m: ₹4,050) + M2 (12m: ₹5,700) + M3 (3m: ₹2,000) = **₹11,750**; Closing WDV = ₹51,300 + ₹78,000 = **₹1,29,300**!",
            examTrap:
              "M3 (1 Jan 2027 to 31 Mar 2027) = Jan, Feb, Mar = **3/12 months** (90 days nahin, exact calendar months!).",
            workingNotesGuide: {
              title: "W.N. 1 — Statement Showing Machine-Wise Depreciation & Profit/Loss on Sale",
              steps: [
                "HAR 8–10 mark Depreciation question mein Ledger khinchne se pehle yeh M1/M2/M3 Working Matrix banao.",
                "Answer ke end (ya top) mein neat column table banao aur Machinery Ledger ke bracket mein `(W.N. 1)` zaroor likho.",
              ],
              icaiTip:
                "Agar Ledger mein koi posting mistake ho bhi jaaye, toh yeh complete W.N. 1 table aapko 4–5/10 working marks safe bacha kar deta hai!",
            },
            chartId: "ch6-dep-chart",
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules & Shortcuts",
        items: [
          {
            id: "ch6-r1-prospective-change",
            title: "AS 10 Change in Method (SLM ↔ WDV) or Useful Life = PROSPECTIVE Rule",
            mode: "golden-rule",
            timeSaved: "Saves 6–8 Marks",
            problemType:
              "Question bole 'From 1st April 2027 firm decided to change from SLM to WDV'",
            ruleChain: [
              "NO Retrospective Recalculation!",
              "Take Current Book Value on Change Date",
              "Apply New Method/Life FORWARD ONLY",
            ],
            stepByStep: [
              "Purana AS-6 wala retrospective rule (pichhle saalon ka difference P&L mein daalna) AB KHATAM HO CHUKA HAI!",
              "Revised AS 10 (PPE) ke mutabik: Change in Depreciation Method / Useful Life / Residual Value ek Change in Accounting Estimate (AS 5) hai.",
              "Isliye change wale din ki Current Book Value (WDV) lo aur usi par aage ke saalon ke liye naya SLM / WDV / Remaining Life lagao!",
            ],
            workedExample:
              "Machine cost ₹1,00,000, 3 yrs SLM @ 10% (₹30k dep) ⇒ Current BV on Year 4 start = ₹70,000. Now shift to 20% WDV: Year 4 Dep = 20% of ₹70,000 = ₹14,000!",
            pitfallWarning:
              "Agar kisi purani guide mein 'Retrospective differential credit/debit to P&L' dikhe toh ignore karo — ICAI AS 10 strictly PROSPECTIVE follow karta hai!",
            chartId: "ch6-dep-chart",
          },
          {
            id: "ch6-r2-calc-wdv-chain",
            title: "12-Digit Calculator par Multi-Year WDV & Rate Shortcut",
            mode: "calc-trick",
            timeSaved: "Saves 90 Secs",
            problemType:
              "4–5 saal baad ki Book Value ya multiple machines ki depreciation nikaalni ho",
            ruleChain: [
              "Cost × (1 − r)",
              "Press = N times",
              "Instant Book Value after N yrs!",
              "Sum of Dep = Cost − Final BV",
            ],
            stepByStep: [
              "Agar Rate = 15% WDV hai, toh factor = `1 − 0.15 = 0.85`.",
              "Calculator par type karo: `Cost × 0.85` aur jitne saal nikaalne hain utni baar `=` dabao!",
              "Har `=` ke baad agle saal ki closing WDV display hogi!",
            ],
            workedExample:
              "Cost ₹2,00,000 @ 10% WDV for 3 yrs: `200000 × 0.9 = = =` → Yr1: `1,80,000` → Yr2: `1,62,000` → Yr3: `1,45,800`!",
            calcHint: "200000 × 0.9 = = =",
          },
          {
            id: "ch6-r3-confuse-mat-hona",
            title:
              "Confuse Mat Hona (Ch 05 Depreciation Traps): Put-to-Use vs Actual Start, WDV Disposal Base & Provision Method",
            mode: "golden-rule",
            timeSaved: "Saves 4–6 Marks",
            problemType:
              "Depreciation start date, mid-year WDV sale base, Provision method current-yr dep & AS 10 component replacement",
            ruleChain: [
              "Start Date = Ready/Available for Use (NOT Actual Production!)",
              "WDV Mid-Year Sale = Opening WDV × Rate × Months/12",
              "Provision Method = Current Yr Dep + Full Acc Dep to Disposal!",
            ],
            stepByStep: [
              "Trap 1 (Available-for-Use vs Production Start): Agar machine 1 July ko ready hokar install ho gayi par bijli/order ke kaaran 1 October se chali → Depreciation **1 July (9 months)** se lagega! (Only idle time cost nahi add hota, dep toh ready date se start!).",
              "Trap 2 (SLM vs WDV Mid-Year Sale Base): SLM mein 6-month sale depreciation **Original Cost** par nikalta hai; WDV mein 6-month sale depreciation us saal ke **Opening WDV** par nikalta hai — Original Cost par mat nikaal dena!",
              "Trap 3 (Provision for Dep + Disposal): Bikne wali machine ka 1 April se Sale date tak ka current depreciation pehle `Dep Dr. To Provision for Dep` pass karo, PHIR saare saalon ka **Total Accumulated Dep** `Provision for Dep Dr. To Asset Disposal` mein transfer karo!",
              "Trap 4 (Addition on Mid-Month / 1st vs 31st): 30 Sept = **6 months** (Oct–Mar); 1 Oct = **6 months** (Oct–Mar); 1 Jan = **3 months** (Jan–Mar). Par 31 March purchase = **0 months** current year dep!",
              "Trap 5 (Freehold Land vs Leasehold): Freehold Land par **ZERO Depreciation** (unless factory building cost alag ho); Leasehold property par lease period mein **Amortisation** zaroori hai!",
            ],
            workedExample:
              "Machinery bought 1 Apr 2024 ₹1,00,000 @ 10% WDV. Opening WDV on 1 Apr 2026 = ₹81,000. Sold on 30 Sept 2026: 6m Dep = 81,000 × 10% × 6/12 = **₹4,050** (NOT 1,00,000 × 10% × 6/12 = ₹5,000!).",
            pitfallWarning:
              "Manufacturing/Factory Machine Depreciation **Manufacturing/Trading A/c** mein jaati hai; Office Furniture/Delivery Van Depreciation **P&L A/c** mein!",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory & True/False",
        items: [
          {
            id: "ch6-t1-as10-core",
            topic: "Nature of Depreciation, Causes & AS 10 Rules",
            hinglishExplanation:
              "Depreciation ek Cash expense nahin hai (Non-cash allocation of historical cost over useful life), par phir bhi P&L mein Debit karna compulsory hai taaki Matching Concept poora ho aur sahi profit nikle. Amortisation same cheez Intangible Assets (Patents, Copyrights, Software) ke liye hai.",
            englishDefinition:
              "Depreciation is the systematic allocation of the depreciable amount of an asset over its useful life. Amortisation refers to the systematic allocation of the depreciable amount of an intangible asset over its useful life.",
            keywords: [
              "systematic allocation",
              "depreciable amount",
              "useful life",
              "intangible asset",
            ],
            propertiesOrRules: [
              {
                label: "Depreciable Amt",
                text: "Historical Cost (or Revalued amt) − Estimated Residual (Scrap) Value.",
              },
              {
                label: "When Starts?",
                text: "When asset is AVAILABLE for use (location & condition ready), NOT necessarily jab actually chalaayi!",
              },
              {
                label: "Land Rule",
                text: "Freehold Land generally has unlimited life, so Land is NOT depreciated (only Building is).",
              },
            ],
            exceptionsOrTraps: [
              "True/False Trap: 'Depreciation is a process of valuation of fixed assets' → FALSE! Depreciation is a process of COST ALLOCATION, not market valuation.",
              "True/False Trap: 'Providing depreciation ensures sufficient cash is accumulated to replace the asset' → FALSE! It is a non-cash charge; it does NOT automatically set aside cash.",
            ],
            exceptionKeywords: ["COST ALLOCATION", "non-cash"],
            example:
              "Machine ready on 1 Oct 2026, actual production starts 1 Jan 2027 → Depreciation runs from 1 Oct 2026 (6 months)!",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "SLM (Straight Line Method)",
            aMeans:
              "Har saal EQUAL depreciation = (Cost − Scrap) ÷ Life. Graph seedhi straight line.",
            b: "WDV (Written Down Value Method)",
            bMeans: "Har saal Book Value × Rate %. Shuru mein zyada, baad mein kam depreciation.",
            whyDifferent:
              "SLM mein depreciation + repairs ka total burden baad ke saalon mein badh jaata hai; WDV mein early high depreciation aur later high repairs balance hokar uniform total cost dete hain. Income Tax Act bhi WDV follow karta hai.",
            examTip:
              "SLM mein rate Original Cost par aur WDV mein Opening Book Value par lagta hai!",
          },
          {
            a: "Depreciation",
            aMeans: "Tangible Fixed Assets (Machinery, Building, Furniture) ki cost allocation.",
            b: "Amortisation vs Depletion",
            bMeans:
              "Amortisation = Intangible Assets (Patents, Software); Depletion = Wasting Assets (Mines, Oil Wells, Quarries).",
            whyDifferent:
              "Teeno ka accounting entry same hai (`Expense Dr. To Asset/Provision`), sirf asset type ke hisab se naam badalte hain.",
            examTip: "Quarries/Mines mein Units-of-Production (Depletion) method lagta hai!",
          },
          {
            a: "Asset 'Available for Use' Date",
            aMeans:
              "Machine site par aa gayi, install aur test hokar production ke liye ready hai.",
            b: "Actual Commercial Production Start Date",
            bMeans: "Orders milne par management ne machine actually chalayi (say 3 months baad).",
            whyDifferent:
              "AS 10 ke mutabik Depreciation us din shuru hota hai jab asset USE ke liye AVAILABLE ho (kyunki wear & tear, obsolescence ready hone ke din se chalta hai) — actual start date se nahin!",
            examTip:
              "Installed 1 July, started 1 Oct → Charge 9 months depreciation (1 July to 31 March)!",
          },
          {
            a: "Machinery A/c (Net Method)",
            aMeans:
              "Depreciation seedha `By Depreciation A/c` karke Machinery A/c mein hi ghataya jaata hai — Ledger mein sirf WDV dikhti hai.",
            b: "Machinery A/c at Cost + Provision for Dep A/c",
            bMeans:
              "Machinery A/c hamesha ORIGINAL COST par rehta hai; saara depreciation alag Provision for Dep A/c mein jama hota hai.",
            whyDifferent:
              "Provision method mein sale par current year ka partial dep bhi pehle Provision A/c mein daalte hain, phir Total Accumulated Dep Disposal A/c mein transfer hota hai!",
            examTip:
              "Provision method mein Balance Sheet Asset side: `Machinery (at Cost) Less: Provision for Depreciation`!",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Examples & Practice",
        items: [
          {
            id: "ch6-ex1-provision-disposal",
            topic: "Provision for Dep. + Partial Machine Disposal",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "On 1st April 2024, X Ltd bought 2 Machines for ₹2,00,000 each (Total ₹4,00,000). Depreciation @ 10% SLM is credited to Provision for Depreciation A/c. On 30th Sept 2026, ONE machine was sold for ₹1,42,000. Find Profit/Loss on Sale of that machine.",
            options: [
              "Loss on Sale ₹8,000",
              "Profit on Sale ₹2,000",
              "Loss on Sale ₹18,000",
              "Profit on Sale ₹8,000",
            ],
            correctIndex: 0,
            workingSteps: [
              "Sirf bikne wali 1 Machine (Cost ₹2,00,000) ka Accumulated Dep nikaalo:",
              "2024–25 (Full Yr): 10% of 2,00,000 = ₹20,000.",
              "2025–26 (Full Yr): 10% of 2,00,000 = ₹20,000.",
              "2026–27 (1 Apr to 30 Sept = 6 months): 2,00,000 × 10% × 6/12 = ₹10,000.",
              "Total Acc. Dep on sold machine = 20,000 + 20,000 + 10,000 = ₹50,000.",
              "Book Value on 30 Sept 2026 = 2,00,000 − 50,000 = ₹1,50,000. Sold for ₹1,42,000 ⇒ Loss = ₹8,000!",
            ],
            solutionFormat: {
              kind: "ledger",
              title: "Machinery Disposal Account (Sold Machine Only)",
              drRows: [
                { date: "2026 Sep 30", particulars: "To Machinery A/c (Cost)", amount: "2,00,000" },
              ],
              crRows: [
                {
                  date: "2026 Sep 30",
                  particulars: "By Provision for Dep. A/c (2.5 yrs)",
                  amount: "50,000",
                },
                {
                  date: "2026 Sep 30",
                  particulars: "By Bank A/c (Sale Proceeds)",
                  amount: "1,42,000",
                },
                {
                  date: "2026 Sep 30",
                  particulars: "By P&L A/c (Loss on Sale)",
                  amount: "8,000",
                  isBalance: true,
                },
              ],
              drTotal: "2,00,000",
              crTotal: "2,00,000",
            },
            hinglishExplanation:
              "Option (A) **Loss ₹8,000** bilkul sahi hai! 2.5 saal ka depreciation ₹50,000 katne ke baad machine ki value ₹1,50,000 thi — ₹1,42,000 mein bikne par ₹8,000 ka loss P&L Dr. mein jaayega!",
          },
          {
            id: "ch6-ex2-prospective-change",
            topic: "AS 10 Prospective Method/Life Change",
            difficulty: "Tricky",
            questionType: "Practical Problem",
            question:
              "A machine purchased on 1.4.2024 for ₹5,00,000 (Scrap ₹50,000, Useful Life 9 yrs) was depreciated on SLM for 2 years. On 1.4.2026, remaining useful life is revised to 4 years with Revised Scrap ₹40,000. Calculate Depreciation for 2026–27.",
            options: ["₹90,000", "₹80,000", "₹1,00,000", "₹75,000"],
            correctIndex: 0,
            workingSteps: [
              "Step 1: Original Annual SLM Dep (2024–25 & 2025–26) = (5,00,000 − 50,000) / 9 = ₹50,000/yr.",
              "Step 2: Book Value on 1.4.2026 (after 2 years) = 5,00,000 − (50,000 × 2) = ₹4,00,000.",
              "Step 3: Prospective AS-10 Formula = (Current BV − Revised Scrap) ÷ Remaining Useful Life = (4,00,000 − 40,000) ÷ 4 = 3,60,000 ÷ 4 = ₹90,000!",
            ],
            hinglishExplanation:
              "Sahi jawab **₹90,000**! AS 10 mein pichhle 2 saal ka ₹50,000 change nahin karte — current BV ₹4,00,000 se naya scrap ₹40,000 ghatakar remaining 4 years mein divide kar dete hain!",
            calcHint: "( 500000 - 100000 - 40000 ) ÷ 4 =",
          },
          {
            id: "ch6-ex3-tf-depreciation",
            topic: "Depreciation Nature (ICAI Q1)",
            difficulty: "Basic",
            questionType: "True / False (ICAI Q1)",
            question:
              "State True or False: 'In case a company incurs a net loss during the year, it need not charge depreciation on its fixed assets.'",
            options: [
              "FALSE — Depreciation is a mandatory charge against profit (must be provided even in years of loss).",
              "TRUE — Depreciation is an appropriation of profit so it depends on profit availability.",
            ],
            correctIndex: 0,
            workingSteps: [
              "Depreciation Fixed Asset ke wear & tear aur usage ki cost hai — company profit kamaye ya loss, machine toh ghisi hai!",
              "True & Fair view aur Companies Act Schedule II ke liye depreciation charge karna compulsory hai.",
            ],
            hinglishExplanation:
              "Statement **FALSE** hai! Depreciation is a **Charge** against profit, NOT an appropriation.",
          },
          {
            id: "ch6-ex4-syd-method",
            topic: "Sum of Years' Digits Method",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "Asset Cost = ₹1,60,000, Scrap Value = ₹10,000, Useful Life = 5 years. Find Depreciation for Year 2 using Sum of Years' Digits (SYD) Method.",
            options: ["₹40,000", "₹50,000", "₹30,000", "₹32,000"],
            correctIndex: 0,
            workingSteps: [
              "Depreciable Amount = 1,60,000 − 10,000 = ₹1,50,000.",
              "Sum of Years' Digits (5+4+3+2+1) = n(n+1)/2 = 5×6/2 = 15.",
              "Year 1 remaining life = 5; Year 2 remaining life = 4.",
              "Year 2 Dep = 1,50,000 × (4 / 15) = ₹40,000!",
            ],
            hinglishExplanation:
              "Option (A) **₹40,000** sahi hai! SYD method mein numerator hamesha remaining years (5, 4, 3, 2, 1) hota hai aur denominator sabka sum (15).",
          },
        ],
      },
    ],
  },

  {
    id: "ch6-bills-of-exchange",
    badge: "06",
    group: "core",
    moduleLabel: "Module 1 · Credit Instruments",
    title: "Bills of Exchange & Promissory Notes (Honor, Dishonour, Renewal & Insolvency)",
    marksWeightage: "5–10 Marks",
    updateNote:
      "Jan / May / Sept 2027 ICAI Focus: Drawer + Drawee dono ki Journal entries (especially Dishonour with Noting Charges, Renewal with Partial Cash + Interest, Insolvency Dividend) aur Mutual Accommodation Bill proceeds & discount split har attempt mein puche jaate hain.",
    sourceUrl: "https://www.icai.org/post/bos-knowledge-portal",
    diagramId: "ch7-bills-lifecycle",
    diagramIds: ["ch7-bills-lifecycle"],
    workingNotesBlueprint: {
      title: "ICAI Working Notes & Timeline Guide (Ch 06 · Bills of Exchange)",
      subtitle:
        "Bills of Exchange questions mein examiners exact Due Date working, Renewal Interest (only on unpaid principal!), aur Accommodation Bill net proceeds sharing ratio ke liye 2–3 working marks reserve rakhte hain.",
      items: [
        {
          wnLabel: "W.N. 1 · Due Date Timeline",
          topic: "After Date vs After Sight + 3 Grace Days + Holidays",
          howToMake:
            "Starting date se months/days count karo, `+ 3 Days of Grace` likho (At Sight par 0), aur agar 15 Aug / 26 Jan / 2 Oct / Sunday pade toh `Preceding Day` aur Sudden Holiday par `Succeeding Day` explicitly likho.",
          icaiPreference:
            "Journal ke Dates column mein exact calculated maturity date dalna compulsory hai.",
        },
        {
          wnLabel: "W.N. 2 · Renewal Split",
          topic: "Cash Paid + Interest on Unpaid Balance Only",
          howToMake:
            "Old Bill + Noting Charges − Immediate Cash Paid = `Unpaid Balance`. Interest hamesha isi `Unpaid Balance × Rate × Months/12` par dikhao — poore old bill par nahin!",
          icaiPreference:
            "Interest entry, part cash entry, aur new bill acceptance alag-alag pass karna zyada clear rehta hai.",
        },
        {
          wnLabel: "W.N. 3 · Accommodation Sharing",
          topic: "Proportionate Discount & Insolvency Claim",
          howToMake:
            "Net proceeds jis ratio mein bante, Bank Discount bhi usi ratio mein share hoga; insolvency par `(Cash Retained + Share of Discount) × Paise-in-Rupee` likho.",
          icaiPreference:
            "Journal book ke upar 'In the Books of A (Drawer)' aur 'In the Books of B (Drawee)' alag-alag likho with Narration.",
        },
      ],
    },
    views: [
      {
        kind: "formats",
        label: "Formats & Dr/Cr Logic",
        items: [
          {
            id: "ch7-f1-bills-journal-matrix",
            topic: "Drawer (A) Books — Complete Lifecycle",
            name: "Journal in the Books of Drawer (A): Draw, Discount, Dishonour & Renewal",
            formatSpec: {
              kind: "journal",
              entityHeader: "In the Books of Mr. A (Drawer / Seller)",
              title: "Journal Entries — Bill Drawn on B for ₹50,000",
              periodHeader: "FY 2026–27 (3 Months Acceptance)",
              subtitle: "Samjho har entry mein B/R (Asset) ya B (Debtor) kyu Dr/Cr hota hai!",
              entries: [
                {
                  date: "1. Draw Bill",
                  lines: [
                    { side: "Dr", account: "Bills Receivable (B/R) A/c", amount: "50,000" },
                    { side: "Cr", account: "B's A/c (Drawee)", amount: "50,000" },
                  ],
                  narration: "Being 3 months bill drawn and accepted by B",
                  logicTip:
                    "Open Debtor 'B' ek Legal Negotiable Asset 'B/R' mein convert ho gaya (+B/R Dr., −Debtor B Cr.)!",
                },
                {
                  date: "2. Discounting",
                  lines: [
                    { side: "Dr", account: "Bank A/c", amount: "49,000" },
                    { side: "Dr", account: "Discounting Charges A/c", amount: "1,000" },
                    { side: "Cr", account: "Bills Receivable A/c", amount: "50,000" },
                  ],
                  narration: "Being bill discounted with bank before maturity",
                  logicTip:
                    "Bank se cash aaya (+A Dr.), ₹1,000 interest ka kharcha (+E Dr.), aur B/R bank ke paas chala gaya (−A Cr.)!",
                },
                {
                  date: "3. Dishonour",
                  lines: [
                    {
                      side: "Dr",
                      account: "B's A/c (Bill + Noting Charges ₹300)",
                      amount: "50,300",
                    },
                    { side: "Cr", account: "Bank A/c", amount: "50,300" },
                  ],
                  narration:
                    "Being discounted bill dishonoured on due date, bank paid ₹300 noting charges",
                  logicTip:
                    "B firse Debtor bana full ₹50,300 se (+A Dr.) aur Bank ne hamare account se ₹50,300 kaat liye (−A Cr.)!",
                },
                {
                  date: "4. Renewal",
                  lines: [
                    {
                      side: "Dr",
                      account: "B's A/c (Interest due for extension)",
                      amount: "1,200",
                    },
                    { side: "Cr", account: "Interest A/c", amount: "1,200" },
                  ],
                  narration: "Being interest charged on balance for renewal of bill",
                  logicTip:
                    "Renewal ke 4 fixed steps: (1) Old Bill Cancel → (2) Part Cash Received → (3) Interest Due → (4) New Bill Drawn!",
                },
              ],
            },
            decoders: [
              {
                symbolOrLine: "Drawee (B) Books at Dishonour",
                fullTitle: "B/P Dr. + Noting Charges Dr. To Drawer (A)",
                side: "Dr",
                meaning:
                  "Drawee ko bill chahe Bank ne present kiya ho ya Endorsee ne, Drawee ki books mein HAMESHA Noting Charges expense Drawee hi bear karta hai!",
                whyDrOrCr:
                  "B/P liability khatam (Dr.), Noting charges loss (Dr.), aur A firse Creditor bana (Cr.)!",
                howDerived:
                  "Jisne default kiya (Drawee), Notary Public ka kharcha usi ko bharna padta hai.",
              },
              {
                symbolOrLine: "Rebate on Retirement",
                fullTitle: "Early Payment Before Maturity Date",
                side: "Both",
                meaning:
                  "Agar Drawee due date se pehle hi pay kar de toh Drawer thodi chhoot deta hai — Drawer ke liye `Rebate Allowed` (Expense Dr.), Drawee ke liye `Rebate Received` (Gain Cr.).",
                whyDrOrCr:
                  "Discounting Bank se hota hai; Rebate/Retirement direct Drawee ko early payment par milta hai!",
                howDerived: "Formula: Bill Amt × Rate % × (Unexpired Months / 12).",
              },
            ],
            hinglishOrigin:
              "Udhaar sale par buyer bole '3 mahine baad doonga', toh seller ek stamped written order (Bill of Exchange) banwata hai. Buyer sign ('Accepted') karte hi seller ke liye wo legal Asset `Bills Receivable (B/R)` aur buyer ke liye `Bills Payable (B/P)` ban jaata hai!",
            whenToUse:
              "Har Bills of Exchange transaction (Normal, Dishonour, Renewal, Insolvency, aur Accommodation Bills).",
            workedExample:
              "₹50,000 bill endorsed to C dishonoured with ₹300 noting charges → Drawer A passes: `B Dr. 50,300 To C 50,300` (A ke liye C firse Creditor ban gaya aur B firse Debtor!).",
            examTrap:
              "Insolvency Trap: Jab Drawee insolvent ho aur 40 paise in a rupee mile, toh pehle Bill CANCEL (`Drawee Dr. To B/R`) zaroor karna, tabhi `Bank Dr. (40%), Bad Debts Dr. (60%) To Drawee` entry karna!",
            workingNotesGuide: {
              title: "W.N. 1 — Renewal Interest & New Bill Value",
              steps: [
                "Jab bill endorse, discount ya renew ho ya maturity par insolvency dividend mile, Journal ke neeche W.N. 1 dikhao.",
                "`Total Due (₹50,300) − Part Cash Paid = Unpaid Principal → + Interest for extended months = New Bill` derive karo.",
              ],
              icaiTip:
                "Dishonour entry mein Endorsee (`To C's A/c`) vs Bank (`To Bank A/c`) vs Retained (`To B/R A/c`) bilkul accurate hona chahiye.",
            },
            chartId: "ch7-boe-chart",
          },
          {
            id: "ch7-f2-drawee-books",
            topic: "Drawee (B) Books — Acceptance to Renewal",
            name: "Journal in the Books of Drawee (B): Accept, Dishonour, Renewal & Retirement",
            formatSpec: {
              kind: "journal",
              entityHeader: "In the Books of Mr. B (Drawee / Acceptor)",
              title: "Journal Entries — Bills Payable Lifecycle (₹50,000)",
              periodHeader: "FY 2026–27",
              subtitle:
                "Rule: Drawee ko koi fark nahin padta ki Drawer ne Bill Discount kiya ya Endorse — Drawee sirf Acceptance, Payment/Dishonour aur Renewal record karta hai!",
              entries: [
                {
                  date: "1. Accept",
                  lines: [
                    {
                      side: "Dr",
                      account: "A's A/c (Drawer / Creditor settled)",
                      amount: "50,000",
                    },
                    { side: "Cr", account: "Bills Payable (B/P) A/c", amount: "50,000" },
                  ],
                  narration: "Being 3 months bill accepted in favour of Mr. A",
                  logicTip:
                    "Note: Jab Drawer bill Bank se discount kare ya C ko endorse kare, toh Drawee ke books mein **NO ENTRY**!",
                },
                {
                  date: "2. Dishonour",
                  lines: [
                    { side: "Dr", account: "Bills Payable A/c", amount: "50,000" },
                    { side: "Dr", account: "Noting Charges A/c (Expense!)", amount: "300" },
                    {
                      side: "Cr",
                      account: "A's A/c (Drawer becomes Creditor again)",
                      amount: "50,300",
                    },
                  ],
                  narration:
                    "Being acceptance dishonoured on due date, noting charges payable to A",
                  logicTip:
                    "Chahe Notary ko Bank ya C ne pay kiya ho, Drawee hamesha **Noting Charges A/c Dr.** aur **Drawer A's A/c Cr.** karta hai!",
                },
                {
                  date: "3. Renew + Int",
                  lines: [
                    { side: "Dr", account: "Interest A/c (Expense on extension)", amount: "1,200" },
                    { side: "Cr", account: "A's A/c", amount: "1,200" },
                  ],
                  narration: "Being interest payable to A for extending credit period",
                },
                {
                  date: "4. Retire Early",
                  lines: [
                    {
                      side: "Dr",
                      account: "Bills Payable A/c (New Bill if retired early)",
                      amount: "30,000",
                    },
                    { side: "Cr", account: "Bank A/c", amount: "29,700" },
                    { side: "Cr", account: "Rebate Received A/c (Gain Cr.)", amount: "300" },
                  ],
                  narration: "Being bill retired 1 month before maturity under 12% p.a. rebate",
                  logicTip: "Early payment chhoot Drawee ke liye `Rebate Received` (Gain Cr.) hai!",
                },
              ],
            },
            decoders: [
              {
                symbolOrLine: "Drawer's Discounting / Endorsing = NO ENTRY in Drawee Books",
                fullTitle: "Sabse Common 4-Mark Mistake Avoid Karo!",
                side: "Both",
                meaning:
                  "A ne bill Bank se discount karaya ya C ko endorse kiya — isse B ki liability (₹50,000 on maturity) par koi asar nahin padta! Isliye B apni books mein Discounting ya Endorsement ki koi entry NAHIN karta.",
                whyDrOrCr:
                  "B sirf tab bolega jab Due Date par payment (`B/P Dr. To Bank`) ya dishonour (`B/P Dr. + Noting Charges Dr. To A`) ho!",
                howDerived: "Separate Entity Perspective (Drawer vs Drawee).",
              },
            ],
            hinglishOrigin:
              "Students Drawer ki entries toh yaad kar lete hain par exam mein 'Pass Journal Entries in the books of BOTH A and B' aate hi Drawee (B) ke books mein B/R aur Discounting charges likhkar marks gawa dete hain!",
            whenToUse:
              "Har exam question jisme 'Journalise in the books of Drawer AND Drawee' (or Acceptor) poocha ho.",
            workedExample:
              "Dishonour par B passes: `B/P Dr. ₹50,000, Noting Charges Dr. ₹300 To A ₹50,300` — chahe A ne bill Endorse kiya ho ya Bank se Discount!",
            examTrap:
              "Drawee ke books mein kabhi bhi `To Endorsee C` ya `To Bank (for noting)` mat likh dena — Drawee sirf apne immediate Drawer **A** ko Credit karta hai!",
            workingNotesGuide: {
              title: "W.N. 1 — Rebate on Retirement (Amt × Rate% × Unexpired Months/12)",
              steps: [
                "Jab question mein early retirement rebate ya renewal interest puchha ho, rebate calculation W.N. mein dikhao.",
                "`30,000 × 12% × (1/12) = ₹300` Rebate; Net Bank Payment = `₹29,700` explicitly calculate karke dikhao.",
              ],
              icaiTip:
                "Dono parties ke journals side-by-side ya ek ke baad ek heading ke saath likho, kabhi ek table mein mix mat karna.",
            },
            chartId: "ch7-boe-chart",
          },
          {
            id: "ch7-f3-accommodation-matrix",
            topic: "W.N. Format: Accommodation Split & Due Date",
            name: "ICAI Working Note Format: Mutual Accommodation Settlement & Due Date Matrix",
            formatSpec: {
              kind: "matrix",
              entityHeader: "Working Note 1 & 2 · ICAI Answer Pattern",
              title: "Accommodation Bill Proceeds Split & Due Date Holiday Matrix",
              periodHeader: "CA Foundation Paper 1 Standards",
              subtitle:
                "Accommodation Bill (₹60,000 discounted for ₹58,200 → Shared 2/3 A : 1/3 B) + Statutory Due Date Cases",
              headers: [
                "Particulars / Case",
                "Working / Calculation",
                "Drawer A / Outcome",
                "Drawee B / Legal Rule",
              ],
              rows: [
                [
                  "1. Accommodation: Total Proceeds",
                  "Bill ₹60,000 − Bank Disc ₹1,800",
                  "2/3 Share Kept",
                  "1/3 Share Remitted",
                ],
                [
                  "2. Net Cash Shared (2 : 1)",
                  "₹58,200 split 2:1",
                  "₹38,800 cash kept",
                  "₹19,400 cash remitted",
                ],
                [
                  "3. Discount Borne (2 : 1)",
                  "₹1,800 split 2:1 (SAME Ratio!)",
                  "₹1,200 (A bears)",
                  "₹600 (B bears)",
                ],
                [
                  "4. Gross Claim Against B on Maturity",
                  "Cash Recd + Share of Discount",
                  "A recovers ₹20,000 from B",
                  "B owes ₹20,000 (1/3 of ₹60k)",
                ],
                [
                  "5. Due Date: 31 Jan + 1m (after date)",
                  "31 Jan + 1m = 28 Feb + 3 Grace",
                  "3rd March (non-leap yr)",
                  "Month-end rule: Feb last day!",
                ],
                [
                  "6. Due Date: 12 May + 3m (after date)",
                  "12 Aug + 3 Grace = 15 Aug",
                  "14th August (1 Day BEFORE)",
                  "Pre-declared Public Holiday!",
                ],
                [
                  "7. Due Date: Sudden Bank Strike Holiday",
                  "Emergency Holiday Declared Late",
                  "Next Working Day (1 Day AFTER)",
                  "Negotiable Instruments Act Sec 25",
                ],
              ],
            },
            decoders: [
              {
                symbolOrLine: "Mutual Cross Bills (Bill 1 + Bill 2)",
                fullTitle: "Insolvency par Total Deficiency Split",
                side: "Both",
                meaning:
                  "Jab A ne B par ₹60k draw kiya aur B ne A par ₹40k cross bill draw kiya, toh har party ka `Net Benefit` track karne ke liye B's A/c in A's books banao — closing balance of B shows exact claim in insolvency!",
                whyDrOrCr:
                  "B insolvent hone par A ko ₹20,000 mein se `Bank (Dividend) + Deficiency/Bad Debts` milta hai.",
                howDerived: "NI Act 1881 Sec 22–25 + Accommodation sharing principle.",
              },
            ],
            hinglishOrigin:
              "Mutual Accommodation ke 10-mark question mein students har baar galti karte hain ki B ko ₹19,400 cash bheja toh B ki liability ₹19,400 maante hain ya discount ₹1,800 ko 50:50 baant dete hain! Yeh Working Note table exact proportional split aur Due Date edge-cases fix kar deta hai.",
            whenToUse: "Har Accommodation Bill problem aur tricky Maturity Date calculation mein.",
            workedExample:
              "₹60,000 bill @ ₹1,800 disc, 2:1 split → B's remittance Entry in A's books: `B Dr. ₹20,000 To Bank ₹19,400 To Discount ₹600`!",
            examTrap:
              "31 January drawn '1 month after date' in leap year 2028 = 29 Feb + 3 = **3 March**; in non-leap year 2027 = 28 Feb + 3 = **3 March** (dono 3 March hi aate hain!).",
            workingNotesGuide: {
              title: "W.N. 1 — Statement Showing Sharing of Bill Proceeds & Discount",
              steps: [
                "Accommodation Bill aur tricky date bills mein pehle Net Proceeds & Discount split table banao.",
                "3 rows (`Face Value`, `Less: Discount`, `Net Proceeds`) aur 3 columns (`Total | A's Share | B's Share`) banakar Journal ke upar likho.",
              ],
              icaiTip:
                "Agar Journal entry mein ₹19,400 + ₹600 = ₹20,000 match ho raha ho toh examiner full 2 working marks turant deta hai!",
            },
            chartId: "ch7-boe-chart",
          },
        ],
      },
      {
        kind: "rules",
        label: "Working Rules & Shortcuts",
        items: [
          {
            id: "ch7-r1-due-date-grace",
            title: "Exact Maturity Date + 3 Days of Grace Calculation Rule",
            mode: "working-shortcut",
            timeSaved: "Zero Date Errors",
            problemType: "Bill 'After Date' vs 'After Sight' + Public Holiday vs Emergency Holiday",
            ruleChain: [
              "After Date → Count from Bill Date",
              "After Sight → Count from Acceptance Date",
              "Add 3 Grace Days",
              "Public Holiday = 1 Day BEFORE; Sudden = 1 Day AFTER",
            ],
            stepByStep: [
              "Step 1: Check wording — **'after date'** ho toh Date of Drawing se gino; **'after sight'** ho toh Date of Acceptance se gino!",
              "Step 2: Months diye hon toh exact calendar date par jao (e.g. 31 Jan + 1 month = **28 Feb** non-leap year); Days diye hon toh exact din gino (drawing day exclude karke).",
              "Step 3: **3 Days of Grace** add karo (except 'At Sight / On Demand' bills!).",
              "Step 4: Agar final due date par **Public Holiday** (15 Aug, 26 Jan, 2 Oct, Sunday) ho → **Preceding (ek din pehle)** business day lo. Agar **Emergency/Sudden Holiday** ho → **Succeeding (agla)** business day lo!",
            ],
            workedExample:
              "Bill drawn 12 May for 3 months after date: 12 May + 3 months = 12 Aug + 3 Grace Days = **15 August** (Independence Day = Public Holiday!) ⇒ Legal Due Date = **14 August**!",
            pitfallWarning:
              "Agar question bole 'At sight' ya 'On demand' bill → 0 Days of Grace! Aur Discounting period hamesha Discounting Date se Maturity Date tak gina jaata hai!",
            chartId: "ch7-boe-chart",
          },
          {
            id: "ch7-r2-accommodation-sharing",
            title: "Accommodation Bill Discount Sharing & Final Settlement Shortcut",
            mode: "working-shortcut",
            timeSaved: "Saves 5 Marks",
            problemType:
              "A drew an accommodation bill on B, discounted it, and both shared the proceeds",
            ruleChain: [
              "Find Ratio of Proceeds Shared",
              "Share Discount in SAME Ratio",
              "Before Maturity: Remit Your Share",
              "Insolvency: Net Cash + Share of Discount = Claim!",
            ],
            stepByStep: [
              "Accommodation Bill bina trade ke sirf ek doosre ki madad (finance) ke liye draw hota hai.",
              "Jis ratio mein **Net Cash Proceeds** share kiye (e.g. A kept 2/3, sent 1/3 to B), **Bank Discount bhi usi 2:1 ratio mein share** hota hai!",
              "Insolvency par B (Drawers/Acceptors) par claim = `Proceeds kept by insolvent party + His proportionate share of Discount`!",
            ],
            workedExample:
              "₹60,000 bill discounted for ₹58,200 (Discount ₹1,800). A kept 2/3 & remitted 1/3 to B: A bears 2/3 of 1,800 = ₹1,200 discount; B bears 1/3 = ₹600 discount. B actually received ₹19,400 cash, so total liability of B towards A = ₹19,400 + ₹600 = ₹20,000!",
            pitfallWarning:
              "Accommodation bill mein Drawee/Drawer ke beech sale-purchase ki koi entry nahin hoti!",
          },
          {
            id: "ch7-r3-confuse-mat-hona",
            title:
              "Confuse Mat Hona (Ch 06 Bills Traps): Grace Days, Holidays, Noting Charges, Renewal Interest & Drawee Silence",
            mode: "golden-rule",
            timeSaved: "Saves 5–6 Marks",
            problemType:
              "Bills of Exchange ke sabse subtle traps (After sight/On demand, Noting Charges expense, Renewal Interest base)",
            ruleChain: [
              "At Sight / On Demand = 0 Grace | Public Holiday = −1 Day | Sudden = +1 Day",
              "Noting Charges Paid by Holder | Expense A/c ONLY in Drawee's Books!",
              "Renewal Interest = ONLY on Unpaid Principal (NOT Full Bill!)",
            ],
            stepByStep: [
              "Trap 1 ('After Date' vs 'After Sight' vs 'At Sight'): `'After Date'` = Drawing date se count; `'After Sight'` = **Acceptance date** se count; `'At Sight / On Demand'` = **NO 3 Days of Grace!**",
              "Trap 2 (Public Holiday vs Emergency Holiday): Pre-declared Public Holiday (15 Aug, 26 Jan, 2 Oct, Sunday) → **1 Din PEHLE (Preceding)**. Sudden/Emergency Govt Holiday → **Agla Working Day (Succeeding)**!",
              "Trap 3 (Noting Charges Kis ki Books Mein Expense?): Noting charges cash mein pay **Holder** (Drawer/Bank/Endorsee) karta hai, par **`Noting Charges A/c Dr.` SIRF Drawee (Acceptor)** ki books mein khulta hai! Drawer apni books mein kabhi 'Noting Charges A/c' nahin kholta — wo bas Drawee ko bill+noting se debit aur Cash/Bank/Endorsee ko credit karta hai!",
              "Trap 4 (Renewal Interest Base): Agar ₹40,000 bill + ₹500 noting = ₹40,500 due mein se Drawee ₹15,500 cash turant de de aur ₹25,000 ka naya bill likhwaye → Interest sirf **₹25,000** par calculate hoga, ₹40,000 par nahin!",
              "Trap 5 (Drawee's Books Silence on Discounting / Endorsement): Jab Drawer bill ko Bank se discount karwaye ya Endorse kare ya Bank for Collection bheje → **Drawee ki books mein ZERO entry hoti hai!**",
            ],
            workedExample:
              "Bill ₹30,000 discounted by Drawer (₹29,400 received) dishonoured; Bank paid ₹300 noting. Drawer Entry: `Drawee Dr. 30,300 To Bank 30,300` (NO Noting Charges A/c, NO Discount reversal!). Drawee Entry: `B/P Dr. 30,000, Noting Charges Dr. 300 To Drawer 30,300`!",
            pitfallWarning:
              "Dishonour par Drawer apna original Discounting Bank Discount kabhi reverse NAHIN karta!",
          },
        ],
      },
      {
        kind: "theory",
        label: "Theory & True/False",
        items: [
          {
            id: "ch7-t1-boe-vs-pn",
            topic: "Bill of Exchange vs Promissory Note (Negotiable Instruments Act, 1881)",
            hinglishExplanation:
              "Bill of Exchange ek written **ORDER** hai jo Seller (Creditor/Drawer) likhta hai aur Buyer accept karta hai. Promissory Note ek written **PROMISE** hai jo khud Debtor (Maker) likhkar deta hai — isme acceptance ki zaroorat nahin hoti!",
            englishDefinition:
              "A Bill of Exchange is an instrument in writing containing an unconditional order, signed by the maker, directing a certain person to pay a certain sum of money only to, or to the order of, a certain person or to the bearer of the instrument.",
            keywords: [
              "unconditional order",
              "signed by the maker",
              "certain sum",
              "Promissory Note",
            ],
            propertiesOrRules: [
              {
                label: "3 Parties in Bill",
                text: "Drawer (Maker/Seller), Drawee (Acceptor/Buyer), Payee (Receiver of money).",
              },
              {
                label: "2 Parties in P/N",
                text: "Maker (Debtor who promises) and Payee (Creditor). Acceptance NOT needed.",
              },
              {
                label: "Noting",
                text: "Official proof of dishonour recorded by Notary Public; Noting Charges ultimately borne by Drawee.",
              },
            ],
            exceptionsOrTraps: [
              "True/False Trap: 'A Promissory Note requires acceptance by the drawee' → FALSE! Maker himself promises to pay, so no acceptance is required.",
              "True/False Trap: 'Three days of grace are allowed on bills payable on demand' → FALSE! Grace days apply only to time bills (after date/sight).",
            ],
            exceptionKeywords: ["no acceptance", "time bills"],
            example:
              "Rohan writes 'I promise to pay Mohan ₹10,000 after 2 months' → Promissory Note.",
          },
        ],
      },
      {
        kind: "pairs",
        label: "Farak Samjho",
        items: [
          {
            a: "Discounting of Bill",
            aMeans:
              "Maturity se pehle Bank ko bill bechkar turant cash lena (Bank interest kaat-ta hai).",
            b: "Retirement of Bill",
            bMeans:
              "Maturity se pehle khud Drawee payment kar de (Drawer ko Rebate allowed hoti hai).",
            whyDifferent:
              "Discounting Drawer karta hai Bank ke saath; Retirement Drawee karta hai Drawer/Holder ke saath.",
            examTip: "Discounting = Drawer's Cash Need; Retirement = Drawee's Early Payment!",
          },
          {
            a: "Trade Bill",
            aMeans: "Asli goods sale/purchase (valuable consideration) ke badle draw hota hai.",
            b: "Accommodation Bill",
            bMeans: "Mutual financial help ke liye bina kisi goods sale ke draw hota hai.",
            whyDifferent:
              "Insolvency ya dishonour par Accommodation bill mein parties sirf apne-apne actual benefit proportion ke liye liable hoti hain.",
            examTip:
              "ICAI Accommodation bill mein aksar '1st bill + 2nd cross bill' (Mutual Accommodation) poochhta hai!",
          },
          {
            a: "Pre-Declared Public Holiday (e.g. 15 Aug, 26 Jan, Sunday)",
            aMeans: "Calendar mein pehle se chhutti pata thi (Sec 25 NI Act).",
            b: "Emergency / Sudden Holiday (Sec 25 Proviso)",
            bMeans:
              "Due date ke din ya ek din pehle achanak strike/shok-sabha/bandh declare ho gaya.",
            whyDifferent:
              "Public Holiday hone par Due Date **1 Day BEFORE (Preceding)** shift hoti hai; Emergency Holiday mein pehle pata nahin tha isliye **1 Day AFTER (Succeeding)** shift hoti hai!",
            examTip:
              "Agar Preceding day (14 Aug) bhi Sunday nikal aaye toh aur ek din pehle (13 Aug) jaao!",
          },
          {
            a: "Noting Charges in Drawer / Holder's Books",
            aMeans:
              "Drawer ke liye yeh expense NAHIN hai — wo toh sirf payer ko reimbursement dekar Drawee se vasoolta hai (`Drawee Dr. To Cash/Bank/Endorsee`).",
            b: "Noting Charges in Drawee's Books",
            bMeans:
              "Galti Drawee (dishonour karne wale) ki thi, isliye `Noting Charges A/c Dr.` (Nominal Expense) sirf Drawee ki books mein banta hai!",
            whyDifferent:
              "Drawer ne dishonour nahin kiya; isliye Drawer kabhi bhi `Noting Charges A/c` open nahin karta!",
            examTip:
              "Endorsed bill dishonour: `Drawee Dr. (Bill + Noting) To Endorsee` — Drawer ko cash dene ki bhi entry nahin karni padti!",
          },
        ],
      },
      {
        kind: "examples",
        label: "Solved Examples & Practice",
        items: [
          {
            id: "ch7-ex1-renewal-insolvency",
            topic: "Dishonour, Renewal with Interest & Insolvency",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "X drew a ₹40,000 bill on Y (endorsed to Z). On maturity, bill was dishonoured and Z paid ₹500 noting charges. Y requested renewal: Y paid ₹15,500 cash immediately (including noting charges) and accepted a new 2-month bill for balance + interest @ 12% p.a. Find the amount of the New Bill.",
            options: ["₹25,500", "₹25,000", "₹26,000", "₹24,500"],
            correctIndex: 0,
            workingSteps: [
              "Step 1: Total due from Y on dishonour = Bill ₹40,000 + Noting Charges ₹500 = ₹40,500.",
              "Step 2: Immediate cash paid by Y = ₹15,500 ⇒ Remaining Principal Balance = 40,500 − 15,500 = ₹25,000!",
              "Step 3: Interest on unpaid ₹25,000 for 2 months @ 12% p.a. = 25,000 × 12% × (2/12) = ₹500.",
              "Step 4: New Bill Amount = ₹25,000 + ₹500 = ₹25,500!",
            ],
            solutionFormat: {
              kind: "journal",
              title: "Journal in the Books of X (Drawer) — Dishonour & Renewal",
              entries: [
                {
                  date: "Due Date",
                  lines: [
                    { side: "Dr", account: "Y's A/c (40,000 + 500)", amount: "40,500" },
                    { side: "Cr", account: "Z's A/c (Endorsee)", amount: "40,500" },
                  ],
                  narration: "Being endorsed bill dishonoured, Z paid ₹500 noting charges",
                },
                {
                  date: "Renewal",
                  lines: [
                    { side: "Dr", account: "Cash / Bank A/c", amount: "15,500" },
                    { side: "Cr", account: "Y's A/c", amount: "15,500" },
                  ],
                  narration: "Being part cash including noting charges received from Y",
                },
                {
                  date: "Interest",
                  lines: [
                    { side: "Dr", account: "Y's A/c", amount: "500" },
                    { side: "Cr", account: "Interest A/c", amount: "500" },
                  ],
                  narration: "Being 2 months interest @ 12% p.a. charged on ₹25,000",
                },
                {
                  date: "New Bill",
                  lines: [
                    { side: "Dr", account: "Bills Receivable A/c", amount: "25,500" },
                    { side: "Cr", account: "Y's A/c", amount: "25,500" },
                  ],
                  narration: "Being new 2 months bill accepted by Y for balance plus interest",
                },
              ],
            },
            hinglishExplanation:
              "Option (A) **₹25,500** sahi hai! Rule pakad lo: Interest hamesha **unpaid balance** (₹40,500 − ₹15,500 = ₹25,000) par lagta hai, poore ₹40,000 par nahin!",
          },
          {
            id: "ch7-ex2-maturity-date",
            topic: "Due Date Calculation with Holiday",
            difficulty: "Basic",
            questionType: "Practical Problem",
            question:
              "A bill dated 30th November 2026 is payable '2 months after date'. What is the legal maturity date? (Assume 2nd Feb is NOT a holiday, 26 Jan is Republic Day).",
            options: [
              "2nd February 2027",
              "30th January 2027",
              "1st February 2027",
              "3rd February 2027",
            ],
            correctIndex: 0,
            workingSteps: [
              "30th November 2026 + 2 calendar months = 30th January 2027.",
              "Add 3 Days of Grace = 31 Jan (1), 1 Feb (2), 2 Feb (3) ⇒ **2nd February 2027**!",
            ],
            hinglishExplanation:
              "Sahi jawab **2nd February 2027**! Calendar months mein 30 Nov + 2 months = 30 Jan, phir 31 Jan + 1 Feb + 2 Feb = 3 grace days!",
          },
          {
            id: "ch7-ex3-insolvency-dividend",
            topic: "Drawee Insolvency Recovery",
            difficulty: "Exam",
            questionType: "Practical Problem",
            question:
              "A holds B's acceptance of ₹30,000 (retained till maturity). On due date, B becomes insolvent and only 35 paise in a rupee is recovered from his estate. What entry does A pass for the final settlement?",
            options: [
              "Bank Dr. ₹10,500, Bad Debts Dr. ₹19,500 / To B's A/c ₹30,000 (after cancelling B/R first)",
              "Bank Dr. ₹10,500, Bad Debts Dr. ₹19,500 / To B/R A/c ₹30,000 directly",
              "B's A/c Dr. ₹19,500 / To Bad Debts ₹19,500",
              "P&L Dr. ₹10,500 / To B's A/c ₹10,500",
            ],
            correctIndex: 0,
            workingSteps: [
              "Step 1: Dishonour entry first (`B's A/c Dr. 30,000 To B/R A/c 30,000`) — B/R cancel hokar B firse Debtor bana.",
              "Step 2: 35% received = 30,000 × 0.35 = ₹10,500 (`Bank Dr.`); remaining 65% = ₹19,500 (`Bad Debts Dr.`) / `To B's A/c 30,000`.",
            ],
            hinglishExplanation:
              "Option (A) sahi hai! ICAI marking scheme mein Insolvency par pehle Dishonour entry (B Dr To B/R) dikhana compulsory hota hai!",
          },
          {
            id: "ch7-ex4-tf-grace",
            topic: "Negotiable Instruments (ICAI Q1)",
            difficulty: "Basic",
            questionType: "True / False (ICAI Q1)",
            question:
              "State True or False: 'If the maturity date of a bill of exchange falls on a sudden/emergency public holiday declared by the Government, the bill becomes payable on the preceding business day.'",
            options: [
              "FALSE — For an emergency/unforeseen holiday, due date shifts to the SUCCEEDING (next) business day (unlike known Public Holidays which shift 1 day before).",
              "TRUE — All holidays shift the maturity date to the preceding business day.",
            ],
            correctIndex: 0,
            workingSteps: [
              "Pre-declared Public Holiday (15 Aug, Sunday, 26 Jan) → Preceding working day.",
              "Emergency / Sudden Holiday → Succeeding (Next) working day!",
            ],
            hinglishExplanation:
              "Statement **FALSE** hai! Known holiday = 1 din PEHLE; Sudden/Emergency holiday = 1 din BAAD (next working day)!",
          },
        ],
      },
    ],
  },
];
