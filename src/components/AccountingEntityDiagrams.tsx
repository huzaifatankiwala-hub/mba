import { NotebookPaperBackdrop, DIAGRAM_PALETTE as P } from "@/components/diagram-theme";

function ArrowMarkerDefs({ prefix }: { prefix: string }) {
  return (
    <defs>
      <marker
        id={`${prefix}-arrow-green`}
        markerWidth="8"
        markerHeight="8"
        refX="7"
        refY="4"
        orient="auto"
      >
        <path d="M0,1 L7,4 L0,7 Z" fill={P.green} />
      </marker>
      <marker
        id={`${prefix}-arrow-blue`}
        markerWidth="8"
        markerHeight="8"
        refX="7"
        refY="4"
        orient="auto"
      >
        <path d="M0,1 L7,4 L0,7 Z" fill={P.blue} />
      </marker>
      <marker
        id={`${prefix}-arrow-coral`}
        markerWidth="8"
        markerHeight="8"
        refX="7"
        refY="4"
        orient="auto"
      >
        <path d="M0,1 L7,4 L0,7 Z" fill={P.coral} />
      </marker>
    </defs>
  );
}

export function renderEntityDiagram(id: string) {
  switch (id) {
    case "ch7-bills-lifecycle":
      return <BillsLifecycleSvg />;
    case "ch8-final-accounts-flow":
      return <FinalAccountsFlowSvg />;
    case "ch9-npo-subscription":
      return <NpoSubscriptionSvg />;
    case "ch10-single-entry-hub":
      return <SingleEntryHubSvg />;
    case "ch11-partnership-reconst":
      return <PartnershipReconstSvg />;
    case "ch11-dissolution-flow":
      return <DissolutionFlowSvg />;
    case "ch12-share-forfeiture":
      return <ShareForfeitureSvg />;
    case "ch12-calls-arrears-methods":
      return <CallsArrearsMethodsSvg />;
    case "ch12-debenture-redemption":
      return <DebentureRedemptionSvg />;
    default:
      return null;
  }
}

function BillsLifecycleSvg() {
  const paths = [
    {
      y: 22,
      label: "Path A: Retained till Maturity",
      sub: "Cash / Bank Dr. → To B/R",
      fill: P.greenSoft,
      stroke: P.green,
    },
    {
      y: 84,
      label: "Path B: Discounted with Bank",
      sub: "Bank + Discount Dr. → To B/R",
      fill: P.goldSoft,
      stroke: P.gold,
    },
    {
      y: 146,
      label: "Path C: Endorsed to Creditor",
      sub: "Creditor Dr. → To B/R",
      fill: P.blueSoft,
      stroke: P.blue,
    },
    {
      y: 208,
      label: "Path D: Sent for Collection",
      sub: "Bill for Coll. Dr. → To B/R",
      fill: P.greenSoft,
      stroke: P.green,
    },
  ];

  return (
    <svg
      viewBox="0 0 820 280"
      className="quant-diagram-svg"
      role="img"
      aria-label="Bills of Exchange 4 paths flowchart"
    >
      <ArrowMarkerDefs prefix="boe" />
      <NotebookPaperBackdrop height={280} />

      <rect
        x="18"
        y="92"
        width="165"
        height="94"
        rx="8"
        fill={P.blueSoft}
        stroke={P.blue}
        strokeWidth="2"
      />
      <text
        x="100"
        y="118"
        textAnchor="middle"
        fill={P.blue}
        fontSize="14.5"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        1. Bill Accepted
      </text>
      <text x="100" y="138" textAnchor="middle" fill={P.ink} fontSize="11">
        Drawer: B/R A/c Dr.
      </text>
      <text x="100" y="154" textAnchor="middle" fill={P.ink} fontSize="11">
        To Drawee A/c
      </text>
      <text x="100" y="172" textAnchor="middle" fill={P.muted} fontSize="10">
        (Asset B/R created!)
      </text>

      {paths.map((p, i) => (
        <g key={i}>
          <path
            d={`M183,139 C216,139 216,${p.y + 24} 250,${p.y + 24}`}
            fill="none"
            stroke={P.blue}
            strokeWidth="2"
            markerEnd="url(#boe-arrow-blue)"
          />
          <rect
            x="256"
            y={p.y}
            width="260"
            height="48"
            rx="6"
            fill={p.fill}
            stroke={p.stroke}
            strokeWidth="1.5"
          />
          <text
            x="268"
            y={p.y + 21}
            fill={p.stroke}
            fontSize="13.5"
            fontWeight="700"
            fontFamily="var(--font-hand)"
          >
            {p.label}
          </text>
          <text x="268" y={p.y + 39} fill={P.ink} fontSize="10.8">
            {p.sub}
          </text>
          <line
            x1="516"
            y1={p.y + 24}
            x2="544"
            y2={p.y + 24}
            stroke={P.coral}
            strokeWidth="1.6"
            strokeDasharray="4 3"
          />
        </g>
      ))}

      <line
        x1="544"
        y1="46"
        x2="544"
        y2="232"
        stroke={P.coral}
        strokeWidth="1.8"
        strokeDasharray="4 3"
      />
      <line
        x1="544"
        y1="139"
        x2="564"
        y2="139"
        stroke={P.coral}
        strokeWidth="2"
        strokeDasharray="4 3"
        markerEnd="url(#boe-arrow-coral)"
      />

      <rect
        x="570"
        y="54"
        width="232"
        height="170"
        rx="8"
        fill={P.coralSoft}
        stroke={P.coral}
        strokeWidth="2"
      />
      <text
        x="686"
        y="80"
        textAnchor="middle"
        fill={P.coral}
        fontSize="15"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Agar Dishonour Hua?
      </text>
      <text x="686" y="101" textAnchor="middle" fill={P.ink} fontSize="11.2" fontWeight="700">
        Drawer hamesha karega:
      </text>
      <text x="686" y="122" textAnchor="middle" fill={P.coral} fontSize="12" fontWeight="800">
        Drawee A/c Dr.
      </text>
      <text x="686" y="139" textAnchor="middle" fill={P.ink} fontSize="10.5">
        (Bill Amt + Noting Charges)
      </text>
      <line x1="590" y1="151" x2="782" y2="151" stroke={P.line} strokeWidth="1" />
      <text x="686" y="169" textAnchor="middle" fill={P.ink} fontSize="10.3">
        To B/R (Path A) / Bank (Path B)
      </text>
      <text x="686" y="186" textAnchor="middle" fill={P.ink} fontSize="10.3">
        To Endorsee (C) / Coll. (D)
      </text>
      <text x="686" y="206" textAnchor="middle" fill={P.muted} fontSize="10">
        (+ To Cash if Drawer paid Noting)
      </text>
    </svg>
  );
}

