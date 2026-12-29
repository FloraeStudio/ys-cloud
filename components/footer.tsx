import Link from 'next/link'
import { COMPANY, NAV } from '@/lib/site'

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy text-white">
      <div className="wrap py-12">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-lg font-black">威志雲端 Y&#39;s Cloud</p>
            <p className="mt-1 text-xs text-slate-300">Y&#39;s Consulting Group｜企業雲端協作與數位轉型陪跑顧問</p>
            <p className="mt-3 text-xs leading-6 text-slate-300"><a href={COMPANY.telHref} className="hover:text-kintone">{COMPANY.tel}</a><br className="sm:hidden" /><span className="mx-2 hidden text-white/30 sm:inline">|</span>{COMPANY.address}</p>
          </div>
          <nav aria-label="頁尾導覽" className="flex flex-wrap items-center gap-5 text-xs font-bold text-slate-300 sm:text-sm">
            {NAV.map((n) => <Link key={n.href} href={n.href} className="transition-colors hover:text-kintone">{n.label}</Link>)}
          </nav>
        </div>
        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <span>© 2026 {COMPANY.legalName}</span>
          <a href={COMPANY.privacyUrl} target="_blank" rel="noopener" className="hover:text-kintone">隱私權說明</a>
        </div>
      </div>
    </footer>
  )
}
