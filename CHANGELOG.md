# Changelog

All notable changes to Phoenix Tekton are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versioning follows
[SemVer](https://semver.org/spec/v2.0.0.html).

## [Unreleased] (the tracker)

The queued phase-3 arcs accumulate here; a release pass stamps the section
with its version and date. Docs/tests/tooling-only moves = patch; every
user-visible arc = minor; breaking document/export contracts = minor-major
until 1.0.0 (document-format + PIN-integration stability).

### Editor: the standalone chips retire; the footer's FORMAT light speaks alone

- The export format was announced TWICE in chip chrome (the header's
  "Standalone" pill beside the document name AND the toolbar's between Load
  YAML and Build/Preview); owner direction: both read as buttons. Both
  retire: the header is pure identity (brand + document name + save state),
  the toolbar carries only controls, and the footer's `FORMAT · STANDALONE`
  light is the announcement's single home. Tests follow: the header
  specifies "no format chip; the footer light carries it". Patch-bound
  (rides 0.6.1).

### Editor: the new dialogs shed their em dashes; the update card cancels

- The three 0.6.0 dialogs speak the scrubbed voice (colon and paren
  phrasing, no em dashes): the welcome invitation's three choice-cards, the
  update card's story line, and the feedback door (including the mailto
  subject, which reads `Phoenix Tekton <version> · <host> feedback`). The
  update card's ghost "Skip" becomes a plain **Cancel** beside View notes /
  View release; the footer light's tooltip follows. Patch-bound (0.6.1).

## [0.6.0] - 2026-12-07

The studio gains a voice: an **update door** (one anonymous manifest look,
never an auto-download — a newer release raises a footer light and a rail
badge) and a **feedback door** (email or the public tracker; the blueprint
never leaves the box). The four-format UI polish arcs ride along: the Save As
dialog's format dropdown, the theme-aware brand mark, the widened welcome
invitation, honest build labels, and the release notes read the release. A
minor: every queued arc was user-visible.

### Editor: the STUDIO group — the studio gains a voice and an update door

- **Check for Updates** rides the rail's new Studio group (after a hairline,
  following Ship): the studio's ONLY network call — one anonymous look at
  `releases/version.json`. At boot: at most once per 24h, never a popup — a
  newer release raises a clickable footer light (UPDATE · 0.6.0) and a badge
  on the rail item; the rail verb opens the modal (installed / latest /
  releases door / Skip — remind me on boot). Downloads stay manual;
  `podman pull phoenix-tekton:latest` for containers; PIN hosts never
  self-check (Nexus manages updates). The release pass now writes the
  manifest beside RELEASES.txt (`scripts/release.sh`).
- **Send Feedback** is the second door: two choices that send nothing from
  the app — the user's mail app (subject pre-filled:
  `Phoenix Tekton <version> · standalone — feedback`) or
  `github.com/PIMOSLLC/Tekton/issues`. The blueprint never leaves the box;
  the attached context is version + host mode, nothing else.

### Editor: the build label reads the release

- The status footer's brand line and the engine chip's tooltip hardcoded the
  stale version ("Phoenix Tekton · 2026 · Build 0.3.0" and
  "blueprint-core v0.3.0") while the workspace and the engine sat at 0.5.0;
  both now read the release (Build 0.5.0, blueprint-core v0.5.0).

### Docs: the app captures its own face — real screenshots replace the drawn mockups

- The studio's public face refreshes from the app itself: five fresh
  1440×900 captures (the boot invitation with its three choice-cards, the
  default studio with the architect panel, the expanded rail menu, the
  canvas focus view, and the Save-As format dialog) replace October's
  hand-drawn SVG mockups — retired outright, generator script with them;
  README embeds the real build canvas.
- The studio group joins the picture set: the updated rail with its badge,
  the update modal's current and available states, and the feedback door
  capture the new surfaces. README gains the Updates & feedback tour.

### Release: the archive doctrine retires — superseded staged sets remove outright

- A release pass now DELETES the superseded staged set outright (owner
  direction, 2026-12-07, replacing the archive doctrine): `docs/RELEASE_NOTES/`,
  the GitHub Release pages, and the repo's committed `SHA256SUMS` rows carry
  the record; any retired artifact rebuilds verified from its tag.
  The 1.2G box archive of six retired sets left the build host, and the
  manifest globs never see retired files.

### Docs: the release-hygiene sweep

