/**
 * Starts Plausible, which then counts each page the visitor opens. Rounds within
 * a game don't change the address, so a game counts once each time it is opened.
 * Does nothing in development, or in a build with an empty
 * PLAUSIBLE_ANALYTICS_KEY.
 */
export async function startAnalytics() {
  const domain = import.meta.env.PLAUSIBLE_ANALYTICS_KEY;
  if (!import.meta.env.PROD || !domain) return;

  try {
    const { init } = await import('@plausible-analytics/tracker');
    init({ domain });
  } catch {
    // An ad blocker or a lost connection. The site works without analytics.
  }
}
