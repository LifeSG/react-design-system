import t,{css as i}from"styled-components";import{Input as n}from"../input/input.js";import{Spacing as o,Colour as e}from"../theme/index.js";import{Typography as d}from"../typography/typography.js";const p=t(n)`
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
`,r=t(n)`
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
`,s=t(d.BodyBL)`
    margin: 0;
    padding: 0 ${o["spacing-8"]};
    ${t=>{if(t.$inactive)return i`
                color: ${e["text-disabled"]};
            `}}
`,m=t.div`
    display: flex;
    align-items: center;
    height: calc(3rem - 2px); // exclude top and bottom borders
`,c=t(d.BodyBL)``;export{p as FloorInput,m as ReadOnlyContainer,c as ReadOnlyLabel,r as UnitInput,s as UnitNumberDivider};
//# sourceMappingURL=unit-number-input.style.js.map
