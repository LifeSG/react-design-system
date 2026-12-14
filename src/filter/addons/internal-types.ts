import type { FilterItemCheckboxOptionProps } from "./types";

export interface FlattenedFilterOption<T = FilterItemCheckboxOptionProps> {
    originalItem: T;
    keyPath: string[];
    level: number;
    hasChildren: boolean;
    parentKeyPath?: string[] | undefined;
    indexInParent: number;
    parentSetSize: number;
}

/** Nested children are read from `options` for every option shape */
export interface NestableOption<T> {
    options?: T[] | undefined;
}