function FinalAccountsFlowSvg() {
  return (
    <svg
      viewBox="0 0 820 284"
      className="quant-diagram-svg"
      role="img"
      aria-label="Final Accounts pipeline flowchart"
    >
      <ArrowMarkerDefs prefix="fa" />
      <NotebookPaperBackdrop height={284} />

      <rect
        x="18"
        y="22"
        width="174"
        height="120"
        rx="8"
        fill={P.blueSoft}
        stroke={P.blue}
        strokeWidth="1.8"
      />
      <text
        x="105"
        y="46"
        textAnchor="middle"
        fill={P.blue}
        fontSize="14"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        1. Trial Balance Items
      </text>
      <text x="105" y="65" textAnchor="middle" fill={P.ink} fontSize="10.3">
        SIRF EK JAGAH jaate hain:
      </text>
      <text x="28" y="87" fill={P.ink} fontSize="10">
        • Direct Exp / Sales → Trading
      </text>
      <text x="28" y="105" fill={P.ink} fontSize="10">
        • Indirect Exp / Inc → P&amp;L
      </text>
      <text x="28" y="123" fill={P.ink} fontSize="10">
        • Assets / Liab / Cap → B/S
      </text>

      <rect
        x="18"
        y="158"
        width="174"
        height="104"
        rx="8"
        fill={P.coralSoft}
        stroke={P.coral}
        strokeWidth="1.8"
      />
      <text
        x="105"
        y="182"
        textAnchor="middle"
        fill={P.coral}
        fontSize="14"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        2. Outside Adjustments
      </text>
      <text x="105" y="201" textAnchor="middle" fill={P.ink} fontSize="10.3">
        HAMESHA DO JAGAH (Dual):
      </text>
      <text x="28" y="222" fill={P.ink} fontSize="10">
        ① Trading / P&amp;L mein Dr/Cr
      </text>
      <text x="28" y="240" fill={P.ink} fontSize="10">
        ② Balance Sheet Asset/Liab
      </text>

      <line
        x1="192"
        y1="82"
        x2="236"
        y2="82"
        stroke={P.blue}
        strokeWidth="2"
        markerEnd="url(#fa-arrow-blue)"
      />
      <path
        d="M192,210 L214,210 L214,160 L236,160"
        fill="none"
        stroke={P.coral}
        strokeWidth="2"
        markerEnd="url(#fa-arrow-coral)"
      />

      <rect
        x="242"
        y="24"
        width="166"
        height="236"
        rx="8"
        fill={P.goldSoft}
        stroke={P.gold}
        strokeWidth="1.8"
      />
      <text
        x="325"
        y="48"
        textAnchor="middle"
        fill={P.gold}
        fontSize="15"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Trading A/c
      </text>
      <text x="325" y="65" textAnchor="middle" fill={P.muted} fontSize="10">
        (Factory / Direct Level)
      </text>
      <text x="254" y="88" fill={P.ink} fontSize="10.3">
        Dr: Op Stock, Net Purch,
      </text>
      <text x="254" y="105" fill={P.ink} fontSize="10.3">
        Wages, Carriage Inward
      </text>
      <line x1="254" y1="120" x2="396" y2="120" stroke={P.line} />
      <text x="254" y="140" fill={P.ink} fontSize="10.3">
        Cr: Net Sales, Cl Stock,
      </text>
      <text x="254" y="157" fill={P.ink} fontSize="10.3">
        Goods Loss / Samples
      </text>
      <rect x="254" y="182" width="142" height="60" rx="6" fill={P.cardBg} stroke={P.green} />
      <text x="325" y="206" textAnchor="middle" fill={P.green} fontSize="11.5" fontWeight="800">
        Gross Profit c/d
      </text>
      <text x="325" y="224" textAnchor="middle" fill={P.muted} fontSize="10">
        (Transfers to P&amp;L Cr.)
      </text>

      <line
        x1="408"
        y1="140"
        x2="436"
        y2="140"
        stroke={P.green}
        strokeWidth="2.2"
        markerEnd="url(#fa-arrow-green)"
      />

      <rect
        x="442"
        y="24"
        width="166"
        height="236"
        rx="8"
        fill={P.greenSoft}
        stroke={P.green}
        strokeWidth="1.8"
      />
      <text
        x="525"
        y="48"
        textAnchor="middle"
        fill={P.green}
        fontSize="15"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Profit &amp; Loss A/c
      </text>
      <text x="525" y="65" textAnchor="middle" fill={P.muted} fontSize="10">
        (Office / Selling Level)
      </text>
      <text x="454" y="88" fill={P.ink} fontSize="10.3">
        Dr: Salary, Rent, Dep,
      </text>
      <text x="454" y="105" fill={P.ink} fontSize="10.3">
        Bad Debts, Carriage Out
      </text>
      <line x1="454" y1="120" x2="596" y2="120" stroke={P.line} />
      <text x="454" y="140" fill={P.ink} fontSize="10.3">
        Cr: GP b/d, Disc Recd,
      </text>
      <text x="454" y="157" fill={P.ink} fontSize="10.3">
        Rent / Comm Received
      </text>
      <rect x="454" y="182" width="142" height="60" rx="6" fill={P.cardBg} stroke={P.blue} />
      <text x="525" y="206" textAnchor="middle" fill={P.blue} fontSize="11.5" fontWeight="800">
        Net Profit → Capital
      </text>
      <text x="525" y="224" textAnchor="middle" fill={P.muted} fontSize="10">
        (Added to Capital in B/S)
      </text>

      <line
        x1="608"
        y1="140"
        x2="636"
        y2="140"
        stroke={P.blue}
        strokeWidth="2.2"
        markerEnd="url(#fa-arrow-blue)"
      />

      <rect
        x="642"
        y="24"
        width="160"
        height="236"
        rx="8"
        fill={P.blueSoft}
        stroke={P.blue}
        strokeWidth="1.8"
      />
      <text
        x="722"
        y="48"
        textAnchor="middle"
        fill={P.blue}
        fontSize="15"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Balance Sheet
      </text>
      <text x="722" y="65" textAnchor="middle" fill={P.muted} fontSize="10">
        (Position on Year-End)
      </text>
      <text x="654" y="92" fill={P.ink} fontSize="10.5" fontWeight="700">
        Liabilities (Left):
      </text>
      <text x="654" y="109" fill={P.ink} fontSize="10">
        Cap + NP − Drawings
      </text>
      <text x="654" y="125" fill={P.ink} fontSize="10">
        + Loans, Creditors, O/S
      </text>
      <line x1="654" y1="140" x2="790" y2="140" stroke={P.line} />
      <text x="654" y="160" fill={P.ink} fontSize="10.5" fontWeight="700">
        Assets (Right):
      </text>
      <text x="654" y="177" fill={P.ink} fontSize="10">
        Fixed Assets (less Dep)
      </text>
      <text x="654" y="193" fill={P.ink} fontSize="10">
        Cl Stock, Net Debtors,
      </text>
      <text x="654" y="209" fill={P.ink} fontSize="10">
        Prepaid, Accrued, Cash
      </text>
      <text x="722" y="242" textAnchor="middle" fill={P.green} fontSize="11.2" fontWeight="800">
        Total L = Total A ✓
      </text>
    </svg>
  );
}

