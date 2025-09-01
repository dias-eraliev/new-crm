import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/scripts',
    '@nuxt/ui-pro',
    'nuxt-auth-utils',
  ],
  vite: {
    plugins: [
      tailwindcss()
    ],
  },
  css: [
    '~/assets/css/main.css'
  ],
  icon: {
    serverBundle: {
      collections: ["fa"]
    }
  },
})