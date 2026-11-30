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
      className="scroll-mt-24 bg-navy text-white outline-none"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 md:px-8 md:py-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,520px)] lg:gap-16">
        <div>
          <p className="text-[13px] font-semibold tracking-[0.14em] text-caramel uppercase md:text-sm">
            {copy.hero.kicker}
          </p>
          <h1
            id="titulo-inicio"
            className="mt-4 font-display text-[32px] leading-[1.15] font-extrabold tracking-[-0.02em] text-white md:text-[52px]"
          >
            {copy.hero.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-[1.6] text-white md:text-lg">
            {copy.hero.subtitle}
          </p>
          <p className="mt-4 text-base font-medium text-white/80 md:text-lg">
            {copy.hero.credential}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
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
              className="inline-flex min-h-11 items-center justify-center text-base font-semibold text-white underline decoration-caramel decoration-2 underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-caramel"
            >
              {copy.buttons.heroSecondary}
            </a>
          </div>
        </div>
        <Picture
          webp={ternoWebp}
          jpg={ternoJpg}
          alt={copy.hero.alt}
          width={1120}
          height={663}
          loading="eager"
          fetchPriority="high"
          className="mx-auto aspect-[4/3] w-full max-w-[520px] rounded-3xl object-cover object-[60%_30%] lg:mx-0"
        />
      </div>
    </section>
  )
}
