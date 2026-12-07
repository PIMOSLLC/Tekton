# Publication log: the running record of what moved where

Owner direction (2026-10-13): every change belonging to a release is documented,
and this log tracks everything that moves to either remote. The split mirror:

- **The internal Gitea origin**, the source of truth. Every commit, every
  branch, WIP included, lives there.
- **The public GitHub mirror** (`PIMOSLLC/Tekton`), which carries `main` only:
  always the current, scrubbed, QA'd state, pushed exclusively through
  `scripts/publish-public.sh` (content gates + the full battery +
  fast-forward-only pushes; public history is append-only).

Entries are listed newest first and appended over time, never rewritten.
This log publishes with the repository, so entries stay host-neutral.

## 2026-12-07: the 0.6.0 pass — the studio-voice release tags on both remotes

- **The pass.** `scripts/release.sh 0.6.0` green end-to-end: engine QA, the
  verify-gated Windows exe (cross-compiled, embedded-frontend gate before
  and after staging), the version-tagged runtime container (0.6.0 + latest)
  and the devtool door image, all four smokes (CLI render, validate, lint,
  PDF print at 278540 bytes, the editor page at HTTP 200), and the staging
  manifest. Tag `v0.6.0` anchored on both remotes.
- **The staged set**: `phoenix-tekton_0.6.0_x64.exe` (8.5M), the Fedora rpm
  `phoenix-tekton-0.6.0-1.x86_64.rpm`, `phoenix-tekton_0.6.0_amd64.AppImage`
  (native tauri build), the durable `phoenix-tekton_0.6.0_oci.tar`, and the
  machine manifest `releases/version.json` — the update door's address.
  Every hash in `releases/SHA256SUMS` stranger-verified (`sha256sum -c`).
- **The pass's detours, for the record**: the first run died on a rustc
  SIGSEGV (memory was ample; a flake — the retry built clean); two container
  retries hit Docker Hub's anonymous pull rate limit mirrored through
  `public.ecr.aws` (node:22-alpine, node:22-bookworm-slim, rust:1-slim
  pre-mirrored, then the pass built from cache). One release.sh fix landed
  with the pass: `version.json` writes into `releases/` (the first pass put
  it at the repo root; moved and the script path-corrected).
- **What moved:** the release bump + docs-pictures commits, the pass, the
  staged set, and this log landed on `public-ready` and pushed to the
  internal origin; the mirror sync followed through `scripts/publish-public.sh`
  (content gates + the full battery + fast-forward-only push to `main`).
- **The GitHub Release page** (tag v0.6.0 + the exe attachment) is the
  owner's manual step — notes ready at `docs/RELEASE_NOTES/v0.6.0.md`.

## 2026-12-07: the studio gains a voice — the STUDIO group, the update door, the feedback door

- **The studio-voice arc.** The rail's menu grows its **Studio** group
  (Document · Author · Ship · Studio, after a hairline): **Check for
  Updates** — the studio's ONLY network call, one anonymous look at
  `releases/version.json`, throttled to one boot look per 24h, never a
  popup — a newer release raises the clickable footer light (UPDATE ·
  0.6.0) and the rail badge; the rail verb opens the honest modal and
  downloads stay manual. **Send Feedback**: two doors that send nothing
  from the app — the user's mail app (subject pre-filled with version +
  host mode) or `github.com/PIMOSLLC/Tekton/issues`; the blueprint never
  leaves the box. The release pass ships `version.json` beside
  `RELEASES.txt` from now on; the CSP gains exactly one pinned host;
  `__APP_VERSION__` unifies the build label. PIN hosts never self-check
  (Nexus owns updates). Verified live in the running app headless
  (available / current / feedback states).
- **What moved:** the arc landed on `scope-feedback-updates`, merged to
  `public-ready`, pushed to the internal origin; the mirror sync followed
  through `scripts/publish-public.sh` (content gates + the full battery +
  fast-forward-only push to `main`).

## 2026-12-07: the app captures its own face (mockups → real screenshots)

