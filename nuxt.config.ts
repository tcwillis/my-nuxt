export default defineNuxtConfig({
  compatibilityDate: "2025-12-27",
  devtools: { enabled: true },
  runtimeConfig: {
    tmdbReadApiKey: import.meta.env.NUXT_TMDB_READ_API_KEY || "",
  },
  nitro: {
    preset: "cloudflare_module",
    cloudflare: {
      deployConfig: true,
      nodeCompat: true,
    },
  },
});
