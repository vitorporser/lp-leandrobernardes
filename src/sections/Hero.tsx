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
      {/* Sharp photo — anchored right, milder framing on large screens */}
      <div className="absolute inset-y-0 right-0 flex w-full items-center justify-end md:w-[68%] lg:w-[60%] xl:w-[54%]">
        <Picture
          webp={ternoWebp}
          jpg={ternoJpg}
          alt={copy.hero.alt}
          width={1120}
          height={663}
          loading="eager"
          fetchPriority="high"
          className="h-full w-full object-cover object-[56%_22%] md:h-[94%] md:w-auto md:max-h-full md:object-contain md:object-right lg:h-[90%] xl:h-[86%]"
        />
      </div>

      {/* Blur fade on the left, bridging navy → photo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-[78%] md:w-[62%] lg:w-[56%] xl:w-[50%]"
      >
        <div
          className="absolute inset-0 overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(90deg, black 0%, black 38%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(90deg, black 0%, black 38%, transparent 100%)',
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
            className="h-full w-full scale-125 object-cover object-[56%_22%] blur-2xl md:blur-3xl"
          />
        </div>
      </div>

      {/* Soft navy veil for readable copy */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(14,28,54,0.98)_0%,rgba(14,28,54,0.94)_30%,rgba(14,28,54,0.7)_48%,rgba(14,28,54,0.25)_68%,rgba(14,28,54,0.05)_100%)] md:bg-[linear-gradient(96deg,rgba(14,28,54,0.98)_0%,rgba(14,28,54,0.95)_34%,rgba(14,28,54,0.68)_50%,rgba(14,28,54,0.18)_68%,rgba(14,28,54,0)_84%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(217,162,107,0.1),transparent_40%)]"
      />

      <div className="relative mx-auto flex min-h-[min(88vh,720px)] max-w-7xl items-center px-5 py-20 md:px-8 md:py-28">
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