- **The change.** The repo's public UI imagery was October's hand-drawn SVG
  mockups (`design/mockups/*.svg`, drawn October 12), stale against the
  shipped 0.5.0 editor (the load door, the Save-As format dialog, the
  theme-aware mark, the live stat previews all missing). The studio now
  photographs itself: five fresh 1440×900 captures driven headless
  (Firefox BiDi at exact viewport, the Plus Jakarta Sans / JetBrains Mono
  fonts installed user-level) replace them — welcome, default, rail
  expanded, canvas focus, Save As. The drawn trio and their generator
  retired outright; README embeds the real build canvas.
- **The companion fix.** The status footer and engine tooltip stopped
  hardcoding "Build 0.3.0" and read the release (0.5.0) — the captures
  would have enshrined the stale label otherwise.
- **What moved:** the captures and the fix landed on `public-ready` and
  pushed to the internal origin; the mirror sync followed through
  `scripts/publish-public.sh` (content gates + the full battery +
  fast-forward-only push to `main`).

## 2026-12-07: the release-hygiene sweep (docs + the staged exe)

- **The sweep.** The `[Unreleased]` tracker stops denying its own queue
  ("Nothing queued yet." beneath six queued editor sections); the archive
  doctrine's own landing gained its tracker bullet; the release narrative
  drops its echoed 0.4.1 row; the agent guide's header re-dates
  (v0.5.0, 2026-12-07). The staged 0.5.0 exe joins the tracked set its
  manifest already hashed (the exe row in `releases/SHA256SUMS` finally has
  its byte-for-byte match committed beside it).
- **What moved:** the sweep landed on `public-ready` and pushed to the
  internal origin; the mirror sync followed through
  `scripts/publish-public.sh` (content gates + the full battery +
  fast-forward-only push to `main`).

## 2026-12-07: the archive doctrine amendment (owner direction) — 1.2 GB retired

- **The archive folder is retired.** Owner direction replaces 2026-10-15's
  "retired binaries archive, never die": the next pass now DELETES the
  superseded staged set outright. The 1.2 GB archive of six retired sets
  (0.1.0 through 0.4.1: exes, rpms, AppImages, and the load-anywhere
  container tars) left the box; the release folder holds only the live
  staging set.
- What carries the record forward: `docs/RELEASE_NOTES/` (each tagged
  pass's GitHub page text), the shipped `SHA256SUMS` history (the repo's
  committed rows record every byte that ever staged), and the tags
  themselves. Any older artifact rebuilds verified from its tag
  (`npm run desktop:win` + gate; `podman build`); the GitHub Release pages
  for older tags ship notes-only.
- The doctrine lives in `scripts/release.sh` (retire now removes), the
  release README (the provenance table retired with the folder), the
  .gitignore, and this log. The v0.5.0 staged set is untouched; its GitHub
  page still attaches full artifacts per the staging policy.

## 2026-12-07: the v0.5.0 release pass (the four-format export release)

- `scripts/release.sh 0.5.0` completed green end-to-end (exit 0): preflight
  (the four surfaces agree on 0.5.0) → the full QA battery → the Windows
  exe rebuilt and re-gated (`phoenix-tekton_0.5.0_x64.exe`, 4.0 MB) → the
  runtime container tagged `0.5.0` + `latest` with four smokes (CLI render,
  validate, lint, and the new PDF print, refused on a zero-byte output) →
  the devtool door image rebuilt → the release-page container archive
  (`phoenix-tekton_0.5.0_oci.tar`, ~88 MB) saved → `SHA256SUMS` +
  `RELEASES.txt` regenerated → the tag `v0.5.0` anchored on both remotes.
