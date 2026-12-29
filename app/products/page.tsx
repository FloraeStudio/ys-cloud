import { ArrowRight, Building2, Check, ClipboardCheck, Smartphone } from 'lucide-react'
import type { Metadata } from 'next'
import { Calculator } from '@/components/calculator'
import { ContactLink } from '@/components/contact-modal'
import { PageHead } from '@/components/ui'

export const metadata: Metadata = { title: '產品與方案', description: 'kintone 標準版每人每月 NT$525（未稅），最少 5 人。另提供 LINE WORKS、Garoon 與人事評價雲端系統導入服務。' }

const card = 'flex scroll-mt-28 flex-col justify-between rounded-3xl border border-slate-200 bg-white p-8 shadow-xs'
const tag = 'mb-4 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-extrabold'
const text = 'mt-3 text-sm leading-relaxed text-slate-600 sm:text-base'
const cta = 'btn btn-navy mt-8 self-start !py-3 !font-bold !shadow-none'

export default function Products() {
  return (
    <>
      <PageHead eyebrow="Products & Pricing" title="產品與方案｜企業雲端協作組合">以 kintone 為核心，結合 LINE WORKS 與 Garoon，透過彈性累計式方案打造最適合的數位工作流。</PageHead>
      <section className="bg-surface py-12 sm:py-16">
        <div className="wrap space-y-8">
          <div id="kintone" className="mb-16 scroll-mt-28 overflow-hidden rounded-3xl border-2 border-kintone bg-white shadow-soft">
            <div className="grid lg:grid-cols-12">
              <div className="flex flex-col justify-between bg-navy p-7 text-white sm:p-10 lg:col-span-5">
                <div>
                  <span className="mb-4 inline-flex rounded-full bg-kintone px-3 py-1 text-xs font-extrabold text-navy">★ 主力核心平台</span>
                  <h2 className="text-3xl font-black !text-kintone">kintone</h2>
                  <p className="mt-1 font-semibold text-slate-200">無程式碼企業專屬業務系統</p>
                  <p className="mt-5 text-sm leading-relaxed text-slate-300">拖拉即可建立客戶管理、專案進度、請採購與報修系統，取代散落的 Excel 與紙本表單，讓團隊協作透明即時。</p>
                  <ul className="mt-6 space-y-3 text-sm text-slate-100">
                    {[<><strong>採累計式方案</strong>：隨企業成長彈性疊加模組</>, '每筆資料皆可進行跨部門討論串追蹤', '豐富外掛與 API，可串接 ERP 與 LINE'].map((t, i) => (
                      <li key={i} className="flex items-start gap-2.5"><Check className="mt-0.5 size-4 shrink-0 text-kintone" aria-hidden /><span>{t}</span></li>
                    ))}
                  </ul>
                </div>
                <div className="mt-8 space-y-2.5 border-t border-white/15 pt-6">
                  <p className="text-[11px] font-bold tracking-wider text-slate-400">適用部門</p>
                  <ul className="flex flex-wrap gap-2">
                    {['業務', '客服', '採購', '人事總務', '製造', '資訊'].map((d) => <li key={d} className="rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-bold">{d}</li>)}
                  </ul>
                </div>
              </div>
              <div className="lg:col-span-7"><Calculator /></div>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <article id="lineworks" className={card}>
              <div>
                <span className={`${tag} border-emerald-200 bg-emerald-50 text-emerald-700`}><Smartphone className="size-3.5" aria-hidden />企業行動通訊</span>
                <h2 className="text-3xl font-black">LINE WORKS</h2>
                <p className={text}>保留熟悉的 LINE 介面，補齊企業必備的資安權限、組織通訊錄、已讀名單追蹤與雲端硬碟，公私徹底分流。</p>
              </div>
              <ContactLink preset={{ product: 'lineworks' }} className={cta}>洽詢 LINE WORKS<ArrowRight className="size-4" aria-hidden /></ContactLink>
            </article>
            <article id="garoon" className={card}>
              <div>
                <span className={`${tag} border-sky-200 bg-sky-50 text-navy`}><Building2 className="size-3.5" aria-hidden />跨部門入口網</span>
                <h2 className="text-3xl font-black">Garoon</h2>
                <p className={text}>適合部門較多的企業，集中管理全員佈告欄、主管行程與多層級電子簽核。每人每年 NT$ 4,560（未稅），最少 10 人。</p>
              </div>
              <ContactLink preset={{ product: 'garoon' }} className={cta}>規劃 Garoon 藍圖<ArrowRight className="size-4" aria-hidden /></ContactLink>
            </article>
          </div>

          <article id="hr" className={`${card} lg:flex-row lg:items-center lg:gap-12`}>
            <div>
              <span className={`${tag} border-kintone/60 bg-kintone-soft text-navy`}><ClipboardCheck className="size-3.5" aria-hidden />人事制度</span>
              <h2 className="text-3xl font-black">人事評價雲端系統</h2>
              <p className={text}>從人事制度規劃、建立到實際運用的一站式服務，支援評價表分發、多人同時評價與目標管理（MBO）。</p>
            </div>
            <ContactLink preset={{ product: 'hr' }} className={`${cta} shrink-0 lg:mt-0 lg:self-center`}>洽詢人事評價<ArrowRight className="size-4" aria-hidden /></ContactLink>
          </article>
        </div>
      </section>
    </>
  )
}
