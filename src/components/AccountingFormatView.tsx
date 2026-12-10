import type {
  AccountingFormatSpec,
  CashBookFormat,
  CashBookSideRow,
  ColumnarLedgerFormat,
  DayBookFormat,
  JournalFormat,
  LedgerTFormat,
  MatrixTableFormat,
  TStatementFormat,
  VerticalStatementFormat,
} from "@/data/accounting-types";

export function AccountingFormatView({
  spec,
  compact = false,
}: {
  spec: AccountingFormatSpec;
  compact?: boolean;
}) {
  return (
    <div className={`acct-format-shell${compact ? " is-compact" : ""}`}>
      <div className="acct-format-titlebar">
        <div className="acct-format-titlecopy">
          {spec.entityHeader && <p className="acct-entity-line">{spec.entityHeader}</p>}
          <h4 className="acct-format-heading">{spec.title}</h4>
          {spec.periodHeader && <p className="acct-period-line">{spec.periodHeader}</p>}
          {spec.subtitle && <p className="acct-format-sub">{spec.subtitle}</p>}
        </div>
        <span className="acct-format-kind-tag">{getFormatLabel(spec)}</span>
      </div>

      <div className="acct-format-scroll" role="region" aria-label={spec.title} tabIndex={0}>
        {spec.kind === "journal" && <JournalTable spec={spec} />}
        {spec.kind === "ledger" && <LedgerTTable spec={spec} />}
        {spec.kind === "cashbook" && <CashBookTable spec={spec} />}
        {spec.kind === "daybook" && <DayBookTable spec={spec} />}
        {spec.kind === "columnar-ledger" && <ColumnarLedgerTable spec={spec} />}
        {spec.kind === "t-statement" && <TStatementTable spec={spec} />}
        {spec.kind === "statement" && <VerticalStatementTable spec={spec} />}
        {spec.kind === "matrix" && <MatrixTable spec={spec} />}
      </div>
    </div>
  );
}

function getFormatLabel(spec: AccountingFormatSpec): string {
  switch (spec.kind) {
    case "journal":
      return "JOURNAL REGISTER";
    case "ledger":
      return "T-LEDGER (Dr. | Cr.)";
    case "cashbook":
      if (spec.bookVariant === "single") return "1-COL CASH BOOK";
      if (spec.bookVariant === "double") return "2-COL CASH BOOK";
      return "3-COL CASH BOOK";
    case "daybook":
      return "SUBSIDIARY REGISTER";
    case "columnar-ledger":
      return "COLUMNAR A/C (Dr. | Cr.)";
    case "t-statement":
      return spec.isBalanceSheet ? "BALANCE SHEET (T-FORM)" : "T-FORM ACCOUNT";
    case "statement":
      return "VERTICAL STATEMENT";
    case "matrix":
      return "WORKING / SCHEDULE";
  }
}

