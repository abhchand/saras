import usMap from '../assets/us-map.svg?raw';

interface Box {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

export interface UsMapShape {
  abbreviation: string;
  /** The outline, for a `<path>`. */
  path: string;
  /** The smallest rectangle around the state, in map units. */
  box: Box;
}

function findBox(path: string): Box {
  const points = [...path.matchAll(/(-?[\d.]+),(-?[\d.]+)/g)];
  const xs = points.map((point) => Number(point[1]));
  const ys = points.map((point) => Number(point[2]));
  return {
    left: Math.min(...xs),
    top: Math.min(...ys),
    right: Math.max(...xs),
    bottom: Math.max(...ys),
  };
}

/** The 50 states as drawn in `us-map.svg`. */
export const usMapShapes: UsMapShape[] = [
  ...usMap.matchAll(/data-state="([A-Z]{2})"[^>]* d="([^"]+)"/g),
].map(([, abbreviation, path]) => ({
  abbreviation: abbreviation!,
  path: path!,
  box: findBox(path!),
}));
