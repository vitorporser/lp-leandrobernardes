import { copy } from '../content/copy'

type Props = {
  variant: 'light' | 'dark'
  hideDescriptorBelow400?: boolean
}

export function Wordmark({ variant, hideDescriptorBelow400 = false }: Props) {
  const onDark = variant === 'dark'
  return (
    <a
      href="#inicio"
      className={`inline-flex max-w-[12.5rem] flex-col items-start rounded-sm min-[400px]:max-w-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid ${onDark ? 'focus-visible:outline-caramel' : 'focus-visible:outline-navy'}`}
    >
      <span
        className={`font-display text-[16px] leading-none font-extrabold tracking-[-0.02em] whitespace-nowrap min-[400px]:text-[22px] ${onDark ? 'text-white' : 'text-navy'}`}
      >
        {copy.wordmark.name}
      </span>
      <span
        className={`mt-1.5 block h-0.5 w-6 bg-caramel ${hideDescriptorBelow400 ? 'max-[399px]:hidden' : ''}`}
        aria-hidden="true"
      />
      <span
        className={`mt-1.5 font-sans text-[11px] leading-none font-semibold tracking-[0.12em] uppercase ${hideDescriptorBelow400 ? 'max-[399px]:hidden' : ''} ${onDark ? 'text-caramel' : 'text-graphite/70'}`}
      >
        {copy.wordmark.descriptor}
      </span>
    </a>
  )
}
