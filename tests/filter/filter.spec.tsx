import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { Filter } from "src";
import type { FilterItemCheckboxOptionProps } from "src/filter/addons/types";
import { FilterContext } from "src/filter/filter-context";
import { FilterModal } from "src/filter/filter-modal";
import { FilterSidebar } from "src/filter/filter-sidebar";
import { useMaxWidthMediaQuery } from "src/theme";

import { setupCommonDomMocks } from "../_common";

jest.mock("src/theme", () => {
    const actual = jest.requireActual("src/theme");

    return {
        ...actual,
        useMaxWidthMediaQuery: jest.fn(),
    };
});

describe("Filter", () => {
    beforeEach(() => {
        jest.resetAllMocks();

        setupCommonDomMocks();

        jest.mocked(useMaxWidthMediaQuery).mockReturnValue(false);
    });

    it("should render the relevant components correctly on desktop", () => {
        render(
            <Filter>
                <Filter.Item data-testid="item1">{ITEM_CONTENT}</Filter.Item>
                <Filter.Item data-testid="item2">{ITEM_CONTENT}</Filter.Item>
            </Filter>
        );

        const desktop = within(screen.getByTestId(DESKTOP_TESTID));
        expect(desktop.getByTestId("item1")).toBeInTheDocument();
        expect(desktop.getByTestId("item2")).toBeInTheDocument();
    });

    it("should render the relevant components correctly on mobile", () => {
        jest.mocked(useMaxWidthMediaQuery).mockReturnValue(true);

        render(
            <Filter>
                <Filter.Item data-testid="item1">{ITEM_CONTENT}</Filter.Item>
                <Filter.Item data-testid="item2">{ITEM_CONTENT}</Filter.Item>
            </Filter>
        );

        act(() => {
            fireEvent.click(screen.getByTestId(MOBILE_SHOW_BUTTON_TESTID));
        });

        const mobile = within(screen.getByTestId(MOBILE_TESTID));
        expect(mobile.getByTestId("item1")).toBeVisible();
        expect(mobile.getByTestId("item2")).toBeVisible();
    });

    describe("Filter.Item", () => {
        it("should render the item correctly", () => {
            render(
                <Filter.Item title={ITEM_TITLE}>{ITEM_CONTENT}</Filter.Item>
            );

            expect(
                screen.getByRole("button", { name: ITEM_TITLE })
            ).toBeInTheDocument();
            expect(screen.getByText(ITEM_CONTENT)).toBeInTheDocument();
        });

        it("should toggle inert on expandable content when collapsed and expanded", () => {
            render(
                <Filter.Item title={ITEM_TITLE}>{ITEM_CONTENT}</Filter.Item>
            );

            const expandButton = screen.getByTestId("expand-collapse-button");
            const expandableContainer = screen.getByTestId(
                "expandable-container"
            );

            expect(expandableContainer).toHaveAttribute("inert");

            act(() => {
                fireEvent.click(expandButton);
            });

            expect(expandableContainer).not.toHaveAttribute("inert");
        });

        it("should render children specified as render prop correctly", () => {
            const mockRender = jest.fn(() => (
                <div data-testid="item1">{ITEM_CONTENT}</div>
            ));
            render(<Filter.Item>{mockRender}</Filter.Item>);

            expect(screen.getByTestId("item1")).toBeInTheDocument();
            expect(mockRender).toHaveBeenCalledWith("default", {
                minimised: false,
            });
        });

        describe("initialExpanded", () => {
            it("should be collapsed by default", () => {
                render(<Filter.Item>{ITEM_CONTENT}</Filter.Item>);

                expect(
                    screen.getByTestId("expand-collapse-button")
                ).toHaveAttribute("aria-expanded", "false");
            });

            it("should be expanded by default when initialExpanded is true", () => {
                render(
                    <Filter.Item initialExpanded>{ITEM_CONTENT}</Filter.Item>
                );

                expect(
                    screen.getByTestId("expand-collapse-button")
                ).toHaveAttribute("aria-expanded", "true");
            });
        });

        describe("expanded (controlled component)", () => {
            it("should be collapsed when expanded prop is false, and not update the local state when display is toggled", () => {
                const mockOnChange = jest.fn();
                render(
                    <Filter.Item expanded={false} onExpandChange={mockOnChange}>
                        {ITEM_CONTENT}
                    </Filter.Item>
                );

                expect(
                    screen.queryByTestId("expandable-container")
                ).toHaveAttribute("data-expanded", "false");

                act(() => {
                    fireEvent.click(
                        screen.getByTestId("expand-collapse-button")
                    );
                });

                expect(
                    screen.getByTestId("expand-collapse-button")
                ).toHaveAttribute("aria-expanded", "false");
                expect(mockOnChange).toHaveBeenCalledWith(true);
            });

            it("should be expanded when expanded prop is true, and not update the local state when display is toggled", () => {
                const mockOnChange = jest.fn();
                render(
                    <Filter.Item expanded={true} onExpandChange={mockOnChange}>
                        {ITEM_CONTENT}
                    </Filter.Item>
                );

                expect(
                    screen.queryByTestId("expandable-container")
                ).toHaveAttribute("data-expanded", "true");

                act(() => {
                    fireEvent.click(
                        screen.getByTestId("expand-collapse-button")
                    );
                });

                expect(
                    screen.getByTestId("expand-collapse-button")
                ).toHaveAttribute("aria-expanded", "true");
                expect(mockOnChange).toHaveBeenCalledWith(false);
            });

            it("should be always expanded on mobile even when expanded prop is false", () => {
                const mockOnChange = jest.fn();
                render(
                    <FilterContext.Provider
                        value={{ mode: "mobile", rootNode: { current: null } }}
                    >
                        <Filter.Item
                            expanded={false}
                            onExpandChange={mockOnChange}
                        >
                            {ITEM_CONTENT}
                        </Filter.Item>
                    </FilterContext.Provider>
                );

                expect(
                    screen.queryByTestId("expandable-container")
                ).toHaveAttribute("data-expanded", "true");
            });
        });

        describe("Expand behaviour (uncontrolled component)", () => {
            it("should expand when display is toggled", () => {
                const mockOnChange = jest.fn();
                render(
                    <Filter.Item onExpandChange={mockOnChange}>
                        {ITEM_CONTENT}
                    </Filter.Item>
                );

                act(() => {
                    fireEvent.click(
                        screen.getByTestId("expand-collapse-button")
                    );
                });

                expect(
                    screen.getByTestId("expand-collapse-button")
                ).toHaveAttribute("aria-expanded", "true");
                expect(mockOnChange).toHaveBeenCalledWith(true);
            });

            it("should collapse when display is toggled", () => {
                const mockOnChange = jest.fn();
                render(
                    <Filter.Item initialExpanded onExpandChange={mockOnChange}>
                        {ITEM_CONTENT}
                    </Filter.Item>
                );

                act(() => {
                    fireEvent.click(
                        screen.getByTestId("expand-collapse-button")
                    );
                });

                expect(
                    screen.getByTestId("expand-collapse-button")
                ).toHaveAttribute("aria-expanded", "false");
                expect(mockOnChange).toHaveBeenCalledWith(false);
            });
        });
    });

    describe("Filter.Checkbox", () => {
        describe("Rendering", () => {
            it("should render nested options with proper indentation", () => {
                render(
                    <Filter.Checkbox
                        title="Nested Options"
                        options={NESTED_OPTIONS}
                        data-testid="nested-checkbox"
                    />
                );

                expect(screen.getByText("Food & Dining")).toBeInTheDocument();
                expect(screen.getByText("Entertainment")).toBeInTheDocument();

                expect(screen.getByText("Fast Food")).toBeInTheDocument();
                expect(screen.getByText("Fine Dining")).toBeInTheDocument();
                expect(screen.getByText("Movies")).toBeInTheDocument();
            });

            it("should apply tree ARIA roles for nested structure", () => {
                render(
                    <Filter.Checkbox
                        title="Nested Options"
                        options={NESTED_OPTIONS}
                        data-testid="nested-checkbox"
                    />
                );

                const group = screen.getByRole("tree");
                expect(group).toHaveAttribute("aria-multiselectable", "true");
                expect(group).toHaveAttribute("aria-label", "Nested Options");

                const treeitems = screen.getAllByRole("treeitem");
                expect(treeitems).toHaveLength(5);

                const parentItem = treeitems[0];
                expect(parentItem).toHaveAttribute("aria-level", "1");
                expect(parentItem).toHaveAttribute("aria-posinset", "1");
                expect(parentItem).toHaveAttribute("aria-setsize", "2");

                const childItem = treeitems[1];
                expect(childItem).toHaveAttribute("aria-level", "2");
                expect(childItem).toHaveAttribute("aria-posinset", "1");
                expect(childItem).toHaveAttribute("aria-setsize", "2");
            });

            it("should render flat options without tree roles", () => {
                render(
                    <Filter.Checkbox
                        title="Flat Options"
                        options={FLAT_OPTIONS}
                        data-testid="flat-checkbox"
                    />
                );

                const group = screen.getByRole("group");
                expect(group).toHaveAttribute("aria-label", "Flat Options");

                expect(screen.queryAllByRole("treeitem")).toHaveLength(0);
            });
        });

        describe("Selection Behavior", () => {
            it("should select individual leaf items", () => {
                const mockOnSelect = jest.fn();
                render(
                    <Filter.Checkbox
                        title="Nested Options"
                        options={NESTED_OPTIONS}
                        onSelect={mockOnSelect}
                    />
                );

                const fastFoodItem = screen
                    .getByText("Fast Food")
                    .closest('[role="treeitem"]');
                fireEvent.click(fastFoodItem!);

                expect(mockOnSelect).toHaveBeenCalledWith([
                    expect.objectContaining({
                        value: "fast-food",
                        label: "Fast Food",
                    }),
                ]);
            });

            it("should select all children when parent is clicked", () => {
                const mockOnSelect = jest.fn();
                render(
                    <Filter.Checkbox
                        title="Nested Options"
                        options={NESTED_OPTIONS}
                        onSelect={mockOnSelect}
                    />
                );

                const foodDiningItem = screen
                    .getByText("Food & Dining")
                    .closest('[role="treeitem"]');
                fireEvent.click(foodDiningItem!);

                expect(mockOnSelect).toHaveBeenCalledWith(
                    expect.arrayContaining([
                        expect.objectContaining({
                            value: "fast-food",
                            label: "Fast Food",
                        }),
                        expect.objectContaining({
                            value: "fine-dining",
                            label: "Fine Dining",
                        }),
                    ])
                );
            });

            it("should show indeterminate state when some children are selected", () => {
                render(
                    <Filter.Checkbox
                        title="Nested Options"
                        options={NESTED_OPTIONS}
                        selectedOptions={[
                            { value: "fast-food", label: "Fast Food" },
                        ]}
                    />
                );

                // For nested items, find checkboxes within treeitem divs
                const parentCheckbox = screen
                    .getByText("Food & Dining")
                    .closest('[role="treeitem"]')
                    ?.querySelector('input[type="checkbox"]');
                expect(parentCheckbox).toHaveProperty("indeterminate", true);
                expect(parentCheckbox).not.toBeChecked();

                const fastFoodCheckbox = screen
                    .getByText("Fast Food")
                    .closest('[role="treeitem"]')
                    ?.querySelector('input[type="checkbox"]');
                expect(fastFoodCheckbox).toBeChecked();

                const fineDiningCheckbox = screen
                    .getByText("Fine Dining")
                    .closest('[role="treeitem"]')
                    ?.querySelector('input[type="checkbox"]');
                expect(fineDiningCheckbox).not.toBeChecked();
            });

            it("should show parent as checked when all children are selected", () => {
                render(
                    <Filter.Checkbox
                        title="Nested Options"
                        options={NESTED_OPTIONS}
                        selectedOptions={[
                            { value: "fast-food", label: "Fast Food" },
                            { value: "fine-dining", label: "Fine Dining" },
                        ]}
                    />
                );

                const parentCheckbox = screen
                    .getByText("Food & Dining")
                    .closest('[role="treeitem"]')
                    ?.querySelector('input[type="checkbox"]');
                expect(parentCheckbox).toBeChecked();
                expect(parentCheckbox).toHaveProperty("indeterminate", false);

                const fastFoodCheckbox = screen
                    .getByText("Fast Food")
                    .closest('[role="treeitem"]')
                    ?.querySelector('input[type="checkbox"]');
                const fineDiningCheckbox = screen
                    .getByText("Fine Dining")
                    .closest('[role="treeitem"]')
                    ?.querySelector('input[type="checkbox"]');
                expect(fastFoodCheckbox).toBeChecked();
                expect(fineDiningCheckbox).toBeChecked();
            });

            it("should deselect all children when checked parent is clicked", () => {
                const mockOnSelect = jest.fn();
                render(
                    <Filter.Checkbox
                        title="Nested Options"
                        options={NESTED_OPTIONS}
                        selectedOptions={[
                            { value: "fast-food", label: "Fast Food" },
                            { value: "fine-dining", label: "Fine Dining" },
                        ]}
                        onSelect={mockOnSelect}
                    />
                );

                const parentItem = screen
                    .getByText("Food & Dining")
                    .closest('[role="treeitem"]');
                fireEvent.click(parentItem!);

                expect(mockOnSelect).toHaveBeenCalledWith([]);
            });
        });

        describe("Select All/Clear All", () => {
            it("should show Select All button when there are 3+ options", () => {
                render(
                    <Filter.Checkbox
                        title="Nested Options"
                        options={NESTED_OPTIONS}
                    />
                );

                expect(screen.getByText("Select all")).toBeInTheDocument();
            });

            it("should not show Select All button when there are less than 3 options", () => {
                render(
                    <Filter.Checkbox
                        title="Few Options"
                        options={FLAT_OPTIONS.slice(0, 2)}
                    />
                );

                expect(
                    screen.queryByText("Select all")
                ).not.toBeInTheDocument();
            });

            it("should select all leaf options when Select All is clicked", () => {
                const mockOnSelect = jest.fn();
                render(
                    <Filter.Checkbox
                        title="Nested Options"
                        options={NESTED_OPTIONS}
                        onSelect={mockOnSelect}
                    />
                );

                fireEvent.click(screen.getByText("Select all"));

                expect(mockOnSelect).toHaveBeenCalledWith(
                    expect.arrayContaining([
                        expect.objectContaining({ value: "fast-food" }),
                        expect.objectContaining({ value: "fine-dining" }),
                        expect.objectContaining({ value: "movies" }),
                    ])
                );
            });

            it("should show Clear All when options are selected", () => {
                render(
                    <Filter.Checkbox
                        title="Nested Options"
                        options={NESTED_OPTIONS}
                        selectedOptions={[
                            { value: "fast-food", label: "Fast Food" },
                        ]}
                    />
                );

                expect(screen.getByText("Clear all")).toBeInTheDocument();
            });
        });

        describe("Custom option shape", () => {
            it("should render labels using labelExtractor", () => {
                render(
                    <Filter.Checkbox
                        title="Custom Options"
                        options={CUSTOM_FLAT_OPTIONS}
                        valueExtractor={customValueExtractor}
                        labelExtractor={customLabelExtractor}
                    />
                );

                expect(
                    screen.getByRole("checkbox", { name: "Apple" })
                ).toBeInTheDocument();
                expect(
                    screen.getByRole("checkbox", { name: "Banana" })
                ).toBeInTheDocument();
            });

            it("should call onSelect with the original custom option", () => {
                const mockOnSelect = jest.fn();
                render(
                    <Filter.Checkbox
                        title="Custom Options"
                        options={CUSTOM_FLAT_OPTIONS}
                        valueExtractor={customValueExtractor}
                        labelExtractor={customLabelExtractor}
                        onSelect={mockOnSelect}
                    />
                );

                fireEvent.click(
                    screen.getByRole("checkbox", { name: "Banana" })
                );

                expect(mockOnSelect).toHaveBeenCalledWith([
                    CUSTOM_FLAT_OPTIONS[1],
                ]);
            });

            it("should match selectedOptions by extracted value", () => {
                render(
                    <Filter.Checkbox
                        title="Custom Options"
                        options={CUSTOM_FLAT_OPTIONS}
                        valueExtractor={customValueExtractor}
                        labelExtractor={customLabelExtractor}
                        selectedOptions={[{ id: 2, name: "Banana" }]}
                    />
                );

                expect(
                    screen.getByRole("checkbox", { name: "Banana" })
                ).toBeChecked();
                expect(
                    screen.getByRole("checkbox", { name: "Apple" })
                ).not.toBeChecked();
            });

            it("should select all nested custom children when parent is clicked", () => {
                const mockOnSelect = jest.fn();
                render(
                    <Filter.Checkbox
                        title="Custom Nested Options"
                        options={CUSTOM_NESTED_OPTIONS}
                        valueExtractor={customValueExtractor}
                        labelExtractor={customLabelExtractor}
                        onSelect={mockOnSelect}
                    />
                );

                const parentItem = screen
                    .getByText("Fruits")
                    .closest('[role="treeitem"]');
                fireEvent.click(parentItem!);

                expect(mockOnSelect).toHaveBeenCalledWith(
                    CUSTOM_NESTED_OPTIONS[0].options
                );
            });

            it("should support primitive options with extractors", () => {
                const mockOnSelect = jest.fn();
                render(
                    <Filter.Checkbox
                        title="Primitive Options"
                        options={["Apple", "Banana"]}
                        valueExtractor={(item) => item}
                        labelExtractor={(item) => item}
                        onSelect={mockOnSelect}
                    />
                );

                fireEvent.click(
                    screen.getByRole("checkbox", { name: "Banana" })
                );

                expect(mockOnSelect).toHaveBeenCalledWith(["Banana"]);
            });

            it("should require extractors when options are not { value, label }", () => {
                const element = (
                    // @ts-expect-error -- extractors are required for custom option shapes
                    <Filter.Checkbox
                        title="Custom"
                        options={CUSTOM_FLAT_OPTIONS}
                    />
                );

                expect(element).toBeDefined();
            });
        });
    });
});

