'use client'

import { X } from 'lucide-react'
import Link from 'next/link'
import { createContext, useCallback, useContext, useRef, useState } from 'react'
import { contactDefaults, contactHref, type ContactPreset } from '@/lib/contact'
import { ContactForm } from './contact-form'

const Ctx = createContext<(preset: ContactPreset) => void>(() => {})

export function ContactProvider({ children }: { children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const pressed = useRef(false)
  const [preset, setPreset] = useState<ContactPreset | null>(null)
  const [round, setRound] = useState(0) // 送出成功並關閉後，換一張新表單

  const open = useCallback((p: ContactPreset) => {
    setPreset(p)
    if (!dialog.current?.open) dialog.current?.showModal()
  }, [])
  const close = () => dialog.current?.close()

  return (
    <Ctx value={open}>
      {children}
      <dialog ref={dialog} aria-labelledby="contact-modal-title"
        onPointerDown={(e) => { pressed.current = e.target === e.currentTarget }}
        onClick={(e) => { if (pressed.current && e.target === e.currentTarget) close() }}
        className="modal m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto overscroll-contain rounded-3xl bg-white text-ink shadow-2xl">
        <div className="relative p-6 sm:p-8">
          <button type="button" onClick={close} aria-label="關閉" className="absolute top-5 right-5 z-10 flex size-9 items-center justify-center rounded-full bg-surface text-navy transition-colors hover:bg-slate-200"><X className="size-4" aria-hidden /></button>
          {preset && (
            <ContactForm key={`${contactHref(preset)}#${round}`} {...contactDefaults(preset)} titleId="contact-modal-title" onDone={() => { close(); setRound((n) => n + 1) }} />
          )}
        </div>
      </dialog>
    </Ctx>
  )
}

/** 開啟諮詢彈窗；另開分頁或未啟用 JavaScript 時則前往 /contact */
export function ContactLink({ preset = {}, onOpen, className, children }: { preset?: ContactPreset; onOpen?: () => void; className?: string; children: React.ReactNode }) {
  const open = useContext(Ctx)
  return (
    <Link href={contactHref(preset)} prefetch={false} className={className} onClick={(e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      e.preventDefault()
      onOpen?.()
      open(preset)
    }}>{children}</Link>
  )
}
