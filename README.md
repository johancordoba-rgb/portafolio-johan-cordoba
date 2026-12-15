# Portafolio de Johan Cordoba

Página web hecha con HTML, CSS y JavaScript. No necesita instalar nada para funcionar.

## Abrirla en Visual Studio Code

1. Descomprime el ZIP.
2. En Visual Studio Code entra a **Archivo > Abrir carpeta** y elige `portafolio-johan-cordoba`.
3. Instala la extensión **Live Server** (el programa la sugiere al abrir la carpeta).
4. Clic derecho sobre `index.html` y elige **Open with Live Server**.

La página se abre en el navegador y se actualiza sola cada vez que guardas.

En Visual Studio (el morado) usa **Archivo > Abrir > Carpeta**, clic derecho en `index.html` y **Ver en el explorador**.

## Qué hay en cada archivo

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | Estructura y textos de la página |
| `css/estilos.css` | Colores, tamaños y animaciones, por secciones |
| `js/datos.js` | WhatsApp, flyers, fotos, paquete, videos, empleos y servicios |
| `js/main.js` | Funcionamiento: carrusel, galería, paquete, videos, visor y pedido |
| `img/` | Imágenes: flyers, fotos, paquete y fondos del carrusel |
| `video/` | Videos del paquete y, en `video/audiovisual`, los de producción audiovisual, cada uno con su portada (.jpg) |
| `fonts/` | Tipografías Anybody y Montserrat (libres) |

## Cambios comunes

- **WhatsApp:** cambia `WHATSAPP` en `js/datos.js`. El número que se lee en la portada y en el pie está en `index.html`.
- **Agregar una foto:** guárdala en `img/fotos` y agrega una línea en `FOTOS`, en `js/datos.js`, con sus medidas.
- **Agregar un flyer:** guárdalo en `img/flyers` como `.webp` y una copia muy pequeña y borrosa en `img/ambiente` como `.jpg`, con el mismo nombre. Después agrégalo en `FLYERS`.
- **Paquete promoción concierto:** las piezas van en `img/paquete`, las fotos del evento en `img/paquete/cubrimiento` y los videos en `video`. La lista de piezas y fotos está en `PAQUETE`, en `js/datos.js`, junto con el enlace al video completo. Las maquetas (fachada, volantes, valla móvil, pantalla LED) están en `index.html`.
- **Videos nuevos:** usa MP4 de 720 píxeles de ancho (o 1280 si es horizontal) y guarda una portada .jpg con el mismo nombre, para que la página cargue rápido.
- **Producción audiovisual:** las categorías y videos están en `AUDIOVISUAL`, en `js/datos.js`. Pon `formato: 'vertical'` para que salga en celular u `'horizontal'` para que salga en portátil. El set completo de YouTube se cambia en `youtube` (el código del video y el segundo en que arranca).
- **Colores:** están al inicio de `css/estilos.css`, en `:root`.

## Publicarla en internet

Sube la carpeta completa a un servicio de páginas estáticas, como Netlify o GitHub Pages. El archivo `index.html` debe quedar en la raíz.

El set completo del DJ se carga desde YouTube, así que necesita internet. Los demás videos van dentro de la carpeta `video`.
