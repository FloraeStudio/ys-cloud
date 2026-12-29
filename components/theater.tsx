'use client'

import { useRef, useState } from 'react'
import { ContactLink } from './contact-modal'
import { Face, WindowBar } from './ui'

type Line = ['dai' | 'ou', string]
const scenes: { title: string; lines: Line[]; hint?: string }[] = [
  { title: '總經理很煩惱資訊系統化', lines: [['dai', '董事長要我自己解決資訊系統化。公司三十多人，沒有人懂系統，也沒有預算。'], ['ou', '先別急。目前資料都放在哪裡？'], ['dai', 'Excel、紙本，還有每個人的電腦裡。']] },
  { title: '自己就能建立應用程式', lines: [['ou', '這是 kintone。需要的欄位用拖放的，就像使用 PowerPoint。'], ['dai', '不用寫程式？'], ['ou', '不用。先申請免費試用，從員工名冊開始吧。']] },
  { title: '初次建立員工名冊', lines: [['ou', '從左側選擇欄位，放到表單上。先從最基本的項目開始就好。'], ['dai', '我也來試試。']], hint: '請點選欄位，將四個欄位都加入表單' },
  { title: '員工名冊完成了', lines: [['dai', '不到三十分鐘就完成了！輸入的資料馬上變成一覽表。'], ['ou', '輸入畫面、資料庫和一覽表，是一次完成的。']] },
  { title: '試用員工名冊', lines: [['dai', '以前找一筆資料，要先問檔案在誰那裡。'], ['ou', '現在輸入關鍵字就能找到，您試試看。']], hint: '請點選部門，篩選員工資料' },
  { title: '建立休假申請流程', lines: [['dai', '接下來想把紙本的休假單也換掉。'], ['ou', '建議分階段進行，同仁熟悉後再全面電子簽核。流程就像這樣。']], hint: '請按下核准，將申請單送至下一關' },
]

