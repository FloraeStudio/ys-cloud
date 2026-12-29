import Link from 'next/link'
import { COMPANY } from '@/lib/site'

export function PageHead({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="deep on-dark">
      <div className="wrap py-14 sm:py-20">
        <h1 className="text-4xl leading-tight font-black sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-[17px] leading-8">{children}</p>
      </div>
    </section>
  )
}

export function ContactBand({ title = '從最花時間的流程開始' }: { title?: string }) {
  return (
    <section className="bg-sun">
      <div className="wrap flex flex-col gap-7 py-14 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="h2">{title}</h2>
          <p className="mt-3 text-navy">由顧問協助釐清需求，並可申請 kintone 免費試用。</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
          <Link href="/contact" className="btn btn-navy">預約免費諮詢</Link>
          <a href={COMPANY.telHref} className="text-xl font-black text-navy">{COMPANY.tel}</a>
        </div>
      </div>
    </section>
  )
}

/** 實作劇場人物 */
export function Face({ who, size = 56 }: { who: 'dai' | 'ou'; size?: number }) {
  const dai = who === 'dai'
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" role="img" aria-label={dai ? '戴總' : '歐昌沛'} className="shrink-0">
      <clipPath id={`c-${who}`}><circle cx="40" cy="40" r="40" /></clipPath>
      <g clipPath={`url(#c-${who})`}>
        <rect width="80" height="80" fill={dai ? '#FFD95C' : '#BFD0F0'} />
        <path d="M8 84c0-18 13-25 32-25s32 7 32 25z" fill={dai ? '#11275A' : '#fff'} />
        {dai ? (
          <><path d="M31 58l9 11 9-11v-4H31z" fill="#fff" /><path d="M37.500 65h5l2 17h-9z" fill="#B31B42" /></>
        ) : (
          <><path d="M30 60q10 9 20 0" fill="none" stroke="#11275A" strokeWidth="3" /><path d="M22 66v16M58 66v16" stroke="#11275A" strokeWidth="3" /></>
        )}
        <path d="M34 46h12v13q-6 6-12 0z" fill="#EDB98F" />
        <ellipse cx="40" cy="36" rx="15" ry="18" fill="#F8CDA6" />
        {dai ? (
          <path d="M24 34c-2-14 5-21 17-21s17 8 15 21c-2-7-5-10-9-11-8 1-15 0-19 3-2 2-3 4-4 8z" fill="#1c1f2b" />
        ) : (
          <path d="M23 38c-4-18 4-27 17-27 14 0 21 9 17 27-1-6-3-10-6-13-3 3-14 4-20 0-5 3-7 7-8 13z" fill="#5a3a28" />
        )}
        <circle cx="34" cy="37" r="1.900" fill="#1c1f2b" /><circle cx="46" cy="37" r="1.900" fill="#1c1f2b" />
        {!dai && <g fill="none" stroke="#11275A" strokeWidth="1.800"><circle cx="33.500" cy="37" r="5.500" /><circle cx="46.500" cy="37" r="5.500" /><path d="M39 37h2" /></g>}
        <path d="M35 45.500q5 4 10 0" fill="none" stroke="#9c5a3c" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  )
}

export function WindowBar({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 bg-sun px-4 py-2 text-xs font-bold text-navy">
      <span className="size-2 rounded-full bg-navy" />{children}
    </div>
  )
}