- The `[Unreleased]` tracker stops denying its own queue ("Nothing queued
  yet." beneath six queued sections); the release narrative drops its echoed
  0.4.1 row; the staged 0.5.0 exe joins the tracked set its manifest already
  hashed; the agent guide's header re-dates (v0.5.0, 2026-12-07).

### Editor: the welcome invitation carries its aspect

- The welcome modal widens to max-w-4xl: the three starts (wizard, example,
  open-a-file) read as three choice-cards under the brand row instead of
  squeezed tiles in a narrow column; padding, footer, and Esc behavior
  unchanged.

### Editor: the Save As dialog gains the format dropdown (and its icon tells the truth)

- The copy dialog now reads the export axis through a **format dropdown**
  (YAML: the data layer; JSON: the structured layer; HTML: the interactive
  artifact; PDF: the print edition), with the dialog retitling itself per
  choice: data formats read "Save a copy as…" while the artifact formats
  read "Export the artifact as…" (the export copy does not touch the
  document's saved state, and the confirm button says Export). The card
  widens (max-w-xl) and the fields get the outlined treatment
  (`tk-modal-dialog` inputs: visible border, hover, the shared focus ring)
  so the file-name box plainly announces itself; the resolved file name
  prints in full beneath it.
- The nav's Save As… icon swaps FileDown for **SaveAll** (the two-floppy
  copy mark) so it stops reading as a second download beside Export's tray;
  EDITOR.md gains the verb table (Save / Save JSON / Save As… / Export in
  one sentence).
- The nav's brand mark becomes a component with **theme-aware ink and
  tile**: the asset's baked hexes retire into three tokens
  (`--color-tekton-mark-ink` / `--color-tekton-mark-accent` /
  `--color-tekton-mark-paper`, branded defaults at :root); the dark theme
  flips the tile to the shell surface with inverted ink, and any theme can
  remap the tile without touching the files.

### Editor: Save As carries the whole export contract

- The "Save a copy as…" dialog widens from the two data layers to the full
  format axis: **YAML · JSON · interactive HTML · PDF**. An HTML copy is the
  same self-contained artifact the Export writes, under a chosen name; a
  PDF copy stages the print dialog over the artifact (the browser's own
  Save-as-PDF, no client-side writer; the engine's print stylesheet does
  the layout). Naming follows the family contract: data copies keep
  `name.yaml`/`name.json`, artifact copies carry `name-standalone.html` /
  `name-standalone.pdf`; typed extensions are replaced, never doubled. The
  dialog states each format's intent in one line before the choice, and
  data copies still read the work "saved" while HTML/PDF copies remain
  honest exports (the dirty dot stays truthful).

## [0.5.0] - 2026-12-07

The four-format export release: the CLI's render axis now produces the
whole export contract (interactive HTML, the JSON structured layer, and the
**PDF print edition**), with Chromium riding the runtime container so
Docker and Podman users print out of the box. A minor: a new user-visible
CLI capability arc.

### CLI + containers: the four-format export axis

- `tekton render -f pdf` prints the standalone page through a headless
  Chromium-family engine: discovered via PATH
  (`chromium` / `chromium-browser` / `google-chrome-stable`) or
  `TEKTON_PDF_BROWSER` for any binary or wrapper; a missing engine prints
  both routes (install/upstream, or `-f standalone` + print from any
  browser) and exits 1. The pure engine is untouched: the print pass is
  CLI orchestration over the same artifact the browser prints.
- `tekton render -f json` writes the structured document layer
  (`<stem>-document.json`), the machine payload that round-trips into the
  studio and the engine, gated by structural validation.
- The runtime container image ships Chromium, so `render -f pdf` works for
  Docker and Podman users out of the box; the release pass gained a fourth
  container smoke: print the shipped fixture to PDF and refuse a zero-byte
  output.
- The walkthrough export guide opens with the four-exports table; CLI.md
  documents the axes, CONTAINERS.md the container one-liners.
- The release notes live in the repository now: `docs/RELEASE_NOTES/`
  carries each tagged pass's GitHub page text (v0.4.0, v0.4.1, v0.5.0), so
  the pages the release publishes are themselves published history.
## [0.4.1] - 2026-12-07

The centering patch: the canvas zoom cluster re-centers on the canvas you
can actually see. A flexbox `min-width: auto` leak let the transformed
blueprint's natural width dictate the canvas band's layout width, so the
band (and its true center, where the cluster pins) sat off-screen to the
right; the tools read bottom-right on every ordinary window. `min-w-0` in
the workspace chain returns the band to the visible window; verified live
(band = window minus the nav, cluster center = band center). The four
walkthrough screenshots were retaken so the guides carry the centered
cluster.

## [0.4.0] - 2026-12-07

The walkthrough pass: four beginner-first guides with screenshots from the
running studio, the Docker + Podman container guide, and the editor's load
door for outside-worked files riding along as the user-visible arc. The docs
went release-neutral and the README carries the real clone URL; the release
set grows the Docker and Podman run directions that load the archive from
either engine.

### Editor: the load door for outside-worked files

- Loading a blueprint written outside the app gets always-visible doors:
  the toolbar's **Load YAML** button (the working loop's door: same Open
  Blueprint flow, discard-guarded, `.yaml`/`.json` auto-detected) and a
  third action card on the boot invitation ("Open a blueprint file"). The
  welcome modal now offers all three starts: guided wizard, finished
  example, or your own file. The nav's Open stays the lifecycle hub;
  specs pin the door and the welcome card.

