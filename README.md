# drt-test

Landing page estática (HTML/CSS/JS) con home y páginas internas. Sin dependencias ni servidor.

## Estructura

- `index.html` — home
- `*.html` — páginas internas: estilo-de-vida, residencias, lotes-residenciales, oficinas, hub, blog, contacto, detalle (`detalle.html?id=`), articulo (`articulo.html?id=`)
- `js/config.js` — **contenido editable** (marca, textos, propiedades, blog, FAQ, fotos)
- `js/main.js` — lógica (sidebar con scroll, slider, formularios, modales)
- `css/styles.css` — estilos
- `assets/images/` — imágenes placeholder (reemplazar por las propias)
- `demo/` — capturas de pantalla de cada página

## Cómo personalizar

1. Reemplaza las imágenes de `assets/images/`.
2. Edita textos, datos y rutas de imágenes en `js/config.js`.
3. Abre `index.html` en el navegador.

## Despliegue

Cualquier hosting estático (GitHub Pages, Netlify, Vercel): solo sube la carpeta.
