/* ==================================================
   DATOS DE LA PÁGINA
   Aquí se cambia el contenido sin tocar el resto del código.
   ================================================== */

// Número de WhatsApp: 57 y el celular, sin espacios ni signos.
const WHATSAPP = '573117623649';

// Palabras que pasan en la cinta verde.
const CINTA = ['DISEÑO', 'FOTO', 'VIDEO', 'IA'];

// Flyers del carrusel. "nombre" es el archivo en img/flyers (sin .webp) y
// en img/ambiente (.jpg, una versión diminuta y borrosa que pinta el fondo).
// "proporcion" es el ancho dividido entre el alto.
const FLYERS = [
  {
    grupo: 'Eventos',
    nombre: 'panye',
    proporcion: 0.75,
    titulo: 'Tardeo con Panye',
    cliente: 'Fasalka Eventos, Villagorgona'
  },
  {
    grupo: 'Eventos',
    nombre: 'noche-de-gala',
    proporcion: 0.75,
    titulo: 'Noche de Gala',
    cliente: 'Fasalka Eventos y Dejavú, Candelaria'
  },
  {
    grupo: 'Eventos',
    nombre: 'tardeo-del-ano',
    proporcion: 0.75,
    titulo: 'Tardeo del Año',
    cliente: 'VIP Producciones, Tarragona'
  },
  {
    grupo: 'Eventos',
    nombre: 'show-360',
    proporcion: 0.75,
    titulo: 'Show 360 con Luigi Texidor',
    cliente: 'Los Guayabales, Jamundí'
  },
  {
    grupo: 'Eventos',
    nombre: 'dulce-pecado',
    proporcion: 0.75,
    titulo: 'Salsa Chupe Halloween',
    cliente: 'Dulce Pecado, Londres'
  },
  {
    grupo: 'Artistas',
    nombre: 'feria-de-cali',
    proporcion: 1.0,
    titulo: 'Mickey Taveras en la Feria de Cali',
    cliente: '67 Feria de Cali'
  },
  {
    grupo: 'Artistas',
    nombre: 'mickey-valencia',
    proporcion: 0.8,
    titulo: 'Mickey Taveras en Valencia',
    cliente: 'Discoteca Tomasa, España'
  },
  {
    grupo: 'Artistas',
    nombre: 'por-siempre-tour',
    proporcion: 0.8,
    titulo: 'Por Siempre Tour 2025',
    cliente: 'Mickey Taveras'
  },
  {
    grupo: 'Artistas',
    nombre: 'por-siempre-europa',
    proporcion: 0.8,
    titulo: 'Por Siempre Europa Tour 2025',
    cliente: 'Mickey Taveras'
  },
  {
    grupo: 'Artistas',
    nombre: 'la-leyenda',
    proporcion: 0.839,
    titulo: 'La Leyenda Sinfónico',
    cliente: 'Mickey Taveras, 2025 a 2026'
  },
  {
    grupo: 'Bares',
    nombre: 'mes-de-la-mujer',
    proporcion: 0.75,
    titulo: 'Mes de la Mujer',
    cliente: 'Cantina La F'
  },
  {
    grupo: 'Bares',
    nombre: 'domingo-de-sentimiento',
    proporcion: 0.75,
    titulo: 'Domingo de Sentimiento',
    cliente: 'Cantina La F'
  },
  {
    grupo: 'Bares',
    nombre: 'mujeres-al-trono',
    proporcion: 0.75,
    titulo: 'Mujeres al Trono',
    cliente: 'Cantina La F'
  },
  { grupo: 'Bares', nombre: 'regresamos', proporcion: 0.8, titulo: 'Regresamos', cliente: 'Cantina La F' },
  {
    grupo: 'Bares',
    nombre: 'sabado-caballista',
    proporcion: 0.75,
    titulo: 'Sábado Caballista',
    cliente: 'Cantina La F'
  },
  {
    grupo: 'Bares',
    nombre: 'banda-y-cantina',
    proporcion: 0.8,
    titulo: 'Banda y Cantina',
    cliente: 'Cantina La 10, Florida'
  },
  {
    grupo: 'Bares',
    nombre: 'cantina-blanca',
    proporcion: 0.8,
    titulo: 'Cantina Blanca',
    cliente: 'Cantina La 10, Florida'
  },
  {
    grupo: 'Bares',
    nombre: 'promo-mundialista',
    proporcion: 0.8,
    titulo: 'Promo Mundialista',
    cliente: 'Cantina La 10 y Zona T'
  },
  {
    grupo: 'Bares',
    nombre: 'colombia-ghana',
    proporcion: 0.8,
    titulo: 'Colombia vs Ghana',
    cliente: 'Los Recuerdos de Ella'
  }
];