function NpoSubscriptionSvg() {
  return (
    <svg
      viewBox="0 0 820 284"
      className="quant-diagram-svg"
      role="img"
      aria-label="NPO Receipts to Income and Subscription T-account map"
    >
      <ArrowMarkerDefs prefix="npo" />
      <NotebookPaperBackdrop height={284} />

      <rect
        x="18"
        y="20"
        width="222"
        height="244"
        rx="8"
        fill={P.blueSoft}
        stroke={P.blue}
        strokeWidth="1.8"
      />
      <text
        x="129"
        y="46"
        textAnchor="middle"
        fill={P.blue}
        fontSize="14.5"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Receipts &amp; Payments (Cash)
      </text>
      <text x="129" y="65" textAnchor="middle" fill={P.muted} fontSize="10">
        Real A/c · Opening &amp; Closing Cash
      </text>
      <text x="30" y="94" fill={P.ink} fontSize="10.3">
        • Capital + Revenue items both
      </text>
      <text x="30" y="116" fill={P.ink} fontSize="10.3">
        • Last Yr + Current + Next Yr cash
      </text>
      <text x="30" y="138" fill={P.ink} fontSize="10.3">
        • NO Non-cash items (No Dep!)
      </text>
      <rect x="30" y="166" width="198" height="78" rx="6" fill={P.cardBg} stroke={P.coral} />
      <text x="129" y="188" textAnchor="middle" fill={P.coral} fontSize="11" fontWeight="800">
        Filter for Income &amp; Exp:
      </text>
      <text x="129" y="207" textAnchor="middle" fill={P.ink} fontSize="10">
        Sirf Current Year + Revenue items
      </text>
      <text x="129" y="224" textAnchor="middle" fill={P.ink} fontSize="10">
        (+ Dep, O/S, Prepaid adjustments)
      </text>

      <line
        x1="240"
        y1="142"
        x2="278"
        y2="142"
        stroke={P.green}
        strokeWidth="2.4"
        markerEnd="url(#npo-arrow-green)"
      />

      <rect
        x="284"
        y="20"
        width="518"
        height="244"
        rx="8"
        fill={P.greenSoft}
        stroke={P.green}
        strokeWidth="1.8"
      />
      <text
        x="543"
        y="47"
        textAnchor="middle"
        fill={P.green}
        fontSize="15"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Subscription A/c (T-Account Secret — Kabhi Galat Nahin Hoga!)
      </text>
      <line x1="298" y1="62" x2="788" y2="62" stroke={P.green} strokeWidth="1.5" />
      <line x1="541" y1="62" x2="541" y2="250" stroke={P.coral} strokeWidth="1.4" />
      <line x1="545" y1="62" x2="545" y2="250" stroke={P.coral} strokeWidth="1.4" />

      <text
        x="418"
        y="83"
        textAnchor="middle"
        fill={P.coral}
        fontSize="13.5"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Dr. Side (Left)
      </text>
      <text x="298" y="109" fill={P.ink} fontSize="10.4" fontWeight="700">
        To Opening O/S Sub (Asset b/d)
      </text>
      <text x="298" y="133" fill={P.green} fontSize="10.8" fontWeight="800">
        To Income &amp; Exp A/c (Bal. Fig ✓)
      </text>
      <text x="298" y="157" fill={P.ink} fontSize="10.4" fontWeight="700">
        To Closing Advance (Liab c/d)
      </text>
      <text x="298" y="190" fill={P.muted} fontSize="10">
        Kyu? O/S Asset ka opening Dr. hai;
      </text>
      <text x="298" y="207" fill={P.muted} fontSize="10">
        Cl. Advance Liability Dr. c/d par aati hai!
      </text>

      <text
        x="674"
        y="83"
        textAnchor="middle"
        fill={P.blue}
        fontSize="13.5"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Cr. Side (Right)
      </text>
      <text x="558" y="109" fill={P.ink} fontSize="10.4" fontWeight="700">
        By Opening Advance (Liab b/d)
      </text>
      <text x="558" y="133" fill={P.blue} fontSize="10.8" fontWeight="800">
        By Bank / R&amp;P (Total Cash Recd)
      </text>
      <text x="558" y="157" fill={P.ink} fontSize="10.4" fontWeight="700">
        By Closing O/S Sub (Asset c/d)
      </text>
      <text x="558" y="190" fill={P.muted} fontSize="10">
        Formula: Cash − Op O/S + Cl O/S
      </text>
      <text x="558" y="207" fill={P.muted} fontSize="10">
        + Op Adv − Cl Adv = I&amp;E Income!
      </text>
    </svg>
  );
}

