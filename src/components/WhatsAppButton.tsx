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
      className={`inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full bg-coffee px-5 py-3.5 text-center text-[15px] leading-snug font-semibold text-balance text-white shadow-[0_10px_24px_-16px_rgba(127,74,34,0.85)] transition-[background-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-coffee-hover hover:shadow-[0_16px_28px_-16px_rgba(127,74,34,0.9)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid sm:px-6 sm:text-base ${outline} ${className}`}
    >
      <WhatsAppIcon className="h-5 w-5 shrink-0" />
      <span className="min-w-0">{children}</span>
      <span className="sr-only">{copy.newTab}</span>
    </a>
  )
}
