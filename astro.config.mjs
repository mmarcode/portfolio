// @ts-check
import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'
import icon from 'astro-icon'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  site: 'https://mmarcode.vercel.app',
  output: 'static',
  trailingSlash: 'always',
  integrations: [icon()],
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    build: {
      sourcemap: false,
    },
  },
})
