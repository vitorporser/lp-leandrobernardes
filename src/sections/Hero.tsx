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
        Right-anchored panel matching the photo aspect ratio at full section height.
        object-cover fills edge-to-edge with no letterbox and almost no crop/zoom.
      */}
      <div className="absolute inset-y-0 right-0 z-0 h-full aspect-[1120/663]">
        <Picture
          webp={ternoWebp}
          jpg={ternoJpg}
          alt={copy.hero.alt}
          width={1120}
          height={663}
          loading="eager"
          fetchPriority="high"
          className="h-full w-full max-w-none object-cover object-center"
        />
      </div>

      {/* Soft blur bridge + navy fade — kept shorter so it doesn’t cover the subject */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-[68%] md:w-[56%] lg:w-[50%] xl:w-[46%]"
      >
        <div
          className="absolute inset-0 overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(90deg, black 0%, black 40%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(90deg, black 0%, black 40%, transparent 100%)',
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
              className="h-full w-full max-w-none scale-125 object-cover object-center blur-3xl opacity-90"
            />
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 z-[2] bg-[linear-gradient(90deg,rgba(14,28,54,0.98)_0%,rgba(14,28,54,0.95)_28%,rgba(14,28,54,0.72)_44%,rgba(14,28,54,0.32)_58%,rgba(14,28,54,0.08)_72%,rgba(14,28,54,0)_82%)] md:bg-[linear-gradient(90deg,rgba(14,28,54,0.98)_0%,rgba(14,28,54,0.96)_30%,rgba(14,28,54,0.78)_46%,rgba(14,28,54,0.36)_60%,rgba(14,28,54,0.1)_74%,rgba(14,28,54,0)_84%)] lg:bg-[linear-gradient(90deg,rgba(14,28,54,0.98)_0%,rgba(14,28,54,0.97)_32%,rgba(14,28,54,0.82)_48%,rgba(14,28,54,0.4)_62%,rgba(14,28,54,0.12)_76%,rgba(14,28,54,0)_86%)]"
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
