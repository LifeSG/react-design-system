import { StyledComponentProps, getCollection, getValue } from "../helpers";
import { ThemeCollectionSpec } from "../internal-types";
import { ColourScheme, SemanticColourSet } from "../types";
import {
    A11yPlaygroundColourSet,
    A11yPlaygroundDarkColourSet,
} from "./specs/a11yplayground-semantic-tokens";
import {
    LifeSGColourSet,
    LifeSGDarkColourSet,
} from "./specs/lifesg-semantic-tokens";
import { PAColourSet } from "./specs/pa-semantic-tokens";
import {
    SGWDigitalLobbyColourSet,
    SGWDigitalLobbyDarkColourSet,
} from "./specs/sgwdigitallobby-tokens";
import { SPFColourSet } from "./specs/spf-semantic-tokens";
import { SemanticColourCollectionMap } from "./types";

export const ColourSpec: ThemeCollectionSpec<
    SemanticColourCollectionMap,
    ColourScheme
> = {
    collections: {
        lifesg: LifeSGColourSet,
        bookingsg: LifeSGColourSet,
        rbs: LifeSGColourSet,
        mylegacy: LifeSGColourSet,
        ccube: LifeSGColourSet,
        oneservice: LifeSGColourSet,
        pa: PAColourSet,
        a11yplayground: A11yPlaygroundColourSet,
        supportgowhere: LifeSGColourSet,
        sgwdigitallobby: SGWDigitalLobbyColourSet,
        imda: LifeSGColourSet,
        spf: SPFColourSet,
        smgs: LifeSGColourSet,
        careercompass: LifeSGColourSet,
        toteboard: LifeSGColourSet,
    },
    defaultValue: "lifesg",
};

export const DarkColourSpec: ThemeCollectionSpec<
    SemanticColourCollectionMap,
    ColourScheme
> = {
    collections: {
        lifesg: LifeSGDarkColourSet,
        bookingsg: LifeSGDarkColourSet,
        rbs: LifeSGDarkColourSet,
        mylegacy: LifeSGDarkColourSet,
        ccube: LifeSGDarkColourSet,
        oneservice: LifeSGDarkColourSet,
        pa: LifeSGDarkColourSet,
        a11yplayground: A11yPlaygroundDarkColourSet,
        supportgowhere: LifeSGDarkColourSet,
        sgwdigitallobby: SGWDigitalLobbyDarkColourSet,
        imda: LifeSGDarkColourSet,
        spf: LifeSGDarkColourSet,
        smgs: LifeSGDarkColourSet,
        careercompass: LifeSGDarkColourSet,
        toteboard: LifeSGDarkColourSet,
    },
    defaultValue: "lifesg",
};

export const getSemanticColour = (key: keyof SemanticColourSet) => {
    return (props: StyledComponentProps): string => {
        const theme = props.theme;
        const isDarkMode = theme?.colourMode === "dark";

        // Select the appropriate color spec based on theme mode
        const spec = isDarkMode ? DarkColourSpec : ColourSpec;
        const colorSet: SemanticColourSet = getCollection(
            spec,
            theme?.colourScheme
        );

        // Check for mode-specific overrides first,
        // then fallback to general overrides
        const overrideKey = isDarkMode
            ? "semanticColourDark"
            : "semanticColour";
        const overrides = theme?.overrides?.[overrideKey];

        const colorValue = overrides
            ? getValue(colorSet, key, overrides)
            : colorSet[key];

        // If function, resolve with props
        if (typeof colorValue === "function") {
            return (colorValue as (props: any) => string)(props);
        }

        return colorValue as string;
    };
};

