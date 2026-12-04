import tailwindcss from '@tailwindcss/vite'
import { devtools } from '@tanstack/devtools-vite'
import { tanstackRouter } from '@tanstack/router-plugin/vite'
import viteReact from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    {
      name: 'umami-production',
      apply: 'build',
      transformIndexHtml() {
        return [
          {
            tag: 'script',
            attrs: {
              defer: true,
              src: 'https://oralytik.timo.wtf/script.js',
              'data-website-id': '085ed85f-edea-45b9-b90a-cf4343baebe8',
              'data-performance': 'true',
              'data-errors': 'true',
            },
            injectTo: 'head',
          },
        ]
      },
    },
    devtools(),
    tailwindcss(),
    tanstackRouter({ target: 'react', autoCodeSplitting: true }),
    viteReact(),
  ],
})

export default config
