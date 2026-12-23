# Design

The site is a gallery wall for software. Each project owns a color plate with a real capture, and the page around it is quiet: overcast paper, near-black ink, one ultramarine accent. Nothing decorative is drawn that is not a capture, a diagram or type.

## Color

Tokens live in `src/styles/base.css` as OKLCH pairs through `light-dark()`. The theme follows the system until the visitor chooses one.

| Token | Role |
| --- | --- |
| `--paper` | Page ground. Cool overcast gray in light, deep blue-black in dark. |
| `--raise` | A surface that lifts off the paper: diagrams, menus, the featured post. |
| `--soft` | A recessed surface: inline code, table heads, targeted rows. |
| `--line` | Hairlines. `--ink` hairlines open a list or a section. |
| `--ink` / `--body` / `--muted` | Headings, running text, secondary text. `--muted` passes 4.5:1 on paper and on every plate. |
| `--accent` / `--on-accent` | Links, the current item, focus. One accent on the whole site. |

**Project color.** Every element with `data-project="<slug>"` gets a hue (`--h`) and chroma (`--c`), from which `--plate` (the field), `--plate-line` and `--tone` (the strong color, used in diagrams and links) are derived for both themes. PROXIMA is the exception: its plate is its own yellow in both themes, with fixed dark ink. A project without an entry is neutral.

## Type

- **Mona Sans Variable** for everything, using its width axis. Running text at width 100. Section titles at 108. Project names at 120 and weight 760–800: they are the loudest thing on a page.
- **Geist Mono** only for what is code or data: commands, exit codes, version numbers.
- Display type tops out at 6rem. Tracking never goes below −0.032em. Running text measures 62–68ch.
- No label above a heading. A heading is followed by its text, not preceded by a category.

## Layout

- One shell, 76rem wide, with a fluid gutter. Plates and case heroes may fill it edge to edge; text never does.
- Sections are separated by space (4–7.5rem), not boxes. Lists are ruled: an ink line opens the list and hairlines divide the rows.
- Plates come in four shapes, chosen by what the project can show: `feature` (PROXIMA), `wide`, `tall` and `portrait`. They are not a grid of equal cards.
- Radius: 1.25rem for plates and frames, .7rem for captures, full for buttons and tags. Shadows are soft and tinted by the plate's ink, and only sit under captures.

## Components

- **Plate** (`Plate.astro`): name, tagline, description, status and version, with the capture bleeding off an edge. The whole plate is one link.
- **Home hero** (`HeroWork.astro`): who Luis is and what he builds, beside four pieces of real work that read at tile size. Releases live in the changelog, not here.
- **Case page** (`ProjectCase.astro`): a hero in the project's color with facts and links; then problem and solution side by side; what it does; how it works; pictures; design decisions; what has been verified beside today's limits.
- **Diagram** (`Diagram.astro`): inline SVG drawn from a spec. Node kinds carry meaning: `actor` is a person or an agent (pill outline), `core` is the piece the diagram is about (the project's tone), `store` holds state, `good`/`bad`/`warn` are outcomes, `ghost` is not built yet (dashed). Scrolls sideways on small screens instead of shrinking its text.
- **Rows** (`ProjectRows.astro`, post lists, the changelog): ruled lists for anything without a capture.
- **Arrow** (`Arrow.astro`): the only icon. Drawn, never a text glyph.

## Motion

- One authored moment: a diagram's connections draw themselves as it scrolls into view (CSS scroll-driven animation, where supported).
- Hover moves a capture a few pixels and nudges an arrow. Page changes cross-fade.
- Everything stops under `prefers-reduced-motion`. Looping clips play only while on screen and become ordinary videos with controls.

## Imagery

- Real captures only, light and dark pairs where the product has them. PROXIMA's come from its public site and show a fictional shop.
- Every image has alt text in both languages that says what can be seen, and a caption that says why it matters.
