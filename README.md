# BeraK - Centro Recreacional | Landing Page (React + Tailwind CSS)

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Framer Motion](https://img.shields.io/badge/framer--motion-black.svg?style=for-the-badge&logo=framer&logoColor=blue)

Desarrollo frontend de una **Landing Page Premium y Altamente Interactiva** para el Centro Recreacional "BeraK", ubicado en Talara, Piura, Perú. 

Este proyecto fue construido utilizando una arquitectura basada en componentes modulares en React, un motor de construcción ultrarrápido (Vite) y el paradigma de utilidades "utility-first" de Tailwind CSS v4 para estilización, logrando un diseño moderno con enfoque en *glassmorphism*, micro-interacciones espaciales y óptimo rendimiento.

## 🚀 Stack Tecnológico

- **Core:** React 19 (Functional Components, Hooks)
- **Bundler / Tooling:** Vite
- **Estilización:** Tailwind CSS v4 (Motor `tailwindcss/vite`)
- **Animaciones:** Framer Motion (Animaciones declarativas, *Intersection Observers* para animaciones vinculadas al scroll y viewport)
- **Iconografía:** Lucide React (Renderizado de SVGs escalables y ligeros)
- **Tipografía:** UI local persistente mediante importaciones de Google Fonts (`Inter` y `Outfit`) con variables customizadas en raíz CSS (`@theme`).

## 🧠 Arquitectura Frontend & Features Técnicos

El código fue estructurado siguiendo el principio de "Separation of Concerns" (SoC), dividiendo la landing page en componentes independientes de fácil mutabilidad y mantenimiento:

1. **`Navbar`**: Navegación de estado persistente que intercepta eventos del BOM (`window.scrollY`) para transicionar el estado del DOM entre un header traslúcido y un efecto *frosted-glass* oscuro.
2. **`Hero`**: Renderizado de primer nivel (Above-the-fold) optimizado con backgrounds embebidos, capas de degradados CSS (`mix-blend-multiply`), y despliegue del LCP (Largest Contentful Paint) secuenciado mediante Framer Motion.
3. **`About`**: Implementación de un custom Hook (`useInView`) acoplado a un `requestAnimationFrame` que desencadena un efecto tipográfico de contador incremental en base al renderizado tardío (Lazy-load interaction).
4. **`Services`**: Grid responsivo (CSS Grid Layout) con matrices semánticas de subcomponentes. Implementación de eventos sintéticos `whileHover` y `whileInView`.
5. **`Gallery`**: Algoritmo visual tipo *Masonry Layout* de forma nativa mediante directivas `col-span` y `row-span` estructuradas en el grid, con overlays generados via CSS Grid.
6. **`Testimonials`**: Componentes dinámicos alimentados por data structures en JSON que iteran sobre arrays indexados para generar puntajes de estrellas.
7. **`Contact` & `WhatsAppButton`**: Integración condicional y generación de links dinámicos parametrizados (`encodeURIComponent`) conectados nativamente con la API Wa.me. Embed nativo con iFrame para geolocalización de Google Maps.
8. **`ScrollToTop`**: Manejo de eventos de ventana para revelar y desmontar interacciones UI mediante `AnimatePresence` del DOM virtual.

## ⚙️ Optimización UI/UX

- **Glassmorphism:** Uso intensivo de `backdrop-blur-md`, fondos rgba con transparencia alfa (`bg-white/70`, `bg-slate-900/70`) y sombreados variables con utilidades como `shadow-pool-500/30`.
- **Performance:** Minimización de recálculos de estilos y de Layout Thrashing. Reutilización de assets de formato WebP/PNG locales empaquetados como ES Modules.
- **Responsive Layouts:** Utilización exhaustiva de breakpoints (`sm`, `md`, `lg`) y flex-wrap logic para adaptabilidad cross-device, evitando "Cumulative Layout Shifts" (CLS).

## 💻 Instalación y Ejecución

Ruta para desarrollo local:

```bash
# Instalar dependencias del árbol de paquetes
npm install

# Levantar ambiente de desarrollo con Hot Module Replacement (HMR)
npm run dev

# Empaquetado y transpilación a ESBuild estático para producción
npm run build
```

---
*Desarrollado y mantenido implementando los más altos estándares de UI/UX y Clean Code.*
