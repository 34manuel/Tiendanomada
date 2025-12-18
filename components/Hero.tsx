'use client'

import Link from 'next/link'

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative mt-20 px-6">
      {/* Background con overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(13, 13, 13, 0.9), rgba(26, 58, 64, 0.8)), url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1600')`,
        }}
      />
      
      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-negro-carbon/50 to-negro-carbon/70" />

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl">
        {/* Logo Emblema */}
        <div className="mb-12">
          <div className="w-[120px] h-[120px] bg-oro-sutil mx-auto flex items-center justify-center font-montserrat font-extrabold text-[3.5rem] text-negro-carbon tracking-tighter mb-6">
            HN
          </div>
          <div className="font-montserrat font-extrabold text-xl tracking-[0.2em] uppercase">
            <span className="block text-blanco-puro">HOMBRE</span>
            <span className="block text-oro-sutil mt-1">NÓMADA</span>
          </div>
          <div className="w-[200px] h-[1px] bg-gris-acero mx-auto mt-6 mb-2" />
          <div className="text-gris-acero text-xs tracking-[0.15em] uppercase">
            Tecnología • Cuidado • Estilo
          </div>
        </div>

        {/* Main Headline */}
        <h1 className="text-5xl md:text-7xl font-montserrat font-extrabold uppercase leading-tight mb-8">
          Para el Hombre<br />en Movimiento
        </h1>

        {/* Description */}
        <p className="text-lg md:text-xl text-gris-acero leading-relaxed mb-12 max-w-2xl mx-auto">
          Productos inteligentes, prácticos y premium para mejorar tu día a día:
          gadgets, movilidad, grooming, EDC y accesorios de carácter.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link 
            href="#categorias"
            className="px-12 py-4 bg-oro-sutil text-negro-carbon font-montserrat font-semibold tracking-wider hover:bg-blanco-puro transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-oro-sutil/30"
          >
            Descubrir la Tienda
          </Link>
          <Link 
            href="#historia"
            className="px-12 py-4 border-2 border-gris-acero text-blanco-puro font-montserrat font-semibold tracking-wider hover:border-oro-sutil hover:text-oro-sutil transition-all"
          >
            Nuestra Historia
          </Link>
        </div>
      </div>
    </section>
  )
}
