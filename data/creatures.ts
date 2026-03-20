export interface Creature {
  id: string;
  name: string;
  subtitle: string;
  image: string;
  class: string;
  subclass: string;
  threatLevel: string;
  region: string;
  susceptibilities: string[];
  immunities: string[];
  habitat: string;
  shortDescription: string;
  fullDescription: string;
  funFact: string;
  tags: string[];
}

export type Categories =
  | "Criatura"
  | "Ritual"
  | "Creencia"
  | "Lugar Misterioso"
  | "Leyenda Urbana"
  | "Señales y Presagios"
  | "Personajes Populares";

export const creatures: Creature[] = [
  {
    id: "lobizon",
    name: "Lobizón",
    subtitle: "La Maldición del Séptimo Hijo",
    image: "lobizon",
    class: "Criatura",
    subclass: "Terrestre",
    threatLevel: "Maldición de Sangre (Nivel IV)",
    region: "Litoral y Pampa",
    susceptibilities: ["Balas de plata", "Reza en latín", "Agua bendita"],
    immunities: ["Armas normales"],
    habitat:
      "Monte espeso, cementerios y proximidades de compromisos de compromiso",
    shortDescription:
      "Criatura licantrópica del folklore argentino, el séptimo hijo varón maldito.",
    fullDescription:
      "La leyenda del Lobizón es una de las más arraigadas en el folklore argentino y paraguayo. Se dice que el séptimo hijo varón de una progenie ininterrumpida de varones cae bajo una sombra antigua y terrible. Al alcanzar la madurez, durante las noches de luna llena, su humanidad se desvanece para dar paso a una bestia híbrida entre hombre y canino de dimensiones grotescas.\n\nA diferencia del licántropo europeo, el Lobizón no es solo un lobo, sino una criatura desgarbada, de pelaje oscuro y aceitoso, con orejas desproporcionadas que arrastra por el suelo. Se alimenta de carroña y merodea los cementerios en busca de restos humanos, emitiendo un aullido que hiela la sangre de quienes habitan los montes espesos del Litoral.",
    funFact:
      'Tradicionalmente, en Argentina, el Presidente de la Nación apadrina al séptimo hijo varón consecutivo mediante el "madrinazgo presidencial", una práctica que se cree evita que se convierta en Lobizón. Esta ley se mantiene vigente con acierto.',
    tags: ["Criatura", "Relicto", "Litoral y Pampa"],
  },
  {
    id: "llorona",
    name: "La Llorona",
    subtitle: "El Lamento de las Aguas",
    image: "llorona",
    class: "Criatura",
    subclass: "Terrestre",
    threatLevel: "Maldición Eterna (Nivel III)",
    region: "Noroeste y Centro",
    susceptibilities: ["Oraciones", "Cruz de madera", "Sal bendita"],
    immunities: ["Armas físicas", "Fuego"],
    habitat: "Ríos, arroyos y lagunas en noches de niebla",
    shortDescription:
      "Espíritu atormentado que vaga por las aguas llorando por sus hijos perdidos.",
    fullDescription:
      "La Llorona es uno de los espectros más temidos del folklore latinoamericano con profundas raíces en la tradición argentina. Se manifiesta como una mujer etérea de vestiduras blancas desgarradas, cuyo llanto desgarrador resuena en las riberas de ríos y arroyos durante las noches más oscuras.\n\nSegún la leyenda, fue una mujer que en un arrebato de locura o desesperación ahogó a sus propios hijos, condenándose a vagar eternamente buscándolos. Su presencia se anuncia con un llanto lastimero que crece en intensidad a medida que se aproxima. Quienes la han visto describen una figura translúcida con el cabello negro cubriendo su rostro desfigurado por el dolor eterno.",
    funFact:
      "En algunas regiones del noroeste argentino, los pobladores colocan recipientes con agua bendita en las ventanas para evitar que La Llorona se acerque a los hogares donde hay niños pequeños.",
    tags: ["Espectro", "Maldita", "Noroeste"],
  },
  {
    id: "pombero",
    name: "El Pombero",
    subtitle: "El Señor de la Noche",
    image: "pombero",
    class: "Criatura",
    subclass: "Terrestre",
    threatLevel: "Amenaza Nocturna (Nivel II)",
    region: "Litoral y NEA",
    susceptibilities: ["Tabaco", "Miel", "Caña con ruda"],
    immunities: ["Trampas físicas"],
    habitat: "Bosques subtropicales, esteros y cercanías de ranchos",
    shortDescription:
      "Duende nocturno del Litoral que acecha a quienes transitan los montes de noche.",
    fullDescription:
      "El Pombero, también conocido como Pomberito o Karaí Pyhare (Señor de la Noche en guaraní), es una de las criaturas más temidas y respetadas del folclore del nordeste argentino. De aspecto bajo y fornido, cubierto de pelo oscuro, posee la capacidad de imitar cualquier sonido del monte y hacerse invisible a voluntad.\n\nSe dice que merodea los ranchos por las noches, robando gallinas, tabaco y miel. Puede ser tanto protector como castigador: aquellos que le dejan ofrendas de tabaco y caña gozan de su protección, mientras que quienes silban de noche o se burlan de él sufren su venganza, que puede ir desde pesadillas hasta la desaparición misteriosa.",
    funFact:
      "En las provincias de Corrientes y Misiones, muchos pobladores rurales dejan tabaco y miel en los postes de sus cercos como ofrenda al Pombero para asegurar buenas cosechas.",
    tags: ["Duende", "Nocturno", "Litoral"],
  },
  {
    id: "almamula",
    name: "La Almamula",
    subtitle: "La Bestia de Fuego",
    image: "almamula",
    class: "Criatura",
    subclass: "Maldito",
    threatLevel: "Castigo Divino (Nivel III)",
    region: "Santiago del Estero",
    susceptibilities: ["Rezos", "Agua bendita", "Campanas de iglesia"],
    immunities: ["Fuego", "Armas de hierro"],
    habitat: "Caminos rurales y montes en noches tormentosas",
    shortDescription:
      "Mula envuelta en llamas que galopa por los caminos como castigo por pecados carnales.",
    fullDescription:
      "La Almamula es una de las leyendas más oscuras del folklore santiagueño. Se trata de una mujer condenada a transformarse en una mula fantasmal envuelta en llamas que recorre los caminos rurales arrastrando cadenas durante las noches de tormenta.\n\nLa tradición señala que esta maldición cae sobre mujeres que cometieron pecados considerados imperdonables, particularmente relaciones incestuosas o sacrilegas. Su galope infernal se escucha a kilómetros de distancia, acompañado del tintineo de cadenas y un relincho que hiela la sangre. Quien se cruce en su camino y logre cortarle las riendas o herirla con un cuchillo bendecido, la liberará de su maldición.",
    funFact:
      "En Santiago del Estero, durante las noches de tormenta, los ancianos aconsejan no salir de las casas y mantener las puertas cerradas con un crucifijo detrás, pues es cuando la Almamula recorre los caminos con mayor ferocidad.",
    tags: ["Maldito", "Bestia", "Santiago del Estero"],
  },
  {
    id: "familiar",
    name: "El Familiar",
    subtitle: "La Sombra del Ingenio",
    image: "familiar",
    class: "Criatura",
    subclass: "Demonio",
    threatLevel: "Pacto Oscuro (Nivel V)",
    region: "Tucumán y NOA",
    susceptibilities: ["Crucifijo", "Nombres sagrados"],
    immunities: ["Armas convencionales", "Fuego", "Veneno"],
    habitat: "Ingenios azucareros y plantaciones de caña",
    shortDescription:
      "Serpiente demoníaca que habita en los ingenios, alimentada con sangre de trabajadores.",
    fullDescription:
      "El Familiar es quizás la leyenda más siniestra del noroeste argentino, particularmente arraigada en las provincias azucareras de Tucumán, Salta y Jujuy. Se dice que es una bestia demoníaca — generalmente descrita como una enorme serpiente negra o un perro gigantesco de ojos llameantes — que habita en los sótanos de los ingenios azucareros.\n\nSegún la tradición popular, los dueños de los ingenios sellaron pactos con el Diablo para asegurar la prosperidad de sus negocios. A cambio, debían alimentar a El Familiar con la sangre de trabajadores, quienes desaparecían misteriosamente en época de zafra. La criatura devoraba a los peones más débiles o desobedientes, y su presencia explicaba las terribles condiciones laborales y las muertes inexplicables en las plantaciones.",
    funFact:
      "La leyenda de El Familiar tiene raíces en las denuncias reales de explotación laboral en los ingenios azucareros del siglo XIX y principios del XX, donde las condiciones inhumanas causaban numerosas muertes entre los trabajadores.",
    tags: ["Demonio", "Pacto", "Tucumán"],
  },
  {
    id: "luz-mala",
    name: "La Luz Mala",
    subtitle: "Fuegos Fatuos de la Pampa",
    image: "luz-mala",
    class: "Señales y Presagios",
    subclass: "Fenómeno",
    threatLevel: "Señal Ominosa (Nivel I)",
    region: "Pampa y Patagonia",
    susceptibilities: ["Cuchillo clavado en el suelo", "Oraciones"],
    immunities: ["Contacto físico"],
    habitat: "Llanuras, campos abiertos y cementerios abandonados",
    shortDescription:
      "Luces fantasmales que flotan sobre los campos pampeanos, presagio de muerte o tesoros.",
    fullDescription:
      "La Luz Mala es uno de los fenómenos sobrenaturales más reportados en la vastedad de la pampa y la Patagonia argentina. Se manifiesta como esferas luminosas de tonalidades verdosas, azuladas o anaranjadas que flotan a baja altura sobre los campos, especialmente durante las noches húmedas y sin luna.\n\nLa tradición gaucha sostiene que estas luces son las almas de los muertos sin bautizar que vagan sin descanso, o bien señales que indican la ubicación de entierros indígenas o tesoros ocultos. Sin embargo, seguir la Luz Mala es considerado extremadamente peligroso: puede conducir al viajero a pantanos mortales, precipicios o directamente arrebatarle el alma. La única protección conocida es clavar un cuchillo en la tierra y rezar mientras se mira hacia abajo.",
    funFact:
      "La ciencia atribuye la Luz Mala a la fosforescencia producida por la descomposición de materia orgánica rica en fósforo, un fenómeno conocido como fuego fatuo. Sin embargo, muchos gauchos y pobladores rurales insisten en su naturaleza sobrenatural.",
    tags: ["Fenómeno", "Espíritu", "Pampa"],
  },
];
