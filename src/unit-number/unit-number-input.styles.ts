import { css } from "@linaria/core";

import { Colour, Spacing } from "../theme";

export const hashContainer = css``;

export const segment = css`
    @supports (field-sizing: content) {
        width: auto;
        flex-shrink: 0;

        input {
            field-sizing: content;
            width: auto;
        }
    }
`;

export const segmentFloor = css`
    @supports not (field-sizing: content) {
        width: 2.5rem;
    }

    input {
        text-align: center;
    }

    @supports (field-sizing: content) {
        input {
            min-width: 2ch;
        }
    }
`;

export const segmentUnit = css`
    @supports not (field-sizing: content) {
        width: 6rem;
    }

    input {
        text-align: left;
    }

    @supports (field-sizing: content) {
        input {
            min-width: 6rem;
        }
    }
`;

export const unitNumberDivider = css`
    margin: 0;
    padding: 0 ${Spacing["spacing-8"]};
`;

export const unitNumberDividerInactive = css`
    color: ${Colour["text-disabled"]};
`;

export const readOnlyFloor = css`
    flex-shrink: 0;
`;

export const readOnlyContainer = css`
    display: flex;
    align-items: center;

    height: calc(3rem - 2px); /* exclude top and bottom borders */
`;
