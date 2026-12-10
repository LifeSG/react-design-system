import styled, { css } from "styled-components";
import { Input } from "../input";
import { Colour, Spacing } from "../theme";
import { Typography } from "../typography";

// =============================================================================
// STYLE INTERFACE, transient props are denoted with $
// See more https://styled-components.com/docs/api#transient-props
// =============================================================================
interface LabelStyleProps {
    $inactive?: boolean;
}

// =============================================================================
// STYLING
// =============================================================================
export const FloorInput = styled(Input)`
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
`;

export const UnitInput = styled(Input)`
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
`;

export const UnitNumberDivider = styled(Typography.BodyBL)<LabelStyleProps>`
    margin: 0;
    padding: 0 ${Spacing["spacing-8"]};
    ${(props) => {
        if (props.$inactive) {
            return css`
                color: ${Colour["text-disabled"]};
            `;
        }
    }}
`;

export const ReadOnlyContainer = styled.div`
    display: flex;
    align-items: center;
    height: calc(3rem - 2px); // exclude top and bottom borders
`;

export const ReadOnlyLabel = styled(Typography.BodyBL)<LabelStyleProps>``;
