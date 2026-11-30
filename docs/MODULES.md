<div align="center">

# 📦 Documentación de Módulos — PokéDex Web App

[![Módulos](https://img.shields.io/badge/Módulos-13_Activos-CC0000?style=for-the-badge)](./MODULES.md)
[![PokéAPI](https://img.shields.io/badge/Data-PokéAPI_v2_%2B_GraphQL-EF5350?style=for-the-badge)](https://pokeapi.co/)

[⬅️ Volver al README](../README.md) · [🏗️ Ver Arquitectura](./ARCHITECTURE.md) · [📄 Licencia](../LICENSE)

</div>

---

La aplicación está organizada en **13 módulos funcionales** accesibles desde la barra de navegación y desde el carrusel infinito **Sistema de Recursos** en el Home.

| # | Módulo | Ruta | Color Acento | Descripción breve |
| :---: | :--- | :--- | :---: | :--- |
| **01** | **Pokédex** | `/pokemon` | `#CC0000` | Explorador completo con filtros avanzados, búsqueda fuzzy y vistas Grid/Tabla |
| **02** | **Tipos** | `/types` | `#2F80D9` | Tabla de efectividad de tipos, debilidades, resistencias e inmunidades |
| **03** | **Locaciones** | `/locations` | `#4CAF2E` | Regiones, áreas de encuentro y Pokémon disponibles por zona |
| **04** | **Generaciones** | `/generations` | `#7E57C2` | Recorrido por generaciones, juegos principales y Pokémon introducidos |
| **05** | **Movimientos** | `/moves` | `#F2A900` | Catálogo de ataques físicos, especiales y de estado con potencia y precisión |
| **06** | **Habilidades** | `/abilities` | `#39B7C8` | Listado de habilidades, efectos en combate y Pokémon que las poseen |
| **07** | **Naturalezas** | `/natures` | `#F05278` | Matriz de naturalezas con estadísticas potenciadas (+10%) y reducidas (-10%) |
| **08** | **TMs / MOs** | `/machines` | `#888888` | Máquinas Técnicas y Ocultas por generación y movimiento asociado |
| **09** | **Objetos** | `/items` | `#F97316` | Inventario de objetos curativos, evolutivos, equipables y Pokéballs |
| **10** | **Bayas** | `/berries` | `#4CAF2E` | Catálogo de bayas, sabores, tiempos de crecimiento y efectos |
| **11** | **Comparador** | `/compare` | `#2F80D9` | Comparación lado a lado de estadísticas base y gráficas radar (`Recharts`) |
| **12** | **Constructor** | `/team-builder` | `#7E57C2` | Creador de equipos de hasta 6 Pokémon con análisis de cobertura |
| **13** | **Favoritos** | `/favorites` | `#F05278` | Colección personal persistente de Pokémon guardados |

---

## Detalle por Módulo

### 🔴 01. Pokédex (`/pokemon` y `/pokemon/[id]`)
- **Fuente de datos**: `usePokemonIndex.ts` (GraphQL `v1beta2`) + `src/lib/api/pokemon.ts` (REST).
- **Características**:
  - Búsqueda instantánea tolerante a errores con `Fuse.js`.
  - Filtros sincronizados en URL (`nuqs`): tipo, generación, rareza (Legendario, Mítico, Bebé), evolución, rango físico (altura/peso) y estadísticas mínimas.
  - Modo **Shiny** global y cambio entre vista **Grid** y **Tabla**.
  - Ficha de detalle (`/pokemon/[id]`) con stats animados, cadena evolutiva, movimientos, habilidades y reproducción de *cry* con `Howler`.

### 🔵 02. Tipos (`/types`)
- **Fuente de datos**: `src/lib/api/types.ts`.
- **Características**: Matriz interactiva de los 18 tipos elementales, relaciones ofensivas/defensivas (`x2`, `x0.5`, `x0`) y listado de Pokémon y movimientos por tipo.

### 🟢 03. Locaciones (`/locations`)
- **Fuente de datos**: `src/lib/api/locations.ts`.
- **Características**: Exploración por regiones del mundo Pokémon (Kanto, Johto, Hoenn, etc.) y áreas con encuentros salvajes.

### 🟣 04. Generaciones (`/generations`)
- **Fuente de datos**: `src/lib/api/generations.ts`.
- **Características**: Línea temporal por generación con juegos asociados, región principal y especies introducidas.

### 🟡 05. Movimientos (`/moves`)
- **Fuente de datos**: `src/lib/api/moves.ts` + `useMovesStore.ts`.
- **Características**: Filtrado por categoría (Físico, Especial, Estado), tipo, potencia, precisión y PP.

### 🩵 06. Habilidades (`/abilities`)
- **Fuente de datos**: `src/lib/api/abilities.ts`.
- **Características**: Descripción de efectos dentro y fuera de combate y listado de Pokémon compatibles (normales y ocultas).

### 🌸 07. Naturalezas (`/natures`)
- **Fuente de datos**: `src/lib/api/natures.ts`.
- **Características**: Tabla visual clara de las 25 naturalezas y su impacto en Ataque, Defensa, At. Esp., Def. Esp. y Velocidad.

### ⚙️ 08. TMs / MOs (`/machines`)
- **Fuente de datos**: `src/lib/api/machines.ts`.
- **Características**: Búsqueda de Máquinas Técnicas y Ocultas vinculadas a su movimiento y versión de juego.

### 🟠 09. Objetos (`/items`)
- **Fuente de datos**: `src/lib/api/items.ts`.
- **Características**: Categorías de objetos, sprites oficiales, costo y descripción de efectos.

### 🫐 10. Bayas (`/berries`)
- **Fuente de datos**: `src/lib/api/berries.ts`.
- **Características**: Detalles de firmeza, potencia de *Natural Gift*, sabores y utilidad en combate.

### ⚔️ 11. Comparador (`/compare`)
- **Fuente de datos**: `src/lib/api/compare.ts` + `compare.store.ts`.
- **Características**: Selección de múltiples Pokémon para comparar estadísticas base mediante gráficos radar y barras con `Recharts`.

### 🧩 12. Constructor de Equipos (`/team-builder`)
- **Fuente de datos**: `src/lib/api/team-builder.ts` + `teamBuilderStore.ts`.
- **Características**: Armado de equipo de 6 slots, análisis de debilidades/resistencias compartidas y cobertura ofensiva.

### 💖 13. Favoritos (`/favorites`)
- **Fuente de datos**: `favorites.store.ts` (Zustand con persistencia).
- **Características**: Acceso rápido a los Pokémon marcados como favoritos desde cualquier vista.
