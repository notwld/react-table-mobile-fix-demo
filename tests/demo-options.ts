import { test as base } from "@playwright/test";

export type DemoOptions = { demoPath: string };

export const test = base.extend<DemoOptions>({
  demoPath: ["/after", { option: true }],
});
