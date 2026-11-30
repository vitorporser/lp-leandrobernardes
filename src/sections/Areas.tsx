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
import { SteamDivider } from '../components/SteamDivider'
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
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-24">
        <SteamDivider />
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,520px)_minmax(0,1fr)] lg:gap-14">
          <div className="mx-auto w-full max-w-[520px] overflow-hidden rounded-3xl border border-navy/10">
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
              className="font-display text-[26px] leading-[1.2] font-bold tracking-[-0.02em] text-navy md:text-[38px]"
            >
              {copy.areas.title}
            </h2>
            <p className="mt-5 text-base leading-[1.6] text-graphite md:text-lg">
              {copy.areas.text}
            </p>
            <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-5">
              {copy.areas.items.map((name, index) => {
                const Icon = icons[index]
                return (
                  <li key={name} className="flex items-start gap-3">
                    <Icon
                      aria-hidden="true"
                      strokeWidth={1.75}
                      className="mt-0.5 h-6 w-6 shrink-0 text-teal"
                    />
                    <span className="text-base leading-snug font-semibold text-navy">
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
