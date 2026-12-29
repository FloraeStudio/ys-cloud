'use server'

import { headers } from 'next/headers'

export type ContactState = { ok?: boolean; error?: string; fields?: Record<string, string>; invalid?: string[] }

// 同一執行個體內的簡易限流；正式上線前建議改用共用儲存空間或 Vercel Firewall
const hits = new Map<string, number[]>()
const LIMITS: Record<string, number> = { name: 50, company: 100, email: 200, tel: 30, product: 100, message: 2000 }
const FAIL = '目前無法送出，請來電 02-2381-9711，由專人為您服務。'

export async function sendContact(_: ContactState, form: FormData): Promise<ContactState> {
  const fields = Object.fromEntries(Object.entries(LIMITS).map(([k, max]) => [k, String(form.get(k) ?? '').trim().slice(0, max)]))
  if (form.get('website')) return { ok: true } // 機器人陷阱欄位

  const invalid = ['name', 'company'].filter((k) => !fields[k])
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(fields.email)) invalid.push('email')
  if (invalid.length) return { fields, invalid, error: '請確認標示的欄位。' }

  const ip = (await headers()).get('x-forwarded-for')?.split(',')[0].trim() ?? 'local'
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000)
  if (recent.length >= 5) return { fields, error: '送出次數過多，請於一小時後再試，或來電 02-2381-9711。' }
  if (hits.size > 5000) hits.clear()
  hits.set(ip, [...recent, now])

  const { RESEND_API_KEY, CONTACT_EMAIL, MAIL_FROM } = process.env
  if (!RESEND_API_KEY || !CONTACT_EMAIL) {
    console.error('contact: RESEND_API_KEY 或 CONTACT_EMAIL 未設定')
    return { fields, error: FAIL }
  }
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: MAIL_FROM || '威志雲端網站 <onboarding@resend.dev>',
        to: CONTACT_EMAIL.split(',').map((s) => s.trim()),
        reply_to: fields.email,
        subject: `【網站諮詢】${fields.company.replace(/[\r\n]+/g, ' ')}`,
        text: `姓名：${fields.name}\n公司：${fields.company}\nEmail：${fields.email}\n電話：${fields.tel || '未填'}\n產品：${fields.product || '未選'}\n\n${fields.message || '（未填寫需求說明）'}`,
      }),
      signal: AbortSignal.timeout(10_000),
    })
    if (!res.ok) { console.error('contact: Resend', res.status); return { fields, error: FAIL } }
    return { ok: true }
  } catch (e) {
    console.error('contact:', e instanceof Error ? e.name : 'error')
    return { fields, error: FAIL }
  }
}
