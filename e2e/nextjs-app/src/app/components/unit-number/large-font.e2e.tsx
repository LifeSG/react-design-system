"use client";

import { Form } from "@lifesg/react-design-system/form";

export default function Story() {
    return (
        <div className="story-column-container story-background">
            <Form.UnitNumberInput
                data-testid="unit-number-default"
                label={{ children: "Default" }}
                value="MMM-MMMMM"
            />
            <Form.UnitNumberInput
                data-testid="unit-number-disabled"
                label={{ children: "Disabled" }}
                value="MMM-MMMMM"
                disabled
            />
            <Form.UnitNumberInput
                data-testid="unit-number-readonly"
                label={{ children: "Readonly" }}
                value="MMM-MMMMM"
                readOnly
            />
            <Form.UnitNumberInput
                data-testid="unit-number-error"
                label={{ children: "Error" }}
                value="MMM-MMMMM"
                errorMessage="Sample error message"
            />
        </div>
    );
}
