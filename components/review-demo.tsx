'use client'

import { ArrowRight, Check, Copy, Languages, RotateCcw, Undo2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { ContactLink } from './contact-modal'

// 前川案例的操作體驗。人名、目標、配分與計算方式皆為示意，不是客戶的實際規則。
const GOALS = [
  { zh: '降低年度經費', ja: '年度経費を削減します。', weight: 40 },
  { zh: '準時完成保養計畫', ja: '保守計画を期限内に完了します。', weight: 30 },
  { zh: '提升客戶滿意度', ja: '顧客満足度を向上させます。', weight: 30 },
]
const STEPS = ['同仁自評', '主管評分', '手機核准']
const ROLES = [
  { who: '同仁', text: '請為自己的三個目標評分，再按「送出自評」。' },
  { who: '直屬主管', text: '請逐項評分，也可以一鍵帶入自評分數再調整。總分會自動計算。' },
  { who: '董事長', text: '人在外面，手機收到一件待簽核。請確認後按「核准」。' },
]
const EMPTY = [0, 0, 0]
const point = (score: number, weight: number) => (score * weight) / 5
const sum = (s: number[]) => GOALS.reduce((t, g, i) => t + point(s[i], g.weight), 0)

function Scores({ label, value, onPick }: { label: string; value: number; onPick: (n: number) => void }) {
  return (
    <div role="group" aria-label={label} className="flex gap-1.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} type="button" onClick={() => onPick(n)} aria-pressed={value === n} aria-label={`${n} 分`}
          className={`size-10 rounded-lg border text-sm font-black transition-all ${value === n ? 'border-navy bg-navy text-white' : 'border-slate-300 bg-white text-slate-600 hover:border-navy hover:text-navy'}`}>{n}</button>
      ))}
    </div>
  )
}

