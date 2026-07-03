# Documentación — Landing page Master Environment SAS

Registro de los cambios hechos sobre el proyecto Vite + React (`Ambiental/`)
para convertirlo en el brochure en línea, y anexos pendientes de revisión.
La estructura estándar del proyecto (Vite + React, `src/`, `public/`, sin
router ni librerías nuevas) **no se modificó**: solo se reemplazó el
contenido de demo por el sitio real y se organizó en componentes.

## 1. Qué se hizo

- Se construyó **una sola página** (`src/App.jsx`), de scroll continuo con
  secciones ancladas (`#quienes-somos`, `#servicios`, `#valor-agregado`,
  `#sectores`, `#contacto`), tal como se acordó: "una hoja" de la cual partir.
- Todo el texto del PDF `Portafolio Master_compressed.pdf` se transcribió
  literalmente a `src/data/content.js`. Para actualizar textos, teléfonos,
  correo o el orden de los servicios, se edita únicamente ese archivo — no
  hace falta tocar los componentes.
- Se creó un componente por sección en `src/components/`:
  `Header`, `Hero`, `AboutUs`, `MissionVision`, `Services`,
  `ValueProposition`, `Sectors`, `Contact` (este último incluye el footer).
- Estilos: `src/index.css` define los tokens de marca (colores, radios,
  sombra) y estilos base; `src/App.css` contiene el layout de cada sección.
  No se agregó Tailwind ni ninguna librería de UI, para mantener el stack
  original (React + CSS plano).
- Se eliminaron los archivos de demo del template de Vite que ya no se usan:
  `src/assets/react.svg`, `src/assets/vite.svg`, `src/assets/hero.png`,
  `public/icons.svg`. La carpeta `src/assets/` quedó vacía, lista para
  recibir fotografías reales (ver sección de anexos).
- Se actualizó `index.html`: idioma `es`, título y meta descripción para SEO.
- Se reemplazó `public/favicon.svg` (el logo morado de la plantilla) por un
  ícono provisional "ME" en verde/azul corporativo.

## 2. Paleta de colores usada

Tomada por inspección visual del PDF. Si el diseñador tiene los valores
exactos de marca, reemplazar en `src/index.css` (bloque `:root`):

| Token | Valor | Uso |
|---|---|---|
| `--color-cream` | `#f7f1d6` | Fondo de secciones claras |
| `--color-navy` / `--color-navy-dark` | `#0d4d76` / `#093a5c` | Fondo secciones oscuras, texto sobre crema |
| `--color-blue` | `#14618f` | Acentos |
| `--color-green` / `--color-green-dark` | `#2fa836` / `#1c7a2b` | Botones, acentos, franjas |
| `--color-text` | `#123249` | Texto principal sobre crema |

## 3. Anexos / pendientes por definir con el cliente

1. **Logo real**: el header y el favicon usan una marca de texto "ME"
   provisional (`.brand__mark` en `Header.jsx`). Cuando se tenga el archivo
   vectorial real del logo (idealmente `.svg`), colocarlo en
   `src/assets/logo.svg` e importarlo en `Header.jsx` reemplazando el
   `<span className="brand__mark">`.
2. **Fotografías**: el PDF incluye fotos reales del equipo y de proyectos
   (PTAR, monitoreo, drones, paneles solares). No se incorporaron al no
   contar con los archivos de imagen originales; las secciones usan color y
   tipografía en su lugar. Para agregarlas: guardar los archivos en
   `src/assets/photos/` e insertarlas donde corresponda en `AboutUs.jsx`,
   `Services.jsx` o `Sectors.jsx`.
3. **Datos de contacto**: verificar con el cliente que los 4 números de
   teléfono y el correo (`info.masteren@gmail.com`) transcritos en
   `src/data/content.js` sigan vigentes. Los teléfonos están enlazados como
   `tel:+57XXXXXXXXXX` asumiendo Colombia (+57).
4. **Próximas hojas**: si el proyecto crece a más de una página (ej. una
   página por servicio, blog, formulario de contacto con backend), definir
   antes si se usa un router (`react-router-dom`) — actualmente no está
   instalado para mantener el proyecto minimalista de una sola hoja.

## 4. Cómo correrlo

```bash
cd Ambiental
npm run dev      # desarrollo, http://localhost:5173
npm run build    # build de producción -> dist/
npm run lint     # oxlint
```

Verificado: `npm run build` y `npm run lint` corren sin errores; se probó
la página en Chromium (escritorio y móvil 390px) sin errores de consola.
