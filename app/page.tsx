import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Propuesta from '@/components/Propuesta'
import Categorias from '@/components/Categorias'
import Productos from '@/components/Productos'
import Historia from '@/components/Historia'
import Beneficios from '@/components/Beneficios'
import CTAFinal from '@/components/CTAFinal'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Propuesta />
        <Categorias />
        <Productos />
        <Historia />
        <Beneficios />
        <CTAFinal />
      </main>
      <Footer />
    </>
  )
}
