import { Building2, ClipboardCheck, Compass, Mic } from 'lucide-react'
import { ServiceCard } from '../components/ServiceCard'
import { SteamDivider } from '../components/SteamDivider'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { copy } from '../content/copy'
import { whatsapp } from '../content/links'

const anchorClass =
  'inline-flex min-h-11 w-full items-center justify-center rounded-full bg-coffee px-5 py-3 text-center text-base font-semibold text-white hover:bg-coffee-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-navy sm:w-auto'

export function Servicos() {
  const cards = copy.servicos
  return (
    <section
      id="servicos"
      aria-labelledby="titulo-servicos"
      className="scroll-mt-24 bg-cream"
    >
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-24">
        <SteamDivider />
        <p className="text-lg font-semibold tracking-[0.12em] text-teal uppercase">
          {cards.kicker}
        </p>
        <h2
          id="titulo-servicos"
          className="mt-3 max-w-3xl font-display text-[26px] leading-[1.2] font-bold tracking-[-0.02em] text-navy md:text-[38px]"
        >
          {cards.title}
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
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
