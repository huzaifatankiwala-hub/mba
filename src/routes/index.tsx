import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpenText,
  BookmarkCheck,
  Calculator,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  ClipboardList,
  Clock,
  Eye,
  EyeOff,
  GitCompare,
  Image as ImageIcon,
  Landmark,
  Lightbulb,
  MessageCircle,
  RotateCcw,
  Scale,
  Search,
  Send,
  ShieldAlert,
  Sparkles,
  TableProperties,
  UsersRound,
  XCircle,
  Zap,
} from "lucide-react";
import { AccountingFormatView } from "@/components/AccountingFormatView";
import { AccountingVisualDiagram } from "@/components/AccountingVisualDiagram";
import { BasicCalculatorDialog } from "@/components/BasicCalculatorDialog";
import { MathInline } from "@/components/MathDisplay";
import { SectionChartDialog } from "@/components/SectionChartDialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getAccountingDiagramMeta } from "@/data/accounting-diagram-specs";
import type {
  ChapterWorkingNotesBlueprint,
  ConfusingPair,
  FormatNote,
  RuleShortcutNote,
  SolvedPracticalNote,
  StudyView,
  TheoryNote,
} from "@/data/accounting-types";
import { mbaExamCards, mbaScope } from "@/data/mba/mba-common";
import { studyChapters, studyGroups } from "@/data/study-chapters";
import {
  countExamples,
  countFormats,
  countRules,
  countTheory,
  matchesStudyItem,
} from "@/lib/study-utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Accountancy ka Notebook · MBA Accounting for Managers" },
      {
        name: "description",
        content:
          "Complete MBA Accounting for Managers handwritten notebook (Modules I–III & Recent Developments): Schedule III, Ratios, Fund Flow, AS 3 Cash Flow (Direct & Indirect), Cost Sheet, CVP/Break-Even, Budgets/ZBB, Standard Costing Variances, Responsibility & Inflation Accounting, Transfer Pricing & SCBA.",
      },
      {
        property: "og:title",
        content: "Accountancy ka Notebook · MBA Accounting for Managers",
      },
      {
        property: "og:description",
        content:
          "Handwritten MBA Accounting for Managers formats, Working Notes blueprints, flowcharts, Farak Samjho, theory & solved practical problems.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const firstChapter = studyChapters[0];
  const [activeId, setActiveId] = useState(firstChapter?.id ?? "");
  const [viewIndex, setViewIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeChartId, setActiveChartId] = useState<string | null>(null);
  const [calcOpen, setCalcOpen] = useState(false);
  const [calcHint, setCalcHint] = useState<string | null>(null);
  const [showDiagram, setShowDiagram] = useState(true);
  const [diagramIndex, setDiagramIndex] = useState(0);

  const chapter = studyChapters.find((c) => c.id === activeId) ?? firstChapter;
  const view = chapter?.views[viewIndex] ?? chapter?.views[0];
  const query = searchQuery.trim().toLocaleLowerCase();
  const filtered = useMemo(
    () =>
      view
        ? ({
            ...view,
            items: (view.items as unknown[]).filter((i) => matchesStudyItem(i, query)),
          } as StudyView)
        : undefined,
    [view, query],
  );

  if (!chapter || !view || !filtered) {
    return (
      <main className="study-app min-h-screen bg-background text-foreground">
        Study material is unavailable.
      </main>
    );
  }

  const choose = (id: string) => {
    setActiveId(id);
    setViewIndex(0);
    setDiagramIndex(0);
    setSearchQuery("");
    setMobileMenuOpen(false);
  };

  const openCalcWithHint = (hint?: string) => {
    setCalcHint(hint ?? null);
    setCalcOpen(true);
  };

  const formatCount = countFormats(chapter);
  const ruleCount = countRules(chapter);
  const theoryCount = countTheory(chapter);
  const exampleCount = countExamples(chapter);
  const activeDiagrams = chapter.diagramIds?.length
    ? chapter.diagramIds
    : chapter.diagramId
      ? [chapter.diagramId]
      : [];
  const currentDiagramId = activeDiagrams[diagramIndex] ?? activeDiagrams[0];

  return (
    <div className="study-app min-h-screen bg-background text-foreground">
      <header className="study-topbar border-b border-border bg-card">
        <a className="study-brand" href="#top" aria-label="Accountancy notes home">
          <span className="study-brand-mark" aria-hidden="true">
            <Scale size={19} />
          </span>
          <span className="study-brand-name">Accountancy ka Notebook</span>
        </a>
        <div className="study-topbar-meta">
          <span className="exam-chip">
            <Sparkles size={14} /> MBA · Accounting for Managers (Modules I–III + Recent Dev.)
          </span>
          <span className="topbar-divider" aria-hidden="true" />
          <button type="button" className="calc-topbar-btn" onClick={() => openCalcWithHint()}>
            <Calculator size={15} /> 12-Digit Calc Pad
          </button>
          <span className="topbar-divider" aria-hidden="true" />
          <a
            className="source-inline-link"
            href={mbaScope.portalUrl}
            target="_blank"
            rel="noreferrer"
          >
            <BookOpenText size={15} /> Reference Portal
          </a>
        </div>
      </header>

      <main id="top" className="study-layout">
        <aside className="chapter-sidebar" aria-label="Chapter navigation">
          <div className="sidebar-title">
            MBA Syllabus <span>{studyChapters.length} units</span>
          </div>
          <div className="chapter-groups">
            {studyGroups.map((group) => (
              <section className="chapter-group" key={group.id}>
                <div className="module-label">
                  {group.label}
                  <span>{group.sub}</span>
                </div>
                <nav className="chapter-nav">
                  {studyChapters
                    .filter((c) => c.group === group.id)
                    .map((c) => (
                      <button
                        key={c.id}
                        className={`chapter-nav-item ${chapter.id === c.id ? "is-active" : ""}`}
                        onClick={() => choose(c.id)}
                        aria-current={chapter.id === c.id ? "page" : undefined}
                      >
                        <span className="chapter-nav-number">{c.badge}</span>
                        <span className="chapter-nav-name">{c.title}</span>
                        {chapter.id === c.id && (
                          <ChevronRight size={15} className="chapter-nav-chevron" />
                        )}
                      </button>
                    ))}
                </nav>
              </section>
            ))}
          </div>
          <div className="sidebar-source-note">
            <span className="sidebar-note-icon">
              <BookmarkCheck size={16} />
            </span>
            <div>
              <strong>MBA Accounting for Managers</strong>
              <p>Module I–III + Recent Developments</p>
            </div>
          </div>
        </aside>

        <section className="study-content">
          <div className="mobile-chapter-select">
            <Button
              variant="outline"
              className="mobile-chapter-button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-expanded={mobileMenuOpen}
            >
              <span>
                {chapter.badge} · {chapter.title}
              </span>
              <ChevronRight size={16} className={mobileMenuOpen ? "rotate-90" : "rotate-0"} />
            </Button>
            {mobileMenuOpen && (
              <div className="mobile-chapter-menu">
                {studyGroups.map((group) => (
                  <div key={group.id}>
                    <div className="mobile-group-label">{group.label}</div>
                    {studyChapters
                      .filter((c) => c.group === group.id)
                      .map((c) => (
                        <button
                          key={c.id}
                          className="mobile-chapter-option"
                          onClick={() => choose(c.id)}
                        >
                          {c.badge} <span>{c.title}</span>
                        </button>
                      ))}
                  </div>
                ))}
              </div>
            )}
          </div>

          <section className="study-intro">
            <div className="eyebrow">
              <span>{chapter.moduleLabel.toUpperCase()}</span>
            </div>
            <div className="study-intro-row">
              <div>
                <p className="intro-handwritten">
                  basic se format, Dr/Cr logic &amp; practical hal&nbsp;✍
                </p>
                <h1>{chapter.title}</h1>
                <p className="intro-subtitle">
                  Format kaise aaya, kaise bana, kyu Debit / kyu Credit karte hain — Flowcharts,
                  Farak Samjho, Theory &amp; Solved Practical Problems ke saath.
                </p>
              </div>
              <div className="chapter-number-display" aria-label={`Chapter ${chapter.badge}`}>
                <span>CHAPTER</span>
                <strong>{chapter.badge}</strong>
              </div>
            </div>
            <div className="chapter-summary-strip">
              <div className="summary-item">
                <Landmark size={16} />
                <span>Weightage: {chapter.marksWeightage}</span>
              </div>
              {formatCount > 0 && (
                <>
                  <span className="summary-separator" aria-hidden="true" />
                  <div className="summary-item">
                    <TableProperties size={16} />
                    <span>
                      {formatCount} {formatCount === 1 ? "format" : "formats"}
                    </span>
                  </div>
                </>
              )}
              {ruleCount > 0 && (
                <>
                  <span className="summary-separator" aria-hidden="true" />
                  <div className="summary-item">
                    <Zap size={16} />
                    <span>
                      {ruleCount} {ruleCount === 1 ? "working rule" : "working rules"}
                    </span>
                  </div>
                </>
              )}
              {theoryCount > 0 && (
                <>
                  <span className="summary-separator" aria-hidden="true" />
                  <div className="summary-item">
                    <BookOpenText size={16} />
                    <span>
                      {theoryCount} {theoryCount === 1 ? "theory topic" : "theory topics"}
                    </span>
                  </div>
                </>
              )}
              {exampleCount > 0 && (
                <>
                  <span className="summary-separator" aria-hidden="true" />
                  <div className="summary-item">
                    <CircleHelp size={16} />
                    <span>
                      {exampleCount} {exampleCount === 1 ? "solved problem" : "solved problems"}
                    </span>
                  </div>
                </>
              )}
              {activeDiagrams.length > 0 && (
                <>
                  <span className="summary-separator" aria-hidden="true" />
                  <div className="summary-item">
                    <ImageIcon size={16} />
                    <span>
                      {activeDiagrams.length}{" "}
                      {activeDiagrams.length > 1 ? "Flowcharts" : "Flowchart"}
                    </span>
                  </div>
                </>
              )}
            </div>
          </section>

          <section className="update-band" aria-label="Chapter exam scope and calculator tip">
            <div className="update-band-icon">
              <CalendarDays size={18} />
            </div>
            <div className="update-band-copy">
              <strong>MBA Accounting for Managers Syllabus Coverage (Modules I–III)</strong>
              <p>{chapter.updateNote}</p>
            </div>
            <button
              type="button"
              className="update-band-link update-band-btn"
              onClick={() => openCalcWithHint()}
            >
              <span>Working Note Calc</span>
              <Calculator size={16} />
            </button>
          </section>

          {currentDiagramId && (
            <section className="visual-guide-wrap" aria-label="Visual concept flowchart">
              <div className="visual-guide-toolbar">
                <div className="visual-guide-heading">
                  <ImageIcon size={16} aria-hidden="true" />
                  <span>
                    Flowchart se Samjho · {activeDiagrams.length} Visual{" "}
                    {activeDiagrams.length > 1 ? "Flowcharts" : "Flowchart"}
                  </span>
                </div>
                <div className="visual-guide-controls">
                  {activeDiagrams.length > 1 && (
                    <div
                      className="visual-guide-switcher"
                      role="tablist"
                      aria-label="Select flowchart"
                    >
                      {activeDiagrams.map((dId, idx) => {
                        const meta = getAccountingDiagramMeta(dId);
                        return (
                          <button
                            key={dId}
                            type="button"
                            role="tab"
                            aria-selected={idx === diagramIndex}
                            className={`visual-switch-btn${idx === diagramIndex ? " is-active" : ""}`}
                            onClick={() => {
                              setDiagramIndex(idx);
                              setShowDiagram(true);
                            }}
                          >
                            {idx + 1}. {meta?.shortLabel ?? `Flowchart ${idx + 1}`}
                          </button>
                        );
                      })}
                    </div>
                  )}
                  <button
                    type="button"
                    className="visual-guide-toggle"
                    onClick={() => setShowDiagram((s) => !s)}
                    aria-expanded={showDiagram}
                  >
                    <span>{showDiagram ? "Hide Flowchart" : "Show Flowchart"}</span>
                    <ChevronDown size={15} className={showDiagram ? "rotate-180" : "rotate-0"} />
                  </button>
                </div>
              </div>
              {showDiagram && <AccountingVisualDiagram diagramId={currentDiagramId} />}
            </section>
          )}

          <section className="notes-workspace" aria-label="Chapter revision notes">
            <div className="notes-toolbar">
              <div className="notes-tabs" role="tablist" aria-label="Notes type">
                {chapter.views.map((v, i) => (
                  <Button
                    key={v.label}
                    variant={i === viewIndex ? "secondary" : "ghost"}
                    className="notes-tab"
                    role="tab"
                    aria-selected={i === viewIndex}
                    onClick={() => setViewIndex(i)}
                  >
                    {v.kind === "formats" ? (
                      <TableProperties size={15} />
                    ) : v.kind === "rules" ? (
                      <Zap size={15} />
                    ) : v.kind === "pairs" ? (
                      <GitCompare size={15} />
                    ) : v.kind === "examples" ? (
                      <CircleHelp size={15} />
                    ) : (
                      <BookOpenText size={15} />
                    )}
                    {v.label} <span>{v.items.length}</span>
                  </Button>
                ))}
              </div>
              <label className="notes-search">
                <Search size={16} aria-hidden="true" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Entry, Dr/Cr, rule, term…"
                  aria-label="Search within this tab"
                />
                {searchQuery && (
                  <button
                    className="clear-search"
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                  >
                    ×
                  </button>
                )}
              </label>
            </div>

            {filtered.items.length === 0 ? (
              <div className="empty-doctrine">
                <CircleHelp size={22} />
                <p>
                  {query ? `“${searchQuery}” ka match nahin mila.` : "Is tab mein abhi kuch nahin."}
                </p>
              </div>
            ) : (
              <ViewBody
                view={filtered}
                workingNotesBlueprint={chapter.workingNotesBlueprint}
                onOpenChart={setActiveChartId}
                onOpenCalc={openCalcWithHint}
              />
            )}
          </section>

          <section className="community-section" id="community" aria-labelledby="community-title">
            <div className="community-heading">
              <div>
                <div className="eyebrow">SAATH PADHEIN</div>
                <h2 id="community-title">Study Notes &amp; Quick Revisions</h2>
              </div>
              <p>MBA Accounting for Managers revision notes aur updates ke liye jud jao.</p>
            </div>
            <div className="community-links">
              <a
                className="community-link"
                href="https://whatsapp.com/channel/0029VbCBJef5a24BdIEYG63x"
                target="_blank"
                rel="noreferrer"
              >
                <span className="community-link-icon whatsapp">
                  <MessageCircle size={19} />
                </span>
                <span>
                  <strong>WhatsApp Channel</strong>
                  <small>MBA Accounting Updates &amp; Notes</small>
                </span>
                <ArrowRight size={17} />
              </a>
              <a
                className="community-link"
                href="https://t.me/CAFoundationNotesEmpire"
                target="_blank"
                rel="noreferrer"
              >
                <span className="community-link-icon telegram">
                  <Send size={18} />
                </span>
                <span>
                  <strong>Telegram Channel</strong>
                  <small>MBA Accounting Notes Archive</small>
                </span>
                <ArrowRight size={17} />
              </a>
              <a
                className="community-link"
                href="https://t.me/CAFNDSTUDYHUB"
                target="_blank"
                rel="noreferrer"
              >
                <span className="community-link-icon group">
                  <UsersRound size={18} />
                </span>
                <span>
                  <strong>Telegram Group</strong>
                  <small>MBA Finance Study Hub</small>
                </span>
                <ArrowRight size={17} />
              </a>
            </div>
          </section>

          <section className="amendment-summary">
            <div className="amendment-summary-heading">
              <div>
                <div className="eyebrow">HIGH-YIELD BLUEPRINT</div>
                <h2>MBA Modules I–III Strategy &amp; Topic Cards</h2>
              </div>
              <a href={mbaScope.portalUrl} target="_blank" rel="noreferrer">
                Reference Portal <ArrowRight size={15} />
              </a>
            </div>
            <div className="amendment-summary-list">
              {mbaExamCards.map((item) => (
                <article className="amendment-item" key={item.chapter}>
                  <span className="amendment-item-mark">
                    <Check size={15} />
                  </span>
                  <div>
                    <span className="amendment-item-chapter">{item.chapter}</span>
                    <h3>{item.label}</h3>
                    <p>{item.detail}</p>
                  </div>
                  <a
                    href={item.source}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open official source for ${item.label}`}
                  >
                    <ArrowRight size={16} />
                  </a>
                </article>
              ))}
            </div>
          </section>

          <footer className="study-footer">
            <div className="footer-source-icon">
              <ShieldAlert size={17} />
            </div>
            <div>
              <strong>
                Working Notes &amp; Format Clarity Companion — Write neat accounts daily.
              </strong>
              <p>
                {mbaScope.examPattern}. {mbaScope.calculatorRule}
              </p>
            </div>
            <div className="footer-actions">
              <a href={chapter.sourceUrl} target="_blank" rel="noreferrer">
                Portal · {chapter.badge} <ArrowRight size={14} />
              </a>
            </div>
          </footer>
        </section>
      </main>

      <SectionChartDialog chartId={activeChartId} onClose={() => setActiveChartId(null)} />
      <BasicCalculatorDialog open={calcOpen} onOpenChange={setCalcOpen} initialHint={calcHint} />
    </div>
  );
}

function ViewBody({
  view,
  workingNotesBlueprint,
  onOpenChart,
  onOpenCalc,
}: {
  view: StudyView;
  workingNotesBlueprint?: ChapterWorkingNotesBlueprint;
  onOpenChart: (chartId: string) => void;
  onOpenCalc: (hint?: string) => void;
}) {
  switch (view.kind) {
    case "formats":
      return (
        <FormatSheetTable
          items={view.items}
          workingNotesBlueprint={workingNotesBlueprint}
          onOpenChart={onOpenChart}
          onOpenCalc={onOpenCalc}
        />
      );
    case "rules":
      return (
        <WorkingRulesList items={view.items} onOpenChart={onOpenChart} onOpenCalc={onOpenCalc} />
      );
    case "theory":
      return <TheoryList items={view.items} onOpenChart={onOpenChart} />;
    case "pairs":
      return <PairList items={view.items} />;
    case "examples":
      return <ExamplesList items={view.items} onOpenCalc={onOpenCalc} />;
  }
}

function ChartTrigger({
  chartId,
  onOpen,
  inline = false,
}: {
  chartId: string;
  onOpen: (id: string) => void;
  inline?: boolean;
}) {
  return (
    <button
      type="button"
      className={`chart-link-btn${inline ? " is-inline" : ""}`}
      onClick={() => onOpen(chartId)}
    >
      <TableProperties size={12} aria-hidden="true" />
      <span>Chart dekhein</span>
    </button>
  );
}

function Caption({ hand, title, sub }: { hand?: string; title: string; sub: string }) {
  return (
    <div className="table-caption-row">
      <div>
        {hand && <p className="intro-handwritten">{hand}</p>}
        <h2>{title}</h2>
        <p>{sub}</p>
      </div>
    </div>
  );
}

function RichStudyText({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
          return (
            <code key={idx} className="inline-calc-code">
              {part.slice(1, -1)}
            </code>
          );
        }
        if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
          return <strong key={idx}>{part.slice(2, -2)}</strong>;
        }
        return <MathInline key={idx} text={part} />;
      })}
    </>
  );
}

function FormatSheetTable({
  items,
  workingNotesBlueprint,
  onOpenChart,
  onOpenCalc,
}: {
  items: FormatNote[];
  workingNotesBlueprint?: ChapterWorkingNotesBlueprint;
  onOpenChart: (chartId: string) => void;
  onOpenCalc: (hint?: string) => void;
}) {
  return (
    <div className="doctrine-view">
      <Caption
        hand="haath se likhe khate & formats ✍"
        title="Accounting Formats, Kyu Dr / Kyu Cr Logic, Origin & Working Notes Guide"
        sub="Har format table kaise bana, 'To' aur 'By' kyu likhte hain, Working Notes kaise dikhana hai aur ICAI step-marks kaise deta hai."
      />

      {workingNotesBlueprint && (
        <section className="chapter-wn-blueprint" aria-label={workingNotesBlueprint.title}>
          <div className="wn-blueprint-head">
            <div>
              <h3>{workingNotesBlueprint.title}</h3>
              <p>
                <RichStudyText text={workingNotesBlueprint.subtitle} />
              </p>
            </div>
            <span className="acct-format-kind-tag">ICAI WORKING NOTES MASTER</span>
          </div>
          <div className="wn-blueprint-grid">
            {workingNotesBlueprint.items.map((wn) => (
              <div className="wn-blueprint-card" key={`${wn.wnLabel}-${wn.topic}`}>
                <div className="wn-card-top">
                  <span className="wn-badge">{wn.wnLabel}</span>
                  <h4>{wn.topic}</h4>
                </div>
                <p>
                  <RichStudyText text={wn.howToMake} />
                </p>
                <div className="wn-pref">
                  <strong>ICAI Examiner Preference:</strong>{" "}
                  <RichStudyText text={wn.icaiPreference} />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="formula-notebook-grid">
        {items.map((f, idx) => (
          <article className="formula-note-card" key={f.id}>
            <div className="formula-note-head">
              <div className="formula-note-meta">
                <span className="formula-note-index">#{String(idx + 1).padStart(2, "0")}</span>
                <span className="section-badge">{f.topic}</span>
                <h3>{f.name}</h3>
              </div>
              <div className="doctrine-title-actions">
                {f.calcCue && (
                  <button
                    type="button"
                    className="chart-link-btn is-inline"
                    onClick={() => onOpenCalc(f.calcCue)}
                  >
                    <Calculator size={12} aria-hidden="true" />
                    <span>Try Calc</span>
                  </button>
                )}
                {f.chartId && <ChartTrigger chartId={f.chartId} onOpen={onOpenChart} inline />}
              </div>
            </div>

            <AccountingFormatView spec={f.formatSpec} />

            {f.decoders.length > 0 && (
              <section className="symbol-decoder" aria-label="Dr/Cr and Format Decoder">
                <div className="symbol-decoder-head">
                  <span>Dr / Cr &amp; Format Decoder · Kyu Debit, Kyu Credit &amp; Kaise Aaya</span>
                </div>
                <div className="symbol-decoder-grid">
                  {f.decoders.map((d) => (
                    <div className="symbol-row" key={d.symbolOrLine}>
                      <div className="symbol-row-top">
                        <span className={`decoder-side-badge is-${d.side.toLowerCase()}`}>
                          {d.side}
                        </span>
                        <span className="symbol-badge">{d.symbolOrLine}</span>
                        <span className="symbol-fullform">{d.fullTitle}</span>
                      </div>
                      <p className="symbol-meaning">
                        <RichStudyText text={d.meaning} />
                      </p>
                      <p className="symbol-derived">
                        <strong>Kyu Dr / Cr?</strong> <RichStudyText text={d.whyDrOrCr} />
                      </p>
                      <p className="symbol-derived">
                        <strong>Kaise aaya / Rule:</strong> <RichStudyText text={d.howDerived} />
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <div className="formula-body-grid">
              <div className="formula-logic-block">
                <span className="formula-block-label">
                  Format Kaise Aaya &amp; Kaise Bana (Origin)
                </span>
                <p>
                  <RichStudyText text={f.hinglishOrigin} />
                </p>
                <div className="formula-when-box">
                  <strong>Kab Banayein:</strong> <RichStudyText text={f.whenToUse} />
                </div>
              </div>

              <div className="formula-solved-block">
                <span className="formula-block-label">Practical Numerical Illustration</span>
                <p>
                  <RichStudyText text={f.workedExample} />
                </p>
                {f.calcCue && (
                  <div className="calc-cue-box">
                    <Calculator size={13} aria-hidden="true" />
                    <span>
                      <RichStudyText text={f.calcCue} />
                    </span>
                  </div>
                )}
              </div>
            </div>

            {f.workingNotesGuide && (
              <div className="working-notes-guide-box">
                <div className="working-notes-guide-head">
                  <ClipboardList size={15} aria-hidden="true" />
                  <span>{f.workingNotesGuide.title}</span>
                </div>
                <ol className="working-notes-guide-list">
                  {f.workingNotesGuide.steps.map((step, sIdx) => (
                    <li key={sIdx}>
                      <RichStudyText text={step} />
                    </li>
                  ))}
                </ol>
                <div className="working-notes-guide-tip">
                  <strong>ICAI Step-Marks Rule:</strong>{" "}
                  <RichStudyText text={f.workingNotesGuide.icaiTip} />
                </div>
              </div>
            )}

            {f.examTrap && (
              <div className="formula-trap-box">
                <ShieldAlert size={14} aria-hidden="true" />
                <span>
                  <strong>Exam Trap:</strong> <RichStudyText text={f.examTrap} />
                </span>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

function WorkingRulesList({
  items,
  onOpenChart,
  onOpenCalc,
}: {
  items: RuleShortcutNote[];
  onOpenChart: (chartId: string) => void;
  onOpenCalc: (hint?: string) => void;
}) {
  return (
    <div className="doctrine-view">
      <Caption
        hand="golden rules + working note hacks ✍"
        title="Working Rules, Golden Shortcuts & Step-by-Step Practical Logic"
        sub="Har topic ko step-by-step solve karne ka sabse aasaan tareeqa aur common galtiyon se bachav."
      />

      <div className="tricks-grid">
        {items.map((t) => (
          <article className="trick-card" key={t.id}>
            <div className="trick-card-head">
              <div>
                <div className="trick-meta-line">
                  <span
                    className={`trick-mode-badge ${
                      t.mode === "golden-rule"
                        ? "mode-mental"
                        : t.mode === "calc-trick"
                          ? "mode-calculator"
                          : "mode-option-hack"
                    }`}
                  >
                    {t.mode === "golden-rule"
                      ? "GOLDEN RULE"
                      : t.mode === "calc-trick"
                        ? "CALC SHORTCUT"
                        : "WORKING RULE"}
                  </span>
                  <span className="trick-time-saved">
                    <Clock size={12} aria-hidden="true" /> {t.timeSaved}
                  </span>
                </div>
                <h3>{t.title}</h3>
                <p className="trick-problem-type">
                  <RichStudyText text={t.problemType} />
                </p>
              </div>
              <div className="doctrine-title-actions">
                {t.calcHint && (
                  <button
                    type="button"
                    className="chart-link-btn is-inline"
                    onClick={() => onOpenCalc(t.calcHint)}
                  >
                    <Calculator size={12} aria-hidden="true" />
                    <span>Try in Calc</span>
                  </button>
                )}
                {t.chartId && <ChartTrigger chartId={t.chartId} onOpen={onOpenChart} inline />}
              </div>
            </div>

            <div className="keycap-row" aria-label="Rule sequence">
              {t.ruleChain.map((step, idx) => (
                <span key={`${t.id}-r-${idx}`} className="keycap-wrap">
                  <span className="rule-chain-pill">{step}</span>
                  {idx < t.ruleChain.length - 1 && (
                    <span className="keycap-arrow" aria-hidden="true">
                      →
                    </span>
                  )}
                </span>
              ))}
            </div>

            <ol className="trick-steps">
              {t.stepByStep.map((step, i) => (
                <li key={i}>
                  <RichStudyText text={step} />
                </li>
              ))}
            </ol>

            <div className="trick-example-box">
              <strong>Worked Illustration:</strong> <RichStudyText text={t.workedExample} />
            </div>

            {t.pitfallWarning && (
              <div className="trick-pitfall">
                <ShieldAlert size={14} aria-hidden="true" />
                <span>
                  <strong>Exam Warning:</strong> <RichStudyText text={t.pitfallWarning} />
                </span>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

function TheoryList({
  items,
  onOpenChart,
}: {
  items: TheoryNote[];
  onOpenChart: (chartId: string) => void;
}) {
  return (
    <div className="doctrine-view">
      <Caption
        hand="Q1 True/False + poori theory ✍"
        title="Complete Theory, ICAI Definitions, Accounting Standards & True/False Traps"
        sub="Exam mein Q1 (12 marks True/False with reason) aur short theory notes ke liye exact English keywords + Hinglish clarity."
      />

      <div className="doctrine-list">
        {items.map((th) => (
          <article className="doctrine-entry" key={th.id}>
            <div className="doctrine-icon">
              <Lightbulb size={18} />
            </div>
            <div className="doctrine-body">
              <div className="doctrine-title-row">
                <h3>{th.topic}</h3>
                <div className="doctrine-title-actions">
                  {th.chartId && <ChartTrigger chartId={th.chartId} onOpen={onOpenChart} inline />}
                  <span className="concept-tag">THEORY</span>
                </div>
              </div>

              <div className="english-exception-grid" style={{ marginTop: 10 }}>
                <div className="hinglish-statement">
                  <span className="hinglish-label">Hinglish Explanation</span>
                  <p className="hinglish-provision">
                    <RichStudyText text={th.hinglishExplanation} />
                  </p>
                </div>
                <div className="english-statement">
                  <span className="english-label">ICAI Definition &amp; Key Statement</span>
                  <p className="english-provision">
                    <HighlightedText text={th.englishDefinition} keywords={th.keywords} />
                  </p>
                </div>
              </div>

              {th.propertiesOrRules.length > 0 && (
                <ul className="subsection-list" style={{ marginTop: 10 }}>
                  {th.propertiesOrRules.map((rule) => (
                    <li key={rule.label}>
                      <span className="subsec-badge">{rule.label}</span>
                      <span className="subsec-body">
                        {rule.title && <strong>{rule.title}: </strong>}
                        <RichStudyText text={rule.text} />
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              {th.exceptionsOrTraps && th.exceptionsOrTraps.length > 0 && (
                <div className="exception-statement" style={{ marginTop: 10 }}>
                  <span className="exception-label">True / False Traps &amp; Exam Exceptions</span>
                  <ul className="exception-list">
                    {th.exceptionsOrTraps.map((ex, i) => (
                      <li key={i}>
                        <HighlightedText text={ex} keywords={th.exceptionKeywords ?? []} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="exam-cue">
                <Check size={15} />
                <span>
                  <strong>Example:</strong> <RichStudyText text={th.example} />
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function PairList({ items }: { items: ConfusingPair[] }) {
  return (
    <div className="doctrine-view">
      <Caption
        hand="farak samjho · 4-5 mark direct questions ✍"
        title="Farak Samjho (Side-by-Side Accountancy Distinctions)"
        sub="ICAI exam mein aksar 'Distinguish between...' aata hai — Step 1: dono ka matlab. Step 2: kyu alag hain. Step 3: exam trap."
      />
      <div className="pair-list">
        {items.map((p) => (
          <article className="pair-card" key={p.a + p.b}>
            <div className="pair-sides">
              <div>
                <span className="pair-step">1. Pehla Concept</span>
                <h3>
                  <RichStudyText text={p.a} />
                </h3>
                <p>
                  <RichStudyText text={p.aMeans} />
                </p>
              </div>
              <span className="pair-vs">vs</span>
              <div>
                <span className="pair-step">Doosra Concept</span>
                <h3>
                  <RichStudyText text={p.b} />
                </h3>
                <p>
                  <RichStudyText text={p.bMeans} />
                </p>
              </div>
            </div>
            <div className="pair-why">
              <span className="pair-step">2. Kyu alag hain</span>
              <p>
                <RichStudyText text={p.whyDifferent} />
              </p>
            </div>
            <div className="exam-cue">
              <Check size={15} />
              <span>
                <strong>Exam tip:</strong> <RichStudyText text={p.examTip} />
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

const OPTION_LETTERS = ["A", "B", "C", "D"] as const;

function ExamplesList({
  items,
  onOpenCalc,
}: {
  items: SolvedPracticalNote[];
  onOpenCalc: (hint?: string) => void;
}) {
  const [selected, setSelected] = useState<Record<string, number>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const attemptedCount = items.filter((it) => selected[it.id] !== undefined).length;
  const correctCount = items.filter((it) => selected[it.id] === it.correctIndex).length;
  const allRevealed = items.length > 0 && items.every((it) => revealed[it.id]);

  const handleSelectOption = (exId: string, idx: number) => {
    setSelected((prev) => ({ ...prev, [exId]: idx }));
    setRevealed((prev) => ({ ...prev, [exId]: true }));
  };

  const toggleRevealOne = (exId: string) => {
    setRevealed((prev) => ({ ...prev, [exId]: !prev[exId] }));
  };

  const toggleRevealAll = () => {
    const next: Record<string, boolean> = {};
    for (const it of items) next[it.id] = !allRevealed;
    setRevealed(next);
  };

  const resetQuiz = () => {
    setSelected({});
    setRevealed({});
  };

  return (
    <div className="doctrine-view">
      <div className="examples-toolbar">
        <div className="table-caption-row" style={{ marginBottom: 0 }}>
          <div>
            <p className="intro-handwritten">solved practical problems + ICAI Q1 checks ✍</p>
            <h2>Solved Practical Examples, Working Notes &amp; True/False Practice</h2>
            <p>
              Pehle khud attempt karo, turant sahi/galat feedback, step-by-step working notes aur
              poora Journal/Ledger format solution dekho.
            </p>
          </div>
        </div>
        <div className="examples-actions-bar">
          <span className="examples-score-pill">
            Score: {correctCount}/{attemptedCount} attempted · {items.length} Problems
          </span>
          <button type="button" className="visual-guide-toggle" onClick={toggleRevealAll}>
            {allRevealed ? <EyeOff size={14} /> : <Eye size={14} />}
            <span>{allRevealed ? "Hide All Solutions" : "Reveal All Solutions"}</span>
          </button>
          {(attemptedCount > 0 || Object.values(revealed).some(Boolean)) && (
            <button type="button" className="visual-guide-toggle" onClick={resetQuiz}>
              <RotateCcw size={14} />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      <div className="examples-grid">
        {items.map((ex, idx) => {
          const picked = selected[ex.id];
          const isAnswered = picked !== undefined;
          const isCorrect = picked === ex.correctIndex;
          const isOpen = Boolean(revealed[ex.id]);
          const diffClass =
            ex.difficulty === "Basic"
              ? "is-easy"
              : ex.difficulty === "Tricky"
                ? "is-tricky"
                : "is-exam";

          return (
            <article className="example-card" key={ex.id}>
              <div className="example-card-head">
                <div className="example-meta-row">
                  <span className="section-badge">Q{idx + 1}</span>
                  <span className="example-type-pill">{ex.questionType}</span>
                  <span className="example-topic-pill">{ex.topic}</span>
                  <span className={`example-diff-badge ${diffClass}`}>{ex.difficulty}</span>
                </div>
                {isAnswered && (
                  <span className={`example-status-pill ${isCorrect ? "is-right" : "is-wrong"}`}>
                    {isCorrect ? (
                      <>
                        <CheckCircle2 size={14} /> Sahi Jawab!
                      </>
                    ) : (
                      <>
                        <XCircle size={14} /> Sahi: ({OPTION_LETTERS[ex.correctIndex]})
                      </>
                    )}
                  </span>
                )}
              </div>

              <p className="example-question">
                <RichStudyText text={ex.question} />
              </p>

              <div
                className="example-options-grid"
                role="group"
                aria-label={`Options for Q${idx + 1}`}
              >
                {ex.options.map((opt, oIdx) => {
                  const isPicked = picked === oIdx;
                  const isRightOpt = oIdx === ex.correctIndex;
                  let stateClass = "";
                  if (isAnswered) {
                    if (isPicked && isRightOpt) stateClass = " is-selected-correct";
                    else if (isPicked && !isRightOpt) stateClass = " is-selected-wrong";
                    else if (isRightOpt) stateClass = " is-reveal-correct";
                  } else if (isOpen && isRightOpt) {
                    stateClass = " is-reveal-correct";
                  }

                  return (
                    <button
                      key={`${ex.id}-opt-${oIdx}`}
                      type="button"
                      className={`example-option-btn${stateClass}`}
                      onClick={() => handleSelectOption(ex.id, oIdx)}
                    >
                      <span className="example-opt-letter">{OPTION_LETTERS[oIdx]}</span>
                      <span className="example-opt-text">
                        <RichStudyText text={opt} />
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="example-card-footer">
                <button
                  type="button"
                  className="example-explain-toggle"
                  onClick={() => toggleRevealOne(ex.id)}
                  aria-expanded={isOpen}
                >
                  {isOpen ? <EyeOff size={14} /> : <Eye size={14} />}
                  <span>
                    {isOpen
                      ? "Hide Solution & Working"
                      : ex.solutionFormat
                        ? "Show Solution, Working & Format"
                        : "Show Solution & Working"}
                  </span>
                </button>
              </div>

              {isOpen && (
                <div className="example-explanation-box">
                  <div className="example-answer-line">
                    <Check size={15} aria-hidden="true" />
                    <span>
                      <strong>Sahi Answer:</strong> ({OPTION_LETTERS[ex.correctIndex]}){" "}
                      <RichStudyText text={ex.options[ex.correctIndex] ?? ""} />
                    </span>
                  </div>

                  {ex.workingSteps.length > 0 && (
                    <div className="practical-working-box">
                      <span className="practical-working-label">Step-by-Step Working Notes</span>
                      <ol className="practical-working-list">
                        {ex.workingSteps.map((step, sIdx) => (
                          <li key={sIdx}>
                            <RichStudyText text={step} />
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {ex.solutionFormat && <AccountingFormatView spec={ex.solutionFormat} compact />}

                  <p className="example-explanation-text" style={{ marginTop: 10 }}>
                    <RichStudyText text={ex.hinglishExplanation} />
                  </p>

                  {ex.whyDrCrLogic && (
                    <div className="example-dr-cr-note">
                      <strong>Kyu Dr / Kyu Cr?</strong> <RichStudyText text={ex.whyDrCrLogic} />
                    </div>
                  )}

                  {ex.calcHint && (
                    <div className="example-calc-strip">
                      <div className="example-calc-copy">
                        <Calculator size={13} aria-hidden="true" />
                        <span>
                          <strong>Calc Check:</strong> <RichStudyText text={ex.calcHint} />
                        </span>
                      </div>
                      <button
                        type="button"
                        className="chart-link-btn is-inline"
                        onClick={() => onOpenCalc(ex.calcHint)}
                      >
                        <Calculator size={12} aria-hidden="true" />
                        <span>Try Calc</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}

function HighlightedText({ text, keywords = [] }: { text: string; keywords?: string[] }) {
  if (!keywords.length) return <>{text}</>;
  const sorted = [...new Set(keywords.filter(Boolean))].sort((a, b) => b.length - a.length);
  if (!sorted.length) return <>{text}</>;
  const escaped = sorted.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const regex = new RegExp(`(${escaped.join("|")})`, "gi");
  const parts = text.split(regex);
  return (
    <>
      {parts.map((part, idx) => {
        const isHit = sorted.some((k) => k.toLowerCase() === part.toLowerCase());
        return isHit ? (
          <mark key={idx} className="kw-red">
            {part}
          </mark>
        ) : (
          <span key={idx}>{part}</span>
        );
      })}
    </>
  );
}
