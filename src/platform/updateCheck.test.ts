import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  CHECK_INTERVAL_MS,
  MANIFEST_URL,
  checkDue,
  checkForUpdate,
  compareSemver,
  fetchUpdateManifest,
  isPinHost,
} from './updateCheck';

describe('the update check — compareSemver', () => {
  it('sorts numerically, not lexically (0.10.0 follows 0.9.0)', () => {
    expect(compareSemver('0.9.0', '0.10.0')).toBeLessThan(0);
    expect(compareSemver('0.10.0', '0.9.0')).toBeGreaterThan(0);
    expect(compareSemver('1.2.3', '1.2.3')).toBe(0);
    expect(compareSemver('0.6.0', '0.5.1')).toBeGreaterThan(0);
  });

  it('tolerates the v prefix and counts the same version equal', () => {
    expect(compareSemver('v0.6.0', '0.6.0')).toBe(0);
    expect(compareSemver('V1.0.0', '1.0.0')).toBe(0);
  });

  it('a pre-release loses to the plain release of the same version', () => {
    expect(compareSemver('0.6.0-beta.1', '0.6.0')).toBeLessThan(0);
  });
});

describe('the update check — checkDue', () => {
  it('is due with no recorded check', () => {
    expect(checkDue({})).toBe(true);
  });

  it('quiets inside the 24h window, wakes after it', () => {
    const now = Date.now();
    expect(checkDue({ lastUpdateCheckIso: new Date(now - 1000).toISOString() }, now)).toBe(false);
    expect(checkDue({ lastUpdateCheckIso: new Date(now - CHECK_INTERVAL_MS - 1).toISOString() }, now)).toBe(true);
  });

  it('the opt-out silences it even with a stale or absent timestamp', () => {
    expect(checkDue({ updateOptOut: true })).toBe(false);
    expect(checkDue({ updateOptOut: true, lastUpdateCheckIso: 'corrupt' })).toBe(false);
  });

  it('a corrupt timestamp reads as never-checked', () => {
    expect(checkDue({ lastUpdateCheckIso: 'not-a-date' })).toBe(true);
  });
});

describe('the update check — fetchUpdateManifest', () => {
  const restoreFetch = globalThis.fetch;
  afterEach(() => {
    globalThis.fetch = restoreFetch;
    vi.restoreAllMocks();
  });

  function withResponse(status: number, body: unknown) {
    return async () =>
      new Response(JSON.stringify(body), { status });
  }

  it('validates a good manifest, https notes URL included', async () => {
    globalThis.fetch = withResponse(200, {
      version: '0.6.0',
      released: '2026-12-07',
      notesUrl: 'https://github.com/PIMOSLLC/Tekton/releases/tag/v0.6.0',
    }) as unknown as typeof fetch;
    const m = await fetchUpdateManifest(MANIFEST_URL);
    expect(m).toEqual({
      version: '0.6.0',
      released: '2026-12-07',
      notesUrl: 'https://github.com/PIMOSLLC/Tekton/releases/tag/v0.6.0',
    });
  });

  it('a non-200, a malformed body, or an http: notes URL reads as null', async () => {
    globalThis.fetch = withResponse(500, {}) as unknown as typeof fetch;
    expect(await fetchUpdateManifest(MANIFEST_URL)).toBeNull();

    globalThis.fetch = withResponse(200, { hello: true }) as unknown as typeof fetch;
    expect(await fetchUpdateManifest(MANIFEST_URL)).toBeNull();

    globalThis.fetch = withResponse(200, {
      version: '0.6.0',
      released: '2026-12-07',
      notesUrl: 'http://github.com/PIMOSLLC/Tekton/releases/tag/v0.6.0',
    }) as unknown as typeof fetch;
    expect(await fetchUpdateManifest(MANIFEST_URL)).toBeNull();
  });

  it('a network failure stays silent: null, never a throw', async () => {
    globalThis.fetch = (async () => {
      throw new Error('offline');
    }) as unknown as typeof fetch;
    expect(await fetchUpdateManifest(MANIFEST_URL)).toBeNull();
  });
});

describe('checkForUpdate', () => {
  const restoreFetch = globalThis.fetch;
  afterEach(() => {
    globalThis.fetch = restoreFetch;
  });

  it('the classifies only the strictly-newer manifest as available', async () => {
    const mock: typeof fetch = async () =>
      new Response(
        JSON.stringify({
          version: '0.6.0',
          released: '2026-12-07',
          notesUrl: 'https://github.com/PIMOSLLC/Tekton/releases/tag/v0.6.0',
        }),
        { status: 200 },
      );
    globalThis.fetch = mock;
    expect((await checkForUpdate('0.5.0', MANIFEST_URL)).kind).toBe('available');
    expect((await checkForUpdate('0.6.0', MANIFEST_URL)).kind).toBe('current');
    expect((await checkForUpdate('0.7.0', MANIFEST_URL)).kind).toBe('current');
  });

  it('a failed read classifies current (the app never nags from silence)', async () => {
    globalThis.fetch = (async () => new Response('{}', { status: 404 }))() as unknown as typeof fetch;
    const out = await checkForUpdate('0.5.0', MANIFEST_URL);
    expect(out.kind).toBe('current');
    expect(out).toMatchObject({ manifest: null });
  });
});
describe('the host guard', () => {
  const ORIGINAL = (window as unknown as Record<string, unknown>)['__PIN_HOST__'];
  afterEach(() => {
    Object.defineProperty(window, '__PIN_HOST__', { value: ORIGINAL, writable: true, configurable: true });
  });

  it('PIN-host mode disables self-update (Nexus owns it)', () => {
    Object.defineProperty(window, '__PIN_HOST__', { value: true, writable: true, configurable: true });
    expect(isPinHost()).toBe(true);
  });

  it('the standalone studio is not a PIN host', () => {
    Object.defineProperty(window, '__PIN_HOST__', { value: undefined, writable: true, configurable: true });
    expect(isPinHost()).toBe(false);
  });
});
