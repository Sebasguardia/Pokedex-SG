<div align="center">

<!-- Banner animado SVG -->
<img src="https://readme-typing-svg.demolab.com?font=Press+Start+2P&size=24&duration=3000&pause=1000&color=CC0000&center=true&vCenter=true&width=720&lines=POK%C3%89DEX+WEB+APP;EXPLORA+EL+UNIVERSO+POK%C3%89MON;NEXT.JS+14+%C2%B7+TYPESCRIPT+%C2%B7+TAILWIND" alt="PokéDex Web App" />

<p align="center">
  <strong>Enciclopedia Pokémon interactiva con estética Pixel Neo-Brutalista, filtros instantáneos, comparador de combate y constructor de equipos.</strong>
</p>

<!-- Badges principales -->
<p align="center">
  <img src="https://img.shields.io/badge/Next.js-14.2.0-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=111111" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/PokéAPI-REST_%2B_GraphQL-CC0000?style=for-the-badge" alt="PokéAPI" />
  <img src="https://img.shields.io/badge/License-MIT-4CAF2E?style=for-the-badge" alt="MIT License" />
</p>

<p align="center">
  <a href="#-características-principales">Características</a> •
  <a href="#-stack-tecnológico">Stack Tecnológico</a> •
  <a href="#-módulos-y-documentación">Módulos</a> •
  <a href="#-arquitectura">Arquitectura</a> •
  <a href="#-instalación-y-uso">Instalación</a> •
  <a href="./LICENSE">Licencia</a>
</p>

</div>

---

## ✨ Características Principales

- 🔴 **Estética Pixel Neo-Brutalista**: Interfaz inspirada en la Pokédex clásica con `Press Start 2P` + `Nunito`, bordes marcados `#111111`, sombras sólidas y soporte **Dark / Light Mode** (`next-themes`).
- ⚡ **Búsqueda y Filtrado Instantáneo**: Índice global vía **GraphQL (`v1beta2`)** + búsqueda fuzzy con **Fuse.js** y filtros sincronizados en la URL con **nuqs**.
- 🎠 **Carrusel Infinito en Home**: Sección *Sistema de Recursos* con 13 tarjetas interactivas, íconos pixel-art y animaciones con **Framer Motion**.
- 📊 **Visualización y Audio**: Gráficos radar con **Recharts**, contadores animados con **NumberFlow** y reproducción de *cries* oficiales con **Howler**.
- 🧩 **Herramientas de Combate**: Comparador de estadísticas lado a lado, matriz de naturalezas, tabla de efectividad de tipos y constructor de equipos de 6 Pokémon.

---

## 🛠️ Stack Tecnológico

