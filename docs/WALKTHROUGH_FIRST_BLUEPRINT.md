# Walkthrough: your first blueprint, start to finish

This is the hands-on tour the quick start summarizes. Every step tells you
exactly what to click, what you will see, and what it means. No prior service
design experience is assumed; if you can fill in a form, you can do this.

Time: about 20 to 30 minutes for the full walk, 10 if you are only kicking the
tires.

**What you need**: Tekton running. Any of the three doors works (desktop
installer, container, or `npm run dev`); see
[QUICK_START.md](QUICK_START.md) for the install commands.

**Words you will meet**: a blueprint is a grid. **Stages** are the columns
(the flow of time), **lanes** are the rows (who or what does the work), and the
box where one lane meets one stage is a **card**. The stage where work moves
from one lane to another is a **handoff**. That is the whole vocabulary; the
rest is filling in titles.

---

## 1 · Meet the welcome invitation

When Tekton boots you get one question, and three honest answers to it:

![The welcome invitation: three cards offering the setup wizard, the finished example, or opening your own file](assets/walkthrough-01-welcome.jpeg)

- **Design it with the setup wizard**: the guided route. Tekton asks four
  short questions and hands you an empty, correctly sized grid. This is the
  route this walkthrough follows.
- **Read a finished example first**: loads the published agentic-AI e-commerce
  blueprint (a real, complete blueprint) so you can explore before authoring.
- **Open a blueprint file**: you already have a `.yaml` or `.json` document
  (hand-written, exported earlier, or shared with you).

The checkbox in the corner ("Don't show this again") is permanent; the
**Not now** button just closes the invitation for this boot. If you are here
to learn, leave the invitation on. It becomes the studio's third start: the
welcome offers the same three doors again next boot.

## 2 · Know the room

Before clicking anything, here is the whole studio in one picture:

![The studio with the worked example loaded: navigation rail on the left, toolbar on top, the blueprint on the dot-grid workspace, the zoom cluster centered below it, the lint terminal docked at the bottom, the status footer under that](assets/walkthrough-02-studio-example.jpeg)

Reading it from the edges inward:

- **Left rail (StudioNav)**: the controls. It shows icons by default; click
  **Expand navigation** (or the rail itself) to get the labeled menu:

  ![The expanded navigation: DOCUMENT, AUTHOR, and SHIP groups with labels](assets/walkthrough-03-nav-expanded.jpeg)

  Three groups, and they are the whole app:
  - **DOCUMENT**: New, Open, Save, Save JSON, Save As… (the file life cycle)
  - **AUTHOR**: Blueprint Canvas (the grid), Visual Architect (the model),
    Theme Colors, YAML Source
  - **SHIP**: Contrast Lint (the WCAG gate) and Export
- **Top toolbar**: Load YAML, the format switch (Standalone), Build/Preview,
  and the data format switch (YAML/JSON).
- **Docked lint terminal** (bottom): the live WCAG 2.2 verdict counter.
- **Status footer**: autosave stamp, engine status, format, structure state,
  and the WCAG light. All green is your "everything is fine" reading.

Panels and the nav **push** the workspace instead of floating over it, so the
blueprint is never hidden behind a pane. **Esc closes** the frontmost pane,
one layer at a time.

## 3 · Start the wizard

New → **From scratch** (`NEW BLUEPRINT` in the nav). The blueprint picker
explains each route before you choose:

- **Starter blueprint**: a small commented grid that teaches the format.
- **Example · Agentic AI blueprint**: the full published example.
- **From scratch**: the setup wizard.

## 4 · Step 1, Basics: name the thing

![The setup wizard, step 1 of 4: tagline, title, and opening sentence fields, with the file name chip](assets/walkthrough-04-wizard-basics.jpeg)

- **Tagline**: the short label above the title (a category, not a sentence).
  Example: `Service blueprint · draft`.
- **Title**: what the blueprint is called. The file name follows the title:
  watch the small chip update as you type (`my-new-blueprint.yaml` here).
- **Opening sentence**: one sentence that frames the service and the moment
  you are designing for. The **Next** button stays locked until this field
  has text (a deliberate nudge: a blueprint with no framing sentence is a grid
  with no story).

Press **Next →** (the counter reads 1/4).

## 5 · Step 2, Stages: the columns of time

![The setup wizard, step 2 of 4: three default stages, Discover, Define, Deliver, with an Add stage button](assets/walkthrough-05-wizard-stages.jpeg)

