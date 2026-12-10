import type { ReactNode } from "react";
import {
  formatInlineMathSegments,
  parseMathExpr,
  splitFormulaLines,
  type MathNode,
} from "@/lib/math-format";

function renderMathNodes(nodes: MathNode[], keyPrefix: string): ReactNode[] {
  return nodes.map((node, idx) => {
    const key = `${keyPrefix}-${idx}`;
    switch (node.type) {
      case "text":
        return <span key={key}>{node.value}</span>;
      case "var":
        return (
          <var key={key} className="math-var">
            {node.value}
          </var>
        );
      case "overbar":
        return (
          <span key={key} className="math-bar">
            {node.base}
          </span>
        );
      case "sup":
        return (
          <sup key={key} className="math-sup">
            {renderMathNodes(node.children, key)}
          </sup>
        );
      case "sub":
        return (
          <sub key={key} className="math-sub">
            {renderMathNodes(node.children, key)}
          </sub>
        );
      case "sqrt":
        return (
          <span key={key} className="math-sqrt">
            <span className="math-sqrt-sign" aria-hidden="true">
              √
            </span>
            <span className="math-radicand">{renderMathNodes(node.inner, key)}</span>
          </span>
        );
      case "frac":
        return (
          <span key={key} className="math-frac">
            <span className="math-num">{renderMathNodes(node.num, `${key}-n`)}</span>
            <span className="math-den">{renderMathNodes(node.den, `${key}-d`)}</span>
          </span>
        );
    }
  });
}

export function MathDisplay({ formula }: { formula: string }) {
  const lines = splitFormulaLines(formula);

  return (
    <div className="formula-rows">
      {lines.map((line, idx) => {
        const nodes = parseMathExpr(line.expr, { allowFraction: true });
        return (
          <div className="formula-row" key={`${idx}-${line.expr.slice(0, 16)}`}>
            {line.label && <span className="formula-row-label">{line.label}</span>}
            <div className="math-expr">{renderMathNodes(nodes, `f-${idx}`)}</div>
          </div>
        );
      })}
    </div>
  );
}

export function MathInline({ text }: { text: string }) {
  const segments = formatInlineMathSegments(text);
  return (
    <>
      {segments.map((seg, idx) =>
        seg.type === "plain" ? (
          <span key={idx}>{seg.value}</span>
        ) : (
          <span key={idx} className="math-inline-token">
            {renderMathNodes(seg.nodes, `mi-${idx}`)}
          </span>
        ),
      )}
    </>
  );
}
