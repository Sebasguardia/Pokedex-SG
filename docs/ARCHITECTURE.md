<div align="center">

# 🏗️ Arquitectura del Sistema — PokéDex Web App

[![Next.js](https://img.shields.io/badge/Next.js-14.2.0-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React Query](https://img.shields.io/badge/TanStack_Query-v5-FF4154?style=for-the-badge&logo=reactquery&logoColor=white)](https://tanstack.com/query)
[![Zustand](https://img.shields.io/badge/Zustand-v5-443E38?style=for-the-badge)](https://zustand-demo.pmnd.rs/)

[⬅️ Volver al README](../README.md) · [📦 Ver Módulos](./MODULES.md) · [📄 Licencia](../LICENSE)

</div>

---

## 1. Visión General de la Arquitectura

La aplicación sigue una arquitectura modular basada en **Next.js 14 App Router**, separando claramente:

1. **Capa de Presentación (`src/app` + `src/components`)**: Rutas por recurso y componentes desacoplados por dominio.
2. **Capa de Datos (`src/lib/api` + `src/lib/hooks`)**: Consumo híbrido de **PokéAPI REST v2** (via `axios`) y **PokéAPI GraphQL v1beta2** (para el índice global de 1000+ Pokémon), gestionado con **TanStack React Query v5**.
3. **Capa de Estado (`src/lib/store` + `nuqs`)**: Estado persistente en cliente con **Zustand** y estado sincronizado en URL con **nuqs**.
4. **Capa Visual (`src/components/shared` + `src/components/ui`)**: Primitivos accesibles de **Radix UI**, animaciones con **Framer Motion** y tipografía retro (`Press Start 2P` + `Nunito`).

```mermaid
flowchart TD
    User["👤 Usuario / Navegador"] --> AppRouter["Next.js 14 App Router (src/app)"]
    AppRouter --> Components["Componentes por Módulo (src/components)"]
    Components --> URLState["nuqs (Filtros & Paginación en URL)"]
    Components --> ClientStore["Zustand (Favoritos, Comparador, Team Builder, UI)"]
    Components --> Hooks["React Query Hooks (src/lib/hooks)"]
    Hooks --> REST["PokéAPI REST v2 (src/lib/api/*.ts via Axios)"]
    Hooks --> GraphQL["PokéAPI GraphQL v1beta2 (usePokemonIndex.ts)"]
```

---

## 2. Estructura de Directorios

```text
pokedex-app/
├── public/
│   └── images/
│       └── home-cards/          # Íconos pixel-art PNG para las tarjetas del Home
├── docs/
│   ├── ARCHITECTURE.md          # Documentación de arquitectura (este archivo)
│   └── MODULES.md               # Documentación detallada de los 13 módulos
├── src/
│   ├── app/                     # Rutas App Router (13 módulos + Home)
│   │   ├── pokemon/             # /pokemon y /pokemon/[id]
│   │   ├── types/               # /types y /types/[id]
│   │   ├── locations/           # /locations
│   │   ├── generations/         # /generations
│   │   ├── moves/               # /moves
│   │   ├── abilities/           # /abilities
│   │   ├── natures/             # /natures
│   │   ├── machines/            # /machines
│   │   ├── items/               # /items
│   │   ├── berries/             # /berries
│   │   ├── compare/             # /compare
│   │   ├── team-builder/        # /team-builder
│   │   └── favorites/           # /favorites
│   ├── components/
│   │   ├── home/                # Hero, carrusel infinito y tarjetas pixel-art
│   │   ├── layout/              # Navbar, footer, navegación global y búsqueda
│   │   ├── shared/              # Transiciones, badges, paginación, loaders
│   │   ├── ui/                  # Primitivos estilizados sobre Radix UI
│   │   └── <modulo>/            # Componentes específicos de cada módulo
│   └── lib/
│       ├── api/                 # Clientes HTTP (client.ts + endpoints por módulo)
│       ├── constants/           # Colores de tipos, IDs especiales, constantes UI
│       ├── hooks/               # Custom hooks con React Query y utilidades
│       ├── store/               # Stores de Zustand
│       └── utils/               # Helpers de formateo, metadata y clases CSS
├── LICENSE
└── README.md
```

---

## 3. Estrategia de Data Fetching

### Consumo Híbrido: GraphQL + REST
Para evitar cientos de peticiones individuales al filtrar la Pokédex completa, la app combina dos estrategias:

| Estrategia | Endpoint / Cliente | Uso principal | Ventaja |
| :--- | :--- | :--- | :--- |
| **GraphQL** | `https://graphql.pokeapi.co/v1beta2` (`usePokemonIndex.ts`) | Carga única del índice global (`id`, `name`, `types`, `stats`, `weight`, `height`, evolución) | Filtrado, ordenamiento y búsqueda fuzzy (`Fuse.js`) instantáneos en cliente |
| **REST v2** | `https://pokeapi.co/api/v2` (`src/lib/api/client.ts` con `axios`) | Detalle completo de Pokémon, movimientos, habilidades, objetos, locaciones, bayas, TMs | Cacheo granular por recurso con `@tanstack/react-query` |

### Caching y Virtualización
- **TanStack React Query v5**: `staleTime: Infinity` y `gcTime: Infinity` en índices estáticos como `usePokemonIndex` para evitar refetch innecesario.
- **TanStack React Virtual**: Virtualización de grillas y listas extensas para mantener 60 FPS incluso con 1,000+ elementos.
- **Fuse.js**: Indexado en memoria (`useMemo`) para búsqueda tolerante a errores tipográficos.

---

## 4. Gestión de Estado

| Tipo de Estado | Tecnología | Archivos clave | Propósito |
| :--- | :--- | :--- | :--- |
| **URL State** | `nuqs` | `src/app/pokemon/page.tsx` | Sincroniza filtros (`type`, `gen`, `search`, `minHp`, `sort`, `page`, etc.) en la URL |
| **Client State** | `Zustand` | `src/lib/store/*.ts` | `favorites.store.ts`, `compare.store.ts`, `teamBuilderStore.ts`, `filter.store.ts`, `ui.store.ts`, `useMovesStore.ts` |
| **Server State** | `@tanstack/react-query` | `src/lib/hooks/**` | Caché, estados de carga y reintentos de PokéAPI |

---

## 5. Sistema de Diseño (Pixel Neo-Brutalism)

- **Paleta base**: Fondo blanco/oscuro (`next-themes`), bordes sólidos `#111111`, rojo Pokédex `#CC0000`, y acentos cromáticos por módulo.
- **Tipografía**:
  - `Press Start 2P` para títulos, numeración de tarjetas y estética retro.
  - `Nunito` para lectura cómoda en descripciones, tablas y estadísticas.
- **Motion & Audio**:
  - `framer-motion` para transiciones de página, tarjetas con elevación y carrusel interactivo.
  - `@number-flow/react` para contadores numéricos animados.
  - `howler` para reproducción de *cries* (gritos) de Pokémon.
