"use strict";var o=require("styled-components"),r=require("../../theme/index.js");function e(o){return o&&"object"==typeof o&&"default"in o?o:{default:o}}var t=e(o);const n=o.css`
    outline-offset: -1px;
    outline: ${r.Border["width-020"]} ${r.Border.solid} ${r.Colour["border-focus"]};
`,i=o.css`
    outline-color: ${r.Colour["border-focus"]};
`,s=o.css`
    outline-color: ${r.Colour["border-disabled"]};
`,d=o.css`
    outline-color: ${r.Colour["border-error-focus"]};
`,a=o.css`
    outline: none;
`,u=t.default.div`
    border: ${r.Border["width-010"]} ${r.Border.solid} ${r.Colour.border};
    border-radius: ${r.Radius.sm};
    background: ${r.Colour.bg};

    &:focus-within {
        ${n}
    }
    ${o=>o.$focused&&!o.$noBorder&&n}

    ${e=>e.$readOnly?o.css`
                border-color: transparent;
                padding: 0;
                background: transparent !important;

                &:focus-within {
                    ${i}
                }
                ${e.$focused&&i}
            `:e.$disabled?o.css`
                background: ${r.Colour["bg-disabled"]};
                cursor: not-allowed;

                &:focus-within {
                    ${s}
                }
                ${e.$focused&&s}
            `:e.$error?o.css`
                border-color: ${r.Colour["border-error"]};

                &:focus-within {
                    ${d}
                }
                ${e.$focused&&d}
            `:void 0}
    ${r=>{if(r.$noBorder)return o.css`
                border-color: transparent;
                background: transparent;
                &:focus-within {
                    ${a}
                }
            `}}
`,l=t.default(u)`
    display: flex;
    align-items: center;
    position: relative;
    height: max-content;
    width: 100%;
    padding: 0 ${r.Spacing["spacing-16"]} 0
        ${o=>o.$readOnly?"0":r.Spacing["spacing-16"]};
    flex-direction: ${o=>"right"===o.$position?"row-reverse":"row"};
`,c=t.default.input`
    ${o=>"small"===o.$variant?r.Font["body-md-regular"]:r.Font["body-baseline-regular"]}
    color: ${r.Colour.text};
    display: block;
    background: transparent;
    border: none;
    outline: none;
    box-shadow: none;
    padding: 0;
    margin: 0;

    &:disabled {
        color: ${r.Colour["text-subtler"]};

        &:hover {
            cursor: not-allowed;
        }
    }

    &::placeholder,
    &::-webkit-input-placeholder {
        color: ${r.Colour["text-subtler"]};
    }

    // Chrome, Safari, Edge, Opera
    &::-webkit-outer-spin-button,
    &::-webkit-inner-spin-button {
        -webkit-appearance: none;
        margin: 0;
    }

    // Safari (remove top shadow)
    --webkit-appearance: none;

    // Firefox
    --moz-appearance: textfield;
`,$=t.default.button.attrs(({type:o})=>({type:null!=o?o:"button"}))`
    background: transparent;
    border: none;
    outline: none;

    &:focus,
    &:active {
        outline: none;
    }

    &:focus-visible {
        outline: ${r.Border["width-010"]} ${r.Border.solid}
            ${r.Colour["border-focus"]};
        border-radius: ${r.Radius.sm};
    }
`;exports.BasicButton=$,exports.BasicInput=c,exports.InputBox=u,exports.InputWrapper=l;
//# sourceMappingURL=input-wrapper.js.map
