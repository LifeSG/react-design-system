import { fireEvent, render, screen } from "@testing-library/react";
import { BasicButton, ClearButton } from "src/shared/input-wrapper";

describe("BasicButton", () => {
    it("should not submit a parent form when clicked", () => {
        const onSubmit = jest.fn((event: React.FormEvent) =>
            event.preventDefault()
        );

        render(
            <form onSubmit={onSubmit}>
                <BasicButton>Basic</BasicButton>
            </form>
        );

        fireEvent.click(screen.getByRole("button", { name: "Basic" }));

        expect(onSubmit).not.toHaveBeenCalled();
    });
});

describe("ClearButton", () => {
    it("should not submit a parent form when clicked", () => {
        const onSubmit = jest.fn((event: React.FormEvent) =>
            event.preventDefault()
        );

        render(
            <form onSubmit={onSubmit}>
                <ClearButton aria-label="Clear" />
            </form>
        );

        fireEvent.click(screen.getByRole("button", { name: "Clear" }));

        expect(onSubmit).not.toHaveBeenCalled();
    });
});
