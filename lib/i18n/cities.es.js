// Páginas de ciudad — versión en español.
//
// BORRADOR. Pensado para personas que llegan a Canadá desde otro país, que son
// quienes buscan en español: por eso el tono explica más y da menos por
// sabido que la versión en inglés.
//
// Mismas reglas que lib/cityContent.js: solo hechos duraderos. Ningún alquiler
// promedio ni tasa de vacancia; las cifras se leen de los anuncios en vivo.
// Los textos sobre normas de alquiler son orientación general y no sustituyen
// al contrato.

const FREE = {
  q: "¿RentBolt cobra alguna tarifa a los inquilinos?",
  a: "No. Nuestro servicio es gratuito para los inquilinos: nos pagan los propietarios y administradores de los edificios que representamos.",
};

export const ONTARIO_KNOW = [
  {
    h: "El contrato estándar",
    p: "En Ontario, la mayoría de los alquileres residenciales privados deben usar el formulario de contrato estándar de la provincia. Si un propietario te pide firmar otra cosa, conviene preguntar antes de firmar.",
  },
  {
    h: "Depósitos",
    p: "El propietario puede pedir un depósito de alquiler de hasta un mes, que se aplica a tu último mes, y un depósito por las llaves que cubra el costo real de reponerlas. No se permite un depósito aparte por daños.",
  },
  {
    h: "Aumentos de alquiler",
    p: "En la mayoría de las unidades, el alquiler puede subir una vez cada doce meses, con el aviso por escrito correspondiente, y el aumento tiene un tope que la provincia fija cada año. Algunos edificios más nuevos están exentos de ese tope, así que conviene preguntar cuál es tu caso.",
  },
  {
    h: "Si algo sale mal",
    p: "En Ontario, los conflictos entre propietarios e inquilinos los resuelve la Landlord and Tenant Board (la junta de propietarios e inquilinos), no los tribunales.",
  },
];

