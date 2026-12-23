const upperRow = [
  "M0 0Q0 3 2 2V10M8 10V2Q10 3 10 0M3.5 0V10M5 0V10M6.5 0V10",
  "M0 0a5 5 0 0 0 10 0M2 4 0 10M5 5V10M8 4 10 10",
  "M1 3a1 1 0 1 0 2 0a1 1 0 1 0-2 0M6 6a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0M2 10a1.5 1.5 0 0 1 3 0M6 0a1.4 1.4 0 0 0 2.8 0",
];
const lowerRow = [
  "M0 10 3.33 0 6.66 10 10 0M0 0 3.33 10 6.66 0 10 10",
  "M0 5H10M0 5a4 4 0 0 0 8 0M8 5a1.7 1.7 0 0 1 0 3.4M2 0q-2 1 0 2.5t0 2.5M5 0q-2 1 0 2.5t0 2.5M8 0q-2 1 0 2.5t0 2.5",
  "M0 5H10M5 0V10M1.46 1.46 8.54 8.54M1.46 8.54 8.54 1.46M5 0a5 5 0 0 0 0 10a5 5 0 0 0 0-10",
];

// Each column is two 10 × 10 tiles, shared by the SVG and canvas renderers.
export function sidePattern(columns: number) {
  return Array.from({ length: columns }, (_, column) => ({
    upper: upperRow[column % upperRow.length],
    lower: lowerRow[column % lowerRow.length],
  }));
}
