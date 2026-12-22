// pt content for text + stencil tools — vinil/estêncil-led, cm/mm, decimal commas.
// Only shipped features claimed. No font library, no editable-text export, no stencil
// bridges in the text tool, no multi-tone layers, no AI background removal, no HEIC.
// Sizes/counts are guidance, not measured stats.
module.exports = {
 "text-to-svg-converter": {
  "lead": "Texto para SVG para a sua plotter de recorte: escreva a sua frase, escolha a fonte e a curva e baixe-a como traçados puros, sem nenhum elemento de texto no arquivo. A máquina recorta exatamente o que você vê, mesmo num computador sem a sua fonte.",
  "desc": "Texto para SVG em vinil: escreva a frase, carregue a sua fonte, solde as letras, curva em arco, SVG, DXF e PNG. Grátis, sem enviar arquivos.",
  "def": "Uma frase em SVG só está pronta para recortar quando as letras são contornos, não texto: senão, o programa de recorte substitui a fonte que falta por outra qualquer. Aqui cada letra vira um traçado, a largura final define-se em centímetros e um relatório avisa se os olhos das letras e os traços finos sobrevivem à remoção do excesso.",
  "how": [
   ["Escreva a sua frase", "Várias linhas, se quiser. Escolha um estilo das fontes do seu dispositivo ou carregue a sua fonte TTF, OTF, WOFF ou WOFF2: é lida localmente, nunca enviada.", "Várias linhas · a sua fonte", "pal"],
   ["Forma e alinhamento", "Ajuste tamanho, espaçamento entre letras, entrelinha e alinhamento, curve a frase em arco se o desenho pedir e escolha a cor de preenchimento para a prévia.", "Arco · espaçamento", "vec"],
   ["Solde ou contorne", "Solde as letras que se sobrepõem numa só linha de recorte — os olhos do e e do a mantêm-se — ou gere a versão vazada, só contorno. O relatório mostra traçados, nós, menor detalhe e olhos.", "Soldadura · relatório prévio", "bars:Traçados|Nós|Olhos"],
   ["Baixe em tamanho real", "Indique a largura final em cm, mm ou polegadas: fica exata no arquivo. Exporte em SVG, em DXF para Silhouette e laser e em PNG para a prévia.", "SVG · DXF · PNG", "file:SVG|Frase"]
  ],
  "why": ["Porquê criar a frase aqui e não no programa de recorte", [
   ["Nenhuma fonte substituída", "O arquivo contém só traçados, sem texto. Quem o abrir recorta as suas letras, não a fonte de recurso do computador dele."],
   ["Excesso verificado antes", "Os avisos abaixo de 1,6 mm de peça e 0,8 mm de traço chegam antes do download, quando o vinil ainda não foi desperdiçado."],
   ["A sua fonte fica consigo", "A fonte carregada é lida apenas no seu navegador. Sem envios, sem conta e sem marca de água no arquivo de recorte."]
  ]],
  "pdef": "Quatro passos da frase escrita ao arquivo de recorte em tamanho real. O passo que quase sempre falta — verificar olhos e traços finos antes de recortar — está incluído.",
  "steps": [
   ["Escreva e escolha a fonte", "Digite o texto, em várias linhas se preciso. Pegue um estilo das fontes do dispositivo ou carregue a sua fonte como TTF, OTF, WOFF ou WOFF2.", "A lista depende do dispositivo: uma fonte comprada carrega-se melhor como arquivo."],
   ["Espaços, arco e cor", "Afine tamanho, espaçamento, entrelinha e alinhamento. Para canecas e coroas, curve em arco; escolha o preenchimento conforme o vinil.", "Nas fontes manuscritas, reduza um pouco o espaçamento para as letras se tocarem e soldarem."],
   ["Solde, contorne, leia o relatório", "Solde as sobreposições para evitar linhas internas, ou ative o contorno vazado. Depois leia traçados, nós, menor detalhe e número de olhos.", "Os avisos abaixo de 1,6 mm e 0,8 mm são orientativos para o vinil comum: recortar maior resolve quase tudo."],
   ["Largura e download", "Indique a largura final em cm, mm ou polegadas e baixe em SVG, DXF ou PNG. A largura fica exata no arquivo, sem retoques depois.", "DXF para Silhouette Studio Basic, SVG para Cricut e laser."]
  ],
  "cdef": "O relatório julga a frase na largura realmente recortada: um olho limpo a 25 cm pode fechar-se a 8 cm numa caneca. Os limites abaixo são orientativos para vinil de recorte e termocolante comuns, não barreiras rígidas.",
  "table": {
   "cap": "Avisos do relatório e o que fazer com cada um (orientativo, em tamanho final)",
   "cols": ["Aviso", "Aparece quando", "Solução habitual"],
   "rows": [
    ["Peças minúsculas", "Uma peça tem menos de 1,6 mm, como o ponto do i", "Recortar maior ou escolher uma fonte mais grossa"],
    ["Traços finos", "Um traço tem menos de 0,8 mm, como um fio", "Usar um peso mais negrito ou aumentar a largura"],
    ["Olhos pequenos", "Os interiores de e, a ou o ficam muito estreitos", "Recortar maior ou escolher olhos mais abertos"],
    ["Sobreposições sem soldar", "As letras tocam-se e as linhas internas seriam recortadas", "Ativar a soldadura para recortar só o contorno exterior"],
    ["Licença por confirmar", "A sua fonte talvez não permita uso comercial", "Verificar a licença: a ferramenta não a pode conceder"]
   ]
  },
  "bars": {
   "title": "Larguras finais comuns para uma frase",
   "cap": "Orientativo, pela prática comum, não uma norma: quem decide é a superfície a prensar ou colar — meça-a e indique a largura exata.",
   "rows": [["Caneca ou copo", 8], ["Ecobag", 20], ["Peito de camiseta", 25], ["Costas de moletom", 30], ["Faixa ou placa", 60]],
   "max": 60,
   "unit": "cm"
  },
  "sections": [
   {
    "h": "Traçados, não texto: a armadilha da fonte substituída",
    "p": [
     "Em casa o arquivo estava perfeito; no programa da cliente aparece de repente outra letra. A causa é quase sempre a mesma: o SVG ainda continha texto e, onde a fonte falta, é substituída em silêncio. Num desenho vendido, isso não é um detalhe, é uma reclamação.",
     "Aqui cada letra vira um contorno; não resta nenhum elemento de texto, e o mesmo vale para o DXF e o PNG. O preço, dito com clareza: o texto já não se edita dentro do arquivo. Mudar uma palavra é regenerar a frase aqui — um minuto em troca da certeza de nunca ver uma fonte estranha no seu desenho."
    ]
   },
   {
    "h": "Carregue a sua fonte sem a entregar a ninguém",
    "p": [
     "Os estilos propostos vêm das fontes do seu dispositivo: não é uma biblioteca enorme, é o que já está instalado. Para o resto, carregue o seu arquivo de fonte — TTF, OTF, WOFF ou WOFF2 — lido no navegador e enviado para lado nenhum. A manuscrita comprada para a loja fica no seu computador.",
     "Duas coisas continuam suas. A licença, primeiro: vender arquivos ou camisetas prensadas depende dela, e esta ferramenta não a pode verificar nem conceder. Depois o peso: os fios finos são elegantes no ecrã e partem ao remover o excesso. O relatório avisa abaixo de 0,8 mm em tamanho final; ouça-o antes de carregar a base de corte."
    ]
   },
   {
    "h": "Soldar letras: quando a manuscrita se toca",
    "p": [
     "As fontes manuscritas vivem de letras encadeadas. Sem soldar, a plotter recorta cada sobreposição como linha interna: ficam fendas que abrem na prensa ou prendem ao tirar o excesso. A soldadura funde as sobreposições num único contorno exterior, mantendo os olhos: o interior do e, do a e do o não é preenchido.",
     "Ao lado está o contorno vazado: fica só a faixa do perfil, muito pedido em palavras grandes em moletom, onde uma superfície cheia ficaria rígida. Essa faixa também se limpa do excesso e em largura pequena desce depressa abaixo de 0,8 mm; daí o aviso. Se tem uma imagem e não uma frase, o lugar dela é o <a href='/'>conversor principal de PNG para SVG</a>."
    ]
   },
   {
    "h": "O arco para canecas, coroas e placas redondas",
    "p": [
     "Uma frase em arco — curvada sobre uma coroa ou sob um motivo — é metade de uma loja de vinil. Aqui um controle curva a linha, sem rodar letra a letra; espaçamento e entrelinha continuam ajustáveis e várias linhas curvam juntas.",
     "Limite honesto: é um arco aberto, não um círculo fechado; rodear uma placa redonda pede outra ferramenta. E com escritas ligadas como árabe ou urdu, a linha reta mantém as ligações, mas o arco pode quebrá-las: confirme a prévia antes de recortar."
    ]
   },
   {
    "h": "Tamanho real em centímetros: medir, indicar, recortar",
    "p": [
     "A largura final indica-se em cm, mm ou polegadas e fica exata no arquivo. Parece óbvio, não é: muitas frases chegam em pixels e esticam-se no programa, onde 25 cm viram 24,3 sem ninguém reparar. Aqui mede uma vez, indica e importa certo.",
     "O tamanho também decide a limpeza do excesso, por isso o relatório calcula em tamanho final: traçados, nós, menor detalhe e olhos, avisos abaixo de 1,6 mm e 0,8 mm. Um ponto do i de 1,2 mm é uma escolha, não uma proibição. Tamanhos para Cricut em <a href='/png-to-svg-for-cricut/'>PNG para SVG para Cricut</a>."
    ]
   },
   {
    "h": "Problemas frequentes da frase",
    "p": ["Quase todos os defeitos são um ajuste, não a fonte:"],
    "list": [
     "Fendas ou linhas internas nas letras: as sobreposições foram recortadas. Ative a soldadura e baixe de novo; fica só o contorno exterior.",
     "Olhos fechados ao tirar o excesso: a frase é pequena demais para essa fonte. Aumente a largura ou escolha interiores mais abertos; o relatório conta-os.",
     "A fonte não se parece com a esperada: os estilos vêm do seu dispositivo. Carregue a sua em TTF, OTF, WOFF ou WOFF2; é lida localmente.",
     "Letras árabes ou urdu separadas no arco: mantenha a linha reta, onde as ligações aguentam, e confirme sempre a prévia em arco.",
     "Frase estreita ou larga demais: espaçamento e entrelinha têm os seus controles. Ajuste primeiro as distâncias, indique depois a largura final.",
     "Falta uma versão estêncil com pontes: aqui não existe. Para um estêncil pronto para spray a partir de uma imagem, veja o <a href='/image-to-stencil-generator/'>gerador de estêncil</a>."
    ]
   },
   {
    "h": "Privado por desenho, e o lugar das outras ferramentas",
    "p": [
     "Tudo acontece no seu navegador: texto, fonte e exportação não saem do computador, sem conta nem marca de água. A ferramenta é gratuita, com limites ditos com clareza: sem biblioteca enorme, sem texto editável no arquivo, sem pontes de estêncil.",
     "Para várias cores, um vinil por camada, veja a <a href='/layered-svg-maker/'>ferramenta de camadas de cor</a>. Uma imagem vetoriza-se no <a href='/'>conversor principal</a> e um estêncil para spray ou tatuagem sai do <a href='/image-to-stencil-generator/'>gerador de estêncil</a>. A frase, aqui."
    ]
   }
  ],
  "faq": [
   ["O SVG guarda texto editável?", "Não, e é de propósito. Cada letra vira um traçado, sem elementos de texto: nenhum programa pode substituir uma fonte em falta. Mudar uma palavra é regenerar a frase aqui."],
   ["Posso usar a minha fonte?", "Sim. Carregue um arquivo TTF, OTF, WOFF ou WOFF2; é lido no navegador, nunca enviado. Sem arquivo, os estilos vêm das fontes do dispositivo: não há uma grande biblioteca."],
   ["Posso usá-la comercialmente?", "Quem decide é a licença da sua fonte, não esta ferramenta. Antes de vender arquivos ou peças prensadas, confirme que ela permite. A ferramenta não pode conceder direitos."],
   ["O que faz exatamente a soldadura?", "Funde as letras que se sobrepõem num único contorno exterior, para a plotter não recortar linhas internas. Os olhos — o interior de e, a, o — mantêm-se."],
   ["Posso fazer texto em círculo fechado?", "Não. Há um arco aberto para cima ou para baixo, como em canecas e coroas. Rodear uma placa redonda pede outra ferramenta."],
   ["Porquê os avisos a 1,6 mm e 0,8 mm?", "São referências orientativas para vinil comum em tamanho final: mais fino, parte ou prende ao tirar o excesso. Avisos, não proibições; recortar maior resolve quase tudo."],
   ["Árabe ou urdu funcionam?", "Em linha reta, a forma ligada das letras mantém-se como o navegador a compõe. O arco pode quebrar as ligações: confirme a prévia antes de recortar."]
  ]
 },
 "image-to-stencil-generator": {
  "lead": "Imagem para estêncil: transforme uma foto ou um motivo num estêncil de uma só cor, com pontes para as ilhas — como o interior de um O — não caírem no recorte. Em SVG e DXF para a plotter, ou em PDF em folhas para imprimir e recortar à mão.",
  "desc": "Estêncil a partir de uma imagem: ilhas detectadas, pontes automáticas, SVG, DXF e PDF imprimível em tamanho real. Grátis, sem envios.",
  "def": "Um estêncil raramente falha pelo motivo; falha pelas ilhas: peças rodeadas pela zona recortada que, sem ligação, caem — o interior de um O, um olho, o ponto sobre o i. Aqui as ilhas são detectadas, ligadas com pontes da largura escolhida e contadas antes e depois.",
  "how": [
   ["Solte a sua imagem", "Carregue a foto ou o motivo e leve-o a um preto e branco limpo com limiar, contraste, inverter, limpar manchas e suavização. Luz forte e fundo calmo ajudam mais que qualquer controle.", "Limiar · contraste · inverter", "pal"],
   ["Escolha o modo", "Os modos tatuagem, spray e artesanato partem de valores diferentes de detalhe e largura das pontes; depois, cada controle continua manual.", "Tatuagem · spray · artesanato", "vec"],
   ["Confira ilhas e pontes", "A detecção conta as ilhas antes e depois das pontes automáticas. Ajuste a largura em mm ou desligue-as; o relatório avisa sobre pontes finas e detalhes minúsculos.", "Ilhas antes/depois · pontes em mm", "bars:Ilhas|Pontes|Detalhe"],
   ["Baixe em tamanho real", "Indique a largura final em cm, mm ou polegadas e baixe em SVG, DXF ou PNG, ou em PDF em folhas A4 ou Letter com sobreposição, marcas de registro e barra de conferência de 50 mm.", "SVG · DXF · PDF imprimível", "file:SVG|Estêncil"]
  ],
  "why": ["Porquê fazer o estêncil aqui e não a olho", [
   ["As ilhas não caem", "As pontes automáticas ligam as peças fechadas ao resto do estêncil, contadas antes e depois, não adivinhadas."],
   ["Grande formato sem plotter", "O PDF em folhas distribui o estêncil em tamanho real por A4 ou Letter, com sobreposição e marcas para montar alinhado."],
   ["A sua imagem fica consigo", "A conversão acontece no navegador: sem envios, sem conta, sem marca de água, nem num projeto de tatuagem."]
  ]],
  "pdef": "Quatro passos da imagem ao estêncil pronto para spray ou recorte. O passo mais demorado à mão — encontrar cada ilha e ligá-la — está incluído.",
  "steps": [
   ["Carregue e passe a preto e branco", "Solte o motivo, ajuste limiar e contraste até ler-se limpo. Inverta se o estêncil deve pintar ao contrário; limpe manchas e suavize bordas em escada.", "Uma foto com luz forte sobre fundo calmo vence qualquer controle."],
   ["O modo como ponto de partida", "Escolha tatuagem, spray ou artesanato: cada um parte com detalhe e largura de pontes sensatos. Depois afine conforme o material.", "Para spray, menos detalhe e pontes mais largas que para tatuagem."],
   ["Conte ilhas, posicione pontes", "Leia o contador: ilhas antes e depois. Ajuste a largura em mm conforme material e tamanho, ou desligue as pontes se não forem precisas. Ouça os avisos de pontes finas.", "Uma ponte que aguenta em cartão pode partir numa película fina: escolha pelo material."],
   ["Largura e download", "Indique a largura final em cm, mm ou polegadas. SVG ou DXF para plotter e laser, PNG como prévia, ou o PDF em folhas para imprimir, montar e recortar.", "No PDF, meça primeiro a barra de 50 mm: se der 50, está tudo em escala."]
  ],
  "cdef": "O relatório julga o estêncil na largura realmente recortada: uma ponte de 2 mm aguenta em cartão e pode partir em película fina, e um detalhe limpo a 40 cm fecha-se a 12 cm. Os limites são orientativos para materiais comuns, não barreiras rígidas.",
  "table": {
   "cap": "Avisos do relatório e o que fazer com cada um (orientativo, em tamanho final)",
   "cols": ["Aviso", "Aparece quando", "Solução habitual"],
   "rows": [
    ["Ilhas sem ponte", "Peças fechadas não estão ligadas a nada", "Ativar as pontes automáticas ou alargá-las"],
    ["Pontes finas", "Uma ponte é muito estreita para o material e o tamanho", "Aumentar a largura em mm ou recortar maior"],
    ["Detalhes minúsculos", "O menor detalhe é muito fino em tamanho final", "Ajustar o limiar, suavizar mais ou trabalhar maior"],
    ["Foto plana", "Pouco contraste, fundo cheio, o motivo desfaz-se", "Luz mais forte, fundo calmo, depois reajustar o contraste"],
    ["Escala do PDF errada", "A barra de conferência não mede 50 mm", "Imprimir a 100 por cento, não Ajustar, e repetir"]
   ]
  },
  "bars": {
   "title": "Larguras finais comuns para um estêncil",
   "cap": "Orientativo, pela prática comum, não uma norma: quem decide é a superfície — braço, bolsa, parede — meça-a e indique a largura exata.",
   "rows": [["Estêncil de tatuagem", 10], ["Bolsa ou camiseta", 20], ["Almofada ou placa", 30], ["Quadro pequeno de parede", 45], ["Motivo grande de parede", 80]],
   "max": 80,
   "unit": "cm"
  },
  "sections": [
   {
    "h": "Ilhas e pontes: o que falta quando já é tarde",
    "p": [
     "Todo estêncil é uma folha furada, e alguns furos rodeiam por completo um pedaço de folha: uma ilha, como o interior de um O ou o brilho de um olho. Sem ligação, cai no recorte e ali pinta-se uma mancha em vez de uma forma. À mão, escapa sempre uma.",
     "Aqui a detecção conta as ilhas antes e depois das pontes automáticas. Uma ponte é uma faixa de material que liga a ilha ao resto; a largura ajusta-se em mm conforme cartão ou película, e pode desligar-se se preferir posicioná-las você. O relatório acrescenta o menor detalhe e o aviso de pontes finas."
    ]
   },
   {
    "h": "Da foto ao estêncil: a luz vence os controles",
    "p": [
     "Nenhuma IA recorta a sua foto aqui: sem remoção de fundo nem camadas de tons, só um preto e branco honesto de limiar e contraste. Funciona muito bem se a foto colaborar — luz forte e lateral, fundo calmo, sombras limpas — e desfaz-se em manchas se não colaborar.",
     "A ordem que funciona: contraste até separar luzes e sombras, limiar até o motivo aguentar, limpar manchas contra o ruído JPEG, suavização contra bordas em escada. Inverter muda o que se pinta; em motivo escuro costuma ser o clique decisivo. O HEIC exporta-se antes como JPG ou PNG."
    ]
   },
   {
    "h": "Tatuagem, spray, artesanato: três modos, três equilíbrios",
    "p": [
     "Os modos são pontos de partida: tatuagem parte mais fino, pontes estreitas, porque se transfere para a pele sem pintar através; spray parte mais grosso, pontes largas, porque a tinta infiltra-se sob bordas finas; artesanato fica no meio, para papel e tecido.",
     "Depois tudo continua manual; quem decide é o material: pontes de 2 mm aguentam em película de estêncil e ondulam em papel fino. Na dúvida, pinte um teste em tamanho final numa sobra: cinco minutos que salvam uma parede. Para cor em camadas, a <a href='/layered-svg-maker/'>ferramenta de camadas</a>."
    ]
   },
   {
    "h": "Estêncil grande, impressora pequena: o PDF em folhas",
    "p": [
     "Nem todo estêncil exige plotter. O PDF distribui o motivo em tamanho final por folhas A4 ou Letter, com sobreposição, marcas de registro, etiqueta por página e barra de conferência de 50 mm. Imprimir, montar, recortar: um estêncil de parede de 80 cm sai de uma impressora comum.",
     "Dois gestos decidem a escala: imprimir a 100 por cento ou Tamanho real, nunca Ajustar, e medir a barra com régua — 50 mm e está tudo certo. A sobreposição dá superfície de cola sem perder linhas: corte a borda branca na marca e assente a folha sobre a seguinte."
    ]
   },
   {
    "h": "Tamanho real em centímetros, e os arquivos que saem",
    "p": [
     "A largura final indica-se em cm, mm ou polegadas e fica exata no SVG, no DXF e no PDF. Num estêncil importa mais que noutras coisas: uma tatuagem saída 2 cm maior não é um rascunho, é outra tatuagem. Meça o lugar e indique a medida, sem esticar depois.",
     "O SVG vai para Cricut e laser, o DXF para Silhouette Studio Basic, o PNG serve de prévia. Para Silhouette a partir de imagens ajuda o <a href='/png-to-dxf-converter/'>conversor de PNG para DXF</a>. E o relatório, em tamanho final, diz se o menor detalhe ainda pinta ou já se fecha."
    ]
   },
   {
    "h": "Problemas frequentes do estêncil",
    "p": ["Quase todos os defeitos são luz, limiar ou largura das pontes:"],
    "list": [
     "Pedaços caem no recorte: são ilhas sem ligação. Ative as pontes automáticas e compare o contador antes e depois.",
     "O motivo desfaz-se em manchas: pouco contraste ou fundo cheio. Foto nova com luz forte sobre fundo calmo, depois reajuste limiar e limpeza.",
     "As pontes partem no material: alargue em mm ou use mais rígido. O aviso é orientativo; o material tem a última palavra.",
     "A tinta infiltra-se sob as bordas: assente o estêncil bem plano, pulverize em véu de longe em vez de inundar, simplifique o detalhe fino em tamanho pequeno.",
     "O PDF sai pequeno demais: estava Ajustar em vez de 100 por cento. Meça a barra, corrija, reimprima.",
     "Faltam cor ou cinzentos: este estêncil é de uma só camada, de propósito. Os tons vão para a <a href='/layered-svg-maker/'>ferramenta de camadas</a>, uma frase para o <a href='/text-to-svg-converter/'>conversor de texto para SVG</a>."
    ]
   },
   {
    "h": "Privado por desenho, e o lugar das outras ferramentas",
    "p": [
     "Tudo acontece no navegador: a imagem nunca é enviada, sem conta nem marca de água em nenhum arquivo. A ferramenta é gratuita, limites ditos com clareza: uma camada em vez de vários tons, o limiar em vez do recorte com IA, sem HEIC.",
     "Uma frase como estêncil começa melhor como texto, no <a href='/text-to-svg-converter/'>conversor de texto para SVG</a>. Vetorizar apenas vai para o <a href='/'>conversor principal</a>, a cor em camadas para a <a href='/layered-svg-maker/'>ferramenta de camadas</a>. O estêncil com pontes, aqui."
    ]
   }
  ],
  "faq": [
   ["O que é uma ilha e para que servem as pontes?", "Uma ilha é um pedaço de material totalmente rodeado pela zona recortada, como o interior de um O. Sem uma ponte — uma faixa que o liga ao resto — cai. A ferramenta detecta as ilhas e posiciona as pontes automaticamente; a largura ajusta-se em mm."],
   ["Posso desligar as pontes?", "Sim, por completo: se o motivo não tiver ilhas, ou se preferir posicioná-las no programa de recorte. O contador antes e depois mostra o que o automático teria feito."],
   ["Funciona sem plotter?", "Sim. O PDF em folhas distribui o estêncil em tamanho final por A4 ou Letter, com sobreposição, marcas de registro e etiqueta por página. Imprimir, montar, recortar. A barra de 50 mm confirma a escala."],
   ["Que imagens funcionam melhor?", "Motivos com luz forte, contraste limpo e fundo calmo. Sem remoção de fundo com IA: limiar e contraste separam motivo e fundo, por isso uma boa foto ajuda mais que qualquer controle. O HEIC não é lido; exporte-o como JPG ou PNG."],
   ["Qual a diferença entre tatuagem, spray e artesanato?", "Pontos de partida de detalhe e largura das pontes: tatuagem mais fino, spray mais grosso com pontes largas, artesanato no meio. Depois, cada controle continua manual."],
   ["Existem estênceis multicoloridos ou de vários tons?", "Não: este é de uma só camada e uma só cor, de propósito. Para uma camada por vinil, use a ferramenta de camadas."],
   ["A minha imagem é enviada para algum lado?", "Não. A conversão acontece inteiramente no navegador, sem conta nem marca de água. SVG, DXF, PNG e PDF nascem no seu computador."]
  ]
 }
};
