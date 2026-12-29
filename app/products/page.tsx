import type { Metadata } from 'next'
import Link from 'next/link'
import { Calculator } from '@/components/calculator'
import { SectionNav } from '@/components/section-nav'
import { ContactBand, WindowBar } from '@/components/ui'

export const metadata: Metadata = { title: '產品與方案', description: 'kintone 標準版每人每月 NT$525（未稅），最少 5 人。另提供 LINE WORKS、Garoon 與人事評價雲端系統導入服務。' }

const items = [{ id: 'kintone', label: 'kintone' }, { id: 'lineworks', label: 'LINE WORKS' }, { id: 'garoon', label: 'Garoon' }, { id: 'hr', label: '人事評價' }]
const sec = 'scroll-mt-32 lg:scroll-mt-36'

function Product({ id, name, lead, points, price, cta, flip, children }: { id: string; name: string; lead: string; points: string[]; price?: string; cta: string; flip?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} className={`${sec} ${flip ? 'bg-mist' : ''}`}>
      <div className="wrap grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-20">
        <div className={flip ? 'lg:order-2' : ''}>
          <h2 className="text-4xl font-black sm:text-5xl">{name}</h2>
          <p className="mt-5 text-[17px] leading-8">{lead}</p>
          <ul className="mt-6 grid gap-3">
            {points.map((p) => <li key={p} className="flex gap-3 leading-7"><span className="mt-2 size-3 shrink-0 bg-sun" aria-hidden="true" />{p}</li>)}
          </ul>
          {price && <p className="mt-7 border-l-4 border-navy pl-4 font-bold text-navy">{price}</p>}
          <Link href={`/contact?product=${id}`} className="btn btn-navy mt-8">{cta}</Link>
        </div>
        <div aria-hidden="true">{children}</div>
      </div>
    </section>
  )
}

export default function Products() {
  return (
    <>
      <h1 className="sr-only">產品與方案</h1>
      <SectionNav items={items} label="產品" />
      <section id="kintone" className={`deep on-dark ${sec}`}>
        <div className="wrap grid gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div className="lg:pt-6">
            <h2 className="text-5xl font-black sm:text-6xl">kintone</h2>
            <p className="mt-5 text-2xl leading-relaxed font-bold text-sun">不寫程式，也能做出公司需要的系統</p>
            <p className="mt-5 leading-8">以拖放欄位建立應用程式，資料、討論與簽核都留在同一筆紀錄。全球已有超過 38,000 家企業導入。</p>
            <ul className="mt-8 grid gap-px overflow-hidden rounded-xl bg-white/20 sm:grid-cols-2">
              {[['業務', '客戶、報價與專案進度'], ['客服', '諮詢與維修紀錄'], ['採購', '請購、訂單與庫存'], ['人事總務', '請假、出差與費用申請'], ['管理階層', '業績與進度圖表'], ['資訊', '設備管理與系統串接']].map(([a, b]) => (
                <li key={a} className="bg-navy p-5"><strong className="block text-lg text-white">{a}</strong><span className="text-[15px]">{b}</span></li>
              ))}
            </ul>
            <p className="mt-6 leading-7">提供 100 種以上的應用程式範本，手機與電腦皆可使用。</p>
          </div>
          <Calculator />
        </div>
      </section>

      <Product id="lineworks" name="LINE WORKS" lead="介面與 LINE 相近，同仁不需重新學習，公司則能統一管理帳號與訊息。" points={['查看訊息的已讀與未讀名單', '經管理員允許後，可與客戶的 LINE 直接聯繫', '訊息、行事曆、公告與雲端硬碟集中在一個 App']} cta="洽詢 LINE WORKS">
        <div className="mx-auto max-w-sm rounded-[2rem] bg-navy p-3 shadow-2xl">
          <div className="overflow-hidden rounded-[1.4rem] bg-mist text-[15px]">
            <p className="bg-white px-5 py-4 font-black text-navy">門市營運群組 <span className="font-semibold text-ink">16</span></p>
            <div className="grid gap-4 px-4 py-6">
              <p className="w-fit max-w-[80%] rounded-2xl rounded-tl-none bg-white px-4 py-3">明日起適用新的活動價格，請各店更新標示。</p>
              <p className="flex items-end justify-end gap-2"><span className="text-xs">已讀 15</span><span className="rounded-2xl rounded-tr-none bg-sun px-4 py-3 font-bold text-navy">信義店已更新</span></p>
              <div className="rounded-xl bg-white p-4"><p className="font-bold text-navy">已讀 15　<span className="text-crimson">未讀 1</span></p><p className="mt-3 h-2 rounded-full bg-line"><span className="block h-full w-[94%] rounded-full bg-navy" /></p></div>
            </div>
          </div>
        </div>
      </Product>

      <Product flip id="garoon" name="Garoon" lead="將行程、公告、檔案與申請批准整合在同一個企業入口，適合部門較多、需要統一資訊的組織。" points={['跨部門查看行程並預約會議室', '全公司公告與檔案集中保存', '申請批准流程電子化', '支援中文、英文與日文']} price="每人每年 NT$4,560（未稅），最少 10 人" cta="洽詢 Garoon">
        <div className="window"><WindowBar>行程</WindowBar>
          <div className="grid grid-cols-[3.500rem_repeat(5,1fr)] text-center text-xs font-bold sm:text-sm">
            {['', '一', '二', '三', '四', '五'].map((d, i) => <span key={i} className="border-b border-line py-3">{d}</span>)}
            {[['業務', 1, 0, 2, 0, 1], ['工程', 0, 3, 3, 0, 0], ['管理', 2, 0, 0, 1, 0], ['總經理', 0, 1, 0, 2, 3]].map(([n, ...c]) => [
              <span key={n} className="border-b border-line py-5">{n}</span>,
              ...c.map((v, i) => <span key={`${n}${i}`} className="border-b border-l border-line p-1.5">{v !== 0 && <span className={`grid h-full place-items-center rounded-md ${['', 'bg-navy text-white', 'bg-sun', 'bg-[#C9D5EC]'][v as number]}`}>{['', '會議', '拜訪', '現場'][v as number]}</span>}</span>),
            ])}
          </div>
        </div>
      </Product>

      <Product id="hr" name="人事評價雲端系統" lead="從人事制度規劃、建立到實際運用，提供一站式服務，讓評價標準清楚、過程有紀錄。" points={['評價表分發與多人同時評價', '支援絕對評價、相對評價與目標管理（MBO）', '已導入 200 家以上企業']} cta="洽詢人事評價系統">
        <div className="window"><WindowBar>評價表</WindowBar>
          <div className="grid gap-6 p-6 sm:p-8">
            {[['目標達成', 4], ['專業能力', 5], ['團隊合作', 4], ['改善提案', 3]].map(([n, v]) => (
              <div key={n} className="flex items-center justify-between gap-4 font-bold"><span>{n}</span><span className="flex gap-1.5">{[1, 2, 3, 4, 5].map((k) => <span key={k} className={`h-7 w-7 rounded sm:w-11 ${k <= (v as number) ? 'bg-navy' : 'bg-line'}`} />)}</span></div>
            ))}
          </div>
        </div>
      </Product>
      <ContactBand title="先與顧問討論適合的工具" />
    </>
  )
}
