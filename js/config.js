/* ==========================================================================
   CONFIGURACIÓN DEL SITIO  —  EDITA AQUÍ TODA TU INFORMACIÓN
   --------------------------------------------------------------------------
   • Los textos, teléfonos, correo, dirección y catálogo se cargan desde aquí.
   • Las fotos viven en assets/images/. Sustituye cada archivo por el tuyo
     manteniendo el mismo nombre (o cambia la ruta en "photos" / "image").
   • No hace falta tocar el HTML ni el CSS para personalizar el sitio.
   ========================================================================== */
window.SITE_CONFIG = {
  brand: {
    name: 'TU MARCA',
    tagline: 'VIVE DIFERENTE',
    logo: 'assets/images/logo.svg',
    logoWhite: 'assets/images/logo-blanco.svg',
    favicon: 'assets/images/favicon.svg',
    legal: 'Tu Empresa 2026 ®',
    pageTitle: 'Desarrollos Residenciales de Lujo | Tu Marca',
    metaDescription: 'Vive diferente. Descubre departamentos, lotes y oficinas de lujo con amenidades excepcionales en la ubicación que eliges.'
  },

  /* --- Tus datos de contacto y ubicación --- */
  contact: {
    email: 'hola@tumarca.com',
    phoneLabel: '(55) 0000 0000',
    phoneHref: 'tel:+525500000000',
    whatsappLabel: '55 0000 0000',
    whatsappNumber: '525500000000',   // solo dígitos, con código de país
    officePhoneLabel: '(55) 0000 0001',
    officePhoneHref: 'tel:+525500000001',
    address: 'Blvd. Principal 123, Col. Tu Colonia, C.P. 00000, Tu Ciudad, Edo. de México.',
    mapsQuery: 'Tu+Empresa+Tu+Calle+123+Tu+Ciudad',
    wazeUrl: 'https://waze.com/ul?ll=19.400000,-99.300000&navigate=yes',
    mapEmbed: 'https://www.google.com/maps?q=Tu+Calle+123,+Tu+Ciudad&output=embed'
  },

  social: {
    facebook: 'https://facebook.com/',
    instagram: 'https://instagram.com/',
    youtube: 'https://youtube.com/'
  },

  /* --- Menú lateral (misma estructura que la referencia) --- */
  nav: [
    { label: 'Home',              href: 'index.html' },
    { label: 'Estilo de Vida',    href: 'estilo-de-vida.html' },
    { label: 'Residencias',       href: 'residencias.html' },
    { label: 'Lotes Residenciales', href: 'lotes-residenciales.html' },
    { label: 'Oficinas',          href: 'oficinas.html' },
    { label: 'Blog',              href: 'blog.html' },
    { label: 'Hub',               href: 'hub.html' },
    { label: 'Contacto',          href: 'contacto.html' },
    { label: 'Agenda tu recorrido', href: 'contacto.html#formulario', cta: true }
  ],

  /* --- Fotos generales: reemplaza los archivos en assets/images/ --- */
  photos: {
    hero: 'assets/images/hero.jpg',
    heroVideo: '',                // opcional: 'assets/images/video.mp4' (si hay video, se usa en vez de la foto)
    intro: 'assets/images/intro.jpg',
    showroom: 'assets/images/showroom.jpg',
    about: 'assets/images/about.jpg',
    slides: [
      'assets/images/slide-1.jpg',
      'assets/images/slide-2.jpg',
      'assets/images/slide-3.jpg',
      'assets/images/slide-4.jpg',
      'assets/images/slide-5.jpg'
    ]
  },

  /* --- Textos de la portada (ajusta a tu marca) --- */
  copy: {
    introHeading: 'Una vida diferente',
    introGhost: 'Vive',
    introText: 'Tu Desarrollo ofrece un estilo de vida excepcional. Su ubicación es privilegiada y gracias a esta, la calidad de vida aquí es incomparable.',
    introButton: 'Agenda tu recorrido',
    catalogTitleTop: 'OFICINAS, LOTES Y',
    catalogTitleBottom: 'DEPARTAMENTOS DE LUJO',
    aboutTitle: 'Tu Empresa',
    aboutGhost: '25 años de experiencia',
    aboutTitleBottom: 'creando experiencias residenciales de lujo',
    aboutText: 'Las experiencias residenciales que ofrecemos son únicas. Nuestros desarrollos se acomodan a las necesidades y exigencias de nuestros clientes. Todos incluyen extraordinarias amenidades que complementan el bienestar y forman parte de nuestro estilo de vida.',
    slides: [
      { title: 'Increíbles Residencias', desc: 'Disfruta de un excepcional estilo de vida en una comunidad inigualable.', cta: 'Ver más', href: 'residencias.html' },
      { title: 'Exclusivos Lotes Residenciales', desc: 'Abrazados por la naturaleza con majestuosas vistas. Elige el tuyo.', cta: 'Elige el tuyo', href: 'lotes-residenciales.html' },
      { title: 'Oficinas de lujo', desc: 'Espacios dinámicos de diseño contemporáneo y elegante.', cta: 'Ver más', href: 'oficinas.html' },
      { title: 'Un estilo de vida único', desc: 'Amenidades, seguridad y conectividad en un solo lugar.', cta: 'Ver más', href: 'estilo-de-vida.html' },
      { title: 'Conoce nuestro Showroom', desc: 'Vive la experiencia antes de elegir tu próximo hogar.', cta: 'Ver más', href: 'hub.html' }
    ],
    showroomHeading: 'Nuestro Showroom',
    showroomGhost: 'Visita',
    showroomText: 'En nuestro Showroom podrás conocer todas las opciones residenciales que hemos diseñado para quienes desean experimentar un estilo de vida diferente. Encontrarás los mejores desarrollos con amenidades de lujo en un entorno único.',
    hubTitleTop: 'VISITA EL SHOWROOM EN',
    hubTitleBottom: 'TU CENTRO DE EXPERIENCIA',
    blogTitleTop: 'CONOCE TU MARCA',
    blogTitleBottom: 'VISITA NUESTRO BLOG',
    faqTitleTop: 'Preguntas',
    faqTitleBottom: 'Frecuentes',
    modalTitle: 'EL MEJOR MOMENTO PARA COMENZAR EN <strong>TU MARCA</strong>',
    modalButton: 'Conoce más'
  },

  /* --- 9 tarjetas de la portada / Residencias --- */
  properties: [
    { id: 'residencia-1', name: 'Residencia Uno',      specs: 'DESDE 474m² A 484m²',  price: 'A PARTIR DE $39.8 mdp', image: 'assets/images/prop-1.jpg', url: 'detalle.html?id=residencia-1' },
    { id: 'residencia-2', name: 'Residencia Dos',      specs: 'DESDE 435m² A 1125m²', price: 'A PARTIR DE $29 mdp',   image: 'assets/images/prop-2.jpg', url: 'detalle.html?id=residencia-2' },
    { id: 'residencia-3', name: 'Residencia Tres',     specs: 'DESDE 496m² A 582m²',  price: 'A PARTIR DE $42.3 mdp',image: 'assets/images/prop-3.jpg', url: 'detalle.html?id=residencia-3' },
    { id: 'residencia-4', name: 'Residencia Cuatro',   specs: 'DESDE 328m² A 444m²',  price: 'A PARTIR DE $24.8 mdp',image: 'assets/images/prop-4.jpg', url: 'detalle.html?id=residencia-4' },
    { id: 'residencia-5', name: 'Residencia Cinco',    specs: 'DESDE 159m² A 344m²',  price: 'A PARTIR DE $11.9 mdp',image: 'assets/images/prop-5.jpg', url: 'detalle.html?id=residencia-5' },
    { id: 'residencia-6', name: 'Residencia Seis',     specs: 'DESDE 244m² A 588m²',  price: 'A PARTIR DE $15.8 mdp',image: 'assets/images/prop-6.jpg', url: 'detalle.html?id=residencia-6' },
    { id: 'residencia-7', name: 'Residencia Siete',    specs: 'DESDE 92.2m² A 243m²', price: 'A PARTIR DE $8.4 mdp', image: 'assets/images/prop-7.jpg', url: 'detalle.html?id=residencia-7' },
    { id: 'residencia-8', name: 'Residencia Ocho',     specs: 'DESDE 152m² A 174m²',  price: 'A PARTIR DE $10.2 mdp',image: 'assets/images/prop-8.jpg', url: 'detalle.html?id=residencia-8' },
    { id: 'residencia-9', name: 'Residencia Nueve',    specs: 'DESDE 114m² A 156.7m²',price: 'A PARTIR DE $9.8 mdp', image: 'assets/images/prop-9.jpg', url: 'detalle.html?id=residencia-9' }
  ],

  lots: [
    { id: 'lote-1', name: 'Isla del Encino',   specs: '240m²', price: 'Desde 5.7 mdp', image: 'assets/images/lifestyle-1.jpg', url: 'detalle.html?id=lote-1' },
    { id: 'lote-2', name: 'Isla del Romance',  specs: '205m²', price: 'Desde 5.1 mdp', image: 'assets/images/lifestyle-2.jpg', url: 'detalle.html?id=lote-2' },
    { id: 'lote-3', name: 'El Ensueño',        specs: '306m²', price: 'Desde 8.2 mdp', image: 'assets/images/lifestyle-3.jpg', url: 'detalle.html?id=lote-3' },
    { id: 'lote-4', name: 'Reserva',           specs: '300m²', price: 'Desde 9 mdp',   image: 'assets/images/lifestyle-4.jpg', url: 'detalle.html?id=lote-4' },
    { id: 'lote-5', name: 'BoConcept',         specs: '280m²', price: 'Desde 6 mdp',   image: 'assets/images/lifestyle-5.jpg', url: 'detalle.html?id=lote-5' }
  ],

  offices: [
    { id: 'torre-1', name: 'Torre Uno', specs: 'DESDE 30m²', price: 'PREVENTA A PARTIR DE $3.6 mdp', image: 'assets/images/detail-1.jpg', url: 'detalle.html?id=torre-1' }
  ],

  amenities: [
    { title: 'INCREÍBLES AMENIDADES QUE ELEVAN LA CALIDAD DE VIDA', text: 'Al interior de tu comunidad encontrarás todo tipo de amenidades que conforman la calidad de vida que nos distingue: áreas verdes, campos deportivos, senderos y espacios para toda la familia.', image: 'assets/images/lifestyle-1.jpg' },
    { title: 'SALUD, BIENESTAR Y DEPORTE', text: 'Espacios diseñados para tu bienestar diario, con gimnasios, canchas y rutas de esparcimiento rodeadas de naturaleza.', image: 'assets/images/lifestyle-2.jpg' },
    { title: 'GRANDES PARQUES Y ESPACIOS PET FRIENDLY', text: 'Amplias áreas verdes pensadas para convivir con la naturaleza y disfrutar con tus mascotas.', image: 'assets/images/lifestyle-3.jpg' },
    { title: 'ESCOLARIDAD COMPLETA Y SERVICIOS', text: 'Cercanía a escuelas, universidades y servicios de primer nivel para toda la familia.', image: 'assets/images/lifestyle-4.jpg' },
    { title: 'EXQUISITA GASTRONOMÍA', text: 'Restaurantes y espacios de convivencia para disfrutar cada momento.', image: 'assets/images/lifestyle-5.jpg' },
    { title: 'COWORKING E INNOVACIÓN', text: 'Un espacio moderno para trabajar, reunirse y crear en un entorno inspirador.', image: 'assets/images/lifestyle-6.jpg' }
  ],

  faq: [
    { q: '¿Dónde está ubicado el desarrollo y qué tan cerca está de la ciudad?', a: 'Nos encontramos en una ubicación estratégica, a solo unos minutos de las principales zonas corporativas y de entretenimiento. Permite disfrutar de un entorno natural y tranquilo sin renunciar a la conectividad.' },
    { q: '¿Qué tipo de departamentos ofrecen?', a: 'Contamos con un portafolio exclusivo de departamentos de lujo, arquitectura de vanguardia, vistas panorámicas, increíbles amenidades y acceso a espacios verdes.' },
    { q: '¿Por qué es una buena opción para invertir en bienes raíces?', a: 'Destaca por su alta plusvalía, proyectos innovadores, desarrollos en constante crecimiento y una ubicación privilegiada. Es una zona en expansión que ofrece excelentes rendimientos.' },
    { q: '¿Es un lugar seguro para vivir?', a: 'Sí. Contamos con seguridad 24/7, accesos controlados, monitoreo avanzado y protocolos estrictos de vigilancia.' },
    { q: '¿Qué amenidades y estilo de vida ofrecen?', a: 'El estilo de vida está enfocado en la tranquilidad, el bienestar y la exclusividad. Entre las amenidades destacan áreas verdes, zonas recreativas, senderos, servicios exclusivos y espacios ideales para disfrutar en familia.' },
    { q: '¿Se pueden adquirir lotes residenciales?', a: 'Sí. Ofrecemos lotes residenciales en comunidades privadas con vistas privilegiadas, máxima seguridad y la libertad de construir una residencia completamente personalizada.' },
    { q: '¿Cuentan con oficinas o espacios corporativos?', a: 'Así es. El desarrollo incluye proyectos de oficinas de alto nivel, ideales para empresas que buscan un entorno seguro, moderno y bien conectado.' },
    { q: '¿Qué hace diferente a este desarrollo de otros?', a: 'Combinamos naturaleza, seguridad, conectividad, diseño arquitectónico de alto nivel y una comunidad en crecimiento, con todo lo necesario para vivir, invertir y disfrutar.' }
  ],

  blog: [
    { id: 'articulo-1', title: 'Departamentos en preventa: ¿Cómo aprovechar los mejores precios?', date: '14 septiembre, 2026', excerpt: 'Te contamos por qué comprar en etapa de preventa puede ser la mejor decisión de inversión.', image: 'assets/images/blog-1.jpg', url: 'articulo.html?id=articulo-1', body: [
      'Comprar en etapa de preventa significa adquirir tu unidad desde las etapas más tempranas del proyecto, cuando aún es posible elegir la mejor ubicación dentro del desarrollo y personalizar ciertos acabados. Sustituye este párrafo con el contenido real de tu artículo.',
      'Además, los precios en preventa suelen ser más accesibles que en etapa de entrega, y el valor de la propiedad tiende a crecer conforme avanza la obra. Aprovecha las facilidades de pago y los beneficios exclusivos que solo se ofrecen al inicio. Sustituye este párrafo con el contenido real de tu artículo.'
    ] },
    { id: 'articulo-2', title: 'Lotes residenciales: la alternativa que cada vez más familias eligen', date: '11 septiembre, 2026', excerpt: 'Libertad para construir a tu medida dentro de una comunidad planeada y segura.', image: 'assets/images/blog-2.jpg', url: 'articulo.html?id=articulo-2', body: [
      'Los lotes residenciales ofrecen la posibilidad de diseñar y construir una casa según tus propias necesidades, dentro de un esquema de seguridad y servicios compartidos. Sustituye este párrafo con el contenido real de tu artículo.',
      'Al adquirir un lote en un desarrollo planeado, obtienes la libertad de la propiedad individual con las ventajas de una comunidad: vigilancia, áreas verdes y valorización sostenida en el tiempo. Sustituye este párrafo con el contenido real de tu artículo.'
    ] },
    { id: 'articulo-3', title: 'Los departamentos de lujo: ¿qué los diferencia?', date: '9 septiembre, 2026', excerpt: 'Ubicación, arquitectura, amenidades y servicios que marcan la diferencia.', image: 'assets/images/blog-3.jpg', url: 'articulo.html?id=articulo-3', body: [
      'Un departamento de lujo se distingue por su ubicación privilegiada, su arquitectura de vanguardia y materiales de primera calidad. Sustituye este párrafo con el contenido real de tu artículo.',
      'Las amenidades —como áreas verdes, roof gardens, gimnasio y espacios de coworking— junto con servicios personalizados, completan una experiencia de vida pensada para los detalles. Sustituye este párrafo con el contenido real de tu artículo.'
    ] },
    { id: 'articulo-4', title: '¿Qué evaluar más allá del precio por metro cuadrado?', date: '5 septiembre, 2026', excerpt: 'Una guía práctica para elegir tu próxima residencia con total confianza.', image: 'assets/images/blog-4.jpg', url: 'articulo.html?id=articulo-4', body: [
      'El precio por metro cuadrado es solo el punto de partida: revisa la calidad de la construcción, los acabados, la eficiencia de los espacios y la reputación del desarrollador. Sustituye este párrafo con el contenido real de tu artículo.',
      'También conviene evaluar la ubicación, los servicios del entorno, la plusvalía histórica de la zona y los costos de mantenimiento. Una buena decisión considera el panorama completo. Sustituye este párrafo con el contenido real de tu artículo.'
    ] },
    { id: 'articulo-5', title: '5 razones para elegir una comunidad privada', date: '28 agosto, 2026', excerpt: 'Seguridad, plusvalía, entorno natural y calidad de vida para toda la familia.', image: 'assets/images/blog-5.jpg', url: 'articulo.html?id=articulo-5', body: [
      'Seguridad con acceso controlado, áreas verdes, valorización, servicios compartidos y una comunidad vecinal activa son las razones que más pesan al elegir una comunidad privada. Sustituye este párrafo con el contenido real de tu artículo.',
      'Para las familias, suman la tranquilidad de entornos pensados para convivir: zonas de juego, senderos y espacios culturales a pocos pasos de casa. Sustituye este párrafo con el contenido real de tu artículo.'
    ] },
    { id: 'articulo-6', title: 'Casa o departamento: ¿Cuál es la mejor opción para ti?', date: '20 agosto, 2026', excerpt: 'Comparativa de estilos de vida para ayudarte a tomar la mejor decisión.', image: 'assets/images/blog-6.jpg', url: 'articulo.html?id=articulo-6', body: [
      'La casa ofrece independencia, patio y mayor espacio; el departamento, comodidad, amenidades y menos mantenimiento. La elección depende de tu estilo de vida y tus planes a futuro. Sustituye este párrafo con el contenido real de tu artículo.',
      'Ambas opciones son una inversión sólida cuando se eligen con información: define tu presupuesto, tus prioridades y el horizonte de tiempo que manejas. Sustituye este párrafo con el contenido real de tu artículo.'
    ] }
  ],

  footerLinks: {
    residencias: [
      { label: 'Residencia Uno', href: 'detalle.html?id=residencia-1' },
      { label: 'Residencia Dos', href: 'detalle.html?id=residencia-2' },
      { label: 'Residencia Tres', href: 'detalle.html?id=residencia-3' },
      { label: 'Residencia Cuatro', href: 'detalle.html?id=residencia-4' },
      { label: 'Residencia Cinco', href: 'detalle.html?id=residencia-5' },
      { label: 'Residencia Seis', href: 'detalle.html?id=residencia-6' },
      { label: 'Residencia Siete', href: 'detalle.html?id=residencia-7' },
      { label: 'Residencia Ocho', href: 'detalle.html?id=residencia-8' },
      { label: 'Residencia Nueve', href: 'detalle.html?id=residencia-9' }
    ],
    lots: [
      { label: 'Isla del Encino', href: 'detalle.html?id=lote-1' },
      { label: 'Isla del Romance', href: 'detalle.html?id=lote-2' },
      { label: 'El Ensueño', href: 'detalle.html?id=lote-3' },
      { label: 'Reserva', href: 'detalle.html?id=lote-4' },
      { label: 'BoConcept', href: 'detalle.html?id=lote-5' }
    ],
    offices: [ { label: 'Torre Uno', href: 'detalle.html?id=torre-1' } ],
    legal: [
      { label: 'Aviso de Privacidad', href: 'contacto.html#aviso' },
      { label: 'Aviso Legal', href: 'contacto.html#aviso' },
      { label: 'Política de Cookies', href: 'contacto.html#aviso' }
    ]
  }
};
