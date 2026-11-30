import palestraJpg from '../assets/foto-palestra.jpg'
import palestraWebp from '../assets/foto-palestra.webp'
import { Picture } from '../components/Picture'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { copy } from '../content/copy'
import { whatsapp } from '../content/links'

export function Palestras() {
  return (
    <section
      id="palestras"
      aria-labelledby="titulo-palestras"
      className="relative scroll-mt-24 overflow-hidden bg-navy text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_left,rgba(217,162,107,0.14),transparent_40%),radial-gradient(ellipse_at_bottom_right,rgba(31,111,107,0.14),transparent_45%)]"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14 xl:gap-20">
          <div className="order-2 min-w-0 lg:order-1">
            <p className="text-[12px] font-semibold tracking-[0.18em] text-caramel uppercase md:text-[13px]">
              {copy.palestras.kicker}
            </p>
            <h2
              id="titulo-palestras"
              className="mt-4 max-w-[18ch] font-display text-[28px] leading-[1.18] font-bold tracking-[-0.03em] text-white md:text-[40px]"
            >
              {copy.palestras.title}
            </h2>
            <div className="mt-7 max-w-xl space-y-5 text-base leading-[1.7] text-white/90 md:text-lg">
              <p>{copy.palestras.text1}</p>
              <p>{copy.palestras.text2}</p>
              <p>{copy.palestras.text3}</p>
            </div>
            <div className="mt-9">
              <WhatsAppButton
                href={whatsapp.palestras}
                servico="palestras"
                posicao="secao_palestras"
                botao={copy.buttons.palestras}
                focus="dark"
                className="w-full sm:w-auto"
              >
                {copy.buttons.palestras}
              </WhatsAppButton>
            </div>
          </div>
          <div className="order-1 mx-auto w-full max-w-[420px] lg:order-2 lg:mx-0 lg:max-w-[480px] lg:justify-self-end">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[2rem] bg-caramel/12 blur-2xl"
              />
              <Picture
                webp={palestraWebp}
                jpg={palestraJpg}
                alt={copy.palestras.alt}
                width={880}
                height={880}
                className="relative aspect-[4/5] w-full rounded-[1.75rem] object-cover object-[center_18%] ring-1 ring-white/15"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
