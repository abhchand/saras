import { expect, it, test } from 'vitest';
import { usMapShapes } from './usMapShapes';
import { usStateLabels } from './usStateLabels';
import { usStates } from './usStates';

it('has a shape for all 50 states', () => {
  const abbreviations = usStates.map((state) => state.abbreviation).sort();
  expect(usMapShapes.map((shape) => shape.abbreviation).sort()).toEqual(
    abbreviations,
  );
  expect(Object.keys(usStateLabels).sort()).toEqual(abbreviations);
});

test.each(usStates)('$name’s label fits its state', (state) => {
  const { box } = usMapShapes.find(
    ({ abbreviation }) => abbreviation === state.abbreviation,
  )!;
  const label = usStateLabels[state.abbreviation]!;
  if (label.box) return;

  expect((label.lines ?? [state.name]).join(' ')).toBe(state.name);
  expect(label.x).toBeGreaterThan(box.left);
  expect(label.x).toBeLessThan(box.right);
  expect(label.y).toBeGreaterThan(box.top);
  expect(label.y).toBeLessThan(box.bottom);
});
