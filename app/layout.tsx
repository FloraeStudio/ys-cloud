import type { Metadata } from 'next'
import './globals.css'
import { ContactProvider } from '@/components/contact-modal'
import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { ALLOW_INDEXING, COMPANY, SITE_DESC, SITE_NAME, SITE_NAME_EN, SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME}｜kintone、Garoon、LINE WORKS 導入顧問`, template: `%s｜${SITE_NAME}` },
  description: SITE_DESC,
  robots: ALLOW_INDEXING ? undefined : { index: false, follow: false },
  openGraph: { type: 'website', locale: 'zh_TW', siteName: SITE_NAME, description: SITE_DESC },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: COMPANY.legalName,
  alternateName: [SITE_NAME, SITE_NAME_EN],
  url: SITE_URL,
  logo: `${SITE_URL}/logo-mark.svg`,
  telephone: '+886-2-2381-9711',
  foundingDate: '2022-08',
  address: { '@type': 'PostalAddress', postalCode: '100', addressLocality: '台北市中正區', streetAddress: '襄陽路 9 號 8 樓', addressCountry: 'TW' },
  parentOrganization: { '@type': 'Organization', name: "Y's Consulting Group", url: COMPANY.groupUrl },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant-TW" data-scroll-behavior="smooth">
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-white focus:p-3">跳至主要內容</a>
        <ContactProvider>
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        </ContactProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  )
}
