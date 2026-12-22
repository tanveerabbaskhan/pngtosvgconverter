// fr content for bulk PNG to SVG — boutique Etsy et flocage en série, cm/mm, virgules décimales.
module.exports={
 "bulk-png-to-svg": {
  "lead": "Déposez toutes les images d'une commande d'un coup et convertissez-les avec un seul réglage partagé. Lisez le rapport de contrôle fichier par fichier avant de télécharger, puis récupérez un ZIP avec un dossier par motif : SVG plat, SVG en couches, DXF et chaque couche séparée.",
  "desc": "PNG en SVG en lot gratuit : plusieurs images d'un coup, réglage partagé, rapport de contrôle par fichier et ZIP par motif. Sans envoi.",
  "def": "Convertir en lot, c'est appliquer la même règle à toute une série : nombre de couleurs, lissage, suppression des petits points, couches superposées ou évidées et largeur finale identique pour chaque motif. Pour une boutique Etsy qui floque des prénoms sur des tote bags ou découpe des stickers en série, ouvrir chaque fichier un par un est la partie la plus lente du travail. Ici, les images arrivent ensemble, le rapport de contrôle s'affiche avant le téléchargement, et un seul ZIP repart.",
  "how": [
   ["Déposez toute la série","PNG, JPG, WebP, GIF, BMP et AVIF en une seule sélection ou par glisser-déposer. Un fichier SVG glissé dans le lot est écarté avec la raison affichée, sans bloquer le reste.","PNG · JPG · WebP · GIF · BMP · AVIF","pal"],
   ["Un réglage pour tout le lot","Couleurs de 2 à 12, lissage des contours, suppression des petits points, superposé ou évidé, fond retiré et repères d'alignement : le même réglage s'applique à chaque motif.","2–12 couleurs · superposé · évidé","compare:Superposé|Évidé"],
   ["Contrôlez chaque fichier","Avant le téléchargement, un tableau donne pour chaque motif le statut, les couches, les tracés, les nœuds, le plus petit élément en mm et les alertes. Les fichiers écartés ou en échec y figurent avec leur raison.","Rapport de contrôle · mesures en mm","wire"],
   ["Un ZIP, un dossier par motif","Dans le ZIP, chaque motif a son dossier : SVG plat, SVG en couches, DXF et SVG/DXF par couche. Les noms d'origine sont conservés.","ZIP · SVG · DXF","file:SVG|lot"]
  ],
  "why": ["Pourquoi ne plus ouvrir les fichiers un par un",[
   ["Le temps gagné là où il se perd","Douze prénoms à floquer ou trente stickers de boutique : le réglage se décide une fois, les fichiers de découpe sortent ensemble."],
   ["Les ratés visibles avant la découpe","Le motif trop fin ou trop chargé apparaît dans le rapport avant de gaspiller du flex ou du vinyle."],
   ["Les visuels clients restent chez vous","Tout se passe dans le navigateur : aucun envoi, aucun compte, aucun filigrane. Le fichier du client ne quitte pas votre machine."]
  ]],
  "pdef": "Quatre étapes : déposer les images, régler une fois, lire le rapport, prendre le ZIP. L'étape du rapport est celle qui compte le plus, car c'est elle qui dit quel motif se découpera proprement et lequel corriger d'abord.",
  "steps": [
   ["Sélectionnez ou déposez les images","Mettez toute la commande d'un coup. Pour un premier essai, lancez le lot d'exemple de trois motifs et regardez comment le rapport et le ZIP se présentent.","Regroupez les motifs du même type : tous les prénoms ensemble, tous les logos ensemble."],
   ["Réglez une fois pour le lot","Couleurs, lissage, petits points, superposé ou évidé, fond retiré, repères d'alignement, puis une seule largeur finale en cm, mm ou pouces pour tous les motifs.","En flocage, restez sobre en couleurs : chaque couleur en plus, c'est une presse de plus par pièce."],
   ["Lisez le rapport de contrôle","Statut, couches, tracés, nœuds et plus petit élément, ligne par ligne. Corrigez le fichier en alerte à part, ou retirez-le du lot et relancez.","Sous 1,6 mm, un élément se décolle mal à l'échenillage ; sous 0,8 mm, un trait casse presque toujours."],
   ["Téléchargez le ZIP","Un dossier par motif, au nom du fichier d'origine. Deux fichiers du même nom : le second reçoit -2, et le changement est noté dans _report.txt à l'intérieur du ZIP.","Gardez les noms d'origine parlants, par exemple le prénom du client, pour retrouver chaque pièce."],
  ],
  "cdef": "Le lot entier partage une seule largeur finale, donc choisissez-la selon le support : un prénom sur tote bag et un sticker de remerciement n'ont pas la même taille. Les valeurs ci-dessous sont des repères, à confronter à votre tapis et à votre matière.",
  "table": {
   "cap": "Largeur partagée et couleurs selon la commande — repères",
   "cols": ["Commande","Largeur partagée, exemple","Couleurs","À surveiller"],
   "rows": [
    ["Prénoms floqués sur tote bag","18–22 cm","1–2","Le prénom le plus long donne la hauteur la plus faible : contrôlez-le en premier"],
    ["T-shirts d'équipe, logo poitrine","9–11 cm","2–3","En flex, trop de couches superposées raidissent le tissu"],
    ["Stickers de boutique","4–6 cm","2–5","Les petits textes déclenchent vite l'alerte à 1,6 mm"],
    ["Cartes de remerciement découpées","6–8 cm","1–3","Le carton aime le superposé, qui donne de la profondeur"],
    ["Étiquettes de bocaux et pots","4–5 cm","1–2","Traits fins sous 0,8 mm : épaississez avant de relancer"]
   ]
  },
  "bars": {
   "title": "Couleurs habituelles selon le produit",
   "cap": "Repères, pas des mesures : la plupart des motifs de boutique restent loin du maximum de 12 couleurs, et chaque couleur ajoutée coûte une découpe et un échenillage de plus sur toute la série.",
   "rows": [["Prénom en flex",1],["Logo de tote bag",2],["Sticker de boutique",3],["Motif t-shirt",4],["Illustration détaillée",7]],
   "max": 12,
   "unit": "couleurs"
  },
  "sections": [
   {
    "h": "Boutique Etsy : la série du week-end sans y passer la soirée",
    "p": [
     "Une petite boutique ne vend presque jamais un motif unique. Le week-end apporte quinze stickers aux prénoms différents, huit cartes de remerciement au même logo et une commande de tote bags pour un enterrement de vie de jeune fille. Le travail rentable, c'est la découpe et l'emballage ; le travail perdu, c'est rouvrir chaque image pour remettre les mêmes couleurs, la même largeur et le même mode de couches.",
     "Le lot inverse la logique : le réglage se fait une fois, la série entière se convertit, et le rapport signale le seul prénom trop fin avant que le flex ne soit sur le tapis. Si un motif mérite un examen couche par couche, ouvrez-le à part dans le <a href='/layered-svg-maker/'>créateur de SVG en couches</a> et laissez le reste de la série avancer ici."
    ]
   },
   {
    "h": "Flocage en série : prénoms, numéros et logos d'équipe",
    "p": [
     "Le flocage vit de répétitions : vingt prénoms dans la même police, douze numéros de maillot, le même logo en trois tailles de commande. Une largeur finale partagée garantit que « Alexandre » et « Léa » occupent la même place sur le textile, seule la hauteur change selon la longueur du mot. C'est exactement ce qu'un client attend quand il compare les pièces côte à côte.",
     "Pour le flex thermocollant, le superposé reste le choix habituel, en gardant le nombre de couches bas pour que le vêtement reste souple. Les repères d'alignement aident quand le même motif se presse vingt fois : chaque couche se place au même endroit, sans mesurer à l'œil à chaque pièce."
    ]
   },
   {
    "h": "Un réglage partagé : ce que cela veut dire, et sa limite",
    "p": [
     "Ici, le réglage appartient au lot, pas à chaque fichier : couleurs de 2 à 12, lissage, suppression des petits points, superposé ou évidé, fond retiré, repères d'alignement et largeur finale s'appliquent à tous les motifs de la même façon. C'est voulu. Dans une série de boutique, la régularité est le produit, et une seule décision prépare des dizaines de fichiers.",
     "En pratique, triez donc le lot par type de travail. Des prénoms en une couleur et une illustration en huit couleurs dans le même lot donnent soit des prénoms pleins de couleurs inutiles, soit une illustration aplatie. Deux lots séparés prennent deux minutes et le rapport reste lisible. Le motif unique qui exige son propre réglage passe par le <a href='/'>convertisseur simple de la page d'accueil</a>."
    ]
   },
   {
    "h": "Le rapport de contrôle avant téléchargement",
    "p": [
     "Après conversion et avant le ZIP, chaque fichier a sa ligne : statut, nombre de couches, tracés, nœuds, taille du plus petit élément en mm et alertes éventuelles. C'est là que les mauvaises découpes se voient encore à temps. Sur trente stickers, un seul prénom trop fin ne demande de corriger que ce fichier-là, pas de refaire la série.",
     "Les alertes à connaître : élément plus petit que 1,6 mm, trait plus fin que 0,8 mm, plus de 5 000 tracés, tracé ouvert, tracé en double. Un fichier écarté ou en échec apparaît aussi, avec sa raison — un SVG, par exemple, est écarté parce que cet outil convertit des images, pas des SVG déjà faits."
    ],
    "list": [
     "Plus petit que 1,6 mm : élargissez la largeur finale ou retirez le détail fin du motif.",
     "Trait sous 0,8 mm : épaississez-le, il cassera à l'échenillage, surtout en flex.",
     "Plus de 5 000 tracés : baissez les couleurs ou augmentez le lissage, certains logiciels rament au-delà.",
     "Tracé ouvert : la forme n'est pas fermée, refermez-la dans l'image d'origine.",
     "Tracé en double : la machine découpera deux fois au même endroit, nettoyez le fichier source."
    ]
   },
   {
    "h": "Dans le ZIP : un dossier par motif, rien à retrier",
    "p": [
     "Le ZIP s'ouvre sur un dossier par motif, nommé comme le fichier d'origine. Le prénom du client reste le nom du dossier, donc le rapprochement avec la commande se fait sans ouvrir chaque fichier. Deux fichiers portant le même nom ne s'écrasent pas : le second devient -2, et _report.txt dans le ZIP note ce qui a été renommé et résume le lot.",
     "Chaque dossier contient le SVG plat avec toutes les couleurs, le SVG en couches séparées par couleur de matière, un DXF pour les logiciels qui n'ouvrent pas le SVG, et le SVG comme le DXF de chaque couche prise à part. Pour les étapes d'envoi vers la machine, voyez <a href='/png-to-svg-for-cricut/'>PNG en SVG pour Cricut</a> ; si seul le DXF vous sert, le <a href='/png-to-dxf-converter/'>convertisseur PNG en DXF</a> va droit au but."
    ]
   },
   {
    "h": "Formats acceptés, fichiers écartés et lot d'exemple",
    "p": [
     "PNG, JPG, WebP, GIF, BMP et AVIF passent. Les clients envoient souvent un JPG récupéré d'un message ou d'une capture ; il se convertit, avec des contours moins nets qu'un PNG, d'où l'intérêt de garder la suppression des petits points active sur ces lots-là. Un SVG glissé par erreur est écarté avec sa raison affichée dans le rapport, et le reste de la série continue.",
     "Pour découvrir l'outil sans risquer une commande, lancez le lot d'exemple de trois motifs : vous verrez la forme du rapport, les alertes et l'organisation du ZIP avant d'y mettre vos vrais fichiers."
    ]
   },
   {
    "h": "Jusqu'où pousser la taille du lot",
    "p": [
     "Il n'y a pas de plafond artificiel du type « tant de fichiers maximum », ni compte, ni filigrane. En revanche, tout le travail se fait dans votre navigateur : un lot énorme, des centaines de grandes images d'un coup, pèse sur la mémoire du navigateur et peut ralentir ou fermer la page. La limite est celle de la machine, pas une règle de l'outil.",
     "Le rythme qui marche en boutique : des lots de vingt à trente motifs, triés par type de commande, rapport lu à chaque fois, ZIP rangé, puis lot suivant. Les noms restent propres et un fichier défectueux ne bloque jamais toute la journée."
    ]
   }
  ],
  "faq": [
   ["Puis-je régler chaque motif différemment dans le même lot ?","Non, le réglage est partagé par tout le lot : couleurs, largeur et mode de couches sont identiques pour chaque motif. Séparez les types de travail en lots distincts, et passez le motif exceptionnel par le convertisseur simple."],
   ["Mes fichiers clients sont-ils envoyés quelque part ?","Non. La conversion se fait entièrement dans votre navigateur, sans envoi, sans compte et sans filigrane. Les visuels de vos clients ne quittent pas votre machine."],
   ["Que se passe-t-il si un SVG se retrouve dans le lot ?","Il est écarté avec la raison affichée dans le rapport, et les autres fichiers se convertissent normalement. Cet outil transforme des images en SVG ; pour séparer un SVG existant en couches, utilisez le créateur de SVG en couches."],
   ["Deux fichiers portent le même nom, que devient le second ?","Il reçoit -2 à la fin de son nom pour ne pas écraser le premier, et le renommage est consigné dans _report.txt à l'intérieur du ZIP."],
   ["L'alerte à 1,6 mm veut dire quoi, concrètement ?","Le plus petit élément du motif mesure moins de 1,6 mm à la largeur finale. À l'échenillage, une pièce aussi petite se déchire ou se perd. Élargissez le motif ou retirez ce détail, puis relancez le lot."],
   ["Superposé ou évidé pour du flocage ?","Superposé pour le flex, en gardant peu de couches pour que le textile reste souple. L'évidé sert plutôt au vinyle sur verre ou carrosserie, où une seule épaisseur doit rester à plat."],
   ["Combien de fichiers puis-je déposer d'un coup ?","Aucun plafond artificiel, mais le travail se fait dans la mémoire de votre navigateur. Un lot gigantesque peut ralentir la page ; des lots de vingt à trente motifs restent le rythme sûr."]
  ]
 }
};
