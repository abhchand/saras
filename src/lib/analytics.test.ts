import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { startAnalytics } from './analytics';

const init = vi.hoisted(() => vi.fn());
vi.mock('@plausible-analytics/tracker', () => ({ init }));

beforeEach(() => {
  vi.stubEnv('PROD', true);
  vi.stubEnv('PLAUSIBLE_ANALYTICS_KEY', 'example.com');
});

afterEach(() => {
  vi.clearAllMocks();
  vi.unstubAllEnvs();
});

test('starts Plausible for the domain in the key', async () => {
  await startAnalytics();
  expect(init).toHaveBeenCalledExactlyOnceWith({ domain: 'example.com' });
});

test('stays off without a key', async () => {
  vi.stubEnv('PLAUSIBLE_ANALYTICS_KEY', '');
  await startAnalytics();
  expect(init).not.toHaveBeenCalled();
});

test('stays off in development', async () => {
  vi.stubEnv('PROD', false);
  await startAnalytics();
  expect(init).not.toHaveBeenCalled();
});
