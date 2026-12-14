"use strict";var e=require("styled-components"),r=require("../shared/styles/index.js"),a=require("../theme/index.js");function t(e){return e&&"object"==typeof e&&"default"in e?e:{default:e}}var i=t(e);const d=i.default.div`
    overflow: hidden;
    border: ${a.Border["width-010"]} ${a.Border.solid} ${a.Colour.border};
    border-radius: ${a.Radius.sm};
    background: ${a.Colour.bg};
    padding: ${a.Spacing["spacing-16"]};
    min-width: 23rem;

    ${a.MediaQuery.MaxWidth.sm} {
        min-width: unset;
        width: calc(100vw - ${a.Breakpoint["sm-margin"]}px * 2);
    }

    ${a.MediaQuery.MaxWidth.xs} {
        width: calc(100vw - ${a.Breakpoint["xs-margin"]}px * 2);
    }

    ${a.MediaQuery.MaxWidth.xxs} {
        width: calc(100vw - ${a.Breakpoint["xxs-margin"]}px * 2);
    }
`,o=i.default.span`
    display: flex;
    align-items: baseline;
`,l=i.default.span`
    margin: 0 0.5rem;
    color: ${a.Colour.text};
`,n=i.default.span`
    ${e=>"small"===e.$variant?a.Font["body-md-regular"]:a.Font["body-baseline-regular"]}
    text-align: left;
    ${a=>{if("middle"!==a.$truncateType)return e.css`
                    ${r.lineClampCss(1)}
                `}}
    overflow: hidden;
`,s=i.default(n)`
    color: ${a.Colour["text-subtler"]};
`;exports.HistogramSliderDropdownContainer=d,exports.Label=o,exports.PlaceholderLabel=s,exports.Separator=l,exports.ValueLabel=n;
//# sourceMappingURL=select-histogram.styles.js.map
