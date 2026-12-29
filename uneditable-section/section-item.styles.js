import{ExclamationTriangleIcon as e}from"@lifesg/react-icons/exclamation-triangle";import r,{css as t}from"styled-components";import{Alert as i}from"../alert/alert.js";import{ComponentLoadingSpinner as n}from"../shared/component-loading-spinner/component-loading-spinner.js";import{MediaQuery as o,Colour as l,Font as a}from"../theme/index.js";const s=r.li`
    display: flex;
    flex-direction: column;

    ${e=>{switch(e.$widthStyle){case"half":return t`
                    grid-column: auto / span ${e.$fullWidth?1:4};
                `;case"full":return t`
                    grid-column: auto / span ${e.$fullWidth?2:8};
                `}}}

    ${o.MaxWidth.lg} {
        grid-column: 1 / -1;
    }

    overflow-wrap: break-word;
`,d=r.div`
    display: flex;
    height: 100%;
    align-items: center;
    justify-content: center;
    color: ${l["icon-primary"]};
    margin-left: 0.5rem;

    svg {
        width: ${a.Spec["body-size-baseline"]};
        height: ${a.Spec["body-size-baseline"]};
    }
`,c=r.button.attrs({type:"button"})`
    ${a["body-baseline-regular"]}
    color: ${l.text};
    border: none;
    background: transparent;
    padding: 0;
    display: flex;
    cursor: pointer;
    align-items: center;
    overflow-wrap: anywhere;
    text-align: left;

    span {
        overflow-wrap: anywhere;
        text-align: left;
    }
`,p=r.span`
    color: ${l["text-disabled"]};
`,m=r(n)`
    margin-right: 0.5rem;
    color: ${l["text-disabled"]};
`,g=r(e)`
    color: ${l["icon-warning"]};
    margin-right: 0.5rem;
    height: ${a.Spec["body-size-baseline"]};
    width: ${a.Spec["body-size-baseline"]};
`,f=r.span`
    color: ${l["text-warning"]};
`,h=r.span`
    ${a["body-baseline-semibold"]}
    color: ${l.hyperlink};
    text-decoration: underline;
    margin-left: 0.5rem;
`,b=r(i)`
    margin-top: 0.5rem;
`;export{c as Clickable,s as Container,g as ErrorIcon,f as ErrorLabel,d as IconContainer,p as LoadingLabel,m as Spinner,b as StyledAlert,h as TryAgainLabel};
//# sourceMappingURL=section-item.styles.js.map
