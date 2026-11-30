import { SteamDivider } from '../components/SteamDivider'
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
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-24">
        <SteamDivider />
        <div className="max-w-3xl">
          <h2
            id="titulo-visao"
            className="font-display text-[26px] leading-[1.2] font-bold tracking-[-0.02em] text-navy md:text-[38px]"
          >
            {copy.visao.title}
          </h2>
          <p className="mt-5 text-base leading-[1.6] text-graphite md:text-lg">
            {copy.visao.text}
          </p>
          <p className="mt-8 font-display text-[22px] leading-snug font-bold tracking-[-0.02em] text-navy md:text-[28px]">
            <span className="mb-3 block h-0.5 w-6 bg-caramel" aria-hidden="true" />
            {copy.visao.highlight}
          </p>
          <div className="mt-8">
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
    </section>
  )
}
