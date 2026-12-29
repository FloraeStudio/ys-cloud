import { ArrowRight, ArrowUpRight, Building2, Layers, Smartphone } from 'lucide-react'
import Link from 'next/link'
import { ContactLink } from '@/components/contact-modal'
import { HeroSlider } from '@/components/hero-slider'
import { Face } from '@/components/ui'
import { CLIENTS } from '@/lib/content'

const side = 'group flex flex-1 flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-xs transition-all hover:-translate-y-1 hover:border-navy hover:shadow-soft'

export default function Home() {
  return (
    <>
      <section className="dot-grid border-b border-slate-200/80 bg-surface">
        <div className="wrap grid gap-8 py-8 lg:min-h-[min(calc(100svh-13.25rem),43rem)] short:min-h-[calc(100svh-12.25rem)] lg:grid-cols-2 lg:gap-12 lg:pt-14 lg:pb-10 short:pt-[clamp(1rem,calc((100svh-600px)*0.38),3.25rem)] short:pb-[clamp(1rem,calc((100svh-600px)/4),2.25rem)]">
          <div className="flex flex-col items-start gap-5 short:gap-3.5">
            <p className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-extrabold text-navy shadow-xs short:py-1">
              <span className="size-2 rounded-full bg-crimson" />kintone 原廠授權代理商・企業雲端轉型顧問
            </p>
            <h1 className="text-[min(2.25rem,8.2vw)] leading-[1.3] font-black tracking-[0.02em] whitespace-nowrap sm:text-5xl sm:leading-[1.25] sm:tracking-[0.04em] lg:text-[2.6rem] xl:text-5xl">
              讓企業流程真正跑起來<br />的<span className="marker !mx-0 !px-1">雲端夥伴</span>
            </h1>
            <div className="max-w-xl space-y-1 text-base leading-relaxed text-slate-600 sm:text-lg sm:leading-relaxed short:text-base short:leading-7">
              <p className="font-bold text-navy">團隊資訊整合，擺脫資訊不對等。</p>
              <p className="text-balance">告別死板系統與散落表單，讓團隊成員們都能清楚掌握資訊，有效改善工作效率。</p>
            </div>
            <div className="flex flex-wrap items-center gap-3.5">
              <ContactLink className="btn btn-navy short:!py-3">預約免費諮詢<ArrowRight className="size-4" aria-hidden /></ContactLink>
              <Link href="/products" className="btn btn-sun short:!py-3">探索雲端方案<Layers className="size-4" aria-hidden /></Link>
            </div>
            <Link href="/cases#theater" aria-label="前往實作劇場" className="group mt-auto block w-full max-w-lg space-y-3.5 pt-3 pb-2 short:space-y-2.5 short:pt-1">
              <span className="bubble-1 relative flex w-fit max-w-[92%] items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 short:py-1.5 shadow-soft">
                <Face who="dai" size={34} />
                <span className="text-xs leading-relaxed font-semibold text-navy sm:text-sm">「我不會寫程式，也能自己做系統嗎？」</span>
              </span>
              <span className="bubble-2 relative ml-auto flex w-fit max-w-[92%] items-center gap-3 rounded-2xl border border-[#ffd966] bg-kintone-soft px-4 py-3 short:py-1.5 shadow-xs">
                <Face who="ou" size={34} />
                <span className="text-xs leading-relaxed font-bold text-navy sm:text-sm">「可以，用拖放的就好。」<span className="ml-1 whitespace-nowrap text-crimson group-hover:underline">看實作劇場</span></span>
              </span>
            </Link>
          </div>
          <div className="self-center"><HeroSlider /></div>
        </div>
      </section>

      <section aria-label="kintone 導入企業" className="overflow-hidden border-b border-slate-200 bg-white py-6 short:py-4">
        <div className="marquee">
          <div className="flex w-max">
            {[0, 1, 2, 3].map((k) => (
              <ul key={k} aria-hidden={k > 0 || undefined} className="flex shrink-0 items-center">
                {CLIENTS.map((c, i) => <li key={c} className={`cursor-default px-6 text-lg font-black tracking-wide whitespace-nowrap text-slate-400 transition-colors sm:px-8 sm:text-xl ${i % 3 === 0 ? 'hover:text-crimson' : 'hover:text-navy'}`}>{c}</li>)}
              </ul>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface pt-6 pb-16 sm:pb-20 short:pt-4">
        <p className="wrap mb-14 sm:mb-16 flex items-center justify-center gap-2 text-center text-xs font-extrabold tracking-wide text-slate-500 sm:text-sm">
          <span className="size-2 shrink-0 rounded-full bg-kintone" />全球超過 43,000 家企業信賴的 kintone 雲端生態系<span className="size-2 shrink-0 rounded-full bg-kintone" />
        </p>
        <div className="wrap">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-extrabold tracking-widest text-crimson uppercase">Core Ecosystem</p>
              <h2 className="mt-1 text-3xl font-black">核心雲端生態系</h2>
            </div>
            <Link href="/products" className="inline-flex items-center gap-1.5 text-sm font-extrabold text-navy transition-colors hover:text-crimson">查看全部產品與方案<ArrowRight className="size-4" aria-hidden /></Link>
          </div>

          <div className="grid items-stretch gap-6 lg:grid-cols-12">
            <Link href="/products#kintone" className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-kintone bg-white p-7 shadow-soft transition-all hover:-translate-y-1 sm:p-9 lg:col-span-7">
              <span className="pointer-events-none absolute -right-9 -bottom-9 size-52 rounded-full bg-kintone/15" />
              <div className="relative z-10">
                <div className="mb-5 flex items-center justify-between gap-3">
                  <span className="rounded-full bg-kintone px-3.5 py-1 text-xs font-extrabold text-navy">★ 主力核心方案</span>
                  <span className="flex size-9 items-center justify-center rounded-full bg-kintone-soft text-navy transition-colors group-hover:bg-kintone"><ArrowUpRight className="size-5" aria-hidden /></span>
                </div>
                <h3 className="text-3xl font-black sm:text-4xl">kintone</h3>
                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">專為團隊打造的無程式碼業務系統平台。取代散落的 Excel 與紙本表單，並支援<strong>「累計式方案」</strong>隨成長彈性疊加。</p>
                <div className="mt-6 rounded-2xl bg-navy p-4 text-white shadow-navy sm:p-5" aria-hidden="true">
                  <div className="mb-3.5 flex items-center justify-between">
                    <span className="flex items-center gap-2 text-xs font-bold text-slate-200"><span className="size-2.5 rounded-full bg-kintone" />kintone 業務流程儀表板</span>
                    <span className="rounded bg-kintone/20 px-2 py-0.5 text-[10px] font-bold text-kintone">畫面示意</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                    {[['本月工單結案', '148', '80%', true], ['跨部門簽核率', '98%', '95%', false], ['累計節省工時', '320h', '75%', true]].map(([a, b, w, y]) => (
                      <div key={a as string} className="rounded-xl border border-white/10 bg-white/10 p-3">
                        <p className="text-[10px] text-slate-300">{a}</p>
                        <p className={`mt-0.5 text-lg font-black sm:text-xl ${y ? 'text-kintone' : 'text-white'}`}>{b}</p>
                        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/15"><div className={`h-full rounded-full ${y ? 'bg-kintone' : 'bg-white'}`} style={{ width: w as string }} /></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="relative z-10 mt-7 flex items-center justify-between border-t border-slate-100 pt-5">
                <span className="inline-flex items-center gap-2 rounded-full bg-kintone px-5 py-2.5 text-sm font-extrabold text-navy shadow-yellow transition-all group-hover:bg-kintone-hover">了解 kintone 與累計式方案<ArrowRight className="size-4" aria-hidden /></span>
                <span className="hidden text-xs font-bold text-slate-500 sm:inline">內建即時試算器</span>
              </div>
            </Link>

            <div className="flex flex-col gap-6 lg:col-span-5">
              <Link href="/products#lineworks" className={side}>
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700"><Smartphone className="size-3.5" aria-hidden />企業級即時通訊</span>
                    <ArrowUpRight className="size-5 text-slate-400 transition-colors group-hover:text-navy" aria-hidden />
                  </div>
                  <h3 className="text-2xl font-black">LINE WORKS</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">保留熟悉的 LINE 操作體驗，補齊企業資安權限、組織通訊錄與已讀名單，並可安全直連外部客戶 LINE。</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold text-navy transition-colors group-hover:text-crimson">探索 LINE WORKS<ArrowRight className="size-3.5" aria-hidden /></span>
              </Link>
              <Link href="/products#garoon" className={side}>
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-bold text-navy"><Building2 className="size-3.5" aria-hidden />企業入口與流程整合</span>
                    <ArrowUpRight className="size-5 text-slate-400 transition-colors group-hover:text-navy" aria-hidden />
                  </div>
                  <h3 className="text-2xl font-black">Garoon</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">中大型企業的入口網站，集中管理跨部門佈告欄、主管行程與多層級電子簽核流程。</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold text-navy transition-colors group-hover:text-crimson">探索 Garoon<ArrowRight className="size-3.5" aria-hidden /></span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
