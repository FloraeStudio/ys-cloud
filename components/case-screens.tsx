'use client'

import { X, ZoomIn } from 'lucide-react'
import { useRef, useState } from 'react'
import type { Case } from '@/lib/cases'

export function CaseScreens({ screens }: { screens: NonNullable<Case['screens']> }) {
  const [n, setN] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const s = screens[n]
  return (
    <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-8">
      <div className="grid grid-cols-2 gap-2.5 lg:col-span-4 lg:grid-cols-1">
        {screens.map((x, i) => (
          <button key={x.src} type="button" onClick={() => setN(i)} aria-pressed={n === i}
            className={`rounded-xl border p-3.5 text-left transition-all sm:p-4 ${n === i ? 'border-navy bg-navy text-white shadow-navy' : 'border-slate-200 bg-surface text-navy hover:border-navy'}`}>
            <span className="block text-sm font-extrabold sm:text-base">{x.tab}</span>
            <span className={`mt-1 hidden text-sm leading-6 lg:block ${n === i ? 'text-slate-200' : 'text-slate-600'}`}>{x.title}</span>
          </button>
        ))}
      </div>
      <figure key={n} className="pop lg:col-span-8">
        <button type="button" onClick={() => dialog.current?.showModal()} aria-label={`放大查看：${s.tab}`} className="group relative block w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-soft">
          <img src={s.src} width={s.w} height={s.h} alt={s.alt} className="mx-auto h-auto max-h-[30rem] w-full object-contain object-top" />
          <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-navy px-3 py-1.5 text-xs font-extrabold text-white shadow-md group-hover:bg-crimson"><ZoomIn className="size-3.5" aria-hidden />放大</span>
        </button>
        <figcaption className="mt-4"><h3 className="text-lg font-black">{s.title}</h3><p className="mt-1.5 text-sm leading-7 text-slate-700">{s.text}</p></figcaption>
      </figure>
      <dialog ref={dialog} aria-label={s.tab} onClick={(e) => e.target === e.currentTarget && dialog.current?.close()} className="m-auto max-h-[92svh] w-fit max-w-[95vw] overflow-auto rounded-2xl bg-white p-0 backdrop:bg-navy-dark/80">
        <div className="sticky top-0 left-0 flex w-full items-center justify-between bg-white px-4 py-2"><b className="text-sm text-navy">{s.tab}</b><button type="button" onClick={() => dialog.current?.close()} aria-label="關閉" className="rounded-lg p-2 text-navy hover:bg-slate-100"><X className="size-5" aria-hidden /></button></div>
        <img src={s.src} width={s.w} height={s.h} alt={s.alt} className="block h-auto w-[max(100%,56rem)] max-w-none" />
      </dialog>
    </div>
  )
}
