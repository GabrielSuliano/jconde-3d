import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * SEO dependente do domínio.
 * Defina VITE_SITE_URL (ex.: https://jconde3d.com.br) no ambiente de build ou em .env.production
 * para gerar canonical, og:url, URLs absolutas de imagem e o sitemap.xml.
 * Sem o domínio definido, essas tags são omitidas (nada é inventado).
 */
function seoPorDominio(urlSite) {
  const base = (urlSite || '').replace(/\/+$/, '')
  return {
    name: 'seo-por-dominio',
    transformIndexHtml(html) {
      return html
        .replace('<!-- %CANONICAL% -->', base ? `<link rel="canonical" href="${base}/" />` : '')
        .replace('<!-- %OG_URL% -->', base ? `<meta property="og:url" content="${base}/" />` : '')
        .replace('%OG_IMAGE%', `${base}/images/og-image.jpg`)
        .replace('%LOGO_URL%', `${base}/images/logo/jconde-3d-logo.png`)
    },
    generateBundle() {
      const robots = ['User-agent: *', 'Allow: /']
      if (base) {
        robots.push('', `Sitemap: ${base}/sitemap.xml`)
        const hoje = new Date().toISOString().slice(0, 10)
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${base}/</loc><lastmod>${hoje}</lastmod><changefreq>monthly</changefreq><priority>1.0</priority></url>
</urlset>
`,
        })
      }
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots.join('\n') + '\n' })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  return {
    base: './',
    plugins: [react(), seoPorDominio(env.VITE_SITE_URL)],
    build: {
      target: 'es2020',
      cssMinify: true,
      assetsInlineLimit: 2048,
    },
  }
})
