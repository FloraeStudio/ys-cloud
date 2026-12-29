import type { Metadata } from 'next'
import { ContactForm } from '@/components/contact-form'
import { KINTONE, MODULES } from '@/lib/content'
import { COMPANY } from '@/lib/site'

export const metadata: Metadata = { title: '預約免費諮詢', description: '留下聯絡方式與需求，威志雲端顧問將與您聯繫。電話 02-2381-9711。' }

const NAMES: Record<string, string> = { kintone: 'kintone', lineworks: 'LINE WORKS', garoon: 'Garoon', hr: '人事評價雲端系統' }

export default async function Contact({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const p = await searchParams
  const one = (k: string) => (typeof p[k] === 'string' ? p[k] : '')
  const users = Number(one('users'))
  const mods = MODULES.filter((m) => one('mods').split(',').includes(m.id)).map((m) => m.name)
  const valid = Number.isInteger(users) && users >= KINTONE.minUsers && users <= KINTONE.maxUsers
  const message = valid ? `kintone 標準版 ${users} 人${mods.length ? `，加購：${mods.join('、')}` : ''}` : ''
  return (
    <section className="bg-mist">
      <div className="wrap grid gap-10 py-12 sm:py-20 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <div>
          <h1 className="text-4xl leading-tight font-black sm:text-5xl">預約免費諮詢</h1>
          <p className="mt-5 text-[17px] leading-8">請告訴我們目前最花時間的流程，由顧問與您討論合適的做法。</p>
          <dl className="mt-8 grid gap-5 border-t border-line pt-7">
            <div><dt className="text-sm">電話</dt><dd><a href={COMPANY.telHref} className="text-2xl font-black text-navy">{COMPANY.tel}</a></dd></div>
            <div><dt className="text-sm">地址</dt><dd className="font-bold text-navy">{COMPANY.address}</dd></div>
          </dl>
        </div>
        <div className="relative overflow-hidden rounded-2xl bg-white p-6 shadow-[0_24px_60px_-36px_rgba(17,39,90,.5)] sm:p-10">
          <ContactForm product={NAMES[one('product')] ?? ''} message={message} />
        </div>
      </div>
    </section>
  )
}