function SingleEntryHubSvg() {
  const hubs = [
    {
      y: 22,
      title: "1. Opening Statement of Affairs",
      out: "→ Opening Capital",
      fill: P.goldSoft,
      stroke: P.gold,
    },
    {
      y: 80,
      title: "2. Total Debtors & B/R A/c",
      out: "→ Credit Sales / Cash Recd",
      fill: P.blueSoft,
      stroke: P.blue,
    },
    {
      y: 138,
      title: "3. Total Creditors & B/P A/c",
      out: "→ Credit Purchases / Paid",
      fill: P.coralSoft,
      stroke: P.coral,
    },
    {
      y: 196,
      title: "4. Cash & Bank Summary A/c",
      out: "→ Closing Cash / Drawings",
      fill: P.greenSoft,
      stroke: P.green,
    },
  ];

  return (
    <svg
      viewBox="0 0 820 276"
      className="quant-diagram-svg"
      role="img"
      aria-label="Single Entry Conversion Missing Figure Hub"
    >
      <ArrowMarkerDefs prefix="se" />
      <NotebookPaperBackdrop height={276} />

      {hubs.map((b, idx) => (
        <g key={idx}>
          <rect
            x="20"
            y={b.y}
            width="320"
            height="48"
            rx="7"
            fill={b.fill}
            stroke={b.stroke}
            strokeWidth="1.6"
          />
          <text
            x="34"
            y={b.y + 21}
            fill={b.stroke}
            fontSize="13.5"
            fontWeight="700"
            fontFamily="var(--font-hand)"
          >
            {b.title}
          </text>
          <text x="34" y={b.y + 39} fill={P.ink} fontSize="10.8" fontWeight="700">
            {b.out}
          </text>
          <line x1="340" y1={b.y + 24} x2="398" y2={b.y + 24} stroke={b.stroke} strokeWidth="1.8" />
        </g>
      ))}

      <line x1="398" y1="46" x2="398" y2="220" stroke={P.blue} strokeWidth="2" />
      <line
        x1="398"
        y1="133"
        x2="474"
        y2="133"
        stroke={P.blue}
        strokeWidth="2.4"
        markerEnd="url(#se-arrow-blue)"
      />

      <rect
        x="480"
        y="38"
        width="320"
        height="192"
        rx="9"
        fill={P.blueSoft}
        stroke={P.blue}
        strokeWidth="2"
      />
      <text
        x="640"
        y="66"
        textAnchor="middle"
        fill={P.blue}
        fontSize="15.5"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Complete Final Accounts!
      </text>
      <text x="640" y="90" textAnchor="middle" fill={P.ink} fontSize="11.2">
        Saari missing figures milne ke baad:
      </text>
      <rect x="500" y="106" width="280" height="32" rx="5" fill={P.cardBg} stroke={P.green} />
      <text x="640" y="126" textAnchor="middle" fill={P.green} fontSize="11" fontWeight="800">
        Trading A/c (Total Sales = Cash + Credit)
      </text>
      <rect x="500" y="144" width="280" height="32" rx="5" fill={P.cardBg} stroke={P.gold} />
      <text x="640" y="164" textAnchor="middle" fill={P.gold} fontSize="11" fontWeight="800">
        Profit &amp; Loss A/c (Indirect Exp &amp; Dep)
      </text>
      <rect x="500" y="182" width="280" height="32" rx="5" fill={P.cardBg} stroke={P.blue} />
      <text x="640" y="202" textAnchor="middle" fill={P.blue} fontSize="11" fontWeight="800">
        Closing Balance Sheet (Tallies 100% ✓)
      </text>
    </svg>
  );
}

