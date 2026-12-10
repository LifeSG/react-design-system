import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { ESignature } from "src/e-signature";

import { createMatchMediaMock } from "../_common";

createMatchMediaMock();

// =============================================================================
// UNIT TESTS
// =============================================================================
describe("ESignature", () => {
    it("should render the default component", () => {
        render(<ESignature />);

        expect(getAddSignatureButton()).toBeInTheDocument();
    });

    it("should render the component with value", () => {
        render(<ESignature value={PNG_BASE64} />);

        expect(screen.getByAltText("Signature preview")).toHaveAttribute(
            "src",
            PNG_BASE64
        );
    });

    it("should show the progress indicator if loadingProgress is specified", () => {
        render(<ESignature loadingProgress={0.5} />);

        expect(
            screen.getByTestId("e-signature-progress-bar")
        ).toBeInTheDocument();
        expect(screen.getByText("Uploading...")).toBeInTheDocument();
        expect(queryAddSignatureButton()).not.toBeInTheDocument();
    });

    it("should render the loading text according to the loadingLabel", () => {
        render(<ESignature loadingLabel="Loading" loadingProgress={0.5} />);

        expect(screen.getByText("Loading")).toBeInTheDocument();
    });

    it("should show edit button instead of add signature button if field has a value", () => {
        render(<ESignature value={PNG_BASE64} />);

        expect(queryAddSignatureButton()).not.toBeInTheDocument();
        expect(getEditSignatureButton()).toBeInTheDocument();
    });

    it("should show signature modal on clicking add signature button", async () => {
        render(<ESignature />);
        fireEvent.click(getAddSignatureButton());

        await waitFor(() => expect(getSignatureModal()).toBeVisible());
    });

    it("should show signature modal on clicking edit button", async () => {
        render(<ESignature value={PNG_BASE64} />);
        fireEvent.click(getEditSignatureButton());

        await waitFor(() => expect(getSignatureModal()).toBeVisible());
    });

    it("should call onChange and show signature preview on clicking save button", async () => {
        const changeFn = jest.fn();
        render(<ESignature onChange={changeFn} />);

        fireEvent.click(getAddSignatureButton());
        drawSignature();
        fireEvent.click(screen.getByRole("button", { name: "Save" }));

        await waitFor(() => {
            expect(getSignatureModal()).not.toBeVisible();
        });
        // field stays inert until the modal's exit transition unmounts it
        expect(await findEditSignatureButton()).toBeInTheDocument();
        expect(queryAddSignatureButton()).not.toBeInTheDocument();
        expect(changeFn).toHaveBeenCalled();
        expect(screen.getByAltText("Signature preview")).toBeInTheDocument();
    });

    it("should discard unsaved changes on clicking cross button in modal", () => {
        render(<ESignature value={PNG_BASE64} />);

        fireEvent.click(getEditSignatureButton());
        drawSignature();
        fireEvent.click(screen.getByTestId("close-button"));

        expect(screen.getByAltText("Signature preview")).toHaveAttribute(
            "src",
            PNG_BASE64
        );
    });

    it("should clear the field value on clicking clear button and save button subsequently", async () => {
        render(<ESignature />);

        fireEvent.click(getAddSignatureButton());
        drawSignature();
        fireEvent.click(screen.getByRole("button", { name: "Clear" }));
        fireEvent.click(screen.getByRole("button", { name: "Save" }));

        await waitFor(() => {
            expect(getSignatureModal()).not.toBeVisible();
        });
        // field stays inert until the modal's exit transition unmounts it
        expect(await findAddSignatureButton()).toBeInTheDocument();
    });

    it("should not submit a parent form when the edit signature button is clicked", () => {
        const onSubmit = jest.fn((event: React.FormEvent) =>
            event.preventDefault()
        );

        render(
            <form onSubmit={onSubmit}>
                <ESignature value={PNG_BASE64} />
            </form>
        );

        fireEvent.click(
            screen.getByRole("button", { name: /edit signature/i })
        );

        expect(onSubmit).not.toHaveBeenCalled();
    });
});

// =============================================================================
// HELPER FUNCTIONS
// =============================================================================
const queryAddSignatureButton = () =>
    screen.queryByRole("button", { name: "Add signature" });
const getAddSignatureButton = () =>
    screen.getByRole("button", { name: "Add signature" });
const findAddSignatureButton = () =>
    screen.findByRole("button", { name: "Add signature" });
const getEditSignatureButton = () =>
    screen.getByRole("button", { name: "Edit signature" });
const findEditSignatureButton = () =>
    screen.findByRole("button", { name: "Edit signature" });
const getSignatureModal = () => screen.queryByTestId("signature-modal");

const drawSignature = () => {
    const canvas = document.querySelector(".upper-canvas")!;
    fireEvent.mouseDown(canvas, { clientX: 20, clientY: 20 });
    fireEvent.mouseMove(canvas, { clientX: 100, clientY: 100 });
    fireEvent.mouseUp(canvas, { clientX: 120, clientY: 120 });
};
// =============================================================================
// CONSTANTS
// =============================================================================
const PNG_BASE64 =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAAXNSR0IArs4c6QAAAA1JREFUGFdj+GdT9x8ABqwCuJzKui8AAAAASUVORK5CYII=";