export const ColourSemantic: {
    [key in keyof SemanticColourSet]: (props: StyledComponentProps) => string;
} = {
    // text
    text: getSemanticColour("text"),
    "text-subtle": getSemanticColour("text-subtle"),
    "text-subtler": getSemanticColour("text-subtler"),
    "text-subtlest": getSemanticColour("text-subtlest"),
    "text-primary": getSemanticColour("text-primary"),
    "text-primary-strong": getSemanticColour("text-primary-strong"),
    "text-primary-stronger": getSemanticColour("text-primary-stronger"),
    "text-primary-strongest": getSemanticColour("text-primary-strongest"),
    "text-brand": getSemanticColour("text-brand"),
    "text-secondary": getSemanticColour("text-secondary"),
    "text-secondary-subtle": getSemanticColour("text-secondary-subtle"),

    "text-hover": getSemanticColour("text-hover"),
    "text-selected": getSemanticColour("text-selected"),
    "text-selected-hover": getSemanticColour("text-selected-hover"),

    "text-disabled": getSemanticColour("text-disabled"),
    "text-disabled-subtle": getSemanticColour("text-disabled-subtle"),
    "text-disabled-subtlest": getSemanticColour("text-disabled-subtlest"),
    "text-selected-disabled": getSemanticColour("text-selected-disabled"),

    "text-success": getSemanticColour("text-success"),
    "text-warning": getSemanticColour("text-warning"),
    "text-error": getSemanticColour("text-error"),
    "text-info": getSemanticColour("text-info"),
    "text-inverse": getSemanticColour("text-inverse"),

    // icon
    icon: getSemanticColour("icon"),
    "icon-subtle": getSemanticColour("icon-subtle"),
    "icon-subtlest": getSemanticColour("icon-subtlest"),
    "icon-strongest": getSemanticColour("icon-strongest"),
    "icon-primary": getSemanticColour("icon-primary"),
    "icon-primary-subtle": getSemanticColour("icon-primary-subtle"),
    "icon-primary-subtlest": getSemanticColour("icon-primary-subtlest"),
    "icon-brand": getSemanticColour("icon-brand"),
    "icon-secondary": getSemanticColour("icon-secondary"),
    "icon-secondary-subtle": getSemanticColour("icon-secondary-subtle"),

    "icon-hover": getSemanticColour("icon-hover"),
    "icon-selected": getSemanticColour("icon-selected"),
    "icon-selected-hover": getSemanticColour("icon-selected-hover"),

    "icon-disabled": getSemanticColour("icon-disabled"),
    "icon-disabled-subtle": getSemanticColour("icon-disabled-subtle"),
    "icon-disabled-subtlest": getSemanticColour("icon-disabled-subtlest"),
    "icon-selected-disabled": getSemanticColour("icon-selected-disabled"),

    "icon-success": getSemanticColour("icon-success"),
    "icon-success-subtle": getSemanticColour("icon-success-subtle"),
    "icon-warning": getSemanticColour("icon-warning"),
    "icon-error": getSemanticColour("icon-error"),
    "icon-error-subtle": getSemanticColour("icon-error-subtle"),
    "icon-error-strong": getSemanticColour("icon-error-strong"),
    "icon-info": getSemanticColour("icon-info"),
    "icon-info-subtle": getSemanticColour("icon-info-subtle"),
    "icon-inverse": getSemanticColour("icon-inverse"),
    "icon-primary-inverse": getSemanticColour("icon-primary-inverse"),

    // border
    border: getSemanticColour("border"),
    "border-strong": getSemanticColour("border-strong"),
    "border-stronger": getSemanticColour("border-stronger"),
    "border-primary": getSemanticColour("border-primary"),
    "border-primary-strong": getSemanticColour("border-primary-strong"),
    "border-primary-subtle": getSemanticColour("border-primary-subtle"),

    "border-hover": getSemanticColour("border-hover"),
    "border-hover-strong": getSemanticColour("border-hover-strong"),

    "border-selected": getSemanticColour("border-selected"),
    "border-selected-subtle": getSemanticColour("border-selected-subtle"),
    "border-selected-subtlest": getSemanticColour("border-selected-subtlest"),
    "border-selected-hover": getSemanticColour("border-selected-hover"),

    "border-focus": getSemanticColour("border-focus"),
    "border-focus-strong": getSemanticColour("border-focus-strong"),

    "border-disabled": getSemanticColour("border-disabled"),
    "border-selected-disabled": getSemanticColour("border-selected-disabled"),

    "border-success": getSemanticColour("border-success"),
    "border-warning": getSemanticColour("border-warning"),
    "border-error": getSemanticColour("border-error"),
    "border-error-focus": getSemanticColour("border-error-focus"),
    "border-error-focus-strong": getSemanticColour("border-error-focus-strong"),
    "border-error-strong": getSemanticColour("border-error-strong"),
    "border-info": getSemanticColour("border-info"),

    // background
    bg: getSemanticColour("bg"),
    "bg-strong": getSemanticColour("bg-strong"),
    "bg-stronger": getSemanticColour("bg-stronger"),
    "bg-strongest": getSemanticColour("bg-strongest"),

    "bg-hover": getSemanticColour("bg-hover"),
    "bg-hover-strong": getSemanticColour("bg-hover-strong"),
    "bg-hover-subtle": getSemanticColour("bg-hover-subtle"),
    "bg-hover-neutral": getSemanticColour("bg-hover-neutral"),
    "bg-hover-neutral-strong": getSemanticColour("bg-hover-neutral-strong"),

    "bg-selected": getSemanticColour("bg-selected"),
    "bg-selected-hover": getSemanticColour("bg-selected-hover"),
    "bg-selected-strong": getSemanticColour("bg-selected-strong"),
    "bg-selected-stronger": getSemanticColour("bg-selected-stronger"),
    "bg-selected-strongest": getSemanticColour("bg-selected-strongest"),
    "bg-selected-strongest-hover": getSemanticColour(
        "bg-selected-strongest-hover"
    ),

    "bg-disabled": getSemanticColour("bg-disabled"),
    "bg-selected-disabled": getSemanticColour("bg-selected-disabled"),
    "bg-selected-stronger-disabled": getSemanticColour(
        "bg-selected-stronger-disabled"
    ),

    "bg-success": getSemanticColour("bg-success"),
    "bg-success-hover": getSemanticColour("bg-success-hover"),
    "bg-success-strong": getSemanticColour("bg-success-strong"),
    "bg-success-strong-hover": getSemanticColour("bg-success-strong-hover"),
    "bg-warning": getSemanticColour("bg-warning"),
    "bg-warning-hover": getSemanticColour("bg-warning-hover"),
    "bg-warning-strong": getSemanticColour("bg-warning-strong"),
    "bg-warning-strong-hover": getSemanticColour("bg-warning-strong-hover"),
    "bg-info": getSemanticColour("bg-info"),
    "bg-info-hover": getSemanticColour("bg-info-hover"),
    "bg-info-strong": getSemanticColour("bg-info-strong"),
    "bg-info-strong-hover": getSemanticColour("bg-info-strong-hover"),
    "bg-error": getSemanticColour("bg-error"),
    "bg-error-hover": getSemanticColour("bg-error-hover"),
    "bg-error-strong": getSemanticColour("bg-error-strong"),
    "bg-error-strong-hover": getSemanticColour("bg-error-strong-hover"),

    "bg-inverse": getSemanticColour("bg-inverse"),
    "bg-inverse-subtle": getSemanticColour("bg-inverse-subtle"),
    "bg-inverse-subtler": getSemanticColour("bg-inverse-subtler"),
    "bg-inverse-subtlest": getSemanticColour("bg-inverse-subtlest"),
    "bg-inverse-hover": getSemanticColour("bg-inverse-hover"),

    "bg-primary": getSemanticColour("bg-primary"),
    "bg-primary-strong": getSemanticColour("bg-primary-strong"),
    "bg-primary-subtle": getSemanticColour("bg-primary-subtle"),
    "bg-primary-subtler": getSemanticColour("bg-primary-subtler"),
    "bg-primary-subtlest": getSemanticColour("bg-primary-subtlest"),
    "bg-secondary": getSemanticColour("bg-secondary"),
    "bg-secondary-subtle": getSemanticColour("bg-secondary-subtle"),
    "bg-secondary-subtler": getSemanticColour("bg-secondary-subtler"),
    "bg-secondary-subtlest": getSemanticColour("bg-secondary-subtlest"),
    "bg-brand-subtler": getSemanticColour("bg-brand-subtler"),
    "bg-brand-subtlest": getSemanticColour("bg-brand-subtlest"),
    "bg-available": getSemanticColour("bg-available"),

    "bg-primary-hover": getSemanticColour("bg-primary-hover"),
    "bg-primary-strong-hover": getSemanticColour("bg-primary-strong-hover"),
    "bg-primary-subtlest-hover": getSemanticColour("bg-primary-subtlest-hover"),

    "bg-primary-subtlest-selected": getSemanticColour(
        "bg-primary-subtlest-selected"
    ),

    // overlay
    "overlay-strong": getSemanticColour("overlay-strong"),
    "overlay-subtle": getSemanticColour("overlay-subtle"),

    // hyperlink
    hyperlink: getSemanticColour("hyperlink"),
    "hyperlink-hover": getSemanticColour("hyperlink-hover"),
    "hyperlink-visited": getSemanticColour("hyperlink-visited"),
    "hyperlink-inverse": getSemanticColour("hyperlink-inverse"),

    // focus ring
    "focus-ring": getSemanticColour("focus-ring"),
    "focus-ring-inverse": getSemanticColour("focus-ring-inverse"),
};
