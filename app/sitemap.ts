import type { MetadataRoute } from 'next'
import { CASES } from '@/lib/cases'
import { NAV, SITE_URL } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return [...NAV.map((n) => n.href), '/contact', '/privacy-policy', ...CASES.map((c) => `/cases/${c.slug}`)].map((p) => ({ url: `${SITE_URL}${p === '/' ? '' : p}` }))
}
