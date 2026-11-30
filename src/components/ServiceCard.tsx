import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

type Props = {
  icon: LucideIcon
  title: string
  titleId: string
  opening: string
  topics: readonly string[]
  signature?: string
  action: ReactNode
}

export function ServiceCard({
  icon: Icon,
  title,
  titleId,
  opening,
  topics,
  signature,
  action,
}: Props) {
  return (
    <article className="group flex h-full flex-col rounded-[1.75rem] border border-navy/8 bg-white p-7 shadow-[0_18px_40px_-34px_rgba(20,40,75,0.55)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-navy/15 hover:shadow-[0_24px_48px_-30px_rgba(20,40,75,0.55)] md:p-8">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cream text-teal transition-colors duration-300 group-hover:bg-navy group-hover:text-caramel">
        <Icon aria-hidden="true" strokeWidth={1.75} className="h-6 w-6" />
      </div>
      <h3
        id={titleId}
        className="mt-5 font-display text-[20px] leading-snug font-bold tracking-[-0.02em] text-navy md:text-[24px]"
      >
        {title}
      </h3>
      <p className="mt-3 text-base leading-[1.65] text-graphite/90 md:text-lg">{opening}</p>
      <ul className="mt-5 space-y-3 text-base leading-[1.65] text-graphite md:text-lg">
        {topics.map((topic) => (
          <li key={topic} className="flex gap-3">
            <span
              aria-hidden="true"
              className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal"
            />
            <span>{topic}</span>
          </li>
        ))}
      </ul>
      {signature ? (
        <p className="mt-6 font-display text-lg leading-snug font-bold tracking-[-0.02em] text-navy">
          {signature}
        </p>
      ) : null}
      <div className="mt-auto pt-7">{action}</div>
    </article>
  )
}
