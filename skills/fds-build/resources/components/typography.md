# Typography

Import: `import { Typography } from "@lifesg/react-design-system/typography"`

## When to use

Use Typography components to render text content — headings, paragraphs, and links. Do not use for parent containers that have text children; use Font tokens instead (see `foundations/tokens.md`).

## Heading weight — always semibold

All Typography components default to `weight="regular"`, headings included. Unless the design calls for another weight, **every heading must pass `weight="semibold"`**:

```tsx
<Typography.HeadingXL as="h1" weight="semibold">Page title</Typography.HeadingXL>
<Typography.HeadingMD weight="semibold">Section title</Typography.HeadingMD>
```

Use `weight="regular"` (or another weight) on a heading only when the user explicitly asks for it. Body and link text stay `regular` unless emphasis is needed.

## Sub-components

**Headings:** `Typography.HeadingXXL`, `Typography.HeadingXL`, `Typography.HeadingLG`, `Typography.HeadingMD`, `Typography.HeadingSM`, `Typography.HeadingXS`

**Body:** `Typography.BodyBL`, `Typography.BodyMD`, `Typography.BodySM`, `Typography.BodyXS`

**Links:** `Typography.LinkBL`, `Typography.LinkMD`, `Typography.LinkSM`, `Typography.LinkXS`

## Variants

| Component         | Default element | Usage                                  |
| ----------------- | --------------- | -------------------------------------- |
| `HeadingXXL`      | `h1`            | Hero/page-level title                  |
| `HeadingXL`       | `h2`            | Page title or primary section heading  |
| `HeadingLG`       | `h3`            | Section heading                        |
| `HeadingMD`       | `h4`            | Subsection heading                     |
| `HeadingSM`       | —               | Card heading, secondary heading        |
| `HeadingXS`       | —               | Small heading                          |
| `BodyBL`          | —               | Default paragraph text                 |
| `BodyMD`          | —               | Medium body text                       |
| `BodySM`          | —               | Helper text                            |
| `BodyXS`          | —               | Metadata, timestamps                   |
| `LinkBL/MD/SM/XS` | `<a>`           | Inline links, sized to match body text |

## Usage

```tsx
import { Typography } from "@lifesg/react-design-system/typography";

<>
    <Typography.HeadingXL weight="semibold">Page title</Typography.HeadingXL>
    <Typography.BodyBL paragraph>
        Supporting body text for the section. Use{" "}
        <Typography.LinkMD href="/learn-more">
            link components
        </Typography.LinkMD>{" "}
        for inline anchors.
    </Typography.BodyBL>
</>;
```

## Props — `TypographyLinkProps`

| Prop             | Type                       | Default     | Description                                                                                                   |
| ---------------- | -------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------- |
| `weight`         | `TypographyWeight`         | "regular"   | Font weight of the link text.                                                                                 |
| `external`       | `boolean`                  | —           | Appends an external-link icon after the link text to signal that the destination is outside the current site. |
| `underlineStyle` | `TypographyUnderlineStyle` | "underline" | Text-decoration style for the link.                                                                           |

## Props — `TypographyProps`

| Prop        | Type               | Default   | Description                                                                                                         |
| ----------- | ------------------ | --------- | ------------------------------------------------------------------------------------------------------------------- |
| `weight`    | `TypographyWeight` | "regular" | Font weight of the rendered text.                                                                                   |
| `inline`    | `boolean`          | —         | Renders the element as an inline `span`. When `true`, the `as` prop is ignored and `maxLines` clamping is disabled. |
| `paragraph` | `boolean`          | —         | Adds a bottom margin to separate the element from following content.                                                |
| `maxLines`  | `number`           | —         | Clamps visible text to the given number of lines, truncating the remainder.                                         |
| `as`        | `T`                | —         | Overrides the rendered HTML element, e.g. `"h2"`.                                                                   |

## Rules

-   Default HTML elements: `HeadingXXL` → `h1`, `HeadingXL` → `h2`, `HeadingLG` → `h3`, `HeadingMD` → `h4`.
-   Every `Heading*` passes `weight="semibold"` unless the user asks for a different weight.
-   Colour is built in: Heading and Body components use `--fds-colour-text`; Link components use `--fds-colour-hyperlink`, switching to `--fds-colour-text-hover` on hover, active and focus. Only override when the design needs a different colour — use a CSS Module `className` with `var(--fds-colour-*)` tokens.
-   Do not pass `color` as a prop — `TypographyProps` extends `HTMLAttributes` and forwards the value to the DOM, triggering a React warning.
-   Do not use Typography for parent containers — use Font tokens instead.
-   Heading components render default HTML elements — use the `as` prop when visual size and reading order don't match.
-   Heading levels must be sequential (h1 → h2 → h3) — never skip levels.
-   Do not re-apply `--fds-colour-text` or `--fds-colour-hyperlink` — they are already the defaults.
-   Use the `weight` prop to adjust emphasis, not opacity.
-   Links are underlined by default — use `underlineStyle="none"` only when context makes the link obvious.
-   Always use the `external` prop for links that navigate outside the domain.

## Anti-patterns

-   Passing `color` directly as a prop — it forwards a Colour object to the DOM and triggers a React warning.
-   Leaving out `weight` on a heading — it renders regular weight. Pass `weight="semibold"`.
-   Skipping heading levels for visual sizing — use the `as` prop instead.
-   Using `<h1>` raw HTML inside a Typography component instead of `as="h1"`.
-   Using Typography on a container element to inherit font styles — use Font tokens.
