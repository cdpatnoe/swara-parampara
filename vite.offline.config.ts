import fs from 'node:fs'
import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import type { Plugin } from 'vite'

function offlineSingleFilePlugin(): Plugin {
  const portraitsDir = path.resolve(import.meta.dirname, 'public/portraits')
  const iconPath = path.resolve(import.meta.dirname, 'public/icon.svg')

  const inlinePortraits = (source: string): string =>
    source.replace(
      /(['"`])\/portraits\/([^'"`]+\.(?:jpg|jpeg|png|webp))\1/g,
      (match, quote: string, filename: string) => {
        const fullPath = path.join(portraitsDir, filename)
        if (!fs.existsSync(fullPath)) return match
        const ext = path.extname(filename).toLowerCase()
        const mime =
          ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg'
        const b64 = fs.readFileSync(fullPath).toString('base64')
        return `${quote}data:${mime};base64,${b64}${quote}`
      },
    )

  return {
    name: 'swara-offline-singlefile',
    enforce: 'post',

    generateBundle(_options, bundle) {
      const htmlKey = Object.keys(bundle).find((k) => k.endsWith('.html'))
      if (!htmlKey) return
      const htmlAsset = bundle[htmlKey]
      if (htmlAsset.type !== 'asset' || typeof htmlAsset.source !== 'string') return

      let html = htmlAsset.source

      // Inline icon.svg as data URI and strip webmanifest link for clean file:// usage
      if (fs.existsSync(iconPath)) {
        const iconB64 = fs.readFileSync(iconPath).toString('base64')
        html = html.replace(
          /<link[^>]*rel="icon"[^>]*>/i,
          () => `<link rel="icon" type="image/svg+xml" href="data:image/svg+xml;base64,${iconB64}" />`,
        )
      }
      html = html.replace(/<link[^>]*rel="manifest"[^>]*>\s*/i, '')

      // Inline all CSS assets into <head> (drop legacy woff1 fallback to keep offline file compact; woff2 works in all modern browsers)
      for (const [fileName, item] of Object.entries(bundle)) {
        if (item.type === 'asset' && fileName.endsWith('.css')) {
          const rawCss = typeof item.source === 'string' ? item.source : item.source.toString()
          const cssText = rawCss.replace(/,\s*url\(data:font\/woff;base64,[^)]+\)\s*format\(["']woff["']\)/g, '')
          const linkRegex = new RegExp(
            `<link[^>]*href="[^"]*${fileName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]*>`,
            'i',
          )
          if (linkRegex.test(html)) {
            html = html.replace(linkRegex, () => `<style>${cssText}</style>`)
          } else {
            html = html.replace('</head>', () => `<style>${cssText}</style>\n</head>`)
          }
          delete bundle[fileName]
        }
      }

      // Inline the IIFE JS bundle cleanly at end of <body> with all portraits embedded as base64 data URIs
      for (const [fileName, item] of Object.entries(bundle)) {
        if (item.type === 'chunk' && item.isEntry) {
          const withPortraits = inlinePortraits(item.code)
          const safeCode = withPortraits.replace(/<\/script/gi, '<\\/script')
          const scriptRegex = new RegExp(
            `<script[^>]*src="[^"]*${fileName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]*><\\/script>`,
            'i',
          )
          html = html.replace(scriptRegex, '')
          html = html.replace('</body>', () => `<script>${safeCode}</script>\n</body>`)
          delete bundle[fileName]
        }
      }

      delete bundle[htmlKey]
      this.emitFile({
        type: 'asset',
        fileName: 'swara-parampara-offline.html',
        source: html,
      })
    },
  }
}

export default defineConfig({
  base: './',
  define: {
    'import.meta.env.VITE_SINGLEFILE': JSON.stringify('true'),
    __APP_VERSION__: JSON.stringify(
      (JSON.parse(fs.readFileSync(new URL('./package.json', import.meta.url), 'utf8')) as { version?: string }).version || '1.0.0',
    ),
    __BUILD_COMMIT__: JSON.stringify('offline'),
    __BUILD_TIME__: JSON.stringify(new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC'),
  },
  plugins: [react(), tailwindcss(), offlineSingleFilePlugin()],
  build: {
    outDir: 'dist-offline',
    emptyOutDir: true,
    copyPublicDir: false,
    cssCodeSplit: false,
    assetsInlineLimit: 100_000_000,
    rolldownOptions: {
      output: {
        format: 'iife',
      },
    },
  },
})
