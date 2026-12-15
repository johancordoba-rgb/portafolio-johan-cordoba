/* ==================================================
   FUNCIONAMIENTO DE LA PÁGINA
   El contenido (flyers, fotos, textos) está en datos.js
   ================================================== */

const $ = (id) => document.getElementById(id);

// Si la persona pidió menos movimiento en su equipo, se apagan las animaciones.
const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Portada ---------- */
// El nombre y la maqueta del paquete se mueven un poco con el mouse.
if (!sinMovimiento && matchMedia('(hover: hover)').matches) {
  addEventListener(
    'pointermove',
    (e) => {
      const raiz = document.documentElement.style;
      raiz.setProperty('--px', ((e.clientX / innerWidth) * 2 - 1).toFixed(3));
      raiz.setProperty('--py', ((e.clientY / innerHeight) * 2 - 1).toFixed(3));
    },
    { passive: true }
  );
}

/* ---------- Cinta en movimiento ---------- */
$('cinta-texto').innerHTML = `<span class="titular">${CINTA.join('   ')}   </span>`.repeat(12);

/* ---------- Visor de imágenes (flyers y fotos) ---------- */
const visor = $('visor');
let listaVisor = [];
let posicionVisor = 0;

function mostrarEnVisor(posicion) {
  posicionVisor = (posicion + listaVisor.length) % listaVisor.length;
  const imagen = listaVisor[posicionVisor];
  $('visor-imagen').src = imagen.src;
  $('visor-imagen').alt = imagen.alt;
  $('visor-titulo').textContent = imagen.titulo;
}

function abrirVisor(lista, posicion, largo = false) {
  listaVisor = lista;
  visor.classList.toggle('largo', largo);
  mostrarEnVisor(posicion);
  visor.showModal();
  visor.scrollTop = 0;
}

$('visor-anterior').addEventListener('click', () => mostrarEnVisor(posicionVisor - 1));
$('visor-siguiente').addEventListener('click', () => mostrarEnVisor(posicionVisor + 1));
$('visor-cerrar').addEventListener('click', () => visor.close());
visor.addEventListener('click', (e) => {
  if (e.target === visor) visor.close();
});
visor.addEventListener('keydown', (e) => {
  if (listaVisor.length < 2) return;
  if (e.key === 'ArrowLeft') mostrarEnVisor(posicionVisor - 1);
  if (e.key === 'ArrowRight') mostrarEnVisor(posicionVisor + 1);
});

/* ---------- Carrusel 3D de flyers ---------- */
const carrusel = $('carrusel');
const fondos = [...document.querySelectorAll('.ambiente')];
const grupos = [...new Set(FLYERS.map((f) => f.grupo))];
const flyersVisor = FLYERS.map((f) => ({
  src: `img/flyers/${f.nombre}.webp`,
  alt: `Flyer ${f.titulo}`,
  titulo: `${f.titulo}, ${f.cliente}`
}));

carrusel.innerHTML = FLYERS.map(
  (f, i) => `
  <button type="button" data-i="${i}" style="--r:${f.proporcion}" aria-label="${f.titulo}, ${f.cliente}">
    <img src="img/flyers/${f.nombre}.webp" alt="">
  </button>`
).join('');

$('filtros').innerHTML = grupos
  .map(
    (g) => `
  <button type="button" class="filtro" data-grupo="${g}" aria-pressed="false">${g}</button>`
  )
  .join('');

const tarjetas = [...carrusel.children];
const filtros = [...$('filtros').children];
let flyerCentral = -1;
let fondoActivo = 0;
let cuadroPendiente = 0;
let carruselTocado = false;

// Cuánto hay que desplazar el carrusel para centrar una tarjeta.
const centroDe = (tarjeta) =>
  tarjeta.offsetLeft - carrusel.offsetLeft + tarjeta.offsetWidth / 2 - carrusel.clientWidth / 2;

function irAFlyer(i, suave = true) {
  const destino = Math.max(0, Math.min(tarjetas.length - 1, i));
  carrusel.scrollTo({
    left: centroDe(tarjetas[destino]),
    behavior: suave && !sinMovimiento ? 'smooth' : 'instant'
  });
}

