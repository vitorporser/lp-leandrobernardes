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
      className="relative scroll-mt-24 min-h-[min(88vh,720px)] overflow-hidden bg-navy text-white outline-none"
    >
      {/*
        Photo always covers the right ~55% of the viewport at full height.
        A CSS mask dissolves the left edge into the navy, so the seam never shows
        on wide screens (unlike a fixed aspect panel that floats mid-viewport).
      */}
      <div
        className="absolute inset-y-0 right-0 z-0 w-[70%] md:w-[62%] lg:w-[58%] xl:w-[54%]"
        style={{
          maskImage:
            'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.35) 8%, black 22%, black 100%)',
          WebkitMaskImage:
            'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.35) 8%, black 22%, black 100%)',
        }}
      >
        <Picture
          webp={ternoWebp}
          jpg={ternoJpg}
          alt={copy.hero.alt}
          width={1120}
          height={663}
          loading="eager"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full max-w-none object-cover object-[62%_22%] md:object-[58%_20%]"
        />
      </div>

      {/* Soft blur under the masked edge for a smoother join */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-[42%] z-[1] w-[28%] md:right-[48%] md:w-[24%] lg:right-[50%] lg:w-[22%] xl:right-[52%] xl:w-[20%]"
        style={{
          maskImage:
            'linear-gradient(90deg, transparent 0%, black 40%, black 60%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(90deg, transparent 0%, black 40%, black 60%, transparent 100%)',
        }}
      >
        <Picture
          webp={ternoWebp}
          jpg={ternoJpg}
          alt=""
          width={1120}
          height={663}
          loading="eager"
          fetchPriority="low"
          className="absolute inset-0 h-full w-full max-w-none scale-110 object-cover object-[62%_22%] blur-3xl opacity-70 md:object-[58%_20%]"
        />
      </div>

      {/* Navy veil for readable copy — stops before covering the subject */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[2] bg-[linear-gradient(90deg,rgba(14,28,54,0.98)_0%,rgba(14,28,54,0.95)_30%,rgba(14,28,54,0.75)_46%,rgba(14,28,54,0.3)_60%,rgba(14,28,54,0)_74%)] md:bg-[linear-gradient(90deg,rgba(14,28,54,0.98)_0%,rgba(14,28,54,0.95)_32%,rgba(14,28,54,0.72)_48%,rgba(14,28,54,0.28)_62%,rgba(14,28,54,0)_76%)]"
      />

      <div className="relative z-[3] mx-auto flex min-h-[min(88vh,720px)] max-w-7xl items-center px-5 py-20 md:px-8 md:py-28">
        <div className="animate-fade-up max-w-2xl">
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
      </div>
    </section>
  )
}
