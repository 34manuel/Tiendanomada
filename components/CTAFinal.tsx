import Link from 'next/link'

export default function CTAFinal() {
  return (
    <section className="py-32 px-6 text-center bg-gradient-to-br from-negro-carbon to-azul-petroleo">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-montserrat font-extrabold uppercase mb-8">
          Prepárate para el movimiento.
        </h2>

        <p className="text-xl md:text-2xl text-gris-acero leading-relaxed mb-8">
          No importa si estás en carretera, en oficina, en casa o viajando…
          Siempre hay una versión mejor de ti mismo esperando salir.
        </p>

        <p className="text-2xl md:text-3xl font-montserrat font-bold text-oro-sutil mb-12">
          Bienvenido a Hombre Nómada.
        </p>

        <Link 
          href="#categorias"
          className="inline-block px-16 py-5 bg-oro-sutil text-negro-carbon font-montserrat font-semibold text-xl tracking-wider hover:bg-blanco-puro transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-oro-sutil/40"
        >
          Descubrir la Tienda
        </Link>
      </div>
    </section>
  )
}
