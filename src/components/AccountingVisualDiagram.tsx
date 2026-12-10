import { renderEntityDiagram } from "@/components/AccountingEntityDiagrams";
import { renderMbaDiagram } from "@/components/MbaAccountingDiagrams";
import { NotebookPaperBackdrop, DIAGRAM_PALETTE as P } from "@/components/diagram-theme";
import { getAccountingDiagramMeta } from "@/data/accounting-diagram-specs";

export function AccountingVisualDiagram({
  diagramId,
  compact = false,
}: {
  diagramId: string;
  compact?: boolean;
}) {
  const meta = getAccountingDiagramMeta(diagramId);
  if (!meta) return null;

  return (
    <figure className={`quant-diagram-card${compact ? " is-compact" : ""}`}>
      <figcaption className="quant-diagram-header">
        <div>
          <span className="quant-diagram-badge">{meta.badge}</span>
          <h3>{meta.title}</h3>
        </div>
      </figcaption>
      <div className="quant-diagram-frame">{renderAccountingSvg(diagramId)}</div>
      <p className="quant-diagram-caption">{meta.caption}</p>
    </figure>
  );
}

function renderAccountingSvg(id: string) {
  switch (id) {
    case "acct-cycle-flow":
      return <AccountingCycleSvg />;
    case "dealer-golden-flow":
      return <DealerGoldenSvg />;
    case "ch1-concepts-map":
      return <CapVsRevSvg />;
    case "ch2-books-to-ledger":
      return <BooksToLedgerSvg />;
    case "ch2-subsidiary-flow":
      return <SubsidiaryFlowSvg />;
    case "ch3-rectification-tree":
      return <RectificationTreeSvg />;
    case "ch4-brs-bridge":
      return <BrsBridgeSvg />;
    case "ch5-inventory-timeline":
      return <InventoryTimelineSvg />;
    case "ch6-depreciation-flow":
      return <DepreciationFlowSvg />;
    default:
      return renderMbaDiagram(id) ?? renderEntityDiagram(id);
  }
}