// Fotos de la galería, por filas. Los archivos están en img/fotos.
// "ancho" y "alto" son las medidas de la foto en píxeles. "artista" puede ir vacío.
const FOTOS = [
  [
    {
      archivo: 'franco-1.webp',
      ancho: 1600,
      alto: 1066,
      artista: 'Franco El Gorila',
      texto: 'Franco El Gorila cantando entre el público'
    },
    {
      archivo: 'alex-1.webp',
      ancho: 1066,
      alto: 1600,
      artista: "Alex D'Castro",
      texto: "Alex D'Castro cantando de cerca"
    },
    {
      archivo: 'beiker-1.webp',
      ancho: 1600,
      alto: 1066,
      artista: 'Dj Beiker',
      texto: 'Dj Beiker cantando en la consola con luz fucsia'
    }
  ],
  [
    {
      archivo: 'foto06.webp',
      ancho: 1170,
      alto: 1406,
      artista: '',
      texto: 'Cantante riendo en la tarima con luz azul y fucsia'
    },
    {
      archivo: 'domingo-2.webp',
      ancho: 1600,
      alto: 1066,
      artista: 'Domingo Quiñónez',
      texto: 'Domingo Quiñónez con su orquesta y el público'
    },
    {
      archivo: 'franco-2.webp',
      ancho: 1600,
      alto: 1066,
      artista: 'Franco El Gorila',
      texto: 'Franco El Gorila en tarima frente a la multitud'
    }
  ],
  [
    {
      archivo: 'alex-2.webp',
      ancho: 1600,
      alto: 1066,
      artista: "Alex D'Castro",
      texto: "Alex D'Castro con su orquesta"
    },
    {
      archivo: 'foto14.webp',
      ancho: 1170,
      alto: 1288,
      artista: '',
      texto: 'Cantante de saco rosado junto a la orquesta'
    },
    {
      archivo: 'beiker-2.webp',
      ancho: 1600,
      alto: 1066,
      artista: 'Dj Beiker',
      texto: 'Dj Beiker en la consola con luces doradas'
    }
  ],
  [
    {
      archivo: 'foto01.webp',
      ancho: 1170,
      alto: 844,
      artista: '',
      texto: 'Cantante a caballo entre el público'
    },
    {
      archivo: 'franco-3.webp',
      ancho: 1066,
      alto: 1600,
      artista: 'Franco El Gorila',
      texto: 'Franco El Gorila bajo luces de colores'
    },
    {
      archivo: 'domingo-1.webp',
      ancho: 1600,
      alto: 1066,
      artista: 'Domingo Quiñónez',
      texto: 'Domingo Quiñónez frente a su nombre en pantalla'
    }
  ],
  [
    {
      archivo: 'alex-3.webp',
      ancho: 1600,
      alto: 1066,
      artista: "Alex D'Castro",
      texto: "Alex D'Castro en tarima con chispas de pirotecnia"
    },
    {
      archivo: 'foto08.webp',
      ancho: 1170,
      alto: 1022,
      artista: '',
      texto: 'DJ animando la fiesta junto a un bailarín'
    },
    {
      archivo: 'domingo-3.webp',
      ancho: 1066,
      alto: 1600,
      artista: 'Domingo Quiñónez',
      texto: 'Domingo Quiñónez cantando de perfil'
    }
  ],
  [
    {
      archivo: 'foto13.webp',
      ancho: 1170,
      alto: 744,
      artista: '',
      texto: 'Dos cantantes con sus micrófonos en la tarima'
    },
    {
      archivo: 'beiker-3.webp',
      ancho: 1600,
      alto: 1066,
      artista: 'Dj Beiker',
      texto: 'Dj Beiker con el micrófono en la consola'
    },
    { archivo: 'foto03.webp', ancho: 1150, alto: 885, artista: '', texto: 'Cantante de gafas bajo luz azul' }
  ]
];

