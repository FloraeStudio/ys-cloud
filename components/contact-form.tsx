'use client'

import { Check } from 'lucide-react'
import Link from 'next/link'
import { useActionState, useId } from 'react'
import { sendContact, type ContactState } from '@/app/contact/actions'
import { CONTACT_PRODUCTS } from '@/lib/contact'

const label = 'mb-1 block text-xs font-bold text-navy'
const box = 'w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base text-navy focus:border-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-kintone aria-invalid:border-crimson sm:text-sm'

/** onDone：在彈窗中使用時，送出成功後關閉彈窗 */
export function ContactForm({ product, message, titleId, onDone }: { product: string; message: string; titleId?: string; onDone?: () => void }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendContact, {})
  const uid = useId()
  const Title = onDone ? 'h2' : 'h1'

  if (state.ok)
    return (
      <div role="status" className="py-6 text-center">
        <span className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-kintone-soft text-navy"><Check className="size-7" aria-hidden /></span>
        <Title id={titleId} className="text-2xl font-black">已收到您的諮詢預約！</Title>
        <p className="mt-2 text-sm text-slate-600">感謝您的聯繫，威志雲端顧問團隊將儘快與您接洽。</p>
        {onDone
          ? <button type="button" onClick={onDone} className="btn btn-navy mt-6 !py-2.5">返回頁面</button>
          : <Link href="/" className="btn btn-navy mt-6 !py-2.5">返回首頁</Link>}
      </div>
    )

  const v = state.fields ?? { product, message }
  const input = (name: string, text: string, type: string, auto: string, err: string) => {
    const bad = state.invalid?.includes(name)
    return (
      <div>
        <label htmlFor={uid + name} className={label}>{text} *</label>
        <input id={uid + name} name={name} type={type} autoComplete={auto} required defaultValue={v[name]} aria-invalid={bad || undefined} aria-describedby={bad ? `${uid}${name}-err` : undefined} className={box} />
        {bad && <p id={`${uid}${name}-err`} className="mt-1 text-xs font-bold text-crimson">{err}</p>}
      </div>
    )
  }

  return (
    <>
      <span className="mb-2 inline-block rounded-full bg-kintone-soft px-3 py-1 text-xs font-extrabold text-navy">免費試用一個月</span>
      <Title id={titleId} className="text-2xl font-black">預約威志雲端顧問諮詢</Title>
      <form action={action} key={JSON.stringify(state.fields ?? '')} className="relative mt-5 space-y-4">
        <div className="grid gap-3.5 sm:grid-cols-2">
          {input('name', '您的姓名', 'text', 'name', '請填寫姓名')}
          {input('company', '公司名稱', 'text', 'organization', '請填寫公司名稱')}
        </div>
        {input('email', '企業信箱', 'email', 'email', '請輸入正確的信箱')}
        <fieldset>
          <legend className="mb-1 text-xs font-bold text-navy">感興趣的產品（可複選）</legend>
          <div className="flex flex-wrap gap-x-4 text-xs font-bold text-navy">
            {CONTACT_PRODUCTS.map((p) => (
              <label key={p.id} className="inline-flex cursor-pointer items-center gap-1.5 py-1.5">
                <input type="checkbox" name="product" value={p.name} defaultChecked={v.product.split('、').includes(p.name)} className="size-4 accent-navy" />{p.name}
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <label htmlFor={uid + 'message'} className={label}>目前流程痛點或備註</label>
          <textarea id={uid + 'message'} name="message" rows={3} maxLength={2000} defaultValue={v.message} className={`${box} block`} />
        </div>
        <div className="sr-only" aria-hidden="true"><label>網站<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        {state.error && <p role="alert" className="rounded-xl bg-crimson-soft px-4 py-3 text-sm font-bold text-crimson">{state.error}</p>}
        <button type="submit" disabled={pending} className="btn btn-sun w-full !rounded-xl disabled:opacity-60">{pending ? '送出中…' : '送出諮詢預約'}</button>
        <p className="text-center text-[11px] text-slate-500">您的資料僅用於回覆本次諮詢，詳見<a href="/privacy-policy" target="_blank" className="ml-0.5 underline hover:text-navy">隱私權說明</a></p>
      </form>
    </>
  )
}
