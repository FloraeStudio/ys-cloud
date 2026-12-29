'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { NAV, SITE_NAME } from '@/lib/site'

export function Header() {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <div className="wrap flex h-16 items-center justify-between gap-6 lg:h-20">
        <Link href="/" className="flex shrink-0 items-center gap-3" onClick={() => setOpen(false)}>
          <img src="/logo-mark.svg" alt="" width={45} height={50} className="h-11 w-auto lg:h-[52px]" />
          <span className="leading-tight">
            <span className="block text-lg font-black tracking-wide text-navy lg:text-xl">{SITE_NAME}</span>
            <span className="block text-[11px] font-semibold text-ink">Y&#39;s Consulting Group</span>
          </span>
        </Link>
        <nav aria-label="主要導覽" className="hidden items-center gap-9 lg:flex">
          {NAV.map((n) => {
            const on = path === n.href
            return (
              <Link key={n.href} href={n.href} aria-current={on ? 'page' : undefined}
                className={`border-b-[3px] py-1.5 text-[15px] font-bold text-navy transition-colors ${on ? 'border-sun' : 'border-transparent hover:border-line'}`}>
                {n.label}
              </Link>
            )
          })}
          <Link href="/contact" className="btn btn-navy min-h-11 px-6">預約免費諮詢</Link>
        </nav>
        <button type="button" className="-mr-2 p-3 text-navy lg:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? '關閉選單' : '開啟選單'} onClick={() => setOpen(!open)}>
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
            <path d={open ? 'M5 5l14 14M19 5L5 19' : 'M3 6h18M3 12h18M3 18h18'} />
          </svg>
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="行動版導覽" className="absolute inset-x-0 border-t border-line bg-white px-5 pb-6 shadow-xl lg:hidden">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} aria-current={path === n.href ? 'page' : undefined} className="block border-b border-line py-4 font-bold text-navy aria-[current]:text-crimson">
              {n.label}
            </Link>
          ))}
          <Link href="/contact" onClick={() => setOpen(false)} className="btn btn-navy mt-5 w-full">預約免費諮詢</Link>
        </nav>
      )}
    </header>
  )
}
