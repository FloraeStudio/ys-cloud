'use client'

import Link from 'next/link'
import { useState } from 'react'
import { KINTONE, MODULES } from '@/lib/content'

export function Calculator() {
  const [users, setUsers] = useState(20)
  const [mods, setMods] = useState<string[]>([])
  const month = users * KINTONE.pricePerUser
  const q = new URLSearchParams({ product: 'kintone', users: String(users) })
  if (mods.length) q.set('mods', mods.join(','))
  const pct = ((users - KINTONE.minUsers) / (KINTONE.maxUsers - KINTONE.minUsers)) * 100
  return (
    <div className="flex h-full flex-col rounded-2xl bg-white p-6 text-ink shadow-2xl sm:p-9">
      <h3 className="text-2xl font-black !text-navy">累計式方案試算</h3>
      <p className="mt-2">從基本授權開始，需要時再加上去。</p>
      <div className="mt-7 flex items-end justify-between">
        <label htmlFor="users" className="font-bold text-navy">使用人數</label>
        <output htmlFor="users" className="font-bold text-navy"><span className="text-5xl font-black tabular-nums">{users}</span> 人</output>
      </div>
      <input id="users" type="range" min={KINTONE.minUsers} max={KINTONE.maxUsers} value={users} onChange={(e) => setUsers(+e.target.value)}
        className="mt-4 h-3 w-full cursor-pointer appearance-none rounded-full [&::-moz-range-thumb]:size-6 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-4 [&::-moz-range-thumb]:border-navy [&::-moz-range-thumb]:bg-sun [&::-webkit-slider-thumb]:size-7 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-navy [&::-webkit-slider-thumb]:bg-sun"
        style={{ background: `linear-gradient(90deg, var(--color-sun) ${pct}%, var(--color-line) ${pct}%)` }} />
      <div className="mt-2 flex justify-between text-sm"><span>{KINTONE.minUsers} 人</span><span>{KINTONE.maxUsers} 人</span></div>
      <fieldset className="mt-7">
        <legend className="font-bold text-navy">加購項目<span className="ml-2 text-sm font-normal text-ink">可複選，依需求報價</span></legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {MODULES.map((m) => (
            <label key={m.id} className="flex cursor-pointer gap-3 rounded-xl border-2 border-line p-4 has-checked:border-sun has-checked:bg-sun-soft has-focus-visible:outline-3 has-focus-visible:outline-navy">
              <input type="checkbox" className="mt-1 size-4 shrink-0 accent-navy" checked={mods.includes(m.id)} onChange={(e) => setMods(e.target.checked ? [...mods, m.id] : mods.filter((x) => x !== m.id))} />
              <span><strong className="block text-navy">{m.name}</strong><span className="text-sm">{m.desc}</span></span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-7 border-t border-line pt-6" aria-live="polite">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4"><span className="font-bold text-navy">每月</span><span className="text-4xl font-black text-navy tabular-nums">NT${month.toLocaleString('en-US')}</span></div>
        <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-4"><span>一年合約合計</span><span className="tabular-nums">NT${(month * 12).toLocaleString('en-US')}</span></div>
        {mods.length > 0 && <p className="mt-2 font-bold text-navy">另加 {mods.length} 項加購，由顧問報價</p>}
      </div>
      <Link href={`/contact?${q}`} className="btn btn-sun mt-6">以此條件洽詢</Link>
      <p className="mt-4 text-sm leading-6">以 kintone 標準版每人每月 NT${KINTONE.pricePerUser} 計算，未稅，最少 {KINTONE.minUsers} 人，合約期間一年。</p>
    </div>
  )
}
