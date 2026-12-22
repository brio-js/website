import { test, expect, type Page } from "@playwright/test";

const PLAYGROUND = "https://playground.briojs.gregorium.com";
const GAMES = ["lumen-vigil", "araucaria-run", "prism-stack", "comet-garden"];

/** Collects uncaught errors and console errors of a page (ignoring network noise unrelated to the site). */
function watchErrors(page: Page): string[] {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
        if (message.type() === "error" && !/favicon|fonts\.g/.test(message.text() + message.location().url))
            errors.push(message.text());
    });
    return errors;
}

/** The playground is another deployment: these tests check what is asked of it, not its answer. */
async function stubPlayground(page: Page): Promise<string[]> {
    const requested: string[] = [];
    await page.route(`${PLAYGROUND}/**`, (route) => {
        requested.push(route.request().url());
        return route.fulfill({ contentType: "text/html", body: "playground" });
    });
    return requested;
}

for (const lang of ["en", "pt"]) {
    test(`landing page renders in ${lang} with the live scene and the gallery`, async ({ page }) => {
        const errors = watchErrors(page);
        await page.goto(`/?lang=${lang}`);
        await expect(page.locator("html")).toHaveAttribute("lang", lang === "pt" ? "pt-BR" : "en");
        await expect(page.locator(".game-card")).toHaveCount(GAMES.length);
        await expect(page.locator("#hero-stage")).toHaveClass(/live/, { timeout: 30_000 });
        await expect(page.locator("[data-version]")).toContainText(/v\d+\.\d+\.\d+/);
        // No key may be left untranslated (a missing key renders as its own name)
        const text = await page.locator("body").innerText();
        expect(text).not.toMatch(
            /\b(nav|footer|hero|games|bridge|features|teaser|tcc|code|mascot|stats)\.(?!png\b)[a-z]/,
        );
        // Every gallery poster is served by this site
        for (const id of GAMES) expect((await page.request.get(`/games/${id}/poster.webp`)).status()).toBe(200);
        expect(errors).toEqual([]);
    });

    test(`links to the playground carry the language (${lang})`, async ({ page }) => {
        await stubPlayground(page);
        await page.goto(`/?lang=${lang}`);
        await page.locator('.game-poster[data-game="prism-stack"]').click();
        await expect(page).toHaveURL(`${PLAYGROUND}/play?game=prism-stack&lang=${lang}`);
        await page.goto("/");
        await page.locator(".link-edit").first().click();
        await expect(page).toHaveURL(`${PLAYGROUND}/playground?template=${GAMES[0]}&lang=${lang}`);
    });
}

test("the code sample runs next to its source", async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto("/");
    await expect(page.locator("#code-sample")).toContainText("BrioGame");
    await page.locator("#code-result").scrollIntoViewIfNeeded();
    await expect(page.frameLocator("#code-result iframe").locator("canvas")).toBeVisible({ timeout: 30_000 });
    expect(errors).toEqual([]);
});

test("hovering a card previews the game from the playground", async ({ page }) => {
    const requested = await stubPlayground(page);
    await page.goto("/?lang=pt");
    await page.locator('.game-poster[data-game="comet-garden"]').hover();
    await expect(page.locator(".game-preview")).toHaveCount(1);
    await expect.poll(() => requested).toContain(
        `${PLAYGROUND}/games/comet-garden/index.html?demo=1&mute=1&lang=pt`,
    );
    await page.mouse.move(0, 0);
    await expect(page.locator(".game-preview")).toHaveCount(0);
});

test("the 404 page links back", async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto("/404.html");
    await expect(page.locator(".notfound-links a")).toHaveCount(3);
    await expect(page.locator("h1")).not.toHaveText("");
    expect(errors).toEqual([]);
});
