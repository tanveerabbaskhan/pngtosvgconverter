// fr content for text + stencil tools — flocage/pochoir-led, cm/mm, decimal commas.
// Only shipped features claimed. No font library, no editable-text export, no stencil
// bridges in the text tool, no multi-tone layers, no AI background removal, no HEIC.
// Sizes/counts are guidance, not measured stats.
module.exports = {
 "text-to-svg-converter": {
  "lead": "Texte en SVG pour votre machine de découpe : tapez votre lettrage, choisissez la police et la courbe, puis téléchargez-le en tracés purs, sans aucun élément de texte dans le fichier. La machine découpe exactement ce que vous voyez, même sur un ordinateur sans votre police.",
  "desc": "Texte en SVG pour flocage : tapez votre lettrage, chargez votre police, soudez les lettres, courbe en arc, SVG, DXF et PNG. Gratuit, sans envoi.",
  "def": "Un lettrage en SVG n'est prêt à découper que si les lettres sont des contours, pas du texte : sinon, le logiciel de découpe remplace la police manquante par une autre, au hasard. Ici, chaque lettre devient un tracé, la largeur finale se règle en centimètres et un rapport prévient si contre-formes et traits fins survivront à l'échenillage.",
  "how": [
   ["Tapez votre lettrage", "Plusieurs lignes si besoin. Choisissez un style parmi les polices de votre appareil ou chargez votre propre police TTF, OTF, WOFF ou WOFF2 : elle est lue localement, jamais envoyée.", "Multi-lignes · votre police", "pal"],
   ["Forme et alignement", "Réglez taille, espacement des lettres, interligne et alignement, courbez le lettrage en arc si le motif le demande et choisissez la couleur de remplissage pour l'aperçu.", "Arc · espacement", "vec"],
   ["Soudure ou contour", "Soudez les lettres qui se chevauchent en une seule ligne de découpe — les contre-formes du e ou du a sont conservées — ou générez la version creuse, contour seul. Le rapport montre tracés, nœuds, plus petit détail et contre-formes.", "Soudure · rapport préalable", "bars:Tracés|Nœuds|Contre-formes"],
   ["Téléchargez en taille réelle", "Saisissez la largeur finale en cm, mm ou pouces : elle est exacte dans le fichier. Export en SVG, en DXF pour Silhouette et laser, et en PNG pour l'aperçu.", "SVG · DXF · PNG", "file:SVG|Lettrage"]
  ],
  "why": ["Pourquoi créer le lettrage ici plutôt que dans le logiciel de découpe", [
   ["Aucune police remplacée", "Le fichier ne contient que des tracés, sans texte. Qui l'ouvre découpe vos lettres, pas la police de secours de son ordinateur."],
   ["L'échenillage vérifié avant", "Les alertes sous 1,6 mm de pièce et 0,8 mm de trait arrivent avant le téléchargement, quand le flex n'est pas encore gâché."],
   ["Votre police reste chez vous", "La police chargée est lue uniquement dans votre navigateur. Aucun envoi, aucun compte, aucun filigrane sur le fichier de découpe."]
  ]],
  "pdef": "Quatre étapes du lettrage tapé au fichier de découpe en taille réelle. L'étape qu'on saute presque toujours — vérifier contre-formes et traits fins avant de découper — est incluse.",
  "steps": [
   ["Tapez et choisissez la police", "Saisissez votre texte, sur plusieurs lignes si besoin. Prenez un style des polices de votre appareil ou chargez votre police en TTF, OTF, WOFF ou WOFF2.", "La liste dépend de votre appareil : une police achetée se charge mieux en fichier."],
   ["Espaces, arc et couleur", "Affinez taille, espacement, interligne et alignement. Pour mugs et couronnes, courbez en arc ; choisissez le remplissage selon le flex visé.", "En écriture manuscrite, réduisez un peu l'espacement pour que les lettres se touchent et se soudent."],
   ["Soudure, contour, rapport", "Soudez les chevauchements pour éviter les lignes internes, ou activez le contour creux. Lisez ensuite tracés, nœuds, plus petit détail et nombre de contre-formes.", "Les alertes sous 1,6 mm et 0,8 mm sont indicatives pour le flex courant : découper plus grand règle presque tout."],
   ["Largeur et téléchargement", "Indiquez la largeur finale en cm, mm ou pouces et téléchargez en SVG, DXF ou PNG. La largeur est exacte dans le fichier, sans retouche ensuite.", "DXF pour Silhouette Studio Basic, SVG pour Cricut et laser."]
  ],
  "cdef": "Le rapport juge le lettrage à la largeur réellement découpée : une contre-forme propre à 25 cm peut se boucher à 8 cm sur un mug. Les seuils ci-dessous sont indicatifs pour le flex et le vinyle courants, pas des limites dures.",
  "table": {
   "cap": "Alertes du rapport et quoi en faire (indicatif, en taille finale)",
   "cols": ["Alerte", "Déclenchée quand", "Solution habituelle"],
   "rows": [
    ["Pièces minuscules", "Une pièce fait moins de 1,6 mm, comme le point du i", "Découper plus grand ou choisir une police plus grasse"],
    ["Traits fins", "Un trait fait moins de 0,8 mm, comme un délié", "Prendre une graisse plus forte ou augmenter la largeur"],
    ["Petites contre-formes", "Les intérieurs de e, a ou o deviennent très étroits", "Découper plus grand ou choisir des contre-formes ouvertes"],
    ["Chevauchements non soudés", "Les lettres se touchent, les lignes internes seraient découpées", "Activer la soudure pour ne découper que le contour extérieur"],
    ["Licence à vérifier", "Votre police n'autorise peut-être pas l'usage commercial", "Vérifier sa licence : l'outil ne peut pas l'accorder"]
   ]
  },
  "bars": {
   "title": "Largeurs finales courantes pour un lettrage",
   "cap": "Indicatif, d'après la pratique courante, pas une norme : c'est la surface à presser ou coller qui décide — mesurez-la et saisissez la largeur exacte.",
   "rows": [["Mug ou verre", 8], ["Tote bag", 20], ["Poitrine de t-shirt", 25], ["Dos de sweat", 30], ["Banderole ou pancarte", 60]],
   "max": 60,
   "unit": "cm"
  },
  "sections": [
   {
    "h": "Des tracés, pas du texte : le piège de la police remplacée",
    "p": [
     "Le fichier était parfait à la maison, et dans le logiciel de la cliente apparaît soudain une tout autre police. La cause est presque toujours la même : le SVG contenait encore du texte, et là où la police manque, elle est remplacée en silence. Sur un motif vendu, ce n'est pas un détail, c'est une réclamation.",
     "Ici, chaque lettre devient un contour ; il ne reste aucun élément de texte, et il en va de même pour le DXF et le PNG. Le prix, en toute honnêteté : le texte ne se réédite plus dans le fichier. Changer un mot, c'est régénérer le lettrage ici — une minute contre la certitude de ne plus jamais voir une police étrangère dans votre motif."
    ]
   },
   {
    "h": "Chargez votre police sans la confier à personne",
    "p": [
     "Les styles proposés viennent des polices de votre appareil : pas une immense bibliothèque, simplement ce qui est déjà installé. Pour le reste, chargez votre fichier de police — TTF, OTF, WOFF ou WOFF2 — lu dans le navigateur et envoyé nulle part. Votre écriture achetée pour la boutique reste sur votre ordinateur.",
     "Deux choses restent de votre ressort. La licence d'abord : vendre des fichiers ou des t-shirts pressés dépend d'elle, et cet outil ne peut ni la vérifier ni l'accorder. La graisse ensuite : les déliés fins sont élégants à l'écran et cassent à l'échenillage. Le rapport alerte sous 0,8 mm en taille finale ; écoutez-le avant de charger le tapis."
    ]
   },
   {
    "h": "Souder les lettres : quand la manuscrite se touche",
    "p": [
     "Les polices manuscrites vivent de lettres enchaînées. Sans soudure, la machine découpe chaque chevauchement en ligne interne : il reste des fentes qui s'ouvrent au pressage ou accrochent à l'échenillage. La soudure fusionne les chevauchements en un seul contour extérieur, en conservant les contre-formes : l'intérieur du e, du a et du o n'est pas rempli.",
     "À côté, le contour creux ne garde que la bande du profil, très demandé en grands mots sur sweat, où une surface pleine serait rigide. Cette bande s'échenille aussi et passe vite sous 0,8 mm en petite largeur ; d'où l'alerte. Si vous avez une image plutôt qu'un lettrage, sa place est le <a href='/'>convertisseur principal PNG en SVG</a>."
    ]
   },
   {
    "h": "L'arc pour mugs, couronnes et enseignes rondes",
    "p": [
     "Un lettrage en arc — courbé sur une couronne ou sous un motif — c'est la moitié d'une boutique de flocage. Ici, un réglage courbe la ligne, sans tourner lettre par lettre ; espacement et interligne restent ajustables et les lignes multiples se courbent ensemble.",
     "Limite honnête : c'est un arc ouvert, pas un cercle fermé ; entourer une enseigne ronde demande un autre outil. Et avec les écritures liées comme l'arabe ou l'ourdou, la ligne droite conserve les liaisons, mais l'arc peut les rompre : vérifiez l'aperçu avant de découper."
    ]
   },
   {
    "h": "Taille réelle en centimètres : mesurer, saisir, découper",
    "p": [
     "La largeur finale se saisit en cm, mm ou pouces et reste exacte dans le fichier. Cela semble évident, ça ne l'est pas : beaucoup de lettrages arrivent en pixels et s'étirent dans le logiciel, où 25 cm deviennent 24,3 sans que personne le remarque. Ici, on mesure une fois, on saisit, on importe juste.",
     "La taille décide aussi de l'échenillage, d'où un rapport en taille finale : tracés, nœuds, plus petit détail et contre-formes, alertes sous 1,6 mm et 0,8 mm. Un point de i de 1,2 mm est un choix, pas une interdiction. Les tailles pour Cricut sont dans <a href='/png-to-svg-for-cricut/'>PNG en SVG pour Cricut</a>."
    ]
   },
   {
    "h": "Problèmes fréquents du lettrage",
    "p": ["Presque tous les défauts sont un réglage, pas la police :"],
    "list": [
     "Fentes ou lignes internes dans les lettres : les chevauchements ont été découpés. Activez la soudure et retéléchargez ; seul le contour extérieur subsiste.",
     "Contre-formes bouchées à l'échenillage : le lettrage est trop petit pour cette police. Augmentez la largeur ou choisissez des intérieurs plus ouverts ; le rapport les compte.",
     "La police ne ressemble pas à celle attendue : les styles viennent de votre appareil. Chargez la vôtre en TTF, OTF, WOFF ou WOFF2 ; elle est lue en local.",
     "Lettres arabes ou ourdoues séparées dans l'arc : gardez la ligne droite, où les liaisons tiennent, et vérifiez toujours l'aperçu en arc.",
     "Lettrage trop étroit ou trop large : espacement et interligne ont leurs réglages. Réglez d'abord les distances, saisissez ensuite la largeur finale.",
     "Il manque une version pochoir avec ponts : elle n'existe pas ici. Pour un pochoir prêt à bomber depuis une image, voyez le <a href='/image-to-stencil-generator/'>générateur de pochoirs</a>."
    ]
   },
   {
    "h": "Privé par conception, et la place des autres outils",
    "p": [
     "Tout se passe dans votre navigateur : texte, police et export ne quittent pas votre ordinateur, sans compte ni filigrane. L'outil est gratuit, avec des limites dites clairement : pas d'immense bibliothèque, pas de texte éditable dans le fichier, pas de ponts de pochoir.",
     "Pour plusieurs couleurs, un flex par couche, voyez l'<a href='/layered-svg-maker/'>outil de couches de couleur</a>. Une image se vectorise dans le <a href='/'>convertisseur principal</a> et un pochoir pour bombe ou tatouage sort du <a href='/image-to-stencil-generator/'>générateur de pochoirs</a>. Le lettrage, ici."
    ]
   }
  ],
  "faq": [
   ["Le SVG garde-t-il un texte modifiable ?", "Non, et c'est voulu. Chaque lettre devient un tracé, sans aucun élément de texte : aucun logiciel ne peut remplacer une police manquante. Changer un mot, c'est régénérer le lettrage ici."],
   ["Puis-je utiliser ma propre police ?", "Oui. Chargez un fichier TTF, OTF, WOFF ou WOFF2 ; il est lu dans votre navigateur, jamais envoyé. Sans fichier, les styles viennent des polices de votre appareil : pas de grande bibliothèque."],
   ["Puis-je l'utiliser commercialement ?", "C'est la licence de votre police qui décide, pas cet outil. Avant de vendre fichiers ou vêtements pressés, vérifiez qu'elle l'autorise. L'outil ne peut accorder aucun droit."],
   ["Que fait exactement la soudure ?", "Elle fusionne les lettres qui se chevauchent en un seul contour extérieur, pour que la machine ne découpe pas de lignes internes. Les contre-formes — l'intérieur de e, a, o — sont conservées."],
   ["Puis-je faire un texte en cercle fermé ?", "Non. Il y a un arc ouvert vers le haut ou le bas, comme sur les mugs et couronnes. Entourer une enseigne ronde complète demande un autre outil."],
   ["Pourquoi les alertes à 1,6 mm et 0,8 mm ?", "Ce sont des repères indicatifs pour flex et vinyle courants en taille finale : plus fin, ça casse ou accroche à l'échenillage. Des alertes, pas des interdictions ; découper plus grand règle presque tout."],
   ["L'arabe ou l'ourdou fonctionnent-ils ?", "En ligne droite, la forme liée des lettres est conservée telle que votre navigateur la compose. L'arc peut rompre les liaisons : vérifiez l'aperçu avant de découper."]
  ]
 },
 "image-to-stencil-generator": {
  "lead": "Image en pochoir : transformez une photo ou un motif en pochoir d'une seule couleur, avec des ponts pour que les îlots — comme l'intérieur d'un O — ne tombent pas à la découpe. En SVG et DXF pour la machine, ou en PDF en tuiles à imprimer et découper à la main.",
  "desc": "Pochoir depuis une image : îlots détectés, ponts automatiques, SVG, DXF et PDF imprimable en taille réelle. Gratuit, sans aucun envoi.",
  "def": "Un pochoir échoue rarement à cause du motif ; il échoue à cause des îlots : des pièces entourées par la zone découpée qui, sans attache, tombent — l'intérieur d'un O, un œil, le point sur le i. Ici, les îlots sont détectés, pontés à la largeur choisie et comptés avant et après.",
  "how": [
   ["Déposez votre image", "Chargez la photo ou le motif et passez-le en noir et blanc net avec seuil, contraste, inversion, nettoyage des taches et lissage. Une lumière forte et un fond calme aident plus que tout réglage.", "Seuil · contraste · inversion", "pal"],
   ["Choisissez le mode", "Les préréglages tatouage, bombe et loisirs créatifs partent de valeurs différentes de détail et de largeur de pont ; ensuite, chaque réglage reste manuel.", "Tatouage · bombe · loisirs", "vec"],
   ["Vérifiez îlots et ponts", "La détection compte les îlots avant et après les ponts automatiques. Réglez la largeur des ponts en mm ou coupez-les ; le rapport alerte sur ponts fins et détails minuscules.", "Îlots avant/après · ponts en mm", "bars:Îlots|Ponts|Détail"],
   ["Téléchargez en taille réelle", "Saisissez la largeur finale en cm, mm ou pouces et téléchargez en SVG, DXF ou PNG, ou en PDF en tuiles A4 ou Letter avec recouvrement, repères et barre de contrôle de 50 mm.", "SVG · DXF · PDF imprimable", "file:SVG|Pochoir"]
  ],
  "why": ["Pourquoi faire le pochoir ici plutôt qu'à l'œil", [
   ["Les îlots ne tombent pas", "Les ponts automatiques relient les pièces enfermées au reste du pochoir, comptées avant et après, pas devinées."],
   ["Grand format sans machine", "Le PDF en tuiles répartit le pochoir en taille réelle sur des feuilles A4 ou Letter, avec recouvrement et repères pour l'assembler aligné."],
   ["Votre image reste chez vous", "La conversion se fait dans votre navigateur : aucun envoi, aucun compte, aucun filigrane, même sur un projet de tatouage."]
  ]],
  "pdef": "Quatre étapes de l'image au pochoir prêt à bomber ou à découper. L'étape la plus longue à la main — trouver chaque îlot et le ponter — est incluse.",
  "steps": [
   ["Chargez et passez en noir et blanc", "Déposez le motif, réglez seuil et contraste jusqu'à le lire nettement. Inversez si le pochoir doit peindre à l'envers ; nettoyez les taches et lissez les bords en escalier.", "Une photo en lumière forte sur fond calme bat tous les réglages."],
   ["Le mode comme point de départ", "Choisissez tatouage, bombe ou loisirs créatifs : chacun démarre avec un détail et une largeur de pont sensés. Affinez ensuite selon votre matériau.", "Pour la bombe, moins de détail et des ponts plus larges que pour le tatouage."],
   ["Comptez les îlots, placez les ponts", "Lisez le compteur : îlots avant et après. Réglez la largeur des ponts en mm selon matériau et taille, ou coupez-les si le motif n'en a pas besoin. Écoutez les alertes de ponts fins.", "Un pont qui tient dans du carton peut casser dans un film fin : choisissez selon le matériau."],
   ["Largeur et téléchargement", "Indiquez la largeur finale en cm, mm ou pouces. SVG ou DXF pour machine et laser, PNG en aperçu, ou le PDF en tuiles à imprimer, assembler et découper.", "Sur le PDF, mesurez d'abord la barre de 50 mm : si elle fait 50, tout est à l'échelle."]
  ],
  "cdef": "Le rapport juge le pochoir à la largeur réellement découpée : un pont de 2 mm tient dans du carton et peut casser dans un film fin, et un détail net à 40 cm se bouche à 12 cm. Les seuils sont indicatifs pour les matériaux courants, pas des limites dures.",
  "table": {
   "cap": "Alertes du rapport et quoi en faire (indicatif, en taille finale)",
   "cols": ["Alerte", "Déclenchée quand", "Solution habituelle"],
   "rows": [
    ["Îlots sans pont", "Des pièces enfermées ne sont reliées à rien", "Activer les ponts automatiques ou élargir les ponts"],
    ["Ponts fins", "Un pont est très étroit pour le matériau et la taille", "Augmenter la largeur en mm ou découper plus grand"],
    ["Détails minuscules", "Le plus petit détail est très fin en taille finale", "Ajuster le seuil, lisser davantage ou travailler plus grand"],
    ["Photo plate", "Peu de contraste, fond chargé, le motif se délite", "Lumière plus forte, fond calme, puis re-régler le contraste"],
    ["Échelle du PDF fausse", "La barre de contrôle ne mesure pas 50 mm", "Imprimer à 100 pour cent, pas en Ajuster, et recommencer"]
   ]
  },
  "bars": {
   "title": "Largeurs finales courantes pour un pochoir",
   "cap": "Indicatif, d'après la pratique courante, pas une norme : c'est la surface qui décide — bras, sac, mur — mesurez-la et saisissez la largeur exacte.",
   "rows": [["Pochoir de tatouage", 10], ["Sac ou t-shirt", 20], ["Coussin ou pancarte", 30], ["Petit tableau mural", 45], ["Grand motif mural", 80]],
   "max": 80,
   "unit": "cm"
  },
  "sections": [
   {
    "h": "Îlots et ponts : ce qui manque quand il est trop tard",
    "p": [
     "Tout pochoir est une feuille percée, et certains trous entourent entièrement un morceau de feuille : un îlot, comme l'intérieur d'un O ou le reflet d'un œil. Sans attache, il tombe à la découpe et l'on peint là une tache au lieu d'une forme. À la main, on en oublie toujours un.",
     "Ici, la détection compte les îlots avant et après les ponts automatiques. Un pont est une bande de matière qui relie l'îlot au reste ; sa largeur se règle en mm selon carton ou film, et peut se couper si vous préférez les placer vous-même. Le rapport ajoute le plus petit détail et l'alerte de ponts fins."
    ]
   },
   {
    "h": "De la photo au pochoir : la lumière bat les réglages",
    "p": [
     "Aucune IA ne détoure votre photo ici : pas de suppression de fond ni de couches de tons, juste un noir et blanc honnête au seuil et au contraste. Cela marche très bien si la photo coopère — lumière forte et latérale, fond calme, ombres nettes — et se délite en taches sinon.",
     "L'ordre qui marche : contraste jusqu'à séparer lumières et ombres, seuil jusqu'à tenir le motif, nettoyage contre le bruit JPEG, lissage contre les bords en escalier. Inverser change ce qui se peint ; sur motif sombre, c'est souvent le clic décisif. Le HEIC s'exporte d'abord en JPG ou PNG."
    ]
   },
   {
    "h": "Tatouage, bombe, loisirs : trois modes, trois équilibres",
    "p": [
     "Les modes sont des points de départ : tatouage démarre plus fin, ponts étroits, car il se transfère sur la peau sans peindre à travers ; bombe démarre plus grossier, ponts larges, car la peinture s'infiltre sous les bords fins ; loisirs créatifs reste entre les deux, pour papier et tissu.",
     "Ensuite tout reste manuel ; c'est le matériau qui décide : des ponts de 2 mm tiennent dans un film à pochoir et gondolent dans du papier fin. En cas de doute, peignez un essai en taille finale sur une chute : cinq minutes qui sauvent un mur. Pour la couleur par couches, l'<a href='/layered-svg-maker/'>outil de couches</a>."
    ]
   },
   {
    "h": "Grand pochoir, petite imprimante : le PDF en tuiles",
    "p": [
     "Tout pochoir n'exige pas de machine. Le PDF répartit le motif en taille finale sur des feuilles A4 ou Letter, avec recouvrement, repères d'alignement, étiquette par page et barre de contrôle de 50 mm. Imprimer, assembler, découper : un pochoir mural de 80 cm sort d'une imprimante ordinaire.",
     "Deux gestes décident de l'échelle : imprimer à 100 pour cent ou Taille réelle, jamais Ajuster, et mesurer la barre à la règle — 50 mm, et tout est juste. Le recouvrement donne la surface de collage sans perdre de lignes : coupez le bord blanc au repère et posez la feuille sur la suivante."
    ]
   },
   {
    "h": "Taille réelle en centimètres, et les fichiers qui sortent",
    "p": [
     "La largeur finale se saisit en cm, mm ou pouces et reste exacte dans le SVG, le DXF et le PDF. Pour un pochoir, cela compte plus qu'ailleurs : un tatouage sorti 2 cm trop grand n'est pas un brouillon, c'est un autre tatouage. Mesurez l'endroit et saisissez la mesure, sans étirer ensuite.",
     "Le SVG va à Cricut et au laser, le DXF à Silhouette Studio Basic, le PNG sert d'aperçu. Pour Silhouette depuis des images, le <a href='/png-to-dxf-converter/'>convertisseur PNG en DXF</a> aide. Et le rapport, en taille finale, dit si le plus petit détail peint encore ou se bouche déjà."
    ]
   },
   {
    "h": "Problèmes fréquents du pochoir",
    "p": ["Presque tous les défauts sont lumière, seuil ou largeur de pont :"],
    "list": [
     "Des morceaux tombent à la découpe : ce sont des îlots sans attache. Activez les ponts automatiques et comparez le compteur avant et après.",
     "Le motif se délite en taches : peu de contraste ou fond chargé. Nouvelle photo en lumière forte sur fond calme, puis re-réglez seuil et nettoyage.",
     "Les ponts cassent dans le matériau : élargissez en mm ou prenez plus rigide. L'alerte est indicative ; votre matériau a le dernier mot.",
     "La peinture s'infiltre sous les bords : plaquez le pochoir, voilez de loin au lieu d'inonder, simplifiez le détail fin en petite taille.",
     "Le PDF sort trop petit : Ajuster était coché au lieu de 100 pour cent. Mesurez la barre, corrigez, réimprimez.",
     "Il manque couleur ou gris : ce pochoir est d'une seule couche, exprès. Les tons vont à l'<a href='/layered-svg-maker/'>outil de couches</a>, un lettrage au <a href='/text-to-svg-converter/'>convertisseur texte en SVG</a>."
    ]
   },
   {
    "h": "Privé par conception, et la place des autres outils",
    "p": [
     "Tout se passe dans votre navigateur : l'image n'est jamais envoyée, sans compte ni filigrane sur aucun fichier. L'outil est gratuit, limites dites clairement : une couche au lieu de plusieurs tons, le seuil au lieu du détourage IA, pas de HEIC.",
     "Un lettrage en pochoir commence mieux en texte, dans le <a href='/text-to-svg-converter/'>convertisseur texte en SVG</a>. Vectoriser simplement va au <a href='/'>convertisseur principal</a>, la couleur par couches à l'<a href='/layered-svg-maker/'>outil de couches</a>. Le pochoir à ponts, ici."
    ]
   }
  ],
  "faq": [
   ["Qu'est-ce qu'un îlot, et à quoi servent les ponts ?", "Un îlot est un morceau de matière entièrement entouré par la zone découpée, comme l'intérieur d'un O. Sans pont — une bande qui le relie au reste — il tombe. L'outil détecte les îlots et place les ponts automatiquement ; la largeur se règle en mm."],
   ["Puis-je couper les ponts ?", "Oui, complètement : si votre motif n'a pas d'îlots, ou si vous préférez les placer dans votre logiciel de découpe. Le compteur avant et après montre ce qu'aurait fait l'automatique."],
   ["Cela marche-t-il sans machine de découpe ?", "Oui. Le PDF en tuiles répartit le pochoir en taille finale sur A4 ou Letter, avec recouvrement, repères et étiquette par page. Imprimer, assembler, découper. La barre de 50 mm confirme l'échelle."],
   ["Quelles images marchent le mieux ?", "Motifs en lumière forte, contraste net, fond calme. Pas de suppression de fond par IA : seuil et contraste séparent motif et fond, donc une bonne photo aide plus que tout réglage. Le HEIC ne se lit pas ; exportez-le en JPG ou PNG."],
   ["Quelle différence entre tatouage, bombe et loisirs ?", "Des points de départ de détail et de largeur de pont : tatouage plus fin, bombe plus grossière à ponts larges, loisirs entre les deux. Ensuite, chaque réglage reste manuel."],
   ["Existe-t-il des pochoirs multi-couleurs ou multi-tons ?", "Non : celui-ci est d'une seule couche et d'une seule couleur, exprès. Pour une couche par flex, utilisez l'outil de couches."],
   ["Mon image est-elle envoyée quelque part ?", "Non. La conversion se fait entièrement dans votre navigateur, sans compte ni filigrane. SVG, DXF, PNG et PDF naissent sur votre ordinateur."]
  ]
 }
};
