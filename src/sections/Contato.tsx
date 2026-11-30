import { Coffee } from 'lucide-react'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { copy } from '../content/copy'
import { phone, whatsapp } from '../content/links'
import { track } from '../lib/track'

export function Contato() {
  return (
    <section
      id="contato"
      aria-labelledby="titulo-contato"
      className="scroll-mt-24 bg-navy-deep text-white"
    >
      <div className="mx-auto max-w-3xl px-5 py-16 text-center md:px-8 md:py-24">
        <Coffee aria-hidden="true" strokeWidth={1.75} className="mx-auto h-8 w-8 text-caramel" />
        <h2
          id="titulo-contato"
          className="mt-5 font-display text-[26px] leading-[1.2] font-bold tracking-[-0.02em] text-white md:text-[38px]"
        >
          {copy.contato.title}
        </h2>
        <p className="mt-5 text-base leading-[1.6] text-white md:text-lg">
          {copy.contato.text}
        </p>
        <div className="mt-8">
          <WhatsAppButton
            href={whatsapp.cafe}
            servico="cafe"
            posicao="cta_final"
            botao={copy.buttons.cafe}
            focus="dark"
            className="w-full sm:w-auto"
          >
            {copy.buttons.cafe}
          </WhatsAppButton>
        </div>
        <p className="mt-6 text-base text-white md:text-lg">
          {copy.contato.phoneLead}{' '}
          <a
            href={phone.tel}
            onClick={() => track('phone_click', { posicao: 'cta_final' })}
            className="inline-flex min-h-11 items-center font-semibold text-caramel underline decoration-caramel/70 underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-caramel"
          >
            {phone.display}
          </a>
        </p>
      </div>
    </section>
  )
}
