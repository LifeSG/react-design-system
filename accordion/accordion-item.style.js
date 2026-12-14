import{ChevronUpIcon as e}from"@lifesg/react-icons/chevron-up";import{animated as t}from"@react-spring/web";import o,{css as i}from"styled-components";import{Colour as n,Border as r,Spacing as d,Radius as a,Motion as s,Font as p,MediaQuery as l}from"../theme/index.js";const $=o.div`
    background-color: ${n.bg};
    border-top: ${r["width-010"]} ${r.solid} ${n.border};
    ${e=>e.$expanded&&i`
            padding-bottom: ${d["spacing-16"]};
        `}
`,c=o.button.attrs({type:"button"})`
    background: transparent;
    border: none;
    border-radius: ${a.sm};
    outline: none;
    text-align: left;
    user-select: text;

    width: 100%;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: ${d["spacing-48"]};
    padding: ${d["spacing-16"]} 0;

    ${e=>e.$expanded&&i`
            padding-bottom: ${d["spacing-8"]};
        `}

    ${e=>e.$collapsible&&i`
            cursor: pointer;
        `}

    &:focus-visible {
        outline: 2px solid ${n["focus-ring"]};
        outline-offset: 0;
    }
`,g=o.span`
    flex: 1;
    transition: all ${s["duration-250"]} ${s["ease-standard"]};
    color: ${n.text};

    ${e=>"small"===e.$type?p["heading-xs-bold"]:p["heading-sm-bold"]}
`,m=o.span`
    transform: rotate(${e=>e.$expanded?0:180}deg);
    transition: transform ${s["duration-250"]} ${s["ease-default"]};
`,b=o(e)`
    height: 1.25rem;
    width: 1.25rem;
    color: ${n["icon-primary"]};
`,f=t(o.div`
    overflow: hidden;
`),u=o.div`
    display: inline-block;
    padding-right: ${d["spacing-64"]};

    ${l.MaxWidth.lg} {
        padding-right: 0;
    }
`;export{b as ChevronIcon,$ as Container,u as ContentContainer,c as ExpandCollapseButton,f as Expandable,m as IconContainer,g as Title};
//# sourceMappingURL=accordion-item.style.js.map
