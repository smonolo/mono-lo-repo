import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-10-17',
  devtools: { enabled: true },
  modules: ['@nuxt/fonts', '@nuxt/icon'],
  // Avoid Vite cold-start "Failed to resolve import #app-manifest" race
  // (nuxt/nuxt#30461 / #33606). This site does not need the app manifest.
  experimental: {
    appManifest: false,
  },
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
  },
  fonts: {
    defaults: {
      weights: [400, 500, 600, 700],
    },
    families: [
      { name: 'Geist', provider: 'google' },
      { name: 'Geist Mono', provider: 'google' },
      // Self-hosted (not on Google Fonts yet).
      { name: 'Geist Serif', src: '/fonts/GeistSerif.woff2', weight: 400 },
    ],
  },
  app: {
    head: {
      title: 'Stefano Monolo - Resume',
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      htmlAttrs: {
        lang: 'en',
      },
      bodyAttrs: {
        class: 'font-sans bg-canvas text-fg antialiased',
      },
      meta: [
        { name: 'theme-color', content: '#111111' },
        {
          name: 'description',
          content:
            'Resume of Stefano Monolo, software engineer passionate about the web and its technologies.',
        },
        { name: 'application-name', content: 'resume.smnl.dev' },
        { name: 'author', content: 'Stefano Monolo <stefano@smnl.dev>' },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:title', content: 'Stefano Monolo - Resume' },
        {
          property: 'og:description',
          content:
            'Resume of Stefano Monolo, software engineer passionate about the web and its technologies.',
        },
        { property: 'og:url', content: 'https://resume.smnl.dev' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Stefano Monolo' },
      ],
      link: [
        { rel: 'author', href: 'https://smnl.dev' },
        { rel: 'canonical', href: 'https://resume.smnl.dev' },
      ],
    },
  },
})
