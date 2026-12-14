import { fireEvent, render, screen } from "@testing-library/react";
import { Button } from "src/button";

describe("Button", () => {
    it.each([
        ["Default", Button.Default],
        ["Small", Button.Small],
        ["Large", Button.Large],
    ])(
        "should not submit a parent form when %s is clicked",
        (_name, Component) => {
            const onSubmit = jest.fn((event: React.FormEvent) =>
                event.preventDefault()
            );

            render(
                <form onSubmit={onSubmit}>
                    <Component>Click</Component>
                </form>
            );

            fireEvent.click(screen.getByRole("button", { name: "Click" }));

            expect(onSubmit).not.toHaveBeenCalled();
        }
    );

    it("should submit a parent form when type is submit", () => {
        const onSubmit = jest.fn((event: React.FormEvent) =>
            event.preventDefault()
        );

        render(
            <form onSubmit={onSubmit}>
                <Button.Default type="submit">Submit</Button.Default>
            </form>
        );

        fireEvent.click(screen.getByRole("button", { name: "Submit" }));

        expect(onSubmit).toHaveBeenCalledTimes(1);
    });
});
