const _prev={
'svg-code-formatter':{
 def:'Un formateador de código SVG convierte un SVG minificado o desordenado en un marcado legible con sangría ordenada. Solo cambian los espacios en blanco, así que el SVG se renderiza exactamente igual.',
 how:[['Dividir el marcado en tokens','El texto SVG se divide en etiquetas, comentarios, nodos de texto y declaraciones sin alterar su contenido.','Tokenizador con expresiones regulares','code:<svg><g><path d="…"/></g></svg>'],['Aplicar sangría según la profundidad','Cada etiqueta de apertura aumenta la profundidad y cada etiqueta de cierre la reduce. Eliges 2 espacios, 4 espacios o tabulaciones.','Contador de profundidad','code:<svg>|  <g>|    <path d="…"/>|  </g>|</svg>'],['Ajustar atributos (opcional)','Los elementos con tres o más atributos, o con líneas largas, pueden llevar un atributo por línea para comparar cambios con facilidad.','Divisor de atributos','compare:Una línea|En varias líneas'],['Mostrar la estructura','Un gráfico cuenta las líneas de cada nivel de anidación y da una idea rápida de la profundidad del SVG.','Histograma de profundidad','bars:nivel 1|nivel 2|nivel 3']],
 why:['Por qué dar formato al código SVG',[['Lectura y comparaciones más fáciles','El código con sangría hace evidentes la estructura y los cambios.'],['El renderizado no cambia','Los espacios entre etiquetas no afectan a cómo se renderiza el SVG.'],['Tu estilo','Elige 2 espacios, 4 espacios o tabulaciones para que coincida con tu proyecto.']]],
 pdef:'Cuatro pasos dan formato a un SVG. La vista previa confirma que visualmente no ha cambiado nada.',
 steps:[['Pega tu código SVG','Suelta un archivo o pega código. Una exportación en una sola línea es una gran prueba.','El cuadro de entrada muestra tu código.'],['Elige la sangría','Elige 2 espacios, 4 espacios o tabulaciones.','La salida se reformatea al instante.'],['Ajusta los atributos si hace falta','Activa Un atributo por línea para etiquetas largas.','Ayuda en las revisiones de código.'],['Copia o descarga','Pulsa Copiar código o Descargar.','Copiar desde la vista previa da la salida completa.']],
 cdef:'La tabla indica las opciones de formato. El gráfico explica el histograma de profundidad.',
 table:{cap:'Opciones del formateador de código SVG',cols:['Opción','Valores','Efecto'],rows:[['Sangría','2 espacios, 4 espacios, tabulaciones','Anchura de cada nivel de anidación'],['Un atributo por línea','Desactivado o activado','Divide las etiquetas largas para mejorar la legibilidad'],['Nodos de texto','Se mantienen en línea si son cortos','Mantiene legible <text>'],['Comentarios','Se conservan','El formato nunca los elimina']]},
 bars:{title:'Líneas por nivel de anidación (ejemplo)',cap:'La mayoría de las líneas de un SVG están en el nivel 2–3, dentro de grupos.',rows:[['Nivel 1',2],['Nivel 2',5],['Nivel 3',4],['Nivel 4',1]]},
 faq:[['¿Dar formato cambia cómo se renderiza mi SVG?','No. Solo cambian los espacios en blanco entre etiquetas.'],['¿Puedo elegir tabulaciones en lugar de espacios?','Sí. Elige Tabulaciones en el control de Sangría.'],['¿Arreglará un SVG no válido?','No. Usa el <a href="../svg-validator/">validador de SVG</a> para encontrar los problemas.'],['¿Conserva mis comentarios?','Sí. Los comentarios se dejan en su sitio.'],['¿Se sube mi código?','No. El formato se aplica en tu navegador.']]
},
'svg-minifier':{
 def:'Un minificador de SVG reduce un SVG eliminando espacios en blanco, comentarios y metadatos sin cambiar ningún número. Por defecto no tiene pérdidas, así que el dibujo se mantiene exactamente igual.',
 how:[['Leer el SVG con formato','El minificador lee un SVG con sangría, espacios, saltos de línea y comentarios que los navegadores no necesitan.','Longitud de cadena','code:<svg>|  <!-- sky -->|  <rect …/>|</svg>'],['Eliminar comentarios y metadatos','Se eliminan los comentarios, la declaración XML, el DOCTYPE, los metadatos y los datos del editor.','Pasadas de expresiones regulares','compare:Antes|Minificado'],['Contraer los espacios en blanco','Se eliminan los espacios y saltos de línea entre etiquetas y se reducen los espacios repetidos, de modo que todo el SVG queda en una sola línea.','Contracción de espacios en blanco','code:<svg><rect …/></svg>'],['Dejar los números como están','La precisión numérica está desactivada por defecto, así que las coordenadas no se tocan. Puedes activarla para ahorrar más.','Precisión desactivada','file:SVG|sin pérdidas']],
 why:['Por qué minificar sin redondear',[['Sin pérdidas','No puede cambiar nada visual porque no se altera ningún número.'],['Predecible','El resultado es el mismo dibujo, solo con menos bytes.'],['Redondeo opcional','Puedes activar la precisión si aceptas cambios minúsculos.']]],
 pdef:'Cuatro pasos minifican un SVG. Sin pérdidas es lo predeterminado.',
 steps:[['Añade tu SVG','Suelta un archivo, pega código o pulsa el botón de ejemplo. El ejemplo es un SVG con formato y comentarios.','Los archivos con formato son los que más se reducen.'],['Revisa las vistas previas','Las vistas previas del original y del minificado deben verse idénticas.','Lo serán, salvo que redondees números.'],['Añade redondeo si quieres','Baja la Precisión numérica para ahorrar más.','Desactivada significa sin pérdidas.'],['Descarga el SVG minificado','Pulsa Descargar para guardarlo.','Renderizado en local.']],
 cdef:'La tabla compara minificar con otras opciones. El gráfico muestra las aportaciones habituales.',
 table:{cap:'El minificador de SVG comparado con otras opciones',cols:['Herramienta','Espacios en blanco','Comentarios y metadatos','Números'],rows:[['Minificador de SVG (por defecto)','Eliminados','Eliminados','Sin tocar'],['Optimizador de SVG','Eliminados','Eliminados','Redondeados a 3 decimales'],['Compresor de SVG','Eliminados','Eliminados','Redondeados a 1 decimal'],['Formateador de código SVG','Añadidos','Conservados','Sin tocar']]},
 bars:{title:'Aportación habitual de los pasos sin pérdidas',cap:'Orientación: los espacios en blanco son el mayor ahorro en archivos con formato.',rows:[['Espacios en blanco',5],['Comentarios',3],['Metadatos',2],['Abreviar colores',1]]},
 faq:[['¿Minificar no tiene pérdidas?','Sí por defecto. Se eliminan los espacios en blanco, los comentarios y los metadatos, pero no se cambian los números.'],['¿Qué diferencia hay entre minificar y optimizar?','Minificar elimina solo lo innecesario. El <a href="../svg-optimizer/">optimizador de SVG</a> también redondea números para ahorrar más.'],['¿Puedo hacer el resultado aún más pequeño?','Sí. Baja la Precisión numérica o usa el <a href="../svg-compressor/">compresor de SVG</a>.'],['¿Romperá mi SVG?','No. Las vistas previas deben coincidir y puedes compararlas antes de descargar.'],['¿Se sube mi SVG?','No. La minificación se ejecuta en tu navegador.']]
},
'svg-metadata-remover':{
 def:'Un eliminador de metadatos de SVG encuentra y borra los datos ocultos que dejan los editores en los archivos SVG, como nombres de autor, versiones de software y rutas de archivo. Muestra exactamente lo que ha encontrado.',
 how:[['Buscar datos ocultos','La herramienta cuenta las declaraciones XML, los bloques de metadatos, los atributos del editor, los comentarios, los títulos y los atributos data en tu SVG.','Recuento de patrones','code:<metadata>…</metadata>|inkscape:version="1.2"|<!-- note -->'],['Elegir qué eliminar','Seis interruptores controlan la eliminación: metadatos, datos del editor, comentarios, declaración XML y DOCTYPE, título y descripción, y atributos data-*.','Interruptores de opciones','swap'],['Eliminar los datos','Cada categoría activada se elimina por turno y se mide el tamaño que ahorra cada una.','Pasadas de expresiones regulares','compare:Antes|Limpio'],['Mostrar lo encontrado','Una tabla enumera cada categoría con cuántos elementos se encontraron y cuántos bytes se ahorraron.','Informe por categoría','bars:metadatos|editor|comentarios']],
 why:['Por qué eliminar los metadatos de un SVG',[['Privacidad','Los editores pueden incrustar nombres, fechas, notas de proyecto y rutas de archivo.'],['Archivos más pequeños','Los datos ocultos añaden bytes sin ningún beneficio visual.'],['Código más limpio','El archivo contiene solo lo que dibuja la imagen.']]],
 pdef:'Cuatro pasos limpian un SVG de metadatos. Revisa la tabla para ver qué se escondía.',
 steps:[['Añade tu SVG','Suelta un archivo, pega código o pulsa el botón de ejemplo. El ejemplo contiene un autor, comentarios y datos del editor.','Mira lo que se encuentra.'],['Elige qué eliminar','Deja activados los cuatro primeros interruptores. Activa título y descripción o atributos data-* si lo necesitas.','Quitar el título perjudica la accesibilidad.'],['Lee el informe','La tabla muestra cada categoría y cuántos elementos se eliminaron.','Las vistas previas del antes y el después coinciden.'],['Descarga el SVG limpio','Pulsa Descargar para guardarlo.','Renderizado en local.']],
 cdef:'La tabla indica las categorías y lo que contiene cada una. El gráfico muestra los pesos habituales.',
 table:{cap:'Categorías del eliminador de metadatos de SVG',cols:['Categoría','Qué contiene','Se elimina por defecto'],rows:[['Declaración XML y DOCTYPE','Versión XML y referencia a la DTD','Sí'],['Bloque <metadata>','Datos RDF, autor, licencia, fechas','Sí'],['Datos del editor','Atributos de Inkscape, Sodipodi, Illustrator y Sketch','Sí'],['Comentarios','Notas y etiquetas del generador','Sí'],['Título y descripción','Texto de accesibilidad','No'],['Atributos data-*','Datos personalizados de herramientas','No']]},
 bars:{title:'Proporción habitual de datos ocultos',cap:'Orientación: los datos del editor y los metadatos suelen ser lo más pesado.',rows:[['Datos del editor',5],['Bloque de metadatos',4],['Comentarios',2],['Declaración',1]]},
 faq:[['¿Qué datos ocultos contiene un SVG?','Editores como Inkscape, Illustrator y Sketch pueden incrustar nombres de autor, versiones de software, notas de proyecto, fechas y rutas de archivo.'],['¿Quitar los metadatos cambiará el aspecto de mi SVG?','No. Los metadatos no dibujan nada.'],['¿Debo eliminar el título y la descripción?','Solo si no necesitas el texto de accesibilidad. Los lectores de pantalla lo usan.'],['¿Elimina los ids?','No. Los ids se conservan porque las formas y los degradados pueden hacer referencia a ellos.'],['¿Se sube mi archivo?','No. La limpieza se ejecuta en tu navegador.']]
},
'svg-validator':{
 def:'Un validador de SVG comprueba un SVG en busca de los problemas reales más habituales y da una puntuación. Se ejecuta en local en tu navegador y explica cada problema en lenguaje sencillo.',
 how:[['Analizar como XML','El SVG se analiza como XML estricto. Si no está bien formado, se muestra el error del analizador y se detienen las comprobaciones.','DOMParser · image/svg+xml','code:<svg viewBox="0 0 400 300">|<path d="M0 0 …"/>'],['Ejecutar comprobaciones de estructura','La herramienta busca un xmlns correcto, un viewBox, un tamaño, un título, ids duplicados y referencias url(#…) rotas.','Reglas de estructura','bars:errores|advertencias|notas'],['Ejecutar comprobaciones de seguridad','Se señalan los scripts, los controladores de eventos en línea y los recursos externos porque muchas plataformas los bloquean.','Reglas de seguridad','swap'],['Puntuar y explicar','Los errores restan 30 puntos, las advertencias 10 y las notas 2. Cada problema se explica con la forma de resolverlo.','Anillo de puntuación','badge:100']],
 why:['Qué comprueba el validador',[['Errores','XML no válido, espacio de nombres incorrecto, ids duplicados, referencias rotas y datos de trazado no válidos.'],['Advertencias','viewBox ausente, controladores de eventos en línea, recursos externos y trazados vacíos.'],['Notas','Falta de tamaño o título y contenido antes de la etiqueta svg.']]],
 pdef:'Cuatro pasos validan un SVG. Corrige primero los errores y después las advertencias.',
 steps:[['Pega tu SVG','Suelta un archivo o pega código. El ejemplo está lleno de problemas deliberados.','Los resultados aparecen mientras escribes.'],['Lee la puntuación','El anillo muestra tu puntuación y la etiqueta indica No válido, Válido con advertencias o SVG válido.','Los errores bajan la puntuación más rápido.'],['Corrige los problemas','Repasa la lista. Usa Formatear el código para que el marcado sea más fácil de leer.','La puntuación se actualiza en directo.'],['Copia el código corregido','Copia o descarga tu SVG corregido desde el cuadro de entrada.','Todo se ejecuta en local.']],
 cdef:'La tabla indica cada comprobación, su gravedad y cómo corregirla. El gráfico muestra los pesos de la puntuación.',
 table:{cap:'Comprobaciones, gravedad y soluciones del validador de SVG',cols:['Comprobación','Gravedad','Cómo corregirlo'],rows:[['XML mal formado','Error','Cierra las etiquetas y pon comillas a los atributos'],['xmlns ausente o incorrecto','Error','Añade xmlns="http://www.w3.org/2000/svg"'],['Ids duplicados','Error','Haz que cada id sea único'],['Referencia url(#id) rota','Error','Añade el elemento que falta o elimina la referencia'],['viewBox ausente','Advertencia','Añade un viewBox para poder escalar'],['Script o controlador de eventos','Error o advertencia','Elimínalo'],['Sin título','Nota','Añade un elemento <title>']]},
 bars:{title:'Puntos que resta cada problema',cap:'La puntuación empieza en 100. Cada error resta 30 puntos, cada advertencia 10 y cada nota 2.',rows:[['Error',30],['Advertencia',10],['Nota',2]],max:30,unit:' pts'},
 faq:[['¿Es un validador oficial del W3C?','No. Comprueba los problemas reales más habituales en local en tu navegador. No es un validador de esquema completo.'],['¿Qué significa la puntuación?','Empieza en 100 y baja 30 por error, 10 por advertencia y 2 por nota.'],['¿Por qué es un error que falte xmlns?','Sin el espacio de nombres SVG, los navegadores pueden no tratar el archivo como una imagen SVG.'],['¿Por qué se señalan los scripts?','Muchas plataformas bloquean los scripts en los SVG por seguridad, así que las cargas pueden rechazarse.'],['¿Se suben mis archivos?','No. Todas las comprobaciones se ejecutan en tu navegador.']]
},
'svg-to-data-uri-converter':{
 def:'Un convertidor de SVG a URI de datos transforma el código SVG en una URL data: que puedes usar en cualquier sitio donde se acepte una URL. Este usa por defecto la forma compacta codificada para URL en lugar de Base64.',
 how:[['Minificar primero (opcional)','Se eliminan los comentarios, los metadatos y los espacios en blanco para que la URI de datos sea lo más corta posible.','Pasada de minificación','compare:SVG|Minificado'],['Codificar el SVG para URL','El SVG se codifica con porcentajes escapando solo los caracteres necesarios. Las comillas pasan a ser comillas simples para que quepa dentro de url("…") en CSS.','encodeURIComponent · retoque','code:data:image/svg+xml,%3Csvg …|data:image/svg+xml,<svg …'],['Elegir la forma','Cambia entre codificado para URL y Base64, y envuelve el resultado como texto sin formato, una regla CSS o una etiqueta <img>.','Sin formato · CSS · img','code:background-image: url("data:image/svg+xml,…")'],['Comparar los tamaños','Un gráfico muestra cómo se comparan las formas codificada para URL y Base64 con el SVG original.','Comparación de tamaños','bars:SVG|Codificado para URL|Base64']],
 why:['Por qué usar una URI de datos',[['Sin solicitud adicional','La imagen forma parte del CSS o del HTML, así que el navegador no necesita un archivo aparte.'],['Compacta si se codifica para URL','El SVG codificado para URL suele ser más pequeño que el Base64 y se comprime mejor con gzip.'],['Funciona en CSS y HTML','Úsala en background-image, en img src y en muchos otros sitios.']]],
 pdef:'Cuatro pasos convierten un SVG en una URI de datos. Deja Minificar activado para obtener el resultado más corto.',
 steps:[['Añade tu SVG','Suelta un archivo, pega código o pulsa el botón de ejemplo.','El ejemplo es un icono pequeño.'],['Elige la codificación','Mantén codificado para URL para el resultado más pequeño, o cambia a Base64 si una herramienta lo exige.','Ambas muestran su tamaño.'],['Elige el envoltorio','Sin formato, regla CSS o etiqueta <img>.','La salida está lista para pegar.'],['Copia el resultado','Pulsa Copiar código, o Descargar como archivo de texto.','Copiar desde la vista previa da la salida completa.']],
 cdef:'La tabla compara las codificaciones. El gráfico muestra los tamaños relativos.',
 table:{cap:'Comparación de codificaciones del convertidor de SVG a URI de datos',cols:['Codificación','Tamaño habitual','Legible','Ideal para'],rows:[['Codificado para URL','Cercano al SVG','En gran parte','CSS y HTML'],['Base64','Aproximadamente un 33 % mayor','No','Herramientas que exigen Base64'],['Minificado primero','Entrada más pequeña','En gran parte','Ambas']]},
 bars:{title:'Tamaño relativo según la codificación',cap:'El Base64 añade aproximadamente un tercio; el codificado para URL suele ser más pequeño.',rows:[['Código fuente SVG',1],['Codificado para URL',1.2],['Base64',1.33]],max:1.4,unit:'×'},
 faq:[['¿Qué es una URI de datos?','Una URI de datos es una URL que contiene el propio archivo, así que no hace falta una solicitud aparte.'],['¿Codificada para URL o Base64?','La codificada para URL suele ser más pequeña y se comprime mejor. Usa Base64 solo si una herramienta lo exige.'],['¿Dónde puedo usar una URI de datos?','En background-image de CSS, en <img src> y en cualquier sitio que acepte una URL.'],['¿Por qué las comillas son simples?','Para que la URI pueda colocarse con seguridad dentro de un url() de CSS o un atributo HTML con comillas dobles.'],['¿Se sube mi SVG?','No. La codificación se hace en tu navegador.']]
}
};
module.exports={..._prev,
"layered-svg-maker":{
lead:"Convierte una imagen plana en un SVG por capas, una capa de corte por color, o separa un SVG que ya tienes en capas limpias. Fija el ancho exacto en cm o mm, elige capas apiladas o encajadas y descarga cada capa en SVG o DXF.",
desc:"Crea un SVG por capas gratis: separa imagen o SVG por colores, apilado o encajado, tamaño exacto en cm y descarga SVG y DXF por capa.",
def:"Un SVG por capas guarda el diseño como grupos de trazados separados, un grupo por cada color de material que vas a cortar. Cada color va en su hoja de vinilo, vinilo textil o cartulina, empezando por la capa de abajo. Aquí las capas se crean de dos maneras: trazando una imagen plana por zonas de color o separando los trazados que ya trae un SVG.",
how:[
["Agrupa la imagen por color","La imagen se reduce a los colores del control, de 2 a 12, y cada zona se traza como su propia capa. Con menos colores, el corte y el depilado salen mucho más limpios.","Reducción de color · trazado","pal"],
["Separa un SVG que ya tienes","Si subes un SVG, sus trazados se separan por color de relleno y por grupo: una capa por color, sin volver a trazar nada.","Trazados SVG · por color y grupo","wire"],
["Decide cómo se solapan","Apilado mantiene cada capa completa, con los colores de arriba sobre la capa inferior. Encajado recorta la forma superior de la capa de debajo: colores lado a lado, un solo grosor.","Apilado · encajado","compare:Stacked|Knockout"],
["Ajusta el tamaño y exporta","Escribe el ancho en cm o mm, añade marcas de registro si las necesitas y descarga el SVG completo, capas sueltas o un ZIP por capas.","cm · mm · ZIP por capas","file:SVG|layered"]],
why:["Por qué separar las capas aquí y no en tu programa de corte",[
["Dos puntos de partida","Traza una imagen o separa un SVG descargado, todo en el mismo sitio."],
["Un archivo que es tuyo","SVG y DXF por capa, sin capas encerradas en una sola app: Cricut, Silhouette, Brother o láser."],
["Problemas a la vista","El recuento de trazados y nodos delata un color demasiado detallado antes de gastar vinilo."]]],
pdef:"Cuatro pasos, de la imagen plana o el SVG enredado a las capas en orden de corte. Lo que más importa: cuántos colores y si van apilados o encajados.",
steps:[
["Añade una imagen o un SVG","Una imagen para trazar o un SVG para separar por color y grupo. ¿Sin archivo a mano? Carga la imagen de ejemplo.","Un diseño plano y con formas rotundas da capas mejores que una foto detallada."],
["Fija los colores y limpia","Elige de 2 a 12 colores, activa quitar el fondo para que no se corte como un rectángulo y oculta capas para ver qué queda debajo.","Empieza bajo: casi todo diseño en vinilo funciona con 2 a 5 colores."],
["Elige solape y tamaño","Apilado o encajado, ancho en cm o mm y marcas de registro si te preocupa alinear.","Comprueba el ancho contra tu tapete en la tabla de abajo."],
["Descarga las capas","SVG con todas las capas, SVG o DXF por capa, o el ZIP con ambos. ¿Varios diseños? Procésalos en lote en un solo ZIP.","Silhouette Studio Basic no abre SVG: allí usa el DXF."]],
cdef:"El ancho manda: decide si cabe en el tapete y el tamaño final en la camiseta o el vaso. Los máximos de la tabla dejan un pequeño margen; tómalos como guía y confírmalos con tu tapete.",
table:{cap:"Tapetes y ancho máximo práctico del diseño (guía: comprueba tu tapete)",cols:["Tapete","Medida del tapete","Ancho máximo práctico","Uso típico"],rows:[
["Cricut Joy","11,4 × 16,5 cm (4,5 × 6,5\")","Unos 10,8 cm","Etiquetas, pegatinas pequeñas, tarjetas"],
["Cricut Joy Xtra","21,6 × 30,5 cm (8,5 × 12\")","Unos 21 cm","Pegatinas y diseños pequeños para camiseta"],
["Explore / Maker","30,5 × 30,5 cm (12 × 12\")","Unos 29,2 cm","Camisetas, carteles, cajas de sombras"],
["Explore / Maker largo","30,5 × 61 cm (12 × 24\")","Unos 29,2 cm de ancho, más largo que alto","Banderolas y pegatinas alargadas"]]},
bars:{title:"Capas habituales según el proyecto",cap:"Guía orientativa, no un límite medido: casi todo diseño queda muy por debajo del máximo de 12 colores, y con menos capas se depila y se alinea mejor.",rows:[["Logotipo sencillo",2],["Pegatina para vaso",3],["Diseño textil para camiseta",4],["Caja de sombras en cartulina",5],["Clipart detallado",8]],max:12,unit:"capas"},
sections:[
{h:"Dos entradas: trazar una imagen o separar un SVG",p:[
"La mayoría de herramientas de capas solo aceptan una imagen, y te dejan tirado cuando un SVG descargado llega como cientos de piezas sueltas en colores casi idénticos. Aquí ambas entradas acaban en la misma lista de capas. La imagen se traza zona a zona; el SVG no se vuelve a trazar: sus trazados se agrupan por color de relleno y grupo, con los bordes intactos.",
"Esa segunda vía es la de rescate: 23 tonos de rojo se vuelven una sola capa al bajar el número de colores, y el recuento de trazados y nodos señala qué color carga con el detalle. Lo plano traza mejor: el <a href='/clipart-to-svg-converter/'>clipart</a> y los <a href='/logo-to-svg-converter/'>logotipos</a> sencillos dan capas más limpias que las fotografías, donde los degradados obligan a inventar fronteras."]},
{h:"¿Apilado o encajado? Lo decide el material",p:[
"Apilado: cada capa completa, con los colores superiores planchados o pegados sobre la capa entera de debajo. Encajado: la forma superior se recorta de la capa inferior, cada color toca la superficie y todo queda de un solo grosor. En España se habla de vinilo y en buena parte de Latinoamérica de vinil; el material es el mismo y la elección también."],
table:{cap:"Apilado frente a encajado según el material (guía general)",cols:["Material / proyecto","Suele convenir","Por qué"],rows:[
["Vinilo textil (HTV) en camiseta","Apilado","Las capas se planchan unas sobre otras; pocas capas para que el diseño siga flexible."],
["Pegatina de vinilo adhesivo","Encajado","Un solo grosor queda más plano en cristal, vasos y coches, sin escalón de solape."],
["Cartulina, cajas de sombras","Apilado","Cada hoja es una capa completa; la profundidad nace de separar las hojas."],
["Infusible Ink","Encajado","Los colores necesitan contacto directo con la base; el solape bloquea la transferencia."]]}},
{h:"Marcas de registro: alinear sin adivinar",p:[
"Donde falla el vinilo por capas no es al cortar, es al alinear. Las marcas de registro añaden unos cuadraditos en la misma posición en cada capa: corta cada color con sus cuadrados, alinéalos bajo el papel de transferencia (transfer) y retíralos al final, al depilar el sobrante. Van en cada archivo por capa, SVG y DXF.",
"También sirven de control de escala: mide un cuadrado tras importar y, si su medida conocida no cuadra, la importación reescaló tu diseño. Si un color sale mal, corrígelo en el <a href='/svg-color-changer/'>cambiador de colores SVG</a> en vez de rehacer las capas."]},
{h:"Trabajo en lote: camisetas de equipo y pedidos repetidos en un ZIP",p:[
"Para una camiseta vale; para doce, duele. El modo en lote aplica un mismo número de colores, solape, ancho y unidad a varias imágenes y devuelve un solo ZIP, con una carpeta por diseño y su SVG y DXF por capa. Un pedido de equipo donde solo cambia el nombre se convierte en una descarga.",
"Revisa primero el diseño más detallado: es el que peor se depila. Y un ancho compartido da alturas distintas a nombres largos y cortos. Para subirlo a Design Space, mira <a href='/png-to-svg-for-cricut/'>PNG a SVG para Cricut</a>."]},
{h:"Problemas frecuentes con archivos por capas",p:["Casi todo fallo de capas tiene una lista corta de causas:"],list:[
"Las capas se funden en un color: se aplanaron al importar o dos rellenos son casi iguales. Desagrupa al subir; si sigue fundido, baja el número de colores.",
"Se corta un rectángulo blanco alrededor: el fondo se volvió una capa. Activa quitar el fondo y oculta capas hasta confirmar que ninguna ocupa todo el diseño. Así también se limpia el blanco encerrado en la O, la A y la R.",
"Importa enorme o diminuto: el ancho se fijó en una unidad y se leyó en otra, a menudo mm como pulgadas. Vuelve a escribirlo con la unidad correcta y verifícalo con los cuadrados de registro.",
"Demasiados trazados o archivo rechazado: un trazado detallado puede pasar el límite de unos 5.000 trazados de Design Space. Baja colores, simplifica el diseño o sube las capas por separado.",
"Una capa son solo motitas: el suavizado de bordes creó un color casi duplicado. Baja un color o esconde esa capa."]},
{h:"Vender lo que haces y usar los archivos donde quieras",p:[
"Los archivos que crees aquí desde tu propio diseño son tuyos, también en productos que vendas; no hay licencia de pago que desbloquee el uso comercial. Eso cubre el archivo, no el dibujo que lleva dentro: trazar el personaje de otro no lo hace tuyo. Usa diseños tuyos, comprados con licencia comercial o de dominio público.",
"Tener SVG y DXF por capa significa que un ZIP sirve hoy para Cricut y mañana para Silhouette o láser. Studio Basic no abre SVG, así que allí lleva el DXF; si solo necesitas DXF de un color, el <a href='/png-to-dxf-converter/'>convertidor de PNG a DXF</a> es más corto."]}],
faq:[
["¿Un SVG puede tener capas de verdad? ¿Design Space las mantiene separadas?","Sí: un grupo con nombre por color, empezando por la capa de abajo. Design Space las mantiene separadas si desagrupas en vez de aplanar; cada grupo toma su color de material."],
["¿Cuántos colores para vinilo y para vinilo textil?","Vinilo adhesivo: de 2 a 5 colores cubre casi toda pegatina. Textil: de 2 a 4 capas apiladas, porque cada una añade rigidez y una planchada. Doce vale para cartulina, pero más capas es más depilado."],
["¿Por qué salen más colores de los que tiene mi imagen?","Los bordes suavizados, sobre todo en JPG, parecen colores extra para el trazador. Baja el control y se pliegan en el color real más cercano."],
["¿Apilado o encajado para textil, pegatina de coche y cartulina?","El textil se apila. Las pegatinas de coche y vaso se encajan, planas y de un grosor. La cartulina y las cajas de sombras se apilan por naturaleza."],
["¿Por qué el fondo se corta como un rectángulo?","Porque se trazó como su propia capa. Activa quitar el fondo y oculta capas hasta confirmar que no queda ningún rectángulo a tamaño completo."],
["Silhouette Studio Basic no abre mi SVG. ¿Y ahora?","Usa el DXF: cada capa se descarga en ambos formatos y Basic sí abre DXF. Mide un cuadrado de registro tras importar para confirmar el ancho."],
["¿Puedo separar un SVG que ya tengo o convertir varios a la vez?","Ambas cosas. Los SVG existentes se separan por color y grupo, sin retrazo. Varias imágenes comparten un ajuste en lote y vuelven en un solo ZIP."]]
},
"png-to-svg-for-cricut":{
lead:"Convierte un PNG, JPG o WebP en un SVG por capas con el tamaño de tu Cricut, y comprueba si se podrá depilar a ese tamaño final antes de gastar vinilo en averiguarlo.",
desc:"PNG a SVG para Cricut gratis: 2 a 8 capas de color, ancho exacto, control de depilado y SVG, DXF y ZIP por capas para Design Space.",
def:"Un convertidor de PNG a SVG para Cricut traza un diseño plano como trazados de corte reales, una capa por color, al ancho que vas a cortar de verdad. Esa es la diferencia entre una imagen que Design Space solo puede imprimir y un archivo que puede mandar a la cuchilla.",
how:[
["Traza los colores en capas","La imagen se reduce a 2–8 colores planos y cada uno se traza en contornos cerrados: una capa, un tapete de material.","Reducción de color · trazado por color","pal"],
["Apila o encaja las capas","Las capas apiladas descansan sobre una base sólida y perdonan al alinear. Las encajadas ajustan borde con borde, para incrustaciones e Infusible Ink.","Apilado · encajado","vec"],
["Ajusta el tamaño a tu máquina","Escribe el ancho de corte en cm o mm, elige Joy, Explore, Maker o un máximo a medida, y el archivo se abre ya a tamaño de corte.","Ancho de corte · ajuste de máquina","wire"],
["Comprueba que se depila","Al tamaño final señala piezas diminutas, líneas finas y huecos estrechos, y avisa si hay demasiados trazados.","Control de depilado al tamaño real","compare:Before|After"]],
why:["Por qué un archivo de corte no es un SVG cualquiera",[
["Cada capa es un tapete","Design Space corta un color cada vez; con capas separadas cargas cada color de material por turnos."],
["El tamaño lo cambia todo","Un detalle que se depila a 25 cm puede romperse a 8 cm. Revisarlo a tu ancho real lo caza antes."],
["Trazados, no píxeles","Un PNG envuelto en un SVG se sigue imprimiendo como foto. La cuchilla sigue trazados; los huecos de la O y la A siguen siendo huecos."]]],
pdef:"Fija el tamaño antes de juzgar el detalle: el control de depilado solo significa algo al tamaño final.",
steps:[
["Añade tu imagen","Suelta un PNG, JPG o WebP, o pulsa primero el ejemplo. El diseño plano y rotundo traza más limpio.","Empieza con la versión más grande y limpia que tengas."],
["Elige colores y estilo de capa","De 2 a 8 colores, apilado para alinear fácil o encajado para un ajuste exacto. Una capa debería ser un color de material.","Menos colores casi siempre se depilan mejor."],
["Ancho de corte y máquina","Escribe el ancho final en cm o mm, selecciona tu máquina y corrige lo que nombren los avisos de depilado.","Si avisa, corta más grande o simplifica; no lo dejes a la suerte."],
["Descarga y sube","Descarga el SVG por capas, el DXF o el ZIP por capas. Las marcas de registro son opcionales.","Mantén el SVG agrupado al subirlo."]],
cdef:"Las medidas de tapete son las publicadas por Cricut; el resto son ajustes de partida: haz un corte de prueba en un retal.",
table:{cap:"Ajustes de partida por diseño, material y máquina",cols:["Tipo de diseño","Material","Máquina","Empieza con"],rows:[
["Pegatina de logotipo o clipart","Vinilo adhesivo","Explore / Maker, tapete 30,5 × 30,5 cm","2–4 colores, apilado, ancho hasta 29,2 cm"],
["Gráfico para camiseta","Vinilo textil (HTV)","Explore / Maker, tapete 30,5 × 30,5 cm","2–4 colores, apilado, espejo en cada tapete"],
["Etiquetas y tarjetas pequeñas","Vinilo adhesivo / cartulina","Joy, tapete 11,4 × 16,5 cm","2–3 colores, ancho dentro del tapete de 11,4 cm"],
["Arte en papel por capas","Cartulina","Explore / Maker, tapete 30,5 × 30,5 o 30,5 × 61 cm","3–6 colores, apilado, marcas de registro activadas"],
["Diseño para taza o posavasos","Infusible Ink","Explore / Maker","2–4 colores, encajado, espejo, sin solapes"],
["Plantilla (stencil)","Vinilo para plantillas / Mylar","Cualquiera, al tamaño de la base","2 colores, encajado, puentes anchos"]]},
bars:{title:"Capas habituales por tipo de proyecto",cap:"Más capas son más tapetes, más depilado y más riesgo de desalineación.",rows:[["Plantilla o silueta",2],["Pegatina de vinilo",3],["Gráfico textil para camiseta",4],["Arte en cartulina por capas",6]],max:8,unit:"capas"},
sections:[
{h:"¿Archivo de corte o Imprimir y cortar? Decide antes de trazar",p:[
"Traza cuando el diseño sean formas planas para cortar en vinilo, vinilo textil, cartulina o material de plantilla. Elige Imprimir y cortar (Print Then Cut) para degradados, sombras o fotografías, como una pegatina en acuarela: Design Space lo imprime, lee sus marcas de registro y recorta el contorno. Trazar eso a 2–8 colores tira justo lo que lo hace bonito, y el área imprimible es menor que la hoja porque las marcas del sensor necesitan sitio: haz caso al aviso de tamaño de Design Space para tu papel.",
"La prueba: si puedes nombrar cada color y comprarías una hoja de cada uno, trázalo; si no, imprímelo. Un diseño negro sencillo quizá solo necesite el <a href='/black-and-white-image-to-svg-converter/'>convertidor de imagen en blanco y negro a SVG</a>, y el clipart plano suele trazar bien con el <a href='/clipart-to-svg-converter/'>convertidor de clipart a SVG</a>."]},
{h:"De la descarga al corte: el recorrido en Design Space",p:[
"En Design Space: Subir (Upload) → Subir imagen → elige el SVG por capas → Insertar. Revisa las capas: una por color y todavía agrupadas; desagrupar pronto es como las capas se descuadran. El archivo ya lleva tu ancho de corte, pero confírmalo en el lienzo.",
"Pulsa Make It (crear): Design Space separa los tapetes por color. Comprueba que el tamaño de material de cada tapete coincide con tu hoja y activa el espejo (Mirror) para vinilo textil e Infusible Ink, que se cortan con el soporte hacia abajo y el diseño debe quedar invertido para leerse bien al plancharlo. El espejo va por tapete y puede activarse solo según el material: míralo igualmente. Luego elige el ajuste del material real y haz un corte de prueba en un retal."],
list:[
"Subir → Subir imagen → SVG por capas → Insertar.",
"Capas: una por color, aún agrupadas; confirma el ancho final.",
"Make It → revisa cada tapete y tamaño de material.",
"Espejo activado para vinilo textil e Infusible Ink, en cada tapete.",
"Elige el ajuste real del material, corte de prueba y a cortar."]},
{h:"Depilado: comprobado a tu tamaño final",p:[
"Depilar, retirar todo lo que no es tu diseño, es donde mueren los archivos de corte, y que un detalle se rompa depende del tamaño final. Por eso esta herramienta revisa a tu ancho de corte, no a uno por defecto.",
"Tres problemas, cada uno con arreglo. Las piezas diminutas se levantan con el sobrante: quítalas, fusiónalas o corta más grande. Las líneas finas se rompen al depilar: engrósalas, quita un color o sube el ancho. Los huecos estrechos atrapan el sobrante: separa más o simplifica. Piezas de alrededor de 1 mm o menos al tamaño final merecen sospecha en vinilo: un aviso es una invitación a probar, no una sentencia.",
"Un recuento alto de trazados también avisa: los trazados detallados ralentizan Design Space y las subidas pueden fallar. Menos colores ayuda; mira <a href='/guides/how-to-reduce-svg-nodes/'>cómo reducir los nodos de un SVG</a>."]},
{h:"Problemas típicos: los fallos que todo el mundo comete una vez",p:["Casi todo es el archivo, el tamaño o un interruptor olvidado: revísalo antes que la cuchilla."],list:[
"Se imprime y no corta: el SVG guarda una foto, no trazados. Vuelve a trazarlo aquí y pon la operación en Cortar.",
"Líneas dobles: un contorno alrededor de un relleno trazó ambos bordes. Simplifica, baja colores o borra la capa duplicada.",
"Piezas diminutas por todas partes: origen con ruido o corte demasiado pequeño. Imagen más limpia, menos colores y revisa los avisos.",
"Los huecos de O, A y e se rellenan: contadores demasiado pequeños o interiores guardados como capa. Corta más grande, letra más gruesa e interiores transparentes.",
"Huecos entre capas: las encajadas ajustan exactas y cualquier desplazamiento deja ver el fondo. Usa apilado o marcas de registro.",
"Demasiados trazados: baja colores y detalle, quita motitas.",
"Textil al revés: el espejo estaba apagado en ese tapete. Revisa cada tapete y vuelve a cortar.",
"Demasiado ancho: el tapete de 30,5 × 30,5 cm corta como máximo 29,2 cm de ancho; el de la Joy mide 11,4 cm. Reduce o ajusta tu máquina."]},
{h:"Notas por material: vinilo, textil, cartulina, Infusible Ink, plantilla",p:[
"El vinilo adhesivo es el material agradecido: apilado, sin espejo y con papel de transferencia para aplicar. El vinilo textil se corta con el soporte hacia abajo y en espejo; mantén los gráficos de camiseta ligeros, porque las capas suman grosor. La cartulina adora las capas apiladas y las marcas de registro, y castiga los puentes finos. Infusible Ink exige encajado, espejo y cero solapes: el color de la hoja no es el color ya transferido. Las plantillas necesitan puentes anchos. Para separar colores más allá de un proyecto, el <a href='/layered-svg-maker/'>creador de SVG por capas</a> hace las mismas capas para cualquier plotter o láser."],
table:{cap:"Puntos de partida por material (confírmalos con un corte de prueba)",cols:["Material","Capas","Espejo","Ojo con"],rows:[
["Vinilo adhesivo","Apilado","No","Piezas diminutas que se levantan con el sobrante"],
["Vinilo textil (HTV)","Apilado, pocos colores","Sí, en cada tapete","Apilados gruesos y texto al revés"],
["Cartulina","Apilado + marcas de registro","No","Puentes finos que se rompen"],
["Infusible Ink","Encajado, sin solapes","Sí","Huecos que dejan ver la base"],
["Vinilo para plantillas","Encajado, puentes anchos","Según el uso","Centros de letras que se caen"]]}},
{h:"Apilado, encajado y marcas de registro",p:[
"Las capas apiladas llevan una base sólida debajo que esconde pequeños errores de alineación: lo suyo para vinilo, textil y papel. Las encajadas comparten bordes exactos: más finas y necesarias donde el solape se vería o bloquearía la transferencia (Infusible Ink, incrustaciones), pero sin base que perdone un desplazamiento.",
"Las marcas de registro van fuera del diseño en cada capa: corta con cada color, alinea con ellas y depílalas al final. Si tu programa prefiere DXF (Silhouette Studio Basic), descárgalo aquí o usa el <a href='/png-to-dxf-converter/'>convertidor de PNG a DXF</a>; el ZIP por capas va bien para cortar cada color como trabajo aparte."]},
{h:"Tamaños de máquina sin adivinar",p:[
"Explore y Maker usan tapetes de 30,5 × 30,5 cm y 30,5 × 61 cm; Cricut indica que el área máxima de corte en el tapete de 30,5 × 30,5 cm es 29,2 × 29,2 cm. Los tapetes de Joy y Joy 2 miden 11,4 × 16,5 cm y 11,4 × 30,5 cm, así que un diseño pensado para Explore no cabe en una Joy. Elige tu máquina y la herramienta avisa antes de que descargues un ancho imposible de cortar.",
"El largo es flexible (tapete de 30,5 × 61 cm o materiales Smart sin tapete donde se admitan); el ancho es el límite duro. ¿Demasiado ancho? Corta por secciones, separando por un hueco natural, nunca por una cara o una palabra."]}],
faq:[
["¿Por qué Design Space trata mi SVG como imagen para imprimir?","Porque guarda una foto, no trazados, o la operación es Imprimir y cortar. Esta herramienta genera trazados: comprueba que la operación sea Cortar."],
["¿Cuántos colores elijo?","Los menos que sigan leyéndose como el diseño: de dos a cuatro para casi toda pegatina y camiseta. Cada color extra es un tapete y un depilado más."],
["¿Capas apiladas o encajadas?","Apiladas para vinilo, textil y cartulina. Encajadas para Infusible Ink, incrustaciones y plantillas."],
["¿A qué tamaño se abrirá el SVG en Design Space?","A tu ancho de corte fijado; confírmalo en el lienzo. Un tapete de 30,5 × 30,5 cm corta como máximo 29,2 cm de ancho."],
["¿Tengo que poner el diseño en espejo?","Solo vinilo textil e Infusible Ink, en cada tapete. El vinilo adhesivo y la cartulina no se espejan."],
["¿Puedo usar el DXF o el ZIP por capas?","Sí: DXF para Silhouette Studio Basic y similares; ZIP para un archivo por color."],
["¿Qué imágenes dan malos archivos de corte?","Fotos, degradados, sombras y texto diminuto. Lo plano y rotundo corta mejor; el resto, a imprimir."]]
},
"svg-to-dxf-converter":{
lead:"Convierte SVG a DXF al ancho exacto que escribas, en milímetros o centímetros, con las capas separadas por color o grupo y una revisión previa antes de cortar. Sin cuenta y sin subir nada: la conversión ocurre en tu navegador.",
desc:"Convertir SVG a DXF gratis y online: tamaño exacto en mm, DPI 96/72/90, capas por color, lote en ZIP y revisión para Silhouette y LightBurn.",
def:"Convertir un SVG a DXF es reescribir los contornos vectoriales como polilíneas DXF para programas de corte, láser y CAD. La parte difícil es la escala: el SVG a menudo no declara unidad, y un plotter de corte necesita un ancho físico real, en milímetros, no en píxeles de pantalla.",
how:[
["Lee la geometría del SVG","Trazados, formas, grupos y transformaciones se leen como contornos. Los elementos <use> se resuelven en copias reales en cada posición.","DOMParser · transformaciones · <use>","code:<svg>|<path>"],
["Fija un tamaño físico real","Escribe un ancho exacto en mm o cm, o conserva el tamaño guardado. Si el archivo no trae unidad, elige el DPI de origen: 96, 72 o 90.","Ancho en mm/cm · DPI 96/72/90","vec"],
["Aplana curvas, guarda capas","Las curvas se vuelven segmentos rectos cortos que siguen la curva de cerca. Colores y grupos quedan como capas DXF separadas.","Polilíneas · capas por color","wire"],
["Declara unidades y descarga","La cabecera del DXF declara sus unidades ($INSUNITS), así el programa que importa sabe si los números son milímetros o pulgadas. Los lotes bajan en un ZIP.","DXF · $INSUNITS","file:DXF|units declared"]],
why:["Por qué pasar tu SVG a DXF aquí",[
["Tamaño exacto, sin adivinar","Escribes el ancho final directamente y el alto sigue la proporción: 254 mm no llegan como 190,5 mm."],
["Las capas sobreviven","Cortar, marcar y grabar quedan en capas DXF separadas, no en un único contorno fundido."],
["Revisado antes de descargar","La revisión previa señala trazados abiertos, duplicados, formas diminutas y texto omitido mientras aún puedes corregir el origen."]]],
pdef:"Cuatro pasos: añade el SVG, fija el ancho final, lee la revisión previa y descarga un DXF o un ZIP con varios.",
steps:[
["Añade tu SVG","Suelta uno o varios archivos .svg, pega código SVG o carga primero el SVG de ejemplo.","Varios archivos se convierten juntos en un ZIP."],
["Ancho y unidades","Escribe el ancho exacto en mm o cm. ¿Conservas el tamaño de un archivo sin unidad? Elige 96, 72 o 90 DPI según su origen.","Illustrator suele pedir 72; un Inkscape antiguo puede pedir 90."],
["Lee la revisión previa","Comprueba recuento de trazados, medidas reales, trazados abiertos, duplicados, formas diminutas y texto omitido.","Corrige los avisos en el origen y vuelve a convertir."],
["Descarga e importa","Descarga el DXF o el ZIP e impórtalo con los pasos de cada programa, más abajo.","Mide una dimensión conocida antes de cortar material."]],
cdef:"La tabla da el ajuste clave de importación de cada programa. El gráfico compara los factores de escala detrás de los errores de tamaño más comunes.",
table:{cap:"Ajustes de SVG a DXF según el programa",cols:["Programa","Unidades al exportar","Capas","Nota de importación"],rows:[
["LightBurn","mm","Por color","Confirma que la unidad de importación DXF de LightBurn también sea mm; asigna cada capa a cortar, marcar o grabar."],
["Silhouette Studio Basic","mm o cm, como tu Studio","Por color","Basic abre DXF, no SVG. Vuelve a fijar el ancho en Studio tras abrir: el tamaño no se conserva con fiabilidad."],
["AutoCAD / Fusion 360","mm o cm","Por color o grupo","Las unidades van declaradas en la cabecera; si un lector antiguo las ignora, ajusta las unidades del dibujo."],
["xTool Creative Space","mm","Por color","Importa, confirma el ancho mostrado y asigna a cada capa su proceso."]]},
bars:{title:"Factores de tamaño erróneo frente al tamaño esperado",cap:"Si el ancho importado dividido entre el esperado da uno de estos factores, es un choque de DPI o de unidad, no geometría dañada.",rows:[["0,75× (72 leído como 96 DPI)",0.75],["0,9375× (90 leído como 96 DPI)",0.9375],["1× (correcto)",1],["1,333× (96 leído como 72 DPI)",1.333]],max:1.333,unit:"×"},
sections:[
{h:"¿Tamaño equivocado al importar? Diagnostícalo por la proporción",p:[
"Divide el ancho que obtuviste entre el que esperabas; esa proporción nombra la causa. Con 1,333×, un archivo de 96 DPI se leyó a 72 DPI. Con 0,75× ocurrió lo contrario, típico cuando un SVG de Illustrator (72 DPI) se lee al estándar web de 96 DPI. Con 0,9375×, un Inkscape antiguo a 90 DPI se leyó a 96. Con 25,4×, los milímetros se leyeron como pulgadas; su espejo, pulgadas leídas como milímetros, da unos 0,0394×.",
"Ejemplo con números: un SVG sin unidad de 960 px de ancho mide 960 ÷ 96 × 25,4 = 254 mm a 96 DPI. Leído a 72 DPI se convierte en 338,7 mm, exactamente 1,333× más grande. Nunca lo arregles arrastrando esquinas a ojo. Elige aquí el DPI correcto, escribe el ancho final exacto para que el DPI deje de importar, o corrige las unidades del importador en el caso 25,4×. Las unidades van declaradas en la cabecera del DXF ($INSUNITS), pero algunos lectores antiguos ignoran esa declaración."],
table:{cap:"Diagnóstico de errores de escala",cols:["Obtuviste","Causa probable","Arreglo"],rows:[
["1,333× lo esperado","96 DPI leído a 72 DPI","Vuelve a convertir a 96 DPI o fija el ancho exacto"],
["0,75× lo esperado","72 DPI (Illustrator) leído a 96 DPI","Vuelve a convertir a 72 DPI o fija el ancho exacto"],
["0,9375× lo esperado","90 DPI (Inkscape antiguo) leído a 96 DPI","Vuelve a convertir a 90 DPI o fija el ancho exacto"],
["25,4× lo esperado","Milímetros leídos como pulgadas","Pon las unidades de importación en mm"],
["0,0394× lo esperado","Pulgadas leídas como milímetros","Pon las unidades de importación en pulgadas"]]}},
{h:"Importar en LightBurn, Silhouette, Fusion y xTool",p:[
"LightBurn: exporta en milímetros, una capa por color, y luego Archivo → Importar, confirmando que la unidad de importación DXF de LightBurn también sea milímetros. Asigna cada capa a cortar, marcar o grabar y mide el ancho total antes de lanzar el trabajo en tu cortadora láser.",
"Silhouette Studio Basic: la edición gratuita abre DXF pero no SVG, y esa es la razón habitual para convertir. Abre el DXF en Studio y vuelve a fijar enseguida el ancho del diseño en su panel de tamaño, porque allí la importación DXF no conserva el tamaño con fiabilidad. Solo entonces asigna ajustes de corte por capa y comprueba que el diseño cabe en tu tapete de 30,5 × 30,5 cm.",
"Fusion 360 y AutoCAD: inserta o abre el DXF y comprueba primero que las unidades declaradas coinciden con las de tu dibujo. Las polilíneas cerradas pueden ser perfiles de boceto; los trazados abiertos, no. xTool Creative Space: importa en milímetros, verifica el ancho mostrado y fija el tipo de proceso de cada capa."]},
{h:"La revisión previa, en palabras claras",p:["La revisión se hace antes de descargar, con el origen aún abierto en tu editor. Informa del recuento de trazados y de las medidas reales de los contornos, y señala cuatro problemas arreglables."],list:[
"Trazados abiertos: extremos que no se encuentran. Un plotter hace una ranura, no una forma cerrada, y la pieza no se suelta. Cierra el trazado en tu editor.",
"Líneas duplicadas: el mismo contorno apilado sobre sí mismo. El láser corta dos veces y quema los bordes; la cuchilla recorta la misma línea. Borra la copia.",
"Formas diminutas: detalles menores de lo que tu cuchilla, el kerf o la fresa pueden reproducir. Amplíalos, simplifícalos o quítalos a propósito.",
"Texto omitido: el texto no se convierte (abajo). El recuento evita que un rótulo desaparezca en silencio."]},
{h:"Curvas aplanadas, recortes y texto: los límites honestos",p:[
"Las curvas se aplanan: cada curva Bézier y cada arco se convierte en segmentos rectos cortos de polilínea. La salida no contiene entidades ARC ni CIRCLE verdaderas. Con segmentos finos el corte sale suave en la práctica, pero un flujo CAD que necesite un arco exacto para mecanizar o medir no lo obtendrá aquí, y ningún ajuste lo cambia.",
"Las rutas de recorte no se aplican. Una forma tapada en parte por un recorte o una máscara se exporta entera, incluida la parte que no veías: aplica o libera los recortes, o recorta a contornos reales, antes de convertir. Los elementos de texto se omiten con aviso en la revisión, porque las líneas de corte necesitan contornos, no referencias a fuentes. Convierte antes el texto a trazados o contornos en Illustrator, Inkscape o Figma."]},
{h:"Capas, grupos y símbolos reutilizados",p:[
"La estructura de colores y grupos pasa como capas DXF, así los contornos rojos de corte, las líneas azules de marcado y las zonas negras de grabado quedan separables en LightBurn, Silhouette Studio o el programa de xTool. Mantén el origen con sentido: un color por operación y nada de colores decorativos que se vuelvan capas inútiles.",
"El arte reutilizado se expande. Una forma definida una vez y colocada muchas con elementos <use> se convierte en contorno real en cada posición y escala. Nada queda como referencia que el programa importador pueda perder, y el recuento de la revisión incluye cada copia: lo que de verdad se cortará."]},
{h:"Conversión en lote y código pegado",p:[
"Añade varios SVG a la vez; cada uno se convierte con el mismo ancho, unidad y DPI y baja en un solo ZIP. Va bien para piezas que encajan, una hoja de pegatinas partida o una carpeta de iconos para láser. Revisa la revisión previa archivo a archivo: un trazado abierto en una pieza se escapa fácil en un lote.",
"¿Aún sin archivo? Pega código SVG, incluido el de un asistente de IA, o carga el SVG de ejemplo para inspeccionar capas y revisión. El código pegado rara vez trae un tamaño físico fiable: fija tú el ancho en mm."]},
{h:"Herramientas relacionadas para el siguiente paso",p:[
"¿Solo tienes una imagen, no arte vectorial? Usa el <a href='/png-to-dxf-converter/'>convertidor de PNG a DXF</a>, que traza imágenes en contornos de corte. Redimensiona un SVG antes de convertir con el <a href='/svg-resizer/'>redimensionador de SVG</a>, inspecciona sus capas y tamaño en el <a href='/svg-viewer/'>visor de SVG</a>, o crea arte de un color por capa en el <a href='/layered-svg-maker/'>creador de SVG por capas</a>, cuyas capas este convertidor conserva en DXF."]}],
faq:[
["¿Es gratis? ¿Se suben los archivos?","Sí, gratis y sin cuenta. La conversión ocurre en tu navegador, así que los archivos no se suben a ningún servidor."],
["¿Cómo convierto un SVG a DXF para Silhouette?","Sube el SVG, escribe el ancho final en mm, descarga el DXF y ábrelo en Silhouette Studio. En la edición Basic es la vía gratuita, porque Basic abre DXF y no SVG; tras abrir, vuelve a fijar el ancho en Studio."],
["¿Por qué mi DXF importó a otro tamaño?","Suele ser un choque de DPI o unidad: 1,333× o 0,75× es mezcla 96/72 DPI, 0,9375× un archivo de 90 DPI y 25,4× milímetros leídos como pulgadas. Vuelve a convertir con el DPI correcto o un ancho exacto."],
["¿Se conservan capas y colores?","Las capas se conservan por color y grupo. Los colores de capa DXF son aproximados: fíate de la separación por capas, no del valor exacto del color."],
["¿Qué pasa con el texto?","Los elementos de texto se omiten, con recuento en la revisión previa. Convierte el texto a contornos en tu editor y vuelve a convertir."],
["¿Las curvas salen como arcos verdaderos?","No. Se aplanan en segmentos cortos de polilínea que cortan suave, pero no hay entidades ARC ni CIRCLE verdaderas."],
["¿Puedo convertir varios archivos a la vez?","Sí. Añade varios SVG, aplica un tamaño y una unidad, revisa cada revisión previa y descarga un solo ZIP."]]
},
"png-to-dxf-converter":{
lead:"Para Silhouette Studio Basic, láser y CNC: traza un PNG en contornos de corte cerrados al ancho exacto que escribas, en milímetros o centímetros. Sin Designer Edition, sin registro y sin subir nada.",
desc:"Convertir PNG a DXF gratis: contornos cerrados al ancho exacto en mm, sin registro ni subidas, para Silhouette Studio Basic, láser y CNC.",
def:"Convertir un PNG a DXF no es envolver tu imagen en un archivo CAD. Es trazar las formas de la imagen y escribirlas como polilíneas cerradas en capas con nombre, a tamaño real en milímetros o centímetros, para que las siga un plotter de corte, un láser o una fresadora CNC.",
how:[
["Lee la imagen","Suelta un PNG, JPG o WebP. Los píxeles transparentes cuentan como fondo, y quitar el fondo limpia un fondo liso para que nunca se vuelva un marco alrededor de tu diseño.","Lienzo · respeta la transparencia","compare:Before|After"],
["Sepárala en capas","El modo color reduce el diseño a 2–8 colores, una capa DXF por color. El modo mono usa un umbral de brillo para plantillas y rótulos.","Capas de color 2–8 · umbral mono","pal"],
["Limpia los contornos","Quitar motitas elimina polvo y manchas de JPEG; el suavizado quita el tembleque de escalera de los bordes trazados. La meta: contornos pegados al diseño sin miles de puntos inútiles.","Motitas · suavizado","wire"],
["Tamaño y escritura del DXF","Escribe el ancho final en mm o cm y etiqueta cada capa como Cortar, Grabar o Marcar: el papel va en el nombre de la capa. Descarga un DXF combinado, un ZIP por color o un ZIP en lote.","Ancho exacto · polilíneas cerradas","file:DXF|closed outlines"]],
why:["Por qué DXF, y por qué este trazado",[
["Basic abre DXF","Silhouette Studio Basic, la edición gratuita, abre DXF pero no SVG: importar SVG exige la Designer Edition de pago. El DXF es la vía de PNG a archivo de corte que no cuesta nada."],
["Tamaño real, no de píxel","El ancho que escribes es el ancho del archivo, con unidades declaradas. Debería importar midiendo ya lo que pediste, no a una escala de píxel arbitraria que corregir a ojo."],
["Revisado antes de cortar","La revisión previa informa de contornos y nodos, el detalle más pequeño en mm al tamaño final y avisos de líneas finas, antes de gastar una hoja de vinilo."]]],
pdef:"Convertir lleva cuatro pasos. Las decisiones que importan son capas de color o mono, y el ancho final; el resto es ajustar hasta que los contornos se vean limpios.",
steps:[
["Añade tu imagen","Suelta un PNG, JPG o WebP, o prueba primero el ejemplo para ver capas y revisión.","Los originales grandes y de colores planos trazan mucho mejor que los pequeños y borrosos."],
["Capas o mono","Elige 2–8 capas de color, o mono para un logotipo, plantilla o rótulo. Ajusta motitas y suavizado hasta dejar bordes limpios con el detalle intacto.","Etiqueta cada capa Cortar, Grabar o Marcar en la lista de capas."],
["Escribe el ancho final","Ancho en mm o cm, y lee la revisión: contornos, nodos, detalle más pequeño a ese tamaño y avisos de líneas finas.","¿Demasiado fino para depilar o cortar? Simplifica el diseño o hazlo más grande."],
["Descarga y prueba","Guarda el DXF combinado, el ZIP por color o el ZIP en lote. Haz un corte de prueba en un retal.","Comprueba una vez el tamaño importado contra el ancho que escribiste."]],
cdef:"Los ajustes dependen de la imagen, no de la máquina. Parte de la tabla y juzga vista previa y revisión al tamaño final.",
table:{cap:"Ajustes de PNG a DXF según el tipo de imagen",cols:["Tipo de imagen","Modo","Colores","Umbral","Motitas","Suavizado","Ojo con"],rows:[
["Logotipo de un color","Mono","—","Automático","Bajo","Medio","Trazos finos que desaparecen"],
["Logotipo multicolor","Capas de color","Como el diseño, 2–8","—","Bajo","Medio","Tonos parecidos que se funden"],
["Plantilla o silueta","Mono","—","Sube hasta que sea sólido","Medio","Medio","Islas que se caen"],
["Dibujo lineal o boceto","Mono","—","Baja para líneas tenues","Alto para textura de papel","Medio","Líneas rotas o dobladas"],
["Clipart","Capas de color","3–6","—","Bajo","Medio","Degradados que se parten raro"],
["Foto","Mono","—","Sube hasta que se lea","Alto","Alto","Espera solo dos tonos"]]},
bars:{title:"Qué tan limpio traza cada imagen a DXF",cap:"Guía de 1 (malo) a 5 (excelente): las formas planas de bordes duros trazan mejor; las fotos se vuelven plantillas de dos tonos, no imágenes con sombreado.",max:5,unit:"/5",rows:[["Logotipo o rótulo",5],["Clipart",4],["Dibujo lineal",4],["Forma de plantilla",4],["Fotografía",2]]},
sections:[
{h:"¿Silhouette Studio Basic? Este es tu formato",p:[
"La edición gratuita Basic de Silhouette Studio abre archivos DXF, mientras que abrir un SVG exige la Designer Edition de pago. Por eso existe este convertidor de PNG a DXF: traza aquí y tu PNG se vuelve un archivo de corte que tu programa gratuito sí puede usar, sin pagar la actualización solo para importar.",
"En Studio, Archivo → Abrir el DXF. Llega como contornos, no como rellenos de color. Comprueba el tamaño contra el ancho que escribiste; si la importación lo escaló, fija el ancho una vez con la proporción bloqueada. Para trabajo multicolor, corta una capa cada vez o abre por turnos los archivos del ZIP por color. Pon material y cuchilla en el panel Enviar desde los ajustes de partida de Studio y haz un corte de prueba en un retal: un rótulo trazado puede esconder un trazo fino que solo aparece al depilar el vinilo."]},
{h:"¿Cortará a tu tamaño? Lee la revisión previa",p:[
"Un trazado puede verse perfecto en pantalla y fallar a 60 mm de ancho, donde un detalle cómodo se vuelve pelo. La revisión trabaja a tu tamaño final: recuento de contornos y nodos, el detalle más pequeño en milímetros y un aviso cuando las líneas son tan finas que se romperán, se levantarán o no se dejarán depilar.",
"Trata ese aviso como una decisión: hazlo más grande, engruesa el diseño, quita detalle fino o acepta un depilado cuidadoso. ¿Muchos nodos? Sube suavizado o motitas. Los contornos son cerrados, incluidos los huecos de la O y la A como bucles propios."]},
{h:"Cortar, grabar o marcar: dale un trabajo a cada capa",p:[
"El color por sí solo no le dice a la máquina qué hacer, así que cada capa puede etiquetarse Cortar, Grabar o Marcar, escrito en el nombre de la capa DXF. En el programa láser asignas potencia y velocidad por nombre de capa, sin adivinar qué contorno atraviesa y cuál es solo una marca superficial.",
"Los colores se limitan a ocho a propósito: los colores de capa DXF usan una paleta fija de 255 códigos, y colores ilimitados crean cientos de capas casi idénticas que los programas mapean mal. ¿Prefieres los colores por separado? Llévate el ZIP por color."]},
{h:"Kerf: por qué los encajes a presión quedan flojos",p:[
"El kerf es el ancho de material que el haz o la fresa se lleva al avanzar. Una ranura dibujada exactamente tan ancha como su lengüeta acaba más ancha que el dibujo, y la unión baila. El arreglo es un desplazamiento, contornos de corte hacia fuera y agujeros hacia dentro, de medio kerf aproximadamente.",
"Como rangos desde los que probar, muchos láseres de escritorio se llevan unos 0,1–0,3 mm en contrachapado fino o metacrilato; una fresadora CNC se lleva el diámetro entero de su fresa. Máquina, material y velocidad mueven el número real: corta una unión de prueba, mídela y desplaza en tu programa láser o CAM. Para vinilo en Silhouette, el kerf suele ser despreciable."]},
{h:"Fotos: plantilla aquí, grabado en otro sitio",p:[
"Una fotografía no tiene contornos, solo tonos graduales, así que un DXF sacado de ella es siempre una simplificación. El modo mono con el umbral subido hasta que el motivo se lea da una plantilla de dos tonos: fuerte para un cartel con retrato o una plantilla de spray, y honesta sobre lo que es. Sube motitas y suavizado para que la textura de la piel no se vuelva confeti.",
"¿Quieres una foto sombreada grabada? No la fuerces por DXF: el programa láser graba fotos como ráster, variando la potencia píxel a píxel. Contornos de corte aquí; sombreado, allí."]},
{h:"Problemas frecuentes al trazar a DXF",p:["Casi todo archivo de corte malo viene de la imagen de origen o de un ajuste. Empareja el síntoma antes de volver a trazar a ciegas:"],
table:{cap:"Problemas comunes de trazado DXF y arreglos",cols:["Síntoma","Causa probable","Arreglo"],rows:[
["Marco alrededor del diseño","El fondo se trazó como forma","Activa quitar el fondo o usa un PNG transparente"],
["Faltan líneas finas","Umbral demasiado alto o detalle demasiado fino al tamaño final","Baja el umbral; mira el detalle más pequeño"],
["Formas fundidas","Pocos colores o umbral que se traga los huecos","Añade una capa de color o mueve el umbral al contrario"],
["Corte dentado y lento","Demasiados nodos de un origen con ruido","Sube suavizado y motitas; revisa los nodos"],
["Tamaño equivocado al importar","La escala de importación difiere","Confirma unidades y fija el ancho una vez en tu programa"],
["Los centros de plantilla se caen","Islas como el centro de una O","Añade puentes o elige una fuente de plantilla"],
["Faltan las partes blancas","Diseño blanco sobre transparencia","Usa fondo oscuro o invierte antes"]]}},
{h:"Láser, CNC y elegir el convertidor correcto",p:[
"Para láser, los contornos cerrados en capas con nombre importan limpios en LightBurn y programas similares: pon cada capa en línea, relleno o marcado allí, usando los nombres de papel como mapa, y previsualiza antes de ejecutar. Para CNC obtienes perfiles y agujeros a tamaño exacto desde los que construir trayectorias. Conoce el límite: esto es geometría, no instrucciones de mecanizado. Entradas, puntos de perforación, pestañas y compensaciones de herramienta pertenecen al CAM; en plasma, dónde perforas decide si un borde sobrevive.",
"¿Ya tienes un vector? Sáltate el trazado con el <a href='/svg-to-dxf-converter/'>convertidor de SVG a DXF</a>, que convierte trazados existentes. En Cricut, Design Space quiere SVG por capas: usa <a href='/png-to-svg-for-cricut/'>PNG a SVG para Cricut</a>. Limpia antes el diseño con el <a href='/black-and-white-image-to-svg-converter/'>convertidor de imagen en blanco y negro a SVG</a> o el <a href='/outline-image-to-svg-converter/'>convertidor de contorno de imagen a SVG</a> y vuelve aquí por el DXF a tamaño exacto."]}],
faq:[
["¿Funciona en Silhouette Studio Basic sin Designer Edition?","Sí, esa es la gracia del formato. Basic abre DXF, mientras que importar SVG es función de Designer Edition. Abre el DXF en Studio, comprueba el tamaño y corta."],
["¿Cómo paso un PNG a DXF gratis y sin subirlo?","Suelta el PNG aquí, elige capas o mono, escribe el ancho en mm y descarga el DXF. Es gratis, sin registro, y el trazado ocurre en tu navegador: la imagen no se sube a ningún servidor."],
["¿Qué tamaño tendrá el DXF?","El ancho que escribas, en mm o cm, con unidades declaradas en el archivo; el alto sigue la proporción de la imagen. Si tu programa importa a otra escala, fija el ancho una vez allí con la proporción bloqueada."],
["¿Los contornos son cerrados, incluidos los huecos de las letras?","Sí. Las formas son polilíneas cerradas y los huecos, como el centro de una O o una A, son bucles cerrados propios, así plotters y programas CAM ven perfiles completos."],
["¿Puedo convertir una foto a DXF?","Como plantilla de dos tonos, sí: modo mono y umbral subido hasta que el motivo se lea. Para una foto grabada con sombreado, carga la imagen como ráster en el programa láser."],
["¿Cómo van las capas de color y las descargas ZIP?","Una capa por color, máximo ocho, cada una etiquetable Cortar, Grabar o Marcar en su nombre. Descarga un DXF combinado, un ZIP con un DXF por color o procesa varias imágenes en un ZIP."],
["¿Qué formatos de imagen puedo usar?","PNG, JPG y WebP. El PNG traza más limpio: sin ruido de compresión y con transparencia respetada. El JPG vale para diseños planos, pero puede pedir más limpieza de motitas en los bordes."]]
}
};
