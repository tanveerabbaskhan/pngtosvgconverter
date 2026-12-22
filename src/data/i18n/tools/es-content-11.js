// es content for bulk tool — native lote/carpeta angle, vinilo, depilar, cm/mm,
// decimal commas. Only shipped features claimed. No per-file overrides, no HEIC,
// no SVG input, no PDF/EPS, no unlimited guarantee. Counts are guidance.
module.exports = {
 "bulk-png-to-svg": {
  "lead": "Convierte varias imágenes a SVG de una sola vez: suelta la carpeta entera de diseños y descarga un ZIP con una carpeta por diseño. Antes de descargar, un informe te señala el archivo que se iba a romper al depilar.",
  "desc": "Convertir varias imágenes a SVG en lote: informe por archivo, un ZIP con SVG y DXF por diseño. Gratis, sin subir archivos y sin registro.",
  "def": "Convertir en lote es trazar muchas imágenes a SVG listo para cortar en una sola pasada, con un mismo ajuste para todas, en vez de abrir, convertir y guardar diseño a diseño. El ahorro no es solo de clics: cada archivo se revisa al tamaño final antes de la descarga, así las piezas diminutas, las líneas de pelo y los trazados imposibles aparecen cuando corregirlos todavía sale gratis.",
  "how": [
   ["Suelta el lote entero de golpe", "PNG, JPG, WebP, GIF, BMP y AVIF pueden mezclarse en la misma suelta: todo lo que tu navegador sepa abrir. Un SVG en el montón se salta con el motivo a la vista, no desaparece en silencio.", "Formatos mezclados · una suelta", "pal"],
   ["Un ajuste para todo el lote", "De 2 a 12 colores, suavizado, quitar motas, capas apiladas o encajadas, quitar el fondo y marcas de registro se aplican a cada diseño, con un mismo ancho final para el conjunto.", "Ajuste compartido · 2–12 colores", "vec"],
   ["Lee el informe previo", "Cada archivo tiene su fila antes de descargar: estado, capas, trazados, nodos, detalle más pequeño al tamaño final y avisos si hay piezas de menos de 1,6 mm o líneas de menos de 0,8 mm.", "Informe por archivo · avisos", "bars:trazados|nodos|capas"],
   ["Descarga un ZIP de carpetas", "Una carpeta por diseño con el SVG plano, el SVG por capas, el DXF y los SVG y DXF por capa. Se conservan tus nombres; si dos coinciden, el segundo lleva -2 y queda anotado en _report.txt.", "ZIP · carpeta por diseño", "file:SVG|lote"]
  ],
  "why": ["Por qué convertir el conjunto aquí y no archivo a archivo", [
   ["El informe va primero", "Los avisos salen antes de descargar, cuando un archivo malo aún se puede arreglar o sacar del lote."],
   ["Un conjunto que combina", "Un ancho, un número de colores y un estilo de capas para todos: el set terminado parece un set."],
   ["Nada sale de tu equipo", "La conversión corre en tu navegador: sin subir archivos, sin registro y sin marca de agua en lo que vendes o cortas."]
  ]],
  "pdef": "Cuatro pasos, de la carpeta de imágenes al ZIP de archivos de corte. El paso que en otros sitios se salta —revisar cada archivo al tamaño final— aquí viene de serie.",
  "steps": [
   ["Suelta muchas imágenes juntas", "Elige el conjunto completo o arrastra el contenido de la carpeta. Mezclar PNG, JPG y WebP no es problema. ¿Sin diseños a mano? Carga el lote de ejemplo con 3 diseños.", "Pon nombres con sentido ahora: serán los nombres de carpeta del ZIP."],
   ["Fija el ajuste compartido una vez", "Elige de 2 a 12 colores, suavizado, quitar motas, capas apiladas o encajadas, quitar el fondo y marcas de registro. Después escribe un ancho final en cm, mm o pulgadas para todos los diseños.", "Ajusta pensando en el diseño más detallado del lote, no en el más simple."],
   ["Lee cada fila del informe", "Revisa estado, capas, trazados y nodos por archivo, y el detalle más pequeño a tu ancho final. Arregla o retira lo señalado: piezas diminutas, líneas finas, más de unos 5.000 trazados, trazados abiertos o duplicados.", "Los archivos saltados y fallidos quedan en la lista con su motivo: nada se pierde sin avisar."],
   ["Descarga el ZIP", "Cada diseño llega en su carpeta con SVG plano, SVG por capas, DXF y archivos por capa. Abre _report.txt dentro del ZIP para ver los nombres cambiados.", "¿Dos archivos con el mismo nombre? El segundo pasa a nombre-2, nunca sobrescribe."]
  ],
  "cdef": "El informe juzga cada diseño al ancho que de verdad vas a cortar, porque una pieza que se depila bien a 25 cm puede rasgarse a 7,6 cm. Los umbrales de abajo son una guía para vinilo y vinilo textil habituales, no límites duros.",
  "table": {
   "cap": "Avisos del informe y qué hacer con cada uno (guía al tamaño final)",
   "cols": ["Aviso", "Se señala cuando", "Arreglo habitual"],
   "rows": [
    ["Piezas diminutas", "Una pieza mide menos de 1,6 mm", "Corta el diseño más grande, baja un color o simplifica ese detalle en el original"],
    ["Líneas finas", "Un trazo mide menos de 0,8 mm de ancho", "Engrosa la línea en el diseño o corta ese diseño a mayor tamaño"],
    ["Demasiados trazados", "Un archivo pasa de unos 5.000 trazados", "Baja el número de colores, sube el suavizado o activa quitar motas"],
    ["Trazados abiertos o duplicados", "Los contornos no cierran o un trazado se repite", "Limpia el diseño original y vuelve a pasar ese archivo por el lote"],
    ["Saltado o fallido", "Un SVG de entrada o un archivo que el navegador no abre", "Lleva los SVG a las herramientas de capas o DXF; reexporta la imagen fallida"]
   ]
  },
  "bars": {
   "title": "Lotes habituales en una tienda de vinilo",
   "cap": "Guía orientativa, no un límite medido: la herramienta no pone un tope artificial de archivos, pero la memoria de tu navegador es el techo práctico en lotes enormes.",
   "rows": [["Lote de ejemplo", 3], ["Un anuncio de Etsy completo", 10], ["Set de iconos o logotipos", 24], ["Colección de temporada", 40], ["Renovación entera de la tienda", 60]],
   "max": 60,
   "unit": "diseños"
  },
  "sections": [
   {
    "h": "El informe previo es el producto, no un extra",
    "p": [
     "Convertir cincuenta archivos es fácil; saber cuáles tres van a fallar en el tapete es el trabajo. Por eso el informe aparece antes de la descarga, con una fila por archivo: estado, número de capas, trazados y nodos, el detalle más pequeño medido en mm a tu ancho final y avisos en lenguaje claro. Un diseño puede verse perfecto en pantalla con cualquier zoom y esconder un punto de 1,0 mm que ningún gancho de depilado levanta limpio.",
     "Léelo como una lista de equipaje. Lo que no tiene avisos va directo al ZIP. Un archivo señalado es una decisión, no un callejón: agranda un poco todo el conjunto, baja los colores para que el detalle menudo se fusione, o saca ese diseño y retoca su original. Los archivos saltados y fallidos aparecen con su motivo en la misma tabla, así un diseño ausente se nota ahora y no cuando un pedido de cliente está en juego."
    ]
   },
   {
    "h": "Un ZIP, una carpeta por diseño, tus nombres intactos",
    "p": [
     "La descarga imita cómo archiva quien vende. Cada diseño tiene su carpeta con el nombre de tu archivo original, y dentro va el SVG plano para corte de un color, el SVG por capas con un grupo por color, un DXF para Silhouette y láser, y los SVG y DXF por capa para cortar un material cada vez. Sin sesión de renombrado después, sin adivinar entre diseno-37-final-v2 y diseno-38.",
     "Los nombres repetidos se resuelven a la vista. Si dos originales se llaman igual —un PNG y un JPG del mismo dibujo, por ejemplo— la segunda carpeta se renombra con -2 en vez de pisar la primera, y cada cambio queda escrito en _report.txt dentro del ZIP. Mira ese archivo primero si un nombre de carpeta te suena raro; también anota qué se saltó y por qué."
    ]
   },
   {
    "h": "Para vender en Etsy: el set completo, no diseño a diseño",
    "p": [
     "Un anuncio rara vez lleva un solo diseño. Lleva doce variantes, un pack de temporada o el mismo dibujo en tamaños para vaso, camiseta y bolsa. Convertirlos de uno en uno invita a la deriva: un archivo a 6 colores, el siguiente a 5, anchos escritos de memoria. El lote bloquea la receta —mismos colores, mismo estilo de capas, mismo ancho final— y el set que descarga tu compradora se comporta igual en Design Space de principio a fin.",
     "El informe también se gana el sitio aquí. Un recuento de trazados cerca de 5.000 te avisa antes de que una clienta choque con un error de importación y te escriba, y la columna del detalle más pequeño dice si la versión de vaso a 7,6 cm se depila o se deshace. Si un diseño necesita un trabajo de capas más fino que el ajuste compartido, lleva ese archivo solo al <a href='/layered-svg-maker/'>creador de SVG por capas</a> en vez de torcer todo el lote por él."
    ]
   },
   {
    "h": "Sets de iconos y logotipos en una carpeta mezclada",
    "p": [
     "Las carpetas reales son un desastre. Un set de logotipos llega como PNG del diseñador, JPG de un correo de cliente y WebP guardados de una web, con un GIF y un BMP colados. Como la apertura ocurre en tu navegador, todo lo que el navegador decodifica —PNG, JPG, WebP, GIF, BMP, AVIF— puede entrar en la misma suelta y salir en el mismo formato, al mismo ancho y con la misma estructura de capas. Esa uniformidad es lo que hace usable un set de iconos, y es justo lo que se pierde convirtiendo de uno en uno. En buena parte de Latinoamérica dirás vinil y en España vinilo; el material y el lote son los mismos.",
     "Dos excepciones honestas. Los archivos SVG se saltan con el motivo a la vista, porque retrazar un vector solo lo empeora; sepáralos en <a href='/layered-svg-maker/'>capas por color</a> o llévalos hacia DXF. Y una fotografía escondida en un lote de clipart se trazará en miles de trazados y disparará todos los avisos del informe, que es el informe haciendo su trabajo. Saca la foto: el lote es para dibujo plano y rotundo."
    ]
   },
   {
    "h": "El ajuste compartido: el compromiso que conviene elegir",
    "p": [
     "Una receta para todos es la velocidad y también el límite. No hay ajuste por archivo ni preset automático que adivine por imagen, así que elige pensando en el diseño más difícil del conjunto: los colores que conservan su detalle, el suavizado que no derrite sus esquinas. Los diseños simples del mismo lote salen limpios sin más. Si un dibujo necesita de verdad otro trato, que corra como su propio lote pequeño: dos ZIP ganan a un set aguado.",
     "El ancho merece el mismo cuidado. Un ancho final para todos significa que una pancarta ancha y una insignia alta acaban igual de anchas y distintas de altas, correcto para un set de camisetas y torcido para una hoja de pegatinas donde debe mandar la altura. Agrupa los lotes por cómo se van a cortar, no solo por carpeta. Las medidas de tapete y la subida a Cricut están en <a href='/png-to-svg-for-cricut/'>PNG a SVG para Cricut</a>; para una sola imagen que pide mimo individual, el <a href='/'>convertidor principal de PNG a SVG</a> es el camino corto."
    ]
   },
   {
    "h": "Cuando un lote da problemas",
    "p": ["Casi todo fallo de lote es un archivo que se sale de la fila, no la pasada entera:"],
    "list": [
     "Un archivo malo entre cincuenta: el informe lo nombra y dice por qué. Arregla o retira solo ese diseño y repite, o descarga el resto ahora y rehace el rezagado aparte; los otros cuarenta y nueve no quedan de rehenes.",
     "Una carpeta salió renombrada con -2: dos originales compartían nombre. El _report.txt del ZIP lista el choque; renombra los originales si la diferencia importa en tu tienda.",
     "Los tamaños se ven desparejos en el set: todos recibieron el mismo ancho final, así que las alturas varían con las proporciones de cada dibujo. Agrupa por orientación o acepta el ancho común como regla del conjunto.",
     "El navegador se arrastra con un lote enorme: no hay tope artificial de archivos, pero la memoria es finita y cada diseño se traza en local. Parte los conjuntos muy grandes en pasadas de unas pocas docenas, sobre todo con originales grandes.",
     "Un diseño explotó en miles de trazados: probablemente es una foto o un JPG con mucha textura entre clipart plano. Baja colores, sube el suavizado y reintenta, o sácalo del lote del todo.",
     "Un SVG se saltó: es a propósito. Aquí los vectores no se retrazan; sepáralos por capas o conviértelos hacia DXF para trabajar en Silhouette."
    ]
   },
   {
    "h": "Privado por construcción, y dónde encaja cada herramienta",
    "p": [
     "Todo corre en la pestaña de tu navegador. Los diseños nunca se suben, no hay cuenta que crear ni marca de agua en la salida, algo que importa cuando el lote son los anuncios aún sin publicar del mes que viene. La otra cara del proceso local es la memoria: tu equipo hace el trabajo, así que los lotes enormes se parten en vez de forzarse.",
     "El lote es para conjuntos. Una imagen suelta pertenece al <a href='/'>convertidor de la página principal</a>, donde puedes mimar un solo trazado. Las decisiones finas de capas de color van al <a href='/layered-svg-maker/'>creador de SVG por capas</a>. Y si en Silhouette Studio Basic solo necesitas DXF, el <a href='/png-to-dxf-converter/'>convertidor de PNG a DXF</a> es directo, aunque cada carpeta del ZIP en lote ya trae su DXF, así una tienda con Cricut y Silhouette sirve a ambas máquinas desde una sola pasada."
    ]
   }
  ],
  "faq": [
   ["¿Cuántas imágenes puedo convertir a la vez?", "La herramienta no pone un tope artificial de archivos, así que unas pocas docenas de diseños en una suelta es uso normal. El límite honesto es la memoria de tu navegador, porque el trazado ocurre en local: parte los lotes muy grandes, o los de originales enormes, en pasadas más pequeñas."],
   ["¿Qué formatos pueden ir en el mismo lote?", "PNG, JPG, WebP, GIF, BMP y AVIF —todo lo que tu navegador sepa abrir— pueden mezclarse en una suelta. Los SVG se saltan con el motivo en el informe, porque un vector se separa por capas o se convierte, no se retraza."],
   ["¿Qué revisa el informe previo?", "Cada archivo tiene su fila antes de descargar: estado, capas, trazados, nodos y el detalle más pequeño en mm a tu ancho final. Avisa de piezas de menos de 1,6 mm, líneas de menos de 0,8 mm, archivos de más de unos 5.000 trazados y trazados abiertos o duplicados. Los saltados y fallidos aparecen con su motivo."],
   ["¿Puede cada diseño llevar su propio ajuste?", "No: una receta compartida es lo que hace uniforme el lote. Colores, suavizado, quitar motas, estilo de capas, quitar el fondo, marcas de registro y ancho final se aplican a todos. Un diseño que necesita otro trato corre como su propio lote pequeño."],
   ["¿Qué trae el ZIP?", "Una carpeta por diseño, con el nombre de tu archivo original, que guarda el SVG plano, el SVG por capas, el DXF y los SVG y DXF por capa. Si dos originales se llaman igual, la segunda carpeta lleva -2, y _report.txt dentro del ZIP anota cada renombrado, salto y fallo."],
   ["¿Por qué falló un archivo y el resto convirtió bien?", "Suele ser un formato que el navegador no abre, un SVG saltado a propósito o un dibujo tan detallado que disparó los avisos de trazados. El informe da el motivo por archivo y el resto del lote se descarga igual."],
   ["¿Se suben mis diseños a algún sitio?", "No. La conversión corre entera en tu navegador, sin registro y sin marca de agua. Eso también significa que tu equipo hace el trazado, y por eso partir los lotes enormes mantiene todo fluido."]
  ]
 }
};