function actualizarFlyerCentral(i) {
  flyerCentral = i;
  const flyer = FLYERS[i];
  $('flyer-titulo').textContent = flyer.titulo;
  $('flyer-cliente').textContent = flyer.cliente;

  // Dos fondos que se turnan para que el color cambie suavemente.
  fondoActivo = 1 - fondoActivo;
  fondos[fondoActivo].style.backgroundImage = `url(img/ambiente/${flyer.nombre}.jpg)`;
  fondos[fondoActivo].classList.add('visible');
  fondos[1 - fondoActivo].classList.remove('visible');

  filtros.forEach((b) => b.setAttribute('aria-pressed', b.dataset.grupo === flyer.grupo));
  $('flyer-anterior').style.opacity = i > 0 ? 1 : 0.35;
  $('flyer-siguiente').style.opacity = i < tarjetas.length - 1 ? 1 : 0.35;
}

// Gira cada tarjeta según su distancia al centro.
function dibujarCarrusel() {
  cuadroPendiente = 0;
  const alcance = Math.min(carrusel.clientWidth * 0.5, 620);
  let masCerca = 0;
  let menorDistancia = Infinity;

  tarjetas.forEach((tarjeta, i) => {
    const distancia = centroDe(tarjeta) - carrusel.scrollLeft;
    const k = Math.max(-1.5, Math.min(1.5, distancia / alcance));
    tarjeta.querySelector('img').style.transform = `rotateY(${-k * 38}deg) scale(${1 - Math.abs(k) * 0.2})`;
    if (Math.abs(distancia) < menorDistancia) {
      menorDistancia = Math.abs(distancia);
      masCerca = i;
    }
  });

  if (masCerca !== flyerCentral) actualizarFlyerCentral(masCerca);
}

carrusel.addEventListener(
  'scroll',
  () => {
    if (!cuadroPendiente) cuadroPendiente = requestAnimationFrame(dibujarCarrusel);
  },
  { passive: true }
);

carrusel.addEventListener('click', (e) => {
  const tarjeta = e.target.closest('button');
  if (!tarjeta) return;
  const i = Number(tarjeta.dataset.i);
  if (i === flyerCentral) abrirVisor(flyersVisor, i);
  else irAFlyer(i);
});

carrusel.addEventListener('keydown', (e) => {
  const paso = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
  if (!paso) return;
  e.preventDefault();
  irAFlyer(flyerCentral + paso);
});

$('flyer-anterior').addEventListener('click', () => irAFlyer(flyerCentral - 1));
$('flyer-siguiente').addEventListener('click', () => irAFlyer(flyerCentral + 1));
$('filtros').addEventListener('click', (e) => {
  const boton = e.target.closest('button');
  if (boton) irAFlyer(FLYERS.findIndex((f) => f.grupo === boton.dataset.grupo));
});

['pointerdown', 'keydown', 'wheel'].forEach((tipo) => {
  $('trabajos').addEventListener(
    tipo,
    () => {
      carruselTocado = true;
    },
    { passive: true }
  );
});

// Empieza en el segundo flyer para que se vean tarjetas a ambos lados.
new ResizeObserver(() => {
  irAFlyer(carruselTocado ? flyerCentral : 1, false);
  dibujarCarrusel();
}).observe(carrusel);

/* ---------- Galería de fotos ---------- */
const todasLasFotos = FOTOS.flat();
const fotosVisor = todasLasFotos.map((f, i) => ({
  src: `img/fotos/${f.archivo}`,
  alt: f.texto,
  titulo: `${f.artista ? `${f.artista}, foto` : 'Foto'} ${i + 1} de ${todasLasFotos.length}`
}));

$('galeria-filas').innerHTML = FOTOS.map(
  (fila) => `
  <div class="galeria-fila">${fila
    .map(
      (f) => `
    <button type="button" data-i="${todasLasFotos.indexOf(f)}" style="--r:${(f.ancho / f.alto).toFixed(4)}">
      <img src="img/fotos/${f.archivo}" alt="${f.texto}" width="${f.ancho}" height="${f.alto}" loading="lazy">
    </button>`
    )
    .join('')}
  </div>`
).join('');

$('galeria-filas').addEventListener('click', (e) => {
  const boton = e.target.closest('button');
  if (boton) abrirVisor(fotosVisor, Number(boton.dataset.i));
});

/* ---------- Paquete promoción concierto ---------- */

