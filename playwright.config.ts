import { defineConfig } from "@playwright/test";
import type { DemoOptions } from "./tests/demo-options";

export default defineConfig<DemoOptions>({
  testDir: "./tests",
  reporter: "list",
  use: { baseURL: "http://localhost:3100", viewport: { width: 375, height: 812 } },
  webServer: {
    command: "npm run build && npm run start -- -p 3100",
    url: "http://localhost:3100",
    timeout: 180_000,
    reuseExistingServer: true,
  },
  projects: [
    { name: "after", use: { demoPath: "/after" } },
    // Expected to FAIL: shows that the test really catches the bug.
    { name: "before", use: { demoPath: "/before" } },
  ],
});
