// es content for text + stencil tools — vinilo/plantilla-led, cm/mm, decimal commas.
// Only shipped features claimed. No font library, no editable-text export, no stencil
// bridges in the text tool, no multi-tone layers, no AI background removal, no HEIC.
// Sizes/counts are guidance, not measured stats.
module.exports = {
 "text-to-svg-converter": {
  "lead": "Texto a SVG para tu plotter de corte: escribe tu frase, elige la tipografía y la curva, y descárgala convertida en trazados puros, sin ni un solo elemento de texto en el archivo. La máquina corta exactamente lo que ves, aunque el otro ordenador no tenga tu fuente.",
  "desc": "Texto a SVG para vinilo: escribe tu frase, sube tu fuente, suelda las letras, curva en arco, SVG, DXF y PNG. Gratis, sin subir archivos.",
  "def": "Una frase en SVG solo está lista para cortar cuando las letras son contornos, no texto: si queda como texto, el programa de corte sustituye la fuente que falta por otra cualquiera. Aquí cada letra se convierte en trazados, el ancho final se fija en centímetros y un informe avisa si huecos y líneas finas sobrevivirán al depilado.",
  "how": [
   ["Escribe tu frase", "Varias líneas si quieres. Elige un estilo de las fuentes de tu dispositivo o carga tu propia fuente TTF, OTF, WOFF o WOFF2: se lee solo en tu navegador, nunca se sube.", "Varias líneas · tu propia fuente", "pal"],
   ["Dale forma y alineación", "Ajusta tamaño, espaciado entre letras, interlineado y alineación, curva la frase en arco si el diseño lo pide y elige el color de relleno para la vista previa.", "Arco · espaciado", "vec"],
   ["Suelda o contornea", "Suelda las letras que se solapan en una sola línea de corte — los huecos de la e o la a se conservan — o genera la versión hueca, solo contorno. El informe muestra trazados, nodos, detalle mínimo y huecos.", "Soldadura · informe previo", "bars:Trazados|Nodos|Huecos"],
   ["Descarga en tamaño real", "Escribe el ancho final en cm, mm o pulgadas y queda exacto dentro del archivo. Exporta en SVG, en DXF para Silhouette y láser, y en PNG para compartir la vista previa.", "SVG · DXF · PNG", "file:SVG|Frase"]
  ],
  "why": ["Por qué crear la frase aquí y no en el programa de corte", [
   ["Ninguna fuente se sustituye", "El archivo contiene solo trazados, sin texto. Quien lo abra cortará tus letras, no la fuente de repuesto de su ordenador."],
   ["El depilado se revisa antes", "Los avisos de piezas menores de 1,6 mm y líneas menores de 0,8 mm aparecen antes de descargar, cuando el vinilo aún no se ha desperdiciado."],
   ["Tu fuente sigue siendo tuya", "La fuente que cargas se lee solo en tu navegador. Sin subidas, sin registro y sin marca de agua en el archivo de corte."]
  ]],
  "pdef": "Cuatro pasos de la frase escrita al archivo de corte en tamaño real. El paso que casi siempre falta — revisar huecos y líneas finas antes de cortar — viene incluido.",
  "steps": [
   ["Escribe y elige la tipografía", "Teclea tu frase, en varias líneas si hace falta. Toma un estilo de las fuentes de tu dispositivo o carga tu fuente como TTF, OTF, WOFF o WOFF2.", "La lista depende de tu dispositivo: una fuente comprada se carga mejor como archivo."],
   ["Ajusta espacios, arco y color", "Afina tamaño, espaciado, interlineado y alineación. Para tazas y coronas, curva la frase en arco; elige el color de relleno según el vinilo que vayas a usar.", "En letras caligráficas, baja un poco el espaciado para que las letras se toquen y se puedan soldar."],
   ["Suelda, contornea y lee el informe", "Suelda los solapes para que la máquina no corte líneas internas, o activa el contorno hueco. Después lee trazados, nodos, detalle mínimo y número de huecos.", "Los avisos bajo 1,6 mm de pieza o 0,8 mm de línea son orientativos para vinilo habitual: cortar más grande lo resuelve casi todo."],
   ["Escribe el ancho y descarga", "Indica el ancho final en cm, mm o pulgadas y descarga en SVG, DXF o PNG. El ancho queda exacto en el archivo, sin remediar en el programa de corte.", "Para Silhouette Studio Basic usa el DXF; para Cricut y láser, el SVG."]
  ],
  "cdef": "El informe juzga la frase en el ancho que de verdad vas a cortar: un hueco que se depila limpio a 25 cm puede cerrarse a 8 cm en una taza. Los umbrales de abajo son orientativos para vinilo de corte y textil habitual, no límites duros.",
  "table": {
   "cap": "Avisos del informe y qué hacer con cada uno (orientativo, en tamaño final)",
   "cols": ["Aviso", "Se marca cuando", "Solución habitual"],
   "rows": [
    ["Piezas diminutas", "Una pieza mide menos de 1,6 mm, como el punto de la i", "Corta la frase más grande o elige una fuente más gruesa"],
    ["Líneas finas", "Una línea mide menos de 0,8 mm, como un trazo de pelo", "Usa un peso más negrita o aumenta el ancho final"],
    ["Huecos pequeños", "Los interiores de e, a u o quedan muy estrechos", "Corta más grande o elige una fuente de huecos abiertos"],
    ["Solapes sin soldar", "Las letras se tocan y las líneas internas se cortarían", "Activa la soldadura para cortar solo el contorno exterior"],
    ["Licencia sin aclarar", "Tu fuente quizá no permite uso comercial", "Revisa la licencia de tu fuente: la herramienta no puede concederla"]
   ]
  },
  "bars": {
   "title": "Anchos finales habituales para frases",
   "cap": "Orientativo, según la práctica habitual de corte, no una norma: manda la superficie donde vas a planchar o pegar; mídela y escribe el ancho exacto.",
   "rows": [["Taza o vaso", 8], ["Bolsa de tela", 20], ["Pecho de camiseta", 25], ["Espalda de sudadera", 30], ["Cartel o pancarta", 60]],
   "max": 60,
   "unit": "cm"
  },
  "sections": [
   {
    "h": "Trazados, no texto: la trampa de la fuente sustituida",
    "p": [
     "El archivo se veía perfecto en casa y, en el programa de la clienta, aparece de pronto otra tipografía. La causa casi siempre es la misma: el SVG aún contenía texto, y donde falta la fuente, se sustituye en silencio. En un diseño vendido eso no es un detalle, es una reclamación.",
     "Aquí cada letra se convierte en contornos; dentro no queda ni un elemento de texto, y lo mismo vale para el DXF y el PNG. El precio, claro: el texto ya no se reedita dentro del archivo. Cambiar una palabra es regenerar la frase aquí, un minuto a cambio de no ver nunca una fuente ajena en tu diseño."
    ]
   },
   {
    "h": "Carga tu fuente sin entregarla a nadie",
    "p": [
     "Los estilos vienen de las fuentes de tu dispositivo: no es una biblioteca enorme, es lo que ya tienes instalado. Para lo demás, carga tu archivo de fuente — TTF, OTF, WOFF o WOFF2 — que se lee en el navegador y no se sube a ningún sitio. Tu caligráfica comprada se queda en tu ordenador.",
     "Dos cosas siguen siendo tuyas. La licencia: si una fuente permite vender archivos o camisetas lo dice su licencia, y esta herramienta no puede revisarla ni concederla. Y el peso: los trazos de pelo se rompen al depilar; el informe avisa de líneas menores de 0,8 mm, hazle caso antes de cargar el tapete."
    ]
   },
   {
    "h": "Soldar letras: cuando la caligrafía se toca",
    "p": [
     "Las caligráficas viven de encadenar letras. Sin soldar, el plotter corta cada solape como línea interna y quedan ranuras que se abren al planchar o se enganchan al depilar. La soldadura une los solapes en un único contorno exterior conservando los huecos: el interior de e, a y o no se rellena.",
     "Al lado está el contorno hueco: solo la banda del perfil, muy pedido en palabras grandes sobre sudaderas. Esa banda también se depila y en anchos pequeños baja de 0,8 mm; para eso avisa el informe. Si tienes una imagen y no una frase, su sitio es el <a href='/'>convertidor principal de PNG a SVG</a>."
    ]
   },
   {
    "h": "Arco para tazas, coronas y letreros redondos",
    "p": [
     "Una frase en arco — sobre una corona o bajo un motivo — es media tienda de vinilo. Aquí curvas la línea con un control, sin girar letra a letra; espaciado e interlineado siguen ajustables y las frases de varias líneas se curvan juntas.",
     "Un límite honesto: es un arco abierto, no un círculo cerrado; rodear un letrero redondo completo pide otra herramienta. Y con escrituras enlazadas como árabe o urdu, en línea recta se conserva la unión, pero el arco puede romperla: revisa la vista previa antes de cortar."
    ]
   },
   {
    "h": "Tamaño real en centímetros: mide, escribe, corta",
    "p": [
     "El ancho final se escribe en cm, mm o pulgadas y queda exacto en el archivo. Parece obvio y no lo es: muchos archivos llegan en píxeles y hay que estirarlos, donde 25 cm se vuelven 24,3 sin que nadie lo note. Aquí mides una vez e importas un archivo que ya viene bien.",
     "El tamaño también decide el depilado, por eso el informe calcula en tamaño final: trazados, nodos, detalle mínimo y huecos, con avisos bajo 1,6 mm y 0,8 mm. Un punto de i de 1,2 mm es una decisión, no una prohibición. Tamaños para Cricut en <a href='/png-to-svg-for-cricut/'>PNG a SVG para Cricut</a>."
    ]
   },
   {
    "h": "Problemas frecuentes con la frase",
    "p": ["Casi todos los fallos son un ajuste, no la fuente:"],
    "list": [
     "Las letras tienen ranuras o líneas internas: se cortaron los solapes. Activa la soldadura y vuelve a descargar; queda el contorno exterior y desaparecen los cortes internos.",
     "Los huecos se cierran al depilar: la frase es demasiado pequeña para esa fuente. Aumenta el ancho final o elige una fuente de interiores más abiertos; el informe cuenta los huecos.",
     "La fuente no se parece a la esperada: los estilos vienen de tu dispositivo. Si la tuya no está en la lista, cárgala como archivo TTF, OTF, WOFF o WOFF2; se lee solo en local.",
     "Las letras árabes o en urdu se separan en el arco: déjalas en línea recta, donde la unión se conserva, y en arco revisa siempre la vista previa.",
     "La frase se ve estrecha o ancha de más: espaciado e interlineado tienen sus propios controles. Ajusta primero las distancias y escribe después el ancho final, no al revés.",
     "Falta una versión plantilla con puentes: aquí no existe. Para convertir una imagen en plantilla lista para spray está el <a href='/image-to-stencil-generator/'>generador de plantillas</a>."
    ]
   },
   {
    "h": "Privado por diseño, y dónde encajan las demás herramientas",
    "p": [
     "Todo ocurre en tu navegador: texto, fuente y exportación no salen de tu ordenador, sin cuenta y sin marca de agua. La herramienta es gratuita, con límites claros: sin biblioteca gigante, sin texto editable en el archivo y sin puentes de plantilla.",
     "Para varios colores, con un vinilo por capa, mira la <a href='/layered-svg-maker/'>herramienta de capas</a>. Una imagen se vectoriza en el <a href='/'>convertidor principal</a> y una plantilla para spray o tatuaje sale del <a href='/image-to-stencil-generator/'>generador de plantillas</a>. La frase, aquí."
    ]
   }
  ],
  "faq": [
   ["¿El SVG conserva texto que pueda editar?", "No, y es a propósito. Cada letra se convierte en trazados y el archivo no contiene ningún elemento de texto, así ningún programa puede sustituir una fuente que falte. Cambiar una palabra es regenerar la frase aquí."],
   ["¿Puedo usar mi propia fuente?", "Sí. Carga un archivo TTF, OTF, WOFF o WOFF2; se lee solo en tu navegador y nunca se sube. Los estilos sin archivo vienen de las fuentes de tu dispositivo: no hay una biblioteca grande."],
   ["¿Puedo usar la fuente comercialmente?", "Lo decide la licencia de tu fuente, no esta herramienta. Antes de vender archivos de corte o prendas planchadas, comprueba que la licencia lo permite. La herramienta no puede conceder derechos."],
   ["¿Qué hace exactamente la soldadura?", "Une las letras que se solapan en un único contorno exterior para que el plotter no corte líneas internas. Los huecos — el interior de e, a, o — se conservan y no se rellenan."],
   ["¿Puedo hacer texto en círculo cerrado?", "No. Lo que hay es un arco abierto hacia arriba o hacia abajo, como en tazas y coronas. El texto rodeando un letrero redondo completo necesita otra herramienta."],
   ["¿Por qué avisa a 1,6 mm y 0,8 mm?", "Son valores orientativos para vinilo de corte y textil habitual en tamaño final: piezas y líneas más finas se rompen o se enganchan al depilar. Son avisos, no prohibiciones; cortar más grande lo resuelve casi todo."],
   ["¿Funciona con árabe o urdu?", "En línea recta se conserva la forma enlazada de las letras tal como la compone tu navegador. El arco puede romper los enlaces, así que en ese caso revisa la vista previa antes de cortar."]
  ]
 },
 "image-to-stencil-generator": {
  "lead": "Imagen a plantilla: convierte una foto o un motivo en una plantilla de un solo color con puentes, para que las islas — como el interior de una O — no se caigan al recortar. En SVG y DXF para el plotter, o en PDF por páginas para imprimir y recortar a mano.",
  "desc": "Plantilla desde una imagen: detecta islas, añade puentes automáticos, SVG, DXF y PDF imprimible en tamaño real. Gratis, sin subir nada.",
  "def": "Una plantilla rara vez falla por el motivo; falla por las islas: piezas rodeadas por la zona recortada que, sin conexión, se caen — el interior de una O, un ojo, el punto sobre la i. Aquí se detectan, se puentean con el ancho que elijas y se cuentan antes y después.",
  "how": [
   ["Suelta tu imagen", "Carga la foto o el motivo y conviértelo en un blanco y negro claro con umbral, contraste, invertir, quitar manchas y suavizado. Una luz fuerte y un fondo tranquilo ayudan más que cualquier control.", "Umbral · contraste · invertir", "pal"],
   ["Elige el modo", "Los ajustes de tatuaje, spray y manualidades parten de valores distintos de detalle y ancho de puente; después, cada control sigue siendo manual.", "Tatuaje · spray · manualidades", "vec"],
   ["Revisa islas y puentes", "La detección cuenta las islas antes y después de los puentes automáticos. Ajusta el ancho del puente en mm o apágalos del todo; el informe avisa de puentes finos y detalles diminutos.", "Islas antes/después · puentes en mm", "bars:Islas|Puentes|Detalle"],
   ["Descarga en tamaño real", "Escribe el ancho final en cm, mm o pulgadas y descarga en SVG, DXF o PNG, o como PDF por páginas A4 o Carta con solape, marcas de registro y barra de comprobación de 50 mm.", "SVG · DXF · PDF imprimible", "file:SVG|Plantilla"]
  ],
  "why": ["Por qué hacer la plantilla aquí y no recortarla a ojo", [
   ["Las islas no se caen", "Los puentes automáticos unen las piezas encerradas con el resto de la plantilla, contadas antes y después, no adivinadas."],
   ["Grande también sin plotter", "El PDF por páginas reparte la plantilla en tamaño real entre hojas A4 o Carta, con solape y marcas para pegarla alineada."],
   ["Tu imagen se queda contigo", "La conversión ocurre en tu navegador: sin subidas, sin registro y sin marca de agua, tampoco en un diseño de tatuaje."]
  ]],
  "pdef": "Cuatro pasos de la imagen a la plantilla lista para spray o para corte. El paso que a mano lleva más tiempo — encontrar cada isla y puentearla — viene incluido.",
  "steps": [
   ["Carga la imagen y pásala a blanco y negro", "Suelta el motivo y ajusta umbral y contraste hasta que se lea claro. Invierte si la plantilla debe pintar al revés; quita manchas y suaviza contra los bordes dentados.", "Una foto con luz fuerte y fondo tranquilo gana a cualquier malabarismo con los controles."],
   ["Usa el modo como punto de partida", "Elige tatuaje, spray o manualidades: cada ajuste arranca con valores sensatos de detalle y ancho de puente. Después afina cada control según tu material.", "Para spray, menos detalle y puentes más anchos que para tatuaje."],
   ["Cuenta islas y coloca puentes", "Lee el contador: islas antes y después. Ajusta el ancho del puente en mm según material y tamaño, o apaga los puentes si el motivo no los necesita. Haz caso a los avisos de puentes finos.", "Un puente que aguanta en cartón puede romperse en acetato fino: elige el ancho según el material."],
   ["Escribe el ancho y descarga", "Indica el ancho final en cm, mm o pulgadas. SVG o DXF para plotter y láser, PNG como vista previa, o el PDF por páginas para imprimir, pegar y recortar.", "En el PDF, mide primero la barra de 50 mm: si mide 50, toda la plantilla está a escala."]
  ],
  "cdef": "El informe juzga la plantilla en el ancho que de verdad vas a recortar: un puente de 2 mm aguanta en cartón y puede romperse en lámina fina, y un detalle que pinta bien a 40 cm se tapona a 12 cm. Los umbrales son orientativos para materiales de plantilla habituales, no límites duros.",
  "table": {
   "cap": "Avisos del informe y qué hacer con cada uno (orientativo, en tamaño final)",
   "cols": ["Aviso", "Se marca cuando", "Solución habitual"],
   "rows": [
    ["Islas sin puente", "Hay piezas encerradas sin conexión con el resto", "Activa los puentes automáticos o aumenta su ancho"],
    ["Puentes finos", "Un puente es muy estrecho para el material y el tamaño", "Sube el ancho en mm o recorta la plantilla más grande"],
    ["Detalles diminutos", "El detalle más pequeño es muy fino en tamaño final", "Ajusta el umbral, suaviza más o trabaja más grande"],
    ["Foto plana", "Poco contraste, fondo revuelto, el motivo se deshace", "Luz más fuerte, fondo tranquilo y reajustar el contraste"],
    ["Escala del PDF mal", "La barra de comprobación no mide 50 mm", "Imprime al 100 por ciento, no en Ajustar, y repite"]
   ]
  },
  "bars": {
   "title": "Anchos finales habituales para plantillas",
   "cap": "Orientativo, según la práctica habitual, no una norma: manda la superficie — brazo, bolsa, pared — mídela y escribe el ancho exacto.",
   "rows": [["Plantilla de tatuaje", 10], ["Bolsa o camiseta", 20], ["Cojín o letrero", 30], ["Cuadro de pared pequeño", 45], ["Motivo de pared grande", 80]],
   "max": 80,
   "unit": "cm"
  },
  "sections": [
   {
    "h": "Islas y puentes: lo que echas de menos cuando ya falta",
    "p": [
     "Toda plantilla es una lámina con agujeros, y algunos rodean por completo un trozo de lámina: una isla, como el interior de una O o el brillo de un ojo. Sin conexión se cae al recortar y ahí se pinta una mancha en lugar de una forma. A mano siempre se escapa una.",
     "Aquí la detección cuenta las islas antes y después de los puentes automáticos. Un puente es una franja de material que une la isla con el resto; su ancho se ajusta en mm según cartón o acetato, y se puede apagar si prefieres colocarlos tú. El informe añade detalle mínimo y aviso de puentes finos."
    ]
   },
   {
    "h": "De la foto a la plantilla: la luz gana a los controles",
    "p": [
     "Aquí ninguna IA recorta tu foto: sin eliminación de fondo ni capas de tonos, solo un blanco y negro honesto de umbral y contraste. Funciona muy bien si la foto colabora — luz fuerte y lateral, fondo tranquilo, sombras claras — y se deshace en manchas si no.",
     "El orden que funciona: contraste hasta separar luces y sombras, umbral hasta que el motivo se sostiene, quitar manchas contra el ruido JPEG y suavizado contra los bordes en escalera. Invertir cambia qué se pinta; en motivos oscuros suele ser el clic decisivo. El HEIC hay que exportarlo antes como JPG o PNG."
    ]
   },
   {
    "h": "Tatuaje, spray, manualidades: tres modos, tres equilibrios",
    "p": [
     "Los modos son puntos de partida: tatuaje arranca con más detalle y puentes estrechos, porque se transfiere a la piel y no se pinta a través; spray, más grueso y con puentes anchos, porque la pintura se cuela bajo bordes finos; manualidades queda en medio, para papel y tela.",
     "Tras el modo, todo sigue manual; manda el material: puentes de 2 mm aguantan en lámina y se ondulan en papel fino. Si dudas, pinta una prueba en tamaño final sobre material de sobra: cinco minutos que ahorran una pared. Para color por capas, la <a href='/layered-svg-maker/'>herramienta de capas</a>."
    ]
   },
   {
    "h": "Plantilla grande, impresora pequeña: el PDF por páginas",
    "p": [
     "No toda plantilla necesita plotter. El PDF reparte el motivo en tamaño final entre hojas A4 o Carta, con solape, marcas de registro, etiqueta por página y barra de comprobación de 50 mm. Imprimir, pegar y recortar: una plantilla de pared de 80 cm desde una impresora normal.",
     "Dos gestos deciden la escala: imprimir al 100 por ciento o Tamaño real, nunca Ajustar, y medir la barra con una regla — si marca 50 mm, todo está bien. El solape da superficie de pegado sin perder líneas: recorta el borde blanco por la marca y monta la hoja sobre la siguiente."
    ]
   },
   {
    "h": "Tamaño real en centímetros y los archivos que salen",
    "p": [
     "El ancho final se escribe en cm, mm o pulgadas y queda exacto en SVG, DXF y PDF. En plantillas importa más que en casi nada: una de tatuaje 2 cm más grande no es un borrador, es otro tatuaje. Mide el sitio y escribe la medida, sin estirar después.",
     "El SVG va a Cricut y láser, el DXF a Silhouette Studio Basic y el PNG sirve de vista previa. Para Silhouette desde imágenes ayuda el <a href='/png-to-dxf-converter/'>convertidor de PNG a DXF</a>. Y el informe, en tamaño final, dice si el detalle más pequeño todavía pinta o ya se tapona."
    ]
   },
   {
    "h": "Problemas frecuentes con la plantilla",
    "p": ["Casi todos los fallos son luz, umbral o ancho de puente:"],
    "list": [
     "Se caen trozos al recortar: son islas sin conexión. Activa los puentes automáticos y compara el contador de islas antes y después.",
     "El motivo se deshace en manchas: poco contraste o fondo revuelto. Foto nueva con luz fuerte y fondo tranquilo, y reajusta umbral y quitar manchas.",
     "Los puentes se rompen en el material: sube el ancho en mm o usa un material más firme. El aviso de puentes finos es orientativo; tu material tiene la última palabra.",
     "La pintura se cuela bajo los bordes: apoya la plantilla bien plana, pulveriza en niebla desde más lejos en lugar de inundar, y simplifica el detalle fino en tamaños pequeños.",
     "El PDF sale pequeño: en el cuadro de impresión estaba Ajustar en vez de 100 por ciento. Mide la barra, cambia el ajuste e imprime de nuevo.",
     "Falta color o grises: esta plantilla es de una sola capa y un solo color a propósito. El trabajo por tonos va a la <a href='/layered-svg-maker/'>herramienta de capas</a> y una frase, al <a href='/text-to-svg-converter/'>convertidor de texto a SVG</a>."
    ]
   },
   {
    "h": "Privado por diseño, y dónde encajan las demás herramientas",
    "p": [
     "Todo ocurre en tu navegador: la imagen nunca se sube, sin cuenta y sin marca de agua en ningún archivo. La herramienta es gratuita, con límites claros: una capa en lugar de varios tonos, umbral en lugar de recorte con IA y sin HEIC.",
     "Una frase como plantilla empieza mejor como texto, en el <a href='/text-to-svg-converter/'>convertidor de texto a SVG</a>. Vectorizar sin más va al <a href='/'>convertidor principal</a> y el color por capas a la <a href='/layered-svg-maker/'>herramienta de capas</a>. La plantilla con puentes, aquí."
    ]
   }
  ],
  "faq": [
   ["¿Qué es una isla y para qué sirven los puentes?", "Una isla es un trozo de material de la plantilla rodeado por completo por la zona recortada, como el interior de una O. Sin un puente — una franja estrecha que lo une al resto — se cae. La herramienta detecta las islas y coloca los puentes automáticamente; el ancho se ajusta en mm."],
   ["¿Puedo apagar los puentes?", "Sí. Se pueden desactivar del todo, por ejemplo si tu motivo no tiene islas o prefieres colocarlos tú en el programa de corte. El contador de islas antes y después muestra lo que habría hecho el automático."],
   ["¿Funciona sin plotter?", "Sí. El PDF por páginas reparte la plantilla en tamaño final entre hojas A4 o Carta, con solape, marcas de registro y etiqueta por página. Imprimir, pegar y recortar. La barra de 50 mm confirma la escala."],
   ["¿Qué imágenes funcionan mejor?", "Motivos con luz fuerte, contraste claro y fondo tranquilo. No hay eliminación de fondo con IA: el umbral y el contraste separan motivo y fondo, así que una buena foto ayuda más que cualquier control. El HEIC no se lee; expórtalo antes como JPG o PNG."],
   ["¿En qué se diferencian los modos tatuaje, spray y manualidades?", "Son puntos de partida de detalle y ancho de puente: tatuaje más fino, spray más grueso y con puentes más anchos, manualidades en medio. Después, cada control sigue siendo manual."],
   ["¿Hay plantillas de varios colores o tonos?", "No: esta plantilla es de una sola capa y un solo color a propósito, una capa y una pintura. Para motivos con una capa por vinilo usa la herramienta de capas."],
   ["¿Se sube mi imagen a algún sitio?", "No. La conversión ocurre por completo en tu navegador, sin registro y sin marca de agua. El SVG, el DXF, el PNG y el PDF se generan en tu ordenador."]
  ]
 }
};
