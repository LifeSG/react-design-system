import { fireEvent, render, screen } from "@testing-library/react";
import { Input } from "src/input";

// =============================================================================
// UNIT TESTS
// =============================================================================
describe("Input", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("should render default component", () => {
        render(<Input />);

        expect(screen.queryByTestId("input")).toHaveValue("");
    });

    it("should render component with value", () => {
        render(<Input value="test" />);

        expect(screen.queryByTestId("input")).toHaveValue("test");
    });

    it("should call onClear when clear button is clicked", () => {
        const mockOnClear = jest.fn();
        render(<Input value="test value" onClear={mockOnClear} allowClear />);

        const clearButton = screen.getByRole("button");
        fireEvent.click(clearButton);

        expect(mockOnClear).toHaveBeenCalledTimes(1);
    });

    describe("tel type with spacing", () => {
        it("should format value and preserve caret position", async () => {
            render(<Input type="tel" spacing={2} value="123456" />);

            expect(screen.queryByTestId("input")).toHaveValue("12 34 56");
        });

        it("should format a numeric value", () => {
            render(<Input type="tel" spacing={4} value={91234567} />);

            expect(screen.queryByTestId("input")).toHaveValue("9123 4567");
        });

        describe("change handling", () => {
            it("should format value and preserve caret position", async () => {
                render(<Input type="tel" spacing={2} onChange={jest.fn()} />);

                const input: HTMLInputElement = screen.getByTestId("input");
                const inputSpy = jest.spyOn(input, "setSelectionRange");

                fireEvent.change(input, {
                    target: {
                        value: "12 346 5",
                        selectionStart: 6,
                        selectionEnd: 6,
                    },
                });

                expect(input).toHaveValue("12 34 65");
                expect(inputSpy).toHaveBeenCalledWith(7, 7);
            });

            it("should remove non-numeric characters and preserve caret position", async () => {
                render(<Input type="tel" spacing={2} onChange={jest.fn()} />);

                const input: HTMLInputElement = screen.getByTestId("input");
                const inputSpy = jest.spyOn(input, "setSelectionRange");

                fireEvent.change(input, {
                    target: {
                        value: "12 3!4",
                        selectionStart: 5,
                        selectionEnd: 5,
                    },
                });

                expect(input).toHaveValue("12 34");
                expect(inputSpy).toHaveBeenCalledWith(4, 4);
            });
        });
    });
});
