import { AccountingVisualDiagram } from "@/components/AccountingVisualDiagram";
import { MathInline } from "@/components/MathDisplay";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { getAccountingChart } from "@/data/accounting-charts";

export function SectionChartDialog({
  chartId,
  onClose,
}: {
  chartId: string | null;
  onClose: () => void;
}) {
  const chart = getAccountingChart(chartId ?? undefined);

  return (
    <Dialog open={Boolean(chart)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="section-chart-dialog">
        {chart && (
          <>
            <DialogHeader className="section-chart-header">
              <div className="section-chart-meta">
                <span className="section-badge">{chart.badge}</span>
              </div>
              <DialogTitle className="section-chart-title">{chart.title}</DialogTitle>
              <DialogDescription className="section-chart-sub">{chart.subtitle}</DialogDescription>
            </DialogHeader>

            <div className="section-chart-body">
              <div className="hinglish-statement">
                <span className="hinglish-label">Quick recall (Hinglish)</span>
                <p className="hinglish-provision">
                  <MathInline text={chart.hinglishNote} />
                </p>
              </div>

              {chart.diagramId && <AccountingVisualDiagram diagramId={chart.diagramId} compact />}

              {chart.tables.map((tbl) => (
                <section className="chart-table-section" key={tbl.heading}>
                  <h3 className="chart-table-heading">{tbl.heading}</h3>
                  {tbl.sub && (
                    <p className="chart-table-sub">
                      <MathInline text={tbl.sub} />
                    </p>
                  )}
                  <div
                    className="chart-table-scroll"
                    role="region"
                    aria-label={tbl.heading}
                    tabIndex={0}
                  >
                    <table className="chart-modal-table">
                      <thead>
                        <tr>
                          {tbl.headers.map((h) => (
                            <th scope="col" key={h}>
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {tbl.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className={cIdx === 0 ? "chart-col-lead" : undefined}>
                                <MathInline text={cell} />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              ))}

              {chart.highlights && chart.highlights.length > 0 && (
                <div className="exception-statement">
                  <span className="exception-label">Key exam points &amp; exceptions</span>
                  <ul className="exception-list">
                    {chart.highlights.map((pt, idx) => (
                      <li key={idx}>
                        <MathInline text={pt} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
