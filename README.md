# Phoenix Tekton

**Service blueprint studio**: a desktop application and headless engine that authors, WCAG-lints, and exports interactive service blueprints.

τέκτων ("builder, craftsman") is the root of "architect."

A service blueprint in Tekton is a grid: **stages** are the columns (the flow of time), **lanes** are the rows (who or what does the work), and every lane×stage intersection is one **card**. The document lives in a strict, git-friendly YAML format; the visual editor is a view of the same document; and the engine renders each blueprint as a **single self-contained HTML file**: a real interactive artifact you can hand to a client, embed in a site, or print.

[Live example: the agentic-AI e-commerce blueprint](https://www.delminquoelcunningham.com/interactive-service-blueprint-agentic-ecommerce/), rendered by this engine and deployed as-is.

## Highlights

- **Pure Rust engine** (`crates/blueprint-core`): document model, structural validation, WCAG 2.2 contrast linting, dual-format rendering; no I/O, no async runtime, and it compiles to `wasm32-unknown-unknown` (the same engine runs in the browser editor as wasm and on the CLI natively).
- **Accessibility is a gate, not a feature**: the engine lints every palette *before* rendering, so an inaccessible theme refuses to ship. 31 contrast pairs (card text and stage tags against every lane tint) get AA/AAA verdicts; a failing tint carries an engine-computed replacement suggestion.
- **Headless-first authoring**: the YAML document is the blueprint; the editor, the CLI, and the engine all read the same artifact. A blueprint can be written entirely by hand or scripted, with no GUI required.
- **Self-contained exports**: one HTML file, zero external requests, print-ready, keyboard-complete, `prefers-reduced-motion` aware; the CLI exports HTML, **PDF** (headless print), and **JSON** alongside the YAML the studio authorships.
- **Three tiers of theme**: the light default, a dark studio preset, and two AAA high-contrast presets (7:1 on normal text), all audited by dedicated engine tests.

![The Tekton studio — the build canvas with the example blueprint, the architect panel open](design/mockups/tekton-default.png)

## Updates & feedback — the studio stays in touch

The rail's **Studio** group (bottom of the expanded menu) keeps the app honest
about its own state without the app *ever* phoning home:

- **Check for Updates** — the studio's **only network call**: one anonymous
  look at the release manifest, at boot at most once a day, never a popup.
  A newer release raises a clickable `UPDATE · <version>` light in the status
  footer and a badge on the rail item; the rail verb opens the details.
  Downloads stay **manual** (the exe/rpm ships on the
  [Release page](https://github.com/PIMOSLLC/Tekton/releases); containers:
  `podman pull phoenix-tekton:latest`).
- **Send Feedback** — two doors that send nothing from the app: your own mail
  app (subject pre-filled with the version) or the
  [public tracker](https://github.com/PIMOSLLC/Tekton/issues). The blueprint
  never leaves the box.

![The expanded rail with the Studio group — Check for Updates carries the release badge; the status footer glows the update light](design/mockups/tekton-studio-group.png)

![The update check: a newer release is out — manual downloads, no auto-update](design/mockups/tekton-update-available.png)

![The feedback door: email the studio or open the public tracker — nothing leaves the box](design/mockups/tekton-send-feedback.png)


## Quick start

**Run the studio in a container** (no native toolchain needed):

```sh
git clone https://github.com/PIMOSLLC/Tekton.git
cd Tekton
podman build -t phoenix-tekton .      # or: docker build -t phoenix-tekton .
podman compose up -d                  # → open http://localhost:6041
# Docker users: docker compose up -d
```

**Or run the released container without building anything** (the OCI archive
on the Release page loads with either engine): see
**[docs/CONTAINERS.md](docs/CONTAINERS.md)**, the Docker + Podman container
guide (studio, CLI, and the build-environment door).

**Run the editor from source** (the wasm engine ships pre-built with the repo; refresh it with `npm run wasm` after engine changes):

```sh
npm install && npm run dev            # → http://localhost:6041
```

**Use the CLI** (headless and CI-friendly: validate, lint, render):

```sh
cargo run -p tekton-cli -- validate fixtures/agentic-ai-ecommerce.yaml
cargo run -p tekton-cli -- lint fixtures/agentic-ai-ecommerce.yaml
cargo run -p tekton-cli -- render fixtures/agentic-ai-ecommerce.yaml -f standalone
# → fixtures/agentic-ai-ecommerce-standalone.html; open it in any browser
```

**Desktop installers** (AppImage / rpm / Windows exe) ship with each release.

## The three surfaces

| Surface | What you use it for | Where it lives |
|---|---|---|
| **Visual editor** | Authoring, layout, and theming in the pushed-panel studio | `npm run dev`, or the desktop installers |
| **YAML document** | Headless authoring, versioning, review | `templates/starter.yaml` is the commented starter: **[docs/AUTHORING.md](docs/AUTHORING.md)** |
| **`tekton` CLI** | CI gates, scripted pipeline, batch rendering | Validate → lint → render; **[docs/CLI.md](docs/CLI.md)** |

## Authoring, in one glance

```yaml
meta:
  eyebrow: "Service blueprint · project"
  title: "My first service blueprint"
  intro: >-
    Frame the service, the scope, and the moment you are designing for.

stages:                                  # the columns, ordered
  - { id: discover, name: Discover, blurb: "How the need appears" }

lanes:                                   # the rows: one card per stage, in order
  - id: agents
    kind: agents                         # customer | frontstage | agents | backstage |
                                         # systems | data | governance | outcome
    name: "AI agents"
    divider: "— Line of interaction —"
    cards: [...]                         # exactly one card per stage

note:                                    # strongly encouraged: evidence honesty
  label: "Scope and evidence:"
  body: >-
    What the blueprint assumes; what is measured versus intended.
```

Themes may be omitted entirely (you get the default palette, still linted), tuned token-by-token in the editor's Theme panel, or swapped with one-click presets.

## Documentation

| Document | Contents |
|---|---|
| [**docs/QUICK_START.md**](docs/QUICK_START.md) | The short path: boot the studio, shape stages and lanes, fill card slots, preview, and export your first blueprint in ten minutes |
| [**docs/WALKTHROUGH_FIRST_BLUEPRINT.md**](docs/WALKTHROUGH_FIRST_BLUEPRINT.md) | The beginner walkthrough: boot to exported artifact, every step and screen as screenshots from the running studio |
| [**docs/WALKTHROUGH_THEMING.md**](docs/WALKTHROUGH_THEMING.md) | Theme presets, token tuning, and reading the WCAG contrast verdicts like a gate |
| [**docs/WALKTHROUGH_EXPORT_AND_SHARE.md**](docs/WALKTHROUGH_EXPORT_AND_SHARE.md) | The artifact out in the world: the export pair, embeds, print, and the zero-requests check |
| [**docs/WALKTHROUGH_CLI_CI.md**](docs/WALKTHROUGH_CLI_CI.md) | The headless engine for beginners: the three commands, real output, and a pipeline gate |
| [**docs/AUTHORING.md**](docs/AUTHORING.md) | The complete YAML authoring format: every field, the lane kinds, the theme token inventory, and the engine's structural rules |
| [**docs/EDITOR.md**](docs/EDITOR.md) | The studio user guide: document lifecycle, panels, theme editor, contrast-lint workflows, and canvas controls |
| [**docs/CLI.md**](docs/CLI.md) | The `tekton` CLI: commands, flags, output naming, exit behavior, and container usage |
| [**docs/CONTAINERS.md**](docs/CONTAINERS.md) | The Docker + Podman container guide: run the released archive, build from source, the CLI one-mount run, and the build-environment door |
| [**docs/ARCHITECTURE.md**](docs/ARCHITECTURE.md) | The five-layer architecture, the pure-engine contract, and how editor/CLI/desktop all ride the same engine |
| [**docs/DESKTOP_RELEASES.md**](docs/DESKTOP_RELEASES.md) | Building the Windows exe from Linux: the frontend-embedding rule and the verify gate |
| [**CONTRIBUTING.md**](CONTRIBUTING.md) | Dev setup, QA gates, conventions |
| [**CHANGELOG.md**](CHANGELOG.md) | Release history |

## Getting it

Downloads live in the staged, checksummed set under [`releases/`](releases/README.md): the Windows exe, the Fedora rpm, the container usage, and `SHA256SUMS` to verify any download. The portable AppImage and the load-anywhere container archive attach to the [GitHub Release page](https://github.com/PIMOSLLC/Tekton/releases) per tag.

## Accessibility

Tekton exists because the accessible artifact is the artifact: exported blueprints are keyboard-complete (focusable cards, `aria-expanded`/`aria-controls` drawer wiring, live-region announcements), honor `prefers-reduced-motion`, and print correctly. The engine's WCAG 2.2 contrast linter (relative-luminance per the spec, large-text thresholds per SC 1.4.3) runs at authoring time and refuses to render an inaccessible palette. See [docs/AUTHORING.md](docs/AUTHORING.md) and the lint terminal in [docs/EDITOR.md](docs/EDITOR.md).

## Contributing and security

Contributions are welcome; see [CONTRIBUTING.md](CONTRIBUTING.md). The QA gate is **typecheck → test** (plus `cargo test` for the engine). Security concerns: [SECURITY.md](SECURITY.md). This project follows the [Contributor Covenant](CODE_OF_CONDUCT.md).

## Authorship

Phoenix Tekton was created by **Dr. Delminquoe L Cunningham**, UX/UI Architect
& Technical Lead Developer of Phoenix Inceptions Media LLC, with the
assistance of **Sophia™**, Phoenix Inceptions Media's trademarked internal
LLM assistant.

*Sophia is a trademark of Phoenix Inceptions Media LLC.*

## License

Released as open source under **[MIT OR Apache-2.0](LICENSE)**.

> The PIN-era note: phoenix-Tekton will eventually ship as a module of the Phoenix Insight Nexus product family, and the licensing of that integrated edition will be reviewed when the integration begins. This repository's code remains dual MIT OR Apache-2.0 until then.

Copyright © 2026 Phoenix Inceptions Media LLC.