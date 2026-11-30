import { Linkedin } from 'lucide-react'
import { SteamDivider } from '../components/SteamDivider'
import { copy } from '../content/copy'
import { social } from '../content/links'
import { track } from '../lib/track'

export function Trajetoria() {
  return (
    <section
      id="trajetoria"
      aria-labelledby="titulo-trajetoria"
      className="scroll-mt-24 bg-white"
    >
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-24">
        <SteamDivider />
        <div className="max-w-3xl">
          <p className="text-lg font-semibold tracking-[0.12em] text-teal uppercase">
            {copy.trajetoria.kicker}
          </p>
          <h2
            id="titulo-trajetoria"
            className="mt-3 font-display text-[26px] leading-[1.2] font-bold tracking-[-0.02em] text-navy md:text-[38px]"
          >
            {copy.trajetoria.title}
          </h2>
          <p className="mt-5 text-base leading-[1.6] text-graphite md:text-lg">
            {copy.trajetoria.text}
          </p>
          <ol className="mt-8 space-y-5 border-l border-caramel/40 pl-6">
            {copy.trajetoria.milestones.map((item) => (
              <li key={item} className="relative text-base leading-[1.6] text-graphite md:text-lg">
                <span
                  aria-hidden="true"
                  className="absolute top-2 -left-[1.72rem] h-3 w-3 rounded-full bg-teal"
                />
                {item}
              </li>
            ))}
          </ol>
          <a
            href={social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('social_click', { rede: 'linkedin', posicao: 'trajetoria' })}
            className="mt-8 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border-2 border-navy px-5 py-3 text-base font-semibold text-navy hover:bg-navy hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-navy sm:w-auto"
          >
            <Linkedin aria-hidden="true" strokeWidth={1.75} className="h-5 w-5" />
            {copy.buttons.linkedin}
            <span className="sr-only">{copy.newTab}</span>
          </a>
        </div>
      </div>
    </section>
  )
}
