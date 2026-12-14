"use strict";var e=require("styled-components"),o=require("../alert/alert.js"),r=require("../shared/html-content/html-content.js"),t=require("../shared/toggle-icon/toggle-icon.js"),l=require("../text-list/index.js"),d=require("../theme/index.js"),i=require("../typography/typography.js");function n(e){return e&&"object"==typeof e&&"default"in e?e:{default:e}}var s=n(e);const a=s.default.div`
    position: relative;
    display: inline-flex;
    min-width: 10.375rem;
    border-radius: ${d.Radius.sm};
    border-width: 1px;
    border-style: solid;
    overflow: hidden;
    flex-direction: column;
    height: fit-content;
    background: ${d.Colour.bg};

    &:has(input:focus-visible) {
        outline: 2px solid ${d.Colour["focus-ring"]};
        outline-offset: 0;
    }

    ${o=>{if(!o.$indicator)return e.css`
                justify-content: center;
            `}}

    // Container min width to fit content
    ${o=>{if(o.$useContentWidth)return e.css`
                min-width: unset;
            `}}

    // apply container border and header background color
    ${o=>"no-border"===o.$styleType?o.$error?o.$disabled?e.css`
                            border-color: ${d.Colour["border-error"]};
                        `:o.$selected?e.css`
                            border-color: transparent;
                            background: ${d.Colour["bg-error"]};

                            &:has(${g}:hover) {
                                @media (pointer: fine) {
                                    background: ${d.Colour["bg-error-hover"]};
                                }
                            }
                        `:e.css`
                        border-color: ${d.Colour["border-error"]};

                        &:has(${g}:hover) {
                            @media (pointer: fine) {
                                background: ${d.Colour["bg-hover-subtle"]};
                            }
                        }
                    `:o.$disabled?o.$selected?e.css`
                            border: none;
                            background: ${d.Colour["bg-selected-disabled"]};
                        `:e.css`
                            border: none;
                        `:o.$selected?e.css`
                        border: none;
                        background: ${d.Colour["bg-selected"]};

                        &:has(${g}:hover) {
                            @media (pointer: fine) {
                                background: ${d.Colour["bg-selected-hover"]};

                                & ${b} {
                                    color: ${d.Colour["text-selected-hover"]};
                                }

                                & ${k} {
                                    color: ${d.Colour["icon-selected-hover"]};
                                }
                            }
                        }
                    `:e.css`
                    border: none;

                    &:has(${g}:hover) {
                        @media (pointer: fine) {
                            background: ${d.Colour["bg-hover-subtle"]};
                        }
                    }
                `:o.$error?o.$disabled?e.css`
                            border-color: ${d.Colour["border-error"]};
                        `:o.$selected?e.css`
                            border-color: ${d.Colour["border-error"]};
                            background: ${d.Colour["bg-error"]};

                            &:has(${g}:hover) {
                                @media (pointer: fine) {
                                    background: ${d.Colour["bg-error-hover"]};
                                }
                            }
                        `:e.css`
                        border-color: ${d.Colour["border-error"]};

                        &:has(${g}:hover) {
                            @media (pointer: fine) {
                                background: ${d.Colour["bg-hover-subtle"]};
                            }
                        }
                    `:o.$disabled?o.$selected?e.css`
                            border-color: ${d.Colour["border-selected-disabled"]};
                            background: ${d.Colour["bg-selected-disabled"]};
                        `:e.css`
                            border-color: ${d.Colour["border-disabled"]};
                            background: ${d.Colour["bg-disabled"]};
                        `:o.$selected?e.css`
                        border-color: ${d.Colour["border-selected"]};
                        background: ${d.Colour["bg-selected"]};

                        &:has(${g}:hover) {
                            @media (pointer: fine) {
                                background: ${d.Colour["bg-selected-hover"]};

                                & ${b} {
                                    color: ${d.Colour["text-selected-hover"]};
                                }

                                & ${k} {
                                    color: ${d.Colour["icon-selected-hover"]};
                                }
                            }
                        }
                    `:e.css`
                    border-color: ${d.Colour.border};

                    &:has(${g}:hover) {
                        @media (pointer: fine) {
                            background: ${d.Colour["bg-hover-subtle"]};
                        }
                    }
                `}
`,c=s.default.input`
    position: absolute;
    height: 100%;
    width: 100%;
    cursor: ${e=>e.$disabledVisual?"not-allowed":"pointer"};
    top: 0;
    left: 0;
    opacity: 0;

    /* Hide appearance but keep it focusable using keyboard interactions */
    appearance: none;
    background: transparent;
    border: none;
`,u=s.default.div`
    display: flex;
`,b=s.default.div`
    display: flex;
    flex-direction: column;
    overflow-wrap: anywhere;
    width: 100%;
    overflow: hidden;

    // apply header container text color
    ${o=>o.$selected?o.$disabled?e.css`
                    color: ${d.Colour["text-selected-disabled"]};
                `:o.$error?e.css`
                    color: ${d.Colour["text-error"]};
                `:e.css`
                color: ${d.Colour["text-selected"]};
            `:o.$disabled?e.css`
                color: ${d.Colour["text-disabled"]};
            `:e.css`
            color: ${d.Colour.text};
        `}
`,$=s.default.label`
    ${e=>e.$selected?d.Font["body-baseline-semibold"]:d.Font["body-baseline-regular"]};
    overflow: hidden;
    display: -webkit-box;
    text-overflow: ellipsis;
    -webkit-box-orient: vertical;
    overflow-wrap: break-word;
    -webkit-line-clamp: ${e=>{var o,r;return null!==(r=null===(o=e.$maxLines)||void 0===o?void 0:o.desktop)&&void 0!==r?r:"none"}};
    ${d.MediaQuery.MaxWidth.lg} {
        -webkit-line-clamp: ${e=>{var o,r;return null!==(r=null===(o=e.$maxLines)||void 0===o?void 0:o.tablet)&&void 0!==r?r:"none"}};
    }
    ${d.MediaQuery.MaxWidth.sm} {
        -webkit-line-clamp: ${e=>{var o,r;return null!==(r=null===(o=e.$maxLines)||void 0===o?void 0:o.mobile)&&void 0!==r?r:"none"}};
    }
`,p=s.default.div`
    ${d.Font["body-md-regular"]}
    margin-top: 0.5rem;

    z-index: 1; // forces sublabel to render above the input
    pointer-events: none; // to allow click events to be passed to the input

    strong,
    b {
        ${d.Font["body-md-semibold"]}
    }
`,g=s.default.div`
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
`,h=s.default.div`
    display: flex;
    height: 100%;
    width: 100%;
    position: relative;
    padding: ${e=>e.$addPadding?"0.6875rem 0rem 0.6875rem 1rem":"0.6875rem 1rem"};
`,m=s.default.button.attrs({type:"button"})`
    color: ${e=>e.$disabled?d.Colour["text-disabled"]:d.Colour["text-error"]};
    white-space: nowrap;
    ${d.Font["body-md-semibold"]}
    height: fit-content;
    padding: 0.6875rem 1rem 0.6875rem 0.5rem;
    border: none;
    background: none;

    cursor: ${e=>e.$disabled?"not-allowed":"pointer"};
`,C=s.default.button.attrs({type:"button"})`
    color: ${e=>e.disabled?d.Colour["text-disabled"]:d.Colour["text-primary"]};
    ${d.Font["body-baseline-semibold"]}
    display: flex;
    align-items: center;
    justify-content: flex-end;
    border: none;
    background-color: ${d.Colour.bg};
    cursor: ${e=>e.disabled?"not-allowed":"pointer"};
    padding: 0 1rem 0.6875rem 1rem;
    padding-top: ${e=>e.$paddingTopRequired?"0.6875rem":"0rem"};
    width: 100%;

    svg {
        width: 1em;
        height: 1em;
        margin-left: 0.5rem;
    }
`,x=s.default.div`
    width: 100%;
    color: ${e=>e.$disabled?d.Colour["text-disabled"]:d.Colour["text-error"]};
    border: none;
    background: ${d.Colour.bg};
    cursor: ${e=>e.$disabled?"not-allowed":"pointer"};
    padding: 0.6875rem 1rem 0.5rem 1rem;
`,f=s.default(o.Alert)`
    width: 100%;
    user-select: none;
`,v=s.default.div`
    padding: 0 1rem;
    padding-top: 0.6875rem;
    padding-bottom: ${e=>e.$isFinalItem?"0.6875rem":"0.5rem"};
    background-color: ${d.Colour.bg};
    ${r.applyHtmlContentStyle({textSize:"body-md"})}

    ${o=>o.$disabled?e.css`
                color: ${d.Colour["text-disabled"]};
            `:o.$selected?e.css`
                color: ${d.Colour["text-selected"]};
            `:e.css`
            color: ${d.Colour.text};
        `}
`,y=s.default(i.Typography.BodyMD)`
    color: ${e=>e.$disabled?d.Colour["text-disabled"]:d.Colour["text-error"]};
`,w=s.default(l.TextList.Ul)`
    color: ${e=>e.$disabled?d.Colour["text-disabled"]:d.Colour["text-error"]};
`,k=s.default(t.ToggleIcon)`
    ${o=>o.$selected?o.$disabled?e.css`
                    color: ${d.Colour["icon-selected-disabled"]};
                `:o.$error?e.css`
                    color: ${d.Colour["icon-error-strong"]};
                `:e.css`
                color: ${d.Colour["icon-selected"]};
            `:o.$disabled?e.css`
                color: ${d.Colour["icon-disabled-subtle"]};
            `:e.css`
            color: ${d.Colour["icon-subtle"]};
        `};
`;exports.AlertContainer=f,exports.Children=v,exports.Container=a,exports.ErrorContainer=x,exports.ErrorList=w,exports.ErrorText=y,exports.ExpandButton=C,exports.HeaderContainer=g,exports.IndicatorLabelContainer=h,exports.Input=c,exports.InputContainer=u,exports.Label=$,exports.RemoveButton=m,exports.StyledToggleIcon=k,exports.SubLabel=p,exports.TextContainer=b;
//# sourceMappingURL=toggle.styles.js.map
