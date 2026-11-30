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
        Full-bleed photo — no left panel edge under the copy.
        Subject stays on the right via object-position; navy veil owns the left.
      */}
      <div className="absolute inset-0 z-0">
        <Picture
          webp={ternoWebp}
          jpg={ternoJpg}
          alt={copy.hero.alt}
          width={1120}
          height={663}
          loading="eager"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full max-w-none object-cover object-[68%_22%] md:object-[70%_20%] lg:object-[72%_18%]"
        />
      </div>

      {/*
        Opaque navy through the text column, then a long soft fade into the photo.
        Color matches --color-navy (#14284b) exactly so no seam can show.
      */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1]"
        style={{
          background:
            'linear-gradient(90deg, #14284b 0%, #14284b 34%, rgba(20,40,75,0.94) 46%, rgba(20,40,75,0.72) 56%, rgba(20,40,75,0.38) 68%, rgba(20,40,75,0.12) 80%, rgba(20,40,75,0) 92%)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] hidden md:block"
        style={{
          background:
            'linear-gradient(90deg, #14284b 0%, #14284b 36%, rgba(20,40,75,0.92) 48%, rgba(20,40,75,0.65) 58%, rgba(20,40,75,0.28) 70%, rgba(20,40,75,0.08) 82%, rgba(20,40,75,0) 94%)',
        }}
      />

      <div className="relative z-[2] mx-auto flex min-h-[min(88vh,720px)] max-w-7xl items-center px-5 py-20 md:px-8 md:py-28">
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
