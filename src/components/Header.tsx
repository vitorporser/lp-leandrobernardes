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
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-200 ${
        scrolled
          ? 'border-navy/10 bg-white/95 shadow-[0_8px_24px_-20px_rgba(20,40,75,0.45)]'
          : 'border-transparent bg-white/90'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-3.5 md:px-8 md:py-4">
        <Wordmark variant="light" hideDescriptorBelow400 />
        <div className="flex items-center gap-8">
          <nav aria-label="Seções" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group relative inline-flex min-h-11 items-center text-[15px] font-semibold text-graphite/80 transition-colors hover:text-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-navy"
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 bg-caramel transition-transform duration-200 group-hover:scale-x-100"
                    />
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
            className="w-auto px-4 py-2.5 text-sm whitespace-nowrap shadow-none hover:shadow-none sm:px-5 sm:text-[15px]"
          >
            {copy.buttons.header}
          </WhatsAppButton>
        </div>
      </div>
    </header>
  )
}
