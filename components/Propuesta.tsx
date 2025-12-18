export default function Propuesta() {
  const valores = [
    "Gadgets que simplifican",
    "Cuidado personal sin complicarte",
    "Estilo minimalista y poderoso",
    "Accesorios premium para hombres que saben lo que quieren",
    "Movilidad inteligente para tu día a día"
  ]

  return (
    <section id="propuesta" className="py-24 px-6 bg-[#1a1a1a] border-l-4 border-oro-sutil">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-montserrat font-extrabold text-center uppercase mb-4">
          Todo lo que necesitas. En un solo lugar.
        </h2>
        
        <p className="text-center text-xl text-gris-acero leading-relaxed mb-16 max-w-4xl mx-auto">
          En Hombre Nómada entendemos tu ritmo: trabajas, manejas, viajas, creas, te mueves.
          Por eso seleccionamos productos que funcionan, que resisten, que elevan tu presencia
          y que encajan en una vida real — no perfecta, real.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {valores.map((valor, index) => (
            <div key={index} className="flex items-start gap-4">
              <span className="text-oro-sutil text-2xl font-bold">✔</span>
              <span className="text-lg text-gris-acero">{valor}</span>
            </div>
          ))}
        </div>

        <p className="text-center text-2xl text-oro-sutil font-montserrat italic mt-16">
          Porque cuidarte, verte bien y sentirte bien… también es parte del camino.
        </p>
      </div>
    </section>
  )
}
