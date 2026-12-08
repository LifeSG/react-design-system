import type { ThemeType } from "../theme/types";
import type { InternalDisclaimerLinks } from "./footer-helper";

const BaseDisclaimerLinks: InternalDisclaimerLinks = {
    contact: {
        href: "https://ask.gov.sg/lifesg/questions/new",
        target: "_blank",
        rel: "noopener",
    },
    feedback: {
        href: "https://ask.gov.sg/lifesg/questions/new",
        target: "_blank",
        rel: "noopener",
    },
    privacy: {
        href: "https://www.life.gov.sg/privacy-statement",
        target: "_blank",
        rel: "noopener",
    },
    termsOfUse: {
        href: "https://www.life.gov.sg/terms-of-use",
        target: "_blank",
        rel: "noopener",
    },
    reportVulnerability: {
        href: "https://tech.gov.sg/report_vulnerability",
        target: "_blank",
        rel: "noopener",
        external: true,
    },
};

const BookingSgDisclaimerLinks: InternalDisclaimerLinks = {
    contact: {
        href: "https://go.gov.sg/bsgcontactus",
        target: "_blank",
        rel: "noopener",
    },
    feedback: {
        href: "https://go.gov.sg/bsgcontactus",
        target: "_blank",
        rel: "noopener",
    },
    privacy: {
        href: "https://assets.life.gov.sg/bookingsg/BSG_Privacy_Policy.pdf",
        target: "_blank",
        rel: "noopener",
    },
    termsOfUse: {
        href: "https://assets.life.gov.sg/bookingsg/BSG_Terms_of_Use.pdf",
        target: "_blank",
        rel: "noopener",
    },
    reportVulnerability: {
        href: "https://tech.gov.sg/report_vulnerability",
        target: "_blank",
        rel: "noopener",
        external: true,
    },
};

const IMDADisclaimerLinks: InternalDisclaimerLinks = {
    privacy: {
        href: "https://www.imda.gov.sg/privacy-statement",
        target: "_blank",
        rel: "noopener",
    },
    termsOfUse: {
        href: "https://www.imda.gov.sg/terms-of-use",
        target: "_blank",
        rel: "noopener",
    },
    reportVulnerability: {
        href: "https://www.tech.gov.sg/report_vulnerability",
        target: "_blank",
        rel: "noopener",
        external: true,
    },
};

const MyLegacyDisclaimerLinks: InternalDisclaimerLinks = {
    privacy: {
        href: "https://mylegacy.life.gov.sg/privacy-statement",
        target: "_blank",
        rel: "noopener",
    },
    termsOfUse: {
        href: "https://mylegacy.life.gov.sg/terms-of-use",
        target: "_blank",
        rel: "noopener",
    },
    reportVulnerability: {
        href: "https://tech.gov.sg/report_vulnerability",
        target: "_blank",
        rel: "noopener",
        external: true,
    },
};

const SPFDisclaimerLinks: InternalDisclaimerLinks = {
    privacy: {
        href: "https://www.police.gov.sg/Privacy-Statement",
        target: "_blank",
        rel: "noopener",
    },
    termsOfUse: {
        href: "https://www.police.gov.sg/Terms-of-Use",
        target: "_blank",
        rel: "noopener",
    },
    reportVulnerability: {
        href: "https://www.tech.gov.sg/report-vulnerability",
        target: "_blank",
        rel: "noopener",
        external: true,
    },
};

const SportSGOrangeWhereDisclaimerLinks: InternalDisclaimerLinks = {
    privacy: {
        href: "https://www.sportsingapore.gov.sg/privacy/",
        target: "_blank",
        rel: "noopener",
    },
    termsOfUse: {
        href: "https://www.sportsingapore.gov.sg/terms-of-use/",
        target: "_blank",
        rel: "noopener",
    },
    reportVulnerability: {
        href: "https://www.tech.gov.sg/report_vulnerability",
        target: "_blank",
        rel: "noopener",
        external: true,
    },
};

const SupportGoWhereDisclaimerLinks: InternalDisclaimerLinks = {
    contact: {
        href: "https://supportgowhere.life.gov.sg/contact-us",
        target: "_blank",
        rel: "noopener",
    },
    feedback: {
        href: "https://supportgowhere.life.gov.sg/contact-us",
        target: "_blank",
        rel: "noopener",
    },
    privacy: {
        href: "https://supportgowhere.life.gov.sg/privacy-statement.pdf",
        target: "_blank",
        rel: "noopener",
    },
    termsOfUse: {
        href: "https://supportgowhere.life.gov.sg/terms-of-use.pdf",
        target: "_blank",
        rel: "noopener",
    },
    reportVulnerability: {
        href: "https://www.tech.gov.sg/report_vulnerability",
        target: "_blank",
        rel: "noopener",
        external: true,
    },
};

export const getDefaultDisclaimerLinks = (resourceScheme?: ThemeType) => {
    switch (resourceScheme) {
        case "bookingsg":
            return BookingSgDisclaimerLinks;
        case "imda":
            return IMDADisclaimerLinks;
        case "mylegacy":
            return MyLegacyDisclaimerLinks;
        case "spf":
            return SPFDisclaimerLinks;
        case "sportsg-orange":
            return SportSGOrangeWhereDisclaimerLinks;
        case "supportgowhere":
            return SupportGoWhereDisclaimerLinks;
        default:
            return BaseDisclaimerLinks;
    }
};
