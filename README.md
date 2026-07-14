# Template - Asistente Revisión de Pagos AREP

### Cesar Fernandez
#### 3336203
##### TECNOLOGÍA EN ANÁLISIS Y DESARROLLO DE SOFTWARE

Plantilla HTML/CSS/JS con Tailwind CSS, PostCSS, diseño modular y código vanilla sin compilación JS.

## Stack

- Tailwind CSS + PostCSS (postcss-import, postcss-nested, autoprefixer, cssnano)
- Inter font via fonts.bunny.net
- Iconify via CDN (`<iconify-icon>`)
- Vanilla JS con `window.App` namespace
- Diseñado para migración futura a Next.js

## Estructura

```
├── src/
│   ├── base/            # Reset - globales
│   ├── components/
│   ├── layouts/ 
│   └── styles/
│       └── main.css     # Entry point
├── public/
│   ├── assets/          # -Imágenes, iconos-
│   ├── js/
│   │   ├── components/
│   │   ├── pages/
│   │   └── app.js
│   ├── pages/           # -HTMLs-
│   └── styles/
│       └── output.css   # -CSS compilado-
├── postcss.config.js
├── tailwind.config.js
└── package.json
```

## Uso

```bash
npm install          # Instalar dependencias
npm run dev       # CSS watch + build
npm run build     # CSS build producción (minificado)
```

Abrir `public/pages/login.html` directamente en navegador (no necesita servidor).

## Convenciones JS

- Namespace `window.App` — sin ES Modules, sin bundler
- Componentes: `window.App.mountComponente(config)`
- Inicialización global en `app.js`
- Scripts cargan en orden: componentes → `app.js` → `pages/*.js`

## Diseño

Tokens Figma exportados a `tailwind.config.js`:
- Colores: primary, dark, grey (escalas 50–700/900), secondary, error, accuracy
- Breakpoint extra: `xs: 420px`
- Componentes CSS via `@apply` en `src/components/`
