/**
 * Update check — the studio's ONLY network call, and it buys nothing: one
 * anonymous HTTPS GET of a static version manifest (no auth, no analytics, no
 * user agent beyond the fetch default) on the desktop/standalone hosts only —
 * PIN hosts get their updates from the Nexus toolkit, and the browser-hosted
 * studio is updated by whoever hosts it. The check NEVER downloads anything:
 * it can only raise a passive status light and a rail-surfaced modal whose
 * doors the user pushes.
 */

export const MANIFEST_URL =
  'https://raw.githubusercontent.com/PIMOSLLC/Tekton/main/releases/version.json';

/** The boot check's quiet period: at most one look per day, per install. */
export const CHECK_INTERVAL_MS = 24 * 60 * 60 * 1000;

export interface UpdateManifest {
  version: string;
  released: string;
  /** Where the release story lives (the manifest validates it is https). */
  notesUrl: string;
}

export type ManifestCheckOutcome =
  | {
      /** The manifest read and validated, and it is NEWER than the build. */
      kind: 'available';
      manifest: UpdateManifest;
      /** The build is at or past the manifest's version — never a failure. */
    }
  | {
      kind: 'current';
      manifest: UpdateManifest | null;
    };

/** Numeric semver compare with the pre-release rule: a bare release outranks
 * its own rc/beta builds ("0.10.0" sorts past "0.9.0"). */
const SEMVER_RE = /^v?(\d+)\.(\d+)\.(\d+)(?:[-.+](\S+))?$/i;

export function compareSemver(a: string, b: string): number {
  const ma = a.match(SEMVER_RE);
  const mb = b.match(SEMVER_RE);
  if (!ma || !mb) {
    // Unparseable shapes compare textually; exact equality still reads equal.
    const sa = a.replace(/^v/i, '');
    const sb = b.replace(/^v/i, '');
    if (sa === sb) return 0;
    return sa < sb ? -1 : 1;
  }
  for (let i = 1; i <= 3; i++) {
    const x = Number(ma[i]);
    const y = Number(mb[i]);
    if (x !== y) return x < y ? -1 : 1;
  }
  const pa = ma[4];
  const pb = mb[4];
  if (!pa && !pb) return 0;
  if (!pa) return 1; // bare 0.6.0 > 0.6.0-beta.1
  if (!pb) return -1;
  if (pa === pb) return 0;
  return pa < pb ? -1 : 1;
}

/** The profile's check state: opted out or checked inside the quiet period. */
export function checkDue(
  profile: { lastUpdateCheckIso?: string; updateOptOut?: boolean },
  now: number = Date.now(),
): boolean {
  if (profile.updateOptOut) return false;
  if (!profile.lastUpdateCheckIso) return true;
  const t = Date.parse(profile.lastUpdateCheckIso);
  if (Number.isNaN(t)) return true;
  return now - t >= CHECK_INTERVAL_MS;
}

/** Read + validate the manifest; malformed anything → null (never throws). */
export async function fetchUpdateManifest(
  url: string = MANIFEST_URL,
  fetchImpl: typeof fetch = fetch,
): Promise<UpdateManifest | null> {
  try {
    const res = await fetchImpl(url, { cache: 'no-store' });
    if (!res.ok) return null;
    const data = (await res.json()) as Record<string, unknown>;
    const version = typeof data['version'] === 'string' ? data['version'] : '';
    const released = typeof data['released'] === 'string' ? data['released'] : '';
    const notesUrl = typeof data['notesUrl'] === 'string' ? data['notesUrl'] : '';
    if (!/^v?\d+\.\d+\.\d+/.test(version) || !released || !/^https:\/\//.test(notesUrl)) return null;
    return { version, released, notesUrl };
  } catch {
    return null;
  }
}

/** One look, classified: the only path the app composes (tests spy it). */
export async function checkForUpdate(
  localVersion: string,
  url: string = MANIFEST_URL,
  fetchImpl: typeof fetch = fetch,
): Promise<ManifestCheckOutcome> {
  const manifest = await fetchUpdateManifest(url, fetchImpl);
  if (!manifest) return { kind: 'current', manifest: null };
  return compareSemver(localVersion, manifest.version) < 0
    ? { kind: 'available', manifest }
    : { kind: 'current', manifest };
}

/** The PIN/global flag: the Nexus toolkit module never self-checks. */
export function isPinHost(): boolean {
  return typeof window !== 'undefined' &&
    (window as unknown as Record<string, unknown>)['__PIN_HOST__'] === true;
}