export function ReviewDemo({ caseName }: { caseName: string }) {
  const [step, setStep] = useState(0) // 3 = 完成
  const [self, setSelf] = useState(EMPTY)
  const [boss, setBoss] = useState(EMPTY)
  const [ja, setJa] = useState(false)
  const [returned, setReturned] = useState(false)
  const panel = useRef<HTMLDivElement>(null)
  const first = useRef(true)

  useEffect(() => {
    if (first.current) { first.current = false; return }
    panel.current?.focus({ preventScroll: true })
    const top = panel.current?.getBoundingClientRect().top ?? 0
    if (top < 140) panel.current?.scrollIntoView({ block: 'start' })
  }, [step])

  const scores = step === 0 ? self : boss
  const left = scores.filter((n) => !n).length
  const total = sum(boss)
  const pick = (i: number, n: number) => (step === 0 ? setSelf : setBoss)((s) => s.map((x, k) => (k === i ? n : x)))
  const restart = () => { setSelf(EMPTY); setBoss(EMPTY); setReturned(false); setStep(0) }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-surface shadow-soft">
      <div className="flex items-center justify-between gap-3 bg-navy px-4 py-3 text-white sm:px-6">
        <span className="flex min-w-0 items-center gap-2.5"><span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-kintone text-xs font-black text-navy">k</span><span className="truncate text-sm font-extrabold">年度績效考核表</span></span>
        <span className="shrink-0 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold text-kintone">操作示意</span>
      </div>

      <ol className="grid grid-cols-3 gap-2 border-b border-slate-200 bg-white p-4 text-center text-xs font-bold sm:px-6 sm:text-sm">
        {STEPS.map((s, i) => (
          <li key={s} aria-current={step === i ? 'step' : undefined} className={`flex items-center justify-center gap-1.5 rounded-lg px-1 py-2.5 ${step === i ? 'bg-kintone text-navy' : step > i ? 'bg-navy text-white' : 'bg-slate-100 text-slate-600'}`}>
            {step > i ? <Check className="size-4 shrink-0" aria-label="已完成" /> : <span>{i + 1}.</span>}{s}
          </li>
        ))}
      </ol>

      <div ref={panel} tabIndex={-1} className="scroll-mt-40 p-4 outline-none sm:p-7">
        {step < 3 && (
          <p className="mb-5 text-sm leading-7 text-slate-700">
            <span className="mr-2 inline-block rounded bg-navy px-2 py-0.5 text-xs leading-5 font-extrabold text-white">您現在是{ROLES[step].who}</span>
            {returned && step === 1 ? '這份考核表被退回了，請重新確認分數後再送出。' : ROLES[step].text}
          </p>
        )}

        {step < 2 && (
          <div key={step} className="pop">
            <div className="mb-3 flex flex-wrap justify-end gap-2">
              {step === 1 && <button type="button" onClick={() => setBoss(self)} className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3.5 py-2 text-xs font-extrabold text-navy hover:border-navy"><Copy className="size-3.5" aria-hidden />帶入自評分數</button>}
              <button type="button" onClick={() => setJa(!ja)} aria-pressed={ja} className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-extrabold ${ja ? 'border-navy bg-navy text-white' : 'border-slate-300 bg-white text-navy hover:border-navy'}`}><Languages className="size-3.5" aria-hidden />AI 日文翻譯</button>
            </div>
            <ul className="space-y-3">
              {GOALS.map((g, i) => (
                <li key={g.zh} className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="font-extrabold text-navy">{g.zh}</p>
                    {ja && <p lang="ja" className="mt-0.5 text-sm text-slate-600">{g.ja}</p>}
                    <p className="mt-1 text-xs text-slate-600">重要度 {g.weight}%{step === 1 && <span className="ml-3">自評 <b className="text-navy">{self[i]}</b> 分</span>}</p>
                  </div>
                  <Scores label={`${g.zh}評分`} value={scores[i]} onPick={(n) => pick(i, n)} />
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-col gap-4 rounded-xl bg-navy p-5 text-white sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-baseline gap-2" aria-live="polite"><span className="text-sm font-bold text-slate-200">{step === 0 ? '自評總分' : '考核總分'}</span><span className="text-3xl font-black text-kintone tabular-nums">{sum(scores)}</span><span className="text-xs text-slate-300">/ 100，系統自動計算</span></p>
              <button type="button" disabled={left > 0} onClick={() => { setReturned(false); setStep(step + 1) }} className="btn btn-sun !py-3 disabled:cursor-not-allowed disabled:bg-white/15 disabled:text-slate-200 disabled:shadow-none">
                {left > 0 ? `還有 ${left} 項未評分` : <>{step === 0 ? '送出自評' : '送交董事長'}<ArrowRight className="size-4" aria-hidden /></>}
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="pop mx-auto w-full max-w-xs rounded-[2.25rem] border-8 border-navy-dark bg-white p-4 shadow-soft">
            <span className="mx-auto mb-4 block h-1.5 w-16 rounded-full bg-slate-300" />
            <p className="rounded-lg bg-kintone-soft px-3 py-2 text-xs font-extrabold text-navy">待簽核 1 件</p>
            <p className="mt-4 text-xs text-slate-600">年度績效考核表</p>
            <p className="text-lg font-black text-navy">陳同仁（示意）</p>
            <ul className="mt-3 divide-y divide-slate-200 text-sm">
              {GOALS.map((g, i) => <li key={g.zh} className="flex justify-between gap-2 py-2.5 text-slate-700">{g.zh}<b className="shrink-0 text-navy">{boss[i]} 分</b></li>)}
            </ul>
            <p className="mt-2 flex items-baseline justify-between rounded-xl bg-surface p-3 text-sm font-bold text-slate-700">考核總分<span className="text-2xl font-black text-navy tabular-nums">{total}</span></p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button type="button" onClick={() => { setReturned(true); setStep(1) }} className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 py-3 text-sm font-extrabold text-slate-700 hover:border-navy"><Undo2 className="size-4" aria-hidden />退回</button>
              <button type="button" onClick={() => setStep(3)} className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-navy py-3 text-sm font-extrabold text-white hover:bg-navy-light"><Check className="size-4" aria-hidden />核准</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="pop grid items-center gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="mb-3 text-sm font-extrabold text-navy">狀態紀錄</p>
              <ol className="space-y-3 text-sm">
                {[['同仁', `送出自評，${sum(self)} 分`], ['直屬主管', `完成評分，${total} 分`], ['董事長', '用手機核准'], ['系統', '考核完成，結果自動保存']].map(([who, what]) => (
                  <li key={who} className="flex items-center gap-3"><span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-kintone text-navy"><Check className="size-3.5" aria-hidden /></span><b className="w-16 shrink-0 text-navy">{who}</b><span className="text-slate-700">{what}</span></li>
                ))}
              </ol>
            </div>
            <div className="text-center lg:text-left">
              <h3 className="text-xl leading-snug font-black sm:text-2xl">您剛完成了一份考核</h3>
              <p className="mt-3 text-sm leading-7 text-slate-700">沒有開啟任何 Excel，也不用自己算分數。台灣前川就是這樣，把全公司的年度考核從 <b className="text-navy">2 週縮短到 30 分鐘</b>。</p>
              <div className="mt-5 flex flex-wrap justify-center gap-3 lg:justify-start">
                <ContactLink preset={{ product: 'kintone', caseName }} className="btn btn-navy">預約同款流程展示<ArrowRight className="size-4" aria-hidden /></ContactLink>
                <button type="button" onClick={restart} className="btn border border-slate-300 bg-white text-navy hover:border-navy"><RotateCcw className="size-4" aria-hidden />再操作一次</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