- The pass is a MINOR: the CLI render axis completes the export contract
  (interactive HTML, JSON structured layer, PDF print edition) with
  Chromium riding the runtime image; the pure engine is untouched. The
  loaded shipped tar was stranger-verified: `podman load`, then the CLI
  validate (5 stages × 8 lanes, 40 cards) and a container-printed PDF
  (278 KB, `%PDF` header, printed by the image's own `/usr/bin/chromium`).
- The native 0.5.0 bundles staged ahead of the pass; the 0.4.1 set
  archived mechanically into `releases/archive/`.
- Environmental recovery during this pass (recorded for the next one): the
  build host's root volume again filled mid-pass (three aborted attempts),
  fixed by moving the operator cargo cache onto tmpfs (a symlink at the
  configured target-dir path: no repo change; the cache rebuilds each
  boot) and staging Podman's blob temp-dir on tmpfs (`TMPDIR`); a flaky
  system resolver (8.8.8.8) failed one base-image pull and was routed
  around via the mirror.gcr.io pull + local retag. The release-notes
  drafts moved into the repository (`docs/RELEASE_NOTES/`) and ship with
  this tag.
- Owner steps outstanding: the GitHub Release pages for v0.5.0/v0.4.1/
  v0.4.0 + the earlier backfills (in-repo notes:
  `docs/RELEASE_NOTES/*.md`), attaching each pass's exe/AppImage/OCI set.

## 2026-12-07: the v0.4.1 release pass (the centering patch)

- `scripts/release.sh 0.4.1` completed green end-to-end (exit 0) after one
  incoherent first attempt: a stale shared cargo cache mixed two serde
  generations and failed a `tauri_utils` link; the cache wiped, everything
  rebuilt fresh. Preflight (the four surfaces agree on 0.4.1) → the full QA
  battery → the Windows exe rebuilt and re-gated
  (`phoenix-tekton_0.4.1_x64.exe`, 4.0 MB) → the runtime container tagged
  `0.4.1` + `latest` with CLI and editor smokes ok → the devtool door
  image rebuilt → the release-page container archive
  (`phoenix-tekton_0.4.1_oci.tar`, ~88 MB) saved → `SHA256SUMS` +
  `RELEASES.txt` regenerated → the tag `v0.4.1` anchored on both remotes.
- The pass is a PATCH: the canvas zoom cluster re-centers on the visible
  canvas (the `min-width: auto` leak let the transformed blueprint's
  natural width dictate the band's width; the band's center sat off-screen
  right, so the tools read bottom-right). The native 0.4.1 bundles staged
  ahead of the pass (`phoenix-tekton-0.4.1-1.x86_64.rpm` tracked;
  `phoenix-tekton_0.4.1_amd64.AppImage` rides the release page). The
  0.4.0 set archived mechanically into `releases/archive/`.
- Owner steps outstanding: the v0.4.0/v0.4.1 GitHub Release pages (notes
  drafted under /tmp on the build host: release-notes-v0.4.0.md and
  release-notes-v0.4.1.md), attaching the exe/AppImage/OCI sets with the
  Docker + Podman load/run notes, and the earlier pages' backfills.

## 2026-12-07: the v0.4.0 release pass (the walkthrough release)

- `scripts/release.sh 0.4.0` completed green end-to-end (exit 0): preflight
  (the four surfaces agree on 0.4.0) → the full QA battery (engine tests,
  editor typecheck + 165 editor specs, format check) → the Windows exe
  rebuilt from the current tree, staged, and re-gated
  (`releases/phoenix-tekton_0.4.0_x64.exe`, 4.0 MB) → the runtime container
  tagged `0.4.0` + `latest` with CLI and editor smokes ok → the devtool
  door image rebuilt (`phoenix-tekton-dev:latest`) → the release-page
  container archive (`phoenix-tekton_0.4.0_oci.tar`, ~92 MB) saved and
  stranger-verified (podman load, then the CLI validate + WCAG lint from
  the loaded image) → `SHA256SUMS` + `RELEASES.txt` regenerated → the tag
  `v0.4.0` anchored on both remotes.
- The pass is a MINOR (0.4.0) on the user-visible editor arc (the load door
  for outside-worked files riding with the docs): the four walkthrough
  guides with studio screenshots, the Docker + Podman container guide
  (`docs/CONTAINERS.md`, archived-image load/run for either engine, the CLI
  one-mount run, and the devtool door), the release-neutral quick start,
  and the real clone URL. The native Linux bundles staged ahead of the
  pass so its manifest wrote complete: `phoenix-tekton-0.4.0-1.x86_64.rpm`
  (tracked) and `phoenix-tekton_0.4.0_amd64.AppImage` (~98 MB, rides the
  release page).
- The 0.3.0 staged set archived mechanically into `releases/archive/` (the
  doctrine's next live run; the deletion settled before the pass so rerun
  preflights stayed green).
- Two aborted attempts before green, both environmental: the root volume
  filled to 100% during the QA battery (the linkers died of SIGBUS), and
  the first container build hit an in-container GCC internal error under
  the same pressure. Recovery per policy: unreferenced Podman images and
  build cache pruned (the running stack and every referenced image were
  untouched), regenerating caches cleared, 11 GB of headroom restored; no
  artifact of either abort reached a remote.
- Owner steps outstanding (no gh auth on this host yet): the v0.4.0 GitHub
  Release page attaching the exe/AppImage/OCI set (with the Docker +
  Podman load/run notes from CONTAINERS.md), and the v0.1.1/v0.2.0/v0.3.0
  page backfills. The phase branch pushed to origin
  (`af9ab3d..1eddbe0`), and the public `main` mirror synced the same tip:
  `scripts/publish-public.sh` green end-to-end (content gates, engine +
  editor batteries, fast-forward `df8cbab..1eddbe0` on
  github.com/PIMOSLLC/Tekton). The public walkthrough and CONTAINERS guides
  ship with this push.

## 2026-10-15: the v0.3.0 release pass (the authored handoff + the naming contract + the calm footer)

- `scripts/release.sh 0.3.0` completed green end-to-end (exit 0): preflight
  (the four surfaces agree on 0.3.0) → the full QA battery (engine tests,
  editor typecheck + 163 editor specs, format check) → the Windows exe
  rebuilt from the current tree, staged, and re-gated
  (`releases/phoenix-tekton_0.3.0_x64.exe`) → the runtime container tagged
  `0.3.0` + `latest` with CLI and editor smokes ok → the devtool door image
  rebuilt → the release-page container archive
  (`phoenix-tekton_0.3.0_oci.tar`) saved → `SHA256SUMS` + `RELEASES.txt`
  regenerated → the tag `v0.3.0` anchored on both remotes.
- The pass is a MINOR-MAJOR (0.3.0) on the owner's direction: the document
  format gains the optional card `handoff` field (the accountability line
  authored per card in the Card Inspector; the artifact's generated
  template stays the fallback); older builds refuse a handoff document.
  Batched: the status footer's stacking contract (no mid-separator jumble;
  leading CSS rails) and the naming contract (the name chip follows the
  live title; Save As… the deliberate copy; the rename door). The artifact
  also stops rendering an empty "Service design interpretation" section.
