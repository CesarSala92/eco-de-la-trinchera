/* DATOS DEL PERIÓDICO. Es el único archivo que hay que tocar para sacar una edición nueva; index.html calcula lo demás
   (clasificación, evolución, previas, partidas pendientes, cuadro de honor y hemeroteca).

   Origen: https://trench-companion.com/campaigns/594681  (cada partida en /games/<id>, cada banda en /warband/detail/<id>; allí las fechas van en MM/DD).

   PARA UNA EDICIÓN NUEVA
   1. partidas: añade cada acta nueva. resultado: "A" | "B" | "E" (empate) | "npA" | "npB" (no se presentó). Puntos: 15 / 10 / 7 / 5.
   2. ediciones: UN NÚMERO POR PARTIDA, al final de la lista. Sin partida nueva no hay número nuevo. No borres los anteriores: son la hemeroteca.
      actualidad: fecha de la última revisión, inicio de la jornada siguiente y avisos en vigor.
   3. bandas: actualiza ducados, gloria, tc (puntos que muestra Trench Companion) y élites.
   4. sucesos: solo élites. tipo: "muerte" (sale como esquela), "herida" o "ascenso".
   5. voces: frases reales de los jugadores. No se inventan.
   6. Foto de una partida: súbela a la carpeta fotos/ con el número del acta (686407.jpg). Sale sola en su crónica y en su portada. */