function PartnershipReconstSvg() {
  const steps = [
    {
      x: 18,
      title: "Step 1: Ratios",
      lines: ["Admission: Sacrifice", "= Old − New", "Retirement: Gain", "= New − Old"],
      fill: P.blueSoft,
      stroke: P.blue,
    },
    {
      x: 218,
      title: "Step 2: Revaluation",
      lines: [
        "Asset ↑ / Liab ↓ → Cr.",
        "Asset ↓ / Liab ↑ → Dr.",
        "Profit / Loss → OLD",
        "Partners in OLD Ratio",
      ],
      fill: P.goldSoft,
      stroke: P.gold,
    },
    {
      x: 418,
      title: "Step 3: Reserves & GW",
      lines: [
        "Free Reserves → Old Ratio",
        "Goodwill Adjustment:",
        "Gaining Dr. (in Gain)",
        "To Sacrificing Cr.",
      ],
      fill: P.coralSoft,
      stroke: P.coral,
    },
    {
      x: 618,
      title: "Step 4: Cap & New B/S",
      lines: [
        "Update Partners' Cap",
        "Check Cash / Loan bal",
        "New B/S with Revised",
        "Values (Matches ✓)",
      ],
      fill: P.greenSoft,
      stroke: P.green,
    },
  ];

  return (
    <svg
      viewBox="0 0 820 288"
      className="quant-diagram-svg"
      role="img"
      aria-label="Partnership Admission and Retirement 4-step flowchart"
    >
      <ArrowMarkerDefs prefix="part" />
      <NotebookPaperBackdrop height={288} />

      {steps.map((s, idx) => (
        <g key={idx}>
          <rect
            x={s.x}
            y="24"
            width="182"
            height="172"
            rx="8"
            fill={s.fill}
            stroke={s.stroke}
            strokeWidth="1.8"
          />
          <text
            x={s.x + 91}
            y="52"
            textAnchor="middle"
            fill={s.stroke}
            fontSize="14.5"
            fontWeight="700"
            fontFamily="var(--font-hand)"
          >
            {s.title}
          </text>
          {s.lines.map((ln, lIdx) => (
            <text
              key={lIdx}
              x={s.x + 91}
              y={84 + lIdx * 24}
              textAnchor="middle"
              fill={P.ink}
              fontSize="10.6"
            >
              {ln}
            </text>
          ))}
          {idx < 3 && (
            <line
              x1={s.x + 182}
              y1="110"
              x2={s.x + 196}
              y2="110"
              stroke={P.blue}
              strokeWidth="2.2"
              markerEnd="url(#part-arrow-blue)"
            />
          )}
        </g>
      ))}

      <rect
        x="18"
        y="214"
        width="784"
        height="56"
        rx="7"
        fill={P.cardBg}
        stroke={P.coral}
        strokeDasharray="4 3"
      />
      <text x="410" y="237" textAnchor="middle" fill={P.coral} fontSize="11.2" fontWeight="800">
        AS-26 Rule: Purchased Goodwill (paid in cash) hi Balance Sheet mein aata hai;
      </text>
      <text x="410" y="255" textAnchor="middle" fill={P.ink} fontSize="11" fontWeight="700">
        Revalued / Self-Generated Goodwill hamesha Capital / Current A/c se adjust hota hai!
      </text>
    </svg>
  );
}

