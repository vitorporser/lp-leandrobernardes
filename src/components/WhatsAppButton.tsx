import type { ReactNode } from 'react'
import type { WhatsAppService } from '../content/links'
import { copy } from '../content/copy'
import { track } from '../lib/track'
import { WhatsAppIcon } from './WhatsAppIcon'

type Position =
  | 'header'
  | 'hero'
  | 'visao'
  | 'card_servico'
  | 'secao_palestras'
  | 'cta_final'
  | 'flutuante'

type Props = {
  href: string
  servico: WhatsAppService
  posicao: Position
  botao: string
  children: ReactNode
  className?: string
  focus?: 'light' | 'dark'
}

export function WhatsAppButton({
  href,
  servico,
  posicao,
  botao,
  children,
  className = '',
  focus = 'light',
}: Props) {
  const outline =
    focus === 'dark'
      ? 'focus-visible:outline-caramel'
      : 'focus-visible:outline-navy'
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track('whatsapp_click', { servico, posicao, botao })}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-coffee px-5 py-3 text-center text-base font-semibold text-white hover:bg-coffee-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid ${outline} ${className}`}
    >
      <WhatsAppIcon />
      <span>{children}</span>
      <span className="sr-only">{copy.newTab}</span>
    </a>
  )
}
