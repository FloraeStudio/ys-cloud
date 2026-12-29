import { ArrowLeft, ArrowRight, Check, Wrench } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CaseScreens } from '@/components/case-screens'
import { CaseTour } from '@/components/case-tour'
import { ContactLink } from '@/components/contact-modal'
import { ReviewDemo } from '@/components/review-demo'
import { CASES } from '@/lib/cases'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => CASES.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const found = CASES.find((x) => x.slug === slug)
  return found ? { title: `${found.short}｜成功案例`, description: `${found.hook}。${found.impact}。` } : {}
}

function Head({ no, en, title, children }: { no: string; en: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="mb-10">
      <p className="text-xs font-extrabold tracking-widest text-crimson uppercase">{no} / {en}</p>
      <h2 className="mt-1 text-2xl font-black sm:text-3xl">{title}</h2>
      {children && <p className="mt-2 text-sm text-slate-600">{children}</p>}
    </div>
  )
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params
  const i = CASES.findIndex((x) => x.slug === slug)
  if (i < 0) notFound()
  const c = CASES[i]
  const next = CASES[(i + 1) % CASES.length]
  const { before, solution, after } = c.acts
  const preset = { product: 'kintone', caseName: c.short }
  const section = 'border-b border-slate-200 py-14 sm:py-20'
  const act = 'flex flex-col justify-between rounded-2xl p-6'

  return (
    <>
      <div className="sticky top-16 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md sm:top-20">
        <div className="wrap flex h-14 items-center justify-between gap-4">
          <Link href="/cases" className="inline-flex items-center gap-2 text-sm font-extrabold text-navy transition-colors hover:text-crimson"><ArrowLeft className="size-4" aria-hidden />返回所有案例</Link>
          <span className="hidden truncate text-sm font-bold text-slate-500 md:inline">{c.company}</span>
          <ContactLink preset={preset} className="shrink-0 rounded-full bg-kintone px-4 py-2 text-xs font-extrabold text-navy shadow-yellow transition-all hover:bg-kintone-hover">預約同款流程展示</ContactLink>
        </div>
      </div>

      <section className="on-dark relative overflow-hidden bg-navy py-12 text-white sm:py-16">
        <span className="pointer-events-none absolute -top-16 -right-16 size-72 rounded-full bg-kintone/10" />
        <div className="wrap relative grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <p className="flex flex-wrap gap-2">
              {c.ours && <span className="rounded-full bg-kintone px-3 py-1 text-xs font-extrabold text-navy">威志導入</span>}
              {c.tags.map((t) => <span key={t} className="rounded-full bg-white/15 px-3 py-1 text-xs font-extrabold text-kintone">{t}</span>)}
            </p>
            <h1 className="text-3xl leading-tight font-black tracking-wide sm:text-4xl">{c.company}</h1>
            <p className="max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg sm:leading-relaxed">{c.hook}</p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/10 p-6 lg:col-span-4">
            <p className="text-xs font-bold tracking-wider text-kintone">導入核心成效</p>
            <p className="mt-1 text-2xl font-black">{c.impact}</p>
            <ContactLink preset={preset} className="btn btn-sun mt-4 w-full !rounded-xl !py-2.5">預約同款流程展示<ArrowRight className="size-4" aria-hidden /></ContactLink>
          </div>
        </div>
      </section>

      <section className={`${section} bg-surface`}>
        <div className="wrap">
          <Head no="01" en="Visual Storyboard" title="3 幕實作分鏡，看懂轉型全貌" />
          <div className="grid gap-6 lg:grid-cols-3">
            <article className={`${act} border border-crimson/25 bg-white shadow-xs`}>
              <div>
                <p className="mb-4 flex items-center justify-between text-xs font-black tracking-wider text-crimson">ACT 01｜導入前<span className="size-2.5 rounded-full bg-crimson" /></p>
                <p className="bubble-tail relative rounded-2xl border border-crimson/20 bg-crimson-soft p-4 text-sm leading-7 font-semibold text-navy">{before.text}</p>
              </div>
              <p className="mt-6 flex items-center gap-3 text-xs font-bold text-slate-600"><span className="flex size-9 items-center justify-center rounded-full bg-crimson text-base font-black text-white" aria-hidden="true">!</span>場景：{before.scene}</p>
            </article>
            <article className={`${act} on-dark bg-navy text-white shadow-navy`}>
              <div>
                <p className="mb-4 flex items-center justify-between text-xs font-black tracking-wider text-kintone">ACT 02｜{c.ours ? '威志導入做法' : 'kintone 解法'}<Wrench className="size-4" aria-hidden /></p>
                <h3 className="mb-2.5 text-lg font-black">{solution.title}</h3>
                <p className="text-sm leading-7 text-slate-200">{solution.text}</p>
              </div>
              <p className="mt-6 flex items-center gap-3 border-t border-white/15 pt-4 text-xs font-bold text-slate-300"><span className="flex size-9 items-center justify-center rounded-full bg-kintone text-sm font-black text-navy" aria-hidden="true">{c.ours ? "Y's" : 'k'}</span>{c.ours ? '威志集團顧問團隊' : 'kintone 應用方式'}</p>
            </article>
            <article className={`${act} border-2 border-kintone bg-white shadow-xs`}>
              <div>
                <p className="mb-4 flex items-center justify-between gap-2 text-xs font-black tracking-wider text-navy">ACT 03｜上線後的日常<span className="rounded bg-kintone px-2 py-0.5 text-[11px] tracking-normal">{c.impact}</span></p>
                <p className="bubble-tail relative rounded-2xl border border-kintone/60 bg-kintone-soft p-4 text-sm leading-7 font-bold text-navy">{after.text}</p>
              </div>
              <p className="mt-6 flex items-center gap-3 text-xs font-bold text-slate-600"><span className="flex size-9 items-center justify-center rounded-full bg-navy text-kintone"><Check className="size-4" aria-hidden /></span>場景：{after.scene}</p>
            </article>
          </div>
        </div>
      </section>

      <section className={`${section} bg-white`}>
        <div className="wrap">
          {c.demo === 'review' && (
            <>
              <Head no="02" en="Hands-on Demo" title="換您操作：完成一份年度考核">從同仁自評到董事長核准，三個步驟走一遍。人名、目標與計分方式均為示意。</Head>
              <ReviewDemo caseName={c.short} />
            </>
          )}
          {c.app && (
            <>
              <Head no="02" en="Interactive Tour" title="互動式 kintone 畫面導覽">點選畫面上的黃色編號，查看每一處的設計重點。畫面與資料均為示意。</Head>
              <CaseTour app={c.app} />
            </>
          )}
        </div>
      </section>

      {c.screens && (
        <section className={`${section} bg-white`}>
          <div className="wrap">
            <Head no="03" en="Real Screens" title={`${c.short}的實際畫面`}>客戶日常使用的 kintone 系統，個人與客戶資料已遮蔽。</Head>
            <CaseScreens screens={c.screens} />
          </div>
        </section>
      )}

      <section className={`${section} bg-surface`}>
        <div className="wrap">
          <Head no={c.screens ? '04' : '03'} en="Workflow Comparison" title="Before / After 流程對比" />
          <div className="grid items-stretch gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-crimson/25 bg-crimson-soft/70 p-7 sm:p-8">
              <p className="mb-6 flex items-center justify-between gap-2"><span className="rounded-full bg-crimson px-3.5 py-1 text-xs font-extrabold text-white">BEFORE 導入前</span><span className="text-xs font-bold text-crimson">耗時、易漏、難追蹤</span></p>
              <ol className="space-y-4">
                {c.before.map((s, k) => <li key={s} className="flex items-start gap-3 text-sm leading-6 text-slate-700 sm:text-base"><span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-crimson/15 text-xs font-black text-crimson">{k + 1}</span>{s}</li>)}
              </ol>
            </div>
            <div className="flex flex-col rounded-3xl border-2 border-kintone bg-white p-7 shadow-soft sm:p-8">
              <p className="mb-6 flex items-center justify-between gap-2"><span className="rounded-full bg-kintone px-3.5 py-1 text-xs font-extrabold text-navy">AFTER 使用 kintone</span><span className="text-xs font-extrabold text-navy">精簡、即時、透明</span></p>
              <ol className="flex flex-1 flex-col gap-4">
                {c.after.map((s, k) => <li key={s} className="flex flex-1 items-center gap-4 rounded-xl border border-kintone/50 bg-kintone-soft/60 p-4 text-sm leading-6 font-bold text-navy sm:text-base"><span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-kintone text-sm font-black">{k + 1}</span>{s}</li>)}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="wrap !max-w-4xl">
          <div className="on-dark relative overflow-hidden rounded-3xl bg-navy p-8 text-center text-white shadow-navy sm:p-12">
            <span className="pointer-events-none absolute -bottom-10 -left-10 size-48 rounded-full bg-kintone/15" />
            <div className="relative">
              <h2 className="text-[1.35rem] leading-snug font-black sm:text-3xl sm:leading-snug">貴公司也有類似的困擾嗎？</h2>
              <p className="mt-3 text-lg font-bold text-kintone">{c.pain}</p>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">由威志雲端顧問展示這類流程的實際畫面，並依團隊規模提供累計式導入建議。</p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <ContactLink preset={preset} className="btn btn-sun">預約同款流程展示<ArrowRight className="size-4" aria-hidden /></ContactLink>
                <Link href={`/cases/${next.slug}`} className="btn bg-white/10 text-white hover:bg-white/20">下一則：{next.short}</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
