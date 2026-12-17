"use client";

import type React from "react";
import { useEffect, useState } from "react";

import styles from "./csp-checker.module.css";

export function CspChecker({
    children,
}: Readonly<{
    nonce?: string;
    children: React.ReactNode;
}>) {
    const [hasCspViolation, setHasCspViolation] = useState<boolean | null>(
        null
    );

    useEffect(() => {
        setHasCspViolation(false);
        const handleViolation = (e: SecurityPolicyViolationEvent) => {
            setHasCspViolation(true);
            console.error("CSP violation:", {
                effectiveDirective: e.effectiveDirective,
                blockedURI: e.blockedURI,
                element: e.target,
            });
        };

        document.addEventListener("securitypolicyviolation", handleViolation);
        return () => {
            document.removeEventListener(
                "securitypolicyviolation",
                handleViolation
            );
        };
    }, []);

    if (hasCspViolation === null) {
        return null;
    }

    return (
        <>
            {children}
            {hasCspViolation && (
                <div
                    data-testid="story-csp-error"
                    className={styles["error-container"]}
                >
                    CSP violation detected. Check console for details.
                    <button
                        className={styles["error-close-button"]}
                        onClick={() => setHasCspViolation(false)}
                    >
                        Close
                    </button>
                </div>
            )}
        </>
    );
}
