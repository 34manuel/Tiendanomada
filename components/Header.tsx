'use client'

import Link from 'next/link'

export default function Header() {
  return (
    <header className="fixed top-0 w-full bg-negro-carbon/95 backdrop-blur-md z-50 border-b border-oro-sutil/20">
      <nav className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-4 group">
          <div className="w-[50px] h-[50px] bg-oro-sutil flex items-center justify-center font-montserrat font-extrabold text-[1.3rem] text-negro-carbon tracking-tighter transition-transform group-hover:scale-105">
            HN
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-montserrat font-extrabold text-base tracking-[0.15em] text-blanco-puro">
              HOMBRE
            </span>
            <span className="font-montserrat font-extrabold text-base tracking-[0.15em] text-oro-sutil">
              NÓMADA
            </span>
          </div>
        </Link>

        {/* Navigation */}
        <ul className="hidden md:flex gap-10 items-center">
          <li>
            <Link 
              href="#categorias" 
              className="text-gris-acero hover:text-oro-sutil transition-colors font-medium text-[0.95rem]"
            >
              Categorías
            </Link>
          </li>
          <li>
            <Link 
              href="#productos" 
              className="text-gris-acero hover:text-oro-sutil transition-colors font-medium text-[0.95rem]"
            >
              Productos
            </Link>
          </li>
          <li>
            <Link 
              href="#historia" 
              className="text-gris-acero hover:text-oro-sutil transition-colors font-medium text-[0.95rem]"
            >
              Nosotros
            </Link>
          </li>
          <li>
            <Link 
              href="#contacto" 
              className="text-gris-acero hover:text-oro-sutil transition-colors font-medium text-[0.95rem]"
            >
              Contacto
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}