// Línea de tiempo. "hasta: null" significa que sigue hoy. "freelance: true" le da el estilo de franja continua.
const PRIMER_ANIO = 2016;
const ULTIMO_ANIO = 2026;
const EMPLEOS = [
  { desde: 2016, hasta: 2021, empresa: 'Foto Impacto', cargo: 'Fotógrafo' },
  { desde: 2023, hasta: 2025, empresa: 'Mickey Taveras', cargo: 'Diseñador' },
  { desde: 2023, hasta: null, empresa: 'Fasalka Eventos', cargo: 'Diseñador' },
  { desde: 2025, hasta: null, empresa: 'ND Studios', cargo: 'Productor audiovisual' },
  // Trabajo independiente que he hecho en paralelo durante todos estos años.
  {
    desde: 2016,
    hasta: null,
    empresa: 'Freelance',
    cargo: 'Diseño, fotografía y video para eventos, artistas y negocios, en paralelo a mis otros trabajos',
    freelance: true
  }
];

// Opciones del formulario de pedido.
const SERVICIOS = [
  { grupo: 'Diseño', opciones: ['Logotipo', 'Flyer', 'Piezas para redes'] },
  { grupo: 'Fotografía', opciones: ['Foto de producto', 'Foto de modelos', 'Foto de evento'] },
  { grupo: 'Video e IA', opciones: ['Clip promocional', 'Imágenes con IA', 'Video con IA'] }
];

// Paquete promoción concierto: caso La Noche Romántica.
// Las piezas están en img/paquete, las fotos en img/paquete/cubrimiento y los videos en video/.
const PAQUETE = {
  // Enlace a la publicación con el video completo del evento.
  resumenCompleto: 'https://www.instagram.com/p/DcQ0z80NXZl/',
  // Lo que incluye el paquete básico (se muestra como lista de chequeo).
  incluye: [
    'Flyer oficial, en formato feed e historias',
    'Video de presentación: flyer animado en formato reel',
    'Marco para videos con la información del flyer',
    'Flyer con puntos de venta',
    'Flyer con patrocinadores oficiales',
    'Flyer con plano de ubicaciones',
    'Video cuña de 1 minuto aproximado (solo animación)',
    'Conteo regresivo de 8 días, en formato historias',
    'Ajustes del flyer para impresión: pasacalles, rompetráficos, volantes y más'
  ],
  // Diseños planos, en el orden en que se publican.
  disenos: [
    {
      archivo: 'feed-principal.webp',
      ancho: 1080,
      alto: 1350,
      titulo: 'Flyer principal',
      fase: 'Lanzamiento'
    },
    {
      archivo: 'historia.webp',
      ancho: 1080,
      alto: 1920,
      titulo: 'Historia del anuncio',
      fase: 'Lanzamiento'
    },
    {
      archivo: 'feed-precios.webp',
      ancho: 1080,
      alto: 1350,
      titulo: 'Flyer de precios',
      fase: 'Venta de boletas'
    },
    {
      archivo: 'plano-localidades.webp',
      ancho: 1080,
      alto: 1920,
      titulo: 'Plano de localidades',
      fase: 'Venta de boletas'
    },
    {
      archivo: 'boleteria-vip.webp',
      ancho: 1080,
      alto: 1920,
      titulo: 'Boletería VIP',
      fase: 'Venta de boletas'
    },
    { archivo: 'faltan-3.webp', ancho: 1080, alto: 1920, titulo: 'Faltan 3 días', fase: 'Cuenta regresiva' },
    { archivo: 'faltan-2.webp', ancho: 1080, alto: 1920, titulo: 'Faltan 2 días', fase: 'Cuenta regresiva' },
    { archivo: 'falta-1.webp', ancho: 1080, alto: 1920, titulo: 'Falta 1 día', fase: 'Cuenta regresiva' },
    { archivo: 'hoy.webp', ancho: 1080, alto: 1920, titulo: 'Hoy', fase: 'Cuenta regresiva' },
    {
      archivo: 'recomendaciones.webp',
      ancho: 1080,
      alto: 1920,
      titulo: 'Recomendaciones',
      fase: 'Día del evento'
    }
  ],
  // Cubrimiento fotográfico, por filas.
  fotos: [
    [
      { archivo: 'cristian-1.webp', ancho: 1600, alto: 1066, artista: 'Dj Cristian Aguirre' },
      { archivo: 'holmes-2.webp', ancho: 1066, alto: 1600, artista: 'Dj Holmes' },
      { archivo: 'german-1.webp', ancho: 1600, alto: 1066, artista: 'German Medina' }
    ],
    [
      { archivo: 'german-3.webp', ancho: 1600, alto: 1066, artista: 'German Medina' },
      { archivo: 'cristian-2.webp', ancho: 1066, alto: 1600, artista: 'Dj Cristian Aguirre' },
      { archivo: 'holmes-3.webp', ancho: 1600, alto: 1066, artista: 'Dj Holmes' }
    ],
    [
      { archivo: 'cristian-3.webp', ancho: 1600, alto: 1066, artista: 'Dj Cristian Aguirre' },
      { archivo: 'german-2.webp', ancho: 1066, alto: 1600, artista: 'German Medina' },
      { archivo: 'holmes-1.webp', ancho: 1600, alto: 1066, artista: 'Dj Holmes' }
    ]
  ]
};

