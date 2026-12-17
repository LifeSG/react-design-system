import {
    expect,
    Locator,
    Page,
    PageAssertionsToHaveScreenshotOptions,
    test,
} from "@playwright/test";
import { ThemeFontPreset, ThemeType } from "../../src/theme/types";
import { viewport } from "./consts";

export abstract class AbstractStoryPage {
    public readonly page: Page;
    public readonly layout: Locator;
    protected abstract readonly component: string;

    constructor(page: Page) {
        this.page = page;
        this.layout = page.getByTestId("story-layout");
    }

    public async init(
        story: string,
        options?: {
            size?: keyof typeof viewport;
            orientation?: "landscape" | "portrait";
            mode?: "light" | "dark" | "auto";
            mockedTimestamp?: string;
            theme?: string;
            fontPreset?: string;
        }
    ) {
        await this.page.setViewportSize(viewport[options?.size ?? "desktop"]);

        if (options?.mode && options.mode !== "auto") {
            await this.page.emulateMedia({
                colorScheme:
                    options.mode === "dark" || options.mode === "light"
                        ? options.mode
                        : "no-preference",
            });
        }

        await this.page
            .context()
            .route(/^https:\/\/assets\.life\.gov\.sg/, async (route) => {
                const url = route.request().url();
                const path = new URL(url).pathname;
                const cdn = `http://host.docker.internal:3000/cdn${path}`;

                const res = await this.page.request.get(cdn);
                await route.fulfill({ response: res });
            });

        const query = new URLSearchParams();
        if (options?.mode === "light" || options?.mode === "dark") {
            query.set("mode", options.mode);
        }
        if (options?.mockedTimestamp) {
            query.set("now", options.mockedTimestamp);
        }
        if (options?.theme) {
            query.set("theme", options.theme);
        }
        if (options?.fontPreset) {
            query.set("fontPreset", options.fontPreset);
        }

        const queryString = query.toString();

        await this.page.goto(
            `/components/${this.component}/${story}?${queryString}`
        );

        if (await this.page.getByTestId("story-csp-error").isVisible()) {
            throw new Error("CSP violation detected");
        }

        await expect(this.layout).toBeVisible();

        if (await this.page.locator("#devtools-indicator").isVisible()) {
            console.warn(
                "DevTools indicator is visible, collapsing it to avoid interference with screenshots. Please check the console logs for more details."
            );

            await this.page
                .locator("#devtools-indicator")
                .getByRole("button", { name: "Collapse issues badge" })
                .click();
        }
    }

    public async scrollWithWheelUntil(options: {
        scrollTarget: Locator | { x: number; y: number };
        until: () => Promise<boolean>;
        deltaX?: number;
        deltaY?: number;
        maxAttempts?: number;
    }) {
        const {
            scrollTarget,
            until,
            deltaX = 0,
            deltaY = 240,
            maxAttempts = 12,
        } = options;

        if ("x" in scrollTarget && "y" in scrollTarget) {
            await this.page.mouse.move(scrollTarget.x, scrollTarget.y);
        } else {
            await scrollTarget.hover();
        }
        await expect
            .poll(async () => {
                for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
                    if (await until()) {
                        return true;
                    }

                    await this.page.mouse.wheel(deltaX, deltaY);
                    await this.page.waitForTimeout(100); // Wait for scroll to complete
                }

                return await until();
            })
            .toBe(true);
    }

    public async scrollToEnd(options: {
        scrollTarget: Locator | { x: number; y: number };
        maxAttempts?: number;
    }) {
        const { scrollTarget, maxAttempts = 12 } = options;

        await this.scrollWithWheelUntil({
            scrollTarget,
            until: async () => {
                return await this.page.evaluate(
                    () =>
                        window.scrollY + window.innerHeight >=
                        document.documentElement.scrollHeight
                );
            },
            maxAttempts,
        });
    }

    public async waitForImageLoad() {
        await this.page.waitForFunction(
            () => {
                return Array.from(document.querySelectorAll("img")).every(
                    (img) => img.complete && img.naturalWidth > 0
                );
            },
            { polling: 100, timeout: 10000 }
        );
    }
}

/**
 * Compares a screenshot of the story page or a specific locator within the page.
 * @param storyPage The story page instance.
 * @param name The name of the screenshot file.
 * @param options.fullscreen Set to true to capture the entire page, useful for floating elements
 * @param options.locator Specify a specific element to capture
 */
export const compareScreenshot = async (
    storyPage: AbstractStoryPage,
    name: string,
    options?: {
        fullscreen?: boolean;
        locator?: Locator;
        mask?: Locator[];
        scrollIntoView?: boolean;
    }
) => {
    let screenshotOptions: PageAssertionsToHaveScreenshotOptions = {
        fullPage: false,
        threshold: 0.01, // Strict colour matching
        maxDiffPixelRatio: 0.01, // Allow a small percentage of pixels to differ
        maxDiffPixels: 50,
        mask: options?.mask,
    };
    let target: Page | Locator = storyPage.page;

    if (options?.locator) {
        if (options.scrollIntoView) {
            await options.locator.evaluate((el) => {
                el.scrollIntoView({ block: "center" });
            });
        }

        const box = await options.locator.boundingBox();
        if (!box) {
            throw new Error("Could not get bounding box for locator");
        }
        screenshotOptions = {
            // Adding a 10px boundary around the element to capture any shadows or outlines
            clip: {
                x: Math.max(0, box.x - 10),
                y: Math.max(0, box.y - 10),
                width: box.width + 20,
                height: box.height + 20,
            },
            threshold: 0.01, // Strict colour matching
            maxDiffPixelRatio: 0.01, // Allow a small percentage of pixels to differ
            maxDiffPixels: 50,
            mask: options.mask,
        };
    }

    if (!options?.locator && !options?.fullscreen) {
        target = storyPage.page.locator("body");
    }

    await expect
        .soft(target)
        .toHaveScreenshot(`${name}.png`, screenshotOptions);

    test.info().annotations.push({
        type: "_screenshot-used",
        description: test.info().snapshotPath(`${name}.png`),
    });
};

export const applyMockedTimestamp = async (
    page: Page,
    timestamp: string
): Promise<void> => {
    const mockedDate = new Date(timestamp);
    const clock = page.clock;

    await clock.install({ time: mockedDate });
};

export const waitForAnimationEnd = async (locator: Locator) => {
    const handle = await locator.elementHandle();
    await handle?.waitForElementState("stable");
    await handle?.dispose();
};

export const isInViewport = async (locator: Locator) => {
    if (!(await locator.isVisible())) {
        return false;
    }

    const box = await locator.boundingBox();
    const viewport = locator.page().viewportSize();

    if (!box || !viewport) {
        return false;
    }

    return (
        box.x >= 0 &&
        box.y >= 0 &&
        box.x + box.width <= viewport.width &&
        box.y + box.height <= viewport.height
    );
};

// =============================================================================
// SLIDER UTILS
// =============================================================================

export async function getSliderValue(slider: Locator) {
    const value = await slider.inputValue();
    return parseInt(value);
}

export async function getSliderDelta(locator: Locator, range: number) {
    const box = await locator.boundingBox();
    return box?.width ? box.width / range : 0;
}

export async function dragSlider(page: Page, thumb: Locator, deltaX: number) {
    const boundingBox = await thumb.boundingBox();
    if (!boundingBox) {
        throw new Error("Slider thumb does not have a bounding box");
    }
    await thumb.hover();
    await page.mouse.down();
    await page.mouse.move(boundingBox.x + deltaX, boundingBox.y);
    await page.mouse.up();
}
