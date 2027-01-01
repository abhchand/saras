import type { ReactNode } from 'react';
import { Badge } from '../Badge/Badge';
import { Button } from '../Button/Button';
import { InlineSvg } from '../InlineSvg/InlineSvg';
import { SiteHeader } from '../SiteHeader/SiteHeader';
import styles from './CollectionPage.module.css';

export interface CollectionGame {
  name: string;
  description: string;
  /** SVG markup, imported with `?raw`. */
  picture: string;
  /** The game's page. Without one, the game says "Coming soon". */
  to?: string;
  /** What its button says, if not "Play". */
  action?: string;
}

interface CollectionPageProps {
  name: string;
  tagline: string;
  /** The big picture in the header. It is only decoration. */
  hero: ReactNode;
  games: readonly CollectionGame[];
}

/** The page for one collection: what it is, then a table of its games. */
export function CollectionPage({
  name: collection,
  tagline,
  hero,
  games,
}: CollectionPageProps) {
  return (
    <>
      <SiteHeader backTo="/" backLabel="Home">
        <div className={styles.intro}>
          <div className={styles.titles}>
            <h1 className={styles.title}>{collection}</h1>
            <p>{tagline}</p>
          </div>
          <div className={styles.hero}>{hero}</div>
        </div>
      </SiteHeader>
      <main className={styles.main}>
        <table className={styles.games}>
          <thead>
            <tr>
              <td />
              <th scope="col">Game</th>
              <th scope="col">What you do</th>
              <td />
            </tr>
          </thead>
          <tbody>
            {games.map(
              ({ name, description, picture, to, action = 'Play' }) => (
                <tr key={name}>
                  <td className={styles.picture}>
                    <InlineSvg svg={picture} />
                  </td>
                  <th className={styles.name} scope="row">
                    {name}
                  </th>
                  <td className={styles.description}>{description}</td>
                  <td className={styles.action}>
                    {to ? (
                      <Button
                        to={to}
                        variant="purple"
                        aria-label={`${action} ${name}`}
                      >
                        {action}
                      </Button>
                    ) : (
                      <Badge variant="outline">Coming soon</Badge>
                    )}
                  </td>
                </tr>
              ),
            )}
          </tbody>
        </table>
      </main>
    </>
  );
}
