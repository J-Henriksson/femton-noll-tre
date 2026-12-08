import { defineConfig } from 'vite'
import { resolve } from 'path'

// Standalone build of the anhörigstöd page for a web host where it is the
// whole site, at the root of the domain (www.femtonnolltre.se on one.com).
//
//   npm run build:onecom   →   dist-onecom/   (upload the folder's contents)
//
// The GitHub Pages build (vite.config.js) is not affected.

const SITE_URL = 'https://www.femtonnolltre.se'
const GITHUB_SHARE_IMAGE = 'https://j-henriksson.github.io/femton-noll-tre/anhorigstod/og.jpg'

export default defineConfig({
  root: resolve(__dirname, 'anhorigstod'),
  base: './',
  publicDir: resolve(__dirname, 'public/anhorigstod'),
  build: {
    outDir: resolve(__dirname, 'dist-onecom'),
    emptyOutDir: true,
  },
  plugins: [
    {
      name: 'share-image-on-own-domain',
      transformIndexHtml(html) {
        if (!html.includes(GITHUB_SHARE_IMAGE)) {
          throw new Error('og:image URL not found in anhorigstod/index.html; update vite.onecom.config.js')
        }
        return html.replace(GITHUB_SHARE_IMAGE, `${SITE_URL}/og.jpg`)
      },
    },
  ],
})
