# Walkthrough: export, share, and print the artifact

The blueprint you authored is not the deliverable. The deliverable is the
**rendered artifact**: one self-contained HTML file that opens in any browser,
reads well with a keyboard or a screen reader, prints on paper, and asks for
nothing from a server. This walkthrough takes the artifact out of the studio
and into the world.

Time: 5 minutes.

**Before you start**: a blueprint with green status lights (Structure · Valid,
WCAG AA · Pass). If a light is red, the gate (not a taste police) will stop
the render; see **[Walkthrough: theme it](WALKTHROUGH_THEMING.md)** and the
structure counter in the footer.

---

## 0 · The four exports, one glance

Every blueprint exports as a matched set; the format is a choice per use:

| Format | What it is | Where it comes from |
|---|---|---|
| **Interactive HTML** (`-standalone.html`) | The artifact: one file, opens anywhere, keyboard-complete, drawer, focus layer | **EXPORT** in the studio, **Save As → HTML**, or `tekton render -f standalone` |
| **YAML** (`-document.yaml`) | The canonical authoring document; this IS the blueprint | **Save** in the studio, or the Export pair |
| **JSON** (`-document.json`) | The same document in structured form (the machine payload) | **SAVE JSON**, the Data switch on Export, `Save As → JSON`, or `tekton render -f json` |
| **PDF** (`-standalone.pdf`) | The print edition: same content, paper layout, made for handouts | **Save As → PDF** (the browser's Save-as-PDF dialog follows), **Preview → Print / Save PDF**, or `tekton render -f pdf` (needs a headless engine; the container image ships one) |

The gate applies to all of them: an inaccessible theme refuses to render in
any format.

---

## 1 · Export the pair

Nav (SHIP group) → **EXPORT**. Tekton writes two files:

| File | What it is |
|---|---|
| `your-blueprint-standalone.html` | The interactive artifact: this is what you share |
| `your-blueprint.yaml` (or `.json`) | The data layer: the editable document, for versioning and re-loads |

The name comes from the blueprint's title, slugified (spaces become dashes,
lowercase), and it follows the live title: rename the blueprint and the next
save under the new name. The JSON form is the same document in structured
format; the toolbar's **Data: YAML | JSON** switch chooses which the export
carries.

> Where did the files go? Exactly where your browser saves downloads
> (desktop runs, including the Windows exe, use a native save dialog).

## 2 · Open it like a stranger

Double-click the standalone HTML (or drop it on any browser). No server, no
build step, no "install Node". You should see the full artifact:

- the title band with tagline and intro,
- the stats row (the bold figures and captions),
- the grid: stages across, lanes down, cards at every crossing.

Now verify the three promises in one minute:

1. **Keyboard**: Tab through the page. Every card is a real focusable
   control; Enter opens its detail drawer (the panel with the breadcrumb,
   title, blurb, and HANDOFF line); Esc closes.
2. **Focus layer**: the dropdown at the top narrows the grid to one layer of
   the service (customer actions, AI agent workflow, governance, and so on);
   **Show all stages** restores the full grid.
3. **Zero external requests**: open your browser's developer tools, Network
   tab, and reload: nothing leaves the page. The artifact is safe behind a
   firewall, off-line, and on a client's locked-down laptop.

![The artifact in preview: the header band, focus layer dropdown, Show all stages, Print / Save PDF, the grid, and the drawer open on a card](assets/walkthrough-11-preview-drawer.jpeg)

## 3 · Print it

**Print / Save PDF** in the artifact toolbar (or your browser's print dialog
on the standalone file) produces the paper version: the print stylesheet
collapses the interactive affordances into a clean document that keeps the
grid, the lanes' separation lines, and the drawer content.

Headless route (scripts and pipelines): the CLI prints the PDF for you when
a Chromium-family engine is available:

```sh
tekton render my-blueprint.yaml -f pdf
#   → my-blueprint-standalone.pdf
```

The container image ships Chromium, so the same command works inside
`podman run` / `docker run` (see [CONTAINERS.md](CONTAINERS.md)).

Good print setups: landscape, "Background graphics" enabled (so the lane
tints print), margins default. The result is a handout that survives a
conference table.

## 4 · Share it

The artifact is one file plus (optionally) its data layer. Real-world routes
that work with zero ceremony:

- **Email or chat**: attach the `.html`; the recipient opens it like an
  image. The data layer only travels with people who will edit it.
- **A website**: host the file anywhere static (object storage, GitHub Pages,
  a CMS media library) and link to it, or embed it:

  ```html
  <iframe
    src="https://example.com/blueprints/your-blueprint-standalone.html"
    title="Your blueprint's service blueprint"
    style="width:100%;height:720px;border:0">
  </iframe>
  ```

  Keep the `title`: it names the frame for screen reader users. For a
  public page, prefer *linking* from your page rather than wrapping it, so
  the artifact keeps its own URL, print view, and keyboard focus order.
- **Versioning**: keep the `.yaml` in git with the artifact; the document is
  the source of truth, the export is reproducible from it (the CLI renders
  the same artifact from the same YAML).

## 5 · The living example

Every claim on this page is already verified in public: the agentic-AI
e-commerce blueprint at
[delminquoelcunningham.com](https://www.delminquoelcunningham.com/interactive-service-blueprint-agentic-ecommerce/)
is rendered by the same engine and deployed as the standalone file, exactly
as your export will behave.

---

## Where to go next

- **[Walkthrough: the CLI and CI](WALKTHROUGH_CLI_CI.md)**: batch-render and
  gate exports from a pipeline
- **[Walkthrough: theme it](WALKTHROUGH_THEMING.md)**: if a light went red
- **[EDITOR.md](EDITOR.md)**: the editor's export and naming contracts
