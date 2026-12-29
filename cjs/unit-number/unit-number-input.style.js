"use strict";var t=require("styled-components"),e=require("../input/input.js"),i=require("../theme/index.js"),n=require("../typography/typography.js");function o(t){return t&&"object"==typeof t&&"default"in t?t:{default:t}}var r=o(t);const d=r.default(e.Input)`
    @supports (field-sizing: content) {
        width: auto;
        flex: 0 1 auto;
        min-width: 1ch;

        input {
            field-sizing: content;
            width: auto;
            min-width: 2ch;
        }
    }

    @supports not (field-sizing: content) {
        width: 2.5rem;
    }

    input {
        text-align: center;
    }
`,p=r.default(e.Input)`
    @supports (field-sizing: content) {
        width: auto;
        flex: 0 1 auto;
        min-width: 1ch;

        input {
            field-sizing: content;
            width: auto;
            min-width: 6rem;
        }
    }

    @supports not (field-sizing: content) {
        width: 6rem;
    }
`,u=r.default(n.Typography.BodyBL)`
    margin: 0;
    padding: 0 ${i.Spacing["spacing-8"]};
    ${e=>{if(e.$inactive)return t.css`
                color: ${i.Colour["text-disabled"]};
            `}}
`,a=r.default.div`
    display: flex;
    align-items: center;
    height: calc(3rem - 2px); // exclude top and bottom borders
`,s=r.default(n.Typography.BodyBL)``;exports.FloorInput=d,exports.ReadOnlyContainer=a,exports.ReadOnlyLabel=s,exports.UnitInput=p,exports.UnitNumberDivider=u;
//# sourceMappingURL=unit-number-input.style.js.map
