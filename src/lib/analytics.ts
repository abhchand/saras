/**
 * Games live one level below their collection, such as /math/basic-arithmetic.
 * Visits to them are never measured.
 */
export function isGamePath(pathname: string) {
  return pathname.split('/').filter(Boolean).length > 1;
}

let started = false;

/**
 * Starts Plausible on the first page that isn't a game. From then on, Plausible
 * notices each page change by itself. Does nothing in development, or in a
 * build made without PLAUSIBLE_ANALYTICS_KEY.
 */
export async function startAnalytics(pathname: string) {
  const domain = import.meta.env.PLAUSIBLE_ANALYTICS_KEY;
  if (!import.meta.env.PROD || !domain) return;
  if (started || isGamePath(pathname)) return;
  started = true;

  try {
    const { init } = await import('@plausible-analytics/tracker');
    init({
      domain,
      // The script can't be unloaded when a child goes from a list of games into
      // a game. Dropping the page view here also stops Plausible from timing
      // that page, so nothing is sent until they leave the game.
      transformRequest: (payload) =>
        isGamePath(new URL(payload.u).pathname) ? null : payload,
    });
  } catch {
    // An ad blocker or a lost connection. The site works without analytics.
  }
}