// Producción audiovisual: una pestaña por categoría.
// "archivo" es el nombre en video/audiovisual (sin .mp4; la portada es el .jpg con el mismo nombre).
// "formato" decide la maqueta: 'vertical' va en celular y 'horizontal' en portátil.
const AUDIOVISUAL = [
  {
    id: 'ia',
    nombre: 'IA',
    texto:
      'Videos hechos con inteligencia artificial para crear expectativa antes de un evento o el lanzamiento de una marca.',
    videos: [
      {
        archivo: 'ia-gorila-panye',
        formato: 'vertical',
        titulo: 'Expectativa Tardeo con Panye',
        cliente: 'La Ola de Candela y Fasalka Eventos'
      },
      { archivo: 'ia-licores-w', formato: 'vertical', titulo: 'Llegada a Florida', cliente: 'Licores W' }
    ]
  },
  {
    id: 'locales',
    nombre: 'Locales comerciales',
    texto: 'Contenido para que los negocios muestren su espacio, sus productos y cómo llegar.',
    videos: [
      {
        archivo: 'local-zona-fria',
        formato: 'vertical',
        titulo: 'Heladería Zona Fría',
        cliente: 'Presentación del local'
      },
      {
        archivo: 'local-tienda-clau',
        formato: 'vertical',
        titulo: 'La Tienda de Clau',
        cliente: 'Recorrido hasta la tienda'
      }
    ]
  },
  {
    id: 'promo',
    nombre: 'Promo eventos',
    texto: 'Flyers animados y videos promocionales para historias y reels.',
    videos: [
      {
        archivo: 'promo-noche-romantica',
        formato: 'vertical',
        titulo: 'La Noche Romántica',
        cliente: 'Fasalka Eventos y Dejavú'
      },
      {
        archivo: 'promo-tardeo-panye',
        formato: 'vertical',
        titulo: 'Tardeo con Panye',
        cliente: 'Fasalka Eventos'
      },
      {
        archivo: 'promo-tardeo-del-ano',
        formato: 'vertical',
        titulo: 'Tardeo del Año',
        cliente: 'VIP Producciones'
      },
      {
        archivo: 'promo-tardeo-la-mulata',
        formato: 'vertical',
        titulo: 'Tardeo del Año con La Mulata',
        cliente: 'VIP Producciones'
      },
      {
        archivo: 'promo-toque-del-amor',
        formato: 'vertical',
        titulo: 'Toque del Amor con Fernando Cancel',
        cliente: 'Fasalka Eventos'
      },
      {
        archivo: 'promo-dulce-pecado',
        formato: 'vertical',
        titulo: 'Salsa Chupe Halloween',
        cliente: 'Dulce Pecado, Londres'
      },
      {
        archivo: 'promo-simulacro-navideno',
        formato: 'vertical',
        titulo: 'Simulacro Navideño',
        cliente: 'Historia animada'
      }
    ]
  },
  {
    id: 'youtube',
    nombre: 'Videos para YouTube',
    texto: 'Animaciones horizontales para portadas e intros de canales.',
    videos: [
      {
        archivo: 'youtube-giovanety-1',
        formato: 'horizontal',
        titulo: 'Dj Mr Giovanety',
        cliente: 'Versión tropical'
      },
      {
        archivo: 'youtube-giovanety-2',
        formato: 'horizontal',
        titulo: 'Dj Mr Giovanety',
        cliente: 'Versión azul'
      },
      {
        archivo: 'youtube-giovanety-3',
        formato: 'horizontal',
        titulo: 'Dj Mr Giovanety',
        cliente: 'Versión roja'
      }
    ]
  },
  {
    id: 'dj',
    nombre: 'Grabación DJ set',
    texto:
      'Grabo y edito sets en vivo: un corte vertical para redes y el set completo en horizontal para YouTube.',
    videos: [
      { archivo: 'dj-set', formato: 'vertical', titulo: 'Corte para redes', cliente: '30 segundos del set' }
    ],
    // Set completo en YouTube. "inicio" es el segundo en el que arranca.
    youtube: { id: 'ps8YKVi2wAE', inicio: 2, titulo: 'Set completo en horizontal' }
  }
];
