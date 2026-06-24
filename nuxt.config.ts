import { defineNuxtConfig } from 'nuxt/config'

// https://v3.nuxtjs.org/api/configuration/nuxt.config
export default defineNuxtConfig({
  modules: [
    '@pinia/nuxt',
  ],
  // Global page headers (https://go.nuxtjs.dev/config-head)
  css: ['normalize.css', 'assets/css/style.css'],
  typescript: {
    typeCheck: true,
  },
})
