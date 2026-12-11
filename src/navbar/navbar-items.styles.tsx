import { ChevronUpIcon } from "@lifesg/react-icons/chevron-up";
import styled, { css } from "styled-components";
import { ClickableIcon } from "../shared/clickable-icon";
import { Font, MediaQuery, Spacing } from "../theme";
import { Colour } from "../theme";
import { ThemeNavbar } from "../theme/components/theme-helper";
import { TypographyWeight } from "../typography";

// =============================================================================
// STYLE INTERFACE, transient props are denoted with $
// See more https://styled-components.com/docs/api#transient-props
// =============================================================================
interface StyleProps {
    $selected: boolean;
    $expanded?: boolean;
}

interface WrapperStyleProps {
    $alignLeft: boolean | undefined;
}

interface ItemStyleProps {
    $hiddenBranding: boolean | undefined;
}

// =============================================================================
// WRAPPER
// =============================================================================

export const Wrapper = styled.ul<WrapperStyleProps>`
    display: flex;
    list-style: none;
    position: relative;

    ${(props) => props.$alignLeft && "margin-right: auto;"}

    ${MediaQuery.MaxWidth.lg} {
        display: none;
    }
`;

export const MobileWrapper = styled.ul`
    display: none;
    list-style: none;

    ${MediaQuery.MaxWidth.lg} {
        display: flex;
        flex-direction: column;
        overflow: hidden;
    }
`;

// =============================================================================
// LINK ITEMS
// =============================================================================
export const LinkItem = styled.li<ItemStyleProps>`
    display: flex;
    margin: 0 1rem;

    &:first-child {
        // negative margin to preserve touch target size for link
        margin-left: ${(props) => (props.$hiddenBranding ? "-0.5rem" : "0")};
    }

    ${MediaQuery.MaxWidth.lg} {
        flex-direction: column;
        width: 100%;
        margin-left: 0rem;
    }
`;

const linkCss = css<{ $selected: boolean; $weight: TypographyWeight }>`
    ${(props) => Font[`body-md-${props.$weight}`]}

    display: flex;
    position: relative;
    align-items: center;
    text-align: center;
    color: ${ThemeNavbar["navbar-link-colour-text"]};
    height: 100%;
    gap: ${Spacing["spacing-16"]};

    &:active,
    &:hover,
    &:focus,
    &:focus-within {
        color: ${(props) =>
            props.$selected
                ? ThemeNavbar["navbar-link-colour-text-selected-hover"]
                : ThemeNavbar["navbar-link-colour-text-hover"]};
    }

    ${MediaQuery.MaxWidth.lg} {
        width: 100%;
        padding: 10px ${Spacing["spacing-24"]};
        text-align: left;
    }
`;
export const Link = styled.a<{ $selected: boolean; $weight: TypographyWeight }>`
    ${linkCss}
`;

export const LinkButton = styled.button.attrs({ type: "button" })<{
    $selected: boolean;
    $weight: TypographyWeight;
}>`
    ${linkCss}
    background: none;
    border: 0;
    padding: 0;
    cursor: pointer;
    text-align: left;
    margin: 0;
    box-shadow: none;
    font: inherit;
    color: inherit;
`;

export const LinkLabel = styled.div`
    flex: 1;

    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
    white-space: pre-wrap;
`;

export const LinkIndicator = styled.div<StyleProps>`
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 0.25rem;
    background-color: ${Colour["border-selected"]};

    ${(props) =>
        props.$selected &&
        css`
            ${Link}:active &,
            ${Link}:hover &,
            ${Link}:focus &,
            ${LinkButton}:active &,
            ${LinkButton}:hover &,
            ${LinkButton}:focus & {
                background-color: ${Colour["border-selected-hover"]};
            }
        `};

    ${MediaQuery.MaxWidth.lg} {
        left: 0;
        right: unset;
        top: 0;
        bottom: 0;
        height: 100%;
        width: 0.25rem;
    }
`;

export const LinkIconContainer = styled.div`
    margin-right: -0.5rem;
`;

export const ExpandCollapseButton = styled(ClickableIcon)<StyleProps>`
    padding: 0.5rem;
    transform: rotate(${(props) => (props.$expanded ? 0 : 180)}deg);
    transition: transform 300ms ease-in-out;
    margin: auto 0;
`;

export const ChevronIcon = styled(ChevronUpIcon)<StyleProps>`
    height: 1.25rem;
    width: 1.25rem;
    color: ${Colour.icon};

    ${Link}:active &,
    ${Link}:hover &,
    ${Link}:focus &,
    ${LinkButton}:active &,
    ${LinkButton}:hover &,
    ${LinkButton}:focus & {
        color: ${(props) =>
            props.$selected
                ? Colour["icon-selected-hover"]
                : Colour["icon-hover"]};
    }
`;

export const ChevronIconDesktop = styled(ChevronIcon)<StyleProps>`
    transform: rotate(${(props) => (props.$expanded ? 0 : 180)}deg);
    transition: transform 300ms ease-in-out;

    height: 1.125rem;
    width: 1.125rem;
`;
