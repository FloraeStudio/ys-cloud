import type { Metadata } from 'next'
import { Theater } from '@/components/theater'
import { ContactBand } from '@/components/ui'
import { CASES } from '@/lib/content'

export const metadata: Metadata = { title: '成功案例與實作劇場', description: '親手操作 kintone 示範畫面，並了解台灣前川、DAIWA、TOTO 等企業導入前後的差異。' }

export default function Cases() {
  const measured = CASES.filter((c) => c.metric)
  const others = CASES.filter((c) => !c.metric)
  return (
    <>
      <section className="deep on-dark">
        <div className="wrap pt-12 pb-16 sm:pt-16 sm:pb-24">
          <h1 className="text-4xl leading-tight font-black sm:text-5xl">實作劇場</h1>
          <p className="mt-4 mb-10 max-w-3xl text-[17px] leading-8">只會使用 Excel 的戴總，如何自己做出公司的系統？歡迎跟著操作一次。</p>
          <div className="text-ink [&_h3]:!text-navy"><Theater /></div>
          <p className="mt-4 text-sm">劇中人物與公司均為虛構，系統畫面為示意。</p>
        </div>
      </section>

      <section className="wrap py-16 sm:py-24">
        <h2 className="h2">企業導入前後</h2>
        <div className="mt-10 grid gap-14">
          {measured.map((c) => (
            <article key={c.id} className="grid gap-7 border-t-2 border-navy pt-7 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
              <div>
                <h3 className="text-3xl font-black">{c.name}</h3>
                <p className="mt-1 font-bold text-crimson">{c.topic}</p>
                <p className="mt-4 leading-8">{c.before}</p>
                <p className="mt-2 leading-8 font-bold text-navy">{c.after}</p>
                {c.source && <a href={c.source.url} target="_blank" rel="noopener" className="link mt-4 inline-block">{c.source.label}</a>}
              </div>
              <div className="self-center">
                <p className="font-bold text-navy">{c.metric!.label}</p>
                <div className="mt-4 grid grid-cols-[3.500rem_1fr] items-center gap-x-4 gap-y-3">
                  <span className="text-sm">導入前</span>
                  <span className="flex h-16 items-center rounded-r-lg bg-[#c9d5ec] px-5 text-2xl font-black text-navy">{c.metric!.from}</span>
                  <span className="text-sm font-bold text-navy">導入後</span>
                  <span className="flex h-16 items-center gap-4"><span className="h-full rounded-r-lg bg-sun" style={{ width: `${Math.max(c.metric!.ratio * 100, 1.5)}%` }} /><strong className="text-3xl font-black whitespace-nowrap text-navy sm:text-4xl">{c.metric!.to}</strong></span>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {others.map((c) => (
            <article key={c.id} className="overflow-hidden rounded-2xl border border-line">
              <div className="px-6 pt-6 sm:px-8"><h3 className="text-2xl font-black">{c.name}</h3><p className="mt-1 font-bold text-crimson">{c.topic}</p></div>
              <div className="mt-5 grid h-[calc(100%-6.500rem)] sm:grid-cols-2">
                <div className="bg-mist px-6 py-6 leading-7 sm:px-8"><p className="mb-2 text-sm font-bold">導入前</p>{c.before}</div>
                <div className="bg-sun-soft px-6 py-6 leading-7 text-navy sm:px-8"><p className="mb-2 text-sm font-bold">導入後</p>{c.after}{c.source && <a href={c.source.url} target="_blank" rel="noopener" className="link mt-3 block w-fit">{c.source.label}</a>}</div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <ContactBand />
    </>
  )
}
