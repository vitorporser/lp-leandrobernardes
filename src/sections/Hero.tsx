import ternoJpg from '../assets/foto-terno.jpg'
import ternoWebp from '../assets/foto-terno.webp'
import { Picture } from '../components/Picture'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { copy } from '../content/copy'
import { whatsapp } from '../content/links'

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="titulo-inicio"
      tabIndex={-1}
      className="relative scroll-mt-24 overflow-hidden bg-navy text-white outline-none"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(217,162,107,0.16),transparent_42%),radial-gradient(ellipse_at_bottom_left,rgba(31,111,107,0.12),transparent_45%)]"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,500px)] lg:gap-16">
        <div className="animate-fade-up">
          <p className="text-[12px] font-semibold tracking-[0.18em] text-caramel uppercase md:text-[13px]">
            {copy.hero.kicker}
          </p>
          <h1
            id="titulo-inicio"
            className="mt-5 max-w-[18ch] font-display text-[34px] leading-[1.12] font-extrabold tracking-[-0.03em] text-white md:text-[54px]"
          >
            {copy.hero.title}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-[1.7] text-white/90 md:text-lg">
            {copy.hero.subtitle}
          </p>
          <p className="mt-5 inline-flex items-center gap-3 text-sm font-medium tracking-[0.02em] text-white/70 md:text-base">
            <span aria-hidden="true" className="h-px w-8 bg-caramel/70" />
            {copy.hero.credential}
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <WhatsAppButton
              href={whatsapp.geral}
              servico="geral"
              posicao="hero"
              botao={copy.buttons.hero}
              focus="dark"
              className="w-full sm:w-auto sm:whitespace-nowrap"
            >
              {copy.buttons.hero}
            </WhatsAppButton>
            <a
              href="#servicos"
              className="inline-flex min-h-11 items-center justify-center text-base font-semibold text-white/90 transition-colors hover:text-caramel focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-caramel"
            >
              <span className="underline decoration-caramel/80 decoration-2 underline-offset-[6px]">
                {copy.buttons.heroSecondary}
              </span>
            </a>
          </div>
        </div>
        <div className="animate-fade-up-delay relative mx-auto w-full max-w-[500px] lg:mx-0 lg:justify-self-end">
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-[2rem] bg-caramel/10 blur-2xl"
          />
          <Picture
            webp={ternoWebp}
            jpg={ternoJpg}
            alt={copy.hero.alt}
            width={1120}
            height={663}
            loading="eager"
            fetchPriority="high"
            className="relative aspect-[4/3] w-full rounded-[1.75rem] object-cover object-[60%_30%] ring-1 ring-white/15"
          />
        </div>
      </div>
    </section>
  )
}
