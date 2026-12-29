'use client'

import { ArrowRight, Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { ContactLink } from './contact-modal'
import { NAV, SITE_NAME } from '@/lib/site'

export function Header() {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  const isOn = (href: string) => path === href || (href !== '/' && path.startsWith(`${href}/`))
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/85 shadow-xs backdrop-blur-md" onKeyDown={(e) => e.key === 'Escape' && close()}>
      <div className="wrap flex h-16 items-center justify-between gap-4 sm:h-20 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Link href="/" onClick={close} className="group flex shrink-0 items-center gap-3 lg:justify-self-start">
          <img src="/logo-tile.svg" alt="" width={44} height={44} className="size-10 rounded-xl shadow-navy sm:size-11" />
          <span className="leading-tight">
            <span className="block text-sm font-black text-navy transition-colors group-hover:text-crimson sm:text-base">{SITE_NAME}</span>
            <span className="block text-[10px] font-bold tracking-wider text-slate-500 sm:text-[11px]">Y&#39;s Consulting Group</span>
          </span>
        </Link>

        <nav aria-label="主要導覽" className="hidden items-center gap-1 rounded-full border border-slate-200 bg-surface p-1.5 lg:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={isOn(n.href) ? 'page' : undefined}
              className={`rounded-full px-4 py-2 text-sm transition-all ${isOn(n.href) ? 'bg-navy font-extrabold text-white shadow-xs' : 'font-bold text-slate-600 hover:text-navy'}`}>{n.label}</Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 lg:justify-self-end">
          <ContactLink className="btn btn-navy !hidden !px-5 !py-2.5 sm:!inline-flex">預約免費諮詢<ArrowRight className="size-4" aria-hidden /></ContactLink>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? '關閉選單' : '開啟選單'} className="rounded-xl border border-slate-200 bg-surface p-2.5 text-navy transition-colors hover:bg-slate-100 lg:hidden">
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="行動版導覽" className="absolute inset-x-0 space-y-1.5 border-t border-slate-200 bg-white px-4 pt-3 pb-5 shadow-lg lg:hidden">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={close} aria-current={isOn(n.href) ? 'page' : undefined}
              className={`block rounded-xl px-4 py-3 text-sm ${isOn(n.href) ? 'border-l-4 border-kintone bg-kintone-soft font-extrabold text-navy' : 'font-bold text-slate-600 hover:bg-surface'}`}>{n.label}</Link>
          ))}
          <ContactLink onOpen={close} className="btn btn-navy mt-2 w-full !rounded-xl">預約免費諮詢</ContactLink>
        </nav>
      )}
    </header>
  )
}
