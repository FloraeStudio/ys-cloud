export const SITE_NAME = '威志雲端'
export const SITE_NAME_EN = "Y's Cloud"
export const SITE_DESC = '威志雲端代理 kintone、Garoon 與 LINE WORKS，由熟悉企業營運的顧問團隊協助導入，讓表單、簽核與溝通集中在同一處。'
/** 正式網址；部署時以環境變數 SITE_URL 覆寫 */
export const SITE_URL = process.env.SITE_URL || 'https://ys-cloud.com.tw'
/** 設為 true 才開放搜尋引擎收錄 */
export const ALLOW_INDEXING = process.env.ALLOW_INDEXING === 'true'

export const COMPANY = {
  legalName: '威志雲端股份有限公司',
  tel: '02-2381-9711',
  telHref: 'tel:+886223819711',
  address: '100 台北市中正區襄陽路 9 號 8 樓',
  groupUrl: 'https://www.ys-consulting.com.tw',
  privacyUrl: 'https://ys-cloud.com.tw/privacy-policy/',
}

export const NAV = [
  { href: '/', label: '首頁' },
  { href: '/about', label: '公司介紹' },
  { href: '/products', label: '產品與方案' },
  { href: '/cases', label: '實作劇場' },
]
