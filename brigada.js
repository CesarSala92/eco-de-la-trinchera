/* CRÓNICAS DE LA BRIGADA ROJA. Relatos de Val (Victor) y estado de su banda.
   CAPÍTULO NUEVO: añade una entrada al final de "capitulos" con el número del acta. El texto se copia tal cual lo manda Val, un párrafo por línea.
   ESTADO: actualiza "revision", "parte" y "filas" con https://trench-companion.com/warband/detail/600464
   Puntos, puesto, partidas y ducados salen solos de datos.js. */
const BRIGADA = {
  banda: "victor",
  revision: "2026-12-29",
  parte: "Litus dejó a siete fuera de combate el 18 de diciembre. La postpartida aún no consta en Trench Companion, así que las bajas definitivas están por conocerse.",
  filas: [
    { nombre:"Teniente Dreziel", rol:"Teniente", elite:true, equipo:"Pistola automática, pistola, espada y armadura reforzada", estado:"Herido el 8 de diciembre; recuperación total" },
    { nombre:"Sandalphon", rol:"Comulgante Carmesí", elite:true, equipo:"Campana de la Expiación y espadón", estado:"Sin heridas registradas" },
    { nombre:"Elyonel", rol:"Sacerdote Francotirador", elite:true, equipo:"Ametralladora", estado:"Sin heridas registradas" },
    { nombre:"", rol:"Clérigo de Trinchera", elite:true, equipo:"Escopeta automática, espada y armadura estándar", estado:"Sin heridas registradas" },
    { nombre:"", rol:"Infante mecanizado pesado", equipo:"Gran martillo, escudo balístico pesado y armadura mecánica", estado:"Sin heridas registradas" },
    { nombre:"", rol:"Yeoman superviviente", equipo:"Subfusil, espada y armadura estándar", estado:"Se unió tras la primera partida" },
    { nombre:"", rol:"Dos yeomen", equipo:"Fusil de cerrojo y bayoneta", estado:"Sin heridas registradas" },
    { nombre:"", rol:"Dos perros: uno de asalto y otro sanitario", equipo:"Botiquín el sanitario", estado:"Sin heridas registradas" }
  ],
  capitulos: [
    { n:1, partida:665722, texto:`El primero en levantarse fue, como siempre, la enorme mole de Sandalphon. El comunicante recogió la enorme campana que arrastraba con él desde Nueva Antioquia y alertó al resto de la Brigada con un único y seco trañido involuntario.
El alba había llegado, pero en la zona de guerra y las lodosas trincheras no había una gran diferencia entre el día y la noche; El humo de los constantes incendios, los restos de la artillería del día anterior y la continua combustión de los vehículos de ambos bandos oscurecía el sol hasta dar una patina de penumbra a las ruinas que tenían delante.
Una docena de ojos, humanos y caninos, convergieron en el Teniente Dreziel quien se atusaba el bigote encarado al norte, esperando paciente.
El vigía llegó dejándose caer dentro de la trinchera en la que se habían refugiado, trastabillando sobre las húmedas maderas llenas de mugre, lodo y sangre seca derramada durante dos cientos años. Aquel trozo de tierra perdido de la mano de Dios había cambiado de bando tantas veces que ya nadie sabía qué había habido allí antes de que llegara la guerra.
—Peregrinos armados. —Informó el soldado Ruziel sin resuello.— Les sigue anacoreta. Señor, van a pasar directamente por nuestro objetivo.
El Sacerdote Guerrero de la comitiva se acercó abriéndose paso entre los soldados que se apiñaban para recibir las noticias. —Los fieles no pueden contener su fervor ni ante los suyos. —Comenzó, con el tono lúgubre de siempre.— Pelearán por las sobras del campo de batalla en busca de un rifle que funcione o un petate con provisiones con moho.
—Como nosotros. —Afirmó Dreziel con un bufido fatigado.— Brigada Roja, en marcha. Mantendremos alejada esa Procesión del objetivo, sin derramar sangre cristiana.
Dos horas más tarde la violencia se había desatado desde el primer minuto en que ambas fuerzas cristianas habían divisado los movimientos de la otra; Los Peregrinos habían abierto fuego de rifle y algún tipo de lanzagranadas desgarbado pero efectivo. La Brigada Roja respondió y combatieron durante toda la mañana en cada vez menos espacio, más cercanos a una procesión de peregrinos que parecía ansiar dejar de lado las armas de fuego para emplear cuchillos y espadas, mientras la mole de su Anacoreta dominaba el campo de batalla recibiendo impasible el intenso y continuo fuego de la ametralladora pesada del Sacerdote Ciego Elyonel, que sin errar ningún disparo jamás superó su grueso blindaje a pesar de su bendecida insistencia.
Encontrándose a la defensiva, el Teniente Draziel y 'Tocino', su fiel acompañante canino, perdieron el duelo contra el líder de aquella procesión fanática, salvando su vida la intimidante presencia de Sandalphon; El Comunicante blandía espadón y campana como una sola arma, moviéndose con una velocidad inusitada para alguien de su deforme tamaño. Acabó envuelto en llamas y heridas que habrían matado varias veces a un hombre corriente, pero nunca cedió.
A pesar de la intensidad del enfrentamiento, ninguno de los bandos halló bajas notorias entre los suyos, un par de peregrinos que habían terminado su santo viaje allí, y más heridas en las ya acumuladas en la Brigada Roja. Tanto los Peregrinos como los soldados de Antioquia se retiraron al unísono, con una coordinación traída desde la experiencia en el campo y no la comunicación.
Seguir combatiendo sólo les conduciría a un derramamiento de sangre mayor y fútil, por lo que ambos contingentes terminaron reagrupándose para desviar su camino y no volver a coincidir, dejando a su suerte las maravillas que pudieran ocultar aquellas ruinas en mitad de la trinchera.` }
  ]
};
