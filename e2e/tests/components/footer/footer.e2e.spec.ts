import { test as base, Page } from "@playwright/test";
import { getDefaultFontPresetForTheme } from "../../../../src/theme/theme-provider/preset";
import { THEME_TYPES, type ThemeType } from "../../../../src/theme/types";
import { fixedTimestamp } from "../../consts";
import { AbstractStoryPage, compareScreenshot } from "../../utils";

const WISE_PRODUCT_THEMES = new Set<ThemeType>([
    "vica",
    "websg",
    "wise",
    "wogaa",
]);

class StoryPage extends AbstractStoryPage {
    protected readonly component = "footer";

    constructor(page: Page) {
        super(page);
    }
}

const test = base.extend<{ story: StoryPage }>({
    story: async ({ page }, use) => {
        const story = new StoryPage(page);
        await use(story);
    },
});

test.describe("Footer", () => {
    for (const theme of THEME_TYPES) {
        const fontPreset = getDefaultFontPresetForTheme(theme);

        test.describe("Default", () => {
            test.beforeEach(async ({ story }) => {
                await story.init("default-layout", {
                    mockedTimestamp: fixedTimestamp,
                    theme: theme,
                    fontPreset,
                });
            });

            test(`${theme} theme`, async ({ story }) => {
                await compareScreenshot(story, "mount");
            });
        });

        test.describe("Default dark mode", () => {
            test.beforeEach(async ({ story }) => {
                await story.init("default-layout", {
                    mode: "dark",
                    mockedTimestamp: fixedTimestamp,
                    theme: theme,
                    fontPreset,
                });
            });

            test(`${theme} theme`, async ({ story }) => {
                await compareScreenshot(story, "mount");
            });
        });
    }

    test.describe(() => {
        test.beforeEach(async ({ story }) => {
            await story.init("minimal", { mockedTimestamp: fixedTimestamp });
        });

        test("Minimal layout", async ({ story }) => {
            await compareScreenshot(story, "mount");
        });
    });

    test.describe(() => {
        test.beforeEach(async ({ story }) => {
            await story.init("minimal", {
                mode: "dark",
                mockedTimestamp: fixedTimestamp,
            });
        });

        test("Minimal layout dark", async ({ story }) => {
            await compareScreenshot(story, "mount");
        });
    });

    test.describe(() => {
        test.beforeEach(async ({ story }) => {
            await story.init("download-addon-variant", {
                mockedTimestamp: fixedTimestamp,
            });
        });

        test("Download addon variant", async ({ story }) => {
            await compareScreenshot(story, "mount");
        });
    });

    test.describe(() => {
        test.beforeEach(async ({ story }) => {
            await story.init("download-addon-variant", {
                mode: "dark",
                mockedTimestamp: fixedTimestamp,
            });
        });

        test("Download addon variant dark", async ({ story }) => {
            await compareScreenshot(story, "mount");
        });
    });

    test.describe(() => {
        test.beforeEach(async ({ story }) => {
            await story.init("resource-addon-variant", {
                mockedTimestamp: fixedTimestamp,
            });
        });

        test("Resource addon variant", async ({ story }) => {
            await compareScreenshot(story, "mount");
        });
    });

    test.describe(() => {
        test.beforeEach(async ({ story }) => {
            await story.init("resource-addon-variant", {
                mode: "dark",
                mockedTimestamp: fixedTimestamp,
            });
        });

        test("Resource addon variant dark", async ({ story }) => {
            await compareScreenshot(story, "mount");
        });
    });

    test.describe(() => {
        test.beforeEach(async ({ story }) => {
            await story.init("custom-content", {
                mockedTimestamp: fixedTimestamp,
            });
        });

        test("Custom content layout", async ({ story }) => {
            await compareScreenshot(story, "mount");
        });
    });

    test.describe(() => {
        test.beforeEach(async ({ story }) => {
            await story.init("stretch-layout", {
                mockedTimestamp: fixedTimestamp,
                size: "xxl",
            });
        });

        test("Stretch layout", async ({ story }) => {
            await compareScreenshot(story, "mount");
        });
    });

    test.describe(() => {
        test.beforeEach(async ({ story }) => {
            await story.init("hidden-logo", {
                mockedTimestamp: fixedTimestamp,
            });
        });

        test("Hidden logo layout", async ({ story }) => {
            await compareScreenshot(story, "mount");
        });
    });

    test.describe(() => {
        test.beforeEach(async ({ story }) => {
            await story.init("custom-copyright", {
                mockedTimestamp: fixedTimestamp,
            });
        });

        test("Custom copyright info", async ({ story }) => {
            await compareScreenshot(story, "mount");
        });
    });

    test.describe(() => {
        test.beforeEach(async ({ story }) => {
            await story.init("default-layout", {
                mockedTimestamp: fixedTimestamp,
                size: "mobile",
            });
        });

        test("Mobile", async ({ story }) => {
            await compareScreenshot(story, "mount");
        });
    });

    test.describe(() => {
        test.beforeEach(async ({ story }) => {
            await story.init("default-layout", {
                mockedTimestamp: fixedTimestamp,
                size: "tablet",
            });
        });

        test("Tablet", async ({ story }) => {
            await compareScreenshot(story, "mount");
        });
    });

    test.describe(() => {
        test.beforeEach(async ({ story }) => {
            await story.init("contact-feedback", {
                mockedTimestamp: fixedTimestamp,
            });
        });

        test("Contact and feedback links", async ({ story }) => {
            await compareScreenshot(story, "mount");
        });
    });

    test.describe(() => {
        test.beforeEach(async ({ story }) => {
            await story.init("contact-feedback", {
                mockedTimestamp: fixedTimestamp,
                size: "mobile",
            });
        });

        test("Contact and feedback links mobile", async ({ story }) => {
            await compareScreenshot(story, "mount");
        });
    });
});
