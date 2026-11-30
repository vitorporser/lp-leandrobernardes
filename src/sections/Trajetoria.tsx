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
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <p className="text-[13px] font-semibold tracking-[0.16em] text-teal uppercase md:text-sm">
              {copy.trajetoria.kicker}
            </p>
            <h2
              id="titulo-trajetoria"
              className="mt-4 max-w-[18ch] font-display text-[28px] leading-[1.18] font-bold tracking-[-0.03em] text-navy md:text-[40px]"
            >
              {copy.trajetoria.title}
            </h2>
            <p className="mt-6 max-w-xl text-base leading-[1.7] text-graphite/90 md:text-lg">
              {copy.trajetoria.text}
            </p>
            <a
              href={social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                track('social_click', { rede: 'linkedin', posicao: 'trajetoria' })
              }
              className="mt-9 inline-flex min-h-11 w-full items-center justify-center gap-2.5 rounded-full border border-navy/20 bg-white px-6 py-3.5 text-base font-semibold text-navy transition-[background-color,color,border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-navy hover:bg-navy hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-navy sm:w-auto"
            >
              <Linkedin
                aria-hidden="true"
                strokeWidth={1.75}
                className="h-5 w-5"
              />
              {copy.buttons.linkedin}
              <span className="sr-only">{copy.newTab}</span>
            </a>
          </div>
          <ol className="relative rounded-[1.5rem] border border-navy/8 bg-cream/80 px-6 py-8 md:px-8 md:py-9">
            {copy.trajetoria.milestones.map((item, index) => {
              const isLast =
                index === copy.trajetoria.milestones.length - 1
              return (
                <li
                  key={item}
                  className={`relative border-l border-caramel/55 pl-8 ${
                    isLast ? 'pb-0' : 'pb-8'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 left-0 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-[3px] border-cream bg-teal shadow-[0_0_0_1px_rgba(217,162,107,0.55)]"
                  />
                  <span className="block text-base leading-[1.65] text-graphite md:text-lg">
                    {item}
                  </span>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
