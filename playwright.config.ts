import { defineConfig, devices } from "@playwright/test";

// Smoke tests of the landing page: the live scenes run on the WebGL2 backend without errors and the links to the
// playground carry the language. Run them with `npm run test:e2e`.
const PORT = Number(process.env.BRIO_E2E_PORT ?? 4318);

export default defineConfig({
    testDir: "./e2e",
    outputDir: "./test-results",
    fullyParallel: true,
    // Each test renders WebGL2 on the CPU (SwiftShader); more workers make frames too slow and timings flaky
    workers: 2,
    retries: process.env.CI ? 1 : 0,
    reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
    timeout: 60_000,
    use: {
        baseURL: `http://127.0.0.1:${PORT}`,
        viewport: { width: 1280, height: 800 },
        deviceScaleFactor: 1,
        trace: "retain-on-failure",
    },
    projects: [
        {
            name: "chromium",
            use: {
                ...devices["Desktop Chrome"],
                viewport: { width: 1280, height: 800 },
                launchOptions: {
                    // A browser that is already installed, instead of the one of this Playwright version
                    executablePath: process.env.BRIO_E2E_CHROMIUM || undefined,
                    args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"],
                },
            },
        },
    ],
    webServer: {
        command: `npm run engine && npx vite --port ${PORT} --strictPort --host 127.0.0.1`,
        url: `http://127.0.0.1:${PORT}/`,
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
    },
});
