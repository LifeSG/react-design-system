"use client";
import { Footer } from "@lifesg/react-design-system/footer";

import { links } from "./footer-shared";

export default function Story() {
    return (
        <Footer
            links={links}
            disclaimerLinks={{
                contact: { href: "https://www.example.gov.sg/contact" },
                feedback: { href: "https://www.example.gov.sg/feedback" },
            }}
        />
    );
}
