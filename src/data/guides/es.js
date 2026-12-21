// Páginas guía en español, redactadas desde la intención de búsqueda en español
// (no es traducción literal de en.js). Misma estructura y rutas que la versión inglesa.
module.exports = {
  convert: {
    title: 'Cómo convertir PNG a SVG sin perder calidad (guía paso a paso)',
    desc: 'Aprende a vectorizar un PNG: ajustes de color, suavizado y detalle para logos, iconos y dibujos, y los errores que dejan el trazado sucio o pesado.',
    h1: 'Cómo vectorizar un PNG y obtener un SVG limpio',
    lead: 'Un PNG es una cuadrícula de píxeles; un SVG, un conjunto de formas. Al convertir, esos píxeles se trazan como rutas vectoriales, y los ajustes marcan la diferencia entre un logo impecable y mil manchas temblorosas. Aquí tienes las decisiones, en orden.',
    crumb: 'Cómo convertir PNG a SVG',
    cta: { label: 'Abrir el conversor gratuito de PNG a SVG', path: '/' },
    sections: [
      { h: 'Antes de empezar: ¿tu PNG se puede vectorizar?', p: [
        'El arte plano vectoriza de maravilla: logos, iconos, dibujos, firmas y esquemas con pocos colores sólidos. Las fotos y los degradados suaves, en cambio, salen mal, porque un vector solo guarda zonas de color plano: el degradado de un cielo se convierte en franjas visibles. Si tu imagen es una foto y debe seguir pareciendo una foto, quédate con el PNG.',
        'Parte siempre de la versión más grande que tengas. Un logo de 2000 px le da al trazador bordes nítidos que seguir; el mismo logo a 200 px le obliga a adivinar dónde iban las curvas, y esa adivinanza se nota en forma de bultos. Si el PNG lleva un recuadro blanco alrededor del dibujo y existe una versión transparente, úsala: si no, el fondo también se trazará como una forma más.',
      ] },
      { h: 'Los cinco pasos', list: [
        'Suelta el PNG en el conversor (o pégalo con Ctrl+V). No se sube nada: el trazado se hace en tu navegador.',
        'Elige el ajuste predefinido según el dibujo: Logo para marcas planas, Ilustración para caricaturas, Línea para bocetos y firmas, Foto para arte fotográfico posterizado.',
        'Pon el número de colores que la imagen tiene de verdad. Un logo de dos colores trazado con 24 gana capas de ruido; una caricatura trazada con 4 pierde sus sombras.',
        'Mueve el suavizado hasta que las esquinas se vean bien: bajo mantiene las esquinas afiladas, alto redondea los escalones de píxel. Toca un control cada vez y mira la vista previa en vivo.',
        'Compara con zoom del 200–400% usando el tirador, revisa el número de nodos y el peso del archivo, y descarga el SVG o copia su código.',
      ] },
      { h: 'Ajustes según el tipo de imagen', p: [
        'Estos valores salen de los ajustes predefinidos del conversor. Úsalos como punto de partida y afina mirando la vista previa: el número correcto es aquel en el que los bordes dejan de temblar y los detalles pequeños sobreviven.',
      ], table: { cap: 'Ajustes iniciales recomendados según el tipo de PNG', cols: ['Tipo de PNG', 'Preajuste', 'Colores', 'Detalle', 'Suavizado', 'Quitar motas'], rows: [
        ['Logo', 'Logo', '4–8', '70%', '25–30%', '12 px²'],
        ['Icono', 'Logo', '3–6', '70%', '20%', '12 px²'],
        ['Ilustración plana', 'Ilustración', '12–20', '75%', '45%', '8 px²'],
        ['Línea / boceto', 'Línea (Mono)', '2 (tinta)', '85%', '35%', '4 px²'],
        ['Firma', 'Mono, umbral 160', '2 (tinta)', '85%', '55%', '3 px²'],
        ['Documento escaneado', 'Mono + Denoise 1.5', '2 (tinta)', '85%', '40%', '40 px²'],
        ['Fotografía', 'Foto', '32–48', '55%', '60%', '24 px²'],
      ] } },
      { h: 'Los cuatro errores que arruinan un trazado', list: [
        'Demasiados colores. Los bordes suavizados (antialiasing) esconden tonos intermedios; pedir 64 colores los convierte en halos alrededor de cada forma. Ajusta el número a la paleta real.',
        'Suavizarlo todo. Un suavizado alto derrite las esquinas afiladas del logo y los trazos finos de las letras. Un logo suele pedir 20–30%, no 80%.',
        'Ignorar las motas. El polvo, el ruido tipo JPEG y el grano del papel se vuelven cientos de rutas diminutas que inflan el archivo y atascan las máquinas de corte. Sube «Quitar motas» hasta que desaparezcan y para ahí: si te pasas, también se irán los puntos de las íes y los puntos finales.',
        'Trazar desde un original diminuto. Ampliar un favicon de 64 px no inventa detalle. Espera un resultado suave o redibuja la marca a mayor tamaño antes de trazar.',
      ] },
      { h: 'Revisa el resultado antes de descargar', p: [
        'Amplía y mira tres sitios: las esquinas (afiladas donde el original es afilado), las curvas (suaves, sin facetas) y los huecos (el interior de letras como la O, la A y la e debe quedar vacío, no relleno). Después echa un vistazo a las cifras: si un logo que solo necesita unos cientos de nodos muestra varios miles, está sobretrazado; baja el detalle o los colores y vuelve a trazar.',
        'Por último, abre el SVG descargado una vez en la herramienta que usarás de verdad: Figma, Illustrator, Inkscape, Cricut Design Space o tu web. Ahí es donde aparece un tamaño equivocado o un rectángulo de fondo escondido, no en la vista previa.',
      ] },
      { h: 'Cuándo no conviene convertir', p: [
        'Conserva el PNG para fotografías, capturas con texto pequeño e imágenes donde el degradado es el protagonista. Convierte cuando el arte es plano y necesitas agrandarlo, afilarlo, editarlo por colores o cortarlo con una máquina. Si no tienes claro qué formato pide tu proyecto, la comparativa PNG vs SVG de abajo resuelve la duda.',
      ] },
    ],
    faq: [
      ['¿Convertir un PNG a SVG mejora la calidad?', 'No añade detalle que nunca existió, pero elimina la pixelación: las formas trazadas escalan a cualquier tamaño sin desenfocarse. Un PNG grande y limpio da un SVG limpio; uno pequeño y borroso da uno suave pero simplificado.'],
      ['¿Por qué mi SVG pesa más que el PNG?', 'Las fotos y los degradados necesitan muchas formas, y eso puede superar a un PNG bien comprimido. Reduce colores, baja el detalle, sube «Quitar motas» o acepta que esa imagen debe seguir siendo PNG.'],
      ['¿El texto de mi PNG seguirá siendo editable?', 'No. Las letras se trazan como contornos: escalan perfecto, pero ya no son texto vivo. Si necesitas editarlo después, reescribe el texto importante en tu programa de diseño.'],
      ['¿Puedo convertir un PNG con fondo transparente?', 'Sí. Los píxeles transparentes nunca se convierten en formas, así que el SVG conserva su fondo transparente. Si el fondo es blanco, activa «Quitar fondo» en el conversor.'],
      ['¿Es gratis? ¿Se sube mi archivo?', 'El conversor es gratuito, sin registro y sin marca de agua, y el PNG se traza entero en tu navegador: el archivo nunca llega a un servidor.'],
    ],
    related: [
      ['PNG vs SVG: ¿qué formato necesitas?', '/compare/png-vs-svg/'],
      ['Conversor de logo a SVG', '/logo-to-svg-converter/'],
      ['Conversor de imagen transparente a SVG', '/transparent-image-to-svg-converter/'],
      ['Cómo reducir los nodos de un SVG', '/guides/how-to-reduce-svg-nodes/'],
    ],
  },
  compare: {
    title: 'PNG vs SVG: ¿cuál usar? La diferencia, con ejemplos',
    desc: '¿PNG o SVG? Descubre la diferencia entre PNG y SVG en calidad, peso y escalado, con ejemplos claros para elegir el formato correcto para tu logo o web.',
    h1: 'Diferencia entre PNG y SVG: ¿cuál te conviene?',
    lead: 'Ninguno de los dos es «mejor» en abstracto. El PNG guarda píxeles y es imbatible para fotografías; el SVG guarda formas y es imbatible para logos, iconos y todo lo que debe escalar. La elección depende de qué es la imagen y dónde va a vivir.',
    crumb: 'PNG vs SVG',
    cta: { label: 'Convertir un PNG a SVG gratis', path: '/' },
    sections: [
      { h: 'La diferencia en una frase', p: [
        'Un PNG es una cuadrícula de píxeles de colores con un tamaño fijo: si lo agrandas, los píxeles se estiran y se ve borroso. Un SVG es una lista de formas matemáticas —líneas, curvas y rellenos— que el navegador o la imprenta redibuja al tamaño que pidas, así que se ve nítido a 16 px y en una valla publicitaria con el mismo archivo.',
      ] },
      { h: 'Frente a frente', table: { cap: 'PNG y SVG comparados en lo que decide proyectos reales', cols: ['Característica', 'PNG (mapa de bits)', 'SVG (vectorial)'], rows: [
        ['Escalado', 'Se desenfoca o pixela al agrandarlo', 'Escala a cualquier tamaño sin pérdida'],
        ['Peso del archivo', 'Crece con los píxeles y el detalle', 'Crece con la complejidad; mínimo en arte plano'],
        ['Fotografías', 'Excelente: millones de colores, degradados suaves', 'Malo: los degradados se vuelven franjas planas'],
        ['Logos e iconos', 'Necesita una exportación por tamaño', 'Un solo archivo para todo, a menudo pocos KB'],
        ['Transparencia', 'Sí, canal alfa', 'Sí, el espacio vacío es transparente'],
        ['Edición', 'Editar píxeles en un editor raster', 'Editar formas y colores en Figma, Illustrator o Inkscape'],
        ['Estilos con CSS', 'No es posible', 'Posible si el SVG va incrustado en la página'],
        ['Animación', 'Solo como APNG o secuencia de fotogramas', 'Las formas se animan con CSS o JavaScript'],
        ['Máquinas de corte', 'La cuchilla no tiene ruta que seguir', 'Las rutas cerradas son justo lo que cortan Cricut y el láser'],
        ['Impresión y rótulos', 'Exige un original de alta resolución', 'Independiente de la resolución a cualquier tamaño'],
      ] } },
      { h: 'Cuándo gana el PNG', list: [
        'Fotografías y arte con aspecto fotográfico: degradados, sombras y textura.',
        'Capturas de pantalla e imágenes con texto pequeño que debe quedar exacto píxel a píxel.',
        'Donde el SVG no se acepta: muchas redes sociales, clientes de correo y programas antiguos siguen pidiendo PNG o JPG.',
        'Imágenes complejas cuyo trazado SVG pesaría más que el PNG de origen.',
      ] },
      { h: 'Cuándo gana el SVG', list: [
        'Logos, iconos, ilustraciones y esquemas: todo arte plano que aparece en varios tamaños.',
        'Páginas web: un archivo pequeño, nítido en pantallas retina y recoloreable con CSS.',
        'Impresión, rótulos, merchandising y bordado, donde el mismo diseño se produce en muchos tamaños.',
        'Corte y grabado: Cricut, Silhouette, láser y vinilo necesitan rutas vectoriales.',
      ] },
      { h: 'El mito del peso', p: [
        '«El SVG siempre pesa menos» solo es verdad con arte plano. Un logo sencillo puede pesar 3 KB en SVG y 80 KB como PNG grande. Traza una fotografía, en cambio, y el SVG puede llegar a megabytes de rutas diminutas mientras el PNG se queda en unos cientos de kilobytes. Lo que decide es la complejidad: las formas son baratas y los píxeles también; gana el formato del que tu imagen tenga menos.',
      ] },
      { h: 'Decisión rápida', list: [
        '¿Es una foto o está lleno de degradados? Quédate con PNG (o JPG/WebP).',
        '¿Es arte plano que usarás en más de un tamaño? SVG.',
        '¿Una máquina tiene que cortarlo o grabarlo? SVG, sin discusión.',
        '¿Solo tienes un PNG de un arte plano? Conviértelo: el trazado reconstruye las formas, y la guía de abajo muestra los ajustes para que salga limpio.',
      ] },
    ],
    faq: [
      ['¿El SVG tiene mejor calidad que el PNG?', 'En arte plano, en la práctica sí: nunca pixela. En fotografías, el PNG conserva un detalle que el trazado SVG aplana en franjas. La calidad depende de la imagen, no solo del formato.'],
      ['¿Puedo convertir un PNG en un SVG de verdad?', 'Sí, trazándolo: el conversor localiza cada zona de color y la redibuja como rutas vectoriales. Renombrar un archivo .png a .svg no funciona: los píxeles siguen dentro.'],
      ['¿Qué pesa menos, PNG o SVG?', 'Los logos e iconos planos suelen pesar mucho menos en SVG. Las fotos y las ilustraciones detalladas, menos en PNG. Compara ambos pesos antes de decidir.'],
      ['¿Los navegadores y móviles admiten SVG?', 'Todo navegador moderno muestra SVG y es el estándar para iconos y logos web. Algunas redes sociales y clientes de correo aún lo rechazan: exporta un PNG para esos casos.'],
      ['¿Mi logo debería ser PNG o SVG?', 'Guarda el original en SVG para escalar del favicon al rótulo, y exporta copias PNG en los tamaños que pida cada plataforma.'],
    ],
    related: [
      ['Cómo convertir PNG a SVG', '/guides/how-to-convert-png-to-svg/'],
      ['Conversor de mapa de bits a vector', '/raster-to-vector-converter/'],
      ['Conversor de SVG a PNG', '/svg-to-png-converter/'],
      ['Cómo reducir los nodos de un SVG', '/guides/how-to-reduce-svg-nodes/'],
    ],
  },
  nodes: {
    title: 'Cómo reducir los nodos de un SVG sin deformar el diseño',
    desc: '¿Tu SVG pesa demasiado o Cricut lo rechaza? Reduce nodos y rutas con estos ajustes seguros y comprueba que el diseño no se deforma al simplificarlo.',
    h1: 'Cómo reducir los nodos de un SVG sin romper la forma',
    lead: 'Cada punto de una ruta es un nodo. Un logo limpio necesita unos cientos; un trazado descuidado puede generar decenas de miles, y el archivo se vuelve lento de renderizar, penoso de editar y rechazado por el software de corte. Así bajas la cuenta sin riesgo.',
    crumb: 'Cómo reducir los nodos de un SVG',
    cta: { label: 'Abrir el optimizador de SVG', path: '/svg-optimizer/' },
    sections: [
      { h: 'Por qué importa el número de nodos', p: [
        'Los nodos son los puntos de ancla de los que se compone una ruta. El navegador debe calcularlos todos en cada renderizado, los editores se ralentizan al seleccionarlos y Cricut Design Space rechaza SVG con más de unas 5.000 rutas. El peso sigue la misma curva: cada nodo son números en el archivo, así que reducir los nodos a la mitad reduce más o menos a la mitad los datos de rutas.',
        'La meta no es el número más pequeño posible. Si quitas demasiados, las curvas se vuelven facetadas, las esquinas se redondean y los detalles finos colapsan. La meta es el mínimo de nodos que sigue viéndose idéntico al tamaño al que se usará el diseño.',
      ] },
      { h: 'Primero, localiza dónde están los nodos', p: [
        'Abre el archivo en un visor o editor de SVG y mira los totales: rutas, nodos y peso. Una sola ruta con 20.000 nodos apunta a un trazado con exceso de detalle. Cientos de rutas diminutas apuntan a ruido de motas. Decimales larguísimos por todas partes apuntan a precisión excesiva. Cada causa tiene su arreglo, así que diagnostica antes de optimizar.',
      ] },
      { h: 'Cinco formas de reducir nodos, en orden', list: [
        'Vuelve a trazar con menos colores y menos detalle. Es la palanca mayor en arte trazado: cada capa de color y cada paso de detalle añade rutas. Un logo trazado con 8 colores en vez de 32 suele perder la mayoría de sus nodos sin cambio visible.',
        'Sube «Quitar motas» y el suavizado al trazar. El polvo y los flecos del antialiasing se convierten en rutas diminutas; eliminarlos al trazar es más limpio que borrarlos después.',
        'Simplifica las rutas existentes. La simplificación de rutas (en Inkscape, Illustrator o un optimizador) quita los nodos que apenas alteran la curva. Trabaja sobre una copia y compara con zoom del 200%.',
        'Redondea la precisión numérica. Coordenadas como 123.456789 no aportan nada visible; dos decimales bastan para pantalla y casi toda impresión. Esto adelgaza el archivo sin quitar ni un nodo.',
        'Borra lo que nadie ve: capas ocultas, grupos vacíos, metadatos del editor y formas tapadas por completo por otras. Fusionar rutas con el mismo relleno también recorta lastre.',
      ] },
      { h: '¿Optimizador, compresor o minificador?', table: { cap: 'Qué hace cada herramienta de limpieza con tu SVG', cols: ['Herramienta', '¿Quita nodos?', '¿Redondea números?', 'Ideal para'], rows: [
        ['Optimizador SVG', 'Indirectamente, al limpiar', 'Sí, con seguridad', 'Limpieza diaria que deja el diseño idéntico'],
        ['Compresor SVG', 'Con agresividad, perdiendo precisión', 'Sí, a fondo', 'El archivo más pequeño posible para la web'],
        ['Minificador SVG', 'No', 'Opcional', 'Quitar espacios y comentarios sin pérdida'],
        ['Volver a trazar la imagen', 'Sí, en el origen', 'No aplica', 'Trazados con exceso de detalle desde el inicio'],
      ] } },
      { h: 'Comprueba que no lo has roto', p: [
        'Compara antes y después, lado a lado, al mayor tamaño al que se usará el diseño, y una vez más ampliando la curva más cerrada y la línea más fina. Revisa los huecos de las letras, las esquinas afiladas y cada punto donde dos formas se tocan. Si se va a cortar, confirma que las rutas siguen cerradas y que su número entra en el límite de tu máquina antes de gastar material.',
      ] },
    ],
    faq: [
      ['¿Cuántos nodos debería tener un SVG?', 'Un logo sencillo: unos cientos. Una ilustración detallada: unos miles. Decenas de miles suele significar que los ajustes de trazado eran demasiado detallados para ese diseño.'],
      ['¿Reducir nodos baja la calidad?', 'Solo cuando pasas el punto en el que los nodos eliminados daban forma a la curva. Bien hecho, el diseño se ve idéntico a tamaños normales; compara siempre ampliado antes de sobrescribir el original.'],
      ['¿Por qué Cricut rechaza mi SVG?', 'Design Space tiene un límite de rutas (unas 5.000) y sufre con archivos muy complejos. Vuelve a trazar con menos colores y más eliminación de motas, o simplifica las rutas, y súbelo de nuevo.'],
      ['¿Menos nodos significa siempre un archivo más ligero?', 'Casi siempre, porque cada nodo es texto de coordenadas en el archivo. Redondear la precisión lo adelgaza aún más sin tocar la forma.'],
      ['¿Puedo reducir nodos sin la imagen original?', 'Sí. La simplificación de rutas y el redondeo de precisión actúan sobre el propio SVG. Volver a trazar necesita la imagen de origen, pero suele dar el resultado más limpio.'],
    ],
    related: [
      ['Optimizador de SVG', '/svg-optimizer/'],
      ['Compresor de SVG', '/svg-compressor/'],
      ['Cómo convertir PNG a SVG', '/guides/how-to-convert-png-to-svg/'],
      ['PNG vs SVG', '/compare/png-vs-svg/'],
    ],
  },
};