- The 0.2.0 staged set (the deterministic-zoom exe) archived mechanically
  into `releases/archive/` (the doctrine's second live run).
- Owner steps outstanding (no `gh` on this host): draft the GitHub Release
  pages for `v0.1.1`/`v0.2.0`/`v0.3.0` attaching the exe/AppImage/OCI sets
  (or point readers at the archive policy), and sync the public `main`
  mirror via `scripts/publish-public.sh` when ready.

## 2026-10-15: the v0.2.0 release pass (deterministic zoom archived in, card inspector card-only)

- `scripts/release.sh 0.2.0` completed green end-to-end (exit 0): preflight
  (the four surfaces agree on 0.2.0) → the full QA battery (engine tests,
  editor typecheck + 151 editor specs) → the Windows exe rebuilt from the
  current tree, staged, and re-gated (`releases/phoenix-tekton_0.2.0_x64.exe`)
  → the runtime container tagged `0.2.0` + `latest` with CLI and editor
  smokes ok → the devtool door image rebuilt → the release-page container
  archive (`phoenix-tekton_0.2.0_oci.tar`) saved → `SHA256SUMS` +
  `RELEASES.txt` regenerated → the tag `v0.2.0` anchored on both remotes.
- The release carries (scope: the owner tested the zoom live on dev before
  the pass): the deterministic wheel zoom, one deliberate ×1.07 cursor-
  anchored step per ~100px of accumulated scroll (the library's delta-
  coupled wheel channel sent one flick to the zoom ceiling), the zoom
  family aligned (buttons ±0.15 / double-click ±0.2), the live % readout
  on per-frame callbacks; the Card Inspector made card-only (the lane
  interpretation field left the drawer; its home is the Architect's lane
  editor); the quick start guide (`docs/QUICK_START.md`); the
  "Cards: born from slots" documentation set.
- The archive doctrine's first live pass: the 0.1.1 staged set (exe,
  AppImage, rpm, OCI archive) moved mechanically into `releases/archive/`
  by `release.sh`'s retire step, and the 0.1.0 AppImage reconstruction
  ("_0.1.0_rebuilt_") completed the archive (built from the tree of
  `df8cbab` in a worktree, moved immediately; the earlier attempt's copy
  died to the bundler's per-run dir wipe; noted as a build-host lesson).
- Owner steps outstanding (no `gh` on this host): draft the GitHub Release
  for tag `v0.1.1`/`v0.2.0` pages attaching the exe/AppImage/OCI artifacts;
  the mirror (`main`) syncs via `scripts/publish-public.sh` when the owner
  chooses.

## 2026-10-15: the archive doctrine (retired binaries are kept, not deleted)

- `releases/archive/` now exists as the local-only home for every superseded
  staged set (owner direction: old executables are RESOURCES, always
  archived, never just renamed or deleted; a new pass moves the previous
  set mechanically via `release.sh`'s retirement step, and the folder stays
  out of both remotes; gitignored for now).
- The 0.1.0 set, retired at today's pass without an archive, was recovered
  back into it: the exe (`8a11e703…`) and rpm (`47250697…`) byte-exact from
  git history, the container archive re-saved from the surviving
  `phoenix-tekton:0.1.0` image; the 0.1.0 AppImage could not be preserved
  (deleted ahead of the policy; the per-pass build path overwrites its
  ancestors); the retrieval playbook and this gap carry an owner-visible
  note in `releases/README.md`.

## 2026-10-15: the v0.1.1 release pass (the packaged preview fix)

- `scripts/release.sh 0.1.1` completed green end-to-end (exit 0): preflight
  (Cargo.toml, src-tauri/Cargo.toml, tauri.conf.json, package.json all
  agree on 0.1.1) → the full QA battery (engine tests, editor
  typecheck + 144 editor specs) → the Windows exe rebuilt from the current
  tree, staged, and re-gated (`releases/phoenix-tekton_0.1.1_x64.exe`) →
  the runtime container tagged `0.1.1` + `latest` with CLI and editor smokes
  ok → the devtool door image rebuilt → the release-page container archive
  (`phoenix-tekton_0.1.1_oci.tar`) saved → `SHA256SUMS` + `RELEASES.txt`
  regenerated → the tag `v0.1.1` anchored on both remotes.
- The fix the release carries (scope branch `fix/exe-preview-csp-protocol`,
  merged to `public-ready`): the packaged preview is interactive again on
  exe · appimage · rpm; an srcdoc iframe inherited the production CSP and
  the artifact's per-document interaction script can never match a fixed
  hash list, so v0.1.0's packaged preview rendered dead-static (the owner
  caught it: the Focus layer dropdown did nothing; dev, being CSP-free,
  always worked). The preview now travels through the shell's
  `blueprint-preview://` custom-protocol route (`set_preview_html` IPC; no
  CSP on the response); `frame-src` alone loosened; browser + web hosts
  keep the srcDoc path; the platform seam (`src/platform/previewSource.ts`)
  keeps host knowledge in the platform layer (full account:
  CHANGELOG `0.1.1`).
