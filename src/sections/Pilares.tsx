import { Gauge, TrendingUp, Users, Workflow, type LucideIcon } from 'lucide-react'
import { copy } from '../content/copy'

const icons: LucideIcon[] = [Users, Gauge, Workflow, TrendingUp]

export function Pilares() {
  return (
    <section
      id="pilares"
      aria-labelledby="titulo-pilares"
      className="scroll-mt-24 bg-cream"
    >
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-28">
        <h2
          id="titulo-pilares"
          className="max-w-3xl font-display text-[28px] leading-[1.18] font-bold tracking-[-0.03em] text-navy md:text-[40px]"
        >
          {copy.pilares.title}
        </h2>
        <p className="mt-6 max-w-3xl text-base leading-[1.7] text-graphite/90 md:text-lg">
          {copy.pilares.text}
        </p>
        <ul className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {copy.pilares.items.map((item, index) => {
            const Icon = icons[index]
            return (
              <li
                key={item}
                className="rounded-[1.5rem] border border-navy/8 bg-white px-6 py-7 shadow-[0_18px_40px_-34px_rgba(20,40,75,0.45)]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cream text-teal">
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1.75}
                    className="h-5 w-5"
                  />
                </div>
                <p className="mt-5 text-xs font-semibold tracking-[0.14em] text-caramel uppercase">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-2 font-display text-[20px] leading-snug font-bold tracking-[-0.02em] text-navy">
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
