'use client'

import { useState, type FormEvent } from 'react'
import { ArrowRight } from 'lucide-react'
import { SITE } from '@/lib/site-data'

export function InquiryForm({
  defaultProduct = '',
  variant = 'light',
}: {
  defaultProduct?: string
  variant?: 'light' | 'dark'
}) {
  const [sent, setSent] = useState(false)

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = data.get('name')
    const phone = data.get('phone')
    const product = data.get('product')
    const message = data.get('message')
    const text = `New enquiry — Prime Doors%0A%0AName: ${name}%0APhone: ${phone}%0AInterest: ${product}%0AMessage: ${message}`
    window.open(`https://wa.me/${SITE.whatsapp}?text=${text}`, '_blank')
    setSent(true)
  }

  const dark = variant === 'dark'
  const fieldBase =
    'w-full border-0 border-b bg-transparent px-0 py-3 text-sm outline-none transition-colors focus:border-accent placeholder:text-current/50'
  const border = dark ? 'border-background/25 text-background' : 'border-border text-foreground'

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <input name="name" required placeholder="Your name" className={`${fieldBase} ${border}`} />
        <input name="phone" required placeholder="Phone number" className={`${fieldBase} ${border}`} />
      </div>
      <input
        name="product"
        defaultValue={defaultProduct}
        placeholder="Product of interest (e.g. Luxury Main Door)"
        className={`${fieldBase} ${border}`}
      />
      <textarea
        name="message"
        rows={3}
        placeholder="Tell us about your project"
        className={`${fieldBase} ${border} resize-none`}
      />
      <button
        type="submit"
        className="group inline-flex w-fit items-center gap-3 bg-accent px-7 py-3.5 text-[11px] uppercase tracking-wide-luxury text-accent-foreground transition-transform hover:scale-[1.02]"
      >
        {sent ? 'Opening WhatsApp…' : 'Send Enquiry'}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </button>
      <p className={`text-[11px] ${dark ? 'text-background/50' : 'text-muted-foreground'}`}>
        Your enquiry will be sent directly to our team via WhatsApp for the quickest response.
      </p>
    </form>
  )
}