- The 0.1.1 native Linux bundles staged: the rpm
  (`phoenix-tekton-0.1.1-1.x86_64.rpm`, ~2.4 MB) and the AppImage
  (`phoenix-tekton_0.1.1_amd64.AppImage`, ~108 MB, rides the GitHub
  Release page); the 0.1.0 staged set retired.
- Owner steps outstanding (no `gh` on this host): draft the GitHub Release
  for tag `v0.1.1` attaching the exe, AppImage, and OCI archive; the mirror
  (`main`) syncs via `scripts/publish-public.sh` when the owner chooses.

## 2026-10-13: the release folder ships in-repo

- `releases/` now publishes its small set through the gate: the verify-gated
  exe, the rpm, `SHA256SUMS`, and the `RELEASES.txt` running narrative, with
  `releases/README.md` documenting the whole distribution (verification, the
  container load-and-run, the build paths). The two big binaries, the
  AppImage (113 MB) and the OCI container archive (93 MB), ride the GitHub
  Release page per tag: GitHub's git-blob hard limit is 100 MB, and the
  release page is the versioned, checksum-pointed home for exactly that
  weight. The main README gained the Getting-it door.

## 2026-10-13: the full distribution set (the Linux bundles + the container archive)

- The staged distribution completed: the AppImage (113 MB) and the rpm rebuilt
  natively with the print fix (the Oct-12 pair retired), the container's
  release-page archive saved (`phoenix-tekton_0.1.0_oci.tar`, an OCI archive
  that loads with podman/docker) and hashed beside the exe in `SHA256SUMS`; the
  `RELEASES.txt` running narrative carried the pass row via `release.sh`.
