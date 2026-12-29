'use client'

import { ArrowRight, Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { ContactLink } from './contact-modal'
import { NAV, SITE_NAME, SITE_NAME_EN } from '@/lib/site'

export function Header() {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/85 shadow-xs backdrop-blur-md" onKeyDown={(e) => e.key === 'Escape' && close()}>
      <div className="wrap flex h-16 items-center justify-between gap-4 sm:h-20 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Link href="/" onClick={close} className="group flex shrink-0 items-center gap-3 sm:gap-3.5 lg:justify-self-start">
          <img src="/logo-mark.svg" alt="" width={43} height={48} className="h-10 w-auto sm:h-12" />
          <span className="h-7 w-px bg-slate-300 sm:h-8" aria-hidden="true" />
          <span>
            <span className="block text-lg leading-none font-black tracking-[0.08em] text-navy transition-colors group-hover:text-crimson sm:text-xl">{SITE_NAME}</span>
            <span className="mt-1.5 block text-[11px] leading-none font-bold tracking-[0.25em] text-slate-500 sm:text-[12.5px]">{SITE_NAME_EN}</span>
          </span>
        </Link>

        <nav aria-label="主要導覽" className="hidden items-center gap-1 rounded-full border border-slate-200 bg-surface p-1.5 lg:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={path === n.href ? 'page' : undefined}
              className={`rounded-full px-4 py-2 text-sm transition-all ${path === n.href ? 'bg-navy font-extrabold text-white shadow-xs' : 'font-bold text-slate-600 hover:text-navy'}`}>{n.label}</Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 lg:justify-self-end">
          <ContactLink className="btn btn-navy !hidden !px-5 !py-2.5 !shadow-none sm:!inline-flex">預約免費諮詢<ArrowRight className="size-4" aria-hidden /></ContactLink>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? '關閉選單' : '開啟選單'} className="rounded-xl border border-slate-200 bg-surface p-2.5 text-navy transition-colors hover:bg-slate-100 lg:hidden">
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="行動版導覽" className="absolute inset-x-0 space-y-1.5 border-t border-slate-200 bg-white px-4 pt-3 pb-5 shadow-lg lg:hidden">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={close} aria-current={path === n.href ? 'page' : undefined}
              className={`block rounded-xl px-4 py-3 text-sm ${path === n.href ? 'border-l-4 border-kintone bg-kintone-soft font-extrabold text-navy' : 'font-bold text-slate-600 hover:bg-surface'}`}>{n.label}</Link>
          ))}
          <ContactLink onOpen={close} className="btn btn-navy mt-2 w-full !rounded-xl">預約免費諮詢</ContactLink>
        </nav>
      )}
    </header>
  )
}
