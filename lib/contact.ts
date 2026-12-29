import { KINTONE, MODULES } from './content'

export type ContactPreset = { product?: string; users?: number; mods?: string[]; caseName?: string }

export const CONTACT_PRODUCTS = [
  { id: 'kintone', name: 'kintone' },
  { id: 'lineworks', name: 'LINE WORKS' },
  { id: 'garoon', name: 'Garoon' },
]

/** 不使用彈窗時（例如另開分頁、分享連結）前往的網址 */
export function contactHref({ product, users, mods, caseName }: ContactPreset) {
  const q = new URLSearchParams()
  if (product) q.set('product', product)
  if (users) q.set('users', String(users))
  if (mods?.length) q.set('mods', mods.join(','))
  if (caseName) q.set('case', caseName)
  return q.size ? `/contact?${q}` : '/contact'
}

/** 依按鈕或網址帶入的條件，預先填寫表單 */
export function contactDefaults({ product, users, mods = [], caseName }: ContactPreset) {
  const names = MODULES.filter((m) => mods.includes(m.id)).map((m) => m.name)
  const valid = users !== undefined && Number.isInteger(users) && users >= KINTONE.minUsers && users <= KINTONE.maxUsers
  return {
    product: CONTACT_PRODUCTS.find((p) => p.id === product)?.name ?? '',
    message: caseName ? `想了解「${caseName.slice(0, 40)}」案例的同款流程` : valid ? `kintone 標準版 ${users} 人${names.length ? `，選配：${names.join('、')}` : ''}` : product === 'hr' ? '想了解人事評價雲端系統' : '',
  }
}