### Docs: the walkthrough series (the beginner-first tours)

- Four walkthrough guides give new users the hands-on path the reference
  docs assume: **your first blueprint** (boot to exported artifact, every
  step and screen), **theme it and pass the WCAG gate**, **export, share,
  and print**, and **the CLI and CI**. Each guide states its time, its
  prerequisites, defines its terms, shows the actual screens, and ends with
  routes onward; no service-design jargon is assumed anywhere.
- Eleven screenshots from the running studio land in `docs/assets/` and
  ship with the docs: the welcome invitation, the studio and its navigation,
  four setup-wizard moments, the Card Inspector, the theme panel, the
  contrast-lint verdicts, and the live render with its card drawer open.
- The quick start's doors go release-neutral: stale version-pinned example
  commands (an old rpm tag and container tag) now point at
  [releases/README.md](../releases/README.md) so the guide stops rotting at
  every pass; the README gains the real clone URL and the walkthrough rows
  in its documentation table.

### Docs: the Docker + Podman container guide

- New **CONTAINERS.md**: both engines documented as equals, from the
  released OCI archive (verify, load, run, stop, upgrade) to build-from-
  source and compose, the CLI one-mount run (with the SELinux `:Z` note and
  its Docker mirror), the `phoenix-tekton-dev` build-environment door
  ("see how it was all built"), a which-door-when table, and the three
  classic troubleshooting answers. Beginners need no prior container
  vocabulary: the terms are defined on first use.
- The mirrors land where users actually look: the README quick start gains
  the Docker line and the container-guide link, the quick start's boot
  table offers the Docker door, CLI.md's container section points at the
  guide, and releases/README.md's archive block carries full mirrored
  load/run commands for both engines.

## [0.3.0] - 2026-10-15

The card-accountability pass: the handoff becomes authorable (a document-
format change, hence the minor-major), the blueprint's name follows its
title, and the status footer reads calm at every width.

### Engine + editor: the authored handoff (document-model arc)

- The drawer's HANDOFF is authorable now; the accountability line was a
  hardcoded template (the only drawer text nothing could write). Each card
  carries an optional `handoff:` (the author's voice, entered in the Card
  Inspector beside title and blurb, where it belongs); the
  artifact's drawer uses the authored line when present and the generated
  template when not, so even a half-authored blueprint always reads an
  accountability line into the next stage. The document format gains the
  optional field (existing documents load byte-identical; the strict model
  means older builds refuse a handoff document, hence a minor-major
  release: 0.3.0).
