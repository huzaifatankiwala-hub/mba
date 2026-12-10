import { NotebookPaperBackdrop, DIAGRAM_PALETTE as P } from "@/components/diagram-theme";

export function renderMbaDiagram(id: string) {
  switch (id) {
    case "mba-schedule3-bridge":
      return <Schedule3BridgeSvg />;
    case "mba-ratio-dupont":
      return <RatioDupontSvg />;
    case "mba-fund-vs-cashflow":
      return <FundVsCashFlowSvg />;
    case "mba-costsheet-flow":
      return <CostSheetFlowSvg />;
    case "mba-cvp-breakeven":
      return <CvpBreakEvenSvg />;
    case "mba-budget-hierarchy":
      return <BudgetHierarchySvg />;
    case "mba-variance-tree":
      return <VarianceTreeSvg />;
    case "mba-recent-developments":
      return <RecentDevelopmentsSvg />;
    default:
      return null;
  }
}

function MbaDefs({ prefix }: { prefix: string }) {
  return (
    <defs>
      <marker id={`${prefix}-b`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
        <path d="M0,1 L7,4 L0,7 Z" fill={P.blue} />
      </marker>
      <marker id={`${prefix}-g`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
        <path d="M0,1 L7,4 L0,7 Z" fill={P.green} />
      </marker>
      <marker id={`${prefix}-c`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
        <path d="M0,1 L7,4 L0,7 Z" fill={P.coral} />
      </marker>
    </defs>
  );
}

function Schedule3BridgeSvg() {
  return (
    <svg
      viewBox="0 0 820 290"
      className="quant-diagram-svg"
      role="img"
      aria-label="Companies Act 2013 Schedule III Vertical P&L and Balance Sheet Structure"
    >
      <MbaDefs prefix="sch3" />
      <NotebookPaperBackdrop height={290} />

      <rect
        x="18"
        y="16"
        width="382"
        height="258"
        rx="8"
        fill={P.blueSoft}
        stroke={P.blue}
        strokeWidth="1.8"
      />
      <text
        x="209"
        y="42"
        textAnchor="middle"
        fill={P.blue}
        fontSize="15"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Part II: Statement of Profit &amp; Loss (Vertical)
      </text>
      {[
        { y: 56, t: "I. Revenue from Operations + II. Other Income", bg: P.cardBg, c: P.green },
        { y: 86, t: "III. Total Income (I + II)", bg: P.greenSoft, c: P.green },
        {
          y: 116,
          t: "IV. Expenses (COGS / Emp / Finance / Dep / Other)",
          bg: P.cardBg,
          c: P.coral,
        },
        {
          y: 146,
          t: "V. Profit Before Exceptional Items & Tax (III − IV)",
          bg: P.goldSoft,
          c: P.gold,
        },
        { y: 176, t: "VIII. Tax Expense (Current Tax + Deferred Tax)", bg: P.cardBg, c: P.coral },
        {
          y: 206,
          t: "IX. Profit After Tax (PAT) → Transfer to Reserves",
          bg: P.greenSoft,
          c: P.green,
        },
      ].map((r) => (
        <g key={r.y}>
          <rect x="30" y={r.y} width="358" height="24" rx="4" fill={r.bg} stroke={P.line} />
          <text x="40" y={r.y + 16} fill={r.c} fontSize="10.4" fontWeight="700">
            {r.t}
          </text>
        </g>
      ))}
      <text x="209" y="254" textAnchor="middle" fill={P.muted} fontSize="10">
        No Dr./Cr. headers! Gross Profit alag line nahin banti!
      </text>

      <rect
        x="420"
        y="16"
        width="382"
        height="258"
        rx="8"
        fill={P.greenSoft}
        stroke={P.green}
        strokeWidth="1.8"
      />
      <text
        x="611"
        y="42"
        textAnchor="middle"
        fill={P.green}
        fontSize="15"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Part I: Vertical Balance Sheet (Sec 129)
      </text>
      <rect x="434" y="56" width="354" height="90" rx="6" fill={P.cardBg} stroke={P.coral} />
      <text x="446" y="75" fill={P.coral} fontSize="11" fontWeight="800">
        I. EQUITY AND LIABILITIES
      </text>
      <text x="446" y="95" fill={P.ink} fontSize="10.2">
        1. Shareholders&apos; Funds (Share Capital + Reserves &amp; Surplus)
      </text>
      <text x="446" y="113" fill={P.ink} fontSize="10.2">
        2. Non-Current Liabilities (Long-Term Borrowings, DTL)
      </text>
      <text x="446" y="131" fill={P.ink} fontSize="10.2">
        3. Current Liabilities (ST Borrowings, Trade Payables, O/S)
      </text>

      <rect x="434" y="156" width="354" height="86" rx="6" fill={P.cardBg} stroke={P.blue} />
      <text x="446" y="175" fill={P.blue} fontSize="11" fontWeight="800">
        II. ASSETS
      </text>
      <text x="446" y="195" fill={P.ink} fontSize="10.2">
        1. Non-Current Assets (PPE, Intangibles, CWIP, NC Inv.)
      </text>
      <text x="446" y="213" fill={P.ink} fontSize="10.2">
        2. Current Assets (Inventories, Trade Rec., Cash, ST Loans)
      </text>
      <text x="446" y="231" fill={P.green} fontSize="10.2" fontWeight="700">
        Total (I) ALWAYS Equals Total (II) — Notes to Accounts inline!
      </text>

      <text x="611" y="262" textAnchor="middle" fill={P.muted} fontSize="10">
        Calls-in-Arrears Share Capital Note se deduct hota hai (Asset nahin!)
      </text>
    </svg>
  );
}

function RatioDupontSvg() {
  return (
    <svg
      viewBox="0 0 820 296"
      className="quant-diagram-svg"
      role="img"
      aria-label="DuPont ROE Breakdown and Financial Analysis Tools"
    >
      <MbaDefs prefix="dup" />
      <NotebookPaperBackdrop height={296} />

      <rect
        x="245"
        y="16"
        width="330"
        height="54"
        rx="8"
        fill={P.greenSoft}
        stroke={P.green}
        strokeWidth="2"
      />
      <text
        x="410"
        y="39"
        textAnchor="middle"
        fill={P.green}
        fontSize="16"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        DuPont Return on Equity (ROE) = PAT ÷ Equity
      </text>
      <text x="410" y="59" textAnchor="middle" fill={P.ink} fontSize="10.6" fontWeight="700">
        3-Driver Decomposition: Profitability × Efficiency × Leverage
      </text>

      <path
        d="M310,70 L145,108"
        fill="none"
        stroke={P.blue}
        strokeWidth="2"
        markerEnd="url(#dup-b)"
      />
      <line
        x1="410"
        y1="70"
        x2="410"
        y2="108"
        stroke={P.gold}
        strokeWidth="2"
        markerEnd="url(#dup-b)"
      />
      <path
        d="M510,70 L675,108"
        fill="none"
        stroke={P.coral}
        strokeWidth="2"
        markerEnd="url(#dup-c)"
      />

      <rect
        x="18"
        y="112"
        width="246"
        height="94"
        rx="8"
        fill={P.blueSoft}
        stroke={P.blue}
        strokeWidth="1.8"
      />
      <text
        x="141"
        y="136"
        textAnchor="middle"
        fill={P.blue}
        fontSize="14"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        1. Net Profit Margin
      </text>
      <text x="141" y="158" textAnchor="middle" fill={P.ink} fontSize="11.2" fontWeight="800">
        (PAT ÷ Net Sales) × 100
      </text>
      <text x="141" y="179" textAnchor="middle" fill={P.muted} fontSize="10.2">
        Measures Cost &amp; Pricing Control
      </text>
      <text x="141" y="196" textAnchor="middle" fill={P.blue} fontSize="10" fontWeight="700">
        (Profitability Ratio Family)
      </text>

      <rect
        x="287"
        y="112"
        width="246"
        height="94"
        rx="8"
        fill={P.goldSoft}
        stroke={P.gold}
        strokeWidth="1.8"
      />
      <text
        x="410"
        y="136"
        textAnchor="middle"
        fill={P.gold}
        fontSize="14"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        2. Asset Turnover Ratio
      </text>
      <text x="410" y="158" textAnchor="middle" fill={P.ink} fontSize="11.2" fontWeight="800">
        Net Sales ÷ Total Assets
      </text>
      <text x="410" y="179" textAnchor="middle" fill={P.muted} fontSize="10.2">
        Measures Capital Utilization (Times)
      </text>
      <text x="410" y="196" textAnchor="middle" fill={P.gold} fontSize="10" fontWeight="700">
        (Activity / Turnover Family)
      </text>

      <rect
        x="556"
        y="112"
        width="246"
        height="94"
        rx="8"
        fill={P.coralSoft}
        stroke={P.coral}
        strokeWidth="1.8"
      />
      <text
        x="679"
        y="136"
        textAnchor="middle"
        fill={P.coral}
        fontSize="14"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        3. Equity Multiplier
      </text>
      <text x="679" y="158" textAnchor="middle" fill={P.ink} fontSize="11.2" fontWeight="800">
        Total Assets ÷ Shareholders&apos; Equity
      </text>
      <text x="679" y="179" textAnchor="middle" fill={P.muted} fontSize="10.2">
        Measures Debt Trading on Equity
      </text>
      <text x="679" y="196" textAnchor="middle" fill={P.coral} fontSize="10" fontWeight="700">
        (Solvency / Leverage Family)
      </text>

      <text x="275" y="164" textAnchor="middle" fill={P.ink} fontSize="16" fontWeight="800">
        ×
      </text>
      <text x="545" y="164" textAnchor="middle" fill={P.ink} fontSize="16" fontWeight="800">
        ×
      </text>

      <rect x="18" y="220" width="784" height="62" rx="8" fill={P.cardBg} stroke={P.line} />
      <text x="36" y="242" fill={P.green} fontSize="11" fontWeight="800">
        Financial Analysis Tools Bridge:
      </text>
      <text x="36" y="262" fill={P.ink} fontSize="10.4">
        • Comparative Statement = Horizontal (Yr 1 vs Yr 2) | • Common-Size Statement = Vertical
        (Sales = 100% / B/S Total = 100%) | • Trend % = Multi-Year Base 100
      </text>
    </svg>
  );
}

function FundVsCashFlowSvg() {
  return (
    <svg
      viewBox="0 0 820 300"
      className="quant-diagram-svg"
      role="img"
      aria-label="Fund Flow vs Cash Flow AS 3 Flowchart"
    >
      <MbaDefs prefix="ffc" />
      <NotebookPaperBackdrop height={300} />

      <rect
        x="18"
        y="16"
        width="382"
        height="268"
        rx="8"
        fill={P.goldSoft}
        stroke={P.gold}
        strokeWidth="1.8"
      />
      <text
        x="209"
        y="42"
        textAnchor="middle"
        fill={P.gold}
        fontSize="15"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Fund Flow Statement (Fund = Net WC)
      </text>
      <text x="32" y="66" fill={P.ink} fontSize="10.6" fontWeight="700">
        Golden Cross Rule: Flow tabhi jab 1 Current + 1 Non-Current!
      </text>
      <rect x="32" y="78" width="354" height="58" rx="6" fill={P.cardBg} stroke={P.gold} />
      <text x="44" y="96" fill={P.blue} fontSize="10.8" fontWeight="800">
        Step 1: Schedule of Changes in Working Capital
      </text>
      <text x="44" y="114" fill={P.ink} fontSize="10.2">
        CA ↑ → +WC | CA ↓ → −WC | CL ↑ → −WC | CL ↓ → +WC
      </text>
      <text x="44" y="129" fill={P.muted} fontSize="9.8">
        Result: Net Increase or Net Decrease in WC (Cross-check total!)
      </text>

      <rect x="32" y="144" width="354" height="58" rx="6" fill={P.cardBg} stroke={P.gold} />
      <text x="44" y="162" fill={P.coral} fontSize="10.8" fontWeight="800">
        Step 2: Adjusted P&amp;L A/c → Funds From Operations (FFO)
      </text>
      <text x="44" y="180" fill={P.ink} fontSize="10.2">
        FFO = Closing P&amp;L − Opening P&amp;L + Non-Cash/Non-Op Dr. − Cr.
      </text>
      <text x="44" y="195" fill={P.muted} fontSize="9.8">
        Note: Current Assets / Current Liab changes yahan NAHIN aate!
      </text>

      <rect x="32" y="210" width="354" height="58" rx="6" fill={P.cardBg} stroke={P.green} />
      <text x="44" y="228" fill={P.green} fontSize="10.8" fontWeight="800">
        Step 3: Fund Flow Statement (Sources = Applications)
      </text>
      <text x="44" y="246" fill={P.ink} fontSize="10.2">
        Sources (FFO, Share/Loan Issue, Asset Sale) = Uses (Asset Buy, Div, Tax)
      </text>
      <text x="44" y="261" fill={P.muted} fontSize="9.8">
        Net WC Increase = Application | Net WC Decrease = Source!
      </text>

      <rect
        x="420"
        y="16"
        width="382"
        height="268"
        rx="8"
        fill={P.blueSoft}
        stroke={P.blue}
        strokeWidth="1.8"
      />
      <text
        x="611"
        y="42"
        textAnchor="middle"
        fill={P.blue}
        fontSize="15"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Cash Flow Statement (AS 3 · Cash &amp; Cash Eq.)
      </text>
      <rect x="434" y="56" width="354" height="104" rx="6" fill={P.cardBg} stroke={P.blue} />
      <text x="446" y="75" fill={P.blue} fontSize="11" fontWeight="800">
        A. Operating Activities (2 Methods — Same Answer!)
      </text>
      <text x="446" y="94" fill={P.green} fontSize="10.2" fontWeight="700">
        • Direct: Cash Receipts (Customers) − Cash Paid (Supp/Emp) − Tax
      </text>
      <text x="446" y="113" fill={P.ink} fontSize="10.2" fontWeight="700">
        • Indirect: NPBT + Dep/Int/Loss − Div/Gain ± ΔCA/ΔCL − Tax Paid
      </text>
      <text x="446" y="132" fill={P.coral} fontSize="10" fontWeight="700">
        Trap: CA ↑ = CASH OUTFLOW (−) | CL ↑ = CASH INFLOW (+)
      </text>
      <text x="446" y="149" fill={P.muted} fontSize="9.8">
        (Bank Overdraft = Cash &amp; Cash Eq. minus OR Financing as per ICAI!)
      </text>

      <rect x="434" y="168" width="354" height="48" rx="6" fill={P.cardBg} stroke={P.green} />
      <text x="446" y="187" fill={P.green} fontSize="10.8" fontWeight="800">
        B. Investing Activities (Fixed Assets + NC Investments)
      </text>
      <text x="446" y="205" fill={P.ink} fontSize="10.2">
        Purchase (−), Sale (+), Interest/Dividend Recd (+) [Non-Finance Co]
      </text>

      <rect x="434" y="224" width="354" height="48" rx="6" fill={P.cardBg} stroke={P.coral} />
      <text x="446" y="243" fill={P.coral} fontSize="10.8" fontWeight="800">
        C. Financing Activities (Capital + Long-Term Debt + Div/Int Paid)
      </text>
      <text x="446" y="261" fill={P.ink} fontSize="10.2">
        A + B + C + Opening Cash/CE = Closing Cash &amp; Cash Equivalents!
      </text>
    </svg>
  );
}

function CostSheetFlowSvg() {
  const stages = [
    {
      y: 20,
      t: "1. Direct Material + Direct Labor + Direct Exp",
      res: "PRIME COST",
      c: P.blue,
      bg: P.blueSoft,
    },
    {
      y: 74,
      t: "+ Factory / Works O/H + Op. WIP − Cl. WIP − Scrap",
      res: "FACTORY / WORKS COST",
      c: P.gold,
      bg: P.goldSoft,
    },
    {
      y: 128,
      t: "+ Quality / R&D / Production Admin O/H − By-product",
      res: "COST OF PRODUCTION (COP)",
      c: P.coral,
      bg: P.coralSoft,
    },
    {
      y: 182,
      t: "+ Opening Finished Goods − Closing Finished Goods",
      res: "COST OF GOODS SOLD (COGS)",
      c: P.green,
      bg: P.greenSoft,
    },
    {
      y: 236,
      t: "+ Gen Admin + Selling & Dist O/H  |  + Profit = SALES",
      res: "COST OF SALES / TOTAL COST",
      c: P.blue,
      bg: P.blueSoft,
    },
  ];

  return (
    <svg
      viewBox="0 0 820 304"
      className="quant-diagram-svg"
      role="img"
      aria-label="Vertical Cost Sheet Ladder and Methods of Costing"
    >
      <MbaDefs prefix="cst" />
      <NotebookPaperBackdrop height={304} />

      {stages.map((s, idx) => (
        <g key={s.y}>
          <rect
            x="18"
            y={s.y}
            width="470"
            height="44"
            rx="6"
            fill={s.bg}
            stroke={s.c}
            strokeWidth="1.6"
          />
          <text x="30" y={s.y + 18} fill={P.ink} fontSize="10.4" fontWeight="700">
            {s.t}
          </text>
          <text
            x="30"
            y={s.y + 36}
            fill={s.c}
            fontSize="12.5"
            fontWeight="700"
            fontFamily="var(--font-hand)"
          >
            = {s.res}
          </text>
          {idx < stages.length - 1 && (
            <line
              x1="250"
              y1={s.y + 44}
              x2="250"
              y2={s.y + 54}
              stroke={P.blue}
              strokeWidth="1.8"
              markerEnd="url(#cst-b)"
            />
          )}
        </g>
      ))}

      <rect
        x="508"
        y="20"
        width="294"
        height="262"
        rx="8"
        fill={P.cardBg}
        stroke={P.green}
        strokeWidth="1.8"
      />
      <text
        x="655"
        y="46"
        textAnchor="middle"
        fill={P.green}
        fontSize="15"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        5 Core Methods of Costing
      </text>
      {[
        { y: 62, n: "1. Job Costing", d: "Custom unit order (Printing, Garage)" },
        { y: 102, n: "2. Batch Costing", d: "Identical batch + EBQ (Pharma, Shoes)" },
        { y: 142, n: "3. Contract Costing", d: "Long-term site (Notional Profit rule)" },
        { y: 182, n: "4. Process Costing", d: "Continuous stages (Normal/Abn Loss)" },
        { y: 222, n: "5. Service / Operating", d: "Composite unit (Pass-km, Bed-day)" },
      ].map((m) => (
        <g key={m.n}>
          <rect x="522" y={m.y} width="266" height="32" rx="5" fill={P.greenSoft} stroke={P.line} />
          <text x="532" y={m.y + 14} fill={P.green} fontSize="10.6" fontWeight="800">
            {m.n}
          </text>
          <text x="532" y={m.y + 27} fill={P.ink} fontSize="9.8">
            {m.d}
          </text>
        </g>
      ))}
      <text x="655" y="271" textAnchor="middle" fill={P.coral} fontSize="10" fontWeight="700">
        Trap: Interest, Dividend, Goodwill w/o Cost Sheet mein NAHIN aate!
      </text>
    </svg>
  );
}

function CvpBreakEvenSvg() {
  return (
    <svg
      viewBox="0 0 820 304"
      className="quant-diagram-svg"
      role="img"
      aria-label="CVP Break-Even Chart showing Angle of Incidence and Margin of Safety"
    >
      <MbaDefs prefix="cvp" />
      <NotebookPaperBackdrop height={304} />

      {/* Axes */}
      <line
        x1="72"
        y1="242"
        x2="454"
        y2="242"
        stroke={P.ink}
        strokeWidth="2"
        markerEnd="url(#cvp-b)"
      />
      <line
        x1="72"
        y1="242"
        x2="72"
        y2="28"
        stroke={P.ink}
        strokeWidth="2"
        markerEnd="url(#cvp-b)"
      />
      <text x="418" y="260" fill={P.ink} fontSize="10.5" fontWeight="800">
        Output (Units / Sales)
      </text>
      <text
        x="20"
        y="138"
        fill={P.ink}
        fontSize="10.5"
        fontWeight="800"
        transform="rotate(-90 20 138)"
      >
        Cost &amp; Revenue (₹)
      </text>

      {/* Fixed Cost Horizontal Line */}
      <line
        x1="72"
        y1="184"
        x2="432"
        y2="184"
        stroke={P.gold}
        strokeWidth="2"
        strokeDasharray="6 4"
      />
      <text x="82" y="177" fill={P.gold} fontSize="10" fontWeight="800">
        Fixed Cost (Constant)
      </text>

      {/* Profit Wedge Highlight */}
      <polygon points="244,128 424,38 424,108" fill={P.greenSoft} opacity="0.8" />
      {/* Loss Wedge Highlight */}
      <polygon points="72,242 72,184 244,128" fill={P.coralSoft} opacity="0.7" />

      {/* Total Cost Line (Starts at Fixed Cost y=184 -> y=108) */}
      <line x1="72" y1="184" x2="424" y2="108" stroke={P.coral} strokeWidth="2.4" />
      <text x="366" y="132" fill={P.coral} fontSize="10.4" fontWeight="800">
        Total Cost Line
      </text>

      {/* Total Sales Line (Starts at Origin (72,242) -> (424,38)) */}
      <line x1="72" y1="242" x2="424" y2="38" stroke={P.green} strokeWidth="2.6" />
      <text x="330" y="54" fill={P.green} fontSize="10.6" fontWeight="800">
        Total Sales Line
      </text>

      {/* BEP Intersection Point at (244, 128) */}
      <line
        x1="244"
        y1="128"
        x2="244"
        y2="242"
        stroke={P.blue}
        strokeWidth="1.6"
        strokeDasharray="4 4"
      />
      <circle cx="244" cy="128" r="6" fill={P.blue} />
      <text x="200" y="114" fill={P.blue} fontSize="11.5" fontWeight="800">
        BEP (No Profit/Loss)
      </text>

      {/* Angle of Incidence arc */}
      <path d="M 294,104 A 55,55 0 0 1 298,136" fill="none" stroke={P.blue} strokeWidth="2" />
      <text x="304" y="108" fill={P.blue} fontSize="11" fontWeight="800">
        Angle θ
      </text>

      {/* Margin of Safety bracket */}
      <line x1="244" y1="274" x2="424" y2="274" stroke={P.green} strokeWidth="2" />
      <circle cx="244" cy="274" r="3" fill={P.green} />
      <circle cx="424" cy="274" r="3" fill={P.green} />
      <text x="334" y="291" textAnchor="middle" fill={P.green} fontSize="10.5" fontWeight="800">
        Margin of Safety (MOS = Actual − BEP)
      </text>

      {/* Formula Panel on Right */}
      <rect
        x="478"
        y="20"
        width="324"
        height="264"
        rx="8"
        fill={P.cardBg}
        stroke={P.blue}
        strokeWidth="1.8"
      />
      <text
        x="640"
        y="46"
        textAnchor="middle"
        fill={P.blue}
        fontSize="15"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        CVP &amp; Marginal Formula Box
      </text>
      <text x="494" y="74" fill={P.ink} fontSize="10.6" fontWeight="700">
        1. Contribution (C) = Sales − VC = FC + Profit
      </text>
      <text x="494" y="98" fill={P.green} fontSize="10.6" fontWeight="700">
        2. P/V Ratio = (C ÷ Sales) × 100 = ΔProfit ÷ ΔSales
      </text>
      <text x="494" y="122" fill={P.blue} fontSize="10.6" fontWeight="700">
        3. BEP (Units) = FC ÷ Contrib p.u. | BEP (₹) = FC ÷ P/V
      </text>
      <text x="494" y="146" fill={P.coral} fontSize="10.6" fontWeight="700">
        4. Cash BEP = (FC − Non-Cash Exp e.g. Dep) ÷ Contrib
      </text>
      <text x="494" y="170" fill={P.ink} fontSize="10.6" fontWeight="700">
        5. MOS (₹) = Profit ÷ P/V Ratio (→ Profit = MOS × P/V!)
      </text>
      <line x1="494" y1="186" x2="786" y2="186" stroke={P.line} />
      <text x="494" y="208" fill={P.gold} fontSize="10.8" fontWeight="800">
        Angle of Incidence (θ) Rule:
      </text>
      <text x="494" y="227" fill={P.ink} fontSize="10.2">
        Wider θ = High P/V Ratio (faster profit growth after BEP).
      </text>
      <text x="494" y="246" fill={P.ink} fontSize="10.2">
        Wide θ + Large MOS = Dream Business Position!
      </text>
      <text x="494" y="268" fill={P.coral} fontSize="10" fontWeight="700">
        Marginal vs Absorption ΔProfit = ΔStock × Fixed O/H p.u.
      </text>
    </svg>
  );
}

function BudgetHierarchySvg() {
  return (
    <svg
      viewBox="0 0 820 296"
      className="quant-diagram-svg"
      role="img"
      aria-label="Master Budget, Cash Budget, Flexible Budget and Zero Base Budgeting Flowchart"
    >
      <MbaDefs prefix="bdg" />
      <NotebookPaperBackdrop height={296} />

      <rect
        x="240"
        y="16"
        width="340"
        height="44"
        rx="8"
        fill={P.coralSoft}
        stroke={P.coral}
        strokeWidth="1.8"
      />
      <text
        x="410"
        y="43"
        textAnchor="middle"
        fill={P.coral}
        fontSize="14.5"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Step 1: Principal Budget Factor (Key Factor · usually Sales)
      </text>

      <line
        x1="410"
        y1="60"
        x2="410"
        y2="82"
        stroke={P.blue}
        strokeWidth="2"
        markerEnd="url(#bdg-b)"
      />

      <rect
        x="210"
        y="86"
        width="400"
        height="42"
        rx="6"
        fill={P.blueSoft}
        stroke={P.blue}
        strokeWidth="1.8"
      />
      <text x="410" y="112" textAnchor="middle" fill={P.blue} fontSize="11.2" fontWeight="800">
        Sales Budget → Production Budget (Sales + Cl. FG − Op. FG)
      </text>

      <path
        d="M300,128 L140,162"
        fill="none"
        stroke={P.blue}
        strokeWidth="1.8"
        markerEnd="url(#bdg-b)"
      />
      <line
        x1="410"
        y1="128"
        x2="410"
        y2="162"
        stroke={P.green}
        strokeWidth="1.8"
        markerEnd="url(#bdg-g)"
      />
      <path
        d="M520,128 L680,162"
        fill="none"
        stroke={P.coral}
        strokeWidth="1.8"
        markerEnd="url(#bdg-c)"
      />

      <rect
        x="18"
        y="166"
        width="246"
        height="112"
        rx="8"
        fill={P.goldSoft}
        stroke={P.gold}
        strokeWidth="1.6"
      />
      <text
        x="141"
        y="190"
        textAnchor="middle"
        fill={P.gold}
        fontSize="14"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Flexible Budget Logic
      </text>
      <text x="30" y="213" fill={P.ink} fontSize="10.2">
        • Static = 1 level (unfair comparison!)
      </text>
      <text x="30" y="232" fill={P.ink} fontSize="10.2">
        • Flexible = 60% / 80% / 100% levels
      </text>
      <text x="30" y="252" fill={P.coral} fontSize="10.2" fontWeight="700">
        Semi-Var: VC/u = ΔCost ÷ ΔUnits;
      </text>
      <text x="30" y="268" fill={P.coral} fontSize="10.2" fontWeight="700">
        FC = Total Cost − (Units × VC/u)!
      </text>

      <rect
        x="287"
        y="166"
        width="246"
        height="112"
        rx="8"
        fill={P.greenSoft}
        stroke={P.green}
        strokeWidth="1.6"
      />
      <text
        x="410"
        y="190"
        textAnchor="middle"
        fill={P.green}
        fontSize="14"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Master &amp; Cash Budget
      </text>
      <text x="299" y="213" fill={P.ink} fontSize="10.2">
        • Cash Budget: Receipts − Payments
      </text>
      <text x="299" y="232" fill={P.ink} fontSize="10.2">
        • Track Credit Lags (Debtors/Wages)
      </text>
      <text x="299" y="252" fill={P.green} fontSize="10.2" fontWeight="700">
        • NO Depreciation / Bad Debts!
      </text>
      <text x="299" y="268" fill={P.muted} fontSize="10">
        • Master = Budgeted P&amp;L + Budgeted B/S
      </text>

      <rect
        x="556"
        y="166"
        width="246"
        height="112"
        rx="8"
        fill={P.coralSoft}
        stroke={P.coral}
        strokeWidth="1.6"
      />
      <text
        x="679"
        y="190"
        textAnchor="middle"
        fill={P.coral}
        fontSize="14"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Zero Base Budgeting (ZBB)
      </text>
      <text x="568" y="213" fill={P.ink} fontSize="10.2">
        • Base = ZERO (no last year +10%!)
      </text>
      <text x="568" y="232" fill={P.ink} fontSize="10.2">
        1. Identify Decision Units
      </text>
      <text x="568" y="250" fill={P.ink} fontSize="10.2">
        2. Build Decision Packages
      </text>
      <text x="568" y="268" fill={P.coral} fontSize="10.2" fontWeight="700">
        3. Cost-Benefit Rank → 4. Allocate
      </text>
    </svg>
  );
}

function VarianceTreeSvg() {
  return (
    <svg
      viewBox="0 0 820 300"
      className="quant-diagram-svg"
      role="img"
      aria-label="Material and Labor Standard Costing Variance Tree"
    >
      <MbaDefs prefix="var" />
      <NotebookPaperBackdrop height={300} />

      {/* Left: Material */}
      <rect
        x="18"
        y="16"
        width="382"
        height="268"
        rx="8"
        fill={P.blueSoft}
        stroke={P.blue}
        strokeWidth="1.8"
      />
      <text
        x="209"
        y="42"
        textAnchor="middle"
        fill={P.blue}
        fontSize="15"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Direct Material Variance Tree (SQ = Std Qty for ACTUAL Output!)
      </text>
      <rect x="86" y="56" width="246" height="44" rx="6" fill={P.cardBg} stroke={P.blue} />
      <text x="209" y="75" textAnchor="middle" fill={P.blue} fontSize="11.2" fontWeight="800">
        MCV = (SQ × SP) − (AQ × AP)
      </text>
      <text x="209" y="92" textAnchor="middle" fill={P.muted} fontSize="9.8">
        Check: MCV = MPV + MUV
      </text>

      <path d="M150,100 L105,128" stroke={P.blue} strokeWidth="1.6" markerEnd="url(#var-b)" />
      <path d="M268,100 L310,128" stroke={P.blue} strokeWidth="1.6" markerEnd="url(#var-b)" />

      <rect x="28" y="132" width="168" height="62" rx="6" fill={P.cardBg} stroke={P.green} />
      <text x="112" y="152" textAnchor="middle" fill={P.green} fontSize="11" fontWeight="800">
        Price Variance (MPV)
      </text>
      <text x="112" y="172" textAnchor="middle" fill={P.ink} fontSize="10.4" fontWeight="700">
        (SP − AP) × AQ
      </text>
      <text x="112" y="187" textAnchor="middle" fill={P.muted} fontSize="9.4">
        (Purchase Dept Resp.)
      </text>

      <rect x="206" y="132" width="182" height="62" rx="6" fill={P.cardBg} stroke={P.coral} />
      <text x="297" y="152" textAnchor="middle" fill={P.coral} fontSize="11" fontWeight="800">
        Usage Variance (MUV)
      </text>
      <text x="297" y="172" textAnchor="middle" fill={P.ink} fontSize="10.4" fontWeight="700">
        (SQ − AQ) × SP
      </text>
      <text x="297" y="187" textAnchor="middle" fill={P.muted} fontSize="9.4">
        (Production Dept Resp.)
      </text>

      <rect x="28" y="206" width="360" height="64" rx="6" fill={P.cardBg} stroke={P.gold} />
      <text x="208" y="225" textAnchor="middle" fill={P.gold} fontSize="10.8" fontWeight="800">
        MUV Sub-Split (Multi-Material Mix): MUV = MMV + MYV
      </text>
      <text x="40" y="244" fill={P.ink} fontSize="10">
        • Mix Variance (MMV) = (RSQ − AQ) × SP [RSQ = Total AQ in Std Ratio]
      </text>
      <text x="40" y="261" fill={P.ink} fontSize="10">
        • Yield Variance (MYV) = (AY − SY for AQ) × Std Cost per Unit Output
      </text>

      {/* Right: Labor */}
      <rect
        x="420"
        y="16"
        width="382"
        height="268"
        rx="8"
        fill={P.greenSoft}
        stroke={P.green}
        strokeWidth="1.8"
      />
      <text
        x="611"
        y="42"
        textAnchor="middle"
        fill={P.green}
        fontSize="15"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Direct Labor Variance Tree (Paid vs Worked Hours!)
      </text>
      <rect x="488" y="56" width="246" height="44" rx="6" fill={P.cardBg} stroke={P.green} />
      <text x="611" y="75" textAnchor="middle" fill={P.green} fontSize="11.2" fontWeight="800">
        LCV = (SH × SR) − (AHpaid × AR)
      </text>
      <text x="611" y="92" textAnchor="middle" fill={P.muted} fontSize="9.8">
        Check: LCV = LRV + Idle Time + LEV
      </text>

      <rect x="430" y="114" width="114" height="80" rx="6" fill={P.cardBg} stroke={P.blue} />
      <text x="487" y="135" textAnchor="middle" fill={P.blue} fontSize="10.4" fontWeight="800">
        Rate (LRV)
      </text>
      <text x="487" y="156" textAnchor="middle" fill={P.ink} fontSize="9.8" fontWeight="700">
        (SR − AR)×AHpaid
      </text>
      <text x="487" y="176" textAnchor="middle" fill={P.muted} fontSize="9">
        All paid hours
      </text>

      <rect x="552" y="114" width="116" height="80" rx="6" fill={P.coralSoft} stroke={P.coral} />
      <text x="610" y="135" textAnchor="middle" fill={P.coral} fontSize="10.4" fontWeight="800">
        Idle Time Var.
      </text>
      <text x="610" y="156" textAnchor="middle" fill={P.coral} fontSize="9.8" fontWeight="800">
        Idle Hrs × SR
      </text>
      <text x="610" y="176" textAnchor="middle" fill={P.coral} fontSize="9.2" fontWeight="700">
        ALWAYS Adverse (A)!
      </text>

      <rect x="676" y="114" width="116" height="80" rx="6" fill={P.cardBg} stroke={P.green} />
      <text x="734" y="135" textAnchor="middle" fill={P.green} fontSize="10.4" fontWeight="800">
        Efficiency (LEV)
      </text>
      <text x="734" y="156" textAnchor="middle" fill={P.ink} fontSize="9.8" fontWeight="700">
        (SH − AHwk)×SR
      </text>
      <text x="734" y="176" textAnchor="middle" fill={P.muted} fontSize="9">
        Only worked hrs!
      </text>

      <rect x="430" y="206" width="362" height="64" rx="6" fill={P.cardBg} stroke={P.gold} />
      <text x="611" y="225" textAnchor="middle" fill={P.gold} fontSize="10.8" fontWeight="800">
        LEV Sub-Split: LEV = Labor Mix (LMV) + Labor Yield (LYV)
      </text>
      <text x="442" y="244" fill={P.ink} fontSize="10">
        • LMV = (RSH − AHworked) × SR [RSH = Total Worked Hrs in Std Ratio]
      </text>
      <text x="442" y="261" fill={P.ink} fontSize="10">
        • Golden Rule: (+) = Favourable (F) | (−) = Adverse (A)!
      </text>
    </svg>
  );
}

function RecentDevelopmentsSvg() {
  const pillars = [
    {
      x: 18,
      y: 18,
      title: "1. Responsibility Accounting",
      sub: "Controllability Rule · 4 Control Centres",
      bullets: [
        "• Cost Centre (Cost control only)",
        "• Revenue Centre (Sales target only)",
        "• Profit Centre (Revenue − Cost)",
        "• Investment Centre (ROI & Residual Income!)",
      ],
      c: P.blue,
      bg: P.blueSoft,
    },
    {
      x: 418,
      y: 18,
      title: "2. Price Level / Inflation Acct",
      sub: "Fixing Historical Cost Distortion",
      bullets: [
        "• CPP Method: GPI (Current/Hist) + Monetary Gain/Loss",
        "• Monetary (Cash/Debtors) vs Non-Monetary (Machinery)",
        "• CCA Method: Replacement Cost (COSA, MWCA,",
        "  Backlog Depreciation & Gearing Adjustment)",
      ],
      c: P.coral,
      bg: P.coralSoft,
    },
    {
      x: 18,
      y: 158,
      title: "3. Transfer Pricing",
      sub: "Inter-Divisional Pricing & Goal Congruence",
      bullets: [
        "• Methods: Market, Cost-plus, Negotiated, Dual-Rate",
        "• General Minimum TP = VC + Opportunity Cost",
        "• Spare Capacity? Opportunity Cost = ZERO (VC floor!)",
        "• Full Capacity? Opportunity Cost = Lost Contribution",
      ],
      c: P.green,
      bg: P.greenSoft,
    },
    {
      x: 418,
      y: 158,
      title: "4. Social Cost Benefit Analysis (SCBA)",
      sub: "Macro Economic Appraisal Beyond Private Profit",
      bullets: [
        "• Financial NPV (Market ₹) vs Social NPV (Shadow ₹)",
        "• Captures Externalities (Jobs, Pollution, Schools)",
        "• Two Famous Frameworks: UNIDO Approach",
        "  (Domestic ₹) vs Little-Mirrlees (Border Prices)",
      ],
      c: P.gold,
      bg: P.goldSoft,
    },
  ];

  return (
    <svg
      viewBox="0 0 820 304"
      className="quant-diagram-svg"
      role="img"
      aria-label="4 Recent Developments in Accounting"
    >
      <NotebookPaperBackdrop height={304} />
      {pillars.map((p) => (
        <g key={p.title}>
          <rect
            x={p.x}
            y={p.y}
            width="384"
            height="126"
            rx="8"
            fill={p.bg}
            stroke={p.c}
            strokeWidth="1.8"
          />
          <text
            x={p.x + 14}
            y={p.y + 26}
            fill={p.c}
            fontSize="14.5"
            fontWeight="700"
            fontFamily="var(--font-hand)"
          >
            {p.title}
          </text>
          <text x={p.x + 14} y={p.y + 44} fill={P.muted} fontSize="9.8" fontWeight="700">
            {p.sub}
          </text>
          {p.bullets.map((b, i) => (
            <text key={b} x={p.x + 14} y={p.y + 66 + i * 16} fill={P.ink} fontSize="10.2">
              {b}
            </text>
          ))}
        </g>
      ))}
    </svg>
  );
}
