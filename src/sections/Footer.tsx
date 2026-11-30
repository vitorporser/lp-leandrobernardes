import { Instagram, Linkedin } from 'lucide-react'
import { Wordmark } from '../components/Wordmark'
import { copy } from '../content/copy'
import { social } from '../content/links'
import { track } from '../lib/track'

export function Footer() {
  return (
    <footer className="bg-navy-deep pb-20 text-white md:pb-10">
      <div className="mx-auto max-w-7xl border-t border-white/10 px-5 py-14 md:px-8 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-start md:gap-16">
          <div>
            <Wordmark variant="dark" />
            <p className="mt-7 max-w-xl text-base leading-[1.7] text-white/80 md:text-lg">
              {copy.footer.text}
            </p>
          </div>
          <ul className="flex flex-wrap gap-3 md:justify-end">
            <li>
              <a
                href={social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  track('social_click', { rede: 'linkedin', posicao: 'rodape' })
                }
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 font-semibold text-caramel transition-colors hover:border-caramel/40 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-caramel"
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
                onClick={() =>
                  track('social_click', { rede: 'instagram', posicao: 'rodape' })
                }
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 font-semibold text-caramel transition-colors hover:border-caramel/40 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-caramel"
              >
                <Instagram aria-hidden="true" strokeWidth={1.75} className="h-5 w-5" />
                {copy.buttons.footerInstagram}
                <span className="sr-only">{copy.newTab}</span>
              </a>
            </li>
          </ul>
        </div>
        <p className="mt-12 border-t border-white/10 pt-6 text-sm text-white/55">
          {copy.footer.copyright}
        </p>
      </div>
    </footer>
  )
}
