---
name: warm-precision-color-system
description: Color usage system for Jacob Murrah's personal portfolio. Use when editing its palette, CSS variables, surfaces, links, navigation states, cards, code, blockquotes, status indicators, or other UI color decisions.
---

# Warm Precision Color System

Use Stripe white and navy with an Angular-inspired blue, violet, and pink accent scale. Keep the sunset untinted.

## Source Of Truth

Keep every exact UI color in `src/palette.css`. Components and local CSS consume semantic variables only. Supplied brand icon artwork may retain its embedded colors.

Canonical tokens:

```css
/* Neutrals */
--bg;
--surface;
--surface-muted;
--text;
--muted;
--muted-light;
--border;
--border-strong;

/* One interaction hue */
--blue;
--blue-hover;
--blue-border;

/* Shared accents */
--violet;
--pink;
--spectrum;
--spectrum-vertical;
--blockquote-bg;
--image-corner-accent;

/* Depth */
--shadow-sm;
--shadow-md;
```

Do not add compatibility aliases, colored soft-surface tokens, generic orange tokens, green tokens, status palettes, or decorative accent colors.

## Theme Rules

- Light is the default `:root` theme.
- The optional dark alternate is `:root[data-theme='dark']`.
- Use lighter accents on graphite in the dark alternate. Derive gradients from the theme tokens.
- Large and small UI surfaces remain neutral: `--bg`, `--surface`, or `--surface-muted`.
- Never use colored card, code, badge, or hover surfaces. Article blockquotes are the only colored-surface exception.

## Interaction

- Resting link labels use `--text`, not blue.
- Resting link underlines use dotted `--text` decoration.
- Hover/focus states keep the dotted underline and transition both label and decoration to `--blue-hover`.
- Home hero icon-label links use the shared dotted underline on labels; their labels and arrows turn `--blue-hover` on hover/focus. Supplied brand marks retain their colors.
- Active top navigation and mobile drawer navigation use `--blue-hover` text with a `--spectrum` underline fitted to the text.
- Keep hover text solid blue. Use violet for focus outlines and image corners.
- Use the vertical gradient on the slim breadcrumb cursor. Each section rail marker receives one solid hue by position, with blue at the top, violet in the middle, and pink at the bottom. Reading progress fills each pale marker with its own color.
- Home and article dividers use three solid marks, blue, violet, and pink in that order. Timeline markers remain neutral.
- Use `--spectrum` on the flat footer’s 2px top rule. Keep the footer text and resting icons neutral.

## Text And Structure

- Primary text: `--text`.
- Secondary text: `--muted`.
- Dates, captions, and tertiary-only information: `--muted-light`.
- Structure: `--border` and `--border-strong`.
- Literal code uses `--surface-muted`, `--text`, and `--border`.

## Article Blockquotes

Use a 6% blue-to-violet-to-pink gradient for `--blockquote-bg` with `--text` copy. Apply `--spectrum-vertical` to the single 4px left border. Keep other article surfaces neutral.

## Final Check

- All exact UI colors exist only in `src/palette.css`.
- Resting links use neutral text and dotted underlines.
- Limit gradients to active navigation underlines, the breadcrumb cursor, blockquotes, and the footer rule. Use separate solid colors for the rail and divider marks.
- Preserve brand colors and the original photo.