describe("FilterSidebar", () => {
    it("renders sidebar with header and items", () => {
        render(
            <FilterSidebar>
                <div data-testid="filter-item">Item 1</div>
            </FilterSidebar>
        );

        expect(screen.getByText("Filters")).toBeInTheDocument();
        expect(screen.getByTestId("filter-item")).toBeInTheDocument();
    });

    it("renders custom labels correctly", () => {
        render(
            <FilterSidebar
                customLabels={{
                    headerTitle: "My Custom Header",
                    clearButtonLabel: "Reset",
                }}
            />
        );

        expect(screen.getByText("My Custom Header")).toBeInTheDocument();
        expect(screen.getByText("Reset")).toBeInTheDocument();
    });

    it("calls onClear when Clear All is clicked", () => {
        const mockOnClear = jest.fn();

        render(<FilterSidebar onClear={mockOnClear} />);

        fireEvent.click(screen.getByText("Clear"));
        expect(mockOnClear).toHaveBeenCalled();
    });
});

describe("FilterModal", () => {
    it("renders visible button and hidden modal initially", () => {
        render(
            <FilterModal>
                <div data-testid="modal-child">Hidden content</div>
            </FilterModal>
        );

        expect(
            screen.getByRole("button", { name: "Filters" })
        ).toBeInTheDocument();

        expect(
            screen.queryByRole("heading", { name: "Filters" })
        ).not.toBeInTheDocument();
    });

    it("renders visible modal when button is clicked", () => {
        render(
            <FilterModal>
                <div data-testid="modal-child">Hidden content</div>
            </FilterModal>
        );

        fireEvent.click(screen.getByRole("button", { name: "Filters" }));

        expect(screen.getByRole("heading", { name: "Filters" })).toBeVisible();
        expect(screen.queryByTestId("modal-child")).toBeVisible();
    });

    it("calls onClear when Clear button is clicked", () => {
        const mockOnClear = jest.fn();
        render(<FilterModal onClear={mockOnClear} />);

        fireEvent.click(screen.getByText("Clear"));
        expect(mockOnClear).toHaveBeenCalled();
    });

    it("calls onDone when Done button is clicked", () => {
        const mockOnDone = jest.fn();
        render(<FilterModal onDone={mockOnDone} />);

        fireEvent.click(screen.getByText("Done"));
        expect(mockOnDone).toHaveBeenCalled();
    });

    it("should not submit a parent form when Done is clicked", () => {
        const onSubmit = jest.fn((event: React.FormEvent) =>
            event.preventDefault()
        );

        render(
            <form onSubmit={onSubmit}>
                <FilterModal onDone={jest.fn()} />
            </form>
        );

        fireEvent.click(screen.getByRole("button", { name: "Filters" }));
        fireEvent.click(screen.getByRole("button", { name: "Done" }));

        expect(onSubmit).not.toHaveBeenCalled();
    });
});

