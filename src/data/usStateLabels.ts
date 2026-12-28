/**
 * Where each state's name goes on the US map, in the map's own units.
 *
 * The spots were found by measuring each name, in the site's heading font,
 * against the state's shape. Nine states are too small to hold their name, so
 * theirs goes in a box beside the state.
 */
export type UsStateLabel = InsideLabel | BesideLabel;

interface InsideLabel {
  /** The middle of the name. */
  x: number;
  y: number;
  /** Font size, where the usual size doesn't fit. */
  size?: number;
  /** The name split over two lines, where one line doesn't fit. */
  lines?: [string, string];
  box?: undefined;
}

interface BesideLabel {
  /** The middle of the box. */
  x: number;
  y: number;
  box: {
    width: number;
    /** Where the line from the box touches the state. */
    pointsTo?: { x: number; y: number };
  };
}

export const usStateLabels: Record<string, UsStateLabel> = {
  AK: { x: 102.4, y: 523.1 },
  AL: { x: 672.4, y: 432.1 },
  AR: { x: 563.1, y: 390.6 },
  AZ: { x: 207.9, y: 382.1 },
  CA: { x: 78.2, y: 289.6 },
  CO: { x: 331.5, y: 289.6 },
  CT: {
    x: 995.5,
    y: 206,
    box: { width: 87, pointsTo: { x: 890, y: 193 } },
  },
  DE: {
    x: 987.5,
    y: 266,
    box: { width: 71, pointsTo: { x: 857, y: 263 } },
  },
  FL: { x: 760.1, y: 483.5 },
  GA: { x: 736, y: 427.6 },
  HI: {
    x: 318,
    y: 548,
    box: { width: 56 },
  },
  IA: { x: 539.6, y: 227.1 },
  ID: { x: 198.6, y: 146.6 },
  IL: { x: 614.7, y: 270.1 },
  IN: { x: 667.8, y: 277.8 },
  KS: { x: 455.9, y: 309.1 },
  KY: { x: 688.3, y: 321.1 },
  LA: { x: 578.6, y: 485.6 },
  MA: {
    x: 1004,
    y: 146,
    box: { width: 104, pointsTo: { x: 912, y: 170 } },
  },
  MD: {
    x: 987.5,
    y: 296,
    box: { width: 71, pointsTo: { x: 850, y: 274 } },
  },
  ME: { x: 919.6, y: 93.6 },
  MI: { x: 685.4, y: 185.6 },
  MN: { x: 521.9, y: 121.1 },
  MO: { x: 560.1, y: 311.6 },
  MS: { x: 614, y: 468.1, size: 11.5 },
  MT: { x: 286.8, y: 99.6 },
  NC: { x: 800.7, y: 350.3, lines: ['North', 'Carolina'] },
  ND: { x: 428.9, y: 103.8, lines: ['North', 'Dakota'] },
  NE: { x: 433.8, y: 238.6 },
  NH: {
    x: 822,
    y: 52,
    box: { width: 108, pointsTo: { x: 886, y: 122 } },
  },
  NJ: {
    x: 993,
    y: 236,
    box: { width: 82, pointsTo: { x: 866, y: 236 } },
  },
  NM: { x: 310.3, y: 393.1 },
  NV: { x: 142, y: 251.6 },
  NY: { x: 833.8, y: 171.8, lines: ['New', 'York'] },
  OH: { x: 723.3, y: 252.6 },
  OK: { x: 470.2, y: 375.6 },
  OR: { x: 102.2, y: 133.6 },
  PA: { x: 805.3, y: 225.6 },
  RI: {
    x: 998,
    y: 176,
    box: { width: 92, pointsTo: { x: 905, y: 186 } },
  },
  SC: { x: 780.2, y: 389.3, lines: ['South', 'Carolina'] },
  SD: { x: 429.6, y: 172.1 },
  TN: { x: 673.5, y: 361.1 },
  TX: { x: 433.6, y: 469.1 },
  UT: { x: 226.6, y: 268.6 },
  VA: { x: 804.1, y: 304.6 },
  VT: {
    x: 806,
    y: 86,
    box: { width: 67, pointsTo: { x: 866, y: 122 } },
  },
  WA: { x: 124, y: 58.6 },
  WI: { x: 594.1, y: 166.1 },
  WV: { x: 760.7, y: 289.1, size: 11, lines: ['West', 'Virginia'] },
  WY: { x: 307.8, y: 195.1 },
};
