import { createElement, Fragment } from "react";

export const DIAGRAM_PALETTE = {
  ink: "#1f2e25",
  muted: "#55685b",
  green: "#1f6f43",
  greenSoft: "#dff2e6",
  coral: "#c44b2b",
  coralSoft: "#fde8e1",
  blue: "#215c8a",
  blueSoft: "#e1effa",
  gold: "#9b6b12",
  goldSoft: "#fbf0d4",
  cardBg: "#fffdf7",
  line: "#d7d4be",
  ruleFaint: "#ece7d3",
} as const;

export function NotebookPaperBackdrop({ width = 820, height }: { width?: number; height: number }) {
  const rowYs: number[] = [];
  for (let y = 28; y < height - 12; y += 26) {
    rowYs.push(y);
  }
  return createElement(
    "g",
    { "aria-hidden": "true" },
    createElement("rect", {
      x: 1,
      y: 1,
      width: width - 2,
      height: height - 2,
      rx: 10,
      fill: DIAGRAM_PALETTE.cardBg,
      stroke: DIAGRAM_PALETTE.line,
      strokeWidth: 1.4,
    }),
    createElement(
      Fragment,
      null,
      ...rowYs.map((y) =>
        createElement("line", {
          key: y,
          x1: 12,
          y1: y,
          x2: width - 12,
          y2: y,
          stroke: DIAGRAM_PALETTE.ruleFaint,
          strokeWidth: 0.9,
        }),
      ),
    ),
    createElement("line", {
      x1: 9,
      y1: 8,
      x2: 9,
      y2: height - 8,
      stroke: DIAGRAM_PALETTE.coral,
      strokeWidth: 1.2,
      strokeOpacity: 0.32,
    }),
  );
}

export function buildGaussianSvgPath(
  cx: number,
  baselineY: number,
  scaleX: number,
  peakHeight: number,
  zMin = -3.3,
  zMax = 3.3,
  closeToBase = false,
): string {
  const steps = 64;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const z = zMin + ((zMax - zMin) * i) / steps;
    const x = cx + z * scaleX;
    const y = baselineY - peakHeight * Math.exp(-0.5 * z * z);
    pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  if (closeToBase) {
    const xEnd = (cx + zMax * scaleX).toFixed(1);
    const xStart = (cx + zMin * scaleX).toFixed(1);
    pts.push(`L${xEnd},${baselineY}`, `L${xStart},${baselineY}`, "Z");
  }
  return pts.join(" ");
}
