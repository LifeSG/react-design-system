import r,{css as t}from"styled-components";import"react/jsx-runtime";import"react";import{Font as o,Colour as e,Spacing as s,Radius as i,Border as d}from"../theme/index.js";import"../util/string-helper.js";import"../shared/dropdown-list/dropdown-label.styles.js";import"../shared/dropdown-list/dropdown-list.js";import"../shared/dropdown-list/dropdown-list-state.js";import{ExpandableElement as l}from"../shared/dropdown-list/expandable-element.js";import"@lifesg/react-icons/caret-right";import"react-virtuoso";import"../button/button.style.js";import"../util/calendar-helper.js";import"../util/date-helper.js";import"../util/date-input-helper.js";import"../util/file-helper.js";import"../util/simple-id-generator.js";import"@react-aria/live-announcer";import"../shared/dropdown-wrapper/element-with-dropdown.js";import{ListItem as p}from"../shared/dropdown-list/dropdown-list.styles.js";export{SelectedIndicator,UnselectedIndicator}from"../shared/dropdown-list/dropdown-list.styles.js";import"../shared/dropdown-list/dropdown-search.js";import"immer";import"../_virtual/isEmpty.js";import"../_virtual/isEqual.js";import"../shared/dropdown-list/nested-dropdown-list.styles.js";import"../shared/dropdown-list/virtuoso-components.js";import"@lifesg/react-icons/cross";import"../shared/dropdown-list/selected-tag-list.styles.js";import{IconContainer as n}from"../shared/dropdown-list/expandable-element.styles.js";const a=r(l)`
    min-width: 9rem;
    width: auto;
    ${o["body-md-semibold"]}
    color: ${e["text-primary"]};
    height: 2.5rem;
    padding: 0 ${s["spacing-16"]};
    border-radius: ${i.sm};
    border: ${d["width-010"]} ${d.solid} ${e.border};
    background: ${e.bg};

    ${n} {
        margin-left: auto;

        svg {
            color: ${e["text-selected"]};
        }
    }
`,m=t`
    display: flex;
    align-items: center;

    svg {
        height: 1rem;
        width: 1rem;
    }
`,c=r.span`
    ${m}
    color: ${e["icon-primary"]};
`,h=r.div`
    border-radius: ${i.sm};
    border: ${d["width-010"]} ${d.solid} ${e.border};
    background: ${e.bg};
    overflow: hidden;
`,g=r.ul`
    list-style: none;
    margin: 0;
    padding: ${s["spacing-8"]};
`,u=r(p)`
    align-items: center;
    ${o["body-md-regular"]}
    color: ${e.text};

    &:hover {
        background: ${e["bg-hover-subtle"]};
    }

    ${r=>r.$selected&&t`
            background: transparent;
            color: ${e["text-selected"]};

            &:hover {
                background: ${e["bg-hover"]};
            }
        `}
`;export{u as DropdownItem,g as DropdownList,h as DropdownPanel,c as LanguageIconWrapper,a as StyledExpandableElement};
//# sourceMappingURL=dropdown-variant.style.js.map
