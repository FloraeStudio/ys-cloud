import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="wrap py-28 text-center">
      <h1 className="h2">找不到此頁面</h1>
      <p className="mt-4">網址可能已變更，請由首頁重新瀏覽。</p>
      <Link href="/" className="btn btn-navy mt-8">返回首頁</Link>
    </section>
  )
}