export const CITIES = {
  montreal: {
    headline: "Apartamentos en alquiler en Montreal",
    blurb:
      "Explora los apartamentos disponibles en todo Montreal con un asesor de RentBolt que conoce el edificio, no solo el anuncio.",
    intro: [
      "En Montreal se alquila de forma distinta al resto de Canadá. La mayoría de los contratos van del 1 de julio al 30 de junio, por eso toda la ciudad parece mudarse el mismo fin de semana, y por eso los mejores apartamentos se reservan meses antes de esa fecha. Buscar en abril para mudarse en julio es lo normal aquí; buscar en junio es llegar tarde.",
      "RentBolt trabaja directamente con los propietarios y administradores de los edificios de abajo, así que nuestros asesores pueden contarte lo que una foto no muestra: qué unidades dan de verdad al patio, cómo es el edificio en febrero y si la unidad que quieres tiene posibilidades de volver a quedar libre esta temporada.",
    ],
    knowBlocks: [
      {
        h: "Los contratos y el ciclo del 1 de julio",
        p: "Un contrato típico en Quebec dura doce meses, normalmente del 1 de julio al 30 de junio, y se renueva automáticamente salvo que se dé aviso a tiempo. Los plazos de aviso los fija la ley, no el propietario: para un contrato que termina en junio, el aviso suele darse con varios meses de antelación.",
      },
      {
        h: "3½, 4½, 5½: cómo se miden los apartamentos",
        p: "En Quebec se cuentan los ambientes, no las habitaciones. La cocina, la sala y cada dormitorio cuentan como un ambiente, y el baño como medio. Un 3½ tiene un dormitorio, un 4½ tiene dos y un 5½ tiene tres. En este sitio, los filtros indican el número de habitaciones.",
      },
      {
        h: "Los depósitos funcionan distinto aquí",
        p: "En Quebec el propietario puede pedir el primer mes de alquiler, y nada más. Los depósitos de garantía, los depósitos por daños y el último mes por adelantado no están permitidos como en Ontario. Si vienes de otra provincia o de otro país, calcula un mes, no dos o tres.",
      },
      {
        h: "La sección G y lo que pagaba el inquilino anterior",
        p: "El contrato de Quebec incluye una sección donde el propietario declara el alquiler más bajo pagado en los últimos doce meses. Vale la pena leerla antes de firmar: te muestra cuánto ha cambiado el alquiler, y tienes un plazo limitado después de firmar para impugnar un aumento.",
      },
      {
        h: "Cesión de contrato",
        p: "Ceder un contrato (cession de bail) es habitual en Montreal y es una forma legítima de quedarte con un buen apartamento a mitad de ciclo. El propietario solo puede negarse por un motivo serio.",
      },
    ],
    faqs: [
      {
        q: "¿Cuándo conviene empezar a buscar apartamento en Montreal?",
        a: "Para mudarte el 1 de julio, empieza en marzo o abril. La mayoría de los contratos en Quebec terminan el 30 de junio, así que casi toda la oferta se publica en primavera y las mejores unidades se van pronto. Fuera de ese ciclo hay menos disponibilidad, pero la hay: nuestros asesores pueden decirte qué se libera de verdad.",
      },
      {
        q: "¿Necesito un depósito de garantía para alquilar en Montreal?",
        a: "No. En Quebec el propietario puede cobrar el primer mes de alquiler y nada más. Los depósitos de garantía, los depósitos por daños y el último mes por adelantado no están permitidos.",
      },
      FREE,
      {
        q: "¿Puedo alquilar en Montreal sin historial de crédito en Canadá?",
        a: "Muchas veces sí. Aquí alquilan con frecuencia recién llegados y estudiantes. Los requisitos cambian según el edificio, y un asesor puede indicarte cuáles están acostumbrados a solicitantes internacionales.",
      },
      {
        q: "¿Qué zonas de Montreal cubre RentBolt?",
        a: "Trabajamos en toda la isla y sus alrededores, incluidos el centro y Ville-Marie, Plateau-Mont-Royal, Rosemont, Villeray, Ahuntsic-Cartierville, NDG y Côte-des-Neiges, Verdun, Griffintown y el West Island.",
      },
    ],
  },

  ottawa: {
    headline: "Apartamentos en alquiler en Ottawa",
    blurb:
      "Apartamentos disponibles en todo Ottawa, desde Centretown hasta las afueras, con un asesor que conoce cada edificio.",
    intro: [
      "El mercado de alquiler de Ottawa se mueve al ritmo de la administración pública, dos grandes universidades y un sector tecnológico estable, por lo que la demanda es menos estacional que en la mayoría de las ciudades canadienses, aunque alcanza su punto más alto a finales del verano, cuando llegan los estudiantes.",
      "RentBolt representa directamente los edificios de abajo. Eso significa que un asesor puede decirte qué unidades están realmente disponibles, cómo es de verdad el trayecto al centro y cómo es vivir en un edificio, no solo visitarlo.",
    ],
    faqs: [
      {
        q: "¿Cuál es la mejor zona para alquilar en Ottawa?",
        a: "Depende de tu trayecto diario. Centretown y Sandy Hill te dejan a poca distancia a pie del centro y de las universidades. Westboro y Hintonburg ofrecen más espacio y una calle comercial más animada, un poco más lejos. Nuestros asesores te ayudarán a elegir los edificios que encajan contigo.",
      },
      {
        q: "¿Cuál es la época de más demanda para alquilar en Ottawa?",
        a: "El final del verano, cuando llegan los estudiantes para septiembre a uOttawa, Carleton y Algonquin. Si te mudas entonces, empieza a buscar en primavera.",
      },
      FREE,
    ],
  },

  toronto: {
    headline: "Apartamentos en alquiler en Toronto",
    blurb:
      "Apartamentos en todo Toronto con un asesor de RentBolt que trabaja directamente con los edificios, no con un portal de anuncios.",
    intro: [
      "Toronto es el mercado de alquiler más competitivo del país, y las buenas unidades suelen alquilarse a los pocos días de publicarse. Llegar primero importa aquí más que en cualquier otro lugar donde trabajamos, igual que contar con alguien que se entera de una unidad antes de que se anuncie.",
      "Los edificios de abajo son los que RentBolt representa directamente. Un asesor puede organizar una visita rápido, explicarte qué exige realmente la solicitud y decirte con franqueza si tienes posibilidades reales en un edificio antes de que le dediques una semana.",
    ],
    faqs: [
      {
        q: "¿Qué tan rápido se alquilan los apartamentos en Toronto?",
        a: "Rápido. Las unidades más buscadas suelen alquilarse en días. Tener tus documentos listos antes de la visita (identificación, comprobante de ingresos y referencias) es la mayor ventaja que puedes darte.",
      },
      {
        q: "¿Qué necesito para solicitar un apartamento en Toronto?",
        a: "Por lo general, una identificación con foto, un comprobante de ingresos como recibos de sueldo recientes o una carta de empleo, y referencias de un propietario anterior. Los requisitos cambian según el edificio, y un asesor te dirá qué pide uno en concreto.",
      },
      FREE,
    ],
  },

  mississauga: {
    headline: "Apartamentos en alquiler en Mississauga",
    blurb:
      "Apartamentos en Mississauga, desde el centro hasta la orilla del lago, con un asesor que conoce los edificios de primera mano.",
    intro: [
      "Mississauga atrae a quienes quieren más espacio del que ofrece el centro de Toronto sin renunciar al trayecto: el tren GO llega a Union Station en bastante menos de una hora desde varias estaciones, y MiWay cubre la propia ciudad.",
      "RentBolt trabaja directamente con los edificios de abajo. Un asesor puede decirte cuáles convienen para ir a diario a Toronto, cuáles son mejores para familias y qué está realmente disponible ahora, no lo que sigue publicado en internet.",
    ],
    faqs: [
      {
        q: "¿Es más barato alquilar en Mississauga que en Toronto?",
        a: "En general se consigue más espacio por el mismo dinero que en el centro de Toronto, aunque la diferencia cambia según el edificio y la cercanía a una estación GO. Un asesor puede comparar edificios concretos contigo.",
      },
      {
        q: "¿Cuánto dura el trayecto de Mississauga al centro de Toronto?",
        a: "En tren GO, por la línea Lakeshore West, es alrededor de media hora hasta Union Station, según la estación y la hora. En auto varía mucho más con el tráfico.",
      },
      FREE,
    ],
  },

  ajax: {
    headline: "Apartamentos en alquiler en Ajax",
    blurb:
      "Apartamentos en Ajax y la región de Durham, con un asesor de RentBolt que trabaja directamente con cada edificio.",
    intro: [
      "Ajax está a orillas del lago Ontario, en la región de Durham, al este de Toronto, con servicio de tren GO en la línea Lakeshore East hasta Union Station. Atrae a quienes quieren edificios más nuevos y más espacio del que permite el centro, manteniendo un tren directo al trabajo.",
      "Los edificios de abajo son los que RentBolt representa directamente, así que un asesor puede organizar una visita y decirte qué está realmente disponible, no lo que sigue apareciendo en internet.",
    ],
    faqs: [
      {
        q: "¿Cómo llego de Ajax a Toronto?",
        a: "Ajax está en la línea Lakeshore East del tren GO, con servicio directo a Union Station, y la autopista 401 cruza la región para quienes van en auto.",
      },
      {
        q: "¿Es Ajax un buen lugar para alquilar?",
        a: "Conviene a quienes buscan edificios más nuevos, más espacio y un trayecto sencillo en tren a Toronto. Hay menos oferta que en la ciudad, así que cuando aparece la unidad adecuada vale la pena decidirse.",
      },
      FREE,
    ],
  },

  london: {
    headline: "Apartamentos en alquiler en London, Ontario",
    blurb:
      "Apartamentos en todo London, Ontario, con un asesor que conoce cada edificio de primera mano.",
    intro: [
      "El mercado de alquiler de London está marcado por Western University y Fanshawe College, lo que crea un ciclo muy definido en torno a septiembre y una competencia real por las unidades bien ubicadas a finales del verano.",
      "RentBolt representa directamente los edificios de abajo. Un asesor puede decirte cuáles son realistas para un presupuesto de estudiante, cuáles convienen a familias o profesionales y qué está realmente disponible para tu fecha de mudanza.",
    ],
    faqs: [
      {
        q: "¿Cuándo conviene buscar apartamento en London, Ontario?",
        a: "Si te mudas para septiembre, empieza en primavera. La demanda estudiantil alrededor de Western y Fanshawe reduce mucho la oferta durante el verano.",
      },
      {
        q: "¿Hay apartamentos adecuados para estudiantes en London?",
        a: "Sí, y muchos edificios están acostumbrados a solicitudes de estudiantes y a los avales. Un asesor puede indicarte los que están cerca del campus y del transporte.",
      },
      FREE,
    ],
  },

  "kitchener-waterloo": {
    headline: "Apartamentos en alquiler en Kitchener–Waterloo",
    blurb:
      "Apartamentos en Kitchener, Waterloo y Cambridge, con un asesor que trabaja directamente con los edificios.",
    intro: [
      "Kitchener–Waterloo combina un sector tecnológico importante con dos universidades, lo que genera una demanda constante todo el año y un pico marcado cada vez que cambia un período de prácticas (co-op). El tren ligero ION también ha concentrado los edificios más nuevos a lo largo de su recorrido.",
      "RentBolt trabaja directamente con los edificios de abajo, así que un asesor puede decirte qué está realmente disponible, qué conviene para un período de prácticas de cuatro meses y qué edificios valen la caminata hasta el tren ligero.",
    ],
    faqs: [
      {
        q: "¿Puedo alquilar por un período de prácticas de cuatro meses en Kitchener–Waterloo?",
        a: "Algunos edificios aceptan plazos más cortos y subarriendos, aunque la mayoría de los contratos son de doce meses. Dile tus fechas a un asesor y se centrará en los edificios que pueden adaptarse.",
      },
      {
        q: "¿Es mejor alquilar en Waterloo o en Kitchener?",
        a: "Waterloo queda más cerca de las universidades, el centro de Kitchener tiene más edificios de alquiler nuevos y el tren ligero ION los conecta. La respuesta depende de tu trayecto diario.",
      },
      FREE,
    ],
  },
};
