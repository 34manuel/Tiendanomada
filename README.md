# Hombre Nómada - Next.js 14

Sitio web oficial de **Hombre Nómada** - Tecnología, Cuidado y Estilo para el Hombre en Movimiento.

## 🚀 Stack Tecnológico

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **React 18**

## 🎨 Características

- ✅ Diseño responsive y mobile-first
- ✅ SEO optimizado con metadata
- ✅ Performance optimizada
- ✅ Componentes modulares y reutilizables
- ✅ Tipado fuerte con TypeScript
- ✅ Logo oficial integrado (Emblema Minimalista HN)
- ✅ Paleta de colores premium
- ✅ Animaciones suaves y profesionales

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Correr en desarrollo
npm run dev

# Build para producción
npm run build

# Iniciar servidor de producción
npm start
```

El sitio estará disponible en [http://localhost:3000](http://localhost:3000)

## 📁 Estructura del Proyecto

```
hombre-nomada-nextjs/
├── app/
│   ├── layout.tsx          # Layout principal con fuentes y metadata
│   ├── page.tsx            # Página principal
│   └── globals.css         # Estilos globales
├── components/
│   ├── Header.tsx          # Header con logo y navegación
│   ├── Hero.tsx            # Hero section con logo emblema
│   ├── Propuesta.tsx       # Propuesta de valor
│   ├── Categorias.tsx      # Grid de categorías
│   ├── Productos.tsx       # Productos destacados
│   ├── Historia.tsx        # Historia de marca
│   ├── Beneficios.tsx      # Beneficios
│   ├── CTAFinal.tsx        # Call to action final
│   └── Footer.tsx          # Footer con logo y links
├── public/                 # Assets estáticos
├── tailwind.config.js      # Configuración de Tailwind
├── tsconfig.json           # Configuración de TypeScript
└── package.json            # Dependencias

```

## 🎨 Paleta de Colores

```css
--negro-carbon: #0D0D0D
--gris-acero: #C7C7C7
--cafe-cuero: #5A4632
--oro-sutil: #D6A550
--azul-petroleo: #1A3A40
--blanco-puro: #FFFFFF
```

## 🔤 Tipografía

- **Montserrat** (ExtraBold 800, Bold 700, SemiBold 600, Regular 400) - Títulos
- **Inter** (SemiBold 600, Medium 500, Regular 400) - Cuerpo de texto

## 🚀 Deploy en Vercel

1. Crea una cuenta en [Vercel](https://vercel.com)
2. Conecta tu repositorio de GitHub
3. Vercel detectará automáticamente Next.js
4. Click en "Deploy"

O usa el CLI de Vercel:

```bash
npm install -g vercel
vercel
```

## 📝 Próximos Pasos

- [ ] Integrar sistema de productos (Shopify/Commerce.js)
- [ ] Agregar carrito de compras
- [ ] Implementar sistema de búsqueda
- [ ] Conectar newsletter con servicio de email
- [ ] Agregar Analytics (Google Analytics / Vercel Analytics)
- [ ] Implementar páginas dinámicas por categoría
- [ ] Agregar blog/contenido
- [ ] Integrar pasarela de pagos

## 🛠 Personalización

Para personalizar el sitio:

1. **Colores**: Edita `tailwind.config.js`
2. **Tipografía**: Modifica `app/layout.tsx`
3. **Componentes**: Cada componente está en `components/`
4. **Metadata SEO**: Actualiza `app/layout.tsx`

## 📄 Licencia

© 2024 Hombre Nómada. Todos los derechos reservados.

---

**Desarrollado con 💪 para el hombre que avanza.**
