import { useEffect, useState } from 'react'
import { copy } from '../content/copy'
import { whatsapp } from '../content/links'
import { WhatsAppButton } from './WhatsAppButton'
import { Wordmark } from './Wordmark'

const links = [
  { href: '#servicos', label: copy.nav.servicos },
  { href: '#trajetoria', label: copy.nav.sobre },
  { href: '#palestras', label: copy.nav.palestras },
  { href: '#contato', label: copy.nav.contato },
] as const

export function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white ${scrolled ? 'border-b border-navy/10' : 'border-b border-transparent'}`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3 md:px-8">
        <Wordmark variant="light" hideDescriptorBelow400 />
        <div className="flex items-center gap-6">
          <nav aria-label="Seções" className="hidden lg:block">
            <ul className="flex items-center gap-6">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-11 items-center text-sm font-semibold text-graphite hover:text-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-navy"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <WhatsAppButton
            href={whatsapp.geral}
            servico="geral"
            posicao="header"
            botao={copy.buttons.header}
            className="w-auto px-3.5 text-sm whitespace-nowrap sm:px-5 sm:text-base"
          >
            {copy.buttons.header}
          </WhatsAppButton>
        </div>
      </div>
    </header>
  )
}
