# Walkthrough: theme your blueprint and pass the WCAG gate

A blueprint that some readers cannot *read* is not finished. Tekton treats
that as an engineering gate, not a style opinion: the engine checks every
color pair in your theme against WCAG 2.2 contrast thresholds *before* it will
render, and an inaccessible palette refuses to ship.

This walkthrough opens the theme, tunes it, and reads the gate's verdicts.
Time: 10 minutes with the preset route, 20 if you hand-tune tokens.

**Before you start**: any blueprint loaded in the studio (the worked example
is fine). Everything here also applies to a brand-new grid from the setup
wizard.

**One term, defined**: contrast ratio compares two colors' lightness, from
1:1 (identical) upward. WCAG 2.2 AA requires **4.5:1** for normal text and
**3:1** for large text (24px+ regular, or 18.66px+ bold); AAA requires 7:1
and 4.5:1. The engine knows the thresholds and the text sizes.

---

## 1 · The one-click route: a preset

Nav (AUTHOR group) → **THEME COLORS**. The panel lists every color the
rendered blueprint emits, which also means: every color the WCAG gate
re-lints live while you edit.

![The theme panel: the preset dropdown and the grouped token rows with swatches and hex values](assets/walkthrough-07-theme-panel.jpeg)

At the top sits **THEME PRESETS** → "Pick a theme…". Tekton ships three tiers:

1. **The light default**: the palette the published example uses.
2. **A dark studio preset**: for darker rooms and screens.
3. **Two AAA high-contrast presets**: engineered so every pair clears 7:1 on
   normal text.

Pick one, watch the footer's **WCAG AA** light and the lint terminal: they
re-verify *immediately*. A preset is the fastest honest route to an
accessible theme, and there is no shame in shipping a preset.

## 2 · Read the gate: the contrast lint terminal

The lint terminal is docked at the bottom of the workspace for a reason: it is
the gate that stands between your theme and the artifact. Expand it:

![The expanded contrast lint terminal: paired AA and AAA verdict rows with the element, the two hexes, and the computed ratio](assets/walkthrough-09-lint-terminal.jpeg)

One row per tested color pair: text against surface, stage tags against every
lane tint (31 pairs on the shipped example). Reading a row:

```
AA ok · AAA ok      Band eyebrow     #9fc4ff on #060d2f = 10.68:1
AA ok · AAA no      Stage description #566b8e on #eaf1ff = 4.76:1
```

- **AA ok**: passes the 4.5:1 (or 3:1 large-text) requirement: shippable.
- **AAA no**: passes AA but misses the 7:1 AAA bar: allowed, but noted.
- The two hexes are `foreground on background`, and the number is the ratio.
- On an AA failure the engine prints its **suggested fg**: the nearest color
  that passes while keeping the look.

The status footer mirrors the gate's health at a glance (**WCAG AA · Pass**),
so you always know the state without opening the terminal.

## 3 · Tune a token by hand

Any row in the theme panel is editable: click the swatch (a color picker) or
type a hex directly into the value field. The moment a color changes:

- the preview re-renders,
- the lint re-runs (every pair, live),
- the verdicts update in the footer.

Beginner-friendly order of operations: change one token, glance at the lint
terminal, confirm the rows that mention that token (and its pair) still read
`AA ok`. One change at a time beats a big-bang recolor followed by a wall of
red.

## 4 · When a lane tint fails: let the engine fix it

Lane *kinds* (customer, frontstage, agents, backstage, systems, data,
governance, outcome) each carry a default tint from the theme. You can also
give one lane an explicit tint (the Visual Architect's lane editor).

If a tint fails against the shared card text, the editor shows the verdict
inline in the lane editor with two honest doors:

- **Apply suggested color**: the engine computes a passing replacement that
  keeps the shared card text readable. One click, gate green.
- **Reset to kind default**: back to the theme's own tint.

Never chase a failing tint by hand-editing hexes until something passes; the
engine's suggestion is computed against the exact pair under test, not
eyeballed.

## 5 · The rule worth keeping

The gate is not bureaucracy: it is why Tekton's exports are legible to every
reader, including low-vision users, bright-lobby projectors, and printed
handouts (where contrast quietly gets worse). The engine refuses to render an
AA-failing palette, so an inaccessible blueprint cannot ship by accident.

The CLI runs the same gate headlessly:
`tekton lint --json` in CI rejects an inaccessible theme before it reaches a
reviewer. That pipeline is the next walkthrough:

**[Walkthrough: the CLI and CI](WALKTHROUGH_CLI_CI.md)**

---

## Where to go next

- **[AUTHORING.md](AUTHORING.md)**: the theme token inventory, field by field
- **[EDITOR.md](EDITOR.md)**: the Theme panel and lint workflows in full
- **[Walkthrough: export, share, and print](WALKTHROUGH_EXPORT_AND_SHARE.md)**
