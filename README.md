# Semana ¡Oh, basura tecnológica! — Dale Play

Landing page para la iniciativa de reciclaje de residuos tecnológicos del **20 al 24 de abril de 2026**, organizada por Dale Play, Hispa y Obel.

## Stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS 4
- Motion (Framer Motion) para animaciones
- Lucide React para iconos

## Estructura del proyecto

```
BasuraSemanal/
├── public/
│   └── logos/
│       ├── dale-play.png   ← logo Dale Play
│       ├── hispa.png       ← logo Hispa
│       └── obel.png        ← logo Obel
├── src/
│   ├── App.tsx             ← componente principal (landing completa)
│   ├── main.tsx            ← entry point
│   └── index.css           ← tema + tailwind
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Setup local

Requisitos: Node.js ≥ 18

```bash
npm install
npm run dev
```

Abre `http://localhost:3000`.

## Logos

Colocá los 3 archivos PNG en `public/logos/` con estos nombres exactos:

- `public/logos/dale-play.png`
- `public/logos/hispa.png`
- `public/logos/obel.png`

Recomendación: PNG con fondo transparente, alto mínimo 80px.

## Build

```bash
npm run build      # genera /dist
npm run preview    # preview del build
```
