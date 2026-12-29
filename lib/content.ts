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
  { name: '台灣大日本印刷', topic: '費用與差勤申請', image: photo('1497366216548-37526070297c'), stock: true, text: '費用結算表準時提交率從 60%～70% 提升到接近 100%，每月結算縮短 2 天。' },
  { name: '銓智科技有限公司', topic: '系統整合', image: '/cases/islandtek.jpg', text: '以 kintone 整合 CRM、工程、進銷存、庫存與行政表單五大系統，台灣、崑山與泰國共用同一份資料。' },
  { name: 'DAIWA', topic: '車輛管理', image: photo('1504307651254-35680f356dfd'), stock: true, text: '每月車輛成本報告原本要花半天，導入 kintone 後縮短至 10 分鐘以內。' },
  { name: '強力貿易', topic: '進出貨管理', image: photo('1586528116311-ad8dd3c8310d'), stock: true, text: '採購、訂單與庫存不再手工彙整，營業報告打開就能看到最新數字。' },
  { name: '達暉資訊', topic: '客戶與專案管理', image: photo('1552664730-d307ca884978'), stock: true, text: '上百家客戶與專案資料即時查詢，為部門省下 65% 的時間成本。' },
]

export const CLIENTS = ['TOTO', 'DAIWA', '台灣大日本印刷', '台灣前川', '強力貿易', '達暉資訊', '寶傑企業']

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
