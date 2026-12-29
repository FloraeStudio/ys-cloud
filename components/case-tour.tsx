'use client'

import { Smartphone } from 'lucide-react'
import { useState } from 'react'
import type { Case } from '@/lib/cases'

const STATUS = { done: 'bg-emerald-50 text-emerald-700', now: 'bg-kintone-soft text-navy', wait: 'bg-slate-100 text-slate-600' }

export function CaseTour({ app }: { app: NonNullable<Case['app']> }) {
  const [n, setN] = useState(0)
  const spot = (i: number, pos: string) => (
    <button type="button" onClick={() => setN(i)} aria-label={`查看重點 ${i + 1}：${app.notes[i].title}`} aria-pressed={n === i}
      className={`absolute z-20 flex size-9 items-center justify-center rounded-full border-2 text-sm font-black shadow-md transition-transform hover:scale-110 ${pos} ${n === i ? 'scale-110 border-kintone bg-navy text-kintone' : 'hotspot border-navy bg-kintone text-navy'}`}>{i + 1}</button>
  )
  const area = (i: number) => `relative rounded-xl p-4 transition-shadow ${n === i ? 'ring-3 ring-kintone' : ''}`
  const note = app.notes[n]
  return (
    <div className="grid items-start gap-8 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-surface shadow-soft">
          <div className="flex items-center justify-between gap-3 bg-navy px-4 py-3 text-white">
            <span className="flex min-w-0 items-center gap-2.5"><span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-kintone text-xs font-black text-navy">k</span><span className="truncate text-xs font-extrabold sm:text-sm">{app.title}</span></span>
            <span className="shrink-0 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold text-kintone">畫面示意</span>
          </div>
          <div className="flex flex-col gap-6 p-5 sm:p-7">
            <div className={`${area(0)} border border-slate-200 bg-white`}>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 pr-6">
                <span className="text-xs font-extrabold text-navy">流程進度</span>
                <span className="rounded-full border border-kintone/60 bg-kintone-soft px-2.5 py-0.5 text-[11px] font-bold text-navy">{app.badge}</span>
              </div>
              <ol className="grid grid-cols-3 gap-2 text-center text-[11px] font-bold sm:text-xs">
                {app.flow.map((f, i) => <li key={f} className={`rounded-lg px-1 py-2 ${['bg-navy text-white', 'bg-kintone text-navy', 'bg-slate-100 text-slate-600'][i]}`}>{i + 1}. {f}</li>)}
              </ol>
              {spot(0, '-top-3 -right-2')}
            </div>
            <div className={`${area(1)} border border-slate-200 bg-white`}>
              <p className="mb-3 text-xs font-extrabold text-navy">資料清單</p>
              <ul className="space-y-2 text-xs">
                {app.records.map(([code, name, status, k]) => (
                  <li key={code} className="flex items-center justify-between gap-2 rounded-lg border border-slate-100 bg-surface p-2.5">
                    <span className="flex min-w-0 items-center gap-2.5"><span className="w-14 shrink-0 text-[11px] font-bold text-slate-500 tabular-nums">{code}</span><span className="truncate font-bold text-navy">{name}</span></span>
                    <span className={`shrink-0 rounded px-2 py-0.5 text-[11px] font-extrabold ${STATUS[k]}`}>{status}</span>
                  </li>
                ))}
              </ul>
              {spot(1, '-top-3 -right-2')}
            </div>
            <div className={`${area(2)} flex items-center gap-3 bg-navy-dark pr-10 text-white`}>
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-kintone/20 text-kintone"><Smartphone className="size-4" aria-hidden /></span>
              <span><span className="block text-xs font-extrabold text-kintone sm:text-sm">{app.link.title}</span><span className="mt-0.5 block text-[11px] text-slate-300 sm:text-xs">{app.link.text}</span></span>
              {spot(2, '-top-3 -right-2')}
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-surface p-6 shadow-xs sm:p-7 lg:sticky lg:top-40 lg:col-span-5">
        <div className="mb-5 flex items-center justify-between">
          <p className="text-sm font-extrabold text-navy">畫面重點解說</p>
          <div className="flex gap-1.5">
            {app.notes.map((x, i) => (
              <button key={x.title} type="button" onClick={() => setN(i)} aria-label={`重點 ${i + 1}`} aria-pressed={n === i}
                className={`size-9 rounded-lg border text-xs font-black transition-all ${n === i ? 'border-navy bg-navy text-white' : 'border-slate-200 bg-white text-slate-500 hover:text-navy'}`}>{i + 1}</button>
            ))}
          </div>
        </div>
        <div className="min-h-44 rounded-xl bg-white p-5 shadow-xs" aria-live="polite">
          <div key={n} className="pop">
            <span className="mb-2 inline-block rounded bg-kintone-soft px-2.5 py-0.5 text-[11px] font-extrabold text-navy">{note.tag}</span>
            <h3 className="text-lg leading-snug font-black">{note.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{note.text}</p>
          </div>
        </div>
        <div className="mt-5 flex items-center gap-3 border-t border-slate-200 pt-5">
          <img src="/logo-tile.svg" alt="" width={36} height={36} className="size-9" />
          <p className="text-xs leading-relaxed text-slate-600">可依貴公司現有的表單與流程調整，先從一個部門開始。</p>
        </div>
      </div>
    </div>
  )
}
