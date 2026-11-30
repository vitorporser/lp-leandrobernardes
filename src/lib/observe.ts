import { useEffect } from 'react'
import { track } from './track'

const SECTION_IDS = [
  'inicio',
  'visao',
  'servicos',
  'areas',
  'pilares',
  'trajetoria',
  'palestras',
  'contato',
] as const

export function useSectionViews() {
  useEffect(() => {
    const seen = new Set<string>()
    const nodes = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (node): node is HTMLElement => node !== null,
    )
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id
          if (seen.has(id) || !entry.isIntersecting) continue
          const tall =
            entry.boundingClientRect.height > window.innerHeight &&
            entry.intersectionRect.height >= window.innerHeight * 0.5
          if (entry.intersectionRatio >= 0.5 || tall) {
            seen.add(id)
            track('section_view', { secao: id })
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: [0, 0.5] },
    )
    for (const node of nodes) observer.observe(node)
    return () => observer.disconnect()
  }, [])
}
