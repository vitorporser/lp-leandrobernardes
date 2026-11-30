import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, loadEnv, type Plugin } from 'vite'

const FALLBACK_URL = 'https://leandrobernardes.example'

function readSite(mode: string) {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl = (env.VITE_SITE_URL || FALLBACK_URL).replace(/\/+$/, '')
  const gtmId = (env.VITE_GTM_ID || '').trim()
  return { siteUrl, gtmId }
}

function sitePlugin(mode: string): Plugin {
  const { siteUrl, gtmId } = readSite(mode)
  const gtmOk = /^GTM-[A-Z0-9]+$/.test(gtmId)

  return {
    name: 'site-files',
    transformIndexHtml(html) {
      let next = html.replaceAll('__SITE_URL__', siteUrl)
      if (!gtmOk) return next

      const script = `<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');</script>`
      const noscript = `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${gtmId}" height="0" width="0" style="display:none;visibility:hidden" title="Google Tag Manager"></iframe></noscript>`
      next = next.replace('</head>', `${script}</head>`)
      next = next.replace('<body>', `<body>${noscript}`)
      return next
    },
    closeBundle() {
      const dist = resolve(process.cwd(), 'dist')
      const robots = `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${siteUrl}/</loc>\n  </url>\n</urlset>\n`
      writeFileSync(resolve(dist, 'robots.txt'), robots)
      writeFileSync(resolve(dist, 'sitemap.xml'), sitemap)
    },
  }
}

export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [react(), tailwindcss(), sitePlugin(mode)],
}))
