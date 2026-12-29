import type { Metadata } from 'next'
import { ContactForm } from '@/components/contact-form'
import { contactDefaults } from '@/lib/contact'

export const metadata: Metadata = { title: '預約免費諮詢', description: '留下聯絡方式與需求，威志雲端顧問將與您聯繫。電話 02-2381-9711。' }

/** 與彈窗相同的表單；供分享連結使用 */
export default async function Contact({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const p = await searchParams
  const one = (k: string) => (typeof p[k] === 'string' ? p[k] : undefined)
  const users = one('users')
  return (
    <section className="dot-grid bg-surface px-4 py-10 sm:py-16">
      <div className="mx-auto max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
        <ContactForm {...contactDefaults({ product: one('product'), users: users ? Number(users) : undefined, mods: one('mods')?.split(','), caseName: one('case') })} />
      </div>
    </section>
  )
}
