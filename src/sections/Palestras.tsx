import palestraJpg from '../assets/foto-palestra.jpg'
import palestraWebp from '../assets/foto-palestra.webp'
import { Picture } from '../components/Picture'
import { SteamDivider } from '../components/SteamDivider'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { copy } from '../content/copy'
import { whatsapp } from '../content/links'

export function Palestras() {
  return (
    <section
      id="palestras"
      aria-labelledby="titulo-palestras"
      className="scroll-mt-24 bg-navy text-white"
    >
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-24">
        <SteamDivider />
        <div className="flex flex-col-reverse items-center gap-10 lg:flex-row lg:gap-14">
          <div className="max-w-xl">
            <p className="text-[13px] font-semibold tracking-[0.14em] text-caramel uppercase md:text-sm">
              {copy.palestras.kicker}
            </p>
            <h2
              id="titulo-palestras"
              className="mt-3 font-display text-[26px] leading-[1.2] font-bold tracking-[-0.02em] text-white md:text-[38px]"
            >
              {copy.palestras.title}
            </h2>
            <p className="mt-5 text-base leading-[1.6] text-white md:text-lg">
              {copy.palestras.text1}
            </p>
            <p className="mt-4 text-base leading-[1.6] text-white md:text-lg">
              {copy.palestras.text2}
            </p>
            <p className="mt-4 text-base leading-[1.6] text-white md:text-lg">
              {copy.palestras.text3}
            </p>
            <div className="mt-8">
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
          <Picture
            webp={palestraWebp}
            jpg={palestraJpg}
            alt={copy.palestras.alt}
            width={880}
            height={880}
            className="mx-auto aspect-square w-full max-w-[440px] rounded-3xl object-cover"
          />
        </div>
      </div>
    </section>
  )
}
