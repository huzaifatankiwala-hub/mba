export interface FormulaLine {
  label?: string;
  expr: string;
}

export type MathNode =
  | { type: "text"; value: string }
  | { type: "var"; value: string }
  | { type: "sup"; children: MathNode[] }
  | { type: "sub"; children: MathNode[] }
  | { type: "overbar"; base: string }
  | { type: "sqrt"; inner: MathNode[] }
  | { type: "frac"; num: MathNode[]; den: MathNode[] };

export type InlineSegment = { type: "plain"; value: string } | { type: "math"; nodes: MathNode[] };

const UNICODE_SUP_MAP: Record<string, string> = {
  "⁰": "0",
  "¹": "1",
  "²": "2",
  "³": "3",
  "⁴": "4",
  "⁵": "5",
  "⁶": "6",
  "⁷": "7",
  "⁸": "8",
  "⁹": "9",
  "⁺": "+",
  "⁻": "−",
  ⁿ: "n",
  ʳ: "r",
  ᵐ: "m",
  ˣ: "x",
  ʸ: "y",
  ᵏ: "k",
  ᵃ: "a",
  ᵇ: "b",
  ᶜ: "c",
};

const UNICODE_SUB_MAP: Record<string, string> = {
  "₀": "0",
  "₁": "1",
  "₂": "2",
  "₃": "3",
  "₄": "4",
  "₅": "5",
  "₆": "6",
  "₇": "7",
  "₈": "8",
  "₉": "9",
  ₙ: "n",
  ᵣ: "r",
  ₖ: "k",
  ₓ: "x",
  ᵧ: "y",
  ᵢ: "i",
  ₐ: "a",
  ₑ: "e",
  ₚ: "p",
};

const SUP_CHAR_SET = new Set(Object.keys(UNICODE_SUP_MAP));
const SUB_CHAR_SET = new Set(Object.keys(UNICODE_SUB_MAP));

/**
 * Splits a multi-formula string (separated by spaced ` | ` or ` || `)
 * into clean individual FormulaLine rows without breaking `P(A|B)` or `|x|`.
 */
