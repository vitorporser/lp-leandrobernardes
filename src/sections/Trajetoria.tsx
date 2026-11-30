import { Linkedin } from 'lucide-react'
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
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-28">
        <div className="max-w-3xl">
          <p className="text-[13px] font-semibold tracking-[0.16em] text-teal uppercase md:text-sm">
            {copy.trajetoria.kicker}
          </p>
          <h2
            id="titulo-trajetoria"
            className="mt-4 font-display text-[28px] leading-[1.18] font-bold tracking-[-0.03em] text-navy md:text-[40px]"
          >
            {copy.trajetoria.title}
          </h2>
          <p className="mt-6 text-base leading-[1.7] text-graphite/90 md:text-lg">
            {copy.trajetoria.text}
          </p>
          <ol className="relative mt-10 space-y-0 border-l border-caramel/50 pl-8">
            {copy.trajetoria.milestones.map((item, index) => (
              <li
                key={item}
                className={`relative pb-8 text-base leading-[1.65] text-graphite md:text-lg ${
                  index === copy.trajetoria.milestones.length - 1 ? 'pb-0' : ''
                }`}
              >
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-[2.4rem] flex h-4 w-4 items-center justify-center rounded-full border-[3px] border-white bg-teal shadow-[0_0_0_1px_rgba(217,162,107,0.55)]"
                />
                {item}
              </li>
            ))}
          </ol>
          <a
            href={social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              track('social_click', { rede: 'linkedin', posicao: 'trajetoria' })
            }
            className="mt-10 inline-flex min-h-11 w-full items-center justify-center gap-2.5 rounded-full border border-navy/20 bg-white px-6 py-3.5 text-base font-semibold text-navy transition-[background-color,color,border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-navy hover:bg-navy hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-navy sm:w-auto"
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