// Línea de diseños planos
const disenosVisor = PAQUETE.disenos.map((d) => ({
  src: `img/paquete/${d.archivo}`,
  alt: d.titulo,
  titulo: `${d.titulo}, ${d.fase}`
}));

$('planos').innerHTML = PAQUETE.disenos
  .map(
    (d, i) => `
  <button type="button" data-i="${i}">
    <img src="img/paquete/${d.archivo}" alt="${d.titulo}" width="${d.ancho}" height="${d.alto}" loading="lazy">
    <b>${d.titulo}</b><small>${d.fase}</small>
  </button>`
  )
  .join('');

$('planos').addEventListener('click', (e) => {
  const boton = e.target.closest('button');
  if (boton) abrirVisor(disenosVisor, Number(boton.dataset.i));
});

function moverPlanos(sentido) {
  $('planos').scrollBy({
    left: sentido * $('planos').clientWidth * 0.8,
    behavior: sinMovimiento ? 'auto' : 'smooth'
  });
}
$('planos-anterior').addEventListener('click', () => moverPlanos(-1));
$('planos-siguiente').addEventListener('click', () => moverPlanos(1));

// Fotos del cubrimiento, con el mismo mosaico de la galería
const fotosCubrimiento = PAQUETE.fotos.flat();
const cubrimientoVisor = fotosCubrimiento.map((f, i) => ({
  src: `img/paquete/cubrimiento/${f.archivo}`,
  alt: `${f.artista} en La Noche Romántica`,
  titulo: `${f.artista}, foto ${i + 1} de ${fotosCubrimiento.length}`
}));

$('cubrimiento').innerHTML = PAQUETE.fotos
  .map(
    (fila) => `
  <div class="galeria-fila">${fila
    .map(
      (f) => `
    <button type="button" data-i="${fotosCubrimiento.indexOf(f)}" style="--r:${(f.ancho / f.alto).toFixed(4)}">
      <img src="img/paquete/cubrimiento/${f.archivo}" alt="${f.artista} en La Noche Romántica" width="${f.ancho}" height="${f.alto}" loading="lazy">
    </button>`
    )
    .join('')}
  </div>`
  )
  .join('');

$('cubrimiento').addEventListener('click', (e) => {
  const boton = e.target.closest('button');
  if (boton) abrirVisor(cubrimientoVisor, Number(boton.dataset.i));
});

$('resumen-completo').href = PAQUETE.resumenCompleto;

// Lista de lo que incluye el paquete
$('incluye-lista').innerHTML = PAQUETE.incluye
  .map(
    (item) =>
      `<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>${item}</li>`
  )
  .join('');
