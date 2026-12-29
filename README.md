# El Eco de la Trinchera

Periódico de la campaña «Marca de Egara» de Trench Crusade. Web estática, sin instalación ni compilación.

## Publicarlo en GitHub Pages

1. Crea un repositorio público llamado `eco-de-la-trinchera`.
2. Sube **el contenido** de esta carpeta con *Add file > Upload files*. `index.html` tiene que quedar en la raíz.
3. En *Settings > Pages*, elige *Deploy from a branch*, rama `main`, carpeta `/ (root)`, y guarda.
4. En un par de minutos estará en `https://cesarsala92.github.io/eco-de-la-trinchera/`.

Si usas otro nombre, corrige la dirección de `og:image` en `index.html` para que salga la vista previa en WhatsApp.

## Archivos

| Archivo | Qué es |
| --- | --- |
| `datos.js` | Todo el contenido. Es lo único que se toca para sacar una edición. Lleva las instrucciones dentro. |
| `brigada.html` y `brigada.js` | Folletín «Crónicas de la Brigada Roja»: relatos de Val y estado de su banda. Los capítulos se añaden en `brigada.js`. |
| `calculo.js` | Puntos y desempates, comunes a las dos páginas. |
| `visor.js` | Amplía las fotos al tocarlas. |
| `fotos/` | Fotos de las partidas, con el número del acta como nombre (`686407.jpg`). |
| `index.html` | La página. Calcula clasificación, evolución, previas, partidas pendientes y cuadro de honor. |
| `grabados/` | Ilustraciones de portada: `trinchera`, `canon`, `cementerio`, `tanque` y `brigada`. |
| `fuentes/` | Tipografías UnifrakturMaguntia, Playfair Display y Old Standard TT (licencia SIL OFL). |
| `social.jpg` | Imagen de la vista previa al compartir el enlace. |

## Edición nueva

Hay **un número por partida**, más el núm. 1 de presentación. En `datos.js`: añade el acta a `partidas`, actualiza `bandas` y añade su número al final de `ediciones`. El anterior pasa solo a la hemeroteca.

Plazos y avisos en vigor van en `actualidad`, y se cambian sin sacar número nuevo.

Añade las frases de los jugadores en `voces` y las muertes de élites en `sucesos`, con `tipo:"muerte"`.

Cada edición tiene su dirección: `…/eco-de-la-trinchera/#edicion-5`.

Proyecto de aficionados, sin relación oficial con Trench Crusade ni con Trench Companion.
