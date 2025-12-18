'use client'

import Link from 'next/link'

export default function Categorias() {
  const categorias = [
    {
      icon: "🔧",
      titulo: "EDC & Herramientas Tácticas",
      descripcion: "Multiherramientas, navajas legales, linternas, organización inteligente."
    },
    {
      icon: "🚗",
      titulo: "Movilidad & Automóvil",
      descripcion: "Gadgets para auto, seguridad, organización, estilo en movimiento."
    },
    {
      icon: "🧔‍♂️",
      titulo: "Cuidado Personal Masculino",
      descripcion: "Rutinas rápidas, piel, barba, cabello y kits de viaje."
    },
    {
      icon: "⚡",
      titulo: "Gadgets & Tecnología",
      descripcion: "Power banks, audio, trackers, accesorios inteligentes."
    },
    {
      icon: "🕶",
      titulo: "Accesorios & Estilo",
      descripcion: "Carteras, pulseras, mochilas, relojes minimalistas."
    },
    {
      icon: "🔥",
      titulo: "Lifestyle Masculino Premium",
      descripcion: "Cortadores, mecheros, estuches y accesorios de puros."
    }
  ]

  return (
    <section id="categorias" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-montserrat font-extrabold text-center uppercase mb-4">
          Categorías
        </h2>
        <p className="text-center text-xl text-gris-acero mb-16">
          Encuentra exactamente lo que necesitas
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categorias.map((cat, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-[#1a1a1a] to-negro-carbon p-10 border border-gris-acero/10 relative overflow-hidden group hover:-translate-y-3 hover:border-oro-sutil hover:shadow-2xl hover:shadow-oro-sutil/20 transition-all duration-300"
            >
              {/* Borde animado */}
              <div className="absolute top-0 left-0 w-1 h-0 bg-oro-sutil group-hover:h-full transition-all duration-300" />
              
              <div className="text-5xl mb-4">{cat.icon}</div>
              <h3 className="text-2xl font-montserrat font-bold mb-4 text-blanco-puro">
                {cat.titulo}
              </h3>
              <p className="text-gris-acero leading-relaxed mb-6">
                {cat.descripcion}
              </p>
              <Link 
                href="#"
                className="inline-block px-8 py-3 bg-oro-sutil text-negro-carbon font-montserrat font-semibold hover:bg-blanco-puro transition-colors"
              >
                Explorar
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
