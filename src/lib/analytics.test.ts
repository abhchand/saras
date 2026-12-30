import { afterEach, beforeEach, expect, test, vi } from 'vitest';

const init = vi.fn();
vi.mock('@plausible-analytics/tracker', () => ({ init }));

async function load() {
  vi.resetModules();
  return import('./analytics');
}

beforeEach(() => {
  vi.stubEnv('PROD', true);
  vi.stubEnv('PLAUSIBLE_ANALYTICS_KEY', 'example.com');
});

afterEach(() => {
  vi.clearAllMocks();
  vi.unstubAllEnvs();
});

test('tells games apart from other pages', async () => {
  const { isGamePath } = await load();
  expect(isGamePath('/')).toBe(false);
  expect(isGamePath('/us-states')).toBe(false);
  expect(isGamePath('/us-states/')).toBe(false);
  expect(isGamePath('/us-states/guess-the-state')).toBe(true);
  expect(isGamePath('/math/basic-arithmetic/')).toBe(true);
});

test('waits for a page that is not a game, then starts once', async () => {
  const { startAnalytics } = await load();
  await startAnalytics('/math/basic-arithmetic');
  expect(init).not.toHaveBeenCalled();

  await startAnalytics('/math');
  await startAnalytics('/');
  expect(init).toHaveBeenCalledOnce();
  expect(init.mock.calls[0][0].domain).toBe('example.com');
});

test('drops events from games', async () => {
  const { startAnalytics } = await load();
  await startAnalytics('/');
  const { transformRequest } = init.mock.calls[0][0];
  const home = { n: 'pageview', d: 'example.com', u: 'https://example.com/' };
  expect(transformRequest(home)).toBe(home);
  expect(
    transformRequest({ ...home, u: 'https://example.com/math/basic-arithmetic' }),
  ).toBeNull();
});

test('stays off without a key', async () => {
  vi.stubEnv('PLAUSIBLE_ANALYTICS_KEY', '');
  const { startAnalytics } = await load();
  await startAnalytics('/');
  expect(init).not.toHaveBeenCalled();
});
