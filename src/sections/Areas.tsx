import {
  FileText,
  Handshake,
  PiggyBank,
  ShieldCheck,
  SprayCan,
  Users,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import pilaresJpg from '../assets/ilustracao-pilares.jpg'
import pilaresWebp from '../assets/ilustracao-pilares.webp'
import { Picture } from '../components/Picture'
import { copy } from '../content/copy'

const icons: LucideIcon[] = [
  ShieldCheck,
  SprayCan,
  Wrench,
  Users,
  Handshake,
  PiggyBank,
  FileText,
]

export function Areas() {
  return (
    <section
      id="areas"
      aria-labelledby="titulo-areas"
      className="scroll-mt-24 bg-white"
    >
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,460px)_minmax(0,1fr)] lg:gap-20">
          <div className="mx-auto w-full max-w-[460px] overflow-hidden rounded-[1.75rem] bg-cream ring-1 ring-navy/8 lg:mx-0">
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
              className="max-w-[20ch] font-display text-[28px] leading-[1.18] font-bold tracking-[-0.03em] text-navy md:text-[40px]"
            >
              {copy.areas.title}
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-[1.7] text-graphite/90 md:text-lg">
              {copy.areas.text}
            </p>
            <ul className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {copy.areas.items.map((name, index) => {
                const Icon = icons[index]
                return (
                  <li
                    key={name}
                    className="flex items-center gap-3 rounded-2xl border border-navy/8 bg-cream/70 px-4 py-3.5"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-teal">
                      <Icon
                        aria-hidden="true"
                        strokeWidth={1.75}
                        className="h-5 w-5"
                      />
                    </span>
                    <span className="text-[15px] leading-snug font-semibold text-navy md:text-base">
                      {name}
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
