import { fireEvent, render, screen } from "@testing-library/react";
import { DataTable } from "src/data-table";

describe("DataTable", () => {
    it("should not submit a parent form when a clickable header button is clicked", () => {
        const onSubmit = jest.fn((event: React.FormEvent) =>
            event.preventDefault()
        );

        render(
            <form onSubmit={onSubmit}>
                <DataTable
                    headers={[
                        { fieldKey: "title", label: "Title", clickable: true },
                    ]}
                    rows={[{ id: 1, title: "Row 1" }]}
                    onHeaderClick={jest.fn()}
                    data-testid="data-table"
                />
            </form>
        );

        const header = screen.getByTestId("data-table-header-title");
        fireEvent.click(header.querySelector("button") as HTMLElement);

        expect(onSubmit).not.toHaveBeenCalled();
    });
});
