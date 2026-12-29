'use client'

import { useEffect, useRef, useState } from 'react'
import { WindowBar } from './ui'

const DURATION = 6000

const slides = [
  { name: '台灣前川', title: '年度考核，從 2 週縮短為 30 分鐘', text: '60 多份考核表改由系統統一計算', visual: <Review /> },
  { name: 'DAIWA', title: '每月報告，從半天縮短為 10 分鐘內', text: '資料上傳後即可共享，不再來回傳真', visual: <Report /> },
  { name: '達暉資訊', title: '部門省下 65% 的時間成本', text: '上百家客戶與專案，隨時查得到', visual: <Sales /> },
  { name: 'TOTO', title: '從諮詢到維修完畢，一處管理', text: '售後服務與技術部門同步掌握進度', visual: <Ticket /> },
]

export function HeroSlider() {
  const [index, setIndex] = useState(0)
  const [stopped, setStopped] = useState(false)
  const [hold, setHold] = useState(false)
  const fill = useRef<HTMLSpanElement>(null)
  const elapsed = useRef(0)
  const startX = useRef<number | null>(null)
  const go = (i: number) => { elapsed.current = 0; setIndex((i + slides.length) % slides.length) }

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) setStopped(true)
  }, [])

  useEffect(() => {
    if (stopped || hold) return
    let last = performance.now()
    let id = requestAnimationFrame(function tick(now) {
      elapsed.current += Math.min(now - last, 100)
      last = now
      if (fill.current) fill.current.style.transform = `scaleX(${Math.min(elapsed.current / DURATION, 1)})`
      if (elapsed.current >= DURATION) { elapsed.current = 0; setIndex((i) => (i + 1) % slides.length); return }
      id = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(id)
  }, [index, stopped, hold])

  return (
    <section aria-roledescription="輪播" aria-label="導入案例" onMouseEnter={() => setHold(true)} onMouseLeave={() => { setHold(false); startX.current = null }} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
      <div className="deep touch-pan-y cursor-grab overflow-hidden rounded-2xl shadow-[0_30px_60px_-30px_rgba(17,39,90,.6)] select-none active:cursor-grabbing"
        onPointerDown={(e) => { startX.current = e.clientX }}
        onPointerUp={(e) => {
          if (startX.current === null) return
          const d = e.clientX - startX.current
          startX.current = null
          if (Math.abs(d) > 45) go(index + (d < 0 ? 1 : -1))
        }}>
        <div className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${index * 100}%)` }}>
          {slides.map((s, i) => (
            <article key={s.name} aria-hidden={i !== index} className="flex w-full shrink-0 flex-col justify-between">
              <div className="h-[236px] overflow-hidden px-6 pt-7 sm:h-[300px] sm:px-10 sm:pt-10">
                <div className="window pointer-events-none mx-auto max-w-lg">{s.visual}</div>
              </div>
              <div className="relative bg-navy-dark px-6 py-6 sm:px-10">
                <h2 className="text-xl leading-snug font-black !text-white sm:text-2xl">{s.title}</h2>
                <p className="mt-2 text-sm sm:text-[15px]"><strong className="text-white">{s.name}</strong><span className="mx-2 text-white/40">|</span>{s.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="mt-4 flex items-start gap-3">
        <div className="grid flex-1 grid-cols-4 gap-2 sm:gap-3">
          {slides.map((s, i) => (
            <button key={s.name} type="button" onClick={() => go(i)} aria-current={i === index} className="group cursor-pointer py-2 text-left">
              <span className="block h-1 overflow-hidden rounded-full bg-line">
                {i === index && <span ref={fill} className="block h-full origin-left bg-sun" style={{ transform: stopped ? 'none' : 'scaleX(0)' }} />}
              </span>
              <span className={`mt-2 block text-xs sm:text-sm ${i === index ? 'font-bold text-navy' : 'text-ink group-hover:text-navy'}`}>{s.name}</span>
            </button>
          ))}
        </div>
        <button type="button" onClick={() => setStopped(!stopped)} aria-label={stopped ? '播放輪播' : '暫停輪播'} className="cursor-pointer p-2 text-ink hover:text-navy">
          <svg width="14" height="14" fill="currentColor" aria-hidden="true"><path d={stopped ? 'M2 1l11 6-11 6z' : 'M2 1h3.500v12H2zM8.500 1H12v12H8.500z'} /></svg>
        </button>
      </div>
      <p className="text-xs text-ink">系統畫面為示意</p>
    </section>
  )
}

function Review() {
  const rows: [string, number, string][] = [['工程部', 92, '已完成'], ['業務部', 88, '已完成'], ['技術服務部', 84, '已完成'], ['管理部', 71, '審核中'], ['倉儲', 64, '審核中']]
  return (
    <><WindowBar>年度績效考核</WindowBar>
      <div className="px-4 py-2 text-[13px]">
        {rows.map(([n, v, s]) => (
          <div key={n} className="flex items-center gap-3 border-b border-line py-2.5 last:border-0">
            <span className="w-20 shrink-0 font-bold">{n}</span>
            <span className="h-2.5 flex-1 rounded-full bg-mist"><span className="block h-full rounded-full bg-navy" style={{ width: `${v}%` }} /></span>
            <span className={`w-14 shrink-0 rounded py-0.5 text-center text-xs font-bold ${s === '已完成' ? 'bg-navy text-white' : 'bg-sun-soft'}`}>{s}</span>
          </div>
        ))}
      </div></>
  )
}
function Report() {
  return (
    <><WindowBar>營業月報</WindowBar>
      <div className="p-5">
        <svg viewBox="0 0 400 190" className="w-full" aria-hidden="true">
          {[30, 75, 120, 165].map((y) => <path key={y} d={`M0 ${y}h400`} stroke="#dbe2ee" />)}
          {[60, 82, 70, 98, 112, 134].map((h, i) => <rect key={i} x={18 + i * 65} y={165 - h} width="36" height={h} rx="3" fill={i === 5 ? '#FFBF00' : '#C9D5EC'} />)}
          <path d="M36 100L101 78 166 88 231 58 296 44 361 20" fill="none" stroke="#B31B42" strokeWidth="3" strokeLinejoin="round" />
          {[[36, 100], [101, 78], [166, 88], [231, 58], [296, 44], [361, 20]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4.500" fill="#fff" stroke="#B31B42" strokeWidth="3" />)}
        </svg>
      </div></>
  )
}
function Sales() {
  return (
    <><WindowBar>業績總圖</WindowBar>
      <div className="grid grid-cols-[auto_1fr] items-center gap-5 p-5 sm:gap-8">
        <svg viewBox="0 0 120 120" className="w-28 sm:w-40" aria-hidden="true">
          <g fill="none" strokeWidth="20" transform="rotate(-90 60 60)">
            <circle cx="60" cy="60" r="46" stroke="#C9D5EC" />
            <circle cx="60" cy="60" r="46" stroke="#11275A" strokeDasharray="150 289" />
            <circle cx="60" cy="60" r="46" stroke="#FFBF00" strokeDasharray="78 289" strokeDashoffset="-150" />
          </g>
        </svg>
        <div className="grid gap-4 text-[13px] font-bold">
          {[['既有客戶', 'bg-navy', 82], ['新增需求', 'bg-sun', 48], ['洽談中', 'bg-[#C9D5EC]', 36]].map(([n, c, w]) => (
            <div key={n as string}>{n}<span className={`mt-1.5 block h-2.5 rounded-full ${c}`} style={{ width: `${w}%` }} /></div>
          ))}
        </div>
      </div></>
  )
}
function Ticket() {
  const steps = ['受理諮詢', '派工', '到府維修', '完成回報']
  return (
    <><WindowBar>售後服務紀錄</WindowBar>
      <div className="p-5 text-[13px]">
        <div className="flex">
          {steps.map((s, i) => (
            <div key={s} className="flex-1 text-center">
              <div className="flex items-center"><span className={`h-1 flex-1 ${i === 0 ? '' : i < 3 ? 'bg-navy' : 'bg-line'}`} /><span className={`grid size-7 place-items-center rounded-full text-xs font-bold ${i < 2 ? 'bg-navy text-white' : i === 2 ? 'bg-sun' : 'bg-line'}`}>{i < 2 ? '✓' : i + 1}</span><span className={`h-1 flex-1 ${i === 3 ? '' : i < 2 ? 'bg-navy' : 'bg-line'}`} /></div>
              <span className="mt-2 block text-xs font-bold">{s}</span>
            </div>
          ))}
        </div>
        <div className="mt-5 rounded-lg bg-mist p-4 leading-6"><strong>技術部門</strong><br />零件已備妥，今日下午可到府更換。</div>
      </div></>
  )
}