export function splitFormulaLines(formula: string): FormulaLine[] {
  const parts = formula
    .split(/\s+\|\|?\s+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return parts.map((part) => {
    const labelMatch = part.match(/^([A-Za-z0-9][^:=]{1,42}):\s+(.+)$/);
    if (labelMatch) {
      const candidateLabel = labelMatch[1].trim();
      const rest = labelMatch[2].trim();
      const hasWords = /[A-Za-z]{2,}/.test(candidateLabel);
      const isShortRatioLike = /^[a-z]\s*$/i.test(candidateLabel);
      if (hasWords && !isShortRatioLike) {
        return { label: candidateLabel, expr: rest };
      }
    }
    return { expr: part };
  });
}

function findMatchingClose(
  src: string,
  openIdx: number,
  openChar: string,
  closeChar: string,
): number {
  let depth = 0;
  for (let i = openIdx; i < src.length; i++) {
    const ch = src[i];
    if (ch === openChar) depth++;
    else if (ch === closeChar) {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

export function stripMatchingOuterBrackets(raw: string): string {
  let s = raw.trim();
  while (s.length >= 2) {
    const first = s[0];
    const last = s[s.length - 1];
    if ((first === "(" && last === ")") || (first === "[" && last === "]")) {
      const close = findMatchingClose(s, 0, first, last);
      if (close === s.length - 1) {
        s = s.slice(1, -1).trim();
        continue;
      }
    }
    break;
  }
  return s;
}

/**
 * Splits `input` at top-level (bracket depth 0) occurrences of any delimiter
 * in `delimiters`, preserving which delimiter matched so expressions can be reconstructed cleanly.
 */
function splitTopLevel(
  input: string,
  matchAt: (s: string, idx: number) => string | null,
): Array<{ chunk: string; sep?: string }> {
  const result: Array<{ chunk: string; sep?: string }> = [];
  let depthParen = 0;
  let depthBracket = 0;
  let depthBrace = 0;
  let lastStart = 0;
  let i = 0;

  while (i < input.length) {
    const ch = input[i];
    if (ch === "(") depthParen++;
    else if (ch === ")") depthParen = Math.max(0, depthParen - 1);
    else if (ch === "[") depthBracket++;
    else if (ch === "]") depthBracket = Math.max(0, depthBracket - 1);
    else if (ch === "{") depthBrace++;
    else if (ch === "}") depthBrace = Math.max(0, depthBrace - 1);

    if (depthParen === 0 && depthBracket === 0 && depthBrace === 0) {
      const sep = matchAt(input, i);
      if (sep !== null) {
        result.push({ chunk: input.slice(lastStart, i), sep });
        i += sep.length;
        lastStart = i;
        continue;
      }
    }
    i++;
  }
  result.push({ chunk: input.slice(lastStart) });
  return result;
}

const RELATION_RE = /^(?:⇔|⇒|→|≠|≈|≤|≥|=|<|>|;|,\s+)/;
const ADD_OP_RE = /^(?:\s*[+±−]\s*|\s+×\s+|\s+·\s+|\s+ya\s+|\s+or\s+|\s+and\s+)/;

function isWordPairNonFraction(num: string, den: string): boolean {
  const n = num.trim();
  const d = den.trim();
  if (/^[+−□○]$/.test(n) || /^[+−□○]$/.test(d)) return true;
  if (/^(?:Left|Right|Centre|Outward|Male|Female|Mean|Median|Mode|Origin|Scale)$/i.test(n)) {
    return true;
  }
  if (/^(?:Left|Right|Centre|Outward|Male|Female|Mean|Median|Mode|Origin|Scale)$/i.test(d)) {
    return true;
  }
  return false;
}

function readAtomNodes(expr: string, allowFraction: boolean): MathNode[] {
  const nodes: MathNode[] = [];
  let i = 0;

  while (i < expr.length) {
    const ch = expr[i];

    // Overbar (e.g. x̄, ȳ, 3̄)
    if (i + 1 < expr.length && expr[i + 1] === "\u0304") {
      nodes.push({ type: "overbar", base: ch });
      i += 2;
      continue;
    }

    // Unicode superscript run (e.g. ⁿ⁻¹ or ² or ⁻ᵐ)
    if (SUP_CHAR_SET.has(ch)) {
      let supText = "";
      while (i < expr.length && SUP_CHAR_SET.has(expr[i])) {
        supText += UNICODE_SUP_MAP[expr[i]];
        i++;
      }
      nodes.push({ type: "sup", children: parseMathExpr(supText, { allowFraction: false }) });
      continue;
    }

    // Unicode subscript run (e.g. ₁₂ or ₙ or ᵧ)
    if (SUB_CHAR_SET.has(ch)) {
      let subText = "";
      while (i < expr.length && SUB_CHAR_SET.has(expr[i])) {
        subText += UNICODE_SUB_MAP[expr[i]];
        i++;
      }
      nodes.push({ type: "sub", children: parseMathExpr(subText, { allowFraction: false }) });
      continue;
    }

    // Explicit ^ superscript: ^( ... ) or ^token
    if (ch === "^" && i + 1 < expr.length) {
      const next = expr[i + 1];
      if (next === "(" || next === "[") {
        const closeChar = next === "(" ? ")" : "]";
        const closeIdx = findMatchingClose(expr, i + 1, next, closeChar);
        if (closeIdx !== -1) {
          const inner = expr.slice(i + 2, closeIdx);
          nodes.push({ type: "sup", children: parseMathExpr(inner, { allowFraction: false }) });
          i = closeIdx + 1;
          continue;
        }
      } else {
        let j = i + 1;
        while (
          j < expr.length &&
          (/[A-Za-z0-9·−+-∞]/.test(expr[j]) ||
            expr[j] === "\u0304" ||
            SUP_CHAR_SET.has(expr[j]) ||
            SUB_CHAR_SET.has(expr[j]))
        ) {
          j++;
        }
        if (j > i + 1) {
          const inner = expr.slice(i + 1, j);
          nodes.push({ type: "sup", children: parseMathExpr(inner, { allowFraction: false }) });
          i = j;
          continue;
        }
      }
    }

    // Explicit _ subscript: _( ... ) or _word (e.g. b_yx, FV_reg, log_b, r_c, Q_k)
    if (ch === "_" && i + 1 < expr.length) {
      const next = expr[i + 1];
      if (next === "(" || next === "[") {
        const closeChar = next === "(" ? ")" : "]";
        const closeIdx = findMatchingClose(expr, i + 1, next, closeChar);
        if (closeIdx !== -1) {
          const inner = expr.slice(i + 2, closeIdx);
          nodes.push({ type: "sub", children: parseMathExpr(inner, { allowFraction: false }) });
          i = closeIdx + 1;
          continue;
        }
      } else {
        let j = i + 1;
        while (j < expr.length && /[A-Za-z0-9∞]/.test(expr[j])) {
          j++;
        }
        if (j > i + 1) {
          const inner = expr.slice(i + 1, j);
          nodes.push({ type: "sub", children: [{ type: "text", value: inner }] });
          i = j;
          continue;
        }
      }
    }

    // Square root √(...) or √[...] or √x
    if (ch === "√") {
      const next = expr[i + 1];
      if (next === "(" || next === "[") {
        const closeChar = next === "(" ? ")" : "]";
        const closeIdx = findMatchingClose(expr, i + 1, next, closeChar);
        if (closeIdx !== -1) {
          const inner = expr.slice(i + 2, closeIdx);
          nodes.push({ type: "sqrt", inner: parseMathExpr(inner, { allowFraction }) });
          i = closeIdx + 1;
          continue;
        }
      }
      // Single radicand token like √n, √m, √2, √Δ
      let j = i + 1;
      while (j < expr.length && /[A-Za-z0-9Δσμ]/.test(expr[j])) {
        j++;
      }
      if (j > i + 1) {
        nodes.push({
          type: "sqrt",
          inner: parseMathExpr(expr.slice(i + 1, j), { allowFraction: false }),
        });
        i = j;
        continue;
      }
    }

    // Parenthesized expression (parse inner with allowFraction)
    if (ch === "(" || ch === "[") {
      const closeChar = ch === "(" ? ")" : "]";
      const closeIdx = findMatchingClose(expr, i, ch, closeChar);
      if (closeIdx !== -1) {
        const inner = expr.slice(i + 1, closeIdx);
        nodes.push({ type: "text", value: ch });
        nodes.push(...parseMathExpr(inner, { allowFraction }));
        nodes.push({ type: "text", value: closeChar });
        i = closeIdx + 1;
        continue;
      }
    }

    // Check ∞ subscript after S or similar (e.g. S∞)
    if (ch === "∞" && i > 0 && /[A-Za-z]/.test(expr[i - 1])) {
      nodes.push({ type: "sub", children: [{ type: "text", value: "∞" }] });
      i++;
      continue;
    }

    // Single isolated math variable letter? Keep words upright (log, adj, Mean, Reg, etc.)
    if (/[A-Za-z]/.test(ch)) {
      let j = i;
      while (j < expr.length && /[A-Za-z]/.test(expr[j])) j++;
      const word = expr.slice(i, j);
      // Treat single-letter math symbols (not "I" in words, not "C" or "P" between sup/sub) as var
      const prevChar = i > 0 ? expr[i - 1] : "";
      const nextChar = j < expr.length ? expr[j] : "";
      const isCombPerm =
        (word === "C" || word === "P") &&
        (SUP_CHAR_SET.has(prevChar) || SUB_CHAR_SET.has(nextChar));
      if (word.length === 1 && !isCombPerm && /[abdfghikmnpqrstuvwxyzABNPQRSVXYZ]/.test(word)) {
        nodes.push({ type: "var", value: word });
      } else {
        nodes.push({ type: "text", value: word });
      }
      i = j;
      continue;
    }

    // Collect plain text run
    let j = i + 1;
    while (
      j < expr.length &&
      !SUP_CHAR_SET.has(expr[j]) &&
      !SUB_CHAR_SET.has(expr[j]) &&
      expr[j] !== "^" &&
      expr[j] !== "_" &&
      expr[j] !== "√" &&
      expr[j] !== "(" &&
      expr[j] !== "[" &&
      expr[j] !== "∞" &&
      !/[A-Za-z]/.test(expr[j]) &&
      !(j + 1 < expr.length && expr[j + 1] === "\u0304")
    ) {
      j++;
    }
    nodes.push({ type: "text", value: expr.slice(i, j) });
    i = j;
  }

  return nodes;
}

/**
 * Parses a mathematical expression into structured MathNodes supporting stacked
 * fractions, square-root bars, overbars, superscripts, and subscripts.
 */
export function parseMathExpr(
  expr: string,
  options: { allowFraction?: boolean } = { allowFraction: true },
): MathNode[] {
  const allowFraction = options.allowFraction ?? true;
  const trimmed = expr.trim();
  if (!trimmed) return [];

  // Level 1: Split by relational/punctuation operators at depth 0
  const relSegments = splitTopLevel(trimmed, (s, idx) => {
    const slice = s.slice(idx);
    const m = slice.match(RELATION_RE);
    if (!m) return null;
    return m[0];
  });

  if (relSegments.length > 1) {
    const out: MathNode[] = [];
    for (const seg of relSegments) {
      const piece = seg.chunk.trim();
      if (piece) out.push(...parseMathExpr(piece, { allowFraction }));
      if (seg.sep) {
        const sepDisplay =
          seg.sep.startsWith(",") || seg.sep === ";" ? `${seg.sep.trim()} ` : ` ${seg.sep.trim()} `;
        out.push({ type: "text", value: sepDisplay });
      }
    }
    return out;
  }

  // Level 2: Split by top-level +, −, ±, spaced ×, spaced ·, or logic connectives
  const addSegments = splitTopLevel(trimmed, (s, idx) => {
    const slice = s.slice(idx);
    const m = slice.match(ADD_OP_RE);
    if (!m) return null;
    if (idx === 0 && /^[−+-]$/.test(m[0].trim())) return null;
    return m[0];
  });

  if (addSegments.length > 1) {
    const out: MathNode[] = [];
    for (const seg of addSegments) {
      const piece = seg.chunk.trim();
      if (piece) out.push(...parseMathExpr(piece, { allowFraction }));
      if (seg.sep) {
        const cleanedSep = seg.sep.trim();
        out.push({ type: "text", value: ` ${cleanedSep} ` });
      }
    }
    return out;
  }

  // Level 3: Handle division `/` at depth 0 if allowFraction
  if (allowFraction) {
    const divSegments = splitTopLevel(trimmed, (s, idx) => {
      if (s[idx] !== "/") return null;
      return "/";
    });
    if (divSegments.length === 2) {
      const numRaw = divSegments[0].chunk.trim();
      const denRaw = divSegments[1].chunk.trim();
      if (numRaw && denRaw && !isWordPairNonFraction(numRaw, denRaw)) {
        const numClean = stripMatchingOuterBrackets(numRaw);
        const denClean = stripMatchingOuterBrackets(denRaw);
        return [
          {
            type: "frac",
            num: parseMathExpr(numClean, { allowFraction: false }),
            den: parseMathExpr(denClean, { allowFraction: false }),
          },
        ];
      }
    }
  }

  // Level 4: Atom parsing (brackets, sqrt, sub, sup, overbar, vars)
  return readAtomNodes(trimmed, allowFraction);
}

const INLINE_MATH_TOKEN_RE =
  /((?:(?:\([A-Za-z0-9α-ωΑ-Ω.+\-−×·*/\s]{1,28}\)|\[[A-Za-z0-9α-ωΑ-Ω.+\-−×·*/\s()]{1,32}\]|[A-Za-z0-9α-ωΑ-Ω∑√∫]+(?:\.[0-9]+)?)(?:\u0304|_\([^)]+\)|_[A-Za-z0-9]+|\^\((?:[^()]|\([^)]*\))+\)|\^(?:[−+-]?[A-Za-z0-9]+)|[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿʳᵐˣʸᵏᵃᵇᶜ₀₁₂₃₄₅₆₇₈₉ₙᵣₖₓᵧᵢₐₑₚ∞]+)+)|(?:[⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ]+[CP](?:_\([^)]+\)|_[A-Za-z0-9]+|[₀₁₂₃₄₅₆₇₈₉ₙᵣₘ]+))|(?:[A-Za-z0-9]\u0304))/g;

/**
 * Splits prose sentences into plain text and crisp inline math tokens
 * (for overbars like x̄, subscripts like b_yx, powers like 2ⁿ / (1+i)^n, and ⁿCᵣ).
 */
export function formatInlineMathSegments(text: string): InlineSegment[] {
  const segments: InlineSegment[] = [];
  let lastIndex = 0;
  INLINE_MATH_TOKEN_RE.lastIndex = 0;

  let match: RegExpExecArray | null;
  while ((match = INLINE_MATH_TOKEN_RE.exec(text)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ type: "plain", value: text.slice(lastIndex, match.index) });
    }
    const token = match[0];
    segments.push({
      type: "math",
      nodes: parseMathExpr(token, { allowFraction: false }),
    });
    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    segments.push({ type: "plain", value: text.slice(lastIndex) });
  }

  return segments;
}
