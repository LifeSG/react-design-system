import type { FilterItemCheckboxExtractorProps } from "./internal-types";
import type { FilterItemCheckboxOptionProps, FilterItemCheckboxProps } from "./types";
export declare const FilterItemCheckbox: {
    <T = FilterItemCheckboxOptionProps>({ selectedOptions, options, showAsCheckboxInMobile, minimisableOptions, onSelect, labelExtractor, valueExtractor, useToggleContentWidth, ...filterItemProps }: FilterItemCheckboxProps<T> & FilterItemCheckboxExtractorProps<T>): import("react/jsx-runtime").JSX.Element;
    displayName: string;
};
