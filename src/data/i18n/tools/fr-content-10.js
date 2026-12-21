module.exports={
"layered-svg-maker":{
lead:"Transformez une image plate en SVG en couches, une couche de découpe par couleur, ou séparez un SVG que vous avez déjà en couches propres. Fixez la largeur exacte en cm ou mm, choisissez superposé ou évidé et téléchargez chaque couche en SVG ou DXF.",
desc:"Créez un SVG en couches gratuit : séparez image ou SVG par couleurs, superposé ou évidé, taille exacte en cm, SVG et DXF par couche.",
def:"Un SVG en couches conserve le motif en groupes de tracés séparés, un groupe par couleur de matière à découper. Chaque couleur va sur sa feuille de vinyle, de flex thermocollant ou de carton, en commençant par la couche du dessous. Ici, deux voies : vectoriser une image plate par zones de couleur, ou séparer les tracés déjà présents dans un SVG.",
how:[
["Regrouper l'image par couleur","L'image est réduite aux couleurs du curseur, de 2 à 12, puis chaque zone est tracée comme sa propre couche. Moins de couleurs, découpe et échenillage plus nets.","Réduction de couleur · vectorisation","pal"],
["Séparer un SVG existant","Sur un SVG, les tracés sont séparés par couleur de remplissage et par groupe : une couche par couleur, sans revectoriser.","Tracés SVG · par couleur/groupe","wire"],
["Choisir le recouvrement","Superposé garde chaque couche entière, les couleurs du dessus posées sur celle du dessous. Évidé découpe la forme du dessus dans la couche inférieure : côte à côte, une seule épaisseur.","Superposé · évidé","compare:Stacked|Knockout"],
["Taille et export par couche","Largeur en cm ou mm, repères d'alignement si besoin, puis SVG complet, couches séparées ou ZIP par couches.","cm · mm · ZIP","file:SVG|layered"]],
why:["Pourquoi préparer les couches ici plutôt que dans le logiciel de découpe",[
["Deux points de départ","Vectoriser une image ou séparer un SVG téléchargé, au même endroit."],
["Un fichier à vous","SVG et DXF par couche, sans couches enfermées dans une seule appli : Cricut, Silhouette, Brother ou laser."],
["Les soucis visibles tôt","Le nombre de tracés et de nœuds révèle une couleur trop détaillée avant de gaspiller du vinyle."]]],
pdef:"Quatre étapes, de l'image plate ou du SVG emmêlé aux couches en ordre de découpe. L'essentiel : le nombre de couleurs et superposé ou évidé.",
steps:[
["Ajoutez une image ou un SVG","Une image à vectoriser ou un SVG à séparer par couleur et groupe. Pas de fichier ? Chargez l'image d'exemple.","Un motif plat et franc donne de meilleures couches qu'une photo détaillée."],
["Couleurs et nettoyage","Choisissez 2 à 12 couleurs, activez le retrait du fond pour qu'il ne se découpe pas en rectangle et masquez des couches pour voir dessous.","Commencez bas : la plupart des vinyles marchent à 2 à 5 couleurs."],
["Recouvrement et taille","Superposé ou évidé, largeur en cm ou mm et repères d'alignement si l'alignement vous inquiète.","Vérifiez la largeur face à votre tapis dans le tableau ci-dessous."],
["Téléchargez les couches","SVG complet, SVG ou DXF par couche, ou le ZIP avec les deux. Plusieurs motifs ? Lot en un seul ZIP.","Silhouette Studio Basic n'ouvre pas le SVG : prenez le DXF."]],
cdef:"La largeur décide de la tenue sur le tapis et de la taille finale sur t-shirt ou gobelet. Les maxima ci-dessous gardent une petite marge ; à confirmer sur votre tapis.",
table:{cap:"Tapis de découpe et largeur maximale pratique (guide : vérifiez le vôtre)",cols:["Tapis","Taille du tapis","Largeur maximale pratique","Usage typique"],rows:[
["Cricut Joy","11,4 × 16,5 cm","Environ 10,8 cm","Étiquettes, petits stickers, cartes"],
["Cricut Joy Xtra","21,6 × 30,5 cm","Environ 21 cm","Stickers et petits motifs de t-shirt"],
["Explore / Maker","30,5 × 30,5 cm","Environ 29,2 cm","T-shirts, panneaux, boîtes lumineuses"],
["Explore / Maker long","30,5 × 61 cm","Environ 29,2 cm de large, plus long que haut","Banderoles et stickers allongés"]]},
bars:{title:"Couches habituelles par type de projet",cap:"Guide, pas une limite mesurée : la plupart des motifs restent loin du maximum de 12 couleurs, et moins de couches s'échenillent et s'alignent mieux.",rows:[["Logo simple",2],["Sticker pour gobelet",3],["Motif flex pour t-shirt",4],["Boîte lumineuse en carton",5],["Clipart détaillé",8]],max:12,unit:"couches"},
sections:[
{h:"Deux entrées : vectoriser une image ou séparer un SVG",p:[
"La plupart des outils en couches n'acceptent qu'une image, et vous laissent en plan quand un SVG téléchargé arrive en centaines de morceaux de couleurs quasi identiques. Ici, les deux entrées finissent dans la même liste. L'image est vectorisée zone par zone ; le SVG n'est pas retracé : ses tracés sont groupés par couleur et groupe, bords intacts.",
"Cette seconde voie, c'est la réparation : 23 nuances de rouge deviennent une couche en baissant le nombre de couleurs, et les compteurs de tracés et de nœuds montrent quelle couleur porte le détail. Le plat vectorise mieux : <a href='/clipart-to-svg-converter/'>clipart</a> et <a href='/logo-to-svg-converter/'>logos</a> simples donnent des couches plus propres que les photos, où les dégradés forcent des frontières inventées."]},
{h:"Superposé ou évidé ? La matière décide",p:["Superposé : chaque couche entière, couleurs du dessus pressées ou collées sur la couche complète du dessous. Évidé : la forme du dessus est découpée dans la couche inférieure, chaque couleur touche la surface, une seule épaisseur au total."],
table:{cap:"Superposé ou évidé selon la matière (guide général)",cols:["Matière / projet","En général","Pourquoi"],rows:[
["Flex thermocollant (HTV) sur t-shirt","Superposé","Les couches se pressent l'une sur l'autre ; peu de couches pour rester souple."],
["Sticker en vinyle adhésif","Évidé","Une épaisseur tient plus plat sur verre, gobelets et voitures, sans marche."],
["Carton, boîtes lumineuses","Superposé","Chaque feuille est une couche entière ; la profondeur vient de l'écart entre feuilles."],
["Infusible Ink","Évidé","Les couleurs doivent toucher le support ; le recouvrement bloque le transfert."]]}},
{h:"Repères d'alignement : aligner sans deviner",p:[
"Le vinyle en couches échoue à l'alignement, pas à la découpe. Les repères ajoutent de petits carrés à la même place sur chaque couche : découpez chaque couleur avec ses carrés, alignez sous le papier transfert et retirez-les en dernier, à l'échenillage. Ils sont dans chaque fichier par couche, SVG et DXF, et servent de contrôle d'échelle : mesurez un carré après import ; si sa taille connue est fausse, l'import a redimensionné votre motif. Une mauvaise couleur se corrige dans le <a href='/svg-color-changer/'>changeur de couleurs SVG</a> sans refaire les couches."]},
{h:"Lot : t-shirts d'équipe et commandes répétées en un ZIP",p:[
"Pour un t-shirt, ça va ; pour douze, ça pique. Le mode lot applique le même nombre de couleurs, recouvrement, largeur et unité à plusieurs images et rend un seul ZIP, un dossier par motif avec SVG et DXF par couche. Vérifiez d'abord le motif le plus détaillé, le pire à écheniller, et gardez en tête qu'une largeur commune donne des hauteurs différentes aux noms longs et courts. Pour l'envoi dans Design Space, voyez <a href='/png-to-svg-for-cricut/'>PNG en SVG pour Cricut</a>."]},
{h:"Problèmes fréquents des fichiers en couches",p:["La plupart des soucis de couches ont peu de causes :"],list:[
"Couches fusionnées en une couleur : aplaties à l'import ou deux remplissages quasi identiques. Dégroupez après l'envoi ; si ça fusionne encore, baissez les couleurs.",
"Rectangle blanc découpé autour : le fond est devenu une couche. Activez le retrait du fond et masquez les couches jusqu'à ce qu'aucune ne couvre tout le motif. Cela nettoie aussi le blanc enfermé dans O, A et R.",
"Import énorme ou minuscule : largeur fixée dans une unité, lue dans une autre, souvent mm en pouces. Ressaisissez avec la bonne unité et vérifiez avec les carrés repères.",
"Trop de tracés ou fichier refusé : une vectorisation détaillée dépasse la limite d'environ 5 000 tracés de Design Space. Baissez les couleurs, simplifiez ou envoyez couche par couche.",
"Une couche n'est que des points : l'anticrénelage a créé une couleur quasi doublon. Baissez d'une couleur ou masquez cette couche."]},
{h:"Vendre vos créations et utiliser les fichiers partout",p:[
"Les fichiers créés ici depuis votre motif sont à vous, y compris sur des produits vendus ; aucun abonnement ne débloque l'usage commercial. Cela couvre le fichier, pas le dessin dedans : vectoriser le personnage d'un autre ne le rend pas vôtre. Utilisez vos dessins, des motifs achetés avec licence commerciale ou du domaine public. Avec SVG et DXF par couche, un ZIP sert aujourd'hui sur Cricut, demain sur Silhouette ou laser ; dans Studio Basic, qui n'ouvre pas le SVG, prenez le DXF. Juste un DXF une couleur ? Le <a href='/png-to-dxf-converter/'>convertisseur PNG en DXF</a> est plus court."]}],
faq:[
["Un SVG peut-il vraiment avoir des couches ? Design Space les garde-t-il séparées ?","Oui : un groupe nommé par couleur, couche du dessous d'abord. Design Space les garde séparées si vous dégroupez au lieu d'aplatir ; chaque groupe prend sa couleur de matière."],
["Combien de couleurs pour le vinyle et pour le flex ?","Vinyle adhésif : 2 à 5 couleurs couvrent presque tout sticker. Flex : 2 à 4 couches superposées, chacune ajoute de la rigidité et un pressage. Douze convient au carton, mais c'est plus d'échenillage."],
["Pourquoi plus de couleurs que mon image ?","Les bords adoucis, surtout en JPG, ressemblent à des couleurs en plus pour le vectoriseur. Baissez le curseur et elles se replient sur la vraie couleur la plus proche."],
["Superposé ou évidé pour flex, sticker voiture et carton ?","Le flex se superpose. Les stickers voiture et gobelet s'évident, plats et fins. Le carton et les boîtes lumineuses se superposent par nature."],
["Pourquoi le fond se découpe-t-il en rectangle ?","Il a été vectorisé comme sa propre couche. Activez le retrait du fond et masquez les couches jusqu'à ce qu'il ne reste aucun rectangle pleine taille."],
["Silhouette Studio Basic n'ouvre pas mon SVG. Et maintenant ?","Prenez le DXF : chaque couche se télécharge dans les deux formats et Basic ouvre le DXF. Mesurez un carré repère après import pour confirmer la largeur."],
["Puis-je séparer un SVG existant ou convertir en lot ?","Les deux. Les SVG existants se séparent par couleur et groupe, sans retracé. Plusieurs images partagent un réglage de lot et reviennent en un ZIP."]]
},
"png-to-svg-for-cricut":{
lead:"Convertissez un PNG, JPG ou WebP en SVG en couches à la taille de votre Cricut, avec un contrôle d'échenillage à la taille finale de découpe avant de gaspiller du vinyle à le découvrir.",
desc:"PNG en SVG pour Cricut gratuit : 2 à 8 couches de couleur, largeur exacte, contrôle d'échenillage, SVG, DXF et ZIP par couches pour Design Space.",
def:"Un convertisseur PNG en SVG pour Cricut vectorise un motif plat en vrais tracés de découpe, une couche par couleur, à la largeur que vous découperez vraiment. C'est la différence entre une image que Design Space ne peut qu'imprimer et un fichier qu'il peut envoyer à la lame.",
how:[
["Vectoriser les couleurs en couches","L'image est réduite à 2–8 couleurs plates, chacune tracée en contours fermés : une couche, un tapis de matière.","Réduction de couleur · tracé par couleur","pal"],
["Superposer ou évider","Les couches superposées reposent sur une base pleine et pardonnent l'alignement. Les évidées s'ajustent bord à bord, pour incrustations et Infusible Ink.","Superposé · évidé","vec"],
["Taille pour votre machine","Largeur de découpe en cm ou mm, choix Joy, Explore, Maker ou maximum sur mesure, et le fichier s'ouvre à taille de découpe.","Largeur de découpe · modèle de machine","wire"],
["Vérifier l'échenillage","À taille finale, il signale petites pièces, lignes fines et jours étroits, et avertit si les tracés sont trop nombreux.","Contrôle d'échenillage à taille réelle","compare:Before|After"]],
why:["Pourquoi un fichier de découpe n'est pas un SVG comme un autre",[
["Une couche = un tapis","Design Space découpe une couleur à la fois ; des couches séparées permettent de charger chaque couleur de matière à tour de rôle."],
["La taille change tout","Un détail qui s'échenille à 25 cm peut se déchirer à 8 cm. Le contrôler à votre vraie largeur l'attrape avant."],
["Des tracés, pas des pixels","Un PNG emballé dans un SVG s'imprime toujours comme une photo. La lame suit des tracés ; les jours du O et du A restent des jours."]]],
pdef:"Fixez la taille avant de juger le détail : le contrôle d'échenillage ne vaut qu'à taille finale.",
steps:[
["Ajoutez votre image","Déposez un PNG, JPG ou WebP, ou essayez d'abord l'exemple. Le motif plat et franc vectorise le plus proprement.","Partez de la version la plus grande et la plus nette."],
["Couleurs et style de couche","2 à 8 couleurs, superposé pour aligner facilement ou évidé pour un ajustement exact. Une couche devrait valoir une couleur de matière.","Moins de couleurs s'échenille presque toujours mieux."],
["Largeur et machine","Largeur finale en cm ou mm, choisissez votre machine et corrigez ce que les alertes d'échenillage nomment.","Si ça alerte, découpez plus grand ou simplifiez ; ne comptez pas sur la chance."],
["Téléchargez et envoyez","SVG en couches, DXF ou ZIP par couches. Repères d'alignement en option.","Gardez le SVG groupé à l'envoi."]],
cdef:"Les tailles de tapis sont celles publiées par Cricut ; le reste est un réglage de départ : découpe d'essai sur chute d'abord.",
table:{cap:"Réglages de départ par motif, matière et machine",cols:["Type de motif","Matière","Machine","Commencez par"],rows:[
["Sticker logo ou clipart","Vinyle adhésif","Explore / Maker, tapis 30,5 × 30,5 cm","2–4 couleurs, superposé, largeur jusqu'à 29,2 cm"],
["Motif de t-shirt","Flex thermocollant (HTV)","Explore / Maker, tapis 30,5 × 30,5 cm","2–4 couleurs, superposé, miroir sur chaque tapis"],
["Petites étiquettes et cartes","Vinyle adhésif / carton","Joy, tapis 11,4 × 16,5 cm","2–3 couleurs, largeur dans le tapis de 11,4 cm"],
["Papier découpé en couches","Carton","Explore / Maker, tapis 30,5 × 30,5 ou 30,5 × 61 cm","3–6 couleurs, superposé, repères activés"],
["Motif tasse ou dessous de verre","Infusible Ink","Explore / Maker","2–4 couleurs, évidé, miroir, sans recouvrement"],
["Pochoir","Vinyle pochoir / Mylar","Toutes, à la taille du support","2 couleurs, évidé, ponts larges"]]},
bars:{title:"Couches habituelles par projet",cap:"Plus de couches, c'est plus de tapis, plus d'échenillage et plus de désalignement.",rows:[["Pochoir ou silhouette",2],["Sticker vinyle",3],["Motif flex t-shirt",4],["Carton en couches",6]],max:8,unit:"couches"},
sections:[
{h:"Fichier de découpe ou Imprimer puis découper ? Décidez avant de vectoriser",p:[
"Vectorisez quand le motif est fait de formes plates à découper dans vinyle, flex, carton ou matière à pochoir. Choisissez Imprimer puis découper (Print Then Cut) pour dégradés, ombres ou photos, comme un sticker aquarelle : Design Space imprime, lit ses repères et découpe le contour. Vectoriser cela en 2–8 couleurs jette ce qui le rend beau, et la zone imprimable est plus petite que la feuille car les repères du capteur prennent de la place : suivez l'alerte de taille de Design Space pour votre papier.",
"Le test : si vous pouvez nommer chaque couleur et acheter une feuille de chacune, vectorisez ; sinon, imprimez. Un motif noir simple n'a peut-être besoin que du <a href='/black-and-white-image-to-svg-converter/'>convertisseur image noir et blanc en SVG</a>, et le clipart plat vectorise souvent bien avec le <a href='/clipart-to-svg-converter/'>convertisseur clipart en SVG</a>."]},
{h:"Du téléchargement à la découpe : le parcours Design Space",p:[
"Dans Design Space : Envoyer (Upload) → Envoyer une image → choisissez le SVG en couches → Insérer. Vérifiez les couches : une par couleur, encore groupées ; dégrouper trop tôt, c'est comme ça que les couches bougent. Le fichier porte votre largeur de découpe, mais confirmez-la sur le canevas.",
"Cliquez Make It (créer) : Design Space sépare les tapis par couleur. Vérifiez que la taille de matière de chaque tapis correspond à votre feuille et activez le miroir (Mirror) pour flex et Infusible Ink, découpés support vers le bas : le motif doit sortir inversé pour se lire juste une fois pressé. Le miroir est par tapis et peut s'activer seul selon la matière : regardez quand même. Puis réglage de la vraie matière et découpe d'essai sur chute."],
list:["Envoyer → Envoyer une image → SVG en couches → Insérer.","Couches : une par couleur, encore groupées ; confirmez la largeur finale.","Make It → vérifiez chaque tapis et taille de matière.","Miroir activé pour flex et Infusible Ink, sur chaque tapis.","Réglage réel de la matière, essai, puis découpe."]},
{h:"Échenillage : contrôlé à votre taille finale",p:[
"L'échenillage, retirer tout ce qui n'est pas votre motif, est là où les fichiers de découpe meurent, et la déchirure dépend de la taille finale. Le contrôle se fait donc à votre largeur de découpe, pas à une largeur par défaut. Les petites pièces partent avec les chutes : retirez, fusionnez ou découpez plus grand. Les lignes fines se déchirent : épaississez, retirez une couleur ou augmentez la largeur. Les jours étroits piègent les chutes : écartez ou simplifiez. Une pièce d'environ 1 mm ou moins à taille finale mérite la méfiance sur vinyle : une alerte invite à tester, ce n'est pas un verdict.",
"Trop de tracés alerte aussi : une vectorisation détaillée ralentit Design Space et l'envoi peut échouer. Moins de couleurs aide ; voyez <a href='/guides/how-to-reduce-svg-nodes/'>réduire les nœuds d'un SVG</a>."]},
{h:"Problèmes classiques : les erreurs que tout le monde fait une fois",p:["Presque tout vient du fichier, de la taille ou d'un interrupteur oublié : vérifiez avant la lame."],list:[
"Imprime au lieu de découper : le SVG contient une photo, pas des tracés. Revectorisez ici et mettez l'opération sur Découper.",
"Lignes doubles : un contour autour d'un remplissage a tracé les deux bords. Simplifiez, baissez les couleurs ou supprimez la couche en double.",
"Petites pièces partout : source bruitée ou découpe trop petite. Image plus nette, moins de couleurs, relisez les alertes.",
"Jours de O, A et e bouchés : compteurs trop petits ou intérieurs gardés en couche. Découpez plus grand, lettres plus grasses, intérieurs transparents.",
"Jours entre couches : l'évidé ajuste au plus juste et tout décalage montre le fond. Superposé ou repères d'alignement.",
"Trop de tracés : baissez couleurs et détail, retirez les points.",
"Flex à l'envers : le miroir était éteint sur ce tapis. Vérifiez chaque tapis et redécoupez.",
"Trop large : un tapis 30,5 × 30,5 cm découpe au plus 29,2 cm de large ; celui de la Joy fait 11,4 cm. Réduisez ou réglez votre modèle."]},
{h:"Notes par matière : vinyle, flex, carton, Infusible Ink, pochoir",p:[
"Le vinyle adhésif est la matière tranquille : superposé, sans miroir, papier transfert pour poser. Le flex se découpe support vers le bas et en miroir ; gardez les motifs de t-shirt légers, les couches ajoutent de l'épaisseur. Le carton adore le superposé et les repères, et punit les ponts fins. Infusible Ink exige évidé, miroir et zéro recouvrement : la couleur de la feuille n'est pas la couleur transférée. Les pochoirs veulent des ponts larges. Pour séparer les couleurs au-delà d'un projet, le <a href='/layered-svg-maker/'>créateur de SVG en couches</a> fait les mêmes couches pour toute machine de découpe ou laser."],
table:{cap:"Points de départ par matière (à confirmer par un essai)",cols:["Matière","Couches","Miroir","Attention à"],rows:[
["Vinyle adhésif","Superposé","Non","Petites pièces partant avec les chutes"],
["Flex thermocollant (HTV)","Superposé, peu de couleurs","Oui, chaque tapis","Empilements épais et texte à l'envers"],
["Carton","Superposé + repères","Non","Ponts fins qui se déchirent"],
["Infusible Ink","Évidé, sans recouvrement","Oui","Jours laissant voir le support"],
["Vinyle pochoir","Évidé, ponts larges","Selon l'usage","Centres de lettres qui tombent"]]}},
{h:"Superposé, évidé et repères d'alignement",p:[
"Le superposé a une base pleine dessous qui cache les petits défauts d'alignement : juste pour vinyle, flex et papier. L'évidé partage des bords exacts : plus fin et nécessaire quand le recouvrement se verrait ou bloquerait le transfert (Infusible Ink, incrustations), mais sans base pour pardonner un décalage. Les repères se placent hors motif sur chaque couche : découpez avec chaque couleur, alignez dessus, échenillez-les en dernier. Si votre logiciel préfère le DXF (Silhouette Studio Basic), téléchargez-le ici ou utilisez le <a href='/png-to-dxf-converter/'>convertisseur PNG en DXF</a> ; le ZIP par couches sert à découper chaque couleur comme un travail séparé."]},
{h:"Tailles de machine sans deviner",p:[
"Explore et Maker utilisent des tapis de 30,5 × 30,5 cm et 30,5 × 61 cm ; Cricut indique une zone de découpe maximale de 29,2 × 29,2 cm sur le tapis 30,5 × 30,5 cm. Les tapis Joy et Joy 2 font 11,4 × 16,5 cm et 11,4 × 30,5 cm : un motif pensé pour Explore ne tient pas sur une Joy. Choisissez votre modèle et l'outil alerte avant que vous téléchargiez une largeur indécoupable. La longueur est souple (tapis 30,5 × 61 cm ou Smart Materials sans tapis là où c'est pris en charge) ; la largeur est la limite dure. Trop large ? Découpez en sections, en séparant dans un jour naturel, jamais dans un visage ou un mot."]}],
faq:[
["Pourquoi Design Space traite-t-il mon SVG comme une image à imprimer ?","Il contient une photo, pas des tracés, ou l'opération est Imprimer puis découper. Cet outil produit des tracés : vérifiez que l'opération est Découper."],
["Combien de couleurs choisir ?","Le moins qui se lise encore comme le motif : deux à quatre pour presque tout sticker et t-shirt. Chaque couleur en plus, c'est un tapis et un échenillage en plus."],
["Couches superposées ou évidées ?","Superposées pour vinyle, flex et carton. Évidées pour Infusible Ink, incrustations et pochoirs."],
["À quelle taille le SVG s'ouvrira-t-il dans Design Space ?","À votre largeur de découpe fixée ; confirmez sur le canevas. Un tapis 30,5 × 30,5 cm découpe au plus 29,2 cm de large."],
["Faut-il mettre le motif en miroir ?","Seulement flex et Infusible Ink, sur chaque tapis. Vinyle adhésif et carton ne se mettent pas en miroir."],
["Puis-je prendre le DXF ou le ZIP par couches ?","Oui : DXF pour Silhouette Studio Basic et similaires ; ZIP pour un fichier par couleur."],
["Quelles images donnent de mauvais fichiers de découpe ?","Photos, dégradés, ombres et texte minuscule. Le plat et franc découpe mieux ; le reste s'imprime."]]
},
"svg-to-dxf-converter":{
lead:"Convertissez un SVG en DXF à la largeur exacte que vous saisissez, en millimètres ou centimètres, couches gardées par couleur ou groupe et contrôle avant découpe. Sans compte, sans envoi : la conversion tourne dans votre navigateur.",
desc:"Convertir SVG en DXF gratuit en ligne : taille exacte en mm, DPI 96/72/90, couches par couleur, lot ZIP et contrôle pour Silhouette et LightBurn.",
def:"Convertir un SVG en DXF, c'est réécrire des contours vectoriels en polylignes DXF pour logiciels de découpe, laser et CAO. Le point dur, c'est l'échelle : un SVG ne déclare souvent aucune unité, alors qu'une machine de découpe a besoin d'une vraie largeur physique, en millimètres, pas en pixels d'écran.",
how:[
["Lire la géométrie du SVG","Tracés, formes, groupes et transformations sont lus comme des contours. Les éléments <use> deviennent de vraies copies à chaque emplacement.","DOMParser · transformations · <use>","code:<svg>|<path>"],
["Fixer une vraie taille physique","Saisissez une largeur exacte en mm ou cm, ou gardez la taille enregistrée. Fichier sans unité ? Choisissez le DPI d'origine : 96, 72 ou 90.","Largeur mm/cm · DPI 96/72/90","vec"],
["Aplatir les courbes, garder les couches","Les courbes deviennent de courts segments droits suivant la courbe de près. Couleurs et groupes restent des couches DXF séparées.","Polylignes · couches par couleur","wire"],
["Déclarer les unités et télécharger","L'en-tête DXF déclare ses unités ($INSUNITS) : le logiciel qui importe sait si les nombres sont des millimètres ou des pouces. Les lots partent en un ZIP.","DXF · $INSUNITS","file:DXF|units declared"]],
why:["Pourquoi convertir votre SVG en DXF ici",[
["Taille exacte, pas une devinette","Vous saisissez la largeur finale et la hauteur suit les proportions : 254 mm n'arrivent pas en 190,5 mm."],
["Les couches survivent","Découper, marquer et graver restent sur des couches DXF séparées, pas un seul contour fusionné."],
["Contrôlé avant téléchargement","Le contrôle signale tracés ouverts, doublons, formes minuscules et texte ignoré pendant que la source est encore corrigeable."]]],
pdef:"Quatre étapes : ajoutez le SVG, fixez la largeur finale, lisez le contrôle, téléchargez un DXF ou un ZIP de plusieurs.",
steps:[
["Ajoutez votre SVG","Déposez un ou plusieurs fichiers .svg, collez du code SVG ou chargez d'abord le SVG d'exemple.","Plusieurs fichiers se convertissent ensemble en un ZIP."],
["Largeur et unités","Saisissez la largeur exacte en mm ou cm. Vous gardez la taille d'un fichier sans unité ? Choisissez 96, 72 ou 90 DPI selon l'origine.","Illustrator demande en général 72 ; un vieil Inkscape peut demander 90."],
["Lisez le contrôle","Nombre de tracés, dimensions réelles, tracés ouverts, doublons, formes minuscules et texte ignoré.","Corrigez les alertes à la source, puis reconvertissez."],
["Téléchargez et importez","Téléchargez le DXF ou le ZIP et importez avec les étapes par logiciel ci-dessous.","Mesurez une dimension connue avant de découper la matière."]],
cdef:"Le tableau donne le réglage d'import clé de chaque logiciel. Le graphique compare les facteurs d'échelle derrière les erreurs de taille courantes.",
table:{cap:"Réglages SVG en DXF par logiciel",cols:["Logiciel","Unités à l'export","Couches","Note d'import"],rows:[
["LightBurn","mm","Par couleur","Confirmez que l'unité d'import DXF de LightBurn est aussi en mm ; affectez chaque couche à découper, marquer ou graver."],
["Silhouette Studio Basic","mm ou cm, comme votre Studio","Par couleur","Basic ouvre le DXF, pas le SVG. Refixez la largeur dans Studio après ouverture : la taille n'est pas toujours gardée."],
["AutoCAD / Fusion 360","mm ou cm","Par couleur ou groupe","Unités déclarées dans l'en-tête ; si un vieux lecteur les ignore, réglez les unités du dessin."],
["xTool Creative Space","mm","Par couleur","Importez, confirmez la largeur affichée, puis affectez le procédé de chaque couche."]]},
bars:{title:"Facteurs de mauvaise taille par rapport à la taille attendue",cap:"Largeur importée divisée par largeur attendue donnant un de ces facteurs : c'est un choc de DPI ou d'unité, pas une géométrie abîmée.",rows:[["0,75× (72 lu comme 96 DPI)",0.75],["0,9375× (90 lu comme 96 DPI)",0.9375],["1× (correct)",1],["1,333× (96 lu comme 72 DPI)",1.333]],max:1.333,unit:"×"},
sections:[
{h:"Mauvaise taille à l'import ? Diagnostiquez par le rapport",p:[
"Divisez la largeur obtenue par celle attendue ; ce rapport nomme la cause. À 1,333×, un fichier 96 DPI a été lu à 72 DPI. À 0,75×, l'inverse, typique d'un SVG Illustrator (72 DPI) lu au standard web 96 DPI. À 0,9375×, un vieil Inkscape à 90 DPI lu à 96. À 25,4×, des millimètres lus comme des pouces ; le miroir, pouces lus comme millimètres, donne environ 0,0394×.",
"Exemple chiffré : un SVG sans unité de 960 px de large fait 960 ÷ 96 × 25,4 = 254 mm à 96 DPI. Lu à 72 DPI, il devient 338,7 mm, exactement 1,333× trop grand. Ne corrigez jamais en tirant les coins à l'œil : choisissez le bon DPI ici, saisissez la largeur finale exacte pour que le DPI ne compte plus, ou corrigez les unités de l'import dans le cas 25,4×. Les unités sont déclarées dans l'en-tête ($INSUNITS), mais certains vieux lecteurs ignorent cette déclaration."],
table:{cap:"Diagnostic d'erreur d'échelle",cols:["Vous obtenez","Cause probable","Correction"],rows:[
["1,333× l'attendu","96 DPI lu à 72 DPI","Reconvertissez à 96 DPI ou fixez la largeur exacte"],
["0,75× l'attendu","72 DPI (Illustrator) lu à 96 DPI","Reconvertissez à 72 DPI ou fixez la largeur exacte"],
["0,9375× l'attendu","90 DPI (vieil Inkscape) lu à 96 DPI","Reconvertissez à 90 DPI ou fixez la largeur exacte"],
["25,4× l'attendu","Millimètres lus comme pouces","Mettez l'import en mm"],
["0,0394× l'attendu","Pouces lus comme millimètres","Mettez l'import en pouces"]]}},
{h:"Importer dans LightBurn, Silhouette, Fusion et xTool",p:[
"LightBurn : exportez en millimètres, une couche par couleur, puis Fichier → Importer en confirmant que l'unité d'import DXF de LightBurn est aussi en millimètres. Affectez chaque couche à découper, marquer ou graver et mesurez la largeur totale avant de lancer le travail sur votre graveur laser.",
"Silhouette Studio Basic : l'édition gratuite ouvre le DXF mais pas le SVG, raison habituelle de convertir. Ouvrez le DXF dans Studio puis refixez aussitôt la largeur du motif dans son panneau de taille, car l'import DXF n'y garde pas la taille de façon fiable. Ensuite seulement, réglages de découpe par couche et vérification sur votre tapis de 30,5 × 30,5 cm.",
"Fusion 360 et AutoCAD : insérez ou ouvrez le DXF et vérifiez d'abord que les unités déclarées correspondent à celles du dessin. Les polylignes fermées deviennent des profils d'esquisse ; les tracés ouverts, non. xTool Creative Space : import en millimètres, largeur affichée vérifiée, puis procédé de chaque couche."]},
{h:"Le contrôle, en mots simples",p:["Le contrôle tourne avant le téléchargement, source encore ouverte dans votre éditeur. Il donne le nombre de tracés et les dimensions réelles des contours, puis signale quatre problèmes corrigeables."],list:[
"Tracés ouverts : des extrémités qui ne se rejoignent pas. La machine fait une fente, pas une forme fermée, et la pièce ne tombe pas. Fermez le tracé dans l'éditeur.",
"Lignes en double : le même contour empilé sur lui-même. Le laser découpe deux fois et brûle les bords ; la lame redécoupe la même ligne. Supprimez la copie.",
"Formes minuscules : des détails plus petits que ce que lame, kerf ou fraise peuvent reproduire. Agrandissez, simplifiez ou retirez-les exprès.",
"Texte ignoré : le texte n'est pas converti (ci-dessous). Le compteur évite qu'un lettrage disparaisse en silence."]},
{h:"Courbes aplaties, masques et texte : les limites honnêtes",p:[
"Les courbes sont aplaties : chaque Bézier et chaque arc devient de courts segments droits de polyligne. La sortie ne contient aucune vraie entité ARC ou CIRCLE. Des segments fins découpent proprement en pratique, mais un flux CAO exigeant un arc exact pour usiner ou mesurer ne l'obtiendra pas ici, et aucun réglage n'y change rien. Les tracés de masque ne sont pas appliqués : une forme cachée en partie par un masque s'exporte entière, y compris la partie invisible ; appliquez ou libérez les masques, ou recadrez en contours réels, avant de convertir. Le texte est ignoré avec alerte, car une ligne de découpe veut des contours, pas des références de police : convertissez le texte en tracés dans Illustrator, Inkscape ou Figma d'abord."]},
{h:"Couches, groupes et symboles réutilisés",p:[
"La structure couleurs et groupes passe en couches DXF : contours rouges de découpe, lignes bleues de marquage et zones noires de gravure restent séparables dans LightBurn, Silhouette Studio ou le logiciel xTool. Gardez une source sensée : une couleur par opération, pas de couleurs décoratives devenant des couches inutiles. Le motif réutilisé est déployé : une forme définie une fois et placée partout avec <use> devient un vrai contour à chaque emplacement et échelle. Rien ne reste en référence que l'import pourrait perdre, et le compteur du contrôle inclut chaque copie : ce qui se découpera vraiment."]},
{h:"Conversion en lot et code collé",p:[
"Ajoutez plusieurs SVG à la fois ; chacun se convertit avec la même largeur, unité et DPI et part dans un seul ZIP. Pratique pour des pièces qui s'assemblent, une planche de stickers découpée ou un dossier d'icônes laser. Lisez le contrôle fichier par fichier : un tracé ouvert dans une pièce se manque facilement en lot. Pas encore de fichier ? Collez du code SVG, y compris venu d'un assistant IA, ou chargez l'exemple pour inspecter couches et contrôle d'abord. Le code collé porte rarement une taille physique fiable : fixez la largeur en mm vous-même."]},
{h:"Outils liés pour l'étape suivante",p:[
"Vous n'avez qu'une image, pas de vectoriel ? Utilisez le <a href='/png-to-dxf-converter/'>convertisseur PNG en DXF</a>, qui vectorise les images en contours de découpe. Redimensionnez un SVG avant conversion avec le <a href='/svg-resizer/'>redimensionneur SVG</a>, inspectez couches et taille dans le <a href='/svg-viewer/'>visionneur SVG</a>, ou créez un motif une couleur par couche dans le <a href='/layered-svg-maker/'>créateur de SVG en couches</a>, dont ce convertisseur garde les couches en DXF."]}],
faq:[
["Est-ce gratuit ? Les fichiers sont-ils envoyés ?","Oui, gratuit et sans compte. La conversion tourne dans votre navigateur : aucun fichier n'est envoyé sur un serveur."],
["Comment convertir un SVG en DXF pour Silhouette ?","Déposez le SVG, saisissez la largeur finale en mm, téléchargez le DXF et ouvrez-le dans Silhouette Studio. Dans Basic, c'est la voie gratuite, car il ouvre le DXF et pas le SVG ; après ouverture, refixez la largeur dans Studio."],
["Pourquoi mon DXF s'est-il importé à la mauvaise taille ?","En général un choc de DPI ou d'unité : 1,333× ou 0,75× mélange 96/72 DPI, 0,9375× vient d'un fichier 90 DPI, 25,4× de millimètres lus en pouces. Reconvertissez avec le bon DPI ou une largeur exacte."],
["Couches et couleurs sont-elles gardées ?","Les couches sont gardées par couleur et groupe. Les couleurs de couche DXF sont approximatives : fiez-vous à la séparation, pas à la valeur exacte."],
["Que devient le texte ?","Les éléments de texte sont ignorés, avec compteur au contrôle. Convertissez le texte en contours dans votre éditeur, puis reconvertissez."],
["Les courbes sortent-elles en vrais arcs ?","Non. Elles sont aplaties en courts segments de polyligne qui découpent proprement, mais sans vraies entités ARC ou CIRCLE."],
["Puis-je convertir plusieurs fichiers à la fois ?","Oui. Ajoutez plusieurs SVG, appliquez une taille et une unité, lisez chaque contrôle et téléchargez un seul ZIP."]]
},
"png-to-dxf-converter":{
lead:"Pour Silhouette Studio Basic, laser et CNC : vectorisez un PNG en contours de découpe fermés à la largeur exacte que vous saisissez, en millimètres ou centimètres. Sans Designer Edition, sans inscription, sans envoi.",
desc:"Convertir PNG en DXF gratuit : contours fermés à la largeur exacte en mm, sans inscription ni envoi, pour Silhouette Studio Basic, laser et CNC.",
def:"Convertir un PNG en DXF, ce n'est pas emballer votre image dans un fichier CAO. C'est vectoriser les formes de l'image et les écrire en polylignes fermées sur des couches nommées, à taille réelle en millimètres ou centimètres, pour qu'une machine de découpe, un laser ou une CNC les suive.",
how:[
["Lire l'image","Déposez un PNG, JPG ou WebP. Les pixels transparents comptent comme fond, et le retrait du fond nettoie un fond uni pour qu'il ne devienne jamais un cadre autour du motif.","Canvas · transparence respectée","compare:Before|After"],
["Séparer en couches","Le mode couleur réduit le motif à 2–8 couleurs, une couche DXF par couleur. Le mode mono utilise un seuil de luminosité pour pochoirs et lettrages.","Couches couleur 2–8 · seuil mono","pal"],
["Nettoyer les contours","Le retrait des points supprime poussières et taches JPEG ; le lissage enlève l'escalier des bords vectorisés. But : des contours collés au motif sans milliers de points inutiles.","Points · lissage","wire"],
["Taille et écriture du DXF","Saisissez la largeur finale en mm ou cm et étiquetez chaque couche Découper, Graver ou Marquer : le rôle va dans le nom de la couche. DXF combiné, ZIP par couleur ou ZIP en lot.","Largeur exacte · polylignes fermées","file:DXF|closed outlines"]],
why:["Pourquoi le DXF, et pourquoi cette vectorisation",[
["Basic ouvre le DXF","Silhouette Studio Basic, l'édition gratuite, ouvre le DXF mais pas le SVG : l'import SVG demande la Designer Edition payante. Le DXF est la voie PNG vers fichier de découpe qui ne coûte rien."],
["Taille réelle, pas en pixels","La largeur saisie est la largeur dans le fichier, unités déclarées. Il doit s'importer déjà à la mesure demandée, pas à une échelle de pixels arbitraire à corriger à l'œil."],
["Contrôlé avant de découper","Le contrôle donne contours et nœuds, plus petit détail en mm à taille finale et alertes de lignes fines, avant de gaspiller une feuille de vinyle."]]],
pdef:"Quatre étapes. Les décisions qui comptent : couches couleur ou mono, et la largeur finale ; le reste est de l'ajustement jusqu'à des contours propres.",
steps:[
["Ajoutez votre image","Déposez un PNG, JPG ou WebP, ou essayez l'exemple pour voir couches et contrôle.","Un original grand et plat vectorise bien mieux qu'un petit flou."],
["Couches ou mono","2–8 couches de couleur, ou mono pour logo, pochoir ou lettrage. Réglez points et lissage jusqu'à des bords propres, détail intact.","Étiquetez chaque couche Découper, Graver ou Marquer dans la liste."],
["Saisissez la largeur finale","Largeur en mm ou cm, puis lisez le contrôle : contours, nœuds, plus petit détail à cette taille, alertes de lignes fines.","Trop fin pour écheniller ou découper ? Simplifiez ou agrandissez."],
["Téléchargez et testez","DXF combiné, ZIP par couleur ou ZIP en lot. Découpe d'essai sur chute d'abord.","Vérifiez une fois la taille importée face à la largeur saisie."]],
cdef:"Les réglages dépendent de l'image, pas de la machine. Partez du tableau, jugez aperçu et contrôle à taille finale.",
table:{cap:"Réglages PNG en DXF par type d'image",cols:["Type d'image","Mode","Couleurs","Seuil","Points","Lissage","Attention à"],rows:[
["Logo une couleur","Mono","—","Automatique","Bas","Moyen","Traits fins qui disparaissent"],
["Logo multicolore","Couches couleur","Comme le motif, 2–8","—","Bas","Moyen","Nuances proches qui fusionnent"],
["Pochoir ou silhouette","Mono","—","Montez jusqu'à plein","Moyen","Moyen","Îlots qui tombent"],
["Dessin au trait ou croquis","Mono","—","Baissez pour traits pâles","Haut pour texture papier","Moyen","Lignes cassées ou doublées"],
["Clipart","Couches couleur","3–6","—","Bas","Moyen","Dégradés qui se coupent bizarrement"],
["Photo","Mono","—","Montez jusqu'à lisible","Haut","Haut","Attendez-vous à deux tons seulement"]]},
bars:{title:"Netteté de vectorisation DXF par type d'image",cap:"Guide de 1 (mauvais) à 5 (excellent) : les formes plates à bords francs vectorisent le mieux ; les photos deviennent des pochoirs deux tons, pas des images ombrées.",max:5,unit:"/5",rows:[["Logo ou lettrage",5],["Clipart",4],["Dessin au trait",4],["Forme de pochoir",4],["Photographie",2]]},
sections:[
{h:"Silhouette Studio Basic ? C'est votre format",p:[
"L'édition gratuite Basic de Silhouette Studio ouvre les DXF, alors qu'ouvrir un SVG demande la Designer Edition payante. Voilà pourquoi ce convertisseur PNG en DXF existe : vectorisez ici et votre PNG devient un fichier de découpe que votre logiciel gratuit peut utiliser, sans payer la mise à niveau juste pour importer.",
"Dans Studio, Fichier → Ouvrir le DXF. Il arrive en contours, pas en remplissages colorés. Vérifiez la taille face à la largeur saisie ; si l'import l'a redimensionnée, fixez la largeur une fois, proportions verrouillées. En multicolore, découpez une couche à la fois ou ouvrez les fichiers du ZIP par couleur à tour de rôle. Matière et lame dans le panneau Envoyer, depuis les réglages de départ de Studio, puis découpe d'essai sur chute : un lettrage vectorisé peut cacher un trait fin qui n'apparaît qu'à l'échenillage du vinyle."]},
{h:"Ça découpera à votre taille ? Lisez le contrôle",p:[
"Une vectorisation parfaite à l'écran peut échouer à 60 mm de large, où un détail confortable devient un cheveu. Le contrôle travaille à votre taille finale : nombre de contours et de nœuds, plus petit détail en millimètres et alerte quand les lignes sont assez fines pour se déchirer, se soulever ou refuser l'échenillage. Prenez l'alerte comme une décision : agrandir, épaissir le motif, retirer du détail fin ou accepter un échenillage soigneux. Trop de nœuds ? Montez lissage ou retrait des points. Les contours sont fermés, jours de O et A en boucles propres."]},
{h:"Découper, graver ou marquer : un travail par couche",p:[
"La couleur seule ne dit pas à la machine quoi faire : chaque couche peut être étiquetée Découper, Graver ou Marquer, écrit dans le nom de la couche DXF. Dans le logiciel laser, vous affectez puissance et vitesse par nom de couche, sans deviner quel contour traverse et lequel n'est qu'une marque de surface. Les couleurs plafonnent à huit exprès : les couleurs de couche DXF utilisent une palette fixe de 255 codes, et des couleurs illimitées créent des centaines de couches quasi identiques mal gérées. Couleurs séparées préférées ? Prenez le ZIP par couleur."]},
{h:"Kerf : pourquoi les assemblages serrés sortent lâches",p:[
"Le kerf est la largeur de matière que le faisceau ou la fraise enlève en passant. Une fente dessinée exactement à la largeur de sa languette finit plus large que le dessin, et l'assemblage bouge. La correction est un décalage, contours de découpe vers l'extérieur et trous vers l'intérieur, d'environ un demi-kerf. Comme plages de départ à tester, beaucoup de lasers de bureau enlèvent environ 0,1–0,3 mm dans contreplaqué fin ou acrylique ; une CNC enlève tout le diamètre de sa fraise. Machine, matière et vitesse déplacent le vrai chiffre : découpez un assemblage d'essai, mesurez, décalez dans le logiciel laser ou FAO. Pour le vinyle Silhouette, le kerf est en général négligeable."]},
{h:"Photos : pochoir ici, gravure ailleurs",p:[
"Une photographie n'a pas de contours, seulement des tons graduels : un DXF tiré d'elle est toujours une simplification. Le mode mono, seuil monté jusqu'à ce que le sujet se lise, donne un pochoir deux tons : fort pour une enseigne portrait ou un gabarit de spray, honnête sur ce qu'il est. Montez points et lissage pour que la texture de peau ne devienne pas des confettis. Vous voulez une photo ombrée gravée ? Ne la forcez pas en DXF : le logiciel laser grave les photos en raster, puissance variée pixel par pixel. Contours de découpe ici ; ombrage là-bas."]},
{h:"Problèmes fréquents de vectorisation DXF",p:["La plupart des mauvais fichiers de découpe viennent de l'image source ou d'un réglage. Associez le symptôme avant de revectoriser au hasard :"],
table:{cap:"Problèmes courants et corrections",cols:["Symptôme","Cause probable","Correction"],rows:[
["Cadre autour du motif","Fond vectorisé comme une forme","Retrait du fond activé, ou PNG transparent"],
["Lignes fines manquantes","Seuil trop haut, ou trop fin à taille finale","Baissez le seuil ; regardez le plus petit détail"],
["Formes fusionnées","Trop peu de couleurs, seuil qui avale les jours","Ajoutez une couche couleur ou inversez le seuil"],
["Découpe dentelée et lente","Trop de nœuds d'une source bruitée","Montez lissage et points ; revérifiez les nœuds"],
["Mauvaise taille à l'import","Échelle d'import différente","Confirmez les unités, fixez la largeur une fois"],
["Centres de pochoir qui tombent","Îlots comme le centre d'un O","Ajoutez des ponts ou police pochoir"],
["Parties blanches manquantes","Motif blanc sur transparence","Fond sombre, ou inversez d'abord"]]}},
{h:"Laser, CNC et choisir le bon convertisseur",p:[
"En laser, des contours fermés sur couches nommées s'importent proprement dans LightBurn et similaires : mettez chaque couche en ligne, remplissage ou marquage là-bas, noms de rôle comme carte, et prévisualisez avant de lancer. En CNC, vous obtenez profils et trous à taille exacte pour construire les trajectoires. Connaissez la limite : de la géométrie, pas des instructions d'usinage. Entrées, points de perçage, attaches et compensations d'outil relèvent de la FAO ; en plasma, l'emplacement du perçage décide si un bord survit.",
"Vous avez déjà un vectoriel ? Sautez la vectorisation avec le <a href='/svg-to-dxf-converter/'>convertisseur SVG en DXF</a>. Sur Cricut, Design Space veut du SVG en couches : <a href='/png-to-svg-for-cricut/'>PNG en SVG pour Cricut</a>. Nettoyez d'abord le motif avec le <a href='/black-and-white-image-to-svg-converter/'>convertisseur image noir et blanc en SVG</a> ou le <a href='/outline-image-to-svg-converter/'>convertisseur contour d'image en SVG</a>, puis revenez ici pour le DXF à taille exacte."]}],
faq:[
["Ça marche dans Silhouette Studio Basic sans Designer Edition ?","Oui, c'est l'intérêt du format. Basic ouvre le DXF, alors que l'import SVG est une fonction Designer Edition. Ouvrez le DXF dans Studio, vérifiez la taille et découpez."],
["Comment convertir un PNG en DXF gratuitement et sans envoi ?","Déposez le PNG ici, choisissez couches ou mono, saisissez la largeur en mm et téléchargez le DXF. Gratuit, sans inscription, et la vectorisation tourne dans votre navigateur : l'image n'est pas envoyée."],
["Quelle taille aura le DXF ?","La largeur saisie, en mm ou cm, unités déclarées dans le fichier ; la hauteur suit les proportions. Si votre logiciel importe à une autre échelle, fixez la largeur une fois là-bas, proportions verrouillées."],
["Les contours sont-ils fermés, jours de lettres compris ?","Oui. Les formes sont des polylignes fermées et les jours, comme le centre d'un O ou d'un A, des boucles fermées propres : machines et FAO voient des profils complets."],
["Puis-je convertir une photo en DXF ?","En pochoir deux tons, oui : mode mono, seuil monté jusqu'à ce que le sujet se lise. Pour une photo gravée ombrée, chargez l'image en raster dans le logiciel laser."],
["Couches couleur et ZIP, comment ça marche ?","Une couche par couleur, huit maximum, chacune étiquetable Découper, Graver ou Marquer dans son nom. DXF combiné, ZIP d'un DXF par couleur, ou lot de plusieurs images en un ZIP."],
["Quels formats d'image puis-je utiliser ?","PNG, JPG et WebP. Le PNG vectorise le plus proprement : pas de bruit de compression et transparence respectée. Le JPG convient au plat, mais peut demander plus de retrait de points sur les bords."]]
}
};
