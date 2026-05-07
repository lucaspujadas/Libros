# Electrónica para Presidiarios / Circuitos del Corazón

© Lucas Pujadas / Cítrica Estudio. Todos los derechos reservados.

Este repositorio y sus contenidos visuales, textos, personajes, ilustraciones, diseño editorial y materiales educativos están publicados únicamente con fines de exhibición.

No se permite copiar, redistribuir, modificar, revender, reutilizar, entrenar modelos, crear obras derivadas ni descargar el contenido para usos externos sin autorización expresa y por escrito del autor.

Este proyecto no incluye licencia open source. Ver [COPYRIGHT.md](./COPYRIGHT.md).

## Proyecto

Web estatica tipo flipbook para leer libros ilustrados de electronica basica.

## Stack

- Vite + React
- react-pageflip
- lucide-react
- Deploy estatico en GitHub Pages

## Instalar

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

## Build

```bash
npm run build
```

## GitHub Pages

El proyecto ya incluye `.github/workflows/deploy.yml`. Antes de publicar, revisa que el `base` de `vite.config.js` coincida con el nombre real del repositorio:

```js
base: process.env.VITE_BASE || '/electronica-flipbook/',
```

Si el repositorio se llama distinto, cambia `/electronica-flipbook/` por `/<nombre-del-repo>/`.

## Agregar paginas

Coloca imagenes en `public/books/<id-del-libro>/` y actualiza `src/data/books.js`.

Cada entrada de libro usa:

- `id`
- `title`
- `subtitle`
- `theme`
- `cover`
- `pages`

## Assets

Los PNG originales fueron copiados con nombres simples para evitar problemas en GitHub Pages. Cuando tengas una herramienta de conversion WebP disponible, podes convertirlos y actualizar las rutas en `src/data/books.js`.

## Seguridad y anti copia

Esta web es estatica, por lo tanto las imagenes publicas siempre pueden descargarse si alguien inspecciona el navegador o conoce la URL del archivo. La proteccion incluida es disuasiva:

- bloqueo de clic derecho dentro del lector
- bloqueo de arrastrar imagenes
- bloqueo de copiar/cortar contenido dentro del lector
- bloqueo de atajos comunes como guardar, imprimir, ver codigo y DevTools
- marca de agua visible sobre cada pagina
- CSS de impresion que oculta el libro

Para una proteccion mas fuerte, conviene no publicar las laminas finales en `public/`. Las alternativas reales son usar imagenes de menor resolucion, marcas de agua personalizadas, acceso con login, URLs firmadas desde un backend, o publicar solo una muestra abierta y entregar el libro completo por un canal controlado.