export function Theater() {
  const [n, setN] = useState(0)
  const top = useRef<HTMLDivElement>(null)
  const tabs = useRef<HTMLDivElement>(null)
  const s = scenes[n]
  const go = (i: number) => {
    setN(i)
    const tab = tabs.current?.children[i] as HTMLElement | undefined
    if (tab) tabs.current!.scrollTo({ left: tab.offsetLeft - tabs.current!.offsetLeft - 40, behavior: 'smooth' })
    if (top.current && top.current.getBoundingClientRect().top < 0) top.current.scrollIntoView()
  }
  return (
    <div ref={top} className="scroll-mt-20 overflow-hidden rounded-2xl bg-white shadow-2xl lg:scroll-mt-24">
      <div ref={tabs} className="no-bar flex overflow-x-auto border-b border-line" role="group" aria-label="選擇場景">
        {scenes.map((x, i) => (
          <button key={x.title} type="button" onClick={() => go(i)} aria-current={i === n ? 'step' : undefined}
            className={`min-w-32 flex-1 cursor-pointer border-b-4 px-4 py-4 text-left text-sm leading-6 ${i === n ? 'border-sun bg-sun-soft font-bold text-navy' : 'border-transparent hover:bg-mist'}`}>
            <span className="block font-black text-navy">第 {i + 1} 話</span>{x.title}
          </button>
        ))}
      </div>
      <div className="grid lg:grid-cols-[1fr_1.25fr]" aria-live="polite">
        <div className="p-6 sm:p-9" key={`l${n}`}>
          <h3 className="text-2xl font-black sm:text-3xl">{s.title}</h3>
          <div className="mt-7 grid gap-5">
            {s.lines.map(([who, text], i) => (
              <div key={text} className={`pop flex items-start gap-3 ${who === 'ou' ? 'flex-row-reverse' : ''}`} style={{ animationDelay: `${i * 0.25}s` }}>
                <Face who={who} />
                <div className={who === 'ou' ? 'text-right' : ''}>
                  <p className="text-sm font-bold text-navy">{who === 'dai' ? '戴總' : '歐昌沛'}</p>
                  <p className={`mt-1 rounded-2xl px-5 py-3.5 text-left leading-7 ${who === 'dai' ? 'rounded-tl-none bg-mist' : 'rounded-tr-none bg-navy text-white'}`}>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex min-h-[400px] flex-col justify-center gap-5 bg-[#c9d8f3] p-5 sm:min-h-[460px] sm:p-9" key={`s${n}`}>
          {s.hint && <p className="text-center font-bold text-navy">{s.hint}</p>}
          {[<Mess key="0" />, <Start key="1" next={() => go(2)} />, <Builder key="2" next={() => go(3)} />, <List key="3" />, <Search key="4" />, <Leave key="5" />][n]}
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 border-t border-line px-6 py-4 sm:px-9">
        <button type="button" disabled={n === 0} onClick={() => go(n - 1)} className="cursor-pointer py-3 font-bold text-navy disabled:invisible">上一話</button>
        <span className="text-sm font-bold tabular-nums">{n + 1} / {scenes.length}</span>
        {n < scenes.length - 1
          ? <button type="button" onClick={() => go(n + 1)} className="btn btn-sun cursor-pointer">下一話</button>
          : <ContactLink preset={{ product: 'kintone' }} className="btn btn-sun">申請試用</ContactLink>}
      </div>
    </div>
  )
}

function Mess() {
  const files = [['員工名冊_最新.xlsx', '-6deg', '0%', '2%'], ['名冊_最終版(2).xlsx', '4deg', '38%', '14%'], ['休假單 紙本掃描', '-3deg', '6%', '38%'], ['名冊_王小姐改.xlsx', '7deg', '44%', '50%'], ['出勤_0312.xlsx', '-5deg', '14%', '70%']]
  return (
    <div className="relative mx-auto h-[330px] w-full max-w-md" role="img" aria-label="散落各處的 Excel 檔案與紙本">
      {files.map(([f, r, l, t], i) => (
        <div key={f} className="pop absolute w-[54%]" style={{ left: l, top: t, animationDelay: `${i * 0.14}s` }}>
          <div className="rounded-lg bg-white p-3 text-navy shadow-lg" style={{ rotate: r }}>
            <p className="truncate text-xs font-bold sm:text-sm">{f}</p>
            <div className="mt-2 grid grid-cols-4 gap-px bg-line p-px">{Array.from({ length: 12 }, (_, k) => <span key={k} className={`h-3.5 ${k < 4 ? 'bg-[#dfe7f5]' : (k * 7 + i) % 5 === 0 ? 'bg-[#f4c6d1]' : 'bg-white'}`} />)}</div>
          </div>
        </div>
      ))}
    </div>
  )
}

function Start({ next }: { next: () => void }) {
  return (
    <div className="window"><WindowBar>入口網站</WindowBar>
      <div className="grid gap-4 p-6 sm:grid-cols-3">
        <button type="button" onClick={next} className="min-h-36 cursor-pointer rounded-xl bg-sun p-4 font-black hover:bg-[#ffd04d]"><span className="block text-4xl leading-none" aria-hidden="true">＋</span><span className="mt-3 block">建立應用程式</span></button>
        {['客戶管理', '日報'].map((t) => <div key={t} className="grid place-content-center rounded-xl border-2 border-dashed border-line p-4 text-center font-bold text-ink">{t}<span className="text-sm font-normal">範本</span></div>)}
      </div>
    </div>
  )
}

const FIELDS = [['員工編號', '單行文字'], ['員工姓名', '單行文字'], ['性別', '選項按鈕'], ['出生日期', '日期']]
function Builder({ next }: { next: () => void }) {
  const [on, setOn] = useState<string[]>([])
  const add = (f: string) => setOn((a) => (a.includes(f) ? a : [...a, f]))
  const done = on.length === FIELDS.length
  return (
    <div className="window"><WindowBar>001 員工名冊</WindowBar>
      <div className="grid grid-cols-[8.500rem_1fr] sm:grid-cols-[11rem_1fr]">
        <div className="grid content-start gap-2 bg-mist p-3 sm:p-4">
          <p className="text-sm font-bold">欄位</p>
          {FIELDS.map(([f, t]) => (
            <button key={f} type="button" draggable={!on.includes(f)} disabled={on.includes(f)} onClick={() => add(f)} onDragStart={(e) => e.dataTransfer.setData('text/plain', f)}
              className="cursor-grab rounded-lg border border-line bg-white px-3 py-2 text-left text-sm font-bold shadow-sm hover:border-navy disabled:cursor-default disabled:opacity-40 disabled:shadow-none">{f}<span className="block text-xs font-normal text-ink">{t}</span></button>
          ))}
        </div>
        <div className="p-3 sm:p-4" onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.getData('text/plain'); if (FIELDS.some((x) => x[0] === f)) add(f) }}>
          <p className="text-sm font-bold">表單</p>
          <div className="mt-2 grid min-h-60 content-start gap-3 rounded-lg border-2 border-dashed border-line p-3">
            {on.length === 0 && <p className="mt-20 text-center text-sm text-ink">將欄位放到這裡</p>}
            {on.map((f) => (
              <div key={f} className="pop text-sm font-bold">{f}
                {f === '性別' ? <span className="mt-1 flex gap-4 font-normal"><span>○ 男</span><span>○ 女</span></span> : <span className="mt-1 block h-7 rounded border border-line bg-mist" />}
              </div>
            ))}
          </div>
          <button type="button" disabled={!done} onClick={next} className="mt-3 w-full cursor-pointer rounded-lg bg-navy py-3 font-bold text-white disabled:cursor-default disabled:bg-line disabled:text-ink">{done ? '啟用應用程式' : `已加入 ${on.length} / ${FIELDS.length}`}</button>
        </div>
      </div>
    </div>
  )
}

const STAFF = [['A001', '林怡君', '業務'], ['A002', '陳志明', '工程'], ['A003', '黃淑芬', '管理'], ['A004', '張家豪', '工程'], ['A005', '李佩珊', '業務']]
function Table({ rows }: { rows: string[][] }) {
  return (
    <table className="w-full text-left text-[15px]">
      <thead className="bg-mist text-sm"><tr>{['員工編號', '姓名', '部門'].map((h) => <th key={h} className="px-5 py-3">{h}</th>)}</tr></thead>
      <tbody>{rows.map((r, i) => <tr key={r[0]} className="pop border-t border-line" style={{ animationDelay: `${i * 0.08}s` }}>{r.map((c) => <td key={c} className="px-5 py-3.5">{c}</td>)}</tr>)}</tbody>
    </table>
  )
}
function List() {
  return <div className="window"><WindowBar>001 員工名冊</WindowBar><Table rows={STAFF} /></div>
}
function Search() {
  const [d, setD] = useState('全部')
  return (
    <div className="window"><WindowBar>001 員工名冊</WindowBar>
      <div className="flex flex-wrap gap-2 p-4">{['全部', '業務', '工程', '管理'].map((x) => <button key={x} type="button" aria-pressed={d === x} onClick={() => setD(x)} className={`min-h-10 cursor-pointer rounded-lg px-4 font-bold ${d === x ? 'bg-navy text-white' : 'bg-mist hover:bg-line'}`}>{x}</button>)}</div>
      <div className="min-h-[310px]"><Table key={d} rows={STAFF.filter((r) => d === '全部' || r[2] === d)} /></div>
    </div>
  )
}
function Leave() {
  const steps = ['填寫申請', '課長確認', '經理批准', '人事登錄']
  const [i, setI] = useState(1)
  const done = i === steps.length
  return (
    <div className="window"><WindowBar>休假申請</WindowBar>
      <div className="p-5 sm:p-7">
        <ol className="flex">{steps.map((s, k) => (
          <li key={s} className="relative flex-1 text-center text-xs font-bold sm:text-sm">
            {k > 0 && <span className={`absolute top-4 right-1/2 h-1 w-full ${k <= i ? 'bg-navy' : 'bg-line'}`} />}
            <span className={`relative z-10 mx-auto grid size-9 place-items-center rounded-full transition-colors ${k < i ? 'bg-navy text-white' : k === i ? 'bg-sun' : 'bg-line'}`}>{k < i ? '✓' : k + 1}</span><span className="mt-2 block">{s}</span>
          </li>))}</ol>
        <dl className="mt-7 grid grid-cols-[6rem_1fr] gap-y-3 rounded-xl bg-mist p-5"><dt>申請人</dt><dd className="font-bold">林怡君</dd><dt>假別</dt><dd className="font-bold">特休 1 天</dd><dt>剩餘天數</dt><dd className="font-bold">{done ? '6 天' : '7 天'}</dd></dl>
        {done
          ? <p className="pop mt-5 rounded-lg bg-sun-soft py-3 text-center font-bold">已完成，剩餘天數自動更新 <button type="button" onClick={() => setI(1)} className="link ml-2 cursor-pointer">重新操作</button></p>
          : <button type="button" onClick={() => setI(i + 1)} className="mt-5 w-full cursor-pointer rounded-lg bg-navy py-3 font-bold text-white hover:bg-navy-light">{['', '課長核准', '經理核准', '登錄休假'][i]}</button>}
      </div>
    </div>
  )
}
