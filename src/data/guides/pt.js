// Páginas guia em português, escritas a partir da intenção de busca em português
// (não é tradução literal de en.js). Mesma estrutura e rotas da versão inglesa.
module.exports = {
  convert: {
    title: 'Como converter PNG em SVG sem deixar o traçado sujo',
    desc: 'Vetorizar um PNG é fácil com os ajustes certos: cores, suavidade e detalhe para logotipos, ícones e desenhos, sem criar milhares de caminhos inúteis.',
    h1: 'Como vetorizar um PNG e obter um SVG limpo',
    lead: 'Um PNG é uma grelha de píxeis; um SVG é um conjunto de formas. Converter é traçar esses píxeis como caminhos vetoriais, e são os ajustes que decidem se o resultado é um logotipo impecável ou mil manchas tremidas. Aqui ficam as decisões, pela ordem certa.',
    crumb: 'Como converter PNG em SVG',
    cta: { label: 'Abrir o conversor gratuito de PNG para SVG', path: '/' },
    sections: [
      { h: 'Antes de começar: o seu PNG dá para vetorizar?', p: [
        'Arte plana vetoriza muito bem: logotipos, ícones, desenhos, assinaturas e diagramas com poucas cores sólidas. Fotografias e degradês suaves saem mal, porque um vetor só guarda zonas de cor plana — o degradê de um céu vira faixas visíveis. Se a imagem é uma fotografia e tem de continuar a parecer fotografia, fique com o PNG.',
        'Comece sempre pela maior versão que tiver. Um logotipo de 2000 px dá ao traçador contornos nítidos para seguir; o mesmo logotipo a 200 px obriga-o a adivinhar onde estavam as curvas, e essa adivinhação aparece em forma de altos e baixos. Se o PNG tem uma caixa branca à volta do desenho e existe uma versão transparente, use-a: caso contrário, o fundo também será traçado como mais uma forma.',
      ] },
      { h: 'Os cinco passos', list: [
        'Arraste o PNG para o conversor (ou cole com Ctrl+V). Nada é enviado: o traçado acontece no seu navegador.',
        'Escolha a predefinição conforme o desenho: Logo para marcas planas, Ilustração para desenhos animados, Linha para esboços e assinaturas, Foto para arte fotográfica posterizada.',
        'Defina o número de cores que a imagem realmente tem. Um logotipo de duas cores traçado com 24 ganha camadas de ruído; um desenho traçado com 4 perde as sombras.',
        'Ajuste a suavidade até os cantos ficarem certos: valores baixos mantêm os cantos afiados, valores altos arredondam os degraus dos píxeis. Mexa num controlo de cada vez e observe a pré-visualização ao vivo.',
        'Compare com zoom de 200–400% usando a pega de arrastar, verifique o número de nós e o tamanho do ficheiro e descarregue o SVG ou copie o código.',
      ] },
      { h: 'Ajustes por tipo de imagem', p: [
        'Estes valores vêm das predefinições do conversor. Trate-os como ponto de partida e afine olhando para a pré-visualização: o número certo é aquele em que os contornos deixam de tremer e os detalhes pequenos sobrevivem.',
      ], table: { cap: 'Ajustes iniciais recomendados por tipo de PNG', cols: ['Tipo de PNG', 'Predefinição', 'Cores', 'Detalhe', 'Suavidade', 'Remover manchas'], rows: [
        ['Logotipo', 'Logo', '4–8', '70%', '25–30%', '12 px²'],
        ['Ícone', 'Logo', '3–6', '70%', '20%', '12 px²'],
        ['Ilustração plana', 'Ilustração', '12–20', '75%', '45%', '8 px²'],
        ['Linha / esboço', 'Linha (Mono)', '2 (tinta)', '85%', '35%', '4 px²'],
        ['Assinatura', 'Mono, limiar 160', '2 (tinta)', '85%', '55%', '3 px²'],
        ['Documento digitalizado', 'Mono + Denoise 1.5', '2 (tinta)', '85%', '40%', '40 px²'],
        ['Fotografia', 'Foto', '32–48', '55%', '60%', '24 px²'],
      ] } },
      { h: 'Os quatro erros que estragam um traçado', list: [
        'Cores a mais. Os contornos com antialiasing escondem tons intermédios; pedir 64 cores transforma-os em halos à volta de cada forma. Acerte o número pela paleta real.',
        'Suavizar tudo. Suavidade alta derrete os cantos afiados do logotipo e os traços finos das letras. Um logotipo costuma querer 20–30%, não 80%.',
        'Ignorar as manchas. Pó, ruído tipo JPEG e grão do papel viram centenas de caminhos minúsculos que incham o ficheiro e entopem as máquinas de corte. Suba «Remover manchas» até desaparecerem e pare aí: a mais, e os pontos dos i e os pontos finais também somem.',
        'Traçar a partir de um original minúsculo. Ampliar um favicon de 64 px não inventa detalhe. Espere um resultado suave ou redesenhe a marca maior antes de traçar.',
      ] },
      { h: 'Verifique o resultado antes de descarregar', p: [
        'Amplie e olhe para três sítios: os cantos (afiados onde o original é afiado), as curvas (suaves, sem facetas) e os vazios (o interior de letras como O, A e e deve ficar vazio, não preenchido). Depois veja os números: um logotipo que só precisa de algumas centenas de nós mas mostra vários milhares está sobre-traçado — baixe o detalhe ou as cores e trace outra vez.',
        'Por fim, abra o SVG descarregado uma vez na ferramenta que vai mesmo usar — Figma, Illustrator, Inkscape, Cricut Design Space ou o seu site. É aí que aparece um tamanho errado ou um retângulo de fundo escondido, não na pré-visualização.',
      ] },
      { h: 'Quando não vale a pena converter', p: [
        'Mantenha o PNG para fotografias, capturas de ecrã com texto pequeno e imagens em que o degradê é o protagonista. Converta quando a arte é plana e precisa de a ampliar, afiar, editar por cor ou cortar numa máquina. Se não sabe que formato o projeto pede, a comparação PNG vs SVG abaixo resolve a dúvida.',
      ] },
    ],
    faq: [
      ['Converter PNG em SVG melhora a qualidade?', 'Não acrescenta detalhe que nunca existiu, mas elimina a pixelização: as formas traçadas escalam para qualquer tamanho sem desfocar. Um PNG grande e limpo dá um SVG limpo; um pequeno e desfocado dá um suave mas simplificado.'],
      ['Porque é que o meu SVG é maior do que o PNG?', 'Fotografias e degradês precisam de muitas formas, o que pode ultrapassar um PNG bem comprimido. Reduza as cores, baixe o detalhe, suba «Remover manchas» ou aceite que esta imagem deve ficar em PNG.'],
      ['O texto do meu PNG continua editável?', 'Não. As letras são traçadas como contornos: escalam na perfeição, mas já não são texto vivo. Se precisar de o editar depois, volte a escrever o texto importante na ferramenta de design.'],
      ['Posso converter um PNG com fundo transparente?', 'Sim. Os píxeis transparentes nunca viram formas, por isso o SVG mantém o fundo transparente. Se o fundo for branco, ative «Remover fundo» no conversor.'],
      ['É gratuito? O meu ficheiro é enviado?', 'O conversor é gratuito, sem registo e sem marca de água, e o PNG é traçado inteiramente no navegador — o ficheiro nunca chega a um servidor.'],
    ],
    related: [
      ['PNG vs SVG: que formato precisa?', '/compare/png-vs-svg/'],
      ['Conversor de logotipo para SVG', '/logo-to-svg-converter/'],
      ['Conversor de imagem transparente para SVG', '/transparent-image-to-svg-converter/'],
      ['Como reduzir os nós de um SVG', '/guides/how-to-reduce-svg-nodes/'],
    ],
  },
  compare: {
    title: 'PNG ou SVG: qual formato usar? Veja as diferenças reais',
    desc: 'PNG vs SVG sem rodeios: escala, peso do arquivo, transparência, edição e corte. Descubra quando cada formato vence e quando vale a pena converter.',
    h1: 'PNG vs SVG: qual formato deve mesmo usar?',
    lead: 'Nenhum dos dois é «melhor» em abstrato. O PNG guarda píxeis e é imbatível para fotografias; o SVG guarda formas e é imbatível para logotipos, ícones e tudo o que tem de escalar. A escolha certa depende do que a imagem é e de onde vai viver.',
    crumb: 'PNG vs SVG',
    cta: { label: 'Converter um PNG em SVG grátis', path: '/' },
    sections: [
      { h: 'A diferença numa frase', p: [
        'Um PNG é uma grelha de píxeis coloridos com tamanho fixo: ao ampliar, os píxeis esticam e a imagem desfoca. Um SVG é uma lista de formas matemáticas — linhas, curvas e preenchimentos — que o navegador ou a gráfica redesenha no tamanho que pedir, por isso fica nítido a 16 px e num outdoor com o mesmo ficheiro.',
      ] },
      { h: 'Lado a lado', table: { cap: 'PNG e SVG comparados no que decide projetos reais', cols: ['Característica', 'PNG (raster)', 'SVG (vetor)'], rows: [
        ['Escala', 'Desfoca ou pixela ao ampliar', 'Escala para qualquer tamanho sem perda'],
        ['Tamanho do ficheiro', 'Cresce com os píxeis e o detalhe', 'Cresce com a complexidade; mínimo em arte plana'],
        ['Fotografias', 'Excelente — milhões de cores, degradês suaves', 'Mau — os degradês viram faixas planas'],
        ['Logotipos e ícones', 'Precisa de uma exportação por tamanho', 'Um ficheiro para todos os tamanhos, muitas vezes poucos KB'],
        ['Transparência', 'Sim, canal alfa', 'Sim, o espaço vazio é transparente'],
        ['Edição', 'Editar píxeis num editor raster', 'Editar formas e cores no Figma, Illustrator ou Inkscape'],
        ['Estilos com CSS', 'Não é possível', 'Possível com o SVG incorporado na página'],
        ['Animação', 'Só como APNG ou sequência de fotogramas', 'As formas animam-se com CSS ou JavaScript'],
        ['Máquinas de corte', 'A lâmina não tem caminho para seguir', 'Caminhos fechados são exatamente o que a Cricut e o laser cortam'],
        ['Impressão e sinalética', 'Exige um original de alta resolução', 'Independente da resolução em qualquer tamanho'],
      ] } },
      { h: 'Quando o PNG vence', list: [
        'Fotografias e arte com aspeto fotográfico: degradês, sombras e textura.',
        'Capturas de ecrã e imagens com texto pequeno que tem de ficar exato ao píxel.',
        'Onde o SVG não é aceite: muitas redes sociais, clientes de e-mail e software antigo ainda pedem PNG ou JPG.',
        'Imagens complexas cujo traçado SVG ficaria maior do que o PNG de origem.',
      ] },
      { h: 'Quando o SVG vence', list: [
        'Logotipos, ícones, ilustrações e diagramas — arte plana que aparece em vários tamanhos.',
        'Sites: um ficheiro pequeno, nítido em ecrãs retina e com cores alteráveis por CSS.',
        'Impressão, sinalética, merchandising e bordado, onde o mesmo desenho é produzido em muitos tamanhos.',
        'Corte e gravação: Cricut, Silhouette, laser e vinil precisam de caminhos vetoriais.',
      ] },
      { h: 'O mito do tamanho do ficheiro', p: [
        '«O SVG é sempre menor» só é verdade para arte plana. Um logotipo simples pode ter 3 KB em SVG e 80 KB como PNG grande. Trace uma fotografia, porém, e o SVG pode chegar a megabytes de caminhos minúsculos enquanto o PNG fica em algumas centenas de kilobytes. Quem decide é a complexidade: formas são baratas, píxeis também — vence o formato de que a sua imagem tiver menos.',
      ] },
      { h: 'Decisão rápida', list: [
        'É uma foto ou está cheio de degradês? Fique com PNG (ou JPG/WebP).',
        'É arte plana usada em mais do que um tamanho? Use SVG.',
        'Uma máquina tem de o cortar ou gravar? SVG, sem discussão.',
        'Só tem um PNG de arte plana? Converta-o — o traçado reconstrói as formas e o guia abaixo mostra os ajustes para ficar limpo.',
      ] },
    ],
    faq: [
      ['O SVG tem melhor qualidade do que o PNG?', 'Para arte plana, na prática sim: nunca pixela. Para fotografias, o PNG guarda detalhe que um traçado SVG achata em faixas. A qualidade depende da imagem, não só do formato.'],
      ['Posso transformar um PNG num SVG a sério?', 'Sim, traçando: o conversor encontra cada zona de cor e redesenha-a como caminhos vetoriais. Mudar o nome de .png para .svg não funciona — os píxeis continuam lá dentro.'],
      ['Qual é menor, PNG ou SVG?', 'Logotipos e ícones planos costumam ser muito menores em SVG. Fotografias e ilustrações detalhadas costumam ser menores em PNG. Compare os dois tamanhos antes de decidir.'],
      ['Os navegadores e telemóveis suportam SVG?', 'Todos os navegadores modernos mostram SVG e é o padrão para ícones e logotipos web. Algumas redes sociais e clientes de e-mail ainda o recusam — exporte um PNG para esses.'],
      ['O meu logotipo deve ser PNG ou SVG?', 'Guarde o original em SVG para escalar do favicon à sinalética e exporte cópias PNG nos tamanhos que cada plataforma pede.'],
    ],
    related: [
      ['Como converter PNG em SVG', '/guides/how-to-convert-png-to-svg/'],
      ['Conversor de raster para vetor', '/raster-to-vector-converter/'],
      ['Conversor de SVG para PNG', '/svg-to-png-converter/'],
      ['Como reduzir os nós de um SVG', '/guides/how-to-reduce-svg-nodes/'],
    ],
  },
  nodes: {
    title: 'Como reduzir os nós de um SVG sem estragar o desenho',
    desc: 'Nós em excesso deixam o SVG pesado, lento e impossível de cortar. Veja cinco formas de reduzir nós e caminhos sem deformar curvas, cantos e detalhes.',
    h1: 'Como reduzir os nós de um SVG sem partir a forma',
    lead: 'Cada ponto de um caminho é um nó. Um logotipo limpo precisa de algumas centenas; um traçado descuidado pode gerar dezenas de milhares, e o ficheiro fica lento a renderizar, penoso de editar e recusado pelo software de corte. É assim que se baixa a conta em segurança.',
    crumb: 'Como reduzir os nós de um SVG',
    cta: { label: 'Abrir o otimizador de SVG', path: '/svg-optimizer/' },
    sections: [
      { h: 'Porque é que o número de nós importa', p: [
        'Os nós são os pontos de ancoragem de que um caminho é feito. O navegador tem de calcular todos em cada renderização, os editores abrandam ao selecioná-los e o Cricut Design Space recusa SVG com mais de cerca de 5.000 caminhos. O tamanho do ficheiro segue a mesma curva: cada nó são números no ficheiro, por isso reduzir os nós a metade reduz mais ou menos a metade os dados dos caminhos.',
        'O objetivo não é o número mais pequeno possível. Retire nós a mais e as curvas ficam facetadas, os cantos arredondam e os detalhes finos colapsam. O objetivo é o mínimo de nós que continua a parecer idêntico no tamanho em que a arte vai ser usada.',
      ] },
      { h: 'Primeiro, descubra onde estão os nós', p: [
        'Abra o ficheiro num visualizador ou editor de SVG e veja os totais: caminhos, nós e tamanho. Um único caminho com 20.000 nós aponta para um traçado com detalhe a mais. Centenas de caminhos minúsculos apontam para ruído de manchas. Decimais longuíssimos por todo o lado apontam para precisão excessiva. Cada causa tem uma correção diferente, por isso diagnostique antes de otimizar.',
      ] },
      { h: 'Cinco formas de reduzir nós, por ordem', list: [
        'Trace outra vez com menos cores e menos detalhe. É a maior alavanca em arte traçada: cada camada de cor e cada passo de detalhe acrescenta caminhos. Um logotipo traçado com 8 cores em vez de 32 perde muitas vezes a maioria dos nós sem mudança visível.',
        'Suba «Remover manchas» e a suavidade ao traçar. Pó e franjas de antialiasing viram caminhos minúsculos; removê-los no traçado é mais limpo do que apagá-los depois.',
        'Simplifique os caminhos existentes. A simplificação de caminhos (no Inkscape, Illustrator ou num otimizador) retira nós que mal alteram a curva. Trabalhe numa cópia e compare com zoom de 200%.',
        'Arredonde a precisão dos números. Coordenadas como 123.456789 não têm significado visível; duas casas decimais chegam para ecrã e quase toda a impressão. Isto encolhe o ficheiro sem retirar um único nó.',
        'Apague o que ninguém vê: camadas escondidas, grupos vazios, metadados do editor e formas totalmente tapadas por outras. Fundir caminhos com o mesmo preenchimento também corta peso morto.',
      ] },
      { h: 'Otimizador, compressor ou minificador?', table: { cap: 'O que cada ferramenta de limpeza faz ao seu SVG', cols: ['Ferramenta', 'Remove nós?', 'Arredonda números?', 'Melhor para'], rows: [
        ['Otimizador de SVG', 'Indiretamente, pela limpeza', 'Sim, em segurança', 'Limpeza do dia a dia que mantém a arte idêntica'],
        ['Compressor de SVG', 'Agressivamente, com perda de precisão', 'Sim, a fundo', 'O ficheiro mais pequeno possível para a web'],
        ['Minificador de SVG', 'Não', 'Opcional', 'Remover espaços e comentários sem perda'],
        ['Traçar outra vez a imagem de origem', 'Sim, na origem', 'Não se aplica', 'Traçados com detalhe a mais desde o início'],
      ] } },
      { h: 'Confirme que não partiu nada', p: [
        'Compare antes e depois, lado a lado, no maior tamanho em que a arte vai ser usada e outra vez ampliado na curva mais apertada e na linha mais fina. Verifique os vazios das letras, os cantos afiados e qualquer sítio onde duas formas se encontram. Se vai ser cortado, confirme que os caminhos continuam fechados e que a contagem está dentro do limite do software da máquina antes de gastar material.',
      ] },
    ],
    faq: [
      ['Quantos nós deve ter um SVG?', 'Um logotipo simples: algumas centenas. Uma ilustração detalhada: alguns milhares. Dezenas de milhares costuma significar que os ajustes de traçado estavam detalhados a mais para a arte.'],
      ['Reduzir nós reduz a qualidade?', 'Só depois do ponto em que os nós removidos estavam a moldar a curva. Feito com cuidado, a arte parece idêntica em tamanhos normais — compare sempre ampliado antes de guardar por cima do original.'],
      ['Porque é que a Cricut recusa o meu SVG?', 'O Design Space tem um limite de caminhos (cerca de 5.000) e sofre com ficheiros muito complexos. Trace outra vez com menos cores e mais remoção de manchas, ou simplifique os caminhos, e carregue de novo.'],
      ['Menos nós é sempre um ficheiro menor?', 'Quase sempre, porque cada nó é texto de coordenadas no ficheiro. Arredondar a precisão encolhe ainda mais sem tocar na forma.'],
      ['Posso reduzir nós sem a imagem original?', 'Sim. A simplificação de caminhos e o arredondamento de precisão trabalham sobre o próprio SVG. Traçar outra vez precisa da imagem de origem, mas costuma dar o resultado mais limpo.'],
    ],
    related: [
      ['Otimizador de SVG', '/svg-optimizer/'],
      ['Compressor de SVG', '/svg-compressor/'],
      ['Como converter PNG em SVG', '/guides/how-to-convert-png-to-svg/'],
      ['PNG vs SVG', '/compare/png-vs-svg/'],
    ],
  },
};
