import { fireEvent, render, screen } from "@testing-library/react";
import { SingpassButton } from "src/singpass-button";

describe("SingpassButton", () => {
    it.each([
        ["Default", SingpassButton.Default],
        ["Small", SingpassButton.Small],
        ["Large", SingpassButton.Large],
    ])(
        "should not submit a parent form when %s is clicked",
        (_name, Component) => {
            const onSubmit = jest.fn((event: React.FormEvent) =>
                event.preventDefault()
            );

            render(
                <form onSubmit={onSubmit}>
                    <Component />
                </form>
            );

            fireEvent.click(screen.getByRole("button"));

            expect(onSubmit).not.toHaveBeenCalled();
        }
    );
});