function DissolutionFlowSvg() {
  const ladder = [
    {
      y: 72,
      text: "Priority 1: Realisation Expenses + Third-Party Liabilities",
      c: P.coral,
    },
    {
      y: 112,
      text: "Priority 2: Partner's Loan A/c (Paid via Bank, NOT Realisation)",
      c: P.blue,
    },
    {
      y: 152,
      text: "Priority 3: Partners' Capital A/c final settlement (Bank Cr.)",
      c: P.green,
    },
    {
      y: 192,
      text: "Garner vs Murray: Solvent share insolvency loss in Capital Ratio",
      c: P.gold,
    },
  ];

  return (
    <svg
      viewBox="0 0 820 278"
      className="quant-diagram-svg"
      role="img"
      aria-label="Partnership Dissolution Order of Settlement"
    >
      <ArrowMarkerDefs prefix="dis" />
      <NotebookPaperBackdrop height={278} />

      <rect
        x="18"
        y="22"
        width="244"
        height="232"
        rx="8"
        fill={P.coralSoft}
        stroke={P.coral}
        strokeWidth="1.8"
      />
      <text
        x="140"
        y="50"
        textAnchor="middle"
        fill={P.coral}
        fontSize="14.5"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        1. Close Books via Realisation
      </text>
      <text x="32" y="80" fill={P.ink} fontSize="10.6">
        • Non-Cash Assets → Dr. (BV)
      </text>
      <text x="32" y="104" fill={P.ink} fontSize="10.6">
        • Outsider Liab → Cr. (BV)
      </text>
      <text x="32" y="128" fill={P.ink} fontSize="10.6">
        • Assets Sold → By Bank (Cr.)
      </text>
      <text x="32" y="152" fill={P.ink} fontSize="10.6">
        • Liab Paid → To Bank (Dr.)
      </text>
      <text x="32" y="186" fill={P.coral} fontSize="10.2" fontWeight="700">
        Unrecorded Liab silent? Still PAY!
      </text>
      <text x="32" y="210" fill={P.muted} fontSize="10.2">
        Tangible Asset silent? Value = ₹0
      </text>

      <line
        x1="262"
        y1="138"
        x2="288"
        y2="138"
        stroke={P.blue}
        strokeWidth="2.2"
        markerEnd="url(#dis-arrow-blue)"
      />

      <rect
        x="294"
        y="22"
        width="508"
        height="232"
        rx="8"
        fill={P.greenSoft}
        stroke={P.green}
        strokeWidth="1.8"
      />
      <text
        x="548"
        y="50"
        textAnchor="middle"
        fill={P.green}
        fontSize="14.5"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        2. Sec 48 Order of Cash Settlement (Priority Ladder)
      </text>
      {ladder.map((r, i) => (
        <g key={i}>
          <rect x="310" y={r.y} width="476" height="32" rx="6" fill={P.cardBg} stroke={r.c} />
          <text x="322" y={r.y + 20} fill={r.c} fontSize="10.4" fontWeight="800">
            {r.text}
          </text>
        </g>
      ))}
    </svg>
  );
}

