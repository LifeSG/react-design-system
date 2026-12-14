"use strict";var e=require("styled-components"),t=require("../../theme/index.js");function i(e){return e&&"object"==typeof e&&"default"in e?e:{default:e}}var n=i(e);const o=n.default.div`
    position: relative;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    gap: ${t.Spacing["spacing-8"]};
    width: 100%;
    height: calc(3rem - 2px);
    ${t.Font["body-baseline-regular"]}

    ${({$editable:i})=>i&&e.css`
            padding: ${t.Spacing["spacing-16"]};
            cursor: pointer;
        `}

    ${({$disabled:e})=>e&&"cursor: not-allowed;"}

    ${({$variant:i})=>"small"===i&&e.css`
            ${t.Font["body-md-regular"]};
            height: calc(2.5rem - 2px);
        `}

    ${({$dynamicHeight:i,$variant:n,$editable:o})=>i&&e.css`
            height: auto;
            min-height: calc(${"small"===n?2.5:3}rem - 2px);

            ${o&&e.css`
                padding: ${t.Spacing["spacing-8"]} ${t.Spacing["spacing-16"]};
            `}
        `}
`,r=n.default.button.attrs({type:"button"})`
    display: flex;
    flex: 1;
    align-items: center;
    gap: inherit;
    min-width: 0;
    margin: 0;
    padding: 0;
    border: none;
    border-radius: inherit;
    background: transparent;
    color: inherit;
    font: inherit;
    letter-spacing: inherit;
    text-align: start;
    cursor: inherit;
    outline: none;

    // with content, the combobox only holds a visually hidden value and is
    // laid over the selector, so that the content sizes the selector
    ${({$overlay:t})=>t&&e.css`
            position: absolute;
            inset: 0;
        `}

    &::before {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
    }

    &:focus-visible::before {
        outline: 2px solid ${t.Colour["focus-ring"]};
        outline-offset: -2px;
    }
`,a=n.default.div`
    position: relative;
    display: flex;
    flex: 1;
    align-items: center;
    gap: inherit;
    min-width: 0;
    pointer-events: none;

    button {
        pointer-events: auto;
    }
`,s=n.default.div`
    display: flex;
    flex-shrink: 0;
    align-items: center;
    transform: rotate(${({$expanded:e})=>e?180:0}deg);
    transition: transform ${t.Motion["duration-250"]} ${t.Motion["ease-default"]};

    svg {
        color: ${t.Colour.icon};
        height: 1em;
        width: 1em;
    }
`;exports.ComboboxButton=r,exports.Content=a,exports.IconContainer=s,exports.Selector=o;
//# sourceMappingURL=expandable-element.styles.js.map