describe("Filter.Page", () => {
    it("calls onDismiss when Dismiss button is clicked", () => {
        const mockOnDismiss = jest.fn();
        render(
            <Filter.Page onDismiss={mockOnDismiss}>
                <div>Content</div>
            </Filter.Page>
        );

        fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));
        expect(mockOnDismiss).toHaveBeenCalled();
    });

    it("calls onDone when Done button is clicked", () => {
        const mockOnDone = jest.fn();
        render(
            <Filter.Page onDone={mockOnDone}>
                <div>Content</div>
            </Filter.Page>
        );

        fireEvent.click(screen.getByRole("button", { name: "Done" }));
        expect(mockOnDone).toHaveBeenCalled();
    });
});

// =============================================================================
// CONSTANTS
// =============================================================================
const DESKTOP_TESTID = "filter-desktop";
const MOBILE_TESTID = "filter-mobile";
const MOBILE_SHOW_BUTTON_TESTID = "filter-show-button";
const ITEM_TITLE = "test title";
const ITEM_CONTENT = "test body";
const NESTED_OPTIONS: FilterItemCheckboxOptionProps[] = [
    {
        value: "food",
        label: "Food & Dining",
        options: [
            {
                value: "fast-food",
                label: "Fast Food",
            },
            {
                value: "fine-dining",
                label: "Fine Dining",
            },
        ],
    },
    {
        value: "entertainment",
        label: "Entertainment",
        options: [
            {
                value: "movies",
                label: "Movies",
            },
        ],
    },
];
const FLAT_OPTIONS: FilterItemCheckboxOptionProps[] = [
    {
        value: "option1",
        label: "Option 1",
    },
    {
        value: "option2",
        label: "Option 2",
    },
    {
        value: "option3",
        label: "Option 3",
    },
];

interface CustomOption {
    id: number;
    name: string;
    options?: CustomOption[] | undefined;
}

const CUSTOM_FLAT_OPTIONS: CustomOption[] = [
    { id: 1, name: "Apple" },
    { id: 2, name: "Banana" },
];
const CUSTOM_NESTED_OPTIONS: CustomOption[] = [
    {
        id: 10,
        name: "Fruits",
        options: [
            { id: 1, name: "Apple" },
            { id: 2, name: "Banana" },
        ],
    },
    { id: 20, name: "Bread" },
];

// =============================================================================
// HELPER FUNCTIONS
// =============================================================================
const customValueExtractor = (item: CustomOption) => String(item.id);
const customLabelExtractor = (item: CustomOption) => <span>{item.name}</span>;
