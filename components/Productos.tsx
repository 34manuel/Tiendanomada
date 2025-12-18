export default function Productos() {
  const productos = [
    { icon: "📹", nombre: "Dashcam Compacta 1080p", precio: "$1,299" },
    { icon: "💳", nombre: "Cartera Slim RFID", precio: "$799" },
    { icon: "💧", nombre: "Aceite de Barba Premium", precio: "$449" },
    { icon: "🔧", nombre: "Multiherramienta Titanium 12 en 1", precio: "$1,599" },
    { icon: "🔥", nombre: "Mechero Jet Flame", precio: "$599" },
    { icon: "✨", nombre: "Hidratante Facial Masculino '60 segundos'", precio: "$549" },
    { icon: "🎒", nombre: "Mochila EDC Urbana", precio: "$2,199" }
  ]

  return (
    <section id="productos" className="py-24 px-6 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-montserrat font-extrabold text-center uppercase mb-4">
          Selección del Fundador
        </h2>
        <p className="text-center text-xl text-gris-acero mb-16">
          Lo mejor para empezar tu viaje nómada
        </p>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {productos.map((prod, index) => (
            <div 
              key={index}
              className="bg-[#1a1a1a] border border-gris-acero/10 overflow-hidden group hover:-translate-y-2 hover:shadow-2xl hover:shadow-oro-sutil/15 transition-all duration-300"
            >
              {/* Imagen placeholder */}
              <div className="h-72 bg-gradient-to-br from-azul-petroleo to-cafe-cuero flex items-center justify-center text-8xl opacity-30 group-hover:opacity-50 transition-opacity">
                {prod.icon}
              </div>
              
              {/* Info */}
              <div className="p-6">
                <h4 className="text-xl font-montserrat font-bold mb-2 text-blanco-puro">
                  {prod.nombre}
                </h4>
                <p className="text-oro-sutil font-montserrat font-bold text-2xl mt-4">
                  {prod.precio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
