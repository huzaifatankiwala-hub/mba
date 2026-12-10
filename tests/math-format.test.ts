import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  formatInlineMathSegments,
  parseMathExpr,
  splitFormulaLines,
  type MathNode,
} from "../src/lib/math-format";

function flattenTextNodes(nodes: MathNode[]): string[] {
  const out: string[] = [];
  for (const node of nodes) {
    if (node.type === "text" || node.type === "var" || node.type === "overbar") {
      out.push(node.type === "overbar" ? node.base : node.value);
    } else if (node.type === "sup" || node.type === "sub") {
      out.push(...flattenTextNodes(node.children));
    } else if (node.type === "sqrt") {
      out.push(...flattenTextNodes(node.inner));
    } else if (node.type === "frac") {
      out.push(...flattenTextNodes(node.num), ...flattenTextNodes(node.den));
    }
  }
  return out;
}

describe("Textbook Math Formatter & Parser", () => {
  it("splits multi-formula lines on spaced pipes without breaking P(A|B) or |x|", () => {
    const lines = splitFormulaLines(
      "Conditional Prob: P(A|B) = P(A∩B) / P(B)  |  Modulus Rule: |x| ≤ a ⇔ −a ≤ x ≤ a",
    );
    assert.equal(lines.length, 2);
    assert.equal(lines[0].label, "Conditional Prob");
    assert.equal(lines[0].expr, "P(A|B) = P(A∩B) / P(B)");
    assert.equal(lines[1].label, "Modulus Rule");
    assert.equal(lines[1].expr, "|x| ≤ a ⇔ −a ≤ x ≤ a");
  });

  it("parses stacked fractions, powers, and subscripts cleanly with zero raw ^ or _", () => {
    const nodes = parseMathExpr("A = P · (1 + r/m)^(m·t)");
    const flat = flattenTextNodes(nodes).join("");
    assert.ok(!flat.includes("^"), `Unexpected raw ^ in "${flat}"`);
    assert.ok(!flat.includes("_"), `Unexpected raw _ in "${flat}"`);
    assert.ok(nodes.some((n) => n.type === "sup"));

    const fracNodes = parseMathExpr("FV_reg = A · [(1+i)ⁿ − 1] / i");
    assert.ok(fracNodes.some((n) => n.type === "sub"));
    assert.ok(fracNodes.some((n) => n.type === "frac"));
    const fracFlat = flattenTextNodes(fracNodes).join("");
    assert.ok(!fracFlat.includes("_"), `Unexpected raw _ in "${fracFlat}"`);
  });

  it("parses square roots, overbars, and combinations into proper AST nodes", () => {
    const sdNodes = parseMathExpr("σ = √(∑x²/n − x̄²)");
    const sqrtNode = sdNodes.find((n) => n.type === "sqrt");
    assert.ok(sqrtNode && sqrtNode.type === "sqrt");
    assert.ok(sqrtNode.inner.some((n) => n.type === "frac"));
    assert.ok(sqrtNode.inner.some((n) => n.type === "overbar" && n.base === "x"));

    const combNodes = parseMathExpr("ⁿCᵣ");
    assert.equal(combNodes[0]?.type, "sup");
    assert.equal(combNodes[1]?.type, "text");
    assert.equal(combNodes[2]?.type, "sub");
  });

  it("formats inline math tokens inside Hinglish prose without breaking normal text", () => {
    const segs = formatInlineMathSegments("Agar b_yx = −0.8 aur x̄₁₂ = 20 ho toh ⁿCᵣ = (1+i)⁻ⁿ");
    assert.ok(segs.some((s) => s.type === "math"));
    const mathFlats = segs
      .filter((s) => s.type === "math")
      .flatMap((s) => flattenTextNodes(s.nodes))
      .join(" ");
    assert.ok(!mathFlats.includes("_"));
    assert.ok(!mathFlats.includes("^"));
  });

  it("handles nested parenthesized powers, definite integral bounds, and overbar characteristics", () => {
    const segs = formatInlineMathSegments(
      "If ¹⁵C_(r + 3) = ¹⁵C_r, ∫₀^(x₀) P(x) dx and log(0.0025) = 3̄.3979",
    );
    const mathSegs = segs.filter((s) => s.type === "math");
    assert.ok(mathSegs.length >= 3);
    const allNodes = mathSegs.flatMap((s) => s.nodes);
    assert.ok(allNodes.some((n) => n.type === "sub"));
    assert.ok(allNodes.some((n) => n.type === "sup"));
    assert.ok(allNodes.some((n) => n.type === "overbar" && n.base === "3"));
    const flat = flattenTextNodes(allNodes).join("");
    assert.ok(!flat.includes("_"));
    assert.ok(!flat.includes("^"));
  });

  it("keeps decimal bases and parenthesized groups intact in inline math tokens", () => {
    const segs = formatInlineMathSegments(
      "Find (1.08)^6 and Diff = 10,000 × (0.1)² with factor (1 + i)ⁿ and 1.08^6",
    );
    const mathSegs = segs.filter((s) => s.type === "math");
    assert.equal(mathSegs.length, 4);
    assert.equal(flattenTextNodes(mathSegs[0].nodes).join(""), "(1.08)6");
    assert.equal(flattenTextNodes(mathSegs[1].nodes).join(""), "(0.1)2");
    assert.equal(flattenTextNodes(mathSegs[2].nodes).join(""), "(1 + i)n");
    assert.equal(flattenTextNodes(mathSegs[3].nodes).join(""), "1.086");
  });
});