$('cotizar-paquete').href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
  'Hola Johan, vi tu portafolio y quiero cotizar el paquete promoción concierto.'
)}`;

// Videos: se reproducen sin sonido solo mientras se ven en pantalla.
const videos = [...document.querySelectorAll('.paquete video')];

if (sinMovimiento) {
  videos.forEach((v) => {
    v.controls = true;
  });
} else {
  const vigilarVideos = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        const video = entrada.target;
        if (entrada.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });
    },
    { threshold: 0.4 }
  );
  videos.forEach((v) => vigilarVideos.observe(v));
}

// Botones de sonido (sirven para todos los videos de la página): solo uno suena a la vez.
document.addEventListener('click', (e) => {
  const boton = e.target.closest('.sonido');
  if (!boton) return;
  const video = $(boton.dataset.video);
  const activar = video.muted;
  document.querySelectorAll('.sonido').forEach((b) => {
    const otro = $(b.dataset.video);
    if (otro) otro.muted = true;
    b.setAttribute('aria-pressed', 'false');
    b.setAttribute('aria-label', 'Activar sonido');
  });
  if (activar) {
    video.muted = false;
    video.play().catch(() => {});
    boton.setAttribute('aria-pressed', 'true');
    boton.setAttribute('aria-label', 'Silenciar');
  }
});
// Historia de la cuenta regresiva, que avanza como en Instagram.
const historia = $('historia-viva');
const pasos = [...historia.querySelectorAll('img')];
const barras = [...historia.querySelectorAll('.barras span')];
const botonesDias = [...$('dias').querySelectorAll('button')];
const DURACION_PASO = 2800;
let pasoActual = 0;
let inicioPaso = 0;
let historiaVisible = false;

function mostrarPaso(i) {
  pasoActual = (i + pasos.length) % pasos.length;
  inicioPaso = performance.now();
  pasos.forEach((img, k) => img.classList.toggle('activa', k === pasoActual));
  barras.forEach((b, k) => b.style.setProperty('--avance', k < pasoActual ? '100%' : '0%'));
  botonesDias.forEach((b, k) => b.setAttribute('aria-current', k === pasoActual));
}

function avanzarHistoria(ahora) {
  if (!historiaVisible) return;
  const avance = Math.min(1, (ahora - inicioPaso) / DURACION_PASO);
  barras[pasoActual].style.setProperty('--avance', `${avance * 100}%`);
  if (avance >= 1) mostrarPaso(pasoActual + 1);
  requestAnimationFrame(avanzarHistoria);
}

historia.querySelector('.toque-atras').addEventListener('click', () => mostrarPaso(pasoActual - 1));
historia.querySelector('.toque-adelante').addEventListener('click', () => mostrarPaso(pasoActual + 1));
botonesDias.forEach((b) => b.addEventListener('click', () => mostrarPaso(Number(b.dataset.paso))));
mostrarPaso(0);

if (!sinMovimiento) {
  new IntersectionObserver(
    ([entrada]) => {
      const antes = historiaVisible;
      historiaVisible = entrada.isIntersecting;
      if (historiaVisible && !antes) {
        inicioPaso = performance.now();
        requestAnimationFrame(avanzarHistoria);
      }
    },
    { threshold: 0.4 }
  ).observe(historia);
}

// La ruta de fases marca la fase que se está viendo.
const enlacesFase = [...document.querySelectorAll('.fases-ruta a')];
const vigilarFases = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      enlacesFase.forEach((a) =>
        a.setAttribute('aria-current', a.getAttribute('href') === `#${entrada.target.id}`)
      );
    });
  },
  { rootMargin: '-45% 0px -50% 0px' }
);
document.querySelectorAll('.fase').forEach((f) => vigilarFases.observe(f));

/* ---------- Producción audiovisual ---------- */
const escenario = $('av-escenario');
let vigilarFila = null;
const pestanas = $('av-pestanas');
const enOtraPagina = window.self !== window.top;
const ICONO_SONIDO = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z"/><path class="ondas" d="M15.500 8.500a5 5 0 0 1 0 7M18 6a8.500 8.500 0 0 1 0 12"/><path class="tachado" d="M15 9l6 6M21 9l-6 6"/></svg>`;

// Solo se reproducen los videos que se ven en pantalla.
const vigilarAV = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (sinMovimiento) return;
      if (entrada.isIntersecting) entrada.target.play().catch(() => {});
      else entrada.target.pause();
    });
  },
  { threshold: 0.4 }
);

function videoHTML(v, id) {
  return `<video id="${id}" src="video/audiovisual/${v.archivo}.mp4" poster="video/audiovisual/${v.archivo}.jpg"
    muted loop playsinline preload="none"${sinMovimiento ? ' controls' : ''} aria-label="${v.titulo}, ${v.cliente}"></video>
    <button class="sonido" type="button" data-video="${id}" aria-pressed="false" aria-label="Activar sonido">${ICONO_SONIDO}</button>`;
}

const pie = (v) => `<figcaption><b>${v.titulo}</b><span>${v.cliente}</span></figcaption>`;

function celular(v, id) {
  return `<figure class="av-item"><div class="tel"><div class="tel-pantalla">${videoHTML(v, id)}</div></div>${pie(v)}</figure>`;
}

function portatil(contenido) {
  return `<div class="portatil"><div class="portatil-tapa"><div class="portatil-pantalla">${contenido}</div></div><div class="portatil-base"></div></div>`;
}

