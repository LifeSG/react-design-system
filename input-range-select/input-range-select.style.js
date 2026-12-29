import t from"styled-components";import{ClearButton as o}from"../input/input.style.js";import{InputWrapper as r}from"../shared/input-wrapper/input-wrapper.js";import{Spacing as e,Colour as i}from"../theme/index.js";const n=t(o)`
    position: absolute;
    right: 0;
    padding-left: ${e["spacing-8"]};
    margin-right: 0;
`,p=t(r)`
    height: 3rem;
`,s=t.button.attrs({type:"button"})`
    appearance: none;
    border: 0;
    background: transparent;
    display: flex;
    flex: 1;
    color: ${i.text};

    &:focus,
    &:active {
        outline: none;
    }

    &:focus-visible {
        outline: 2px solid ${i["border-focus"]};
        border-radius: 4px;
    }

    &:disabled {
        cursor: not-allowed;
    }
`;export{n as ClearIconContainer,s as RangeSelectorButton,p as StyledInputWrapper};
//# sourceMappingURL=input-range-select.style.js.map
