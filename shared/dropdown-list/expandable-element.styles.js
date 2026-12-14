import e,{css as i}from"styled-components";import{Spacing as t,Font as n,Colour as o,Motion as r}from"../../theme/index.js";const a=e.div`
    position: relative;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    gap: ${t["spacing-8"]};
    width: 100%;
    height: calc(3rem - 2px);
    ${n["body-baseline-regular"]}

    ${({$editable:e})=>e&&i`
            padding: ${t["spacing-16"]};
            cursor: pointer;
        `}

    ${({$disabled:e})=>e&&"cursor: not-allowed;"}

    ${({$variant:e})=>"small"===e&&i`
            ${n["body-md-regular"]};
            height: calc(2.5rem - 2px);
        `}

    ${({$dynamicHeight:e,$variant:n,$editable:o})=>e&&i`
            height: auto;
            min-height: calc(${"small"===n?2.5:3}rem - 2px);

            ${o&&i`
                padding: ${t["spacing-8"]} ${t["spacing-16"]};
            `}
        `}
`,s=e.button.attrs({type:"button"})`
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
    ${({$overlay:e})=>e&&i`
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
        outline: 2px solid ${o["focus-ring"]};
        outline-offset: -2px;
    }
`,l=e.div`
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
`,d=e.div`
    display: flex;
    flex-shrink: 0;
    align-items: center;
    transform: rotate(${({$expanded:e})=>e?180:0}deg);
    transition: transform ${r["duration-250"]} ${r["ease-default"]};

    svg {
        color: ${o.icon};
        height: 1em;
        width: 1em;
    }
`;export{s as ComboboxButton,l as Content,d as IconContainer,a as Selector};
//# sourceMappingURL=expandable-element.styles.js.map
