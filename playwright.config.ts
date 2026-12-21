import { defineConfig } from "@playwright/test";
const url = "http://127.0.0.1:4261";
export default defineConfig({
  testDir: "tests",
  testMatch: "**/*.spec.ts",
  workers: 1,
  webServer: {
    command: "npm run preview -- --host 127.0.0.1 --port 4261 --strictPort",
    url,
  },
  use: {
    baseURL: url,
    launchOptions: {
      executablePath: process.env.CHROMIUM_PATH,
      args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
    },
  },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
    {
      name: "mobile",
      testIgnore: "**/fallback.spec.ts",
      use: { viewport: { width: 390, height: 844 }, hasTouch: true },
    },
    {
      name: "compact",
      testIgnore: "**/fallback.spec.ts",
      use: { viewport: { width: 360, height: 640 }, hasTouch: true },
    },
    ...[
      [360, 640],
      [390, 844],
      [1440, 900],
    ].map(([width, height]) => ({
      name: "static-" + width,
      testMatch: "**/hero.spec.ts",
      use: { viewport: { width, height }, javaScriptEnabled: false },
    })),
  ],
});
