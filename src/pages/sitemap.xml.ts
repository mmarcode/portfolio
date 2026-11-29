import type { APIRoute } from 'astro'
import { SITE_URL } from '../lib/site'

const pages = ['/en/', '/es/']

const urls = pages
  .map(
    (path) => `<url>
    <loc>${new URL(path, SITE_URL).href}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${new URL('/en/', SITE_URL).href}" />
    <xhtml:link rel="alternate" hreflang="es" href="${new URL('/es/', SITE_URL).href}" />
  </url>`,
  )
  .join('')

export const GET: APIRoute = () =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  )