function JournalTable({ spec }: { spec: JournalFormat }) {
  return (
    <table className="acct-journal-table">
      <thead>
        <tr>
          <th scope="col" className="col-date">
            Date
          </th>
          <th scope="col" className="col-particulars">
            Particulars
          </th>
          <th scope="col" className="col-lf">
            L.F.
          </th>
          <th scope="col" className="col-amt">
            Debit (₹)
          </th>
          <th scope="col" className="col-amt">
            Credit (₹)
          </th>
        </tr>
      </thead>
      <tbody>
        {spec.entries.map((entry, idx) => {
          const lineCount = entry.lines.length;
          return (
            <tr key={`${entry.date}-${idx}`} className="acct-journal-entry-row">
              <td className="acct-date-cell">{entry.date}</td>
              <td className="acct-particulars-cell">
                <div className="acct-journal-lines">
                  {entry.lines.map((line, lIdx) => (
                    <div
                      key={lIdx}
                      className={`acct-j-line ${line.side === "Dr" ? "is-dr" : "is-cr"}`}
                    >
                      {line.side === "Cr" && <span className="acct-to-prefix">To </span>}
                      <span>{line.account}</span>
                      {line.side === "Dr" && <span className="acct-dr-suffix">Dr.</span>}
                    </div>
                  ))}
                  <div className="acct-narration">
                    (Being {entry.narration.replace(/^Being\s+/i, "")})
                  </div>
                  {entry.logicTip && (
                    <div className="acct-logic-tip">
                      <strong>Kyu Dr/Cr?</strong> {entry.logicTip}
                    </div>
                  )}
                </div>
              </td>
              <td className="acct-lf-cell">
                <div className="acct-journal-lines">
                  {entry.lines.map((line, lIdx) => (
                    <div key={lIdx} className="acct-j-amt-slot">
                      {line.lf ?? ""}
                    </div>
                  ))}
                </div>
              </td>
              <td className="acct-amt-cell">
                <div className="acct-journal-lines">
                  {entry.lines.map((line, lIdx) => (
                    <div
                      key={lIdx}
                      className={`acct-j-amt-slot ${line.side === "Dr" ? "is-dr-amt" : ""}`}
                    >
                      {line.side === "Dr" ? line.amount : ""}
                    </div>
                  ))}
                </div>
              </td>
              <td className="acct-amt-cell">
                <div className="acct-journal-lines" style={{ minHeight: `${lineCount * 24}px` }}>
                  {entry.lines.map((line, lIdx) => (
                    <div
                      key={lIdx}
                      className={`acct-j-amt-slot ${line.side === "Cr" ? "is-cr-amt" : ""}`}
                    >
                      {line.side === "Cr" ? line.amount : ""}
                    </div>
                  ))}
                </div>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

function LedgerTTable({ spec }: { spec: LedgerTFormat }) {
  const maxRows = Math.max(spec.drRows.length, spec.crRows.length);
  const rows = Array.from({ length: maxRows }, (_, idx) => ({
    dr: spec.drRows[idx],
    cr: spec.crRows[idx],
  }));

  const postDr = spec.postTotalDrRows ?? [];
  const postCr = spec.postTotalCrRows ?? [];
  const maxPostRows = Math.max(postDr.length, postCr.length);
  const postRows = Array.from({ length: maxPostRows }, (_, idx) => ({
    dr: postDr[idx],
    cr: postCr[idx],
  }));

  const shortAcctTitle = spec.title.replace(/\s*\(Dr\.\s*\|\s*Cr\.\)/i, "");

  return (
    <div>
      <div className="acct-icai-acct-header">
        <span className="acct-corner-dr">Dr.</span>
        <span className="acct-center-title">{shortAcctTitle}</span>
        <span className="acct-corner-cr">Cr.</span>
      </div>
      <table className="acct-ledger-table">
        <thead>
          <tr>
            <th scope="col" className="col-t-date">
              Date
            </th>
            <th scope="col" className="col-t-part">
              Particulars
            </th>
            <th scope="col" className="col-t-jf">
              J.F.
            </th>
            <th scope="col" className="col-t-amt t-center-divider">
              Amount (₹)
            </th>
            <th scope="col" className="col-t-date">
              Date
            </th>
            <th scope="col" className="col-t-part">
              Particulars
            </th>
            <th scope="col" className="col-t-jf">
              J.F.
            </th>
            <th scope="col" className="col-t-amt">
              Amount (₹)
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ dr, cr }, idx) => (
            <tr key={idx}>
              <td className="acct-date-cell">{dr?.date ?? ""}</td>
              <td
                className={`acct-t-part-cell is-dr-part${dr?.isBalance ? " is-balance" : ""}${
                  dr?.isTotal ? " is-total" : ""
                }`}
              >
                {dr?.particulars ?? ""}
              </td>
              <td className="acct-lf-cell">{dr?.jf ?? ""}</td>
              <td
                className={`acct-amt-cell t-center-divider${dr?.isTotal ? " is-total" : ""}${
                  dr?.isBalance ? " is-balance" : ""
                }`}
              >
                {dr?.amount ?? ""}
              </td>
              <td className="acct-date-cell">{cr?.date ?? ""}</td>
              <td
                className={`acct-t-part-cell is-cr-part${cr?.isBalance ? " is-balance" : ""}${
                  cr?.isTotal ? " is-total" : ""
                }`}
              >
                {cr?.particulars ?? ""}
              </td>
              <td className="acct-lf-cell">{cr?.jf ?? ""}</td>
              <td
                className={`acct-amt-cell${cr?.isTotal ? " is-total" : ""}${
                  cr?.isBalance ? " is-balance" : ""
                }`}
              >
                {cr?.amount ?? ""}
              </td>
            </tr>
          ))}
          {(spec.drTotal || spec.crTotal) && (
            <tr className="acct-ledger-total-row">
              <td colSpan={3} className="acct-total-label">
                Total
              </td>
              <td className="acct-amt-cell t-center-divider">{spec.drTotal ?? ""}</td>
              <td colSpan={3} className="acct-total-label">
                Total
              </td>
              <td className="acct-amt-cell">{spec.crTotal ?? ""}</td>
            </tr>
          )}
          {postRows.map(({ dr, cr }, idx) => (
            <tr key={`post-${idx}`} className="acct-post-total-row">
              <td className="acct-date-cell">{dr?.date ?? ""}</td>
              <td className="acct-t-part-cell is-balance">{dr?.particulars ?? ""}</td>
              <td className="acct-lf-cell">{dr?.jf ?? ""}</td>
              <td className="acct-amt-cell t-center-divider is-balance">{dr?.amount ?? ""}</td>
              <td className="acct-date-cell">{cr?.date ?? ""}</td>
              <td className="acct-t-part-cell is-balance">{cr?.particulars ?? ""}</td>
              <td className="acct-lf-cell">{cr?.jf ?? ""}</td>
              <td className="acct-amt-cell is-balance">{cr?.amount ?? ""}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {spec.balanceNote && <p className="acct-ledger-bal-note">{spec.balanceNote}</p>}
    </div>
  );
}

function renderCashBookSideCells(
  side: CashBookSideRow | undefined,
  isDrSide: boolean,
  variant: "single" | "double" | "triple",
) {
  const showDiscount = variant === "triple";
  const showBank = variant === "double" || variant === "triple";
  const balClass = side?.isBalance ? " is-balance" : "";
  const sideTextClass = isDrSide ? " is-dr-part" : " is-cr-part";

  const cashDivider = isDrSide && !showBank ? " t-center-divider" : "";
  const bankDivider = isDrSide && showBank ? " t-center-divider" : "";

  return (
    <>
      <td className="acct-date-cell">{side?.date ?? ""}</td>
      <td className={`acct-t-part-cell${sideTextClass}${balClass}`}>{side?.particulars ?? ""}</td>
      <td className="acct-lf-cell">
        {side?.isContra ? (
          <span className="acct-contra-pill" title="Contra Entry (Both Cash & Bank)">
            C
          </span>
        ) : (
          (side?.lf ?? "")
        )}
      </td>
      {showDiscount && (
        <td className={`acct-amt-cell is-disc${balClass}`}>{side?.discount ?? ""}</td>
      )}
      <td className={`acct-amt-cell${cashDivider}${balClass}`}>{side?.cash ?? ""}</td>
      {showBank && <td className={`acct-amt-cell${bankDivider}${balClass}`}>{side?.bank ?? ""}</td>}
    </>
  );
}

function CashBookTable({ spec }: { spec: CashBookFormat }) {
  const variant = spec.bookVariant ?? "triple";
  const showDiscount = variant === "triple";
  const showBank = variant === "double" || variant === "triple";
  const sideColSpan = 3 + (showDiscount ? 1 : 0) + 1 + (showBank ? 1 : 0);

  const maxRows = Math.max(spec.drRows.length, spec.crRows.length);
  const rows = Array.from({ length: maxRows }, (_, idx) => ({
    dr: spec.drRows[idx],
    cr: spec.crRows[idx],
  }));

  const postDr = spec.postTotalDrRows ?? [];
  const postCr = spec.postTotalCrRows ?? [];
  const maxPost = Math.max(postDr.length, postCr.length);
  const postRows = Array.from({ length: maxPost }, (_, idx) => ({
    dr: postDr[idx],
    cr: postCr[idx],
  }));

  const centerTitle =
    variant === "single"
      ? "Cash Book (Single Column — Cash Only)"
      : variant === "double"
        ? "Cash Book (Double Column — Cash & Bank)"
        : "Cash Book (Triple Column — Discount, Cash & Bank)";

  return (
    <div>
      <div className="acct-icai-acct-header">
        <span className="acct-corner-dr">Dr.</span>
        <span className="acct-center-title">{centerTitle}</span>
        <span className="acct-corner-cr">Cr.</span>
      </div>
      <table className={`acct-cashbook-table is-variant-${variant}`}>
        <thead>
          <tr className="acct-cb-group-row">
            <th scope="colgroup" colSpan={sideColSpan} className="t-center-divider is-dr-group">
              Receipts ({variant === "single" ? "Cash Coming In" : "Cash & Bank Coming In"})
            </th>
            <th scope="colgroup" colSpan={sideColSpan} className="is-cr-group">
              Payments ({variant === "single" ? "Cash Going Out" : "Cash & Bank Going Out"})
            </th>
          </tr>
          <tr>
            <th scope="col" className="col-t-date">
              Date
            </th>
            <th scope="col" className="col-cb-part">
              Particulars
            </th>
            <th scope="col" className="col-t-jf">
              L.F.
            </th>
            {showDiscount && (
              <th scope="col" className="col-cb-amt">
                Disc. All. (₹)
              </th>
            )}
            <th scope="col" className={`col-cb-amt${!showBank ? " t-center-divider" : ""}`}>
              Cash (₹)
            </th>
            {showBank && (
              <th scope="col" className="col-cb-amt t-center-divider">
                Bank (₹)
              </th>
            )}

            <th scope="col" className="col-t-date">
              Date
            </th>
            <th scope="col" className="col-cb-part">
              Particulars
            </th>
            <th scope="col" className="col-t-jf">
              L.F.
            </th>
            {showDiscount && (
              <th scope="col" className="col-cb-amt">
                Disc. Rec. (₹)
              </th>
            )}
            <th scope="col" className="col-cb-amt">
              Cash (₹)
            </th>
            {showBank && (
              <th scope="col" className="col-cb-amt">
                Bank (₹)
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ dr, cr }, idx) => (
            <tr key={idx}>
              {renderCashBookSideCells(dr, true, variant)}
              {renderCashBookSideCells(cr, false, variant)}
            </tr>
          ))}
          <tr className="acct-ledger-total-row">
            <td colSpan={3} className="acct-total-label">
              Totals
            </td>
            {showDiscount && <td className="acct-amt-cell">{spec.drTotals.discount ?? ""}</td>}
            <td className={`acct-amt-cell${!showBank ? " t-center-divider" : ""}`}>
              {spec.drTotals.cash ?? ""}
            </td>
            {showBank && (
              <td className="acct-amt-cell t-center-divider">{spec.drTotals.bank ?? ""}</td>
            )}
            <td colSpan={3} className="acct-total-label">
              Totals
            </td>
            {showDiscount && <td className="acct-amt-cell">{spec.crTotals.discount ?? ""}</td>}
            <td className="acct-amt-cell">{spec.crTotals.cash ?? ""}</td>
            {showBank && <td className="acct-amt-cell">{spec.crTotals.bank ?? ""}</td>}
          </tr>
          {postRows.map(({ dr, cr }, idx) => (
            <tr key={`post-${idx}`} className="acct-post-total-row">
              {renderCashBookSideCells(dr, true, variant)}
              {renderCashBookSideCells(cr, false, variant)}
            </tr>
          ))}
        </tbody>
      </table>
      {spec.footnote && <p className="acct-ledger-bal-note">{spec.footnote}</p>}
    </div>
  );
}

function DayBookTable({ spec }: { spec: DayBookFormat }) {
  const rightCols = new Set(spec.rightAlignCols ?? []);
  return (
    <div>
      {spec.showDrCrCorners && (
        <div className="acct-icai-acct-header">
          <span className="acct-corner-dr">Dr.</span>
          <span className="acct-center-title">{spec.title}</span>
          <span className="acct-corner-cr">Cr.</span>
        </div>
      )}
      <table className="acct-daybook-table">
        <thead>
          <tr>
            {spec.headers.map((h, idx) => (
              <th
                scope="col"
                key={`${h}-${idx}`}
                className={rightCols.has(idx) ? "is-right" : undefined}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {spec.rows.map((row, rIdx) => (
            <tr
              key={rIdx}
              className={`${row.isSubTotal ? "acct-ledger-subtotal-row" : ""}${
                row.isTotal ? " acct-ledger-total-row" : ""
              }${row.isPostTotal ? " acct-post-total-row" : ""}`}
            >
              {row.cells.map((cell, cIdx) => (
                <td
                  key={cIdx}
                  className={`${cIdx === 0 && !rightCols.has(0) ? "acct-date-cell" : ""}${
                    rightCols.has(cIdx) ? " acct-amt-cell" : " acct-t-part-cell"
                  }${row.isBalance ? " is-balance" : ""}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {spec.footnote && <p className="acct-ledger-bal-note">{spec.footnote}</p>}
    </div>
  );
}

function ColumnarLedgerTable({ spec }: { spec: ColumnarLedgerFormat }) {
  const maxRows = Math.max(spec.drRows.length, spec.crRows.length);
  const rows = Array.from({ length: maxRows }, (_, idx) => ({
    dr: spec.drRows[idx],
    cr: spec.crRows[idx],
  }));

  const postDr = spec.postTotalDrRows ?? [];
  const postCr = spec.postTotalCrRows ?? [];
  const maxPost = Math.max(postDr.length, postCr.length);
  const postRows = Array.from({ length: maxPost }, (_, idx) => ({
    dr: postDr[idx],
    cr: postCr[idx],
  }));

  return (
    <div>
      <div className="acct-icai-acct-header">
        <span className="acct-corner-dr">Dr.</span>
        <span className="acct-center-title">{spec.title}</span>
        <span className="acct-corner-cr">Cr.</span>
      </div>
      <table className="acct-colledger-table">
        <thead>
          <tr>
            <th scope="col" className="col-t-date">
              Date
            </th>
            <th scope="col" className="col-t-part">
              Particulars
            </th>
            {spec.partnerCols.map((p, i) => (
              <th
                scope="col"
                key={`dr-${p}`}
                className={`col-t-amt${i === spec.partnerCols.length - 1 ? " t-center-divider" : ""}`}
              >
                {p}
              </th>
            ))}
            <th scope="col" className="col-t-date">
              Date
            </th>
            <th scope="col" className="col-t-part">
              Particulars
            </th>
            {spec.partnerCols.map((p) => (
              <th scope="col" key={`cr-${p}`} className="col-t-amt">
                {p}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ dr, cr }, idx) => (
            <tr key={idx}>
              <td className="acct-date-cell">{dr?.date ?? ""}</td>
              <td className={`acct-t-part-cell is-dr-part${dr?.isBalance ? " is-balance" : ""}`}>
                {dr?.particulars ?? ""}
              </td>
              {spec.partnerCols.map((_, pIdx) => (
                <td
                  key={`dr-val-${pIdx}`}
                  className={`acct-amt-cell${
                    pIdx === spec.partnerCols.length - 1 ? " t-center-divider" : ""
                  }${dr?.isBalance ? " is-balance" : ""}`}
                >
                  {dr?.amounts[pIdx] ?? ""}
                </td>
              ))}
              <td className="acct-date-cell">{cr?.date ?? ""}</td>
              <td className={`acct-t-part-cell is-cr-part${cr?.isBalance ? " is-balance" : ""}`}>
                {cr?.particulars ?? ""}
              </td>
              {spec.partnerCols.map((_, pIdx) => (
                <td
                  key={`cr-val-${pIdx}`}
                  className={`acct-amt-cell${cr?.isBalance ? " is-balance" : ""}`}
                >
                  {cr?.amounts[pIdx] ?? ""}
                </td>
              ))}
            </tr>
          ))}
          <tr className="acct-ledger-total-row">
            <td colSpan={2} className="acct-total-label">
              Total
            </td>
            {spec.drTotals.map((t, i) => (
              <td
                key={`dr-tot-${i}`}
                className={`acct-amt-cell${i === spec.drTotals.length - 1 ? " t-center-divider" : ""}`}
              >
                {t}
              </td>
            ))}
            <td colSpan={2} className="acct-total-label">
              Total
            </td>
            {spec.crTotals.map((t, i) => (
              <td key={`cr-tot-${i}`} className="acct-amt-cell">
                {t}
              </td>
            ))}
          </tr>
          {postRows.map(({ dr, cr }, idx) => (
            <tr key={`post-${idx}`} className="acct-post-total-row">
              <td className="acct-date-cell">{dr?.date ?? ""}</td>
              <td className="acct-t-part-cell is-balance">{dr?.particulars ?? ""}</td>
              {spec.partnerCols.map((_, pIdx) => (
                <td
                  key={`post-dr-${pIdx}`}
                  className={`acct-amt-cell is-balance${
                    pIdx === spec.partnerCols.length - 1 ? " t-center-divider" : ""
                  }`}
                >
                  {dr?.amounts[pIdx] ?? ""}
                </td>
              ))}
              <td className="acct-date-cell">{cr?.date ?? ""}</td>
              <td className="acct-t-part-cell is-balance">{cr?.particulars ?? ""}</td>
              {spec.partnerCols.map((_, pIdx) => (
                <td key={`post-cr-${pIdx}`} className="acct-amt-cell is-balance">
                  {cr?.amounts[pIdx] ?? ""}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {spec.footnote && <p className="acct-ledger-bal-note">{spec.footnote}</p>}
    </div>
  );
}

function TStatementTable({ spec }: { spec: TStatementFormat }) {
  const maxRows = Math.max(spec.leftRows.length, spec.rightRows.length);
  const rows = Array.from({ length: maxRows }, (_, idx) => ({
    left: spec.leftRows[idx],
    right: spec.rightRows[idx],
  }));

  return (
    <div>
      {!spec.isBalanceSheet ? (
        <div className="acct-icai-acct-header">
          <span className="acct-corner-dr">Dr.</span>
          <span className="acct-center-title">{spec.title}</span>
          <span className="acct-corner-cr">Cr.</span>
        </div>
      ) : (
        <div className="acct-icai-acct-header is-statement">
          <span className="acct-corner-dr" aria-hidden="true" />
          <span className="acct-center-title">{spec.title}</span>
          <span className="acct-corner-cr" aria-hidden="true" />
        </div>
      )}
      <table className="acct-tstmt-table">
        <thead>
          <tr>
            <th scope="col" className="col-ts-part">
              {spec.leftHeading}
            </th>
            <th scope="col" className="col-ts-amt">
              Details (₹)
            </th>
            <th scope="col" className="col-ts-amt t-center-divider">
              Amount (₹)
            </th>
            <th scope="col" className="col-ts-part">
              {spec.rightHeading}
            </th>
            <th scope="col" className="col-ts-amt">
              Details (₹)
            </th>
            <th scope="col" className="col-ts-amt">
              Amount (₹)
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ left, right }, idx) => (
            <tr key={idx}>
              <td
                className={`acct-t-part-cell${left?.indent ? ` indent-${left.indent}` : ""}${
                  left?.isBold ? " is-bold" : ""
                }${left?.isTotal ? " is-total" : ""}${left?.isSection ? " is-section" : ""}`}
              >
                {left?.particulars ?? ""}
              </td>
              <td
                className={`acct-amt-cell is-inner${left?.isTotal ? " is-total" : ""}${
                  left?.isSection ? " is-section" : ""
                }`}
              >
                {left?.inner ?? ""}
              </td>
              <td
                className={`acct-amt-cell t-center-divider${left?.isBold ? " is-bold" : ""}${
                  left?.isTotal ? " is-total" : ""
                }${left?.isSection ? " is-section" : ""}`}
              >
                {left?.outer ?? ""}
              </td>
              <td
                className={`acct-t-part-cell${right?.indent ? ` indent-${right.indent}` : ""}${
                  right?.isBold ? " is-bold" : ""
                }${right?.isTotal ? " is-total" : ""}${right?.isSection ? " is-section" : ""}`}
              >
                {right?.particulars ?? ""}
              </td>
              <td
                className={`acct-amt-cell is-inner${right?.isTotal ? " is-total" : ""}${
                  right?.isSection ? " is-section" : ""
                }`}
              >
                {right?.inner ?? ""}
              </td>
              <td
                className={`acct-amt-cell${right?.isBold ? " is-bold" : ""}${
                  right?.isTotal ? " is-total" : ""
                }${right?.isSection ? " is-section" : ""}`}
              >
                {right?.outer ?? ""}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function VerticalStatementTable({ spec }: { spec: VerticalStatementFormat }) {
  return (
    <table className="acct-vstmt-table">
      <thead>
        <tr>
          <th scope="col" className="col-vs-part">
            {spec.headers[0]}
          </th>
          <th scope="col" className="col-vs-amt">
            {spec.headers[1]}
          </th>
          <th scope="col" className="col-vs-amt">
            {spec.headers[2]}
          </th>
        </tr>
      </thead>
      <tbody>
        {spec.rows.map((row, idx) => (
          <tr
            key={idx}
            className={`${row.isHeader ? "is-header-row" : ""}${row.isSubTotal ? " is-sub-row" : ""}${
              row.isTotal ? " is-total-row" : ""
            }`}
          >
            <td className={`acct-vs-part indent-${row.indent ?? 0}`}>
              {row.sideHint && (
                <span className={`acct-side-hint hint-${row.sideHint.toLowerCase()}`}>
                  {row.sideHint}
                </span>
              )}
              <span>{row.particulars}</span>
            </td>
            <td className="acct-amt-cell is-inner">{row.innerCol ?? ""}</td>
            <td className="acct-amt-cell">{row.outerCol ?? ""}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function MatrixTable({ spec }: { spec: MatrixTableFormat }) {
  const numCols = new Set(spec.numericCols ?? []);
  return (
    <table className="acct-matrix-table">
      <thead>
        <tr>
          {spec.headers.map((h, idx) => (
            <th
              scope="col"
              key={`${h}-${idx}`}
              className={numCols.has(idx) ? "is-right" : undefined}
            >
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {spec.rows.map((row, rIdx) => {
          const isLastTotal = spec.hasTotalRow && rIdx === spec.rows.length - 1;
          return (
            <tr key={rIdx} className={isLastTotal ? "acct-ledger-total-row" : undefined}>
              {row.map((cell, cIdx) => (
                <td
                  key={cIdx}
                  className={`${cIdx === 0 ? "is-lead-col" : ""}${
                    numCols.has(cIdx) ? " acct-amt-cell" : ""
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
