import e,{css as i}from"styled-components";import{lineClampCss as r}from"../shared/styles/index.js";import{Border as d,Colour as t,Radius as a,Spacing as s,MediaQuery as n,Breakpoint as o,Font as l}from"../theme/index.js";const m=e.div`
    overflow: hidden;
    border: ${d["width-010"]} ${d.solid} ${t.border};
    border-radius: ${a.sm};
    background: ${t.bg};
    padding: ${s["spacing-16"]};
    min-width: 23rem;

    ${n.MaxWidth.sm} {
        min-width: unset;
        width: calc(100vw - ${o["sm-margin"]}px * 2);
    }

    ${n.MaxWidth.xs} {
        width: calc(100vw - ${o["xs-margin"]}px * 2);
    }

    ${n.MaxWidth.xxs} {
        width: calc(100vw - ${o["xxs-margin"]}px * 2);
    }
`,x=e.span`
    display: flex;
    align-items: baseline;
`,$=e.span`
    margin: 0 0.5rem;
    color: ${t.text};
`,p=e.span`
    ${e=>"small"===e.$variant?l["body-md-regular"]:l["body-baseline-regular"]}
    text-align: left;
    ${e=>{if("middle"!==e.$truncateType)return i`
                    ${r(1)}
                `}}
    overflow: hidden;
`,c=e(p)`
    color: ${t["text-subtler"]};
`;export{m as HistogramSliderDropdownContainer,x as Label,c as PlaceholderLabel,$ as Separator,p as ValueLabel};
//# sourceMappingURL=select-histogram.styles.js.map
