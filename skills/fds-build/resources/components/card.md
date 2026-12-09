# Card

Import: `import { Card } from "@lifesg/react-design-system/card"`

## When to use

Use to visually group related content — information panels, form sections, list items, or grid tiles.

## Usage

Card has built-in padding: `spacing-16` top/bottom and `spacing-32` left/right. Use it as-is by default.

### Custom content

Pass your own layout as children. The wrapper handles layout only; it has no padding, because the Card already pads its content. The gap between items is a design decision — take it from the design and use a `--fds-spacing-*` token; `spacing-16` below is only an example.

```tsx
import styles from "./Card.module.css";
import { Card } from "@lifesg/react-design-system/card";
import { Typography } from "@lifesg/react-design-system/typography";

<Card>
    <div className={styles.cardBody}>
        <Typography.HeadingSM weight="semibold">
            Card title
        </Typography.HeadingSM>
        <Typography.BodyMD>Card content goes here.</Typography.BodyMD>
    </div>
</Card>;
```

```css
/* Card.module.css */
.cardBody {
    display: flex;
    flex-direction: column;
    gap: var(--fds-spacing-16);
}
```

### Customising the style (e.g. overriding padding)

To change the Card's padding, max-width or other styles, pass a `className` to the **Card itself**. Card's built-in styles sit in a CSS layer, so your class always wins.

```tsx
<Card className={styles.compactCard}>...</Card>
```

```css
/* Card.module.css */
.compactCard {
    padding: var(--fds-spacing-24);
    max-width: 30rem;
}
```

## Rules

-   Keep the built-in padding unless the design needs different spacing. To change it, override `padding` through a `className` on the `Card`. Never add padding to a wrapper inside the Card, because that stacks on top of the built-in padding.
-   Shadow (`Shadow["md-subtle"]`) is applied automatically — do not add `box-shadow` manually.
-   Do not nest cards inside cards.
-   Use Typography components for all text inside Card — not raw HTML elements.
-   Combine with `Layout.Container` and `Layout.ColDiv` for responsive card grids.

## Anti-patterns

-   Adding `box-shadow` via CSS — the Card component already applies the correct elevation shadow.
-   Adding padding to a wrapper `<div>` inside a Card. It doubles the spacing; override the Card's own `padding` with a `className` instead.
-   Using raw `<div>` with custom styling instead of Card when the DS Card fits the use case.
-   Nesting `<Card>` inside another `<Card>`.
