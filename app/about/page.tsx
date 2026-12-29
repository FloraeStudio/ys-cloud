import type { Metadata } from 'next'
import { SectionNav } from '@/components/section-nav'
import { ContactBand, PageHead } from '@/components/ui'
import { GROUP, HISTORY, MEDIA } from '@/lib/content'

export const metadata: Metadata = { title: '公司介紹', description: '威志雲端為威志集團旗下公司，2022 年成立，專責台灣企業的 kintone、Garoon 等雲端服務。' }

const items = [{ id: 'story', label: '關於我們' }, { id: 'history', label: '組織與歷史' }, { id: 'system', label: '內部制度' }, { id: 'media', label: '媒體報導' }]
const sec = 'scroll-mt-32 lg:scroll-mt-36'

export default function About() {
  return (
    <>
      <PageHead title="公司介紹">威志雲端承襲威志集團近三十年的企業顧問經驗，協助台灣企業以合適的雲端工具改善每日工作。</PageHead>
      <SectionNav items={items} label="公司介紹段落" />

      <section id="story" className={sec}>
        <div className="wrap grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <div>
            <h2 className="text-3xl leading-[1.55] font-black sm:text-[2.75rem] sm:leading-[1.5]">系統不是買來就結束，<br /><span className="marker">每天都有人在用</span><br />才算完成。</h2>
          </div>
          <div className="grid content-center gap-5 text-[17px] leading-8">
            <p>許多企業導入系統後，才發現操作彈性不足，修改又需另外委外。我們選擇代理 kintone，因為熟悉工作的人就能自行調整。</p>
            <p>威志雲端先與您一起找出最花時間的環節，再設計表單與流程，並陪同團隊上線。需求改變時，系統也跟著調整。</p>
            <p className="font-bold text-navy">專業、安心、服務，是我們對每一家企業的承諾。</p>
          </div>
        </div>
      </section>

      <section id="history" className={`${sec} bg-mist`}>
        <div className="wrap grid gap-14 py-16 sm:py-24 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="h2">集團組織</h2>
            <div className="mt-9 rounded-xl bg-navy px-6 py-5 text-center text-lg font-black text-white">威志集團<span className="block text-sm font-semibold text-[#c3cfe6]">Y&#39;s Consulting Group</span></div>
            <ul className="ml-8 border-l-2 border-navy pt-5 sm:ml-12">
              {GROUP.map((g) => (
                <li key={g.name} className="relative pb-3 pl-8 before:absolute before:top-8 before:left-0 before:h-0.5 before:w-8 before:bg-navy last:pb-0 last:after:absolute last:after:top-[34px] last:after:bottom-0 last:after:-left-0.5 last:after:w-0.5 last:after:bg-mist">
                  <div className={`flex flex-wrap items-baseline justify-between gap-x-4 rounded-xl border px-5 py-4 ${g.self ? 'border-sun bg-sun text-navy' : 'border-line bg-white'}`}>
                    <strong className="text-[17px] text-navy">{g.name}</strong><span className="text-sm">{g.role}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="h2">沿革</h2>
            <ol className="mt-8">
              {HISTORY.map((h) => (
                <li key={h.date} className="grid grid-cols-[5.5rem_1fr] gap-4 border-t border-line py-4 leading-7">
                  <span className={`font-black tabular-nums ${h.key ? 'text-crimson' : 'text-navy'}`}>{h.date}</span>
                  <span className={h.key ? 'font-bold text-navy' : ''}>{h.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="system" className={sec}>
        <div className="wrap py-16 sm:py-24">
          <h2 className="h2">內部制度</h2>
          <p className="mt-4 max-w-2xl leading-8">推薦給客戶的做法，我們先在自己的公司實行。</p>
          <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-12">
            {[
              ['自己先用 kintone', '集團自 2018 年起，將會議記錄、專案流程與員工資料移至 kintone，查詢與追蹤都在同一處。', 'M10 14h28v8H10zM10 27h12v9H10zM26 27h12v9H26z'],
              ['資訊安全管理', '集團於 2011 年取得 ISO 27001 資訊安全認證，以制度管理客戶與公司資料。', 'M24 9l13 5v9c0 8-5.500 13.500-13 16-7.500-2.500-13-8-13-16v-9zM18 24l4.500 4.500L31 20'],
              ['客戶支援', '導入初期提供 7 天 × 12 小時的技術支援，操作上的疑問可即時獲得協助。', 'M12 28v-4a12 12 0 0124 0v4M12 27h5v9h-3a2 2 0 01-2-2zM36 27h-5v9h3a2 2 0 002-2z'],
            ].map(([t, d, p]) => (
              <div key={t} className="border-t-4 border-navy pt-7">
                <svg width="60" height="60" viewBox="0 0 48 48" fill="#FFF6D9" stroke="#11275A" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={p} /></svg>
                <h3 className="mt-4 text-xl font-black">{t}</h3>
                <p className="mt-3 leading-8">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="media" className={`${sec} bg-mist`}>
        <div className="wrap py-16 sm:py-24">
          <h2 className="h2">媒體報導</h2>
          <ul className="mt-9 border-b border-line">
            {MEDIA.map((m) => (
              <li key={m.url} className="border-t border-line">
                <a href={m.url} target="_blank" rel="noopener" className="group grid gap-1 py-6 sm:grid-cols-[8rem_7rem_1fr_auto] sm:items-baseline sm:gap-6">
                  <span className="tabular-nums">{m.date}</span><span className="font-black text-crimson">{m.outlet}</span>
                  <span className="text-lg font-bold text-navy decoration-sun decoration-2 underline-offset-4 group-hover:underline">{m.title}</span>
                  <span className="hidden font-bold text-navy sm:inline" aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ContactBand />
    </>
  )
}