Stages are time, left to right. Tekton pre-fills three everyday stages;
rename them or add yours with **+ Add stage**. Remove a stage with the trash
icon beside it.

Good stage names are verbs or moments, not departments: `Discover`,
`Propose`, `Approve`, `Deliver`, `Measure`. If a stage you need is a person's
job title, it is probably a lane (the next step) instead.

Press **Next →** (2/4) → choose your **lanes** (3/4; the five classic service
layers come pre-filled, and the *kind* you pick chooses the row's tint) →
**Review** (4/4) → finish. The studio opens your grid: every lane × stage
slot exists as a dashed placeholder, empty on purpose.

> **If something looks different**: closing the wizard after you have typed
> anything asks "DISCARD SETUP PROGRESS?" with **KEEP GOING** / **DISCARD**.
> That guard is on purpose: nothing you typed is lost by accident. Pick
> *KEEP GOING* to stay in the wizard, *DISCARD* to back out.

## 6 · Fill the slots: every card is born from a slot

Switch to **Build** (toolbar) if a preview is showing. Zoom with the canvas
controls (bottom right: zoom out, zoom in, fit) until the grid reads well;
**Fit blueprint** shows all lanes and cards at once.

Click any dashed **"Untitled card"** slot where a lane meets a stage. The
**Card Inspector** opens on the right:

![The card inspector: lane and stage breadcrumb, Card title, Card blurb, and Handoff fields](assets/walkthrough-06-card-inspector.jpeg)

The inspector's three fields are the entire authoring loop:

| Field | What it is | Example |
|---|---|---|
| **Card title** | What this card is called (required) | `Hold for review` |
| **Card blurb** | The supporting line under the title | `No autonomous production publishing` |
| **Handoff** | The accountability line into the next stage, in your voice; empty means the engine writes a generated line for you | `Moves to prepare with accountable evidence and status.` |

Type a title and the slot becomes a real card. Repeat across the grid. There
is *no* add-card button anywhere in Tekton: cards are born from slots, so the
grid can never hold a surprise empty cell.

> **Beginner shortcut**: fill titles for the whole grid first, then go back
> for blurbs and handoffs. The status footer's **Structure** light counts the
> unfilled slots ("N to fill") so the work list is always visible.

## 7 · Look at the real thing: Preview

Press **Preview** in the toolbar. The workspace swaps to the live engine
render: not a mockup, the same output the CLI and the export produce.

![The live render: the blueprint's header band, focus layer dropdown, Show all stages, Print / Save PDF, and the grid](assets/walkthrough-10-preview-render.jpeg)

- **Focus layer**: dims everything except the lane family you pick (customer,
  frontstage, agents, and so on) so a busy blueprint reads one layer at a
  time.
- **Show all stages**: one click back to the full grid after focusing.
- **Print / Save PDF**: the print-ready view of the artifact.

Click a card: the artifact opens its **drawer** with the breadcrumb (lane ·
stage), title, blurb, and the HANDOFF line:

![The artifact's drawer open on the Browse and compare card: breadcrumb, title, blurb, and the handoff line](assets/walkthrough-11-preview-drawer.jpeg)

That drawer is the artifact's accessibility story in one picture: cards are
real buttons with `aria-expanded` wiring, so the keyboard and screen readers
get the same experience a mouse user gets.

## 8 · Watch the gate, then export

Keep an eye on the footer while you work:

- **Structure · Valid** (green): the document shape is complete (every lane
  has one card per stage).
- **WCAG AA · Pass** (green): the theme passes the contrast gate.
- The docked **Contrast Lint** terminal counts the verdict pairs
  ("31 pairs passed" on the shipped example).

When the lights are green, **EXPORT** (nav, SHIP group) writes the pair: the
interactive `your-blueprint-standalone.html` plus the data layer (`.yaml` or
`.json`). What to do with those files is the next walkthrough:

**[Walkthrough: export, share, and print the artifact](WALKTHROUGH_EXPORT_AND_SHARE.md)**

---

## Where to go next

- **[Walkthrough: theme it and pass the WCAG gate](WALKTHROUGH_THEMING.md)**:
  presets, token tuning, and the contrast lint
- **[Walkthrough: the CLI and CI](WALKTHROUGH_CLI_CI.md)**: the same engine,
  headless and scripted
- **[EDITOR.md](EDITOR.md)**: the full user reference
- **[AUTHORING.md](AUTHORING.md)**: the YAML document, field by field
