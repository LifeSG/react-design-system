"use strict";var e=require("styled-components"),t=require("../../theme/index.js"),r=require("../styles/index.js");function l(e){return e&&"object"==typeof e&&"default"in e?e:{default:e}}var a=l(e);const o=a.default.div`
    position: relative;
    width: 100%;
    ${t=>{const r="small"===t.$variant?2.5:3;return e.css`
            min-height: ${r}rem;
            height: ${r}rem; // Need this to persist the height when expanding or collapsing list
        `}}
`,s=a.default.span`
    display: flex;
    flex: 1;
    word-break: break-all;
    ${r=>{if(r.$disabled)return e.css`
                color: ${t.Colour["text-disabled"]};
            `}}
`,i=a.default.span`
    display: block;
    ${e=>"small"===e.$variant?t.Font["body-md-regular"]:t.Font["body-baseline-regular"]}
    color: ${t.Colour.text};
    text-align: left;
    ${t=>{if("middle"!==t.$truncateType)return e.css`
                    ${r.lineClampCss(1)}
                `}}
    overflow: hidden;
`,n=a.default(i)`
    color: ${t.Colour["text-subtler"]};
`;exports.LabelContainer=s,exports.PlaceholderLabel=n,exports.ValueLabel=i,exports.Wrapper=o;
//# sourceMappingURL=dropdown-wrapper.styles.js.map
