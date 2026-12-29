'use client'

import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import type { Case } from '@/lib/cases'

type Card = Pick<Case, 'slug' | 'company' | 'ours' | 'tags' | 'impact' | 'hook' | 'image'>

export function CaseGrid({ cases, filters, children }: { cases: Card[]; filters: string[]; children: React.ReactNode }) {
  const [active, setActive] = useState('')
  const shown = active ? cases.filter((c) => c.tags.includes(active)) : cases
  return (
    <>
      <section className="dot-grid border-b border-slate-200/80 bg-surface">
        <div className="wrap py-12 sm:py-16">
          {children}
          <div className="no-bar -mx-4 mt-9 flex items-center gap-2.5 overflow-x-auto px-4 pb-3 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0" role="group" aria-label="依需求篩選案例">
            {['', ...filters].map((f) => (
              <button key={f} type="button" aria-pressed={active === f} onClick={() => setActive(f)}
                className={`rounded-full border px-4 py-2 text-xs font-extrabold whitespace-nowrap transition-all sm:text-sm ${active === f ? 'border-navy bg-navy text-white shadow-navy' : 'border-slate-200 bg-white text-slate-600 hover:border-navy hover:text-navy'}`}>{f || '全部案例'}</button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="wrap">
          <p className="mb-8 text-sm font-bold text-slate-500" aria-live="polite">顯示 <span className="font-black text-navy">{shown.length}</span> 則案例</p>
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {shown.map((c) => (
              <Link key={c.slug} href={`/cases/${c.slug}`} className="group pop flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-navy hover:shadow-soft">
                <div className="relative aspect-[16/10] overflow-hidden bg-linear-to-br from-navy-dark via-navy to-navy-light">
                  <img src={c.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-linear-to-t from-navy/70 via-transparent to-transparent" />
                  {c.ours && <span className="absolute top-3.5 left-4 rounded-full bg-navy px-3 py-1 text-xs font-extrabold text-white">威志導入</span>}
                  <span className="absolute bottom-3.5 left-4 rounded-full bg-kintone px-3 py-1 text-xs font-black text-navy shadow-xs">{c.impact}</span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="mb-2.5 flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-bold text-slate-500">{c.tags.map((t) => <span key={t}>{t}</span>)}</p>
                    <h2 className="text-lg leading-snug font-black transition-colors group-hover:text-crimson">{c.company}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{c.hook}</p>
                  </div>
                  <p className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-navy transition-colors group-hover:text-crimson">進入實作劇場<ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" aria-hidden /></span>
                    <span className="text-[11px] font-semibold text-slate-500">含互動畫面導覽</span>
                  </p>
                </div>
              </Link>
            ))}
          </div>
          <p className="mt-8 text-xs leading-6 text-slate-500">標示「威志導入」者由威志集團協助導入，其餘為 kintone 應用案例。部分照片為情境示意。</p>
        </div>
      </section>
    </>
  )
}
