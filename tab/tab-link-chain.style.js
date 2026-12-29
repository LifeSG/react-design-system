import t,{css as e}from"styled-components";import{FadeWrapper as i}from"../shared/fade-wrapper/fade-wrapper.js";import{Border as r,Colour as o,MediaQuery as n,Spacing as d,Radius as a,Font as s}from"../theme/index.js";const l=t.ul`
    display: inline-flex;
    width: 100%;
    list-style-type: none;

    ${t=>{if(t.$fullWidthIndicatorLine)return e`
                &::after {
                    content: "";
                    height: inherit;
                    flex-grow: 1;
                    /* follows the border in ChainItem */
                    border-bottom: ${r["width-040"]} ${r.solid}
                        ${o.border};
                }
            `}}
`,$=t.li`
    display: flex;
    justify-content: center;
    flex-shrink: 0;
    border-bottom: ${r["width-040"]} ${r.solid} ${o.border};

    ${t=>{if(t.$width)return e`
                width: ${t.$width};
            `}}

    ${t=>{if(t.$active)return e`
                border-color: ${o["border-primary"]};
            `}}

    ${n.MaxWidth.sm} {
        flex: 1;
        justify-content: center;
    }
`,c=e`
    padding: ${d["spacing-16"]} ${d["spacing-16"]}
        ${d["spacing-20"]};
`,p=e`
    display: flex;
    flex-direction: row;
    align-items: center;
`,f=t.div`
    /* position: relative; */
    ${p}
    flex-direction: ${t=>t.$reversed?"row-reverse":"row"};
    gap: 0.5rem;
    ${c}
    cursor: pointer;
    width: 100%;
    justify-content: center;

    &:has(button:focus-visible) {
        outline: 2px solid ${o["focus-ring"]};
        outline-offset: -2px;
        border-radius: ${a.sm};
    }
`,b=t.div`
    position: relative;
`,u=e`
    ${p}
    border: none;
    background: none;
`,m=t.div`
    ${u}
    position: absolute;
    ${s["body-baseline-regular"]}
    color: ${o["text-subtler"]};
    opacity: 1;

    ${t=>{if(t.$active)return e`
                opacity: 0;
            `}}
`,h=t.button.attrs({type:"button"})`
    ${u}
    ${s["body-baseline-semibold"]}
    color: ${o["text-primary"]};
    opacity: 0;
    outline: none;

    ${t=>{if(t.$active)return e`
                opacity: 1;
            `}}
`,y=t(i)`
    [data-id="left-fade-indicator-button"],
    [data-id="right-fade-indicator-button"] {
        margin-bottom: ${d["spacing-4"]};
    }
`;export{h as BoldLabel,l as Chain,$ as ChainItem,f as ChainLink,y as CustomFadeWrapper,m as Label,b as LabelContainer};
//# sourceMappingURL=tab-link-chain.style.js.map
