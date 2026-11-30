import { useEffect, useState } from 'react'
import { copy } from '../content/copy'
import { whatsapp } from '../content/links'
import { track } from '../lib/track'
import { WhatsAppIcon } from './WhatsAppIcon'

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('inicio')
    const contato = document.getElementById('contato')
    if (!hero || !contato) return

    const seen = { hero: true, contato: false }
    const apply = () => setVisible(!seen.hero && !seen.contato)
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === hero) seen.hero = entry.isIntersecting
        if (entry.target === contato) seen.contato = entry.isIntersecting
      }
      apply()
    })
    observer.observe(hero)
    observer.observe(contato)
    return () => observer.disconnect()
  }, [])

  if (!visible) return null

  return (
    <a
      href={whatsapp.geral}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={copy.buttons.floatingLabel}
      onClick={() =>
        track('whatsapp_click', {
          servico: 'geral',
          posicao: 'flutuante',
          botao: copy.buttons.floating,
        })
      }
      style={{ bottom: 'calc(1rem + env(safe-area-inset-bottom))' }}
      className="fixed right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-coffee text-white shadow-[0_16px_30px_-12px_rgba(127,74,34,0.9)] transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-coffee-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-navy sm:w-auto sm:gap-2.5 sm:px-5"
    >
      <WhatsAppIcon className="h-6 w-6" />
      <span className="hidden text-base font-semibold sm:inline">
        {copy.buttons.floating}
      </span>
    </a>
  )
}
