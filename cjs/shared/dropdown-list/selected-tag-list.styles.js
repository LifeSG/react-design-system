"use strict";var e=require("styled-components"),r=require("../../theme/index.js");function o(e){return e&&"object"==typeof e&&"default"in e?e:{default:e}}var t=o(e);const i=t.default.div`
    display: flex;
    flex-wrap: wrap;
    flex: 1;
    min-width: 0;
    gap: ${r.Spacing["spacing-8"]};
`,n=t.default.div`
    display: flex;
    align-items: center;
    gap: ${r.Spacing["spacing-4"]};
    min-width: 0;
    max-width: 100%;
    padding: 2px ${r.Spacing["spacing-8"]};
    border: ${r.Border["width-010"]} ${r.Border.solid}
        ${r.Colour["border-primary"]};
    border-radius: ${r.Radius.sm};
    background: ${r.Colour["bg-primary-subtlest"]};
    color: ${r.Colour["text-primary"]};
    ${r.Font["body-xs-semibold"]}

    ${o=>o.$inactive&&e.css`
            border-color: ${r.Colour["border-strong"]};
            background: ${r.Colour["bg-hover-neutral-strong"]};
            color: ${r.Colour["text-subtle"]};
        `}
`,s=t.default.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    text-align: left;
`,a=t.default.button.attrs({type:"button"})`
    display: flex;
    flex-shrink: 0;
    align-items: center;
    padding: 0;
    border: none;
    border-radius: ${r.Radius.sm};
    background: transparent;
    color: inherit;
    cursor: pointer;

    svg {
        width: 1em;
        height: 1em;
    }

    &:focus-visible {
        outline: 2px solid ${r.Colour["focus-ring"]};
        outline-offset: 1px;
    }
`,l=t.default.span`
    flex-shrink: 0;
    line-height: 1;
    transform: translateY(-0.25em);
`;exports.Container=i,exports.MoreEllipsis=l,exports.RemoveButton=a,exports.Tag=n,exports.TagLabel=s;
//# sourceMappingURL=selected-tag-list.styles.js.map
