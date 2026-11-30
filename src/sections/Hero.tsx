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
      className="@container relative scroll-mt-24 min-h-[min(88vh,720px)] overflow-hidden bg-navy text-white outline-none"
    >
      {/*
        Full-height panel in the photo’s native aspect — no width crop.
        On wide screens, shift left using spare horizontal space so it isn’t stuck to the right.
      */}
      <div
        className="absolute inset-y-0 z-0 h-full max-w-full aspect-[1120/663]"
        style={{
          right: 'max(0px, calc((100cqw - 100cqh * 1120 / 663) * 0.4))',
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            maskImage:
              'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.4) 7%, black 20%, black 100%)',
            WebkitMaskImage:
              'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.4) 7%, black 20%, black 100%)',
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
            className="absolute inset-0 h-full w-full max-w-none object-cover object-center"
          />
        </div>

        {/* Blur bloom from the photo’s left edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-full w-[min(22vw,220px)] overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(90deg, transparent 0%, black 50%, black 100%)',
            WebkitMaskImage:
              'linear-gradient(90deg, transparent 0%, black 50%, black 100%)',
          }}
        >
          <div className="absolute inset-y-0 right-0 h-full aspect-[1120/663]">
            <Picture
              webp={ternoWebp}
              jpg={ternoJpg}
              alt=""
              width={1120}
              height={663}
              loading="eager"
              fetchPriority="low"
              className="h-full w-full max-w-none scale-125 object-cover object-center blur-3xl opacity-75"
            />
          </div>
        </div>
      </div>

      {/* Navy veil for readable copy */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[2] bg-[linear-gradient(90deg,rgba(14,28,54,0.98)_0%,rgba(14,28,54,0.95)_28%,rgba(14,28,54,0.72)_44%,rgba(14,28,54,0.28)_58%,rgba(14,28,54,0)_72%)] md:bg-[linear-gradient(90deg,rgba(14,28,54,0.98)_0%,rgba(14,28,54,0.95)_30%,rgba(14,28,54,0.7)_46%,rgba(14,28,54,0.25)_60%,rgba(14,28,54,0)_74%)]"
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
