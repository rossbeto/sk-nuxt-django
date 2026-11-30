import {defineConfig} from "@playwright/test";

// One end-to-end test against the running compose stack (make smoke), not part of `pnpm test`.
export default defineConfig({
  testDir: "e2e",
  timeout: 30_000,
  globalTimeout: 120_000,
  use: {baseURL: process.env.WEB_URL ?? "http://127.0.0.1:14700", trace: "retain-on-failure"},
});