function CoreDefs({ prefix }: { prefix: string }) {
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

function AccountingCycleSvg() {
  const steps = [
    {
      x: 18,
      n: "1",
      t: "Transaction",
      s: "Source Voucher",
      sub: "(Bill / Receipt)",
      fill: P.blueSoft,
      c: P.blue,
    },
    {
      x: 149,
      n: "2",
      t: "Journal",
      s: "Original Entry",
      sub: "(Date-wise)",
      fill: P.goldSoft,
      c: P.gold,
    },
    {
      x: 280,
      n: "3",
      t: "Ledger",
      s: "Classification",
      sub: "(To / By A/cs)",
      fill: P.greenSoft,
      c: P.green,
    },
    {
      x: 411,
      n: "4",
      t: "Trial Balance",
      s: "Dr = Cr Check",
      sub: "(Accuracy Test)",
      fill: P.blueSoft,
      c: P.blue,
    },
    {
      x: 542,
      n: "5",
      t: "Adjustments",
      s: "Accruals & Dep.",
      sub: "(Dual Effect)",
      fill: P.coralSoft,
      c: P.coral,
    },
    {
      x: 673,
      n: "6",
      t: "Final Accounts",
      s: "Trading, P&L",
      sub: "& Balance Sheet",
      fill: P.greenSoft,
      c: P.green,
    },
  ];

  return (
    <svg
      viewBox="0 0 820 310"
      className="quant-diagram-svg"
      role="img"
      aria-label="Complete Accounting Cycle flowchart"
    >
      <CoreDefs prefix="cyc" />
      <NotebookPaperBackdrop height={310} />

      {steps.map((st, idx) => (
        <g key={st.n}>
          <rect
            x={st.x}
            y="22"
            width="115"
            height="122"
            rx="8"
            fill={st.fill}
            stroke={st.c}
            strokeWidth="1.8"
          />
          <circle cx={st.x + 20} cy="40" r="11" fill={st.c} />
          <text x={st.x + 20} y="44" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="800">
            {st.n}
          </text>
          <text
            x={st.x + 57.5}
            y="72"
            textAnchor="middle"
            fill={st.c}
            fontSize="13.5"
            fontWeight="700"
            fontFamily="var(--font-hand)"
          >
            {st.t}
          </text>
          <text
            x={st.x + 57.5}
            y="96"
            textAnchor="middle"
            fill={P.ink}
            fontSize="10.4"
            fontWeight="700"
          >
            {st.s}
          </text>
          <text x={st.x + 57.5} y="116" textAnchor="middle" fill={P.muted} fontSize="10">
            {st.sub}
          </text>
          {idx < steps.length - 1 && (
            <line
              x1={st.x + 115}
              y1="83"
              x2={st.x + 130}
              y2="83"
              stroke={P.blue}
              strokeWidth="2"
              markerEnd="url(#cyc-b)"
            />
          )}
        </g>
      ))}

      {/* Clean return loop completely ABOVE the Closing Balances banner so lines never touch text */}
      <path
        d="M730,144 L730,172 L75,172 L75,150"
        fill="none"
        stroke={P.coral}
        strokeWidth="2"
        strokeDasharray="6 4"
        markerEnd="url(#cyc-c)"
      />
      <rect x="292" y="160" width="236" height="22" rx="6" fill={P.cardBg} stroke={P.coral} />
      <text x="410" y="175" textAnchor="middle" fill={P.coral} fontSize="10.5" fontWeight="800">
        Next Financial Year Opening Loop ↺
      </text>

      <rect
        x="68"
        y="194"
        width="684"
        height="58"
        rx="10"
        fill={P.coralSoft}
        stroke={P.coral}
        strokeWidth="1.8"
      />
      <text
        x="410"
        y="218"
        textAnchor="middle"
        fill={P.coral}
        fontSize="15"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Closing Balances (Assets / Liabilities / Capital)
      </text>
      <text x="410" y="239" textAnchor="middle" fill={P.ink} fontSize="11" fontWeight="700">
        carry forward as Opening Balances (To / By Balance b/d) in the next accounting year!
      </text>

      <text x="410" y="274" textAnchor="middle" fill={P.muted} fontSize="10.8">
        Note: Nominal Accounts (Expenses &amp; Incomes) Trading / P&amp;L mein close hokar ZERO ho
        jaate hain;
      </text>
      <text x="410" y="292" textAnchor="middle" fill={P.muted} fontSize="10.8">
        sirf Real &amp; Personal Accounts next year Balance Sheet &amp; Ledgers mein carry forward
        hote hain.
      </text>
    </svg>
  );
}

function DealerGoldenSvg() {
  return (
    <svg
      viewBox="0 0 820 296"
      className="quant-diagram-svg"
      role="img"
      aria-label="DEALER and Golden Rules comparison"
    >
      <CoreDefs prefix="dlr" />
      <NotebookPaperBackdrop height={296} />

      <rect
        x="18"
        y="16"
        width="384"
        height="166"
        rx="8"
        fill={P.coralSoft}
        stroke={P.coral}
        strokeWidth="1.8"
      />
      <text
        x="210"
        y="42"
        textAnchor="middle"
        fill={P.coral}
        fontSize="15.5"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        LEFT HAND: D · E · A (Natural DEBIT)
      </text>
      <text x="34" y="68" fill={P.ink} fontSize="11.2" fontWeight="700">
        D = Drawings (Owner withdraws cash / goods)
      </text>
      <text x="34" y="90" fill={P.ink} fontSize="11.2" fontWeight="700">
        E = Expenses &amp; Losses (Rent, Salary, Dep.)
      </text>
      <text x="34" y="112" fill={P.ink} fontSize="11.2" fontWeight="700">
        A = Assets (Cash, Bank, Debtors, Machinery)
      </text>
      <rect x="34" y="130" width="352" height="36" rx="6" fill={P.cardBg} stroke={P.coral} />
      <text x="210" y="153" textAnchor="middle" fill={P.coral} fontSize="11.2" fontWeight="800">
        Increase (+) → DEBIT (Dr.) | Decrease (−) → CREDIT (Cr.)
      </text>

      <rect
        x="418"
        y="16"
        width="384"
        height="166"
        rx="8"
        fill={P.greenSoft}
        stroke={P.green}
        strokeWidth="1.8"
      />
      <text
        x="610"
        y="42"
        textAnchor="middle"
        fill={P.green}
        fontSize="15.5"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        RIGHT HAND: L · E · R (Natural CREDIT)
      </text>
      <text x="434" y="68" fill={P.ink} fontSize="11.2" fontWeight="700">
        L = Liabilities (Creditors, Bank Loan, O/S Exp)
      </text>
      <text x="434" y="90" fill={P.ink} fontSize="11.2" fontWeight="700">
        E = Equity / Capital (Owner&apos;s investment)
      </text>
      <text x="434" y="112" fill={P.ink} fontSize="11.2" fontWeight="700">
        R = Revenue &amp; Gains (Sales, Interest Recd)
      </text>
      <rect x="434" y="130" width="352" height="36" rx="6" fill={P.cardBg} stroke={P.green} />
      <text x="610" y="153" textAnchor="middle" fill={P.green} fontSize="11.2" fontWeight="800">
        Increase (+) → CREDIT (Cr.) | Decrease (−) → DEBIT (Dr.)
      </text>

      <rect
        x="18"
        y="198"
        width="784"
        height="84"
        rx="8"
        fill={P.blueSoft}
        stroke={P.blue}
        strokeWidth="1.6"
      />
      <text
        x="410"
        y="221"
        textAnchor="middle"
        fill={P.blue}
        fontSize="14.5"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        3 Traditional Golden Rules (Dono methods 100% same result dete hain!)
      </text>

      {[
        { x: 30, title: "Personal A/c", rule: "Dr. Receiver | Cr. Giver", c: P.blue },
        { x: 286, title: "Real A/c (Assets)", rule: "Dr. Comes In | Cr. Goes Out", c: P.green },
        { x: 542, title: "Nominal A/c", rule: "Dr. Exp/Loss | Cr. Inc/Gain", c: P.coral },
      ].map((g) => (
        <g key={g.title}>
          <rect x={g.x} y="232" width="248" height="38" rx="6" fill={P.cardBg} stroke={g.c} />
          <text
            x={g.x + 124}
            y="247"
            textAnchor="middle"
            fill={g.c}
            fontSize="10.8"
            fontWeight="800"
          >
            {g.title}
          </text>
          <text
            x={g.x + 124}
            y="263"
            textAnchor="middle"
            fill={P.ink}
            fontSize="10.5"
            fontWeight="700"
          >
            {g.rule}
          </text>
        </g>
      ))}
    </svg>
  );
}

function CapVsRevSvg() {
  return (
    <svg
      viewBox="0 0 820 268"
      className="quant-diagram-svg"
      role="img"
      aria-label="Capital vs Revenue expenditure decision flowchart"
    >
      <CoreDefs prefix="cvr" />
      <NotebookPaperBackdrop height={268} />

      <rect
        x="18"
        y="80"
        width="166"
        height="100"
        rx="8"
        fill={P.blueSoft}
        stroke={P.blue}
        strokeWidth="1.8"
      />
      <text
        x="101"
        y="109"
        textAnchor="middle"
        fill={P.blue}
        fontSize="14.5"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Money Spent /
      </text>
      <text
        x="101"
        y="136"
        textAnchor="middle"
        fill={P.blue}
        fontSize="14.5"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Liability Incurred
      </text>
      <text x="101" y="163" textAnchor="middle" fill={P.muted} fontSize="10.5">
        Check Purpose &amp; Benefit
      </text>

      <line
        x1="184"
        y1="131"
        x2="226"
        y2="131"
        stroke={P.blue}
        strokeWidth="2.2"
        markerEnd="url(#cvr-b)"
      />

      <rect
        x="232"
        y="66"
        width="220"
        height="132"
        rx="8"
        fill={P.goldSoft}
        stroke={P.gold}
        strokeWidth="1.8"
      />
      <text
        x="342"
        y="92"
        textAnchor="middle"
        fill={P.gold}
        fontSize="14.5"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        3-Question Litmus Test:
      </text>
      <text x="246" y="116" fill={P.ink} fontSize="10.8">
        1. New Fixed Asset acquired?
      </text>
      <text x="246" y="138" fill={P.ink} fontSize="10.8">
        2. Earning capacity / Life ↑?
      </text>
      <text x="246" y="160" fill={P.ink} fontSize="10.8">
        3. Asset made ready-to-use?
      </text>
      <text x="342" y="184" textAnchor="middle" fill={P.muted} fontSize="10">
        (Agar ek bhi YES → Capital!)
      </text>

      <path d="M452,98 L510,68" stroke={P.green} strokeWidth="2" markerEnd="url(#cvr-g)" />
      <text x="476" y="67" fill={P.green} fontSize="11" fontWeight="800">
        YES
      </text>
      <path d="M452,164 L510,194" stroke={P.coral} strokeWidth="2" markerEnd="url(#cvr-c)" />
      <text x="472" y="203" fill={P.coral} fontSize="11" fontWeight="800">
        NO
      </text>

      <rect
        x="516"
        y="20"
        width="286"
        height="104"
        rx="8"
        fill={P.greenSoft}
        stroke={P.green}
        strokeWidth="1.8"
      />
      <text
        x="659"
        y="46"
        textAnchor="middle"
        fill={P.green}
        fontSize="15"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        CAPITAL EXPENDITURE
      </text>
      <text x="530" y="69" fill={P.ink} fontSize="10.8">
        → Balance Sheet (Fixed Asset)
      </text>
      <text x="530" y="89" fill={P.ink} fontSize="10.5">
        → Freight / Erection on New Machine,
      </text>
      <text x="530" y="107" fill={P.ink} fontSize="10.5">
        Overhaul of Second-hand Asset bought
      </text>

      <rect
        x="516"
        y="142"
        width="286"
        height="104"
        rx="8"
        fill={P.coralSoft}
        stroke={P.coral}
        strokeWidth="1.8"
      />
      <text
        x="659"
        y="168"
        textAnchor="middle"
        fill={P.coral}
        fontSize="15"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        REVENUE EXPENDITURE
      </text>
      <text x="530" y="191" fill={P.ink} fontSize="10.8">
        → Trading / P&amp;L A/c Dr. (Same Year)
      </text>
      <text x="530" y="211" fill={P.ink} fontSize="10.5">
        → Routine Repairs, Annual Whitewash,
      </text>
      <text x="530" y="229" fill={P.ink} fontSize="10.5">
        Heavy Advertisement (AS 26: Full Exp!)
      </text>
    </svg>
  );
}

function BooksToLedgerSvg() {
  const books = [
    {
      y: 22,
      t: "Cash Book (1 / 2 / 3 Col)",
      s: "Cash, Bank & Cash Discount ONLY",
      c: P.green,
      bg: P.greenSoft,
    },
    {
      y: 82,
      t: "Purchase & Purchase Return",
      s: "Credit Goods Purchased & Returned",
      c: P.blue,
      bg: P.blueSoft,
    },
    {
      y: 142,
      t: "Sales & Sales Return Book",
      s: "Credit Goods Sold & Returned",
      c: P.gold,
      bg: P.goldSoft,
    },
    {
      y: 202,
      t: "Journal Proper",
      s: "Opening, Closing & Credit Assets",
      c: P.coral,
      bg: P.coralSoft,
    },
  ];

  return (
    <svg
      viewBox="0 0 820 276"
      className="quant-diagram-svg"
      role="img"
      aria-label="Subsidiary Books to Ledger Posting flowchart"
    >
      <CoreDefs prefix="b2l" />
      <NotebookPaperBackdrop height={276} />

      {books.map((b, i) => (
        <g key={i}>
          <rect
            x="18"
            y={b.y}
            width="284"
            height="48"
            rx="6"
            fill={b.bg}
            stroke={b.c}
            strokeWidth="1.6"
          />
          <text
            x="32"
            y={b.y + 21}
            fill={b.c}
            fontSize="13.5"
            fontWeight="700"
            fontFamily="var(--font-hand)"
          >
            {b.t}
          </text>
          <text x="32" y={b.y + 39} fill={P.ink} fontSize="10.5">
            {b.s}
          </text>
          <line x1="302" y1={b.y + 24} x2="334" y2={b.y + 24} stroke={b.c} strokeWidth="1.8" />
        </g>
      ))}

      <line x1="334" y1="46" x2="334" y2="226" stroke={P.blue} strokeWidth="2" />
      <line
        x1="334"
        y1="136"
        x2="366"
        y2="136"
        stroke={P.blue}
        strokeWidth="2.2"
        markerEnd="url(#b2l-b)"
      />

      <rect
        x="374"
        y="22"
        width="428"
        height="230"
        rx="8"
        fill={P.cardBg}
        stroke={P.blue}
        strokeWidth="2"
      />
      <text
        x="588"
        y="50"
        textAnchor="middle"
        fill={P.blue}
        fontSize="15.5"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        T-Ledger Posting &amp; &quot;To&quot; / &quot;By&quot; Logic
      </text>
      <line x1="388" y1="64" x2="788" y2="64" stroke={P.line} />
      {/* Double red center spine */}
      <line x1="586" y1="64" x2="586" y2="240" stroke={P.coral} strokeWidth="1.4" />
      <line x1="590" y1="64" x2="590" y2="240" stroke={P.coral} strokeWidth="1.4" />

      <text
        x="480"
        y="86"
        textAnchor="middle"
        fill={P.coral}
        fontSize="14"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Dr. Side (Left)
      </text>
      <text x="392" y="112" fill={P.ink} fontSize="10.6" fontWeight="700">
        Prefix: &quot;To [Credit A/c]&quot;
      </text>
      <text x="392" y="132" fill={P.muted} fontSize="10.2">
        e.g. To Cash A/c / To Sales
      </text>
      <text x="392" y="160" fill={P.ink} fontSize="10.6" fontWeight="700">
        Opening Asset: &quot;To Bal b/d&quot;
      </text>
      <text x="392" y="182" fill={P.ink} fontSize="10.6">
        Closing Liab: &quot;To Bal c/d&quot;
      </text>
      <text x="392" y="216" fill={P.coral} fontSize="10.4" fontWeight="700">
        Cash Book Dr = Receipts!
      </text>

      <text
        x="696"
        y="86"
        textAnchor="middle"
        fill={P.green}
        fontSize="14"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Cr. Side (Right)
      </text>
      <text x="604" y="112" fill={P.ink} fontSize="10.6" fontWeight="700">
        Prefix: &quot;By [Debit A/c]&quot;
      </text>
      <text x="604" y="132" fill={P.muted} fontSize="10.2">
        e.g. By Rent A/c / By Ram
      </text>
      <text x="604" y="160" fill={P.ink} fontSize="10.6" fontWeight="700">
        Opening Liab: &quot;By Bal b/d&quot;
      </text>
      <text x="604" y="182" fill={P.ink} fontSize="10.6">
        Closing Asset: &quot;By Bal c/d&quot;
      </text>
      <text x="604" y="216" fill={P.green} fontSize="10.4" fontWeight="700">
        Cash Book Cr = Payments!
      </text>
    </svg>
  );
}

function SubsidiaryFlowSvg() {
  return (
    <svg
      viewBox="0 0 820 296"
      className="quant-diagram-svg"
      role="img"
      aria-label="8 Subsidiary Books and Sales Return Book vs Direct Sales Reversal flowchart"
    >
      <CoreDefs prefix="sub" />
      <NotebookPaperBackdrop height={296} />

      <rect
        x="18"
        y="18"
        width="364"
        height="260"
        rx="8"
        fill={P.blueSoft}
        stroke={P.blue}
        strokeWidth="1.8"
      />
      <text
        x="200"
        y="44"
        textAnchor="middle"
        fill={P.blue}
        fontSize="15"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        8 ICAI Books of Original Entry
      </text>

      {[
        { y: 58, t: "1. Cash Book (1 / 2 / 3 Col + Petty)", c: P.green },
        { y: 84, t: "2. Purchase Day Book (Credit Goods)", c: P.blue },
        { y: 110, t: "3. Sales Day Book (Credit Goods)", c: P.blue },
        { y: 136, t: "4. Purchase Return Book (Debit Note)", c: P.coral },
        { y: 162, t: "5. Sales Return Book (Credit Note)", c: P.coral },
        { y: 188, t: "6 & 7. B/R Book & B/P Book", c: P.gold },
        { y: 214, t: "8. Journal Proper (Residual + Assets)", c: P.ink },
      ].map((r) => (
        <g key={r.y}>
          <rect x="30" y={r.y} width="340" height="22" rx="4" fill={P.cardBg} stroke={P.line} />
          <text x="40" y={r.y + 15} fill={r.c} fontSize="10.4" fontWeight="700">
            {r.t}
          </text>
        </g>
      ))}
      <text x="200" y="260" textAnchor="middle" fill={P.muted} fontSize="10">
        Rule: Cash ya Credit Fixed Asset Day Books mein NAHIN jaata!
      </text>

      <line
        x1="382"
        y1="148"
        x2="412"
        y2="148"
        stroke={P.coral}
        strokeWidth="2.2"
        markerEnd="url(#sub-c)"
      />

      <rect
        x="418"
        y="18"
        width="384"
        height="122"
        rx="8"
        fill={P.greenSoft}
        stroke={P.green}
        strokeWidth="1.8"
      />
      <text
        x="610"
        y="44"
        textAnchor="middle"
        fill={P.green}
        fontSize="14.5"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Case A: Separate Sales Return Book (Preferred)
      </text>
      <text x="434" y="68" fill={P.ink} fontSize="10.5" fontWeight="700">
        • Kab? Jab returns frequent / regular ho + Credit Note issue ho.
      </text>
      <text x="434" y="88" fill={P.ink} fontSize="10.5">
        • Entry: Sales Return A/c Dr. → To Customer A/c
      </text>
      <text x="434" y="108" fill={P.green} fontSize="10.5" fontWeight="700">
        • Trading Cr.: Gross Sales − Sales Returns = Net Sales (Full Audit!)
      </text>
      <text x="434" y="127" fill={P.muted} fontSize="10">
        (Same logic for Purchase Return Book via Debit Note)
      </text>

      <rect
        x="418"
        y="156"
        width="384"
        height="122"
        rx="8"
        fill={P.coralSoft}
        stroke={P.coral}
        strokeWidth="1.8"
      />
      <text
        x="610"
        y="182"
        textAnchor="middle"
        fill={P.coral}
        fontSize="14.5"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Case B: Direct Sales Reversal (No Return Book)
      </text>
      <text x="434" y="206" fill={P.ink} fontSize="10.5" fontWeight="700">
        • Kab? Jab return saal mein 1–2 baar rare ho (Journal Proper).
      </text>
      <text x="434" y="226" fill={P.ink} fontSize="10.5">
        • Entry: Sales A/c Dr. → To Customer A/c (Same-day cancellation)
      </text>
      <text x="434" y="246" fill={P.coral} fontSize="10.5" fontWeight="700">
        • Trading Cr.: Direct Net Sales dikhta hai — Gross Return chhup jaata hai!
      </text>
      <text x="434" y="265" fill={P.muted} fontSize="10">
        (ICAI Exam: Separate Return A/c / Book hamesha better!)
      </text>
    </svg>
  );
}

function RectificationTreeSvg() {
  return (
    <svg
      viewBox="0 0 820 282"
      className="quant-diagram-svg"
      role="img"
      aria-label="3-Stage Error Rectification Decision Tree"
    >
      <CoreDefs prefix="rect" />
      <NotebookPaperBackdrop height={282} />

      <rect
        x="90"
        y="16"
        width="640"
        height="54"
        rx="8"
        fill={P.blueSoft}
        stroke={P.blue}
        strokeWidth="1.8"
      />
      <text
        x="410"
        y="38"
        textAnchor="middle"
        fill={P.blue}
        fontSize="15"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Error Kab Detect Hua? (3 Rectification Stages)
      </text>
      <text x="410" y="58" textAnchor="middle" fill={P.ink} fontSize="10.8" fontWeight="600">
        Pehle check karo: One-sided (TB tallies? NO) vs Two-sided (TB tallies? YES)
      </text>

      <path
        d="M250,70 L141,102"
        fill="none"
        stroke={P.gold}
        strokeWidth="2"
        markerEnd="url(#rect-b)"
      />
      <line
        x1="410"
        y1="70"
        x2="410"
        y2="102"
        stroke={P.blue}
        strokeWidth="2"
        markerEnd="url(#rect-b)"
      />
      <path
        d="M570,70 L679,102"
        fill="none"
        stroke={P.coral}
        strokeWidth="2"
        markerEnd="url(#rect-c)"
      />

      <rect
        x="18"
        y="108"
        width="246"
        height="156"
        rx="8"
        fill={P.goldSoft}
        stroke={P.gold}
        strokeWidth="1.8"
      />
      <text
        x="141"
        y="134"
        textAnchor="middle"
        fill={P.gold}
        fontSize="14"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Stage 1: Before Trial Balance
      </text>
      <text x="32" y="160" fill={P.ink} fontSize="10.8" fontWeight="700">
        1-Sided: NO Journal Entry!
      </text>
      <text x="32" y="179" fill={P.ink} fontSize="10.2">
        Direct Ledger mein Dr/Cr note likho
      </text>
      <text x="32" y="208" fill={P.ink} fontSize="10.8" fontWeight="700">
        2-Sided: Full Journal Entry
      </text>
      <text x="32" y="227" fill={P.muted} fontSize="10.2">
        (Suspense A/c bilkul nahin khulta)
      </text>

      <rect
        x="287"
        y="108"
        width="246"
        height="156"
        rx="8"
        fill={P.blueSoft}
        stroke={P.blue}
        strokeWidth="1.8"
      />
      <text
        x="410"
        y="134"
        textAnchor="middle"
        fill={P.blue}
        fontSize="14"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Stage 2: After TB (Before Final)
      </text>
      <text x="301" y="160" fill={P.ink} fontSize="10.8" fontWeight="700">
        1-Sided: Use SUSPENSE A/c!
      </text>
      <text x="301" y="179" fill={P.ink} fontSize="10.2">
        e.g. Sales undercast → Suspense Dr.
      </text>
      <text x="301" y="196" fill={P.ink} fontSize="10.2">
        To Sales A/c
      </text>
      <text x="301" y="224" fill={P.ink} fontSize="10.6" fontWeight="700">
        2-Sided: Normal Entry (No Susp.)
      </text>

      <rect
        x="556"
        y="108"
        width="246"
        height="156"
        rx="8"
        fill={P.coralSoft}
        stroke={P.coral}
        strokeWidth="1.8"
      />
      <text
        x="679"
        y="134"
        textAnchor="middle"
        fill={P.coral}
        fontSize="14"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Stage 3: Next Year (After Final)
      </text>
      <text x="570" y="160" fill={P.coral} fontSize="10.6" fontWeight="800">
        Replace ALL Nominal A/cs with:
      </text>
      <text
        x="679"
        y="183"
        textAnchor="middle"
        fill={P.coral}
        fontSize="13.5"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        &quot;P&amp;L Adjustment A/c&quot;
      </text>
      <text x="570" y="210" fill={P.ink} fontSize="10.2">
        Real &amp; Personal A/cs (Machine, Ram)
      </text>
      <text x="570" y="228" fill={P.ink} fontSize="10.2">
        same naam se hi rehte hain!
      </text>
    </svg>
  );
}

function BrsBridgeSvg() {
  return (
    <svg
      viewBox="0 0 820 314"
      className="quant-diagram-svg"
      role="img"
      aria-label="BRS Cash Book to Pass Book +/- Logic Map"
    >
      <CoreDefs prefix="brs" />
      <NotebookPaperBackdrop height={314} />

      <rect
        x="18"
        y="16"
        width="382"
        height="136"
        rx="8"
        fill={P.greenSoft}
        stroke={P.green}
        strokeWidth="1.8"
      />
      <text
        x="209"
        y="42"
        textAnchor="middle"
        fill={P.green}
        fontSize="14.5"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Rule 1: Start = Cash Book Dr. (Favourable)
      </text>
      <text x="32" y="68" fill={P.ink} fontSize="10.5">
        • Target Passbook BADA hai? (Chq Issued / Int Cr) → + ADD
      </text>
      <text x="32" y="89" fill={P.ink} fontSize="10.5">
        • Target Passbook CHHOTA hai? (Chq Dep / Charges) → − LESS
      </text>
      <text x="32" y="114" fill={P.green} fontSize="10.5" fontWeight="800">
        Result: Pass Book Cr. (Favourable Balance)
      </text>
      <text x="32" y="133" fill={P.muted} fontSize="10">
        (Agar final answer −ve aaye toh Passbook Overdraft!)
      </text>

      <rect
        x="420"
        y="16"
        width="382"
        height="136"
        rx="8"
        fill={P.coralSoft}
        stroke={P.coral}
        strokeWidth="1.8"
      />
      <text
        x="611"
        y="42"
        textAnchor="middle"
        fill={P.coral}
        fontSize="14.5"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Rule 2: Start = Overdraft (CB Cr. / PB Dr.)
      </text>
      <text x="434" y="68" fill={P.ink} fontSize="10.5">
        • Method A (Sign Flip): Normal Fav rule ke bilkul ULTA!
      </text>
      <text x="434" y="89" fill={P.ink} fontSize="10.5">
        • Method B (Minus Balance): Opening −50,000 likho,
      </text>
      <text x="434" y="114" fill={P.coral} fontSize="10.5" fontWeight="800">
        phir Normal Fav (+ / −) rules SAME lagao!
      </text>
      <text x="434" y="133" fill={P.muted} fontSize="10">
        (Zero sign confusion — 100% ICAI exam accuracy!)
      </text>

      <rect
        x="18"
        y="168"
        width="784"
        height="130"
        rx="8"
        fill={P.blueSoft}
        stroke={P.blue}
        strokeWidth="1.8"
      />
      <text
        x="410"
        y="194"
        textAnchor="middle"
        fill={P.blue}
        fontSize="15"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Adjusted Cash Book Method (Year-End Exam Favourite!)
      </text>
      <text x="36" y="218" fill={P.ink} fontSize="10.8" fontWeight="700">
        1. Cash Book Errors &amp; Unrecorded Bank items (Bank Charges, Int Cr, Direct Deposit,
      </text>
      <text x="50" y="236" fill={P.ink} fontSize="10.8">
        Dishonoured Cheque) → Pehle ADJUSTED CASH BOOK mein record karo!
      </text>
      <text x="36" y="262" fill={P.ink} fontSize="10.8" fontWeight="700">
        2. Ab BRS mein SIRF 3 timing / bank items jaayenge:
      </text>
      <text x="50" y="280" fill={P.ink} fontSize="10.8">
        (a) Unpresented Cheques, (b) Uncleared Cheques, (c) Bank Passbook Errors!
      </text>
    </svg>
  );
}

function InventoryTimelineSvg() {
  return (
    <svg
      viewBox="0 0 820 274"
      className="quant-diagram-svg"
      role="img"
      aria-label="Inventory stock date reconciliation timeline"
    >
      <CoreDefs prefix="inv" />
      <NotebookPaperBackdrop height={274} />

      <line x1="70" y1="88" x2="750" y2="88" stroke={P.blue} strokeWidth="3" />
      <circle cx="140" cy="88" r="10" fill={P.gold} />
      <circle cx="410" cy="88" r="12" fill={P.green} />
      <circle cx="680" cy="88" r="10" fill={P.coral} />

      <text
        x="140"
        y="58"
        textAnchor="middle"
        fill={P.gold}
        fontSize="14.5"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        25 March
      </text>
      <text x="140" y="114" textAnchor="middle" fill={P.ink} fontSize="10.5">
        (Stock Count Before 31 Mar)
      </text>

      <text
        x="410"
        y="56"
        textAnchor="middle"
        fill={P.green}
        fontSize="15.5"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        31 March (Balance Sheet Date)
      </text>
      <text x="410" y="114" textAnchor="middle" fill={P.green} fontSize="11" fontWeight="700">
        Target Stock Valuation
      </text>

      <text
        x="680"
        y="58"
        textAnchor="middle"
        fill={P.coral}
        fontSize="14.5"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        5 April
      </text>
      <text x="680" y="114" textAnchor="middle" fill={P.ink} fontSize="10.5">
        (Stock Count After 31 Mar)
      </text>

      <rect
        x="20"
        y="138"
        width="380"
        height="116"
        rx="8"
        fill={P.goldSoft}
        stroke={P.gold}
        strokeWidth="1.6"
      />
      <text
        x="210"
        y="165"
        textAnchor="middle"
        fill={P.gold}
        fontSize="14"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Going FORWARD (25 Mar → 31 Mar):
      </text>
      <text x="34" y="190" fill={P.green} fontSize="10.8" fontWeight="700">
        + ADD: Purchases (25–31 Mar)
      </text>
      <text x="34" y="212" fill={P.coral} fontSize="10.8" fontWeight="700">
        − LESS: Cost of Goods Sold (25–31 Mar)
      </text>
      <text x="34" y="234" fill={P.muted} fontSize="10">
        (Always convert Sales to COST using GP% before Less!)
      </text>

      <rect
        x="420"
        y="138"
        width="380"
        height="116"
        rx="8"
        fill={P.coralSoft}
        stroke={P.coral}
        strokeWidth="1.6"
      />
      <text
        x="610"
        y="165"
        textAnchor="middle"
        fill={P.coral}
        fontSize="14"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        Going BACKWARD (5 Apr → 31 Mar):
      </text>
      <text x="434" y="190" fill={P.green} fontSize="10.8" fontWeight="700">
        + ADD: Cost of Goods Sold (1–5 Apr)
      </text>
      <text x="434" y="212" fill={P.coral} fontSize="10.8" fontWeight="700">
        − LESS: Purchases Received (1–5 Apr)
      </text>
      <text x="434" y="234" fill={P.muted} fontSize="10">
        (Plus Goods on Approval / Consignment with Agent!)
      </text>
    </svg>
  );
}

function DepreciationFlowSvg() {
  return (
    <svg
      viewBox="0 0 820 280"
      className="quant-diagram-svg"
      role="img"
      aria-label="Depreciation methods and Asset Disposal A/c flow"
    >
      <CoreDefs prefix="dep" />
      <NotebookPaperBackdrop height={280} />

      <rect
        x="18"
        y="20"
        width="382"
        height="240"
        rx="8"
        fill={P.blueSoft}
        stroke={P.blue}
        strokeWidth="1.8"
      />
      <text
        x="209"
        y="48"
        textAnchor="middle"
        fill={P.blue}
        fontSize="15"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        System 1: Direct Asset A/c (No Provision)
      </text>
      <text x="34" y="78" fill={P.ink} fontSize="10.8" fontWeight="700">
        1. Purchase: Asset A/c Dr. → To Bank
      </text>
      <text x="34" y="100" fill={P.ink} fontSize="10.8" fontWeight="700">
        2. Year-End Dep: Depreciation Dr. → To Asset
      </text>
      <text x="34" y="122" fill={P.muted} fontSize="10.3">
        (Asset A/c hamesha WDV par dikhta hai)
      </text>
      <line x1="34" y1="138" x2="384" y2="138" stroke={P.line} />
      <text x="34" y="162" fill={P.coral} fontSize="11.5" fontWeight="800">
        On Sale of Part / Full Asset:
      </text>
      <text x="34" y="185" fill={P.ink} fontSize="10.6">
        ① Current yr Dep till sale date lagao
      </text>
      <text x="34" y="207" fill={P.ink} fontSize="10.6">
        ② Bank A/c Dr. (Sale Price) → To Asset
      </text>
      <text x="34" y="229" fill={P.ink} fontSize="10.6">
        ③ Loss (P&amp;L Dr.) / Profit (P&amp;L Cr.) nikaalo
      </text>

      <rect
        x="420"
        y="20"
        width="382"
        height="240"
        rx="8"
        fill={P.greenSoft}
        stroke={P.green}
        strokeWidth="1.8"
      />
      <text
        x="611"
        y="48"
        textAnchor="middle"
        fill={P.green}
        fontSize="15"
        fontWeight="700"
        fontFamily="var(--font-hand)"
      >
        System 2: With Provision for Dep. A/c
      </text>
      <text x="436" y="78" fill={P.ink} fontSize="10.8" fontWeight="700">
        1. Asset A/c stays at ORIGINAL COST
      </text>
      <text x="436" y="100" fill={P.ink} fontSize="10.8" fontWeight="700">
        2. Yearly Dep: Dep Dr. → To Prov. for Dep.
      </text>
      <line x1="436" y1="118" x2="786" y2="118" stroke={P.line} />
      <text x="436" y="142" fill={P.green} fontSize="11.5" fontWeight="800">
        Sale Entry via Asset Disposal A/c:
      </text>
      <text x="436" y="165" fill={P.ink} fontSize="10.5">
        ① Asset Disposal Dr. → To Asset (Orig. Cost)
      </text>
      <text x="436" y="187" fill={P.ink} fontSize="10.5">
        ② Prov. for Dep. Dr. → To Disposal (Acc. Dep)
      </text>
      <text x="436" y="209" fill={P.ink} fontSize="10.5">
        ③ Bank Dr. → To Disposal (Sale Value)
      </text>
      <text x="436" y="231" fill={P.coral} fontSize="10.6" fontWeight="700">
        ④ Balancing fig = Profit/Loss to P&amp;L!
      </text>
    </svg>
  );
}
