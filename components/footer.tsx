import Link from 'next/link'
import { COMPANY, NAV, SITE_NAME } from '@/lib/site'

export function Footer() {
  return (
    <footer className="bg-navy-dark text-[#c3cfe6]">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <img src="/logo-mark-white.svg" alt="" width={40} height={45} className="h-11 w-auto" />
            <p className="text-xl font-black tracking-wide text-white">{SITE_NAME}</p>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-7">威志集團（Y&#39;s Consulting Group）旗下，專責台灣企業的雲端服務。</p>
        </div>
        <nav aria-label="頁尾導覽" className="grid content-start gap-1 text-sm">
          {NAV.map((n) => <Link key={n.href} href={n.href} className="w-fit py-1.5 hover:text-white">{n.label}</Link>)}
        </nav>
        <address className="grid content-start gap-1 text-sm not-italic">
          <span className="py-1.5">{COMPANY.legalName}</span>
          <a href={COMPANY.telHref} className="w-fit py-1.5 hover:text-white">{COMPANY.tel}</a>
          <span className="py-1.5">{COMPANY.address}</span>
          <a href={COMPANY.groupUrl} target="_blank" rel="noopener" className="w-fit py-1.5 hover:text-white">威志集團網站</a>
          <a href={COMPANY.privacyUrl} target="_blank" rel="noopener" className="w-fit py-1.5 hover:text-white">隱私權說明</a>
        </address>
      </div>
      <div className="wrap"><p className="border-t border-white/10 py-6 text-xs">© 2026 {COMPANY.legalName}</p></div>
    </footer>
  )
}
