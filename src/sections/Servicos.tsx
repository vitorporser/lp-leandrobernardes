import { Building2, ClipboardCheck, Compass, Mic } from 'lucide-react'
import { ServiceCard } from '../components/ServiceCard'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { copy } from '../content/copy'
import { whatsapp } from '../content/links'

const anchorClass =
  'inline-flex min-h-11 w-full items-center justify-center rounded-full bg-coffee px-5 py-3.5 text-center text-[15px] leading-snug font-semibold text-balance text-white shadow-[0_10px_24px_-16px_rgba(127,74,34,0.85)] transition-[background-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-coffee-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-navy sm:w-auto sm:px-6 sm:text-base'

export function Servicos() {
  const cards = copy.servicos
  return (
    <section
      id="servicos"
      aria-labelledby="titulo-servicos"
      className="scroll-mt-24 bg-cream"
    >
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-28">
        <p className="text-[13px] font-semibold tracking-[0.16em] text-teal uppercase md:text-sm">
          {cards.kicker}
        </p>
        <h2
          id="titulo-servicos"
          className="mt-4 max-w-3xl font-display text-[28px] leading-[1.18] font-bold tracking-[-0.03em] text-navy md:text-[40px]"
        >
          {cards.title}
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <ServiceCard
            icon={Compass}
            titleId="servico-mentoria"
            title={cards.mentoria.title}
            opening={cards.mentoria.opening}
            topics={cards.mentoria.topics}
            signature={cards.mentoria.signature}
            action={
              <WhatsAppButton
                href={whatsapp.mentoria}
                servico="mentoria"
                posicao="card_servico"
                botao={copy.buttons.mentoria}
                className="w-full sm:w-auto"
              >
                {copy.buttons.mentoria}
              </WhatsAppButton>
            }
          />
          <ServiceCard
            icon={Building2}
            titleId="servico-consultoria"
            title={cards.consultoria.title}
            opening={cards.consultoria.opening}
            topics={cards.consultoria.topics}
            signature={cards.consultoria.signature}
            action={
              <WhatsAppButton
                href={whatsapp.consultoria}
                servico="consultoria"
                posicao="card_servico"
                botao={copy.buttons.consultoria}
                className="w-full sm:w-auto"
              >
                {copy.buttons.consultoria}
              </WhatsAppButton>
            }
          />
          <ServiceCard
            icon={ClipboardCheck}
            titleId="servico-treinamentos"
            title={cards.treinamentos.title}
            opening={cards.treinamentos.opening}
            topics={cards.treinamentos.topics}
            signature={cards.treinamentos.signature}
            action={
              <WhatsAppButton
                href={whatsapp.treinamentos}
                servico="treinamentos"
                posicao="card_servico"
                botao={copy.buttons.treinamentos}
                className="w-full sm:w-auto"
              >
                {copy.buttons.treinamentos}
              </WhatsAppButton>
            }
          />
          <ServiceCard
            icon={Mic}
            titleId="servico-palestras"
            title={cards.palestras.title}
            opening={cards.palestras.opening}
            topics={cards.palestras.topics}
            action={
              <a href="#palestras" className={anchorClass}>
                {copy.buttons.palestraCard}
              </a>
            }
          />
        </div>
      </div>
    </section>
  )
}
