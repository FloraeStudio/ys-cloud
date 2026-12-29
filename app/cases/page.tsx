import type { Metadata } from 'next'
import { CaseGrid } from '@/components/case-grid'
import { Theater } from '@/components/theater'
import { CASE_FILTERS, CASES } from '@/lib/cases'

export const metadata: Metadata = { title: '成功案例・實作劇場', description: '以三幕分鏡與互動畫面，看台灣前川、台灣大日本印刷、達暉資訊等企業如何以 kintone 改善流程。' }

export default function Cases() {
  const cards = CASES.map(({ slug, company, ours, tags, impact, hook, image }) => ({ slug, company, ours, tags, impact, hook, image }))
  return (
    <>
      <CaseGrid cases={cards} filters={CASE_FILTERS}>
        <div className="max-w-3xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-extrabold text-navy shadow-xs"><span className="size-2 rounded-full bg-kintone" />kintone 全球突破 43,000 家企業導入</p>
          <h1 className="text-[min(1.75rem,6.3vw)] leading-[1.4] font-black tracking-[0.02em] sm:text-5xl sm:leading-[1.35] sm:tracking-[0.04em]">不看落落長訪談，<br />直接走進<span className="marker">看得見的轉型劇本</span></h1>
          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg sm:leading-relaxed">精選企業導入 kintone 的真實案例。透過<strong>「3 幕實作分鏡」</strong>與<strong>「互動式畫面導覽」</strong>，快速看懂如何擺脫 Excel 地獄、打造順手的雲端流程。</p>
        </div>
      </CaseGrid>

      <section id="theater" className="deep on-dark scroll-mt-16 sm:scroll-mt-20">
        <div className="wrap py-14 sm:py-20">
          <p className="text-xs font-extrabold tracking-widest text-kintone uppercase">Hands-on Theater</p>
          <h2 className="mt-2 text-2xl font-black sm:text-3xl">看完別人的故事，換您動手試試</h2>
          <p className="mt-3 mb-9 max-w-3xl">不會寫程式的戴總，如何自己做出公司的系統？歡迎跟著操作一次。</p>
          <div className="text-ink [&_h3]:!text-navy"><Theater /></div>
          <p className="mt-4 text-sm">劇中人物與公司均為虛構，系統畫面為示意。</p>
        </div>
      </section>
    </>
  )
}
