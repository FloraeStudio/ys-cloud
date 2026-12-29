'use client'

import { useEffect, useState } from 'react'

/** 一頁式導覽：點擊跳至段落，捲動時標示目前位置 */
export function SectionNav({ items, label }: { items: { id: string; label: string }[]; label: string }) {
  const [active, setActive] = useState(items[0].id)
  useEffect(() => {
    const update = () => {
      const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 4
      const passed = items.filter((i) => (document.getElementById(i.id)?.getBoundingClientRect().top ?? 1e9) <= 200)
      setActive(end ? items[items.length - 1].id : (passed.at(-1) ?? items[0]).id)
    }
    update()
    addEventListener('scroll', update, { passive: true })
    return () => removeEventListener('scroll', update)
  }, [items])
  return (
    <nav aria-label={label} className="sticky top-16 z-30 border-b border-line bg-white lg:top-20">
      <div className="wrap no-bar flex gap-6 overflow-x-auto sm:gap-10">
        {items.map((i) => (
          <a key={i.id} href={`#${i.id}`} aria-current={active === i.id ? 'location' : undefined}
            className={`border-b-[3px] py-4 text-[15px] font-bold whitespace-nowrap ${active === i.id ? 'border-crimson text-navy' : 'border-transparent text-ink hover:text-navy'}`}>{i.label}</a>
        ))}
      </div>
    </nav>
  )
}