function ShareForfeitureSvg() {
  const boxes = [
    {
      x: 18,
      title: "1. Forfeiture Entry",
      l1: "Share Cap Dr. (Called-up FV)",
      l2: "Sec Prem Dr. (ONLY if unpaid)",
      l3: "To Share Forfeited (Recd FV)",
      l4: "To Calls-in-Arrears / Call",
      fill: P.coralSoft,
      stroke: P.coral,
    },
    {
      x: 286,
      title: "2. Reissue of Shares",
      l1: "Bank A/c Dr. (Cash Recd)",
      l2: "Share Forfeited Dr. (Discount)",
      l3: "To Share Capital (Paid-up FV)",
      l4: "(Or To Sec Prem if > FV)",
      fill: P.blueSoft,
      stroke: P.blue,
    },
    {
      x: 554,
      title: "3. Capital Reserve Transfer",
      l1: "Share Forfeited Dr.",
      l2: "To Capital Reserve A/c",
      l3: "= (Forfeited on Reissued",
      l4: "Shares) − Reissue Discount",
      fill: P.greenSoft,
      stroke: P.green,
    },
  ];

  return (
    <svg
      viewBox="0 0 820 284"
      className="quant-diagram-svg"
      role="img"
      aria-label="Share Issue, Forfeiture, Reissue and Capital Reserve pipeline"
    >
      <ArrowMarkerDefs prefix="sf" />
      <NotebookPaperBackdrop height={284} />

      {boxes.map((b, i) => (
        <g key={i}>
          <rect
            x={b.x}
            y="22"
            width="248"
            height="168"
            rx="8"
            fill={b.fill}
            stroke={b.stroke}
            strokeWidth="1.8"
          />
          <text
            x={b.x + 124}
            y="50"
            textAnchor="middle"
            fill={b.stroke}
            fontSize="15"
            fontWeight="700"
            fontFamily="var(--font-hand)"
          >
            {b.title}
          </text>
          <text
            x={b.x + 124}
            y="78"
            textAnchor="middle"
            fill={P.ink}
            fontSize="10.8"
            fontWeight="700"
          >
            {b.l1}
          </text>
          <text x={b.x + 124} y="102" textAnchor="middle" fill={P.ink} fontSize="10.8">
            {b.l2}
          </text>
          <text x={b.x + 124} y="126" textAnchor="middle" fill={P.ink} fontSize="10.8">
            {b.l3}
          </text>
          <text x={b.x + 124} y="150" textAnchor="middle" fill={P.muted} fontSize="10.4">
            {b.l4}
          </text>
          {i < 2 && (
            <line
              x1={b.x + 248}
              y1="106"
              x2={b.x + 266}
              y2="106"
              stroke={P.blue}
              strokeWidth="2.4"
              markerEnd="url(#sf-arrow-blue)"
            />
          )}
        </g>
      ))}

      <rect
        x="18"
        y="206"
        width="784"
        height="58"
        rx="8"
        fill={P.goldSoft}
        stroke={P.gold}
        strokeWidth="1.6"
      />
      <text x="410" y="229" textAnchor="middle" fill={P.gold} fontSize="11" fontWeight="800">
        Pro-Rata Shortcut: Agar excess Application money Allotment par adjust hua hai, toh unpaid
        Allotment:
      </text>
      <text x="410" y="249" textAnchor="middle" fill={P.ink} fontSize="10.8" fontWeight="700">
        = Allotment Due (Allotted × Rate) − Excess App Money [(Applied − Allotted) × App Rate]
      </text>
    </svg>
  );
}

function CallsArrearsMethodsSvg() {
  return (
    <svg
      viewBox="0 0 820 292"
      className="quant-diagram-svg"
      role="img"
      aria-label="With Calls-in-Arrears A/c vs Without Calls-in-Arrears A/c comparison"
    >
      <ArrowMarkerDefs prefix="cia" />
      <NotebookPaperBackdrop height={292} />

      <rect
        x="18"
        y="18"
        width="382"
        height="198"
        rx="8"
        fill={P.blueSoft}
        stroke={P.blue}
        strokeWidth="1.8"
      />
      <text
        x="209"
        y="46"
        textAnchor="middle"
        fill={P.blue}
        fontSize="15"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Method 1: OPENING Calls-in-Arrears A/c
      </text>
      <text x="34" y="72" fill={P.ink} fontSize="10.6" fontWeight="700">
        1. Call Receipt par Unpaid alag Transfer:
      </text>
      <text x="44" y="92" fill={P.blue} fontSize="10.4" fontWeight="700">
        Bank A/c Dr. + Calls-in-Arrears A/c Dr.
      </text>
      <text x="58" y="109" fill={P.ink} fontSize="10.4">
        To Share Allotment / First Call A/c
      </text>
      <line x1="34" y1="122" x2="384" y2="122" stroke={P.line} />
      <text x="34" y="142" fill={P.ink} fontSize="10.6" fontWeight="700">
        2. Forfeiture par Credit:
      </text>
      <text x="44" y="160" fill={P.coral} fontSize="10.4" fontWeight="700">
        To Calls-in-Arrears A/c (Allotment/Call Nahi!)
      </text>
      <text x="34" y="186" fill={P.muted} fontSize="10.2">
        • Table F Interest (10% p.a.) tracks easily!
      </text>
      <text x="34" y="202" fill={P.muted} fontSize="10.2">
        • Allotment/Call A/c zero (closed) ho jaata hai.
      </text>

      <rect
        x="420"
        y="18"
        width="382"
        height="198"
        rx="8"
        fill={P.greenSoft}
        stroke={P.green}
        strokeWidth="1.8"
      />
      <text
        x="611"
        y="46"
        textAnchor="middle"
        fill={P.green}
        fontSize="15"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Method 2: WITHOUT Calls-in-Arrears A/c
      </text>
      <text x="436" y="72" fill={P.ink} fontSize="10.6" fontWeight="700">
        1. Call Receipt par Sirf Cash Entry:
      </text>
      <text x="446" y="92" fill={P.green} fontSize="10.4" fontWeight="700">
        Bank A/c Dr. (Actual Cash Received ONLY)
      </text>
      <text x="460" y="109" fill={P.ink} fontSize="10.4">
        To Share Allotment / First Call A/c
      </text>
      <line x1="436" y1="122" x2="786" y2="122" stroke={P.line} />
      <text x="436" y="142" fill={P.ink} fontSize="10.6" fontWeight="700">
        2. Forfeiture par Credit:
      </text>
      <text x="446" y="160" fill={P.coral} fontSize="10.4" fontWeight="700">
        To Share Allotment / To Share Call A/c
      </text>
      <text x="436" y="186" fill={P.muted} fontSize="10.2">
        • Allotment/Call A/c mein open Dr. balance rehta hai.
      </text>
      <text x="436" y="202" fill={P.muted} fontSize="10.2">
        • B/S Note 1 mein wahi unpaid amount less hota hai!
      </text>

      <rect
        x="18"
        y="228"
        width="784"
        height="48"
        rx="8"
        fill={P.coralSoft}
        stroke={P.coral}
        strokeWidth="1.6"
      />
      <text x="410" y="248" textAnchor="middle" fill={P.coral} fontSize="11" fontWeight="800">
        ICAI Exam Rule: Dono Methods 100% VALID hain (Jab tak question specify na kare)!
      </text>
      <text x="410" y="266" textAnchor="middle" fill={P.ink} fontSize="10.6" fontWeight="700">
        B/S Schedule III Note 1 Final Paid-up Share Capital (Called-up − Calls Unpaid) dono mein
        EXACT SAME aata hai!
      </text>
    </svg>
  );
}

