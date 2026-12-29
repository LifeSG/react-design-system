import e,{css as r}from"styled-components";import{Spacing as i,Border as t,Colour as o,Radius as n,Font as s}from"../../theme/index.js";const a=e.div`
    display: flex;
    flex-wrap: wrap;
    flex: 1;
    min-width: 0;
    gap: ${i["spacing-8"]};
`,d=e.div`
    display: flex;
    align-items: center;
    gap: ${i["spacing-4"]};
    min-width: 0;
    max-width: 100%;
    padding: 2px ${i["spacing-8"]};
    border: ${t["width-010"]} ${t.solid}
        ${o["border-primary"]};
    border-radius: ${n.sm};
    background: ${o["bg-primary-subtlest"]};
    color: ${o["text-primary"]};
    ${s["body-xs-semibold"]}

    ${e=>e.$inactive&&r`
            border-color: ${o["border-strong"]};
            background: ${o["bg-hover-neutral-strong"]};
            color: ${o["text-subtle"]};
        `}
`,l=e.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    text-align: left;
`,p=e.button.attrs({type:"button"})`
    display: flex;
    flex-shrink: 0;
    align-items: center;
    padding: 0;
    border: none;
    border-radius: ${n.sm};
    background: transparent;
    color: inherit;
    cursor: pointer;

    svg {
        width: 1em;
        height: 1em;
    }

    &:focus-visible {
        outline: 2px solid ${o["focus-ring"]};
        outline-offset: 1px;
    }
`,m=e.span`
    flex-shrink: 0;
    line-height: 1;
    transform: translateY(-0.25em);
`;export{a as Container,m as MoreEllipsis,p as RemoveButton,d as Tag,l as TagLabel};
//# sourceMappingURL=selected-tag-list.styles.js.map
