# Páginas sitio web OC

Sitio estático que reúne los rediseños web del Observatorio del Cáncer:

| Ruta | Página |
|---|---|
| `/esperanza-rosa/` | Rediseño web — Esperanza Rosa |
| `/usafiltro/` | Rediseño web — Campaña #UsaFiltro |
| `/atrevete/` | Rediseño web — Atrévete |
| `/escritura-colectiva/` | Escritura Colectiva 2025 — Sesiones Yara Yara |
| `/convergencia/` | CONVERGENCIA — Landing etapa 1 (+ subpáginas) |

- `assets/runtime.js`: motor que renderiza las páginas exportadas desde Claude Design.
- `assets/ds/`: tokens, componentes y logos del sistema de diseño del Observatorio.
- `assets/img/`: imágenes de las páginas.

No requiere build: Netlify publica la carpeta raíz tal cual (`netlify.toml`).
