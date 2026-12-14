import { fireEvent, render, screen } from "@testing-library/react";
import { Toggle } from "src/toggle";

describe("Toggle", () => {
    it("should not submit a parent form when the expand button is clicked", () => {
        const onSubmit = jest.fn((event: React.FormEvent) =>
            event.preventDefault()
        );

        render(
            <form onSubmit={onSubmit}>
                <Toggle compositeSection={{ children: "Section content" }}>
                    Label
                </Toggle>
            </form>
        );

        fireEvent.click(screen.getByTestId("expand-button"));

        expect(onSubmit).not.toHaveBeenCalled();
    });
});
