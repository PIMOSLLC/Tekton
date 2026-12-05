# Walkthrough: the CLI and CI (the headless engine)

Everything the studio does, the `tekton` command-line tool does too, with no
window and no clicking: validate a document, lint its theme, render the
artifact. If the words "CLI" or "CI" are new: a CLI is a tool you run by
typing a command in a terminal; CI (continuous integration) is the robot that
runs those commands automatically on every change, so mistakes surface before
a human reviewer ever sees them.

This walkthrough runs the three commands once each, reads their output, and
wires them into a pipeline. Time: 10 minutes.

**Before you start**: the repo checked out, and a terminal in its root. The
engine needs Rust (`cargo`, from [rustup](https://rustup.rs)); the container
route at the end needs Podman or Docker and nothing else.

---

## 1 · The three commands, once each, in order

### `validate`: is the document shapely?

```sh
cargo run -p tekton-cli -- validate fixtures/agentic-ai-ecommerce.yaml
```

Runs the engine's structural validation only: lanes, stages, card slots (each
lane must hold exactly one card per stage), references. Problems print as
`[error]`/`[warning]` rows that name the offending card; success prints the
document's summary shape.

Use it first, always before anything else: it is the spell-check of the
document layer.

### `lint`: is the theme readable by everyone?

```sh
cargo run -p tekton-cli -- lint fixtures/agentic-ai-ecommerce.yaml
```

Checks every color pair in the document's theme against WCAG 2.2 contrast
thresholds (card text and stage tags against every lane tint; 31 pairs on the
shipped example), and prints one verdict row per pair:

```
  AA ok    AAA no [normal] cards: #141b3d on #f3f0ff = 10.21:1
 AA FAIL    AAA no [  small] stage tags: #566783 on #ffffff = 4.13:1 (suggested fg: #4a5568)
```

Reading it like the studio's terminal: the **AA** column is the ship/no-ship
verdict, the **ratio** is the measured contrast, and a failing pair carries
the engine's **suggested fg**, the nearest passing replacement.

Exit codes are the contract: **0 when the theme passes AA, 1 on any failure**.
That single number is what a pipeline gates on.

Machines can read it too: `lint --json` prints pure JSON on stdout (the full
findings report, suggestions included); the human summary moves to stderr so
the pipeline stream stays clean.

### `render`: make the artifact (and double as the final gate)

```sh
cargo run -p tekton-cli -- render fixtures/agentic-ai-ecommerce.yaml -f standalone
```

Writes `fixtures/agentic-ai-ecommerce-standalone.html`: the same
self-contained interactive artifact the studio's Export produces. Open it in
a browser; nothing external is requested.

Note what render is *not*: never "just format it". Before writing a byte it
runs validate, then the WCAG lint, and **refuses** on a broken document or an
AA-failing theme. Inaccessible blueprints cannot ship accidentally, even from
a script.

## 2 · Wire the gate into CI

The engine trio is boring on purpose: three commands, three exits. A gate for
a GitHub Actions workflow:

```yaml
- name: Blueprint gate
  run: |
    cargo run -p tekton-cli -- validate my-blueprint.yaml
    cargo run -p tekton-cli -- lint my-blueprint.yaml
    cargo run -p tekton-cli -- render my-blueprint.yaml -f standalone
```

If any step fails structurally or fails the contrast gate, the pipeline stops
with a log a reviewer can read (`[error]` rows and the failing ratio, with
the suggested color). A stricter machine-readable variant:

```yaml
- name: Contrast verdicts (machine)
  run: cargo run -p tekton-cli -- lint --json my-blueprint.yaml
```

## 3 · The container route (no Rust on the machine)

The release container carries the engine and the CLI; bind-mount a folder in,
and Tekton writes the artifact out:

```sh
podman run --rm -v ./out:/out phoenix-tekton tekton render my-blueprint.yaml -f standalone
```

`my-blueprint.yaml` sits in `./out` next to where the result lands
(`./out/my-blueprint-standalone.html`). Docker works identically
(`docker run …`). This is the route for build farms, locked-down machines, and
"render fifty blueprints overnight" batch jobs.

## 4 · The mental model, all surfaces on one engine

The visual editor, the studio's Export, and the CLI do not agree by policy;
they are *one* engine called three ways:

| Surface | What you use it for |
|---|---|
| Visual editor | authoring, theming, seeing the gate live |
| Export button | one artifact pair, now |
| `tekton` CLI | scripts, pipelines, batch, the CI gate |

![The YAML source panel in the studio: the same document the CLI reads, editable live](assets/walkthrough-08-yaml-source.jpeg)

The YAML document is the source of truth in all three; every export is
reproducible from it. The studio's YAML panel (above) is the same document
the CLI reads, which is why a blueprint can be written by hand in an editor
and loaded straight into the studio, and vice versa.

---

## Where to go next

- **[CLI.md](CLI.md)**: every flag, format, and container detail
- **[AUTHORING.md](AUTHORING.md)**: write documents by hand, no GUI at all
- **[Walkthrough: your first blueprint](WALKTHROUGH_FIRST_BLUEPRINT.md)**: if
  you landed here first, that tour is the GUI sibling of this one
