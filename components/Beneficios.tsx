export default function Beneficios() {
  const beneficios = [
    "Productos seleccionados personalmente",
    "Envíos rápidos",
    "Pagos seguros",
    "Calidad verificada",
    "Estilo premium sin complicaciones",
    "Pensado para la vida real"
  ]

  return (
    <section className="py-24 px-6 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-montserrat font-extrabold text-center uppercase mb-16">
          Por qué elegir Hombre Nómada
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-12 text-center">
          {beneficios.map((beneficio, index) => (
            <div key={index} className="p-8">
              <div className="text-oro-sutil text-5xl font-bold mb-6">✔</div>
              <p className="text-lg text-gris-acero">{beneficio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
