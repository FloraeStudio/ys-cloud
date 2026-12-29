'use client'

import Link from 'next/link'
import { useState } from 'react'
import { KINTONE, MODULES } from '@/lib/content'

const { minUsers: MIN, maxUsers: MAX, pricePerUser: PRICE } = KINTONE
const at = (n: number) => ((n - MIN) / (MAX - MIN)) * 100

export function Calculator() {
  const [users, setUsers] = useState(20)
  const [yearly, setYearly] = useState(false)
  const [mods, setMods] = useState<string[]>([MODULES[0].id])
  const total = users * PRICE * (yearly ? 12 : 1)
  const q = new URLSearchParams({ product: 'kintone', users: String(users) })
  if (mods.length) q.set('mods', mods.join(','))

  return (
    <div className="flex h-full flex-col justify-between bg-white p-6 sm:p-10">
      <div>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-extrabold">kintone 累計式方案即時試算器</h3>
            <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">調整人數（{MIN}~{MAX} 人）並勾選選配模組</p>
          </div>
          <div className="inline-flex rounded-xl border border-slate-200 bg-surface p-1 text-xs font-bold" role="group" aria-label="金額顯示方式">
            {[['每月費用', false], ['一年合計', true]].map(([label, v]) => (
              <button key={label as string} type="button" aria-pressed={yearly === v} onClick={() => setYearly(v as boolean)} className={`rounded-lg px-3.5 py-1.5 transition-all ${yearly === v ? 'bg-navy text-white' : 'text-slate-500 hover:text-navy'}`}>{label}</button>
            ))}
          </div>
        </div>

        <div className="mb-6 rounded-2xl border border-kintone/60 bg-kintone-soft/80 p-5">
          <div className="mb-3 flex items-center justify-between">
            <label htmlFor="users" className="text-sm font-bold text-navy">預計使用人數</label>
            <output htmlFor="users" className="flex items-baseline gap-1"><span className="text-3xl font-black text-navy tabular-nums">{users}</span><span className="text-xs font-bold text-slate-600">人</span></output>
          </div>
          <input id="users" type="range" min={MIN} max={MAX} step={5} value={users} onChange={(e) => setUsers(+e.target.value)} className="range"
            style={{ background: `linear-gradient(90deg, var(--color-kintone) ${at(users)}%, #e2e8f0 ${at(users)}%)` }} />
          <div className="relative mt-2 h-4 text-[11px] font-semibold text-slate-500" aria-hidden="true">
            {[MIN, 50, 100, MAX].map((n) => (
              <span key={n} className="absolute whitespace-nowrap" style={n === MIN ? { left: 0 } : n === MAX ? { right: 0 } : { left: `${at(n)}%`, transform: 'translateX(-50%)' }}>{n} 人</span>
            ))}
          </div>
        </div>

        <fieldset>
          <legend className="text-sm font-bold text-navy">選配累計模組（可複選）：</legend>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {MODULES.map((m) => (
              <label key={m.id} className="cursor-pointer rounded-2xl border-2 border-slate-200 bg-white p-3.5 transition-all hover:border-kintone/60 has-checked:border-kintone has-checked:bg-kintone-soft/60 has-focus-visible:outline-3 has-focus-visible:outline-navy">
                <input type="checkbox" className="sr-only" checked={mods.includes(m.id)} onChange={(e) => setMods(e.target.checked ? [...mods, m.id] : mods.filter((x) => x !== m.id))} />
                <span className="block text-sm font-bold text-navy">{m.name}</span>
                <span className="text-[11px] text-slate-500">＋依需求報價</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl bg-navy p-5 text-white sm:flex-row sm:items-center">
        <div aria-live="polite">
          <p className="text-xs font-bold text-kintone">{yearly ? '預估一年總計（未稅）' : '預估每月總計（未稅）'}</p>
          <p className="mt-0.5 text-2xl font-black tabular-nums sm:text-3xl">NT$ {total.toLocaleString('en-US')}</p>
          <p className="mt-1 text-[11px] text-slate-300">每人每月 NT$ {PRICE}，合約一年{mods.length > 0 && `；${mods.length} 項選配另行報價`}</p>
        </div>
        <Link href={`/contact?${q}`} className="shrink-0 rounded-xl bg-kintone px-5 py-3 text-center text-sm font-extrabold text-navy shadow-yellow transition-all hover:bg-kintone-hover">以此試算結果預約諮詢</Link>
      </div>
    </div>
  )
}
