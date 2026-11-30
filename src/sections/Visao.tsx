import { WhatsAppButton } from '../components/WhatsAppButton'
import { copy } from '../content/copy'
import { whatsapp } from '../content/links'

export function Visao() {
  return (
    <section
      id="visao"
      aria-labelledby="titulo-visao"
      className="scroll-mt-24 bg-white"
    >
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-28">
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
          <div>
            <h2
              id="titulo-visao"
              className="max-w-[22ch] font-display text-[28px] leading-[1.18] font-bold tracking-[-0.03em] text-navy md:text-[40px]"
            >
              {copy.visao.title}
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-[1.7] text-graphite/90 md:text-lg">
              {copy.visao.text}
            </p>
          </div>
          <div className="flex flex-col gap-8">
            <blockquote className="rounded-[1.5rem] border border-navy/8 bg-cream px-6 py-7 md:px-8 md:py-8">
              <p className="font-display text-[22px] leading-snug font-bold tracking-[-0.02em] text-navy md:text-[26px]">
                <span
                  className="mb-4 block h-0.5 w-8 bg-caramel"
                  aria-hidden="true"
                />
                {copy.visao.highlight}
              </p>
            </blockquote>
            <div>
              <WhatsAppButton
                href={whatsapp.geral}
                servico="geral"
                posicao="visao"
                botao={copy.buttons.visao}
                className="w-full sm:w-auto"
              >
                {copy.buttons.visao}
              </WhatsAppButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
