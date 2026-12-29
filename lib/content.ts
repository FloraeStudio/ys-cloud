/* 全站內容集中在這裡，文字、數字與價格只需修改本檔。 */

/** kintone 標準版定價（未稅） */
export const KINTONE = { pricePerUser: 525, minUsers: 5, maxUsers: 200 }

/** 累計式方案的選配模組；未標價者一律依需求報價 */
export const MODULES = [
  { id: 'line', name: 'LINE 串接模組' },
  { id: 'bi', name: 'BI 視覺化報表' },
  { id: 'coach', name: '顧問陪跑導入服務' },
]

/**
 * 首頁成功案例輪播。換成客戶照片：將檔案放入 public/cases/，
 * 把該則的 image 改為 '/cases/檔名.jpg'，並刪除 stock: true（「照片為情境示意」即不再顯示）。
 */
const photo = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=85`
export const HERO_SLIDES: { name: string; topic: string; image: string; stock?: boolean; text: string }[] = [
  { name: '台灣前川', topic: '績效考核', image: photo('1581091226825-a6a2a5aee158'), stock: true, text: '全公司年度考核原本需要 2 週，導入 kintone 後 30 分鐘即可完成。' },
  { name: 'DAIWA', topic: '月報製作', image: photo('1556742049-0cfed4f6a45d'), stock: true, text: '每月製作報告原本要花半天，導入 kintone 後縮短至 10 分鐘以內。' },
  { name: '強力貿易', topic: '進出貨管理', image: photo('1586528116311-ad8dd3c8310d'), stock: true, text: '採購、訂單與庫存不再手工彙整，營業報告打開就能看到最新數字。' },
  { name: '達暉資訊', topic: '客戶與專案管理', image: photo('1552664730-d307ca884978'), stock: true, text: '上百家客戶與專案資料即時查詢，為部門省下 65% 的時間成本。' },
]

export const CLIENTS = ['TOTO', 'DAIWA', '台灣大日本印刷', '台灣前川', '強力貿易', '達暉資訊', '寶傑企業']

export type CaseItem = {
  id: string
  name: string
  topic: string
  before: string
  after: string
  metric?: { label: string; from: string; to: string; ratio: number }
  source?: { label: string; url: string }
}

/** metric.ratio：導入後相對於導入前的長度（0～1），用來畫比較長條 */
export const CASES: CaseItem[] = [
  {
    id: 'mayekawa',
    name: '台灣前川',
    topic: '績效考核與電子簽核',
    before: '60 多份 Excel 考核表須逐一合計，簽核仍仰賴紙本。',
    after: '同仁自行開發約 80 套簽核系統，外出時也能以手機完成簽核。',
    metric: { label: '全公司年度考核', from: '2 週', to: '30 分鐘', ratio: 0.02 },
    source: { label: 'iThome 報導', url: 'https://www.ithome.com.tw/pr/174590' },
  },
  {
    id: 'daiwa',
    name: 'DAIWA',
    topic: '月報製作',
    before: '以紙本與傳真共享資料，改用雲端硬碟後仍不便利。',
    after: '文件上傳後即可共享，銀行的 CSV 檔也能直接匯入。',
    metric: { label: '每月製作報告', from: '半天', to: '10 分鐘內', ratio: 0.05 },
  },
  {
    id: 'dahui',
    name: '達暉資訊',
    topic: '客戶與專案管理',
    before: '自行開發的簡易 CRM 難以維護，每次修改都耗費時間與費用。',
    after: '上百家客戶與專案資料可即時查詢，業績總圖一目瞭然。',
    metric: { label: '部門時間成本', from: '100%', to: '35%', ratio: 0.35 },
  },
  {
    id: 'toto',
    name: 'TOTO',
    topic: '售後服務',
    before: '維修與諮詢以紙本報告管理，彙整耗時，難以即時回應客戶。',
    after: '從諮詢到維修完畢統一處理，內容不齊全的報告無法儲存。',
  },
  {
    id: 'dnp',
    name: '台灣大日本印刷',
    topic: '出差與請假申請',
    before: '業務人員約占三分之二，經常外出，申請單容易延後補件。',
    after: '以手機即可申請經費與請假，依規定事前申請的情形大幅增加。',
  },
  {
    id: 'qiangli',
    name: '強力貿易',
    topic: '進出貨與營業報表',
    before: '採購、訂單與匯款資料靠手工彙整，一份報表常需半天以上。',
    after: '營業報告、客戶與庫存即時呈現，可依需求自行調整。',
  },
  {
    id: 'baojie',
    name: '寶傑企業',
    topic: '派工管理',
    before: '創業初期以紙本管理訂單，訂單增加後派工與客服趕不上。',
    after: '導入並優化派勤模組，派工效率與服務品質同步提升。',
    source: { label: 'iThome 報導', url: 'https://www.ithome.com.tw/pr/170399' },
  },
]

export const HISTORY = [
  { date: '1996.11', text: '威志企管顧問股份有限公司成立' },
  { date: '2007.05', text: '威志媒體股份有限公司成立' },
  { date: '2009.05', text: '威志市場研究股份有限公司成立，現為威志總研' },
  { date: '2011.04', text: '取得 ISO 27001 資訊安全認證' },
  { date: '2018.01', text: '與才望子簽訂合作夥伴代理商合約，開始代理 kintone' },
  { date: '2019.05', text: '威志資訊系統股份有限公司成立' },
  { date: '2019.10', text: "Y's consulting japan 股份有限公司成立" },
  { date: '2022.08', text: '威志雲端股份有限公司成立，專責台灣企業的雲端業務', key: true },
  { date: '2025', text: '總經理徐國勝獲頒臺灣首位 kintone 大使', key: true },
]

export const GROUP = [
  { name: '威志企管顧問', role: '經營諮詢與人事勞務' },
  { name: '威志媒體', role: '日文產經新聞' },
  { name: '威志總研', role: '市場與產業調查' },
  { name: '威志資訊系統', role: '在台日商的系統導入' },
  { name: '威志雲端', role: '台灣企業的雲端服務', self: true },
]

export const MEDIA = [
  { date: '2026.03.27', outlet: 'iThome', title: '台灣前川轉型成績亮眼 Cybozu kintone雲端平台功不可沒', url: 'https://www.ithome.com.tw/pr/174590' },
  { date: '2025.08.07', outlet: 'iThome', title: '威志雲端推動合作策略有成 代理kintone業績亮眼', url: 'https://www.ithome.com.tw/pr/170399' },
  { date: '2024.06.03', outlet: 'iThome', title: '威志企管顧問全力推廣 kintone雲平臺', url: 'https://ithome.com.tw/pr/163053' },
  { date: '2023.03.16', outlet: '今周刊', title: '日籍台灣女婿大推免費試用 kintone', url: 'https://www.businesstoday.com.tw/article/category/183015/post/202303160011/' },
]
