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
      className="relative scroll-mt-24 overflow-hidden bg-navy-deep text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(217,162,107,0.12),transparent_55%)]"
      />
      <div className="relative mx-auto max-w-3xl px-5 py-20 text-center md:px-8 md:py-28">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-caramel/30 bg-white/5">
          <Coffee
            aria-hidden="true"
            strokeWidth={1.75}
            className="h-7 w-7 text-caramel"
          />
        </div>
        <h2
          id="titulo-contato"
          className="mt-7 font-display text-[28px] leading-[1.18] font-bold tracking-[-0.03em] text-white md:text-[40px]"
        >
          {copy.contato.title}
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-base leading-[1.7] text-white/85 md:text-lg">
          {copy.contato.text}
        </p>
        <div className="mt-9">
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
        <p className="mt-7 text-base text-white/80 md:text-lg">
          {copy.contato.phoneLead}{' '}
          <a
            href={phone.tel}
            onClick={() => track('phone_click', { posicao: 'cta_final' })}
            className="inline-flex min-h-11 items-center font-semibold text-caramel underline decoration-caramel/50 underline-offset-[6px] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-caramel"
          >
            {phone.display}
          </a>
        </p>
      </div>
    </section>
  )
}