function mostrarCategoria(indice) {
  const cat = AUDIOVISUAL[indice];
  escenario.querySelectorAll('video').forEach((v) => {
    vigilarAV.unobserve(v);
    v.pause();
  });
  [...pestanas.children].forEach((b, k) => {
    b.setAttribute('aria-selected', k === indice);
    b.tabIndex = k === indice ? 0 : -1;
  });
  $('av-texto').textContent = cat.texto;
  // En el celular, la pestaña elegida se desliza a la vista.
  const activa = pestanas.children[indice];
  pestanas.scrollTo({
    left: activa.offsetLeft - pestanas.offsetLeft - 16,
    behavior: sinMovimiento ? 'auto' : 'smooth'
  });

  const verticales = cat.videos.filter((v) => v.formato === 'vertical');
  const horizontales = cat.videos.filter((v) => v.formato === 'horizontal');
  let html = '';

  if (horizontales.length) {
    // Un portátil grande y la lista de videos para cambiar entre ellos.
    const lista = horizontales
      .map(
        (v, k) => `<button type="button" class="av-miniatura" data-k="${k}" aria-pressed="${k === 0}">
          <img src="video/audiovisual/${v.archivo}.jpg" alt="" loading="lazy"><span><b>${v.titulo}</b>${v.cliente}</span></button>`
      )
      .join('');
    html = `<div class="contenedor av-pc">${portatil(videoHTML(horizontales[0], 'av-horizontal'))}<div class="av-lista">${lista}</div></div>`;
  } else if (cat.youtube) {
    const yt = cat.youtube;
    const enlace = `https://www.youtube.com/watch?v=${yt.id}&t=${yt.inicio}s`;
    const portada = `<div class="yt-portada"><span class="yt-fondo" style="background-image:url(video/audiovisual/${verticales[0].archivo}.jpg)"></span>
      ${
        enOtraPagina
          ? `<a class="yt-boton" href="${enlace}" target="_blank" rel="noopener">`
          : `<button type="button" class="yt-boton" id="yt-cargar">`
      }
        <i aria-hidden="true"></i><b>${yt.titulo}</b><span>Ver en YouTube</span>
      ${enOtraPagina ? '</a>' : '</button>'}</div>`;
    html = `<div class="contenedor av-dj">${celular(verticales[0], 'av-v0')}
      <figure class="av-item av-item-pc">${portatil(portada)}<figcaption><b>${yt.titulo}</b><span><a href="${enlace}" target="_blank" rel="noopener">Abrir en YouTube</a></span></figcaption></figure></div>`;
  } else {
    html = `<div class="av-fila" id="av-fila" tabindex="0">${verticales.map((v, k) => celular(v, `av-v${k}`)).join('')}</div>
      <div class="contenedor av-flechas" id="av-flechas" hidden>
        <button type="button" data-paso="-1" aria-label="Videos anteriores"><svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8"/></svg></button>
        <button type="button" data-paso="1" aria-label="Videos siguientes"><svg viewBox="0 0 24 24"><path d="M9 4l8 8-8 8"/></svg></button>
      </div>`;
  }
  vigilarFila?.disconnect();
  vigilarFila = null;
  escenario.innerHTML = html;
  escenario.querySelectorAll('video').forEach((v) => vigilarAV.observe(v));

  // Cambiar de video en el portátil
  escenario.querySelectorAll('.av-miniatura').forEach((b) => {
    b.addEventListener('click', () => {
      const v = horizontales[Number(b.dataset.k)];
      const video = $('av-horizontal');
      video.src = `video/audiovisual/${v.archivo}.mp4`;
      video.poster = `video/audiovisual/${v.archivo}.jpg`;
      video.setAttribute('aria-label', `${v.titulo}, ${v.cliente}`);
      if (!sinMovimiento) video.play().catch(() => {});
      escenario.querySelectorAll('.av-miniatura').forEach((x) => x.setAttribute('aria-pressed', x === b));
    });
  });

  // Cargar el set de YouTube solo cuando lo piden
  $('yt-cargar')?.addEventListener('click', () => {
    const yt = cat.youtube;
    escenario.querySelectorAll('video').forEach((v) => v.pause());
    escenario.querySelector('.yt-portada').outerHTML =
      `<iframe src="https://www.youtube-nocookie.com/embed/${yt.id}?start=${yt.inicio}&autoplay=1&rel=0"
      title="${yt.titulo}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  });

  // Flechas de la fila de celulares, solo si no caben todos
  const fila = $('av-fila');
  if (fila) {
    const flechas = $('av-flechas');
    const revisar = () => {
      flechas.hidden = fila.scrollWidth <= fila.clientWidth + 4;
    };
    vigilarFila = new ResizeObserver(revisar);
    vigilarFila.observe(fila);
    $('av-flechas').addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (b)
        fila.scrollBy({
          left: Number(b.dataset.paso) * fila.clientWidth * 0.8,
          behavior: sinMovimiento ? 'auto' : 'smooth'
        });
    });
  }
}

pestanas.innerHTML = AUDIOVISUAL.map(
  (c, k) =>
    `<button type="button" role="tab" id="av-tab-${c.id}" aria-controls="av-escenario">${c.nombre}<small>${c.videos.length + (c.youtube ? 1 : 0)}</small></button>`
).join('');
pestanas.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (b) mostrarCategoria([...pestanas.children].indexOf(b));
});
pestanas.addEventListener('keydown', (e) => {
  const paso = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
  if (!paso) return;
  const actual = [...pestanas.children].findIndex((b) => b.getAttribute('aria-selected') === 'true');
  const nuevo = (actual + paso + AUDIOVISUAL.length) % AUDIOVISUAL.length;
  mostrarCategoria(nuevo);
  pestanas.children[nuevo].focus();
});
mostrarCategoria(AUDIOVISUAL.findIndex((c) => c.id === 'promo'));

/* ---------- Línea de tiempo ---------- */
$('anios').innerHTML = Array.from(
  { length: ULTIMO_ANIO - PRIMER_ANIO + 1 },
  (_, i) => `<span>${PRIMER_ANIO + i}</span>`
).join('');
$('ruta').style.setProperty('--columnas', ULTIMO_ANIO - PRIMER_ANIO + 1);

$('empleos').innerHTML = EMPLEOS.map((e) => {
  const inicio = e.desde - PRIMER_ANIO + 1;
  const fin = (e.hasta ?? ULTIMO_ANIO) - PRIMER_ANIO + 2;
  return `
  <div class="empleo">
    <div class="${e.freelance ? 'freelance' : e.hasta ? '' : 'actual'}" style="--a:${inicio};--b:${fin}">
      <b>${e.empresa}</b><span>${e.cargo}</span><i>, ${e.desde} a ${e.hasta ?? 'hoy'}</i>
    </div>
  </div>`;
}).join('');

/* ---------- Pedido por WhatsApp ---------- */
$('opciones').innerHTML = SERVICIOS.map(
  (s, g) => `
  <fieldset>
    <legend>${s.grupo}</legend>
    <div class="opciones">${s.opciones
      .map(
        (o, i) => `
      <label for="servicio-${g}-${i}">
        <input type="checkbox" id="servicio-${g}-${i}" value="${o}"${o === 'Flyer' ? ' checked' : ''}>${o}
      </label>`
      )
      .join('')}
    </div>
  </fieldset>`
).join('');

let mensaje = '';

function actualizarMensaje() {
  const servicios = [...document.querySelectorAll('#opciones input:checked')].map(
    (c) => c.value[0].toLowerCase() + c.value.slice(1)
  );
  const nombre = $('nombre').value.trim();
  const fecha = $('fecha').value.split('-').reverse().join('/');
  const idea = $('idea').value.trim();

  mensaje = [
    `Hola Johan${nombre ? `, soy ${nombre}` : ''}. Vi tu portafolio y quiero cotizar${
      servicios.length ? `: ${servicios.join(', ')}` : ' un proyecto'
    }.`,
    fecha && `Fecha: ${fecha}`,
    idea && `La idea: ${idea}`
  ]
    .filter(Boolean)
    .join('\n');

  $('mensaje').textContent = mensaje;
  $('enviar-whatsapp').href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
  $('estado').textContent = '';
}

$('formulario').addEventListener('input', actualizarMensaje);
$('formulario').addEventListener('submit', (e) => e.preventDefault());
$('copiar').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(mensaje);
    $('estado').textContent = 'Mensaje copiado.';
  } catch {
    $('estado').textContent = 'No se pudo copiar. Usa el botón de WhatsApp.';
  }
});
actualizarMensaje();

/* ---------- Botón flotante ---------- */
$('whatsapp-flotante').href = `https://wa.me/${WHATSAPP}`;

// En el celular se esconde sobre el carrusel para no tapar las flechas.
new IntersectionObserver(
  ([entrada]) => {
    $('whatsapp-flotante').classList.toggle('oculto', entrada.isIntersecting);
  },
  { threshold: 0.35 }
).observe($('trabajos'));
