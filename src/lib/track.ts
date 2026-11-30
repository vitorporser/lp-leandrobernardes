declare global {
  interface Window {
    dataLayer: Record<string, unknown>[]
    fbq?: (...args: unknown[]) => void
  }
}

export function track(event: string, params: Record<string, string>) {
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event, ...params })

  // Meta Pixel não é carregado agora. Quando a Mtn for anunciar, o script do
  // pixel passa a existir e este gancho envia Contact no whatsapp_click.
  if (event === 'whatsapp_click' && typeof window.fbq === 'function') {
    window.fbq('track', 'Contact', params)
  }
}
