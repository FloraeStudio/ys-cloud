'use client'

import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { HERO_SLIDES as slides } from '@/lib/content'

const DURATION = 5000

export function HeroSlider() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [still, setStill] = useState(false) // 使用者偏好減少動態時不自動換頁
  const bar = useRef<HTMLDivElement>(null)
  const elapsed = useRef(0)
  const startX = useRef<number | null>(null)
  const swiped = useRef(false) // 滑動換頁時不觸發連結

  const go = (step: number) => {
    elapsed.current = 0
    if (bar.current) bar.current.style.width = '0%'
    setIndex((i) => (i + step + slides.length) % slides.length)
  }

  useEffect(() => setStill(matchMedia('(prefers-reduced-motion: reduce)').matches), [])

  useEffect(() => {
    if (paused || still) return
    let last = performance.now()
    let id = requestAnimationFrame(function tick(now) {
      elapsed.current += Math.min(now - last, 100)
      last = now
      if (bar.current) bar.current.style.width = `${Math.min((elapsed.current / DURATION) * 100, 100)}%`
      if (elapsed.current >= DURATION) go(1)
      id = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(id)
  }, [paused, still])

  const next = slides[(index + 1) % slides.length]
  const arrow = 'absolute top-1/2 z-20 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-white/25 text-white opacity-0 shadow-lg backdrop-blur-md transition-all duration-200 group-hover:opacity-100 hover:bg-white/45 focus-visible:opacity-100'

  return (
    <section aria-roledescription="輪播" aria-label="成功案例" className="w-full"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setPaused(true)} onPointerLeave={() => { setPaused(false); startX.current = null }}
      onFocus={(e) => e.target.matches(':focus-visible') && setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="group relative aspect-[4/3] w-full touch-pan-y overflow-hidden rounded-2xl bg-navy shadow-2xl select-none sm:aspect-[16/10]"
        onPointerDown={(e) => { swiped.current = false; if (!(e.target as Element).closest('button')) startX.current = e.clientX }}
        onPointerUp={(e) => {
          if (startX.current === null) return
          const d = e.clientX - startX.current
          startX.current = null
          swiped.current = Math.abs(d) > 8
          if (Math.abs(d) > 50) go(d < 0 ? 1 : -1)
        }}>
        <div className="flex h-full w-full transition-transform duration-500 ease-out" style={{ transform: `translateX(-${index * 100}%)` }}>
          {slides.map((s, i) => (
            <article key={s.name} aria-hidden={i !== index} className="relative h-full w-full shrink-0 bg-linear-to-br from-navy-dark via-navy to-navy-light">
              <img src={s.image} alt="" draggable={false} loading={i ? 'lazy' : 'eager'} fetchPriority={i ? 'auto' : 'high'} className="h-full w-full object-cover" onError={(e) => { e.currentTarget.style.visibility = 'hidden' }} />
              <div className="absolute inset-0 bg-linear-to-t from-navy/90 via-navy/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                <p className="max-w-lg text-base leading-relaxed font-bold drop-shadow-sm sm:text-xl sm:leading-relaxed">{s.text}</p>
                <p className="mt-3 flex items-center gap-2 text-xs text-slate-200 sm:text-sm"><span className="font-extrabold text-white">{s.name}</span><span className="text-white/40">・</span><span>{s.topic}</span><span className="ml-auto inline-flex shrink-0 items-center gap-1 font-extrabold text-kintone">看實作劇場<ArrowRight className="size-3.5" aria-hidden /></span></p>
              </div>
              <Link href={`/cases/${s.slug}`} draggable={false} tabIndex={i === index ? 0 : -1} aria-label={`${s.name}：看實作劇場`} onClick={(e) => { if (swiped.current) e.preventDefault() }} className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-kintone" />
            </article>
          ))}
        </div>
        <button type="button" onClick={() => go(-1)} aria-label="上一則" className={`${arrow} left-4`}><ChevronLeft className="size-5" aria-hidden /></button>
        <button type="button" onClick={() => go(1)} aria-label="下一則" className={`${arrow} right-4`}><ChevronRight className="size-5" aria-hidden /></button>
      </div>
      <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-slate-200"><div ref={bar} className="h-full rounded-full bg-kintone" style={{ width: 0 }} /></div>
      <div className="mt-2.5 flex items-center justify-between text-xs text-slate-500">
        <button type="button" onClick={() => go(1)} className="inline-flex items-center gap-1.5 font-semibold transition-colors hover:text-navy"><span className="size-1.5 rounded-full bg-kintone" />下一則：{next.name}（{next.topic}）</button>
        <span className="text-[11px] font-medium">{paused && '已暫停'}</span>
      </div>
    </section>
  )
}
