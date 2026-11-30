import { Gauge, TrendingUp, Users, Workflow, type LucideIcon } from 'lucide-react'
import { SteamDivider } from '../components/SteamDivider'
import { copy } from '../content/copy'

const icons: LucideIcon[] = [Users, Gauge, Workflow, TrendingUp]

export function Pilares() {
  return (
    <section
      id="pilares"
      aria-labelledby="titulo-pilares"
      className="scroll-mt-24 bg-cream"
    >
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-24">
        <SteamDivider />
        <h2
          id="titulo-pilares"
          className="max-w-3xl font-display text-[26px] leading-[1.2] font-bold tracking-[-0.02em] text-navy md:text-[38px]"
        >
          {copy.pilares.title}
        </h2>
        <p className="mt-5 max-w-3xl text-base leading-[1.6] text-graphite md:text-lg">
          {copy.pilares.text}
        </p>
        <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {copy.pilares.items.map((item, index) => {
            const Icon = icons[index]
            return (
              <li
                key={item}
                className="rounded-3xl border border-navy/10 bg-white px-5 py-6"
              >
                <Icon
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="h-7 w-7 text-teal"
                />
                <h3 className="mt-4 font-display text-[20px] leading-snug font-bold tracking-[-0.02em] text-navy">
                  {item}
                </h3>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
