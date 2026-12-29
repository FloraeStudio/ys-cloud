'use client'

import Link from 'next/link'
import { useActionState } from 'react'
import { sendContact, type ContactState } from '@/app/contact/actions'
import { COMPANY } from '@/lib/site'

const PRODUCTS = ['kintone', 'LINE WORKS', 'Garoon', '人事評價雲端系統', '尚未確定']

export function ContactForm({ product, message }: { product: string; message: string }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendContact, {})
  if (state.ok)
    return (
      <div role="status" className="grid min-h-80 content-center justify-items-center text-center">
        <span className="grid size-16 place-items-center rounded-full bg-sun text-3xl font-black text-navy" aria-hidden="true">✓</span>
        <h2 className="h2 mt-5">已收到您的諮詢</h2>
        <p className="mt-3">我們將儘快與您聯繫。</p>
        <Link href="/" className="btn btn-navy mt-7">返回首頁</Link>
      </div>
    )
  const v = state.fields ?? { product, message }
  const input = (name: string, label: string, type: string, auto: string, required = true, err = '此欄位為必填') => {
    const bad = state.invalid?.includes(name)
    return (
      <div>
        <label htmlFor={name} className="font-bold text-navy">{label}{!required && <span className="ml-2 text-sm font-normal text-ink">選填</span>}</label>
        <input id={name} name={name} type={type} autoComplete={auto} required={required} defaultValue={v[name]} aria-invalid={bad || undefined} aria-describedby={bad ? `${name}-err` : undefined} className="mt-2 h-12 w-full rounded-lg border border-[#8b98b3] bg-white px-4 aria-invalid:border-crimson" />
        {bad && <p id={`${name}-err`} className="mt-1 text-sm font-bold text-crimson">{err}</p>}
      </div>
    )
  }
  return (
    <form action={action} key={JSON.stringify(state.fields ?? '')} className="grid gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        {input('name', '姓名', 'text', 'name')}
        {input('company', '公司名稱', 'text', 'organization')}
        {input('email', 'Email', 'email', 'email', true, '請輸入正確的 Email')}
        {input('tel', '電話', 'tel', 'tel', false)}
      </div>
      <fieldset>
        <legend className="font-bold text-navy">洽詢產品</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {PRODUCTS.map((p) => (
            <label key={p} className="cursor-pointer rounded-lg border-2 border-line px-4 py-2.5 font-bold text-navy has-checked:border-sun has-checked:bg-sun-soft has-focus-visible:outline-3 has-focus-visible:outline-navy">
              <input type="radio" name="product" value={p} defaultChecked={v.product === p} className="mr-2 accent-navy" />{p}
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor="message" className="font-bold text-navy">需求說明<span className="ml-2 text-sm font-normal text-ink">選填</span></label>
        <textarea id="message" name="message" rows={5} maxLength={2000} defaultValue={v.message} placeholder="例如：請假與報銷仍使用紙本，希望改為手機簽核" className="mt-2 w-full rounded-lg border border-[#8b98b3] bg-white p-4 leading-7" />
      </div>
      <div className="absolute -left-[9999px]" aria-hidden="true"><label>網站<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      {state.error && <p role="alert" className="rounded-lg bg-[#fdf0f3] px-4 py-3 font-bold text-crimson">{state.error}</p>}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="submit" disabled={pending} className="btn btn-navy cursor-pointer disabled:opacity-60">{pending ? '送出中…' : '送出諮詢'}</button>
        <p className="text-sm">您的資料僅用於回覆本次諮詢，詳見<a href={COMPANY.privacyUrl} target="_blank" rel="noopener" className="link ml-1">隱私權說明</a>。</p>
      </div>
    </form>
  )
}
