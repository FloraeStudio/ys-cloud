import Link from 'next/link'
import { HeroSlider } from '@/components/hero-slider'
import { ContactBand, Face, WindowBar } from '@/components/ui'
import { CLIENTS } from '@/lib/content'

export default function Home() {
  return (
    <>
      <section className="bg-mist bg-[radial-gradient(rgba(17,39,90,.09)_1px,transparent_1px)] bg-[size:26px_26px]">
        <div className="wrap grid items-center gap-12 py-12 lg:grid-cols-2 lg:gap-14 lg:py-20">
          <div>
            <h1 className="text-[2.6rem] leading-[1.4] font-black tracking-wide sm:text-6xl sm:leading-[1.4]">
              讓企業流程<br /><span className="marker">真正跑起來</span><br />的雲端夥伴
            </h1>
            <p className="mt-6 max-w-xl text-[17px] leading-8">
              由熟悉企業營運的顧問協助導入 kintone、LINE WORKS 與 Garoon，將散落在 Excel、紙本與聊天群組的工作集中到同一處。
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-navy">預約免費諮詢</Link>
              <Link href="/products" className="btn btn-sun">查看產品與方案</Link>
            </div>
            <Link href="/cases" className="group mt-10 grid max-w-lg gap-3" aria-label="前往實作劇場">
              <span className="flex items-end gap-3">
                <Face who="dai" size={52} />
                <span className="rounded-2xl rounded-bl-none border border-line bg-white px-5 py-3.5 text-[15px] font-bold text-navy">我只會用 Excel，也能自己做系統嗎？</span>
              </span>
              <span className="flex items-end justify-end gap-3">
                <span className="rounded-2xl rounded-br-none bg-navy px-5 py-3.5 text-[15px] font-bold text-white">可以，用拖放的就好。<span className="text-sun underline-offset-4 group-hover:underline">看實作劇場</span></span>
                <Face who="ou" size={52} />
              </span>
            </Link>
          </div>
          <HeroSlider />
        </div>
      </section>

      <section aria-label="導入企業" className="overflow-hidden border-b border-line py-9">
        <p className="mb-6 text-center text-sm font-bold">威志集團協助導入的企業</p>
        <div className="marquee">
          <div className="flex w-max">
            {[0, 1, 2, 3].map((k) => (
              <ul key={k} aria-hidden={k > 0 || undefined} className="flex shrink-0 items-center">
                {CLIENTS.map((c) => <li key={c} className="px-8 text-xl font-black whitespace-nowrap text-navy/60 sm:px-11">{c}</li>)}
              </ul>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-16 sm:py-24">
        <h2 className="h2">依工作方式，選擇適合的工具</h2>
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <Link href="/products#kintone" className="group flex flex-col rounded-2xl border-2 border-sun bg-white p-7 transition-shadow hover:shadow-xl sm:p-9 lg:col-span-7">
            <h3 className="text-4xl font-black">kintone</h3>
            <p className="mt-3 max-w-xl leading-7">不需撰寫程式，以拖放建立客戶管理、簽核、報修等業務系統，取代散落的 Excel 與紙本表單。採累計式方案，隨需求逐步擴充。</p>
            <div className="window mt-7 !shadow-none ring-1 ring-line" aria-hidden="true">
              <WindowBar>報價單管理</WindowBar>
              <div className="overflow-hidden text-[13px]">
                {[['Q-0231', '冷凍機零件', '已核准', 'bg-navy text-white'], ['Q-0232', '年度保養合約', '主管審核', 'bg-sun'], ['Q-0233', '管線更換工程', '填寫中', 'bg-mist']].map(([a, b, c, d]) => (
                  <div key={a} className="flex items-center gap-4 border-b border-line px-4 py-3 last:border-0 sm:gap-8">
                    <span className="font-semibold tabular-nums">{a}</span><span className="flex-1">{b}</span><span className={`w-20 rounded py-1 text-center text-xs font-bold ${d}`}>{c}</span>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-auto pt-7"><span className="link group-hover:decoration-4">試算方案費用</span></p>
          </Link>
          <div className="grid gap-6 lg:col-span-5">
            <Link href="/products#lineworks" className="group rounded-2xl border border-line p-7 transition-shadow hover:shadow-xl">
              <h3 className="text-2xl font-black">LINE WORKS</h3>
              <p className="mt-3 leading-7">沿用熟悉的 LINE 操作方式，公務與私人訊息分開，並可確認公告與訊息的已讀名單。</p>
              <div className="mt-5 flex items-end justify-between gap-3" aria-hidden="true">
                <span className="rounded-2xl rounded-bl-none bg-mist px-4 py-2.5 text-sm font-bold text-navy">今日促銷價已更新</span>
                <span className="text-xs font-bold text-ink">已讀 15</span>
              </div>
            </Link>
            <Link href="/products#garoon" className="group rounded-2xl border border-line p-7 transition-shadow hover:shadow-xl">
              <h3 className="text-2xl font-black">Garoon</h3>
              <p className="mt-3 leading-7">行程、公告、檔案與申請批准集中在一個企業入口，跨部門協作不必來回詢問。</p>
              <div className="mt-5 grid grid-cols-5 gap-1.5 text-center text-xs font-bold text-navy" aria-hidden="true">
                {['一', '二', '三', '四', '五'].map((d, i) => <span key={d} className="rounded-md bg-mist pt-1.5 pb-2">{d}<span className={`mx-1.5 mt-1.5 block h-2 rounded-sm ${['bg-sun', 'bg-navy', 'bg-line', 'bg-navy', 'bg-crimson'][i]}`} /></span>)}
              </div>
            </Link>
          </div>
        </div>
        <p className="mt-6">另提供<Link href="/products#hr" className="link mx-1">人事評價雲端系統</Link>的規劃與導入。</p>
      </section>

      <section className="deep on-dark">
        <div className="wrap grid gap-12 py-16 sm:py-24 lg:grid-cols-[1fr_1.15fr] lg:items-center">
          <div>
            <h2 className="h2">懂系統，更懂企業營運</h2>
            <p className="mt-5 leading-8">威志集團自 1996 年起深耕台日企業管理顧問。導入前先釐清問題，導入後持續調整，讓系統隨企業一起成長。</p>
            <Link href="/about" className="btn btn-sun mt-8">認識威志雲端</Link>
          </div>
          <dl className="grid gap-px overflow-hidden rounded-2xl bg-white/20 sm:grid-cols-2">
            {[['臺灣首位', '總經理徐國勝獲頒 kintone 大使'], ['500 家以上', '威志集團服務的在台日商'], ['7 天 × 12 小時', '導入初期的技術支援'], ['2018 年起', '集團內部自行使用 kintone']].map(([a, b]) => (
              <div key={a} className="flex flex-col-reverse justify-end bg-navy p-6 sm:p-8"><dt className="mt-2 text-[15px]">{b}</dt><dd className="text-2xl font-black text-sun sm:text-3xl">{a}</dd></div>
            ))}
          </dl>
        </div>
      </section>
      <ContactBand />
    </>
  )
}
