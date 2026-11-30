import { FloatingWhatsApp } from './components/FloatingWhatsApp'
import { Header } from './components/Header'
import { copy } from './content/copy'
import { useSectionViews } from './lib/observe'
import { Areas } from './sections/Areas'
import { Contato } from './sections/Contato'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Palestras } from './sections/Palestras'
import { Pilares } from './sections/Pilares'
import { Servicos } from './sections/Servicos'
import { Trajetoria } from './sections/Trajetoria'
import { Visao } from './sections/Visao'

export function App() {
  useSectionViews()

  return (
    <>
      <a
        href="#inicio"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-navy focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-solid focus:outline-navy"
      >
        {copy.skip}
      </a>
      <Header />
      <main className="pt-[4.5rem] md:pt-[4.75rem]">
        <Hero />
        <Visao />
        <Servicos />
        <Areas />
        <Pilares />
        <Trajetoria />
        <Palestras />
        <Contato />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