- Two artifact defects fixed with it: an empty lane interpretation no
  longer renders its "Service design interpretation" heading with an empty
  paragraph (the headed nothing in the owner's screenshot); the starter
  teaching template gains one authored-handoff example (YAML + JSON
  parity). The wasm bindings rebuilt with the engine.

### Editor: the status footer stacks, never jumbles

- The footer's identity holds at width: the brand reads ONE line (nowrap +
  ellipsis: it never wraps mid-separator into clipped stacked lines, the
  jumble the owner caught in 0.2.0's narrow viewport); when the row is too
  narrow for brand + all five lights (the autosave stamp is wide), the
  footer stacks: the lights capsule moves wholesale onto a second,
  right-anchored row and, when narrower, wraps its lights into tidy
  internal rows (the capsule yields before the brand does). The
  inter-light divider became each light's leading CSS rail: a stacked row
  starts with its own rail and never strands a hanging "|" at a row's end
  (the wrap-boundary blemish the screenshots exposed).

### Editor: the blueprint's name is editable, and it IS its title

- The naming contract finally matches the words: the header's name chip now
  follows the Title field LIVE (it used to stick to a saved/remembered file
  name forever; the owner's exact question was "how do I change the current
  blueprint name?"), every Save/Save-JSON/Export derives the file name from
  the live title (a retitle renames at the next save), and the header chip
  is the rename door: one click opens the Visual Architect focused on the
  Title field. **Save As…** lands in the nav's Document group: the
  deliberate copy (a name + YAML/JSON of your choice, saved once; the
  blueprint's own name stays its title), on the shared ModalCard frame with
  the resolved file name announced. Specs pin all four behaviors; the docs
  state the contract.

## [0.2.0] - 2026-10-15

The canvas-feel and card-ownership pass: the wheel zoom becomes deliberate
(the owner tested it live), the quick start guide lands, the Card Inspector
carries only card-level edits, and every retired release binary now archives.

### Editor: canvas behavior

- Wheel zoom is deterministic (owner-reported: the wheel jumped to the
  zoom ceiling in one flick). The library's wheel channel couples the step
  to the raw delta magnitude: a Chrome notch's ≈±100px delta × the 0.15
  step asked for +15 per tick. That channel is replaced by a quantized wheel
  channel that owns the canvas: micro-ripples bank into a residue; each
  ~100px crossing fires exactly one multiplicative step (×1.07,
  cursor-anchored, clamped 15%–300%, 100ms easeOut / 0ms under
  `prefers-reduced-motion`; Firefox line-mode deltas convert at the line
  height; horizontal-dominant wheel swipes never masquerade as zoom). The
  zoom family aligns (buttons ±0.15, was the library's +0.5 default;
  double-click ±0.2, was 0.4), and the % readout now tracks the library's
  per-frame `onTransform` callbacks, so the live number never drifts from
  the canvas.

### Editor: the Card Inspector is card-only

- The lane-interpretation field that rode in the Card Inspector is removed;
  a lane-level edit does not belong in a card-level drawer (the owner's
  catch). The interpretation's single editable home is the Architect panel's
  lane editor, where it already lived; the hook's one-purpose
  `setInterpretation` op leaves the surface with it. The exported artifact's
  reader drawer keeps showing the lane interpretation as before.
- A regression spec pins the contract: no lane-level control ever rides in
  the card drawer.

### Documentation

- The quick start guide (`docs/QUICK_START.md`) is the short path from
  install to a first export: three boot doors, the two-minute recipe
  (shape stages → shape lanes → fill dashed slots → preview → export),
  the born-from-slots model, and the preview gate; linked from the README's
  docs table and the top of the user guide.
- The card model is stated end to end in the user guide: a new
  "Cards: born from slots" section in `docs/EDITOR.md` closes the gap
  (a card is born by clicking the dashed Untitled slot at its lane × stage
  intersection and giving it a title; there are no add/remove-card
  controls, stages and lanes make slots, and empty slots are the work list
  and the preview/export gate), with `docs/AUTHORING.md` cross-linking the
  format-level rule. The Build canvas's always-visible toolbar hint names
  the creation affordance directly ("dashed slots create") instead of
  leaving the only hint to the gate banner that shows while slots remain
  unfilled.

### Release discipline: tooling + docs

- Retired release binaries archive instead of dying: every pass MOVES the
  superseded staged set into `releases/archive/` (a local-only, gitignored
  resources folder for now; owner direction). `scripts/release.sh` performs
  the move (tracked exe/rpm leave the index with it); the checksum manifest
  stays archive-free by construction; the retrieval-and-verification
  playbook lives in `releases/README.md`. The 0.1.0 retired set landed there
  when the policy landed: the exe and rpm recovered byte-exact from git
  history, the container archive re-saved from the surviving
  `phoenix-tekton:0.1.0` image (the 0.1.0 AppImage predates the policy; see
  the README note).

## [0.1.1] - 2026-10-15

The packaged preview pass: one bug, every desktop surface.

### Fixed (desktop)

- The packaged preview is interactive again (exe · appimage · rpm): the
  artifact's per-document interaction script was refused inside the preview
  frame because an srcdoc iframe inherits the production CSP, whose fixed
  hash list can never cover a per-document script, so the v0.1.0 exe
  rendered a dead-static preview (the owner caught it on the Focus
  layer dropdown; the dev server, CSP-free, always worked). The
  preview now travels through a `blueprint-preview://` custom-protocol
  route in the desktop shell (`set_preview_html` IPC, no CSP on the
  response); the browser and web hosts keep the srcDoc path, the app CSP
  stays strict (only `frame-src` loosens), and the platform seam
  (`src/platform/previewSource.ts`) keeps host knowledge in the platform
  layer only. Focus layer / Show all stages / card drawer verified live
  under the exact production CSP in a Chromium engine; the exe carries the
  same shell code.

## [0.1.0] - 2026-10-12

First public release: the blueprint engine, the visual editor, the CLI, and
the desktop shell. One document format, one engine, three surfaces.

### Engine: `blueprint-core` (pure Rust, wasm32-clean)

- The document model: strict serde (YAML canonical, JSON round-trip) over
  `meta` / `stats` / `stages` / `lanes` (8 semantic kinds) / `note` / `theme`
- Structural validation with card-positioned issues
- The WCAG 2.2 contrast linter: every card-text and stage-tag pair against
  every lane tint, AA + AAA verdicts, spec-accurate relative luminance and
  large-text thresholds, engine-computed replacement suggestions
- Rendering (full standalone HTML, the self-contained artifact) with the
  refusal gate: an inaccessible or malformed document never ships as HTML
- Print fidelity: the artifact prints AS it reads. The shipped `@media
  print` rules force exact print colors, so the navy band, the line-of-
  interaction bands, and the lane tints land on paper (a golden render test
  guards the rule against regression)
- The CMS fragment export retired at the public cut; one render target
  remains, with the format axis kept as a positional API slot
- 34-token theme system with audited presets: light default, dark studio,
  and two AAA high-contrast themes
- 46 tests: unit, structural golden assertions, preset audits,
  starter-seed parity, CLI integration

### Editor (React 18 + Vite + TypeScript strict)

- The studio shell: collapsible StudioNav + pushed, resizable panels
  (280–760px) + the workspace column (header · toolbar · canvas · docked
  terminals · StatusFooter)
- The document lifecycle: starter/example picker, the guided setup wizard,
  Open with YAML/JSON auto-detect, Save / Save JSON named from `meta.title`,
  dirty tracking with confirm-on-New/Open, `beforeunload` guard, and
  localStorage autosave recall
- The Visual Architect panel: lane list, card inspector, per-lane tints with
  warn-and-fix (inline AA verdicts + *Apply suggested color*)
- The Theme panel: all 34 tokens grouped, live contrast verdicts, guarded
  preset apply
- The contrast-lint terminal: docked, boot-closed, footer light always
  visible; navigable findings
- The canvas: dot-grid toggle, pan/zoom with tabular-numeric readout, true
  fit-to-view (with fit-on-init), bottom-center controls
- Export as the pair: the self-contained standalone HTML + the data layer
  (.yaml/.json)
- Row-card delete controls carry the trashcan with matching hover tooltips
  (accessible names word-for-word); the toolbar's output-format group became
  a fixed announcement chip
- Contributor-ready story comments on the entry modules (the composition
  root's ownership map, the host-bootstrap rule, the push-layout primitive,
  the rail contract, the feedback floor)

### Desktop and distribution

- The Tauri 2 shell for Windows (x64 exe) and Linux (AppImage, rpm)
- The strict webview CSP with hash-allowlisted scripts and wasm-safe eval
- The `custom-protocol` build gate: a plain-cargo cross-compile cannot
  silently ship a dev-mode exe (`scripts/verify-windows-exe.sh` refuses it:
  every built asset must be present in the binary)
- The container image (Podman/Docker): the studio + CLI, wasm built fresh
- The container builds again end-to-end: the Tauri shell crate joining the
  workspace had broken the toolchain stage's manifest load; the stage ships
  the manifest and never builds the GUI (the browser boundary stands)

### Release tooling

- `scripts/publish-public.sh`, the QA-gated only door to the public mirror:
  content gates (the retired export and the build-host internals refuse),
  the full battery, fast-forward-only pushes (public history is append-only)
- `scripts/release.sh`, the gated release pass: preflight (branch, clean
  tree, four-surface version coherence) → QA → the verify-gated exe (staged
  + re-gated) → version-tagged containers + smokes → the staging manifest
  (SHA256SUMS + the RELEASES.txt running narrative) → the v-tag on both
  remotes → the owner-step report

### Documentation

- The public docs set: AUTHORING, EDITOR, CLI, ARCHITECTURE,
  DESKTOP_RELEASES, CONTRIBUTING, SECURITY, this changelog
- `docs/PUBLICATION_LOG.md`, the running record of everything that moves to
  either remote (the split mirror: internal Gitea origin = the source of
  truth; the public GitHub mirror = main only)