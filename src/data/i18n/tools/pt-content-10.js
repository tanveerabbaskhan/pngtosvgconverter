module.exports={
"layered-svg-maker":{
lead:"Transforme uma imagem plana em SVG em camadas, uma camada de corte por cor, ou separe um SVG que você já tem em camadas limpas. Defina a largura exata em cm ou mm, escolha sobreposto ou encaixado e baixe cada camada em SVG ou DXF.",
desc:"Crie SVG em camadas grátis: separe imagem ou SVG por cores, sobreposto ou encaixado, tamanho exato em cm e SVG e DXF por camada.",
def:"Um SVG em camadas guarda a arte como grupos de caminhos separados, um grupo para cada cor de material que você vai cortar. Cada cor vai numa folha de vinil, termocolante ou papel cartão, começando pela camada de baixo. Aqui há dois caminhos: vetorizar uma imagem plana por áreas de cor ou separar os caminhos que já estão dentro de um SVG.",
how:[
["Agrupe a imagem por cor","A imagem é reduzida às cores do controle, de 2 a 12, e cada área vira sua camada. Menos cores cortam e depilam bem melhor.","Redução de cor · vetorização","pal"],
["Separe um SVG que já tem","Num SVG existente, os caminhos são separados por cor de preenchimento e grupo: uma camada por cor, sem vetorizar de novo.","Caminhos SVG · por cor/grupo","wire"],
["Decida a sobreposição","Sobreposto mantém cada camada inteira, com as cores de cima sobre a de baixo. Encaixado recorta a forma de cima da camada inferior: lado a lado, uma espessura só.","Sobreposto · encaixado","compare:Stacked|Knockout"],
["Tamanho e exportação","Informe a largura em cm ou mm, adicione marcas de registro se quiser e baixe o SVG completo, camadas avulsas ou um ZIP por camadas.","cm · mm · ZIP","file:SVG|layered"]],
why:["Por que montar as camadas aqui, e não no programa de corte",[
["Dois pontos de partida","Vetorize uma imagem ou separe um SVG baixado, no mesmo lugar."],
["Arquivo seu, sem trava","SVG e DXF por camada, sem camadas presas num app só: Cricut, Silhouette, Brother ou laser."],
["Problema aparece cedo","Contagem de caminhos e nós expõe a cor detalhada demais antes de gastar vinil."]]],
pdef:"Quatro passos, da imagem plana ou do SVG bagunçado às camadas em ordem de corte. O que mais pesa: número de cores e sobreposto ou encaixado.",
steps:[
["Adicione imagem ou SVG","Uma imagem para vetorizar ou um SVG para separar por cor e grupo. Sem arquivo? Carregue a imagem de exemplo.","Arte plana e marcante gera camadas melhores que foto detalhada."],
["Cores e limpeza","Escolha de 2 a 12 cores, ative remover fundo para ele não cortar como retângulo e oculte camadas para ver o que há embaixo.","Comece baixo: quase todo vinil funciona com 2 a 5 cores."],
["Sobreposição e tamanho","Sobreposto ou encaixado, largura em cm ou mm e marcas de registro se alinhar preocupa.","Confira a largura na sua base de corte, na tabela abaixo."],
["Baixe as camadas","SVG com tudo, SVG ou DXF por camada, ou o ZIP com os dois. Várias artes? Lote num ZIP só.","O Silhouette Studio Basic não abre SVG: lá, use DXF."]],
cdef:"A largura decide se cabe na base e o tamanho final na camiseta ou no copo. Os máximos abaixo deixam uma margem pequena; trate como guia e confirme na sua base.",
table:{cap:"Bases de corte e largura máxima prática (guia: confira a sua)",cols:["Base","Medida da base","Largura máxima prática","Uso típico"],rows:[
["Cricut Joy","11,4 × 16,5 cm","Cerca de 10,8 cm","Etiquetas, adesivos pequenos, cartões"],
["Cricut Joy Xtra","21,6 × 30,5 cm","Cerca de 21 cm","Adesivos e artes pequenas de camiseta"],
["Explore / Maker","30,5 × 30,5 cm","Cerca de 29,2 cm","Camisetas, placas, caixas de sombra"],
["Explore / Maker longa","30,5 × 61 cm","Cerca de 29,2 cm de largura, mais longa que alta","Faixas e adesivos compridos"]]},
bars:{title:"Camadas típicas por tipo de projeto",cap:"Guia, não limite medido: quase toda arte fica bem abaixo do máximo de 12 cores, e menos camadas depilam e alinham mais fácil.",rows:[["Logo simples",2],["Adesivo para copo",3],["Arte termocolante de camiseta",4],["Caixa de sombra em papel cartão",5],["Clipart detalhado",8]],max:12,unit:"camadas"},
sections:[
{h:"Duas entradas: vetorizar imagem ou separar SVG",p:[
"Quase toda ferramenta de camadas só aceita imagem, e você fica na mão quando um SVG baixado chega como centenas de pedacinhos em cores quase iguais. Aqui as duas entradas caem na mesma lista. A imagem é vetorizada área por área; o SVG não é refeito: os caminhos são agrupados por cor e grupo, com as bordas intactas.",
"Essa segunda via é o conserto: 23 tons de vermelho viram uma camada ao baixar o número de cores, e a contagem de caminhos e nós mostra qual cor carrega o detalhe. Arte plana vetoriza melhor: <a href='/clipart-to-svg-converter/'>clipart</a> e <a href='/logo-to-svg-converter/'>logos</a> simples geram camadas mais limpas que fotos, onde o degradê obriga a inventar fronteiras."]},
{h:"Sobreposto ou encaixado? Quem decide é o material",p:["Sobreposto: camada inteira, cor de cima prensada ou colada sobre a de baixo completa. Encaixado: a forma de cima é recortada da camada inferior, cada cor toca a superfície e tudo fica com uma espessura só."],
table:{cap:"Sobreposto ou encaixado por material (guia geral)",cols:["Material / projeto","Costuma ser","Por quê"],rows:[
["Termocolante (HTV) em camiseta","Sobreposto","As camadas prensam uma sobre a outra; poucas, para a arte continuar flexível."],
["Adesivo de vinil","Encaixado","Uma espessura assenta mais plana em vidro, copos e carros, sem degrau."],
["Papel cartão, caixas de sombra","Sobreposto","Cada folha é uma camada inteira; a profundidade vem do espaçamento."],
["Infusible Ink","Encaixado","A cor precisa tocar a peça; sobreposição bloqueia a transferência."]]}},
{h:"Marcas de registro: alinhar sem adivinhar",p:[
"Vinil em camadas falha no alinhamento, não no corte. As marcas de registro põem quadradinhos na mesma posição em cada camada: corte cada cor com os seus, alinhe sob a máscara de transferência e retire por último, ao depilar o excesso. Elas vão em cada arquivo por camada, SVG e DXF, e servem de teste de escala: meça um quadrado após importar; se a medida conhecida não bate, a importação reescalou a arte. Cor errada se corrige no <a href='/svg-color-changer/'>trocador de cores SVG</a>, sem refazer camadas."]},
{h:"Lote: camisetas de equipe e encomendas repetidas num ZIP",p:[
"Para uma camiseta vai; para doze, dói. O modo em lote aplica o mesmo número de cores, sobreposição, largura e unidade a várias imagens e devolve um ZIP só, uma pasta por arte com SVG e DXF por camada. Confira primeiro a arte mais detalhada, a pior de depilar, e lembre que largura igual dá alturas diferentes para nomes longos e curtos. Para enviar ao Design Space, veja <a href='/png-to-svg-for-cricut/'>PNG para SVG para Cricut</a>."]},
{h:"Problemas comuns em arquivo em camadas",p:["Quase todo problema de camada tem poucas causas:"],list:[
"Camadas fundidas numa cor só: achatou na importação ou dois preenchimentos são quase iguais. Desagrupe ao enviar; se continuar, baixe o número de cores.",
"Retângulo branco cortando em volta: o fundo virou camada. Ative remover fundo e oculte camadas até nenhuma ocupar a arte inteira. Isso também limpa o branco dentro de O, A e R.",
"Importou gigante ou minúsculo: largura numa unidade, leitura em outra, geralmente mm como polegada. Redigite na unidade certa e confira pelos quadrados de registro.",
"Caminhos demais ou arquivo recusado: vetorização detalhada passa do limite de cerca de 5.000 caminhos do Design Space. Baixe cores, simplifique ou envie camada por camada.",
"Uma camada é só pontinhos: a suavização da borda criou cor quase duplicada. Baixe uma cor ou oculte essa camada."]},
{h:"Vender o que você faz e usar em qualquer máquina",p:[
"Arquivo criado aqui a partir da sua arte é seu, inclusive em produto para vender; não há plano pago que libere uso comercial. Isso cobre o arquivo, não o desenho dentro dele: vetorizar o personagem dos outros não o torna seu. Use arte sua, comprada com licença comercial ou de domínio público. Com SVG e DXF por camada, um ZIP serve hoje na Cricut e amanhã na Silhouette ou no laser; no Studio Basic, que não abre SVG, leve o DXF. Só DXF de uma cor? O <a href='/png-to-dxf-converter/'>conversor de PNG para DXF</a> é mais curto."]}],
faq:[
["SVG tem camadas de verdade? O Design Space mantém separadas?","Sim: um grupo nomeado por cor, da camada de baixo para cima. O Design Space mantém se você desagrupar em vez de achatar; cada grupo recebe sua cor de material."],
["Quantas cores para vinil e para termocolante?","Vinil adesivo: 2 a 5 cores cobrem quase todo adesivo. Termocolante: 2 a 4 camadas sobrepostas, pois cada uma endurece e pede uma prensagem. Doze serve para papel cartão, mas é mais depilação."],
["Por que aparecem mais cores do que a imagem tem?","Borda suavizada, sobretudo em JPG, parece cor extra para o vetorizador. Baixe o controle e ela se dobra na cor real mais próxima."],
["Sobreposto ou encaixado para camiseta, adesivo de carro e papel?","Camiseta sobrepõe. Adesivo de carro e copo encaixa, plano e fino. Papel cartão e caixa de sombra sobrepõem por natureza."],
["Por que o fundo corta como retângulo?","Ele foi vetorizado como camada própria. Ative remover fundo e oculte camadas até não restar retângulo em tamanho cheio."],
["O Silhouette Studio Basic não abre meu SVG. E agora?","Use o DXF: cada camada baixa nos dois formatos e o Basic abre DXF. Meça um quadrado de registro após importar para confirmar a largura."],
["Posso separar um SVG que já tenho ou converter vários de uma vez?","Os dois. SVG existente separa por cor e grupo, sem refazer. Várias imagens compartilham o ajuste de lote e voltam num ZIP só."]]
},
"png-to-svg-for-cricut":{
lead:"Transforme PNG, JPG ou WebP em SVG em camadas no tamanho da sua Cricut, com teste de depilação no tamanho final de corte antes de gastar vinil para descobrir.",
desc:"PNG para SVG para Cricut grátis: 2 a 8 camadas de cor, largura exata, teste de depilação e SVG, DXF e ZIP por camadas para o Design Space.",
def:"Um conversor de PNG para SVG para Cricut vetoriza arte plana em caminhos de corte reais, uma camada por cor, na largura que você vai cortar de verdade. É a diferença entre uma imagem que o Design Space só imprime e um arquivo que ele manda para a lâmina.",
how:[
["Vetorize as cores em camadas","A imagem é reduzida a 2–8 cores planas, cada uma vetorizada em contornos fechados: uma camada, uma base de material.","Redução de cor · vetorização por cor","pal"],
["Sobreponha ou encaixe","Camadas sobrepostas descansam numa base sólida e perdoam o alinhamento. Encaixadas ajustam borda com borda, para embutidos e Infusible Ink.","Sobreposto · encaixado","vec"],
["Tamanho para a sua máquina","Informe a largura de corte em cm ou mm, escolha Joy, Explore, Maker ou um máximo personalizado, e o arquivo já abre no tamanho de corte.","Largura de corte · modelo da máquina","wire"],
["Confira se depila","No tamanho final, aponta pedacinhos, linhas finas e vãos estreitos, e avisa sobre caminhos demais.","Teste de depilação no tamanho real","compare:Before|After"]],
why:["Por que arquivo de corte não é um SVG qualquer",[
["Camada é base de corte","O Design Space corta uma cor por vez; camadas separadas deixam carregar cada cor de material na sua vez."],
["Tamanho muda tudo","Detalhe que depila a 25 cm pode rasgar a 8 cm. Conferir na largura real pega isso antes."],
["Caminhos, não pixels","PNG embrulhado em SVG continua imprimindo como foto. A lâmina segue caminhos; o furo do O e do A continua furo."]]],
pdef:"Defina o tamanho antes de julgar o detalhe: o teste de depilação só vale no tamanho final.",
steps:[
["Adicione a imagem","Solte PNG, JPG ou WebP, ou aperte o exemplo antes. Arte plana e marcante vetoriza mais limpa.","Comece pela versão maior e mais limpa que tiver."],
["Cores e estilo de camada","De 2 a 8 cores, sobreposto para alinhar fácil ou encaixado para ajuste exato. Uma camada deve ser uma cor de material.","Menos cores quase sempre depilam melhor."],
["Largura e máquina","Informe a largura final em cm ou mm, selecione a máquina e corrija o que os avisos de depilação nomearem.","Se avisar, corte maior ou simplifique; não conte com a sorte."],
["Baixe e envie","Baixe o SVG em camadas, o DXF ou o ZIP por camadas. Marcas de registro são opcionais.","Mantenha o SVG agrupado ao enviar."]],
cdef:"As medidas das bases são as publicadas pela Cricut; o resto é ajuste de partida: faça corte de teste em retalho.",
table:{cap:"Ajustes de partida por arte, material e máquina",cols:["Tipo de arte","Material","Máquina","Comece com"],rows:[
["Adesivo de logo ou clipart","Vinil adesivo","Explore / Maker, base 30,5 × 30,5 cm","2–4 cores, sobreposto, largura até 29,2 cm"],
["Estampa de camiseta","Termocolante (HTV)","Explore / Maker, base 30,5 × 30,5 cm","2–4 cores, sobreposto, espelhar em toda base"],
["Etiquetas e cartões pequenos","Vinil adesivo / papel cartão","Joy, base 11,4 × 16,5 cm","2–3 cores, largura dentro da base de 11,4 cm"],
["Arte em papel em camadas","Papel cartão","Explore / Maker, base 30,5 × 30,5 ou 30,5 × 61 cm","3–6 cores, sobreposto, marcas de registro ligadas"],
["Arte para caneca ou porta-copo","Infusible Ink","Explore / Maker","2–4 cores, encaixado, espelhar, sem sobrepor"],
["Estêncil","Vinil para estêncil / Mylar","Qualquer, no tamanho da peça","2 cores, encaixado, pontes largas"]]},
bars:{title:"Camadas típicas por projeto",cap:"Mais camadas significam mais bases, mais depilação e mais desalinhamento.",rows:[["Estêncil ou silhueta",2],["Adesivo de vinil",3],["Estampa termocolante",4],["Arte em papel cartão em camadas",6]],max:8,unit:"camadas"},
sections:[
{h:"Arquivo de corte ou Imprimir e Cortar? Decida antes de vetorizar",p:[
"Vetorize quando a arte forem formas planas para cortar em vinil, termocolante, papel cartão ou material de estêncil. Escolha Imprimir e Cortar (Print Then Cut) para degradê, sombra ou fotografia, como um adesivo em aquarela: o Design Space imprime, lê as marcas de registro e recorta o contorno. Vetorizar isso em 2–8 cores joga fora o que deixa bonito, e a área imprimível é menor que a folha porque as marcas do sensor precisam de espaço: siga o aviso de tamanho do Design Space para o seu papel.",
"O teste: se você nomeia cada cor e compraria uma folha de cada, vetorize; se não, imprima. Arte preta simples talvez só precise do <a href='/black-and-white-image-to-svg-converter/'>conversor de imagem preto e branco para SVG</a>, e clipart plano costuma vetorizar bem no <a href='/clipart-to-svg-converter/'>conversor de clipart para SVG</a>."]},
{h:"Do download ao corte: o caminho no Design Space",p:[
"No Design Space: Enviar (Upload) → Enviar imagem → escolha o SVG em camadas → Inserir. Confira as camadas: uma por cor, ainda agrupadas; desagrupar cedo é como a camada entorta. O arquivo já traz sua largura de corte, mas confirme na tela.",
"Clique em Make It (criar): o Design Space separa as bases por cor. Confira se o tamanho de material de cada base bate com a sua folha e ligue o espelhamento (Mirror) para termocolante e Infusible Ink, cortados com o suporte para baixo: a arte precisa sair invertida para ler certo depois de prensada. Espelhar é por base e pode ligar sozinho conforme o material: olhe mesmo assim. Depois escolha o ajuste do material real e faça corte de teste em retalho."],
list:["Enviar → Enviar imagem → SVG em camadas → Inserir.","Camadas: uma por cor, ainda agrupadas; confirme a largura final.","Make It → confira cada base e tamanho de material.","Espelhar ligado para termocolante e Infusible Ink, em toda base.","Ajuste real do material, corte de teste, depois corte."]},
{h:"Depilação: testada no seu tamanho final",p:[
"Depilar, tirar tudo o que não é a sua arte, é onde arquivo de corte morre, e se o detalhe rasga depende do tamanho final. Por isso o teste é na sua largura de corte, não numa padrão. Pedacinhos sobem junto com o excesso: remova, junte ou corte maior. Linhas finas rasgam ao depilar: engrosse, tire uma cor ou aumente a largura. Vãos estreitos prendem o excesso: afaste ou simplifique. Peça de cerca de 1 mm ou menos no tamanho final merece desconfiança no vinil: aviso é convite ao teste, não sentença.",
"Caminhos demais também avisam: vetorização detalhada deixa o Design Space lento e o envio pode falhar. Menos cores ajuda; veja <a href='/guides/how-to-reduce-svg-nodes/'>como reduzir nós do SVG</a>."]},
{h:"Problemas clássicos: os erros que todo mundo comete uma vez",p:["Quase tudo é arquivo, tamanho ou um botão esquecido: confira antes da lâmina."],list:[
"Imprime e não corta: o SVG guarda foto, não caminhos. Vetorize aqui e ponha a operação em Cortar.",
"Linha dupla: contorno em volta de preenchimento vetorizou as duas bordas. Simplifique, baixe cores ou apague a camada duplicada.",
"Pedacinhos por todo lado: origem ruidosa ou corte pequeno demais. Imagem mais limpa, menos cores, reveja os avisos.",
"Furo de O, A e e tampado: contador pequeno demais ou miolo guardado como camada. Corte maior, fonte mais grossa, miolo transparente.",
"Vão entre camadas: encaixada ajusta exato e qualquer deslocamento mostra o fundo. Use sobreposto ou marcas de registro.",
"Caminhos demais: baixe cores e detalhe, tire os pontinhos.",
"Termocolante ao contrário: espelhar estava desligado naquela base. Confira toda base e recorte.",
"Largo demais: base de 30,5 × 30,5 cm corta no máximo 29,2 cm de largura; a da Joy tem 11,4 cm. Reduza ou ajuste o modelo."]},
{h:"Notas por material: vinil, termocolante, papel, Infusible Ink, estêncil",p:[
"Vinil adesivo é o material tranquilo: sobreposto, sem espelhar, com máscara de transferência para aplicar. Termocolante corta com suporte para baixo e espelhado; mantenha estampa de camiseta leve, porque camada soma espessura. Papel cartão adora camada sobreposta e marca de registro, e pune ponte fina. Infusible Ink exige encaixado, espelhado e zero sobreposição: a cor da folha não é a cor transferida. Estêncil pede ponte larga. Para separar cores além de um projeto, o <a href='/layered-svg-maker/'>criador de SVG em camadas</a> faz as mesmas camadas para qualquer plotter de recorte ou laser."],
table:{cap:"Pontos de partida por material (confirme no corte de teste)",cols:["Material","Camadas","Espelhar","Cuidado com"],rows:[
["Vinil adesivo","Sobreposto","Não","Pedacinhos subindo com o excesso"],
["Termocolante (HTV)","Sobreposto, poucas cores","Sim, toda base","Pilhas grossas e texto ao contrário"],
["Papel cartão","Sobreposto + marcas de registro","Não","Pontes finas rasgando"],
["Infusible Ink","Encaixado, sem sobrepor","Sim","Vãos mostrando a peça"],
["Vinil para estêncil","Encaixado, pontes largas","Depende do uso","Miolo de letra caindo"]]}},
{h:"Sobreposto, encaixado e marcas de registro",p:[
"Camada sobreposta tem base sólida embaixo que esconde erro pequeno de alinhamento: certa para vinil, termocolante e papel. Encaixada divide bordas exatas: mais fina e necessária onde sobrepor apareceria ou bloquearia a transferência (Infusible Ink, embutidos), mas sem base que perdoe deslocamento. Marcas de registro ficam fora da arte em cada camada: corte com cada cor, alinhe por elas e depile por último. Se o seu programa prefere DXF (Silhouette Studio Basic), baixe aqui ou use o <a href='/png-to-dxf-converter/'>conversor de PNG para DXF</a>; o ZIP por camadas serve para cortar cada cor como trabalho separado."]},
{h:"Tamanho de máquina sem adivinhação",p:[
"Explore e Maker usam bases de 30,5 × 30,5 cm e 30,5 × 61 cm; a Cricut informa área máxima de corte de 29,2 × 29,2 cm na base de 30,5 × 30,5 cm. Bases da Joy e Joy 2 medem 11,4 × 16,5 cm e 11,4 × 30,5 cm, então arte pensada para Explore não cabe numa Joy. Escolha seu modelo e a ferramenta avisa antes de você baixar largura impossível de cortar. Comprimento é flexível (base de 30,5 × 61 cm ou Smart Materials sem base, onde houver suporte); largura é o limite duro. Largo demais? Corte em partes, separando num vão natural, nunca num rosto ou numa palavra."]}],
faq:[
["Por que o Design Space trata meu SVG como imagem de imprimir?","Ele guarda foto, não caminhos, ou a operação é Imprimir e Cortar. Esta ferramenta gera caminhos: confira se a operação é Cortar."],
["Quantas cores escolho?","As menos que ainda leiam como a arte: duas a quatro para quase todo adesivo e camiseta. Cor extra é base e depilação extra."],
["Camadas sobrepostas ou encaixadas?","Sobrepostas para vinil, termocolante e papel cartão. Encaixadas para Infusible Ink, embutidos e estênceis."],
["Em que tamanho o SVG abre no Design Space?","Na largura de corte que você definiu; confirme na tela. Base de 30,5 × 30,5 cm corta no máximo 29,2 cm de largura."],
["Preciso espelhar a arte?","Só termocolante e Infusible Ink, em toda base. Vinil adesivo e papel cartão não espelham."],
["Posso usar o DXF ou o ZIP por camadas?","Sim: DXF para Silhouette Studio Basic e similares; ZIP para um arquivo por cor."],
["Que imagem vira arquivo de corte ruim?","Foto, degradê, sombra e texto minúsculo. Arte plana e marcante corta melhor; o resto, imprima."]]
},
"svg-to-dxf-converter":{
lead:"Converta SVG para DXF na largura exata que você digitar, em milímetros ou centímetros, com camadas por cor ou grupo e revisão antes de cortar. Sem conta e sem enviar nada: a conversão roda no seu navegador.",
desc:"Converter SVG para DXF grátis online: tamanho exato em mm, DPI 96/72/90, camadas por cor, lote em ZIP e revisão para Silhouette e LightBurn.",
def:"Converter SVG para DXF é reescrever contornos vetoriais como polilinhas DXF para programas de corte, laser e CAD. A parte difícil é a escala: SVG muitas vezes não declara unidade, e uma plotter de recorte precisa de largura física real, em milímetros, não em pixels de tela.",
how:[
["Leia a geometria do SVG","Caminhos, formas, grupos e transformações são lidos como contornos. Elementos <use> viram cópias reais em cada posição.","DOMParser · transformações · <use>","code:<svg>|<path>"],
["Defina tamanho físico real","Digite largura exata em mm ou cm, ou mantenha o tamanho salvo. Arquivo sem unidade? Escolha o DPI de origem: 96, 72 ou 90.","Largura mm/cm · DPI 96/72/90","vec"],
["Achate curvas, guarde camadas","Curvas viram segmentos retos curtos seguindo a curva de perto. Cores e grupos ficam como camadas DXF separadas.","Polilinhas · camadas por cor","wire"],
["Declare unidades e baixe","O cabeçalho do DXF declara as unidades ($INSUNITS), então quem importa sabe se os números são milímetros ou polegadas. Lote baixa num ZIP.","DXF · $INSUNITS","file:DXF|units declared"]],
why:["Por que converter seu SVG para DXF aqui",[
["Tamanho exato, sem chute","Você digita a largura final e a altura segue a proporção: 254 mm não chegam como 190,5 mm."],
["As camadas sobrevivem","Cortar, marcar e gravar ficam em camadas DXF separadas, não num contorno fundido só."],
["Revisado antes de baixar","A revisão aponta caminhos abertos, duplicados, formas minúsculas e texto pulado enquanto dá para corrigir a origem."]]],
pdef:"Quatro passos: adicione o SVG, defina a largura final, leia a revisão e baixe um DXF ou um ZIP com vários.",
steps:[
["Adicione seu SVG","Solte um ou vários arquivos .svg, cole código SVG ou carregue o SVG de exemplo antes.","Vários arquivos convertem juntos num ZIP."],
["Largura e unidades","Digite a largura exata em mm ou cm. Vai manter o tamanho de arquivo sem unidade? Escolha 96, 72 ou 90 DPI conforme a origem.","Illustrator costuma pedir 72; Inkscape antigo pode pedir 90."],
["Leia a revisão","Confira contagem de caminhos, medidas reais, caminhos abertos, duplicados, formas minúsculas e texto pulado.","Corrija os avisos na origem e reconverta."],
["Baixe e importe","Baixe o DXF ou ZIP e importe pelos passos de cada programa, abaixo.","Meça uma dimensão conhecida antes de cortar material."]],
cdef:"A tabela traz o ajuste-chave de importação de cada programa. O gráfico compara os fatores de escala por trás dos erros de tamanho mais comuns.",
table:{cap:"Ajustes de SVG para DXF por programa",cols:["Programa","Unidades na exportação","Camadas","Nota de importação"],rows:[
["LightBurn","mm","Por cor","Confirme que a unidade de importação DXF do LightBurn também é mm; atribua cada camada a cortar, marcar ou gravar."],
["Silhouette Studio Basic","mm ou cm, igual ao Studio","Por cor","O Basic abre DXF, não SVG. Redefina a largura no Studio após abrir: o tamanho nem sempre se mantém."],
["AutoCAD / Fusion 360","mm ou cm","Por cor ou grupo","Unidades declaradas no cabeçalho; se um leitor antigo ignorar, ajuste as unidades do desenho."],
["xTool Creative Space","mm","Por cor","Importe, confirme a largura exibida e atribua o processo de cada camada."]]},
bars:{title:"Fatores de tamanho errado em relação ao esperado",cap:"Largura importada dividida pela esperada dando um destes fatores é choque de DPI ou unidade, não geometria estragada.",rows:[["0,75× (72 lido como 96 DPI)",0.75],["0,9375× (90 lido como 96 DPI)",0.9375],["1× (correto)",1],["1,333× (96 lido como 72 DPI)",1.333]],max:1.333,unit:"×"},
sections:[
{h:"Tamanho errado ao importar? Diagnostique pela proporção",p:[
"Divida a largura que veio pela que você esperava; a proporção nomeia a causa. Em 1,333×, arquivo de 96 DPI foi lido a 72 DPI. Em 0,75×, o contrário, típico de SVG do Illustrator (72 DPI) lido no padrão web de 96 DPI. Em 0,9375×, Inkscape antigo a 90 DPI lido a 96. Em 25,4×, milímetros foram lidos como polegadas; o espelho, polegadas como milímetros, dá cerca de 0,0394×.",
"Exemplo: SVG sem unidade com 960 px de largura mede 960 ÷ 96 × 25,4 = 254 mm a 96 DPI. Lido a 72 DPI vira 338,7 mm, exatamente 1,333× maior. Nunca corrija arrastando canto no olho: escolha o DPI certo aqui, digite a largura final exata para o DPI parar de importar, ou corrija a unidade do importador no caso 25,4×. As unidades vão declaradas no cabeçalho ($INSUNITS), mas leitor antigo pode ignorar."],
table:{cap:"Diagnóstico de erro de escala",cols:["Veio","Causa provável","Correção"],rows:[
["1,333× o esperado","96 DPI lido a 72 DPI","Reconverta a 96 DPI ou defina largura exata"],
["0,75× o esperado","72 DPI (Illustrator) lido a 96 DPI","Reconverta a 72 DPI ou defina largura exata"],
["0,9375× o esperado","90 DPI (Inkscape antigo) lido a 96 DPI","Reconverta a 90 DPI ou defina largura exata"],
["25,4× o esperado","Milímetros lidos como polegadas","Ponha a importação em mm"],
["0,0394× o esperado","Polegadas lidas como milímetros","Ponha a importação em polegadas"]]}},
{h:"Importar no LightBurn, Silhouette, Fusion e xTool",p:[
"LightBurn: exporte em milímetros, uma camada por cor, depois Arquivo → Importar, confirmando que a unidade de importação DXF do LightBurn também é milímetros. Atribua cada camada a cortar, marcar ou gravar e meça a largura total antes de rodar na sua cortadora a laser.",
"Silhouette Studio Basic: a edição gratuita abre DXF, não SVG, e esse é o motivo comum de converter. Abra o DXF no Studio e redefina já a largura da arte no painel de tamanho, porque a importação DXF lá nem sempre preserva o tamanho. Só então ajuste o corte por camada e confira se cabe na base de 30,5 × 30,5 cm.",
"Fusion 360 e AutoCAD: insira ou abra o DXF e confira antes se as unidades declaradas batem com as do desenho. Polilinha fechada vira perfil de esboço; caminho aberto, não. xTool Creative Space: importe em milímetros, verifique a largura exibida e defina o processo de cada camada."]},
{h:"A revisão, em linguagem clara",p:["A revisão roda antes do download, com a origem ainda aberta no editor. Ela informa contagem de caminhos e medidas reais dos contornos, e aponta quatro problemas corrigíveis."],list:[
"Caminhos abertos: pontas que não se encontram. A plotter faz um corte, não forma fechada, e a peça não solta. Feche o caminho no editor.",
"Linhas duplicadas: o mesmo contorno empilhado nele mesmo. Laser corta duas vezes e queima a borda; lâmina recorta a mesma linha. Apague a cópia.",
"Formas minúsculas: detalhe menor do que lâmina, kerf ou fresa reproduzem. Amplie, simplifique ou remova de propósito.",
"Texto pulado: texto não é convertido (abaixo). A contagem evita letreiro sumir em silêncio."]},
{h:"Curvas achatadas, recortes e texto: os limites honestos",p:[
"Curva é achatada: cada Bézier e arco vira segmentos retos curtos de polilinha. A saída não tem entidades ARC nem CIRCLE de verdade. Segmento fino corta liso na prática, mas fluxo CAD que precisa de arco exato para usinar ou medir não recebe um aqui, e nenhum ajuste muda isso. Caminho de recorte não é aplicado: forma escondida em parte por recorte ou máscara exporta inteira, inclusive o que você não via, então aplique ou libere recortes, ou recorte para contornos reais, antes de converter. Texto é pulado com aviso, porque linha de corte precisa de contorno, não referência de fonte: converta texto em caminhos ou contornos no Illustrator, Inkscape ou Figma antes."]},
{h:"Camadas, grupos e símbolos reutilizados",p:[
"Estrutura de cor e grupo vira camada DXF, então contorno vermelho de corte, linha azul de marcação e área preta de gravação ficam separáveis no LightBurn, no Silhouette Studio ou no programa da xTool. Mantenha a origem com sentido: uma cor por operação, sem cor decorativa virando camada inútil. Arte reutilizada é expandida: forma definida uma vez e repetida com <use> vira contorno real em cada posição e escala. Nada fica como referência que o importador possa perder, e a contagem da revisão inclui cada cópia, igual ao que vai cortar."]},
{h:"Lote e código colado",p:[
"Adicione vários SVG de uma vez; cada um converte com a mesma largura, unidade e DPI e baixa num ZIP só. Serve para peças que encaixam, folha de adesivos dividida ou pasta de ícones para laser. Confira a revisão arquivo por arquivo: um caminho aberto numa peça escapa fácil no lote. Ainda sem arquivo? Cole código SVG, inclusive de assistente de IA, ou carregue o exemplo para inspecionar camadas e revisão primeiro. Código colado raramente traz tamanho físico confiável: defina a largura em mm você mesmo."]},
{h:"Ferramentas relacionadas para o próximo passo",p:[
"Só tem imagem, não arte vetorial? Use o <a href='/png-to-dxf-converter/'>conversor de PNG para DXF</a>, que vetoriza imagem em contorno de corte. Redimensione um SVG antes de converter no <a href='/svg-resizer/'>redimensionador de SVG</a>, inspecione camadas e tamanho no <a href='/svg-viewer/'>visualizador de SVG</a>, ou monte arte de uma cor por camada no <a href='/layered-svg-maker/'>criador de SVG em camadas</a>, cujas camadas este conversor preserva no DXF."]}],
faq:[
["É grátis? Os arquivos são enviados?","Sim, grátis e sem conta. A conversão roda no seu navegador, então arquivo nenhum sobe para servidor."],
["Como converto SVG para DXF para a Silhouette?","Envie o SVG, digite a largura final em mm, baixe o DXF e abra no Silhouette Studio. No Basic é o caminho gratuito, pois ele abre DXF e não SVG; após abrir, redefina a largura no Studio."],
["Por que meu DXF importou em outro tamanho?","Geralmente choque de DPI ou unidade: 1,333× ou 0,75× é mistura 96/72 DPI, 0,9375× é arquivo de 90 DPI, 25,4× é milímetro lido como polegada. Reconverta com DPI certo ou largura exata."],
["Camadas e cores são mantidas?","Camadas são preservadas por cor e grupo. Cor de camada DXF é aproximada: confie na separação, não no valor exato da cor."],
["O que acontece com o texto?","Elemento de texto é pulado, com contagem na revisão. Converta o texto em contornos no editor e reconverta."],
["Curva sai como arco de verdade?","Não. Ela é achatada em segmentos curtos de polilinha que cortam liso, mas não há entidades ARC nem CIRCLE reais."],
["Posso converter vários arquivos de uma vez?","Sim. Adicione vários SVG, aplique um tamanho e unidade, confira cada revisão e baixe um ZIP só."]]
},
"png-to-dxf-converter":{
lead:"Para Silhouette Studio Basic, laser e CNC: vetorize um PNG em contornos de corte fechados na largura exata que você digitar, em milímetros ou centímetros. Sem Designer Edition, sem cadastro, sem enviar nada.",
desc:"Converter PNG para DXF grátis: contornos fechados na largura exata em mm, sem cadastro nem envio, para Silhouette Studio Basic, laser e CNC.",
def:"Converter PNG para DXF não é embrulhar sua imagem num arquivo CAD. É vetorizar as formas da imagem e escrevê-las como polilinhas fechadas em camadas nomeadas, em tamanho real de milímetros ou centímetros, para plotter de recorte, laser ou CNC seguir.",
how:[
["Leia a imagem","Solte PNG, JPG ou WebP. Pixel transparente conta como fundo, e remover fundo limpa fundo liso para ele nunca virar moldura em volta da arte.","Canvas · respeita transparência","compare:Before|After"],
["Separe em camadas","Modo cor reduz a arte a 2–8 cores, uma camada DXF por cor. Modo mono usa um limiar de brilho para estêncil e letreiro.","Camadas de cor 2–8 · limiar mono","pal"],
["Limpe os contornos","Remover pontinhos tira poeira e mancha de JPEG; suavização tira o tremido de escadinha da borda vetorizada. Meta: contorno colado na arte sem milhares de pontos à toa.","Pontinhos · suavização","wire"],
["Tamanho e escrita do DXF","Digite a largura final em mm ou cm e marque cada camada Cortar, Gravar ou Marcar: o papel vai no nome da camada. Baixe DXF combinado, ZIP por cor ou ZIP em lote.","Largura exata · polilinhas fechadas","file:DXF|closed outlines"]],
why:["Por que DXF, e por que esta vetorização",[
["O Basic abre DXF","O Silhouette Studio Basic, edição gratuita, abre DXF mas não SVG: importar SVG pede a Designer Edition paga. DXF é o caminho de PNG a arquivo de corte que não custa nada."],
["Tamanho real, não pixel","A largura que você digita é a largura no arquivo, com unidades declaradas. Deve importar já medindo o que você pediu, não numa escala de pixel qualquer para corrigir no olho."],
["Conferido antes de cortar","A revisão informa contornos e nós, menor detalhe em mm no tamanho final e avisos de linha fina, antes de gastar uma folha de vinil."]]],
pdef:"Converter leva quatro passos. As decisões que importam são camadas de cor ou mono, e a largura final; o resto é ajuste até o contorno ficar limpo.",
steps:[
["Adicione a imagem","Solte PNG, JPG ou WebP, ou teste o exemplo antes para ver camadas e revisão.","Original grande e de cor plana vetoriza bem melhor que pequeno e borrado."],
["Camadas ou mono","Escolha 2–8 camadas de cor, ou mono para logo, estêncil ou letreiro. Ajuste pontinhos e suavização até borda limpa com detalhe intacto.","Marque cada camada Cortar, Gravar ou Marcar na lista."],
["Digite a largura final","Largura em mm ou cm, depois leia a revisão: contornos, nós, menor detalhe nesse tamanho e avisos de linha fina.","Fino demais para depilar ou cortar? Simplifique a arte ou aumente."],
["Baixe e teste","Salve o DXF combinado, ZIP por cor ou ZIP em lote. Faça corte de teste em retalho.","Confira uma vez o tamanho importado contra a largura digitada."]],
cdef:"Ajuste depende da imagem, não da máquina. Parta da tabela e julgue prévia e revisão no tamanho final.",
table:{cap:"Ajustes de PNG para DXF por tipo de imagem",cols:["Tipo de imagem","Modo","Cores","Limiar","Pontinhos","Suavização","Cuidado com"],rows:[
["Logo de uma cor","Mono","—","Automático","Baixo","Médio","Traço fino sumindo"],
["Logo multicolorido","Camadas de cor","Igual à arte, 2–8","—","Baixo","Médio","Tons parecidos fundindo"],
["Estêncil ou silhueta","Mono","—","Suba até ficar sólido","Médio","Médio","Ilhas caindo"],
["Desenho de linha ou esboço","Mono","—","Baixe para linha fraca","Alto para textura de papel","Médio","Linha quebrada ou dobrada"],
["Clipart","Camadas de cor","3–6","—","Baixo","Médio","Degradê partindo estranho"],
["Foto","Mono","—","Suba até ler","Alto","Alto","Espere só dois tons"]]},
bars:{title:"Quão limpo cada imagem vetoriza para DXF",cap:"Guia de 1 (ruim) a 5 (excelente): forma plana de borda dura vetoriza melhor; foto vira estêncil de dois tons, não imagem sombreada.",max:5,unit:"/5",rows:[["Logo ou letreiro",5],["Clipart",4],["Desenho de linha",4],["Forma de estêncil",4],["Fotografia",2]]},
sections:[
{h:"Silhouette Studio Basic? Este é o seu formato",p:[
"A edição gratuita Basic do Silhouette Studio abre DXF, enquanto abrir SVG pede a Designer Edition paga. É por isso que este conversor de PNG para DXF existe: vetorize aqui e o PNG vira arquivo de corte que seu programa gratuito usa, sem pagar upgrade só para importar.",
"No Studio, Arquivo → Abrir o DXF. Ele chega como contornos, não preenchimento colorido. Confira o tamanho contra a largura digitada; se a importação escalou, defina a largura uma vez com proporção travada. Para multicolorido, corte uma camada por vez ou abra os arquivos do ZIP por cor em sequência. Ponha material e lâmina no painel Enviar a partir dos ajustes iniciais do Studio e faça corte de teste em retalho: letreiro vetorizado esconde traço fino que só aparece ao depilar o vinil."]},
{h:"Vai cortar no seu tamanho? Leia a revisão",p:[
"Vetorização pode parecer perfeita na tela e falhar a 60 mm de largura, onde detalhe confortável vira fio de cabelo. A revisão trabalha no tamanho final: contagem de contornos e nós, menor detalhe em milímetros e aviso quando a linha é fina a ponto de rasgar, levantar ou recusar depilação. Trate o aviso como decisão: aumente, engrosse a arte, tire detalhe fino ou aceite depilação cuidadosa. Nós demais? Suba suavização ou pontinhos. Contornos são fechados, inclusive furo de O e A como laços próprios."]},
{h:"Cortar, gravar ou marcar: dê um trabalho a cada camada",p:[
"Cor sozinha não diz à máquina o que fazer, então cada camada pode ser marcada Cortar, Gravar ou Marcar, escrito no nome da camada DXF. No programa do laser você atribui potência e velocidade pelo nome, sem adivinhar qual contorno atravessa e qual é só marca de superfície. Cores param em oito de propósito: cor de camada DXF usa paleta fixa de 255 códigos, e cor ilimitada cria centenas de camadas quase iguais que programa mapeia mal. Prefere cores separadas? Leve o ZIP por cor."]},
{h:"Kerf: por que encaixe justo sai folgado",p:[
"Kerf é a largura de material que feixe ou fresa remove ao passar. Encaixe desenhado exatamente da largura da lingueta termina mais largo que o desenho, e a junção balança. A correção é deslocamento, caminho de corte para fora e furo para dentro, de cerca de meio kerf. Como faixa para testar, muito laser de bancada remove cerca de 0,1–0,3 mm em compensado fino ou acrílico; CNC remove o diâmetro inteiro da fresa. Máquina, material e velocidade mudam o número real: corte junção de teste, meça e desloque no programa do laser ou CAM. Para vinil na Silhouette, kerf costuma ser desprezível."]},
{h:"Foto: estêncil aqui, gravação em outro lugar",p:[
"Fotografia não tem contorno, só tom gradual, então DXF dela é sempre simplificação. Modo mono com limiar subido até o assunto ler dá estêncil de dois tons: forte para placa com retrato ou molde de spray, honesto sobre o que é. Suba pontinhos e suavização para textura de pele não virar confete. Quer foto sombreada gravada? Não force pelo DXF: programa de laser grava foto como raster, variando potência pixel a pixel. Caminho de corte aqui; sombreamento lá."]},
{h:"Problemas comuns ao vetorizar para DXF",p:["Quase todo arquivo de corte ruim vem da imagem de origem ou de um ajuste. Case o sintoma antes de revetorizar no escuro:"],
table:{cap:"Problemas comuns de vetorização DXF e correções",cols:["Sintoma","Causa provável","Correção"],rows:[
["Moldura em volta da arte","Fundo vetorizado como forma","Ligue remover fundo ou use PNG transparente"],
["Linha fina sumindo","Limiar alto demais ou fino demais no tamanho final","Baixe o limiar; veja o menor detalhe"],
["Formas fundidas","Cores de menos ou limiar engolindo vão","Adicione camada de cor ou mova o limiar ao contrário"],
["Corte serrilhado e lento","Nós demais de origem ruidosa","Suba suavização e pontinhos; reveja os nós"],
["Tamanho errado ao importar","Escala de importação diferente","Confirme unidades e defina a largura uma vez no programa"],
["Miolo de estêncil caindo","Ilha como o centro do O","Adicione pontes ou escolha fonte de estêncil"],
["Parte branca sumindo","Arte branca sobre transparência","Use fundo escuro ou inverta antes"]]}},
{h:"Laser, CNC e escolher o conversor certo",p:[
"No laser, contorno fechado em camada nomeada importa limpo no LightBurn e similares: ponha cada camada em linha, preenchimento ou marcação lá, usando os nomes de papel como mapa, e veja a prévia antes de rodar. No CNC você recebe perfis e furos em tamanho exato para construir trajetórias. Conheça o limite: é geometria, não instrução de usinagem. Entrada, ponto de furo, aba e compensação de ferramenta são do CAM; no plasma, onde fura decide se a borda sobrevive.",
"Já tem vetor? Pule a vetorização no <a href='/svg-to-dxf-converter/'>conversor de SVG para DXF</a>. Na Cricut, o Design Space quer SVG em camadas: use <a href='/png-to-svg-for-cricut/'>PNG para SVG para Cricut</a>. Limpe a arte antes no <a href='/black-and-white-image-to-svg-converter/'>conversor de imagem preto e branco para SVG</a> ou no <a href='/outline-image-to-svg-converter/'>conversor de contorno de imagem para SVG</a> e volte aqui pelo DXF em tamanho exato."]}],
faq:[
["Funciona no Silhouette Studio Basic sem Designer Edition?","Sim, esse é o ponto do formato. O Basic abre DXF, enquanto importar SVG é recurso da Designer Edition. Abra o DXF no Studio, confira o tamanho e corte."],
["Como converto PNG para DXF grátis e sem enviar?","Solte o PNG aqui, escolha camadas ou mono, digite a largura em mm e baixe o DXF. É grátis, sem cadastro, e a vetorização roda no navegador: a imagem não sobe para servidor."],
["Que tamanho o DXF terá?","A largura que você digitar, em mm ou cm, com unidades declaradas no arquivo; a altura segue a proporção da imagem. Se o programa importar em outra escala, defina a largura uma vez lá, proporção travada."],
["Contornos são fechados, inclusive furo de letra?","Sim. Formas são polilinhas fechadas e furos, como centro de O ou A, são laços fechados próprios, então plotter e CAM veem perfis completos."],
["Posso converter foto para DXF?","Como estêncil de dois tons, sim: modo mono, limiar subido até o assunto ler. Para foto gravada sombreada, carregue a imagem como raster no programa do laser."],
["Como funcionam camadas de cor e ZIP?","Uma camada por cor, no máximo oito, cada uma marcável Cortar, Gravar ou Marcar no nome. Baixe DXF combinado, ZIP com um DXF por cor ou lote de várias imagens num ZIP."],
["Que formatos de imagem posso usar?","PNG, JPG e WebP. PNG vetoriza mais limpo: sem ruído de compressão e com transparência respeitada. JPG serve para arte plana, mas pode pedir mais remoção de pontinhos nas bordas."]]
}
};
