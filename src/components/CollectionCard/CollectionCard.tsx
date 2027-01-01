import { Badge } from '../Badge/Badge';
import { Button } from '../Button/Button';
import { InlineSvg } from '../InlineSvg/InlineSvg';
import styles from './CollectionCard.module.css';

interface CollectionCardProps {
  name: string;
  description: string;
  /** SVG markup, imported with `?raw`. */
  picture: string;
  color: 'blue' | 'purple' | 'yellow' | 'cyan' | 'lavender';
  /** The collection's page. Without one, the card says "Coming soon". */
  to?: string;
  /** Fills a whole row, with the picture at the side, where there is room. */
  isWide?: boolean;
}

/** A big tile for one collection of things to learn. */
export function CollectionCard({
  name,
  description,
  picture,
  color,
  to,
  isWide,
}: CollectionCardProps) {
  return (
    <article
      className={[
        styles.card,
        styles[color],
        to && styles.available,
        isWide && styles.wide,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className={styles.text}>
        <div className={styles.heading}>
          <h2>{name}</h2>
          {to ? (
            <Button
              to={to}
              variant={
                color === 'yellow' || color === 'lavender' ? 'purple' : 'yellow'
              }
              className={styles.play}
              aria-label={`Play ${name}`}
            >
              <svg
                className={styles.playIcon}
                viewBox="0 0 16 16"
                aria-hidden="true"
              >
                <path d="M4 2.5L13 8L4 13.5Z" />
              </svg>
              Play
            </Button>
          ) : (
            <Badge variant="outline">Coming soon</Badge>
          )}
        </div>
        <p>{description}</p>
      </div>
      <InlineSvg svg={picture} />
    </article>
  );
}
