import { fireEvent, render, screen } from "@testing-library/react";
import { Toast } from "src/toast";

describe("Toast", () => {
    it("should not submit a parent form when the action button is clicked", () => {
        const onSubmit = jest.fn((event: React.FormEvent) =>
            event.preventDefault()
        );

        render(
            <form onSubmit={onSubmit}>
                <Toast
                    type="success"
                    title="Title"
                    label="Body"
                    actionButton={{ label: "Undo", onClick: jest.fn() }}
                />
            </form>
        );

        fireEvent.click(screen.getByRole("button", { name: "Undo" }));

        expect(onSubmit).not.toHaveBeenCalled();
    });

    it("should not submit a parent form when the dismiss button is clicked", () => {
        const onSubmit = jest.fn((event: React.FormEvent) =>
            event.preventDefault()
        );

        render(
            <form onSubmit={onSubmit}>
                <Toast type="success" label="Body" />
            </form>
        );

        fireEvent.click(
            screen.getByRole("button", { name: "Close notification" })
        );

        expect(onSubmit).not.toHaveBeenCalled();
    });
});
