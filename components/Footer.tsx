'use client'

import Link from 'next/link'

export default function Footer() {
  return (
    <footer id="contacto" className="bg-black border-t border-gris-acero/10">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-5 gap-12 mb-12">
          {/* Logo y descripción */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-[60px] h-[60px] bg-oro-sutil flex items-center justify-center font-montserrat font-extrabold text-[1.8rem] text-negro-carbon">
                HN
              </div>
              <div>
                <div className="font-montserrat font-extrabold text-lg tracking-[0.15em] text-blanco-puro">
                  HOMBRE
                </div>
                <div className="font-montserrat font-extrabold text-lg tracking-[0.15em] text-oro-sutil">
                  NÓMADA
                </div>
              </div>
            </div>
            <p className="text-gris-acero leading-relaxed">
              Presencia, utilidad y carácter.<br />
              Para el hombre que avanza.
            </p>
          </div>

          {/* Sobre Nosotros */}
          <div>
            <h4 className="text-xl font-montserrat font-bold text-oro-sutil mb-4">
              Sobre Nosotros
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-gris-acero hover:text-blanco-puro transition-colors">
                  Nuestra Historia
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gris-acero hover:text-blanco-puro transition-colors">
                  Misión y Valores
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gris-acero hover:text-blanco-puro transition-colors">
                  Equipo
                </Link>
              </li>
            </ul>
          </div>

          {/* Categorías */}
          <div>
            <h4 className="text-xl font-montserrat font-bold text-oro-sutil mb-4">
              Categorías
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-gris-acero hover:text-blanco-puro transition-colors">
                  EDC & Táctico
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gris-acero hover:text-blanco-puro transition-colors">
                  Movilidad
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gris-acero hover:text-blanco-puro transition-colors">
                  Grooming
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gris-acero hover:text-blanco-puro transition-colors">
                  Gadgets
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gris-acero hover:text-blanco-puro transition-colors">
                  Lifestyle Premium
                </Link>
              </li>
            </ul>
          </div>

          {/* Ayuda */}
          <div>
            <h4 className="text-xl font-montserrat font-bold text-oro-sutil mb-4">
              Ayuda
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-gris-acero hover:text-blanco-puro transition-colors">
                  Preguntas Frecuentes
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gris-acero hover:text-blanco-puro transition-colors">
                  Políticas de Envíos
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gris-acero hover:text-blanco-puro transition-colors">
                  Devoluciones
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gris-acero hover:text-blanco-puro transition-colors">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-gris-acero/10 pt-12 mb-12">
          <div className="max-w-2xl mx-auto text-center">
            <h4 className="text-2xl font-montserrat font-bold text-oro-sutil mb-4">
              Newsletter
            </h4>
            <p className="text-gris-acero mb-6">
              Recibe novedades diseñadas para el hombre moderno.
            </p>
            <div className="flex gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Tu correo electrónico"
                className="flex-1 px-6 py-3 bg-[#1a1a1a] border border-gris-acero/20 text-blanco-puro focus:outline-none focus:border-oro-sutil"
              />
              <button className="px-8 py-3 bg-oro-sutil text-negro-carbon font-montserrat font-semibold hover:bg-blanco-puro transition-colors">
                Suscribirme
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gris-acero/10 pt-8 text-center">
          <div className="flex justify-center gap-6 mb-6 text-gris-acero">
            <a href="#" className="hover:text-oro-sutil transition-colors">
              📷 Instagram
            </a>
            <a href="#" className="hover:text-oro-sutil transition-colors">
              🎵 TikTok
            </a>
            <a href="#" className="hover:text-oro-sutil transition-colors">
              📺 YouTube
            </a>
          </div>
          <p className="text-gris-acero text-sm">
            © 2024 Hombre Nómada. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