- Incidents worth remembering: a box-wide `podman image prune -a` retired the
  freshly-tagged release images (unreferenced = gone); the release-page
  archive became the durable artifact so box-local tags are only a
  convenience; and `release.sh` learned tag immutability: a pass past an
  existing tag reports the gap instead of re-anchoring a published tag
  (v0.1.0 stays anchored where it was cut; this pass's tooling deltas ship in
  the next version).
- The owner's GitHub Release page distributes the whole set: the
  verify-gated exe, the fresh AppImage + rpm, the container archive, and the
  checksum manifest.

## 2026-10-13: authorship documentation + the version policy

- The README gained the Authorship section (Dr. Delminquoe L Cunningham,
  UX/UI Architect & Technical Lead Developer, with Sophia™, PIM's
  trademarked internal LLM assistant) and the H1 carries the standardized
  Phoenix Tekton brand; the agent guide's protected attribution block gained
  the AI-assistant author line.
- The version policy became standing doctrine: `[Unreleased]` = the tracker,
  impact decides the bump (patch/minor/minor-major until 1.0.0); the
  CHANGELOG now carries the `[Unreleased]` section from the v0.1.0 tag
  forward.

## 2026-10-13: the v0.1.0 release pass

- `scripts/release.sh 0.1.0` completed green end-to-end (exit 0): preflight
  (coherent versions across the four surfaces) → the full QA battery (engine
  47 tests, editor 141) → the Windows exe rebuilt from the current tree,
  staged, and re-gated (`releases/phoenix-tekton_0.1.0_x64.exe`) → the
  runtime container tagged `0.1.0` + `latest` with CLI and editor smokes ok →
  the devtool door image rebuilt → `SHA256SUMS` regenerated → the tag
  `v0.1.0` anchored on both remotes.
- Fixes the release carries: the engine's print background rule (the artifact
  prints as it reads; a golden test guards it), the container build repair
  (the Tauri shell crate joining the workspace broke the toolchain stage's
  manifest load), the publish gate's self-match proof, and the
  builder-path remap that keeps internal home paths out of shipped binaries.
- The staged manifest narrative (`releases/RELEASES.txt`) gained its dated
  row; `scripts/release.sh` now regenerates both manifest files every pass.

## 2026-10-12: the public cut and the split mirror

- The GitHub repository was cut to public; honoring the standing rule, the
  CMS fragment export was retired end-to-end (engine, CLI, editor toolbar,
  tests, docs, regenerated mockups) on the `public-cut` scope branch.
- The agent guide (`AGENTS.md`) went public-safe: the protected attribution
  stays verbatim; internal infrastructure moved to the PIMOS umbrella doc.
  The `dev-server.sh` host checks went host-agnostic.
- `scripts/publish-public.sh` landed (the full battery + content gates +
  a fast-forward-only push) and proved itself twice the same morning: it
  refused a retired-export string nested inside the shipped assets, then the
  builder-home paths inside the rebuilt wasm.
- The split-mirror policy locked (owner direction): Gitea stays `origin` and
  private; GitHub publishes `main` only. `main` advanced through the phased
  stack as the phase-2 public milestone; WIP scope branches stayed internal.
- The SSH identity was repaired: the singularity key is now the default
  outbound key and the Gitea key (its pinned binding untouched); the prior
  key pair preserved as backups. GitHub + Gitea verified in both directions.

## 2026-10-12: brand + editor polish (pre-public)

- The application name standardized to "Phoenix Tekton" everywhere: the tab
  title, the Tauri window title + productName, the header wordmark, the
  welcome heading, the CLI about text, and the crate/npm descriptions.
- Latent repo defect fixed: `index.html` (the Vite entry point) had never
  been tracked; the `/*.html` artifact-zone rule was silently excluding it;
  it now ships with an explicit un-ignore.
- The row-card delete controls: the × became the trashcan (with matching
  hover tooltips); the output-format toggle became a fixed announcement chip.
- The selected card now follows its lane through row moves (the drag-reorder
  wiring the committed v1 required to compile).
- Contributor-ready story comments landed on the entry modules.