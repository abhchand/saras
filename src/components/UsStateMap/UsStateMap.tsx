import type {
  CSSProperties,
  KeyboardEvent,
  MouseEvent,
  ReactNode,
} from 'react';
import { usMapShapes, type UsMapShape } from '../../data/usMapShapes';
import { usStateLabels, type UsStateLabel } from '../../data/usStateLabels';
import { usStates } from '../../data/usStates';
import styles from './UsStateMap.module.css';

// Wider than us-map.svg, to fit the names in the ocean beside small states.
const VIEW = { left: -62, top: 8, width: 1126, height: 602 };

const FONT_SIZE = 13;
const LINE_HEIGHT = 0.95;
// How far below its middle a line of text sits, as a share of the font size.
const BASELINE = 0.33;
const BOX_HEIGHT = 26;

/**
 * `empty` and `labeled` states can be clicked. All but `empty` and `selected`
 * states show their name.
 */
export type StateLook = 'empty' | 'labeled' | 'selected' | 'named' | 'missed';

const names = new Map(
  usStates.map(({ abbreviation, name }) => [abbreviation, name]),
);

/** Moves the focus to a state on the map. */
export function focusUsState(abbreviation: string) {
  document
    .getElementById(`us-state-${abbreviation}`)
    ?.focus({ preventScroll: true });
}

interface UsStateMapProps {
  /** How to draw each state, by abbreviation. Any left out are `empty`. */
  looks: Partial<Record<string, StateLook>>;
  onSelect: (abbreviation: string) => void;
  /** Called when a click lands on the map but not on a state to select. */
  onDeselect?: () => void;
  /**
   * Shown beside the `selected` state. On small screens it is above the map
   * instead, clear of the on-screen keyboard.
   */
  popup?: ReactNode;
  /** Takes the place of `popup` on small screens when no state is selected. */
  hint?: ReactNode;
  /** Shown over the top of the map. */
  overlay?: ReactNode;
}

/** A US map with states to click, and names that appear on them. */
export function UsStateMap({
  looks,
  onSelect,
  onDeselect,
  popup,
  hint,
  overlay,
}: UsStateMapProps) {
  const states = usMapShapes.map((shape, index) => {
    const look = looks[shape.abbreviation] ?? 'empty';
    const canSelect = look === 'empty' || look === 'labeled';
    return {
      ...shape,
      number: index + 1,
      name: names.get(shape.abbreviation)!,
      label: usStateLabels[shape.abbreviation]!,
      look,
      hasName: look !== 'empty' && look !== 'selected',
      canSelect,
      onClick: (event: MouseEvent) => {
        if (canSelect) onSelect(shape.abbreviation);
        // A double click selects a state, and mustn't then deselect it.
        if (canSelect || look === 'selected') event.stopPropagation();
      },
    };
  });
  const selected = states.find(({ look }) => look === 'selected');
  const boxed = states.filter(({ label }) => label.box);

  return (
    <div className={styles.wrapper}>
      {selected ? (
        <div className={styles.popup} style={placePopup(selected)}>
          {popup}
        </div>
      ) : (
        hint && <div className={styles.hint}>{hint}</div>
      )}
      <div className={styles.frame}>
        <div className={styles.overlay}>{overlay}</div>
        <div className={styles.scroller}>
          <svg
            className={styles.map}
            viewBox={`${VIEW.left} ${VIEW.top} ${VIEW.width} ${VIEW.height}`}
            role="group"
            aria-label="Map of the United States"
            onClick={onDeselect}
          >
            {states.map(({ abbreviation, path, look, onClick, ...state }) => (
              <path
                key={abbreviation}
                id={`us-state-${abbreviation}`}
                className={`${styles.state} ${styles[look]}`}
                d={path}
                role={state.canSelect ? 'button' : 'img'}
                tabIndex={state.canSelect ? 0 : -1}
                aria-label={describe(look, state.name, state.number)}
                onClick={onClick}
                onKeyDown={(event: KeyboardEvent) => {
                  if (event.key !== 'Enter' && event.key !== ' ') return;
                  // Otherwise Space scrolls the page.
                  event.preventDefault();
                  if (state.canSelect) onSelect(abbreviation);
                }}
              />
            ))}
            {/* The boxes repeat what clicking or focusing the state does. */}
            <g aria-hidden="true">
              {boxed.map(({ abbreviation, label, look, onClick }) => (
                <NameBox
                  key={abbreviation}
                  label={label}
                  className={`${styles.state} ${styles[look]}`}
                  onClick={onClick}
                />
              ))}
              {states.map(
                ({ abbreviation, label, name, hasName }) =>
                  hasName && (
                    <Name key={abbreviation} label={label} name={name} />
                  ),
              )}
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

function describe(look: StateLook, name: string, number: number) {
  if (look === 'named' || look === 'labeled') return name;
  if (look === 'missed') return `${name}, missed`;
  return `State ${number}, not named yet`;
}

/** Puts the popup under a state in the top half of the map, or else over it. */
function placePopup({ box }: UsMapShape) {
  const across = (box.left + box.right) / 2 - VIEW.left;
  const isTopHalf = (box.top + box.bottom) / 2 < VIEW.top + VIEW.height / 2;
  const down = isTopHalf
    ? box.bottom - VIEW.top
    : VIEW.top + VIEW.height - box.top;

  return {
    '--popup-x': `${(100 * across) / VIEW.width}%`,
    [isTopHalf ? '--popup-top' : '--popup-bottom']:
      `${(100 * down) / VIEW.height}%`,
  } as CSSProperties;
}

interface NameBoxProps {
  label: UsStateLabel;
  className: string;
  onClick: (event: MouseEvent) => void;
}

function NameBox({ label: { x, y, box }, className, onClick }: NameBoxProps) {
  if (!box) return null;
  const { width, pointsTo } = box;
  const nearSide = pointsTo && pointsTo.x < x ? x - width / 2 : x + width / 2;

  return (
    <>
      {pointsTo && (
        <line
          className={styles.leader}
          x1={nearSide}
          y1={y}
          x2={pointsTo.x}
          y2={pointsTo.y}
        />
      )}
      <rect
        className={className}
        x={x - width / 2}
        y={y - BOX_HEIGHT / 2}
        width={width}
        height={BOX_HEIGHT}
        rx={7}
        onClick={onClick}
      />
    </>
  );
}

function Name({ label, name }: { label: UsStateLabel; name: string }) {
  const size = (!label.box && label.size) || FONT_SIZE;
  const lines = (!label.box && label.lines) || [name];
  const firstLine = label.y - ((lines.length - 1) / 2) * size * LINE_HEIGHT;

  return (
    <text className={styles.name} fontSize={size}>
      {lines.map((line, index) => (
        <tspan
          key={line}
          x={label.x}
          y={firstLine + (index * LINE_HEIGHT + BASELINE) * size}
        >
          {line}
        </tspan>
      ))}
    </text>
  );
}
