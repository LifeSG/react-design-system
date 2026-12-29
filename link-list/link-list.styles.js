import{ChevronRightIcon as r}from"@lifesg/react-icons/chevron-right";import{MinusIcon as o}from"@lifesg/react-icons/minus";import{PlusIcon as e}from"@lifesg/react-icons/plus";import{animated as t}from"@react-spring/web";import i,{css as d}from"styled-components";import{Colour as n,Border as $}from"../theme/index.js";import{Typography as m}from"../typography/typography.js";const l=d`
    height: 1.375rem;
    width: 1.375rem;
    color: ${n["icon-primary"]};
`,a=i.div`
    border-top: ${$["width-010"]} ${$.solid} ${n.border};
    border-bottom: ${$["width-010"]} ${$.solid} ${n.border};
`,p=i(m.HeadingSM)`
    color: ${n["text-primary"]};
`,s=i(m.HeadingXS)`
    color: ${n["text-primary"]};
`,c=i(r)`
    ${l}
`,g=i.a`
    padding: 1rem 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    min-height: 4rem;

    &:not(:last-of-type) {
        border-bottom: ${$["width-010"]} ${$.solid} ${n.border};
    }

    &:hover {
        ${p},
        ${s},
        ${c} {
            color: ${n["text-hover"]};
        }
    }
`,h=i.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    margin-right: 1rem;
`,f=i(m.BodyMD)`
    margin-top: 0.25rem;
`,b=t(i.div`
    overflow: hidden;
`),y=i.div`
    ${r=>r.$border&&d`
            border-top: ${$["width-010"]} ${$.solid} ${n.border};
        `}
`,x=i(m.BodyMD)`
    color: ${n["text-primary"]};
`,u=i(e)`
    ${l}
`,v=i(o)`
    ${l}
`,w=i.button.attrs({type:"button"})`
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    padding: 1rem 0;
    border: none;
    background: none;
    cursor: pointer;
    border-top: ${$["width-010"]} ${$.solid} ${n.border};
    gap: 1rem;

    ${r=>r.$loading&&d`
            cursor: default;
            flex-direction: row-reverse;

            ${x},
            ${u},
            ${v} {
                color: ${n["text-disabled"]};
                text-decoration: none;
            }
        `}

    ${r=>!r.$loading&&d`
            &:hover {
                ${x},
                ${u},
                ${v} {
                    color: ${n["text-hover"]};
                    text-decoration: underline;
                }
            }
        `}
`;export{a as Container,f as Description,b as Expandable,y as ExpandableChild,g as ItemContainer,h as ItemContentContainer,c as ItemIcon,p as ItemTitleDefault,s as ItemTitleSmall,w as ToggleButton,x as ToggleButtonLabel,v as ViewLessIcon,u as ViewMoreIcon};
//# sourceMappingURL=link-list.styles.js.map
