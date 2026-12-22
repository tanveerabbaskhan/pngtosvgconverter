// pt content for bulk PNG to SVG — loja brasileira de adesivos e camisetas personalizadas, cm/mm, vírgulas decimais.
module.exports={
 "bulk-png-to-svg": {
  "lead": "Jogue todas as imagens de uma encomenda de uma vez e converta tudo com um único ajuste compartilhado. Leia o relatório de conferência arquivo por arquivo antes de baixar e receba um ZIP com uma pasta por arte: SVG plano, SVG em camadas, DXF e cada camada separada.",
  "desc": "PNG para SVG em lote grátis: várias imagens de uma vez, ajuste compartilhado, relatório por arquivo e ZIP com uma pasta por arte.",
  "def": "Converter em lote é aplicar a mesma regra a um grupo inteiro: número de cores, suavização dos contornos, remoção de pontinhos, camadas sobrepostas ou encaixadas e uma única largura final para cada arte. Para quem vende adesivos e camisetas personalizadas, abrir arquivo por arquivo para repetir os mesmos valores é a parte mais lenta do dia. Aqui as imagens entram juntas, o relatório de conferência aparece antes do download e no fim sai um único ZIP organizado.",
  "how": [
   ["Jogue a encomenda inteira","PNG, JPG, WebP, GIF, BMP e AVIF numa seleção só ou arrastando os arquivos. Um SVG que cair no lote é descartado com o motivo escrito no relatório, sem travar os demais.","PNG · JPG · WebP · GIF · BMP · AVIF","pal"],
   ["Um ajuste para o lote todo","Cores de 2 a 12, suavização, remoção de pontinhos, sobreposto ou encaixado, fundo removido e marcas de registro: o mesmo ajuste vale para cada arte.","2–12 cores · sobreposto · encaixado","compare:Sobreposto|Encaixado"],
   ["Confira cada arquivo","Antes do download, uma tabela mostra para cada arte o status, as camadas, os caminhos, os nós, o menor elemento em mm e os avisos. Arquivo descartado ou que falhou também aparece, com o motivo.","Relatório de conferência · medidas em mm","wire"],
   ["Um ZIP, uma pasta por arte","Dentro do ZIP, cada arte tem sua pasta: SVG plano, SVG em camadas, DXF e SVG/DXF de cada camada. Os nomes originais são mantidos.","ZIP · SVG · DXF","file:SVG|lote"]
  ],
  "why": ["Por que parar de abrir arquivo por arquivo",[
   ["O tempo se ganha onde ele se perde","Vinte nomes para camiseta ou trinta adesivos da loja: o ajuste se decide uma vez e os arquivos de corte saem juntos."],
   ["O erro aparece antes do corte","A arte fina demais ou carregada demais salta no relatório antes de gastar termocolante ou vinil."],
   ["A arte do cliente fica com você","Tudo acontece no navegador: sem enviar nada, sem cadastro, sem marca d'água. O arquivo do cliente não sai do seu computador."]
  ]],
  "pdef": "Quatro passos: jogar as imagens, ajustar uma vez, ler o relatório e pegar o ZIP. O passo do relatório é o que mais importa, porque é ele que diz qual arte corta limpa e qual precisa de correção antes.",
  "steps": [
   ["Selecione ou arraste as imagens","Coloque a encomenda inteira de uma vez. Para testar primeiro, rode o lote de exemplo com três artes e veja como o relatório e o ZIP se apresentam.","Agrupe artes do mesmo tipo: todos os nomes juntos, todos os logotipos juntos."],
   ["Ajuste uma vez para o lote","Cores, suavização, pontinhos, sobreposto ou encaixado, fundo removido, marcas de registro e depois uma única largura final em cm, mm ou polegadas para todas as artes.","No termocolante, segure as cores: cada cor a mais é uma prensada a mais em cada peça."],
   ["Leia o relatório de conferência","Status, camadas, caminhos, nós e menor elemento, linha por linha. Corrija à parte o arquivo com aviso, ou tire ele do lote e rode de novo.","Abaixo de 1,6 mm o elemento depila mal; abaixo de 0,8 mm o traço quebra quase sempre."],
   ["Baixe o ZIP","Uma pasta por arte, com o nome do arquivo original. Dois arquivos com o mesmo nome: o segundo ganha -2 e a troca fica anotada no _report.txt dentro do ZIP.","Mantenha nomes originais claros, por exemplo o nome do cliente, para achar cada peça depois."]
  ],
  "cdef": "O lote inteiro compartilha uma única largura final, então escolha pelo suporte: um nome no peito da camiseta e um adesivo de lembrancinha não têm o mesmo tamanho. Os valores abaixo são orientação, para conferir com a sua base de corte e o seu material.",
  "table": {
   "cap": "Largura compartilhada e cores por tipo de encomenda — orientação",
   "cols": ["Encomenda","Largura compartilhada, exemplo","Cores","Fique de olho"],
   "rows": [
    ["Nomes em camisetas personalizadas","20–25 cm","1–2","O nome mais longo fica o mais baixo: confira ele primeiro"],
    ["Adesivos de planner e caderno","4–6 cm","2–5","Letrinha pequena dispara cedo o aviso de 1,6 mm"],
    ["Etiquetas de lembrancinha","4–5 cm","1–3","Encaixado mantém uma espessura só no vidro, sem degrau"],
    ["Logotipo no peito, turma ou loja","9–11 cm","2–3","No termocolante, camada demais sobreposta endurece o tecido"],
    ["Topo de bolo e nomes em papel","12–16 cm","1–3","Papel gosta do sobreposto, que dá profundidade à peça"]
   ]
  },
  "bars": {
   "title": "Cores comuns por produto",
   "cap": "Orientação, não medição: a maioria das artes de loja fica longe do máximo de 12 cores, e cada cor a mais custa um corte e uma depilação a mais na encomenda inteira.",
   "rows": [["Nome em termocolante",1],["Logotipo de camiseta",2],["Adesivo de planner",3],["Arte de camiseta",4],["Ilustração detalhada",7]],
   "max": 12,
   "unit": "cores"
  },
  "sections": [
   {
    "h": "Loja de adesivos: a encomenda da semana sem virar a noite",
    "p": [
     "Quem vende adesivo quase nunca vende uma arte só. A semana traz quinze adesivos com nomes diferentes, as etiquetas de agradecimento com o mesmo logotipo e um pedido de lembrancinhas para um aniversário. O trabalho que rende é cortar, depilar e embalar; o trabalho perdido é reabrir cada imagem para colocar as mesmas cores, a mesma largura e o mesmo modo de camadas.",
     "O lote inverte a lógica: o ajuste se faz uma vez, o grupo inteiro converte e o relatório aponta o único nome fino demais antes de o vinil ir para a base. Se uma arte merece olhar camada por camada, abra ela à parte no <a href='/layered-svg-maker/'>criador de SVG em camadas</a> e deixe o resto da encomenda andar aqui."
    ]
   },
   {
    "h": "Camisetas personalizadas: nomes da turma, números e logotipos",
    "p": [
     "Camiseta personalizada vive de repetição: os nomes de uma turma de formandos na mesma fonte, os números de um time, o mesmo logotipo para três encomendas seguidas. Uma largura final compartilhada faz «Alexandre» e «Mia» ocuparem o mesmo espaço na camiseta, mudando só a altura conforme o comprimento do nome. É exatamente o que o cliente espera quando coloca as peças lado a lado.",
     "Para termocolante, o sobreposto continua sendo a escolha comum, segurando o número de camadas para a peça não ficar dura. As marcas de registro ajudam quando a mesma arte se prensa vinte vezes: cada camada cai no mesmo lugar, sem medir no olho peça por peça. A arte avulsa que pede ajuste próprio passa pelo <a href='/'>conversor simples da página inicial</a>, sem atrasar as outras."
    ]
   },
   {
    "h": "Ajuste compartilhado: o que significa e onde termina",
    "p": [
     "Aqui o ajuste pertence ao lote, não a cada arquivo: cores de 2 a 12, suavização, remoção de pontinhos, sobreposto ou encaixado, fundo removido, marcas de registro e largura final valem para todas as artes do mesmo jeito. É de propósito. Numa encomenda de loja, a regularidade é o produto, e uma única decisão prepara dezenas de arquivos.",
     "Na prática, separe o lote por tipo de trabalho. Nomes de uma cor junto com uma ilustração de oito cores rendem ou nomes cheios de cor inútil ou ilustração achatada. Dois lotes separados custam dois minutos e o relatório continua fácil de ler."
    ]
   },
   {
    "h": "O relatório de conferência antes do download",
    "p": [
     "Depois da conversão e antes do ZIP, cada arquivo tem sua linha: status, número de camadas, caminhos, nós, tamanho do menor elemento em mm e avisos. É ali que o corte errado ainda aparece a tempo. Em trinta adesivos, um único nome fino demais pede corrigir só aquele arquivo, não refazer a encomenda.",
     "Os avisos para conhecer: elemento menor que 1,6 mm, traço mais fino que 0,8 mm, mais de 5.000 caminhos, caminho aberto e caminho duplicado. Arquivo descartado ou que falhou também aparece, com o motivo escrito — um SVG, por exemplo, é descartado porque esta ferramenta converte imagens, não SVG já pronto."
    ],
    "list": [
     "Menor que 1,6 mm: aumente a largura final ou tire esse detalhe da arte.",
     "Traço abaixo de 0,8 mm: engrosse, porque na depilação ele quebra, ainda mais no termocolante.",
     "Mais de 5.000 caminhos: reduza as cores ou aumente a suavização; alguns programas ficam lentos.",
     "Caminho aberto: a forma não está fechada, feche na imagem de origem e rode de novo.",
     "Caminho duplicado: a máquina corta duas vezes no mesmo lugar; limpe o arquivo de origem."
    ]
   },
   {
    "h": "Dentro do ZIP: uma pasta por arte, nada para reorganizar",
    "p": [
     "O ZIP abre com uma pasta por arte, nomeada como o arquivo original: o nome do cliente continua sendo o nome da pasta e a conferência com a encomenda se faz sem abrir arquivo por arquivo. Dois arquivos com o mesmo nome não se apagam: o segundo vira -2, e o _report.txt dentro do ZIP anota o que foi renomeado e resume o lote.",
     "Cada pasta traz o SVG plano com todas as cores, o SVG em camadas separadas por cor de material, um DXF para programas que não abrem SVG e o SVG como o DXF de cada camada sozinha. Para os passos até a máquina, veja <a href='/png-to-svg-for-cricut/'>PNG para SVG para Cricut</a>; se só o DXF serve, o <a href='/png-to-dxf-converter/'>conversor PNG para DXF</a> vai direto ao ponto."
    ]
   },
   {
    "h": "Formatos aceitos, arquivos descartados e lote de exemplo",
    "p": [
     "PNG, JPG, WebP, GIF, BMP e AVIF passam. Cliente costuma mandar JPG salvo de mensagem ou de captura de tela: converte, com contorno menos limpo que o de um PNG, e é para esses lotes que vale manter a remoção de pontinhos ligada. Um SVG que entrar por engano é descartado com o motivo no relatório e o resto da encomenda continua.",
     "Para conhecer a ferramenta sem arriscar uma encomenda, rode o lote de exemplo com três artes: você vê o formato do relatório, os avisos e a organização do ZIP antes de colocar seus arquivos de verdade."
    ]
   },
   {
    "h": "Até onde empurrar o tamanho do lote",
    "p": [
     "Não há teto artificial do tipo «no máximo tantos arquivos», nem cadastro, nem marca d'água. Mas todo o trabalho acontece no seu navegador: um lote enorme, centenas de imagens grandes de uma vez, pesa na memória do navegador e pode deixar a página lenta ou fechá-la. O limite é da máquina, não uma regra da ferramenta.",
     "O ritmo que funciona na loja: lotes de vinte a trinta artes, separados por tipo de encomenda, relatório lido toda vez, ZIP guardado e próximo lote. Os nomes ficam limpos e um arquivo com defeito nunca trava o dia inteiro."
    ]
   }
  ],
  "faq": [
   ["Posso ajustar cada arte de um jeito no mesmo lote?","Não, o ajuste é compartilhado pelo lote inteiro: cores, largura e modo de camadas são iguais para cada arte. Separe os tipos de trabalho em lotes distintos e passe a arte excepcional pelo conversor simples."],
   ["As artes dos clientes são enviadas para algum lugar?","Não. A conversão acontece inteira no seu navegador, sem envio, sem cadastro e sem marca d'água. Os arquivos dos clientes não saem do seu computador."],
   ["O que acontece se um SVG cair no lote?","Ele é descartado com o motivo escrito no relatório e os outros arquivos convertem normalmente. Esta ferramenta transforma imagens em SVG; para separar um SVG existente em camadas, use o criador de SVG em camadas."],
   ["Dois arquivos têm o mesmo nome: o que acontece com o segundo?","Ele ganha -2 no fim do nome para não apagar o primeiro, e a troca fica anotada no _report.txt dentro do ZIP."],
   ["O aviso de 1,6 mm quer dizer o quê, na prática?","O menor elemento da arte mede menos de 1,6 mm na largura final. Na depilação, uma peça tão pequena rasga ou se perde: aumente a arte ou tire esse detalhe e rode o lote de novo."],
   ["Sobreposto ou encaixado para termocolante?","Sobreposto para termocolante, com poucas camadas para a peça não ficar dura. O encaixado serve mais para vinil em vidro ou lataria, onde precisa ficar uma espessura só, bem plana."],
   ["Quantos arquivos posso jogar de uma vez?","Nenhum teto artificial, mas o trabalho acontece na memória do seu navegador. Um lote gigantesco pode deixar a página lenta; lotes de vinte a trinta artes são o ritmo seguro."]
  ]
 }
};