### Core & Estilos
![Next.js](https://img.shields.io/badge/Next.js_14.2-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_18-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript_5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_3.4-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)
![PostCSS](https://img.shields.io/badge/PostCSS-DD3A0A?style=flat-square&logo=postcss&logoColor=white)
![Radix UI](https://img.shields.io/badge/Radix_UI-161618?style=flat-square&logo=radixui&logoColor=white)

### Estado, Datos & Utilidades
![TanStack Query](https://img.shields.io/badge/TanStack_Query_v5-FF4154?style=flat-square&logo=reactquery&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand_v5-443E38?style=flat-square)
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=flat-square&logo=axios&logoColor=white)
![nuqs](https://img.shields.io/badge/nuqs_(URL_State)-111111?style=flat-square)
![Fuse.js](https://img.shields.io/badge/Fuse.js-F2A900?style=flat-square)
![TanStack Virtual](https://img.shields.io/badge/TanStack_Virtual-007ACC?style=flat-square)

### Animación, Gráficas & Audio
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=flat-square&logo=framer&logoColor=white)
![Recharts](https://img.shields.io/badge/Recharts-22B5BF?style=flat-square)
![NumberFlow](https://img.shields.io/badge/NumberFlow-7E57C2?style=flat-square)
![Howler.js](https://img.shields.io/badge/Howler.js-F97316?style=flat-square)
![Lucide](https://img.shields.io/badge/Lucide_Icons-F56565?style=flat-square)

<details>
<summary><strong>📋 Ver tabla detallada de dependencias</strong></summary>

| Categoría | Paquetes | Uso |
| :--- | :--- | :--- |
| **Framework** | `next` (`14.2.0`), `react` (`^18`), `typescript` (`^5`) | App Router, SSR/CSR y tipado estático |
| **UI & Accesibilidad** | `@radix-ui/react-*` (16 primitivos), `lucide-react`, `react-icons` | Modales, tabs, selects, sliders, tooltips y menús accesibles |
| **Estilos** | `tailwindcss`, `tailwindcss-animate`, `clsx`, `tailwind-merge`, `class-variance-authority`, `next-themes` | Sistema de diseño utility-first, variantes y modo oscuro/claro |
| **Data & Estado** | `@tanstack/react-query`, `zustand`, `axios`, `nuqs` | Caching de PokéAPI, stores persistentes y estado en URL |
| **Rendimiento & Búsqueda** | `@tanstack/react-virtual`, `fuse.js` | Virtualización de listas largas y búsqueda fuzzy |
| **Gráficas, Motion & Audio** | `recharts`, `framer-motion`, `@number-flow/react`, `howler` | Radar charts, transiciones, números animados y audio |

</details>

---

## 📦 Módulos y Documentación

El proyecto cuenta con **13 módulos principales**. Para ver el detalle completo de rutas, hooks, stores y funcionalidades de cada uno, consulta la documentación dedicada:

👉 **[Ver Documentación Completa de Módulos (`docs/MODULES.md`)](./docs/MODULES.md)**

| Módulos de Exploración | Módulos de Combate & Datos | Herramientas |
| :--- | :--- | :--- |
| 🔴 `01` [Pokédex](./docs/MODULES.md#-01-pokédex-pokemon-y-pokemonid) | 🟡 `05` [Movimientos](./docs/MODULES.md#-05-movimientos-moves) | ⚔️ `11` [Comparador](./docs/MODULES.md#-11-comparador-compare) |
| 🔵 `02` [Tipos](./docs/MODULES.md#-02-tipos-types) | 🩵 `06` [Habilidades](./docs/MODULES.md#-06-habilidades-abilities) | 🧩 `12` [Constructor de Equipos](./docs/MODULES.md#-12-constructor-de-equipos-team-builder) |
| 🟢 `03` [Locaciones](./docs/MODULES.md#-03-locaciones-locations) | 🌸 `07` [Naturalezas](./docs/MODULES.md#-07-naturalezas-natures) | 💖 `13` [Favoritos](./docs/MODULES.md#-13-favoritos-favorites) |
| 🟣 `04` [Generaciones](./docs/MODULES.md#-04-generaciones-generations) | ⚙️ `08` [TMs / MOs](./docs/MODULES.md#-08-tms--mos-machines) | 🟠 `09` [Objetos](./docs/MODULES.md#-09-objetos-items) · 🫐 `10` [Bayas](./docs/MODULES.md#-10-bayas-berries) |

---

## 🏗️ Arquitectura

La aplicación separa la capa de UI (`src/app`, `src/components`), la capa de datos híbrida **REST + GraphQL** (`src/lib/api`, `src/lib/hooks`) y la gestión de estado con **Zustand + nuqs** (`src/lib/store`).

```mermaid
flowchart LR
    UI["UI (App Router + Radix + Framer Motion)"] --> State["Estado (Zustand + nuqs)"]
    UI --> Query["TanStack React Query v5"]
    Query --> GQL["PokéAPI GraphQL v1beta2"]
    Query --> REST["PokéAPI REST v2 (Axios)"]
```

👉 **[Ver Arquitectura Detallada (`docs/ARCHITECTURE.md`)](./docs/ARCHITECTURE.md)**

---

## 🚀 Instalación y Uso

```bash
# 1. Entrar al proyecto
cd pokedex-app

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### Scripts disponibles
- `npm run dev` — Inicia el entorno de desarrollo.
- `npm run build` — Genera el build de producción.
- `npm run start` — Ejecuta el build de producción.
- `npm run lint` — Ejecuta ESLint sobre el proyecto.

---

## 📄 Licencia

Este proyecto está bajo la **Licencia MIT**. Consulta el archivo [LICENSE](./LICENSE) para más detalles.
