import type { MetadataRoute } from 'next'
import { ALLOW_INDEXING, SITE_URL } from '@/lib/site'

// 未開放收錄時以各頁的 noindex 控制，因此不在此阻擋檢索
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: ALLOW_INDEXING ? `${SITE_URL}/sitemap.xml` : undefined }
}
