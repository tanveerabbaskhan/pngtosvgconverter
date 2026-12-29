// Pages guides en français, rédigées à partir de l’intention de recherche en français
// (pas une traduction littérale de en.js). Même structure et mêmes chemins que la version anglaise.
module.exports = {
  convert: {
    title: 'Convertir un PNG en SVG proprement : réglages à connaître',
    desc: 'Vectorisez un PNG pas à pas : nombre de couleurs, lissage et détail pour logos, icônes et dessins, plus les erreurs qui rendent le tracé brouillon.',
    h1: 'Comment vectoriser un PNG sans tracé brouillon',
    lead: 'Un PNG est une grille de pixels ; un SVG, un ensemble de formes. Convertir, c’est tracer ces pixels en chemins vectoriels, et ce sont les réglages qui décident si le résultat est un logo impeccable ou mille taches tremblantes. Voici les choix à faire, dans l’ordre.',
    crumb: 'Convertir un PNG en SVG',
    cta: { label: 'Ouvrir le convertisseur gratuit PNG en SVG', path: '/' },
    sections: [
      { h: 'Avant de commencer : votre PNG est-il vectorisable ?', p: [
        'Les visuels plats se vectorisent très bien : logos, icônes, dessins, signatures et schémas aux couleurs unies peu nombreuses. Les photos et les dégradés doux, eux, passent mal, car un fichier vectoriel ne stocke que des zones de couleur unie — le dégradé d’un ciel devient des bandes visibles. Si votre image est une photo et doit rester photographique, gardez le PNG.',
        'Partez toujours de la plus grande version dont vous disposez. Un logo de 2000 px offre au traceur des contours nets à suivre ; le même logo à 200 px l’oblige à deviner où passaient les courbes, et ces approximations se voient sous forme de bosses. Si le PNG comporte un cadre blanc autour du dessin et qu’une version transparente existe, prenez-la : sinon, le fond sera lui aussi tracé comme une forme.',
      ] },
      { h: 'Les cinq étapes', list: [
        'Déposez le PNG dans le convertisseur (ou collez-le avec Ctrl+V). Rien n’est envoyé : le tracé se fait dans votre navigateur.',
        'Choisissez le préréglage adapté au visuel : Logo pour les marques plates, Illustration pour les dessins, Dessin au trait pour les croquis et signatures, Photo pour l’art photo postérisé.',
        'Réglez le nombre de couleurs sur celles réellement présentes. Un logo bicolore tracé avec 24 couleurs gagne des calques de bruit ; un dessin tracé avec 4 perd ses ombres.',
        'Ajustez le lissage jusqu’à ce que les angles paraissent justes : bas, il garde les angles vifs ; haut, il arrondit les marches d’escalier des pixels. Bougez un curseur à la fois en regardant l’aperçu en direct.',
        'Comparez à 200–400 % de zoom avec la poignée, vérifiez le nombre de nœuds et le poids du fichier, puis téléchargez le SVG ou copiez son code.',
      ] },
      { h: 'Réglages selon le type d’image', p: [
        'Ces valeurs viennent des préréglages du convertisseur. Prenez-les comme point de départ, puis affinez face à l’aperçu : le bon chiffre est celui où les contours cessent de trembler et où les petits détails survivent.',
      ], table: { cap: 'Réglages de départ recommandés selon le type de PNG', cols: ['Type de PNG', 'Préréglage', 'Couleurs', 'Détail', 'Lissage', 'Supprimer les taches'], rows: [
        ['Logo', 'Logo', '4–8', '70%', '25–30%', '12 px²'],
        ['Icône', 'Logo', '3–6', '70%', '20%', '12 px²'],
        ['Illustration plate', 'Illustration', '12–20', '75%', '45%', '8 px²'],
        ['Dessin au trait / croquis', 'Dessin au trait (Mono)', '2 (encre)', '85%', '35%', '4 px²'],
        ['Signature', 'Mono, seuil 160', '2 (encre)', '85%', '55%', '3 px²'],
        ['Document numérisé', 'Mono + réduction du bruit 1,5', '2 (encre)', '85%', '40%', '40 px²'],
        ['Photographie', 'Photo', '32–48', '55%', '60%', '24 px²'],
      ] } },
      { h: 'Les quatre erreurs qui ruinent un tracé', list: [
        'Trop de couleurs. Les contours anticrénelés cachent des teintes intermédiaires ; demander 64 couleurs les transforme en halos autour de chaque forme. Alignez le nombre de couleurs sur la palette réelle.',
        'Tout lisser. Un lissage élevé fait fondre les angles vifs du logo et les traits fins des lettres. Un logo veut en général 20–30 %, pas 80 %.',
        'Ignorer les taches. Poussière, bruit façon JPEG et grain du papier deviennent des centaines de chemins minuscules qui gonflent le fichier et bloquent les machines de découpe. Montez « Supprimer les taches » jusqu’à leur disparition, puis arrêtez : trop loin, et les points des i et les points en fin de phrase disparaissent aussi.',
        'Tracer depuis un original minuscule. Agrandir un favicon de 64 px n’invente pas de détail. Attendez-vous à un rendu doux, ou redessinez la marque en plus grand avant de tracer.',
      ] },
      { h: 'Vérifiez le résultat avant de télécharger', p: [
        'Zoomez et regardez trois endroits : les angles (vifs là où l’original est vif), les courbes (douces, sans facettes) et les vides (l’intérieur des lettres comme O, A et e doit rester vide, pas rempli). Jetez ensuite un œil aux chiffres : un logo qui n’a besoin que de quelques centaines de nœuds mais en affiche plusieurs milliers est sur-tracé — baissez le détail ou les couleurs et retracez.',
        'Enfin, ouvrez le SVG téléchargé une fois dans l’outil que vous utiliserez vraiment — Figma, Illustrator, Inkscape, Cricut Design Space ou votre site. C’est là qu’apparaissent une mauvaise taille ou un rectangle de fond caché, pas dans l’aperçu.',
      ] },
      { h: 'Quand il ne faut pas convertir', p: [
        'Gardez le PNG pour les photographies, les captures avec du petit texte et les images dont les dégradés sont le sujet. Convertissez quand le visuel est plat et que vous devez l’agrandir, le rendre plus net, l’éditer par couleur ou le découper à la machine. Si vous hésitez sur le format que demande votre projet, la comparaison PNG vs SVG ci-dessous tranche la question.',
      ] },
    ],
    faq: [
      ['Convertir un PNG en SVG améliore-t-il la qualité ?', 'Cela n’ajoute pas un détail qui n’a jamais existé, mais supprime la pixellisation : les formes tracées s’agrandissent à toute taille sans flou. Un PNG grand et propre donne un SVG propre ; un PNG petit et flou donne un SVG doux mais simplifié.'],
      ['Pourquoi mon SVG est-il plus lourd que le PNG ?', 'Photos et dégradés exigent beaucoup de formes, ce qui peut dépasser un PNG bien compressé. Réduisez les couleurs, baissez le détail, montez « Supprimer les taches », ou acceptez que cette image reste en PNG.'],
      ['Le texte de mon PNG restera-t-il modifiable ?', 'Non. Les lettres sont tracées en contours : elles s’agrandissent parfaitement mais ne sont plus du texte vivant. Retapez le texte important dans votre outil de design si vous devez le modifier plus tard.'],
      ['Puis-je convertir un PNG à fond transparent ?', 'Oui. Les pixels transparents ne deviennent jamais des formes, le SVG garde donc son fond transparent. Pour un fond blanc, activez « Supprimer l’arrière-plan » dans le convertisseur.'],
      ['Est-ce gratuit, et mon fichier est-il envoyé ?', 'Le convertisseur est gratuit, sans inscription ni filigrane, et le PNG est tracé entièrement dans votre navigateur — le fichier n’atteint jamais un serveur.'],
    ],
    related: [
      ['PNG vs SVG : quel format vous faut-il ?', '/compare/png-vs-svg/'],
      ['Convertisseur de logo en SVG', '/logo-to-svg-converter/'],
      ['Convertisseur d’image transparente en SVG', '/transparent-image-to-svg-converter/'],
      ['Réduire les nœuds d’un SVG', '/guides/how-to-reduce-svg-nodes/'],
    ],
  },
  compare: {
    title: 'PNG ou SVG : lequel choisir selon votre image ?',
    desc: 'PNG vs SVG comparés sans langue de bois : agrandissement, poids, transparence, retouche et découpe. Voyez quel format gagne pour chaque usage.',
    h1: 'PNG vs SVG : quel format utiliser, au juste ?',
    lead: 'Aucun des deux n’est « meilleur » dans l’absolu. Le PNG stocke des pixels et reste imbattable pour les photographies ; le SVG stocke des formes et reste imbattable pour les logos, les icônes et tout ce qui doit changer de taille. Le bon choix dépend de l’image et de l’usage que vous en ferez.',
    crumb: 'PNG vs SVG',
    cta: { label: 'Convertir un PNG en SVG gratuitement', path: '/' },
    sections: [
      { h: 'La différence en une phrase', p: [
        'Un PNG est une grille de pixels colorés de taille fixe : agrandissez-le et les pixels deviennent flous. Un SVG est une liste de formes mathématiques — lignes, courbes et remplissages — que le navigateur ou l’imprimante redessine à la taille demandée : net à 16 px comme sur un panneau publicitaire, avec le même fichier.',
      ] },
      { h: 'Côte à côte', table: { cap: 'PNG et SVG comparés sur ce qui décide des vrais projets', cols: ['Critère', 'PNG (matriciel)', 'SVG (vectoriel)'], rows: [
        ['Agrandissement', 'Flou ou pixellisé quand on l’agrandit', 'S’agrandit à toute taille sans perte'],
        ['Poids du fichier', 'Augmente avec les pixels et le détail', 'Augmente avec la complexité ; minuscule en visuel plat'],
        ['Photographies', 'Excellent — millions de couleurs, dégradés doux', 'Mauvais — les dégradés deviennent des bandes plates'],
        ['Logos et icônes', 'Un nouvel export pour chaque taille', 'Un seul fichier pour toutes les tailles, souvent quelques Ko'],
        ['Transparence', 'Oui, canal alpha', 'Oui, le vide est simplement transparent'],
        ['Retouche', 'Éditer les pixels dans un éditeur matriciel', 'Éditer formes et couleurs dans Figma, Illustrator, Inkscape'],
        ['Styles CSS', 'Impossible', 'Possible quand le SVG est intégré à la page'],
        ['Animation', 'Uniquement en APNG ou en suite d’images', 'Les formes s’animent en CSS ou JavaScript'],
        ['Machines de découpe', 'La lame n’a aucun chemin à suivre', 'Les chemins fermés sont exactement ce que découpent Cricut et laser'],
        ['Impression et signalétique', 'Exige un original haute résolution', 'Indépendant de la résolution, à toute taille d’impression'],
      ] } },
      { h: 'Quand le PNG gagne', list: [
        'Photographies et visuels de type photographique : dégradés, ombres et texture.',
        'Captures d’écran et images au petit texte qui doit rester exact au pixel près.',
        'Partout où le SVG n’est pas accepté : beaucoup de réseaux sociaux, clients e-mail et logiciels anciens veulent encore du PNG ou du JPG.',
        'Images complexes dont le tracé SVG serait plus lourd que le PNG d’origine.',
      ] },
      { h: 'Quand le SVG gagne', list: [
        'Logos, icônes, illustrations et schémas — tout visuel plat qui apparaît en plusieurs tailles.',
        'Sites web : un petit fichier, net sur écrans retina, dont les couleurs se changent en CSS.',
        'Impression, signalétique, produits dérivés et broderie, où le même visuel est produit en beaucoup de tailles.',
        'Découpe et gravure : Cricut, Silhouette, laser et vinyle exigent des chemins vectoriels.',
      ] },
      { h: 'Le mythe du poids de fichier', p: [
        '« Le SVG est toujours plus léger » n’est vrai que pour les visuels plats. Un logo simple peut peser 3 Ko en SVG contre 80 Ko en grand PNG. Tracez une photographie, en revanche, et le SVG peut atteindre des mégaoctets de chemins minuscules pendant que le PNG reste à quelques centaines de kilo-octets. C’est la complexité qui décide : les formes coûtent peu, les pixels aussi — le format gagnant est celui qui a le moins d’éléments à stocker.',
      ] },
      { h: 'Décision rapide', list: [
        'C’est une photo ou plein de dégradés ? Gardez le PNG (ou JPG/WebP).',
        'C’est un visuel plat utilisé en plus d’une taille ? SVG.',
        'Une machine doit le découper ou le graver ? SVG, sans débat.',
        'Vous n’avez qu’un PNG d’un visuel plat ? Convertissez-le : le tracé reconstruit les formes, et le guide ci-dessous montre les réglages qui le gardent propre.',
      ] },
    ],
    faq: [
      ['Le SVG est-il de meilleure qualité que le PNG ?', 'Pour les visuels plats, oui en pratique : il ne pixellise jamais. Pour les photos, le PNG garde un détail qu’un tracé SVG aplatit en bandes. La qualité dépend de l’image, pas du seul format.'],
      ['Puis-je transformer un PNG en vrai SVG ?', 'Oui, par tracé : le convertisseur repère chaque zone de couleur et la redessine en chemins vectoriels. Renommer un fichier .png en .svg ne marche pas — les pixels sont toujours dedans.'],
      ['Lequel est plus léger, PNG ou SVG ?', 'Logos et icônes plats sont en général bien plus légers en SVG. Photos et illustrations détaillées sont en général plus légères en PNG. Comparez les deux poids avant de décider.'],
      ['Les navigateurs et téléphones prennent-ils en charge le SVG ?', 'Tout navigateur moderne affiche le SVG, standard des icônes et logos web. Certains réseaux sociaux et clients e-mail le refusent encore — exportez un PNG pour eux.'],
      ['Mon logo doit-il être en PNG ou en SVG ?', 'Gardez l’original en SVG pour passer du favicon à la signalétique, et exportez des copies PNG aux tailles demandées par chaque plateforme.'],
    ],
    related: [
      ['Convertir un PNG en SVG', '/guides/how-to-convert-png-to-svg/'],
      ['Convertisseur d’image matricielle en vectoriel', '/raster-to-vector-converter/'],
      ['Convertisseur SVG vers PNG', '/svg-to-png-converter/'],
      ['Réduire les nœuds d’un SVG', '/guides/how-to-reduce-svg-nodes/'],
    ],
  },
  nodes: {
    title: 'Réduire les nœuds d’un SVG sans déformer le dessin',
    desc: 'Trop de nœuds rendent un SVG lourd, lent et refusé par les machines de découpe. Cinq méthodes pour les réduire sans casser courbes ni détails fins.',
    h1: 'Comment réduire les nœuds d’un SVG sans casser la forme',
    lead: 'Chaque point d’un chemin est un nœud. Un logo propre en demande quelques centaines ; un tracé négligent peut en produire des dizaines de milliers, et le fichier devient lent à afficher, pénible à éditer et refusé par les logiciels de découpe. Voici comment faire baisser le compteur en sécurité.',
    crumb: 'Réduire les nœuds d’un SVG',
    cta: { label: 'Ouvrir l’optimiseur SVG', path: '/svg-optimizer/' },
    sections: [
      { h: 'Pourquoi le nombre de nœuds compte', p: [
        'Les nœuds sont les points d’ancrage dont un chemin est fait. Le navigateur doit tous les calculer à chaque affichage, les éditeurs ralentissent quand on les sélectionne, et Cricut Design Space refuse les SVG de plus d’environ 5 000 chemins. Le poids suit la même courbe : chaque nœud, ce sont des nombres dans le fichier, donc diviser les nœuds par deux divise à peu près par deux les données de chemins.',
        'L’objectif n’est pas le plus petit nombre possible. Retirez-en trop et les courbes deviennent facettées, les angles s’arrondissent, les détails fins s’effondrent. L’objectif est le moins de nœuds possible tout en restant identique à la taille d’usage du visuel.',
      ] },
      { h: 'D’abord, trouvez où sont les nœuds', p: [
        'Ouvrez le fichier dans une visionneuse ou un éditeur SVG et regardez les totaux : chemins, nœuds et poids. Un seul chemin de 20 000 nœuds signale un tracé trop détaillé. Des centaines de chemins minuscules signalent un bruit de taches. Des décimales interminables partout signalent une précision excessive. Chaque cause a son remède : diagnostiquez avant d’optimiser.',
      ] },
      { h: 'Cinq façons de réduire les nœuds, dans l’ordre', list: [
        'Retracez avec moins de couleurs et moins de détail. C’est le levier principal pour les visuels tracés : chaque calque de couleur et chaque cran de détail ajoute des chemins. Un logo tracé en 8 couleurs au lieu de 32 perd souvent la plupart de ses nœuds sans changement visible.',
        'Montez « Supprimer les taches » et le lissage pendant le tracé. Poussière et franges d’anticrénelage deviennent des chemins minuscules ; les éliminer au tracé est plus propre que les supprimer après.',
        'Simplifiez les chemins existants. La simplification (dans Inkscape, Illustrator ou un optimiseur) retire les nœuds qui modifient à peine la courbe. Travaillez sur une copie et comparez à 200 % de zoom.',
        'Réduisez la précision des coordonnées. Des coordonnées comme 123.456789 n’ont aucun sens visible ; deux décimales suffisent pour l’écran et la plupart des impressions. Le fichier maigrit sans retirer un seul nœud.',
        'Supprimez ce que personne ne voit : calques masqués, groupes vides, métadonnées de l’éditeur et formes entièrement couvertes par d’autres. Fusionner les chemins de même remplissage réduit aussi le superflu.',
      ] },
      { h: 'Optimiseur, compresseur ou minificateur ?', table: { cap: 'Ce que chaque outil de nettoyage fait à votre SVG', cols: ['Outil', 'Retire des nœuds ?', 'Réduit la précision ?', 'Idéal pour'], rows: [
        ['Optimiseur SVG', 'Indirectement, via le nettoyage', 'Oui, en sécurité', 'Nettoyage quotidien qui garde le visuel identique'],
        ['Compresseur SVG', 'Agressivement, avec perte de précision', 'Oui, fortement', 'Le fichier le plus petit possible pour le web'],
        ['Minificateur SVG', 'Non', 'En option', 'Retrait sans perte des espaces et commentaires'],
        ['Retracer l’image source', 'Oui, à la source', 'Sans objet', 'Tracés trop détaillés dès le départ'],
      ] } },
      { h: 'Vérifiez que vous n’avez rien cassé', p: [
        'Comparez avant et après côte à côte à la plus grande taille d’usage du visuel, puis encore une fois zoomé sur la courbe la plus serrée et le trait le plus fin. Contrôlez les vides des lettres, les angles vifs et chaque endroit où deux formes se rejoignent. Si le visuel doit être découpé, confirmez que les chemins restent fermés et que leur nombre entre dans la limite de votre machine avant de gaspiller du matériau.',
      ] },
    ],
    faq: [
      ['Combien de nœuds un SVG devrait-il avoir ?', 'Un logo simple : quelques centaines. Une illustration détaillée : quelques milliers. Des dizaines de milliers signifient en général que les réglages de tracé étaient trop détaillés pour le visuel.'],
      ['Réduire les nœuds baisse-t-il la qualité ?', 'Seulement passé le point où les nœuds retirés dessinaient la courbe. Bien fait, le visuel reste identique aux tailles normales — comparez toujours zoomé avant d’écraser l’original.'],
      ['Pourquoi Cricut refuse-t-il mon SVG ?', 'Design Space a une limite de chemins (environ 5 000) et peine sur les fichiers très complexes. Retracez avec moins de couleurs et plus de suppression des taches, ou simplifiez les chemins, puis réimportez.'],
      ['Moins de nœuds, est-ce toujours un fichier plus léger ?', 'Presque toujours, puisque chaque nœud est du texte de coordonnées dans le fichier. Arrondir la précision allège encore sans toucher à la forme.'],
      ['Puis-je réduire les nœuds sans l’image d’origine ?', 'Oui. Simplification des chemins et arrondi de précision travaillent sur le SVG lui-même. Retracer exige l’image source, mais donne en général le résultat le plus propre.'],
    ],
    related: [
      ['Optimiseur SVG', '/svg-optimizer/'],
      ['Compresseur SVG', '/svg-compressor/'],
      ['Convertir un PNG en SVG', '/guides/how-to-convert-png-to-svg/'],
      ['PNG vs SVG', '/compare/png-vs-svg/'],
    ],
  },
};
