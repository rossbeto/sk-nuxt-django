// Nuxt 4, SSR. The browser and the Nuxt server call the Django API under the same origin (/api), so Django's
// session and CSRF cookies work without CORS. API_ORIGIN is where the Nuxt server reaches Django.
export default defineNuxtConfig({
  compatibilityDate: "2026-11-01",
  devtools: {enabled: false},
  modules: ["@nuxt/eslint", "@nuxt/test-utils/module"],
  typescript: {strict: true},
  runtimeConfig: {
    apiOrigin: process.env.NUXT_API_ORIGIN ?? "http://127.0.0.1:14710",
    public: {appName: "sk-nuxt-django"},
  },
  routeRules: {
    "/api/**": {proxy: `${process.env.NUXT_API_ORIGIN ?? "http://127.0.0.1:14710"}/api/**`},
  },
});
