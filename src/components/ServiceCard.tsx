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
    <article className="flex h-full flex-col rounded-3xl border border-navy/10 bg-white p-6 md:p-8">
      <Icon aria-hidden="true" strokeWidth={1.75} className="h-7 w-7 text-teal" />
      <h3
        id={titleId}
        className="mt-4 font-display text-[20px] leading-snug font-bold tracking-[-0.02em] text-navy md:text-[24px]"
      >
        {title}
      </h3>
      <p className="mt-3 text-base leading-[1.6] text-graphite md:text-lg">{opening}</p>
      <ul className="mt-4 space-y-2.5 text-base leading-[1.6] text-graphite md:text-lg">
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
        <p className="mt-5 font-display text-lg leading-snug font-bold tracking-[-0.02em] text-navy">
          {signature}
        </p>
      ) : null}
      <div className="mt-auto pt-6">{action}</div>
    </article>
  )
}
