import pilaresJpg from '../assets/ilustracao-pilares.jpg'
import pilaresWebp from '../assets/ilustracao-pilares.webp'
import { Picture } from '../components/Picture'
import { copy } from '../content/copy'

export function Areas() {
  return (
    <section
      id="areas"
      aria-labelledby="titulo-areas"
      className="scroll-mt-24 bg-white"
    >
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-14">
          <div className="mx-auto w-full max-w-[560px] overflow-hidden rounded-[1.75rem] bg-cream ring-1 ring-navy/8 lg:mx-0 lg:max-w-none">
            <Picture
              webp={pilaresWebp}
              jpg={pilaresJpg}
              alt={copy.areas.alt}
              width={1040}
              height={827}
              className="h-auto w-full"
            />
          </div>
          <div>
            <h2
              id="titulo-areas"
              className="max-w-[18ch] font-display text-[28px] leading-[1.18] font-bold tracking-[-0.03em] text-navy md:text-[36px]"
            >
              {copy.areas.title}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-[1.7] text-graphite/90 md:text-[17px]">
              {copy.areas.text}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