const DATOS = {
  total: 12,
  bandas: [
    { id:"litus",  jugador:"Litus",  nick:"Litus", banda:"La pestilencia de Litus", faccion:"Culto del Grial Negro", ducados:728, gloria:2, tc:22, url:594886, elites:["Señor de los Tumores", "Caballero de la Plaga", "Heraldo de Belcebú"] },
    { id:"victor", jugador:"Victor", nick:"Val", banda:"La Brigada Roja Válfica", faccion:"La Brigada Roja", ducados:789, gloria:0, tc:10, url:600464, elites:["Teniente", "Comulgante Carmesí", "Sacerdote Francotirador", "Clérigo de Trinchera"] },
    { id:"guillem", jugador:"Guillem", nick:"SenyorWookie", banda:"Anti Jesus", faccion:"Incursores Navales Herejes", ducados:799, gloria:0, tc:15, url:478429, elites:["Capitán Hereje", "Corista Ahogado", "Incursor Hereje", "Incursor Hereje"] },
    { id:"marc",   jugador:"Marc",   nick:"Mark_Chambers22", banda:"Por la gloria de La Marca", faccion:"Sultanato del Muro de Hierro", ducados:698, gloria:0, tc:0, url:595865, elites:["Capitán Yüzbaşı", "Asesino del Sultanato"] },
    { id:"morzan", jugador:"Morzan", nick:"", banda:"El peregrinaje de San Cucufate", faccion:"Procesión de la Sagrada Aflicción", ducados:704, gloria:2, tc:25, url:594691, elites:["Megan Fox", "Llados El Profeta", "Bruno Ojo Vago"] },
    { id:"santi",  jugador:"Santi", nick:"LordSalas", banda:"Spearhead of God 16", faccion:"Stoßtruppen del Estado Libre de Prusia", ducados:785, gloria:0, tc:14, url:473688, elites:["Federica Goldilocks", "Rasputín", "Sir Ausbich", "Gabriel"] }
  ],
  partidas: [
    { id:708082, jornada:2, fecha:"2026-12-30", escenario:"Asalto a los suministros", a:"morzan", b:"santi", resultado:"A", verificada:false,
      pvA:8, pvB:7, bajasA:2, bajasB:3, gestasA:["Victoria o muerte"], gestasB:["Incursión audaz"],
      titular:"Un solo punto decide el asalto",
      pieFoto:"El campo de batalla de Morzan y Santi. Fotografía de nuestro corresponsal.",
      cronica:"Morzan gana por la mínima, 8 a 7, a unos prusianos que causaron más bajas de las que sufrieron: tres por dos. Los peregrinos entierran a Litus II El Renacido, que esta vez no renace. También cayó Berserk, ya de vuelta en las filas como Mártir Penitente. La monja Megan Fox asciende a élite, y el hallazgo de un caballero caído cierra una jornada de 180 ducados y un punto de gloria." },
    { id:686407, jornada:2, fecha:"2026-12-18", escenario:"Caza de héroes", a:"litus", b:"victor", resultado:"A", verificada:false,
      pvA:24, pvB:18, bajasA:7, bajasB:1, gestasA:["Matar a sus líderes","Tirador certero"], gestasB:[],
      titular:"Siete bajas en la caza de héroes",
      pieFoto:"Litus y Victor, en plena caza de héroes. Fotografía de nuestro corresponsal.",
      cronica:"Tras caer en la primera jornada, Litus se rehace a costa de la Brigada Roja: siete bajas causadas por una sola sufrida y dos gestas gloriosas. Un Heraldo de Belcebú asciende a élite, y la banda vuelve con 140 ducados, dos puntos de gloria y una bolsa de mapas y documentos." },
    { id:671700, jornada:1, fecha:"2026-12-11", escenario:"Conquistar la tierra de nadie", a:"litus", b:"marc", resultado:"B", verificada:true,
      pvA:20, pvB:22, bajasA:2, bajasB:3, gestasA:[], gestasB:["Señor de la guerra","Derramamiento de sangre","Valor suicida"],
      titular:"El Sultanato gana por dos puntos",
      pieFoto:"El campo de batalla de Litus y Marc. Fotografía de nuestro corresponsal.",
      cronica:"Victoria muy ajustada de Marc, que firma tres gestas gloriosas, más que nadie en una sola partida. Litus pierde un Siervo del Grial y se consuela con 80 ducados hallados en una casa en ruinas." },
    { id:665722, jornada:1, fecha:"2026-12-08", escenario:"Conquistar la tierra de nadie", a:"morzan", b:"victor", resultado:"E", verificada:true,
      pvA:16, pvB:16, bajasA:2, bajasB:2, gestasA:["Derramamiento de sangre","Valor suicida"], gestasB:[],
      titular:"Tablas entre peregrinos y rojos",
      pieFoto:"El campo de batalla de Morzan y Victor. Fotografía de nuestro corresponsal.",
      cronica:"Dieciséis puntos y dos bajas causadas por cada bando. Morzan suma dos gestas y 100 ducados, pero entierra a su Prisionero Eclesiástico. El Teniente de Victor cayó en combate y se ha recuperado por completo; un superviviente se une a su brigada." },
    { id:607255, jornada:1, fecha:"2026-11-08", escenario:"Escenario personalizado", a:"santi", b:"guillem", resultado:"B", verificada:true,
      pvA:1, pvB:18, bajasA:1, bajasB:1, gestasA:["Sobrevivir para contarlo"], gestasB:["Buena caza","Victorioso"],
      titular:"Los herejes arrollan a los prusianos",
      pieFoto:"El campo de batalla de Santi y Guillem. Fotografía de nuestro corresponsal.",
      cronica:"Guillem abre la campaña con un rotundo 18 a 1 sobre los prusianos de Santi. La sangre, en cambio, se repartió por igual: una baja causada por cada banda." }
  ],
  sucesos: [
    { tipo:"herida", fecha:"2026-12-08", nombre:"El Teniente", banda:"victor", texto:"Cayó en combate frente a los peregrinos de Morzan. Recuperación total, sin cicatrices." },
    { tipo:"ascenso", fecha:"2026-12-18", nombre:"Heraldo de Belcebú", banda:"litus", texto:"Asciende a élite tras la caza de héroes." },
    { tipo:"ascenso", fecha:"2026-12-29", nombre:"Sir Ausbich", banda:"santi", texto:"Infante mecanizado pesado. Figura ya entre los élites." },
    { tipo:"ascenso", fecha:"2026-12-29", nombre:"Dos Incursores Herejes", banda:"guillem", texto:"Figuran ya entre los élites." },
    { tipo:"ascenso", fecha:"2026-12-30", nombre:"Megan Fox", banda:"morzan", texto:"Monja Estigmática. Asciende a élite tras el asalto a los suministros." }
  ],

  /* { partida:686407, jugador:"litus", fecha:"2026-12-29", texto:"…" } */
  voces: [],

  /* Lo que está en vigor hoy. Se muestra en la última edición; se cambia sin necesidad de sacar un número nuevo. */
  actualidad: {
    fecha:"2026-12-30", siguiente:"2027-01-14",
    avisos:[{t:"Se amplía la jornada 2",x:"Hay de plazo hasta el 14 de enero de 2027, día en que comienza la jornada 3."},{t:"Nuevas fechas",x:"A partir de la jornada 3, dos semanas por jornada. La campaña terminaría el 2 de junio."},{t:"Actas sin verificar",x:"Morzan contra Santi y Litus contra Victor están pendientes de verificación en Trench Companion."}]
  },

  /* Un número por partida, más el núm. 1 de presentación. */
  ediciones: [
    { n:1, fecha:"2026-11-02", jornada:1, umbral:700, grabado:"trinchera", foto:"fotos/numero-1.jpg", retro:true,
      titular:"Comienza la campaña «Marca de Egara»",
      entradilla:"Seis comandantes, doce jornadas y una sola tierra de nadie.",
      pie:"Tres combatientes montan guardia ante un cartel de reclutamiento. Fotografía de nuestro corresponsal.",
      texto:["Se abre hoy la primera de las doce jornadas. Las diez primeras son una liga a doble vuelta, todos contra todos; las dos últimas se emparejarán según la clasificación.","Concurren el Grial Negro, la Brigada Roja, el Sultanato, los Incursores Navales, los peregrinos de la Sagrada Aflicción y los Stoßtruppen prusianos. No hay premios: solo gloria y barro."],
      avisos:[{t:"Regístrese toda acta",x:"El seguimiento de la campaña se lleva en Trench Companion."}] },
    { n:2, fecha:"2026-11-08", jornada:1, umbral:700, grabado:"canon", partida:607255, retro:true,
      titular:"Los herejes de Guillem arrollan a los prusianos: 18 a 1",
      entradilla:"Primera acta de la campaña y primer líder.",
      pie:"La artillería abre fuego en la primera jornada.", avisos:[] },
    { n:3, fecha:"2026-12-08", jornada:1, umbral:700, grabado:"cementerio", partida:665722, retro:true,
      titular:"Peregrinos y rojos firman tablas a dieciséis",
      entradilla:"Morzan y Victor se reparten los puntos, las bajas y el barro.",
      pie:"Campo santo tras las líneas, donde ya descansa el Prisionero Eclesiástico.", avisos:[] },
    { n:4, fecha:"2026-12-11", jornada:1, umbral:700, grabado:"tanque", partida:671700, retro:true,
      titular:"El Sultanato de Marc cierra la primera jornada con victoria",
      entradilla:"Supera a Litus por 22 a 20 y suma los mismos puntos que Guillem.",
      pie:"Máquina de asalto camino de la tierra de nadie.", avisos:[{t:"Jornada 1, completa",x:"Las tres actas están registradas."}] },
    { n:5, fecha:"2026-12-18", jornada:2, umbral:800, grabado:"canon", partida:686407, retro:true,
      titular:"Litus vence a la Brigada Roja y toma el mando de la campaña",
      entradilla:"El Culto del Grial Negro se impone por 24 a 18 en la «Caza de héroes» y deja siete enemigos fuera de combate.",
      pie:"La artillería vuelve a tronar en la segunda jornada.",
      avisos:[] },
    { n:6, fecha:"2026-12-30", jornada:2, umbral:800, grabado:"trinchera", partida:708082,
      titular:"Morzan gana a Santi por un punto y es el nuevo líder",
      entradilla:"Los peregrinos de San Cucufate se imponen por 8 a 7 en el asalto a los suministros y desbancan a Litus.",
      pie:"Los peregrinos aguardan la señal de asalto tras los sacos.", avisos:[] }
  ],

  calendario: [
    { j:1, m:[["victor", "morzan"], ["litus", "marc"], ["santi", "guillem"]] },
    { j:2, fin:"2027-01-13", m:[["victor", "litus"], ["santi", "morzan"], ["guillem", "marc"]] },
    { j:3, ini:"2027-01-14", fin:"2027-01-27", m:[["victor", "santi"], ["guillem", "litus"], ["marc", "morzan"]] },
    { j:4, ini:"2027-01-28", fin:"2027-02-10", m:[["victor", "guillem"], ["marc", "santi"], ["morzan", "litus"]] },
    { j:5, ini:"2027-02-11", fin:"2027-02-24", m:[["victor", "marc"], ["morzan", "guillem"], ["litus", "santi"]] },
    { j:6, ini:"2027-02-25", fin:"2027-03-10", m:[["victor", "santi"], ["guillem", "litus"], ["marc", "morzan"]] },
    { j:7, ini:"2027-03-11", fin:"2027-03-24", m:[["victor", "morzan"], ["litus", "marc"], ["santi", "guillem"]] },
    { j:8, ini:"2027-03-25", fin:"2027-04-07", m:[["victor", "marc"], ["morzan", "guillem"], ["litus", "santi"]] },
    { j:9, ini:"2027-04-08", fin:"2027-04-21", m:[["victor", "guillem"], ["marc", "santi"], ["morzan", "litus"]] },
    { j:10, ini:"2027-04-22", fin:"2027-05-05", m:[["victor", "litus"], ["santi", "morzan"], ["guillem", "marc"]] },
    { j:11, ini:"2027-05-06", fin:"2027-05-19", m:[[1, 6], [3, 4], [5, 2]] },
    { j:12, ini:"2027-05-20", fin:"2027-06-02", m:[[1, 2], [3, 4], [5, 6]] }
  ]
};
