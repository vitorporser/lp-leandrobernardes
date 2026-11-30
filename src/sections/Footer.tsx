import { Instagram, Linkedin } from 'lucide-react'
import { Wordmark } from '../components/Wordmark'
import { copy } from '../content/copy'
import { social } from '../content/links'
import { track } from '../lib/track'

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-deep pb-24 text-white">
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-8">
        <Wordmark variant="dark" />
        <p className="mt-6 max-w-xl text-base leading-[1.6] text-white md:text-lg">
          {copy.footer.text}
        </p>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <a
              href={social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('social_click', { rede: 'linkedin', posicao: 'rodape' })}
              className="inline-flex min-h-11 items-center gap-2 font-semibold text-caramel focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-caramel"
            >
              <Linkedin aria-hidden="true" strokeWidth={1.75} className="h-5 w-5" />
              {copy.buttons.footerLinkedin}
              <span className="sr-only">{copy.newTab}</span>
            </a>
          </li>
          <li>
            <a
              href={social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('social_click', { rede: 'instagram', posicao: 'rodape' })}
              className="inline-flex min-h-11 items-center gap-2 font-semibold text-caramel focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-caramel"
            >
              <Instagram aria-hidden="true" strokeWidth={1.75} className="h-5 w-5" />
              {copy.buttons.footerInstagram}
              <span className="sr-only">{copy.newTab}</span>
            </a>
          </li>
        </ul>
        <p className="mt-8 text-sm text-white/80">{copy.footer.copyright}</p>
      </div>
    </footer>
  )
}