function DebentureRedemptionSvg() {
  return (
    <svg
      viewBox="0 0 820 274"
      className="quant-diagram-svg"
      role="img"
      aria-label="Debenture Issue 6 cases and Preference Share Redemption rules"
    >
      <ArrowMarkerDefs prefix="deb" />
      <NotebookPaperBackdrop height={274} />

      <rect
        x="18"
        y="20"
        width="414"
        height="232"
        rx="8"
        fill={P.blueSoft}
        stroke={P.blue}
        strokeWidth="1.8"
      />
      <text
        x="225"
        y="48"
        textAnchor="middle"
        fill={P.blue}
        fontSize="14.5"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Issue of Debentures (Redemption Terms Impact)
      </text>
      <text x="34" y="78" fill={P.ink} fontSize="10.8" fontWeight="700">
        • Issue at Discount + Redeem at Par:
      </text>
      <text x="44" y="97" fill={P.muted} fontSize="10.4">
        Discount on Issue A/c Dr. (Normal)
      </text>
      <text x="34" y="124" fill={P.ink} fontSize="10.8" fontWeight="700">
        • Issue at Par/Prem + Redeem at Premium:
      </text>
      <text x="44" y="143" fill={P.coral} fontSize="10.4" fontWeight="700">
        Loss on Issue Dr. &amp; Premium on Redemption Cr.
      </text>
      <text x="34" y="170" fill={P.ink} fontSize="10.8" fontWeight="700">
        • Issue at Discount + Redeem at Premium:
      </text>
      <text x="44" y="189" fill={P.coral} fontSize="10.4" fontWeight="700">
        Loss on Issue Dr. = (Issue Disc + Red. Prem)!
      </text>
      <text x="34" y="222" fill={P.green} fontSize="10.2" fontWeight="800">
        Year 1 Write-off: Sec Prem → Capital Res. → P&amp;L
      </text>

      <rect
        x="450"
        y="20"
        width="352"
        height="232"
        rx="8"
        fill={P.greenSoft}
        stroke={P.green}
        strokeWidth="1.8"
      />
      <text
        x="626"
        y="48"
        textAnchor="middle"
        fill={P.green}
        fontSize="14.5"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Sec 55: Pref. Share Redemption Rule
      </text>
      <rect x="466" y="66" width="320" height="58" rx="6" fill={P.cardBg} stroke={P.green} />
      <text x="626" y="88" textAnchor="middle" fill={P.green} fontSize="11.2" fontWeight="800">
        Nominal Value Redeemed =
      </text>
      <text x="626" y="109" textAnchor="middle" fill={P.ink} fontSize="10.4" fontWeight="700">
        Fresh Issue Proceeds (FV) + CRR (Free Reserves)
      </text>
      <text x="468" y="152" fill={P.ink} fontSize="10.8">
        • Only FULLY PAID pref. shares redeem
      </text>
      <text x="468" y="174" fill={P.ink} fontSize="10.8">
        • Premium on Red.: Free Res. / Sec Prem*
      </text>
      <text x="468" y="196" fill={P.coral} fontSize="10.4" fontWeight="700">
        • CRR allowed ONLY for Bonus Shares!
      </text>
      <text x="468" y="222" fill={P.muted} fontSize="10">
        (*Sec 133 cos: Sec Prem cannot pay Red Prem!)
      </text>
    </svg>
  );
}
