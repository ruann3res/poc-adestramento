// Todo o texto do app fica aqui. Pode editar à vontade.
// Sessão: [título, minutos, [passos]]
const SEMANAS = [
  { n: 1, t: 'Falar a mesma língua', d: 'Cada cão treina sozinho com você, em um cômodo calmo.' },
  { n: 2, t: 'Autocontrole', d: 'Esperar, soltar, deixar e voltar quando você chama.' },
  { n: 3, t: 'Mundo real, em dupla', d: 'Distrações, passeio e os cães treinando juntos.' },
];

const DIAS = [
  { t: 'Boa!', o: 'Ele descobre que a palavra “Boa!” anuncia petisco.', s: [
    ['Palavra e petisco', 3, ['Deixe o outro cão em outro cômodo, com algo para roer.', 'Sente no chão com 12 petiscos do tamanho de uma ervilha.', 'Diga “Boa!” e, um segundo depois, entregue um petisco. Ele não precisa fazer nada.', 'Repita até acabar, variando o tempo entre uma vez e outra.']],
    ['Teste surpresa', 2, ['Espere ele olhar para outro lado.', 'Diga “Boa!” uma vez.', 'Se ele virar procurando o petisco, entendeu. Entregue.']]],
    e: 'Espalhe parte da ração em uma toalha dobrada para ele farejar.', c: 'Ele vira para você ao ouvir “Boa!” em 4 de 5 vezes.' },
  { t: 'Meu nome é comigo', o: 'Ouvir o próprio nome e olhar para você. Com mais de um cão, isso é a base de tudo.', s: [
    ['Nome, olhar, petisco', 3, ['Diga o nome dele uma única vez, em tom alegre.', 'Quando ele olhar, diga “Boa!” e entregue.', 'Se não olhar, dê um passo para trás ou faça um som leve. Não repita o nome.', 'Faça 10 vezes.']],
    ['De outro canto', 3, ['Afaste-se dois metros.', 'Chame pelo nome e recompense quando ele olhar.', 'Troque de lugar na sala e repita.']]],
    e: 'Esconda 5 petiscos no chão da sala e deixe-o procurar.', c: 'Olha para você em 8 de 10 vezes, sem repetir o nome.' },
  { t: 'Senta', o: 'Sentar seguindo a mão. São poucas repetições, para poupar as costas.', s: [
    ['Mão como ímã', 3, ['Use piso firme, com tapete que não escorrega.', 'Com o petisco no focinho, suba a mão devagar para trás da cabeça.', 'Quando o bumbum tocar o chão, diga “Boa!” e entregue embaixo, perto do peito.', 'Faça no máximo 6 repetições.']],
    ['Mão vazia', 2, ['Faça o mesmo gesto sem petisco na mão.', 'Sentou? “Boa!” e petisco da outra mão.', 'Pare depois de 5 acertos.']]],
    e: 'Passeio calmo de 10 minutos, com peitoral e no ritmo do nariz dele.', c: 'Senta com a mão vazia em 4 de 5 vezes.' },
  { t: 'Pronto!', o: 'Uma palavra que avisa: acabou, pode sair.', s: [
    ['Começo e fim', 3, ['Peça o senta com o gesto.', 'Conte um segundo, diga “Pronto!” e jogue um petisco para o lado.', 'Ele levanta para buscar. Repita 6 vezes.']],
    ['A palavra senta', 3, ['Diga “senta”, espere um segundo e só então faça o gesto.', 'Recompense e libere com “Pronto!”.', 'Depois de algumas vezes, atrase mais o gesto.']]],
    e: 'Rolinho de papel com petiscos dentro e pontas dobradas. Fique por perto.', c: 'Espera sentado 2 segundos até ouvir “Pronto!”.' },
  { t: 'Deita', o: 'Deitar com calma. Ele já está perto do chão, então o movimento é curto.', s: [
    ['Do senta ao chão', 3, ['Comece com ele sentado em um tapete.', 'Leve o petisco do focinho até o chão, entre as patas.', 'Afaste a mão devagar pelo chão até os cotovelos encostarem.', '“Boa!”, petisco no chão e “Pronto!”.', 'Não empurre as costas dele, nunca.']],
    ['Só o gesto', 2, ['Repita com a mão vazia.', 'Recompense tentativas parecidas no começo.', 'Pare em 5 acertos.']]],
    e: 'Cobertor no chão com petiscos entre as dobras, para ele cavar.', c: 'Deita seguindo a mão vazia em 3 de 5 vezes.' },
  { t: 'Mãos que cuidam', o: 'Aceitar toque nas patas, orelhas e boca. Ajuda no veterinário.', s: [
    ['Toque e petisco', 3, ['Toque o ombro por um segundo, “Boa!”, petisco.', 'Passe para orelha, pata e lábio, uma parte por vez.', 'Se ele tirar a parte ou endurecer, volte um passo.']],
    ['Colo certo', 2, ['Uma mão sob o peito, a outra sob o quadril.', 'Levante com as costas na horizontal.', 'Dê um petisco no colo e abaixe até as quatro patas tocarem o chão.']]],
    e: 'Passeio de faro: ele escolhe o caminho por 10 minutos.', c: 'Fica relaxado enquanto você toca patas e orelhas.' },
  { t: 'Revisão da semana 1', o: 'Ver o que está firme antes de avançar.', r: true, s: [
    ['Circuito', 4, ['Nome: 3 vezes.', 'Senta: 3 vezes.', 'Deita: 2 vezes.', 'Libere com “Pronto!” em todas.', 'Anote no histórico o que saiu mais difícil.']]],
    e: 'Dia leve: só brincadeira de faro.', c: 'Acerta pelo menos 6 dos 8 pedidos.' },
  { t: 'Fica: tempo', o: 'Permanecer no lugar enquanto o tempo passa.', s: [
    ['Contar segundos', 3, ['Peça senta ou deita, o que for mais confortável.', 'Mostre a palma e diga “fica”.', 'Espere 2 segundos, “Boa!”, petisco no lugar, “Pronto!”.', 'Varie: 3, 1, 5, 2, 6 segundos.']],
    ['Na posição preferida', 3, ['Repita em outro cômodo.', 'Se ele levantar, não brigue. Reposicione e peça menos tempo.']]],
    e: 'Três caixas de papelão, petisco em uma só. Ele encontra.', c: 'Fica 8 segundos com você parado na frente.' },
  { t: 'Fica: distância', o: 'Continuar no lugar quando você se afasta.', s: [
    ['Vai e volta', 3, ['Peça “fica” e dê meio passo para trás.', 'Volte até ele, “Boa!” e petisco.', 'Aumente para 1, 2 e 3 passos.', 'Sempre volte até ele. Não chame de longe.']],
    ['De lado', 2, ['Agora ande para os lados.', 'Volte e recompense.', 'Libere com “Pronto!”.']]],
    e: 'Passeio calmo de 15 minutos.', c: 'Fica enquanto você dá 3 passos e volta.' },
  { t: 'Vem', o: 'Vir até você precisa ser sempre a melhor escolha.', s: [
    ['Festa na chegada', 3, ['A dois metros, diga nome e “vem!”.', 'Agache e abra os braços.', 'Ao chegar, dê 3 petiscos seguidos, um por um.', 'Nunca chame para bronca, banho ou remédio.']],
    ['Entre cômodos', 3, ['Vá para outro cômodo e chame uma vez.', 'Se ele não vier, faça barulho divertido e corra para longe.', 'Capriche no prêmio.']]],
    e: 'Esconde-esconde: você se esconde, ele acha.', c: 'Vem de outro cômodo em 4 de 5 vezes.' },
  { t: 'Solta', o: 'Soltar vira uma troca boa, não uma perda.', s: [
    ['Troca justa', 3, ['Ofereça um brinquedo e deixe-o segurar.', 'Encoste um petisco ótimo no focinho.', 'Quando abrir a boca, diga “Boa!” e entregue.', 'Devolva o brinquedo em seguida.']],
    ['A palavra', 3, ['Diga “solta” um segundo antes de mostrar o petisco.', 'Repita 6 vezes e devolva o brinquedo quase sempre.', 'Se ele rosnar ou travar o corpo, pare e veja a lição de brigas.']]],
    e: 'Puxar um pano, baixo e suave, sem erguer nem sacudir o pescoço.', c: 'Solta ao ouvir a palavra em 4 de 5 vezes.' },
  { t: 'Deixa', o: 'Ignorar algo tentador. Pode evitar uma intoxicação.', s: [
    ['Punho fechado', 3, ['Feche um petisco na mão e mostre.', 'Ele vai lamber e cutucar. Espere.', 'Quando afastar o focinho, “Boa!” e dê um petisco da outra mão.']],
    ['No chão', 3, ['Coloque o petisco no chão, coberto pela mão.', 'Diga “deixa” e espere ele olhar para você.', 'Recompense com outro petisco. O do chão nunca é o prêmio.']]],
    e: 'Tapete de lamber com um pouco de ração úmida.', c: 'Ignora o petisco descoberto por 3 segundos.' },
  { t: 'Meu tapete', o: 'Um lugar próprio para relaxar. Cada cão tem o seu.', s: [
    ['Tapete paga bem', 3, ['Coloque o tapete no chão.', 'Qualquer pata nele vale “Boa!” e petisco em cima do tapete.', 'Depois, só recompense as quatro patas.']],
    ['Vai pro tapete', 3, ['Aponte e diga “tapete”.', 'Peça deita quando ele chegar.', 'Dê petiscos lentos enquanto ele estiver calmo.', 'Libere com “Pronto!”.']]],
    e: 'Passeio de faro de 15 minutos.', c: 'Vai ao tapete e deita por 20 segundos.' },
  { t: 'Revisão da semana 2', o: 'Conferir antes de sair para o mundo.', r: true, s: [
    ['Circuito', 5, ['Fica por 8 segundos: 2 vezes.', 'Vem de outro cômodo: 2 vezes.', 'Solta: 2 vezes.', 'Deixa: 2 vezes.', 'Tapete: 1 vez.']]],
    e: 'Dia leve, com cobertor de cavar.', c: 'Acerta pelo menos 7 dos 9 pedidos.' },
  { t: 'Guia frouxa em casa', o: 'Aprender que perto de você é bom, antes da rua.', s: [
    ['Andar juntos', 4, ['Coloque peitoral e guia na sala.', 'Dê dois passos. Se a guia estiver frouxa, “Boa!” e petisco ao lado da sua perna.', 'Se esticar, pare. Continue quando afrouxar.']],
    ['Curvas', 3, ['Faça curvas e mude de direção.', 'Recompense quando ele acompanhar.', 'Nunca dê trancos.']]],
    e: 'Caça ao petisco no corredor.', c: 'Dá 10 passos seguidos com a guia frouxa.' },
  { t: 'Guia frouxa na rua', o: 'O mesmo jogo, com um cão por vez.', s: [
    ['Trecho curto', 5, ['Escolha um horário calmo e leve petisco melhor.', 'Deixe-o farejar por 2 minutos antes de treinar.', 'Pratique em um trecho de 20 metros.', 'Alterne: 1 minuto junto, 1 minuto livre para cheirar.']]],
    e: 'O restante do passeio é dele, no ritmo do faro.', c: 'Anda 20 metros com no máximo 3 paradas.' },
  { t: 'Campainha', o: 'O som da porta passa a significar tapete.', s: [
    ['Som baixo', 3, ['Toque uma gravação de campainha bem baixo.', 'Jogue petiscos no tapete antes de ele latir.', 'Repita 6 vezes.']],
    ['Som e tapete', 3, ['Toque o som, diga “tapete” e recompense lá.', 'Aumente o volume aos poucos.', 'Se latir, o volume subiu rápido demais.']]],
    e: 'Brinquedo recheado no tapete.', c: 'Vai ao tapete com o som em volume médio.' },
  { t: 'Dois no mesmo cômodo', o: 'Um treina, o outro espera. Os dois ganham.', s: [
    ['Revezar', 4, ['Cada um no seu tapete, separados por 2 metros.', 'Peça “senta” usando o nome de um deles.', 'Recompense quem fez e também quem esperou.', 'Troque a vez a cada 2 pedidos.']],
    ['Nome certo', 3, ['Diga um nome e recompense só quem foi chamado, se olhar.', 'Alterne sem ordem fixa.']]],
    e: 'Farejar em áreas separadas, para não haver disputa.', c: 'Espera no tapete enquanto o outro faz 2 pedidos.' },
  { t: 'Vem com distração', o: 'Chamar mesmo com algo interessante por perto.', s: [
    ['Um brinquedo no caminho', 3, ['Deixe um brinquedo parado no chão.', 'Chame com “vem!” e passe longe dele.', 'Pague com o melhor petisco.']],
    ['Guia longa', 5, ['Em local cercado ou com guia longa presa ao peitoral.', 'Espere ele cheirar algo e chame uma vez.', 'Festa na chegada e libere para voltar a cheirar.']]],
    e: 'Exploração livre na guia longa.', c: 'Vem em 4 de 5 vezes com uma distração leve.' },
  { t: 'Passeio em dupla', o: 'Juntar os dois só depois que cada um sabe andar sozinho.', s: [
    ['Com ajuda', 5, ['Se puder, chame outra pessoa: um cão para cada.', 'Andem em paralelo, a 2 metros de distância.', 'Aproximem aos poucos se as guias ficarem frouxas.']],
    ['Sozinho com os dois', 4, ['Tente só um trecho curto e calmo.', 'Pare se um dos dois puxar.', 'Recompense os dois quando as guias afrouxarem.']]],
    e: 'Tempo livre para os dois cheirarem.', c: 'Anda 20 metros ao lado do outro cão sem puxar.' },
  { t: 'Formatura', o: 'Celebrar e montar a rotina que continua.', r: true, s: [
    ['Tudo junto', 5, ['Nome, senta e deita: 1 vez cada.', 'Fica com 3 passos.', 'Vem de outro cômodo.', 'Deixa com petisco no chão.', 'Tapete com o outro cão por perto.']],
    ['Próximo mês', 2, ['Escolha 2 habilidades mais fracas.', 'Treine 5 minutos, 3 vezes por semana.', 'Continue recompensando. O treino não acaba aqui.']]],
    e: 'O passeio favorito dele.', c: 'Acerta pelo menos 5 dos 7 pedidos.' },
];

// grupo: convivencia | mordida | comando | problema | cuidado. b: blocos [título, [itens]]
const LICOES = [
  { id: 'mel-motivo', g: 'convivencia', t: 'Por que a Mel se irrita', r: 'Comece por aqui', b: [
    ['O que costuma ser', ['Aos 11 anos, ela pode querer sossego, e filhote insiste.', 'Dor na coluna, nos dentes ou nas juntas deixa o cão sem paciência.', 'Enxergar ou ouvir menos faz ela se assustar com quem chega de repente.', 'Disputa por comida, petisco, cama ou pelo seu colo.']],
    ['Primeiro passo', ['Marque uma consulta. Irritação nova em cão idoso pode ser dor.', 'Anote quando acontece: onde, quem chegou e o que havia por perto.']],
    ['Sinais de que ela pede distância', ['Vira a cabeça, lambe o focinho ou boceja.', 'Fica dura, olha fixo ou mostra o branco do olho.', 'Levanta o lábio, rosna ou tenta abocanhar.', 'Ao ver os primeiros sinais, chame o outro cão para longe. Não espere o rosnado.']],
    ['Não faça', ['Dar bronca quando ela rosna. O rosnado é o aviso antes da mordida.', 'Segurar a Mel para os filhotes cheirarem.', 'Deixar que eles se resolvam sozinhos.']]] },
  { id: 'mel-refugio', g: 'convivencia', t: 'Cantinho da Mel', r: 'Um lugar onde filhote não entra', b: [
    ['Como montar', ['Escolha um canto calmo, separado com portãozinho ou cercado.', 'Coloque cama, água e algo para roer. Sem degraus para chegar.', 'Só a Mel usa. Os outros não entram, nem com ela fora.']],
    ['Como ensinar', ['Jogue um petisco lá dentro e diga “Boa!” quando ela entrar.', 'Dê coisas gostosas ali, sem fechar, por alguns dias.', 'Depois feche por poucos segundos, com você por perto, e abra antes de ela pedir.']],
    ['No dia a dia', ['Sem ninguém olhando, a Mel fica separada dos outros.', 'Comida e petisco sempre em lugares separados.', 'Faça um momento só com ela todo dia.']]] },
  { id: 'mel-perto', g: 'convivencia', t: 'Treino: filhote por perto', r: 'A chegada deles passa a ser coisa boa para ela', b: [
    ['Preparar', ['Peça ajuda de outra pessoa: uma cuida da Mel, outra do filhote.', 'Use um portãozinho no meio e um filhote por vez, já cansado e calmo.', 'Sessões de 2 minutos, uma ou duas vezes por dia.']],
    ['Passo a passo', ['Comece longe, na distância em que a Mel olha e continua relaxada.', 'O filhote apareceu: diga “Boa!” e dê petiscos à Mel.', 'O filhote saiu: os petiscos param.', 'Recompense também o filhote por ficar calmo do lado dele.', 'Depois de 3 dias tranquilos, aproxime meio metro.']],
    ['Só então sem o portão', ['Os dois de peitoral e guia frouxa, andando em paralelo.', 'Deixe cheirar por 2 segundos, chame cada um e recompense.', 'Tudo com você olhando.']],
    ['Se ela reagir', ['Afaste com calma, sem bronca.', 'Na próxima, comece mais longe.', 'Se houver mordida ou não melhorar em 2 semanas, procure veterinário comportamental.']]] },
  { id: 'mel-vez', g: 'convivencia', t: 'Treino: cada um na sua vez', r: 'Evitar a briga na hora do petisco', b: [
    ['Antes de juntar', ['Treine a Mel sozinha, sem os outros tentando participar.', 'Ensine “tapete” a cada cão, separado (dia 13).', 'Siga o “Treino: filhote por perto” até ela ficar relaxada.']],
    ['Com portão no meio', ['A Mel de um lado, o outro cão do outro, cada um no seu tapete.', 'Diga o nome, peça um comando fácil e entregue o petisco no tapete.', 'Quem esperou também ganha.', 'Pare em 2 minutos, ainda sem confusão.']],
    ['Cuidado', ['Não jogue petisco no chão entre eles.', 'Se ela ficar dura ou olhar fixo, volte a treinar separado.']]] },
  { id: 'mel-paz', g: 'convivencia', t: 'Treino: deixar a Mel em paz', r: 'Para o Snoopy e a Zoe', b: [
    ['Como fazer', ['Com a Mel atrás do portão, espere o filhote olhar para ela.', 'Chame pelo nome e diga “vem!”.', 'Veio? “Boa!” e petisco longe da Mel.', 'Repita 5 vezes, um cão por vez.']],
    ['No dia a dia', ['Recompense quando ele passar pela Mel sem incomodar.', 'Ela deitada, comendo ou no cantinho: ninguém chega perto.', 'Gaste a energia deles antes, com faro e brincadeira.']],
    ['Evite', ['Contar só com o “vem” de quem ainda está aprendendo. Use o portão ou a guia.']]] },
  { id: 'morder', g: 'mordida', t: 'Morder as mãos', r: 'Trocar a mão por um brinquedo', b: [
    ['O que fazer', ['Tenha um brinquedo sempre por perto.', 'Se morder, pare a brincadeira por alguns segundos.', 'Ofereça o brinquedo e retome.', 'Filhote muito agitado pode estar com sono.']],
    ['Treino de 2 minutos', ['Mostre a mão aberta e parada por um segundo.', 'Não mordeu? “Boa!” e petisco com a outra mão.', 'Aumente para 2 e 3 segundos.', 'Depois, mexa a mão devagar.']],
    ['Não faça', ['Segurar o focinho ou bater.', 'Brincar de luta com as mãos.']],
    ['Procure ajuda', ['Mordida com rosnado, corpo rígido ou ferimento não é brincadeira.']]] },
  { id: 'morder-caes', g: 'mordida', t: 'Morder os outros cães', r: 'Separar brincadeira de briga', b: [
    ['É brincadeira', ['Corpo solto, os dois se revezam e voltam querendo mais.']],
    ['Não é brincadeira', ['Um tenta sair e o outro insiste.', 'Corpo duro, rosnado, lábio levantado, choro.']],
    ['O que fazer', ['Antes de esquentar, chame pelo nome e recompense.', 'Faça uma pausa com cada um em um canto.', 'Ofereça um mordedor para cada, em lugares separados.', 'Filhote mordendo a Mel: separe com o portão e veja os treinos de convivência.']],
    ['Se houver mordida', ['Não coloque as mãos entre eles. Use uma almofada grande ou um barulho forte.', 'Procure ferimentos e ligue para o veterinário, mesmo que pareçam pequenos.']]] },
  { id: 'mordedor', g: 'mordida', t: 'Treino: morder o certo', r: 'Mordedor vale mais que mão, móvel ou rabo', b: [
    ['Como fazer', ['Sente no chão com um mordedor, um cão por vez.', 'Ele pôs a boca no mordedor? “Boa!” e elogie.', 'Segure a outra ponta por alguns segundos e solte.', 'Termine com “Pronto!” e uma troca por petisco.']],
    ['Depois', ['Quando ele for morder outra coisa, ofereça o mordedor antes.', 'Treine “solta” (dia 11) e “deixa” (dia 12).']],
    ['Mordedores', ['Do tamanho certo, que não lasquem. Osso cozido não.', 'Para a Mel, mais macios. Veja os dentes dela com o veterinário.']]] },

  { id: 'nome', g: 'comando', t: 'Nome', r: 'Olhar para você quando é chamado', b: [
    ['Como fazer', ['Diga o nome uma vez.', 'Recompense assim que ele olhar.', 'Pratique com cada cão sozinho e, depois, com os dois.']],
    ['Evite', ['Repetir o nome várias vezes.', 'Usar o nome em broncas.', 'Juntar os dois nomes em um só chamado.']],
    ['Suba o nível', ['Mais distância, outro cômodo e depois a rua.']]] },
  { id: 'senta', g: 'comando', t: 'Senta', r: 'Um jeito educado de pedir as coisas', b: [
    ['Como fazer', ['Guie com a mão do focinho para trás da cabeça.', 'Marque com “Boa!” quando o bumbum tocar o chão.', 'Entregue o petisco baixo.']],
    ['Evite', ['Empurrar o bumbum ou as costas.', 'Séries longas de senta e levanta.', 'Piso liso.']],
    ['Atenção', ['Se ele sabia sentar e passou a evitar, pode ser dor. Fale com o veterinário.']]] },
  { id: 'deita', g: 'comando', t: 'Deita', r: 'A posição mais calma', b: [
    ['Como fazer', ['Do senta, leve o petisco até o chão, entre as patas.', 'Deslize a mão para a frente.', 'Recompense no chão.']],
    ['Evite', ['Puxar as patas ou a guia para baixo.', 'Chão gelado ou duro.']],
    ['Não funcionou?', ['Recompense primeiro só abaixar a cabeça. Depois, só os cotovelos.']]] },
  { id: 'fica', g: 'comando', t: 'Fica', r: 'Esperar até ouvir “Pronto!”', b: [
    ['Como fazer', ['Aumente uma coisa por vez: tempo, distância ou distração.', 'Volte até ele para recompensar.', 'Libere sempre com “Pronto!”.']],
    ['Evite', ['Aumentar o tempo e a distância juntos.', 'Brigar quando ele levanta.']],
    ['Suba o nível', ['30 segundos com você sentado. Depois, com o outro cão se mexendo.']]] },
  { id: 'vem', g: 'comando', t: 'Vem', r: 'O comando que protege', b: [
    ['Como fazer', ['Chame uma vez, com alegria.', 'Pague com o melhor petisco que tiver.', 'Muitas vezes, libere-o para voltar a brincar.']],
    ['Evite', ['Chamar para algo de que ele não gosta.', 'Soltar em local aberto. O faro pode falar mais alto que o treino.']],
    ['Com dois', ['Treine cada um pelo nome. Depois crie um chamado para os dois, como “turma, vem!”.']]] },
  { id: 'solta', g: 'comando', t: 'Solta', r: 'Entregar o que está na boca', b: [
    ['Como fazer', ['Ofereça uma troca melhor.', 'Diga “solta” logo antes.', 'Devolva o objeto quando for seguro.']],
    ['Evite', ['Abrir a boca à força, salvo em emergência.', 'Correr atrás dele. Vira brincadeira.']]] },
  { id: 'deixa', g: 'comando', t: 'Deixa', r: 'Não pegar', b: [
    ['Como fazer', ['Comece com o petisco na mão fechada.', 'Recompense quando ele desistir.', 'Passe para o chão e depois para o passeio.']],
    ['Evite', ['Dar como prêmio aquilo que você mandou deixar.']]] },
  { id: 'banheiro', g: 'comando', t: 'Banheiro', r: 'Ir ao lugar certo e fazer xixi', b: [
    ['Como fazer', ['Diga “banheiro” e caminhe com ele até o local.', 'Fique parado, sem brincar.', 'Quando começar, diga “faz xixi” baixinho, uma vez.', 'Ao terminar, “Boa!” e petisco ali mesmo.']],
    ['Quando a palavra funciona', ['Depois de muitas repetições, diga “faz xixi” ao chegar no local.', 'Se ele não fizer em 5 minutos, volte e tente de novo em 10 a 15.']],
    ['Evite', ['Repetir a palavra enquanto ele passeia ou brinca.', 'Dar o petisco só depois de voltar para a sala.']]] },
  { id: 'tapete', g: 'comando', t: 'Tapete', r: 'Ir para o próprio lugar e relaxar', b: [
    ['Como fazer', ['Recompense em cima do tapete.', 'Peça deita e entregue petiscos devagar.', 'Use nas refeições e visitas.']],
    ['Com dois', ['Um tapete para cada, com espaço entre eles.']]] },

  { id: 'xixi', g: 'problema', t: 'Xixi no lugar errado', r: 'O que muda quando há erro', b: [
    ['Comece pela aba Xixi', ['Lá estão a rotina, as palavras e o registro de cada um.']],
    ['Se os erros continuam', ['Diminua o espaço livre e o intervalo entre as idas.', 'Veja nos registros o horário em que mais erra.', 'Limpe de novo com produto enzimático.', 'Separe os dois para descobrir quem está errando.']],
    ['Veterinário', ['Mudança repentina, sangue, dor, muita sede ou xixi muito frequente.', 'Esforço sem sair urina é emergência.']]] },
  { id: 'latido', g: 'problema', t: 'Latido demais', r: 'Descobrir o motivo e reduzir o gatilho', b: [
    ['Por que acontece', ['Alerta, tédio, medo ou pedido de atenção.', 'Um começa e o outro acompanha.']],
    ['O que fazer', ['Bloqueie a visão da janela.', 'Treine a campainha com o tapete, no dia 17.', 'Recompense o silêncio, mesmo que curto.', 'Afaste quem começa e trabalhe com um por vez.']],
    ['Não faça', ['Gritar junto.', 'Usar coleira de choque ou de spray.']]] },
  { id: 'puxar', g: 'problema', t: 'Puxar a guia', r: 'Guia frouxa anda, guia esticada para', b: [
    ['O que fazer', ['Use peitoral bem ajustado.', 'Pare quando a guia esticar.', 'Recompense ao lado da sua perna.', 'Reserve tempo para farejar.', 'Passeie com um por vez até os dois aprenderem.']],
    ['Não faça', ['Trancos, enforcador ou guia presa na coleira. O pescoço também faz parte da coluna.']]] },
  { id: 'pular', g: 'problema', t: 'Pular nas pessoas', r: 'Quatro patas no chão ganham atenção', b: [
    ['O que fazer', ['Agache para cumprimentar.', 'Dê atenção e petisco com as patas no chão.', 'Se ele pular, vire de lado e espere.', 'Peça a mesma regra às visitas.']],
    ['Por que importa', ['Pulos repetidos trazem impacto para as costas dele.']]] },
  { id: 'destruir', g: 'problema', t: 'Destruir coisas', r: 'Dar o que roer e o que cavar', b: [
    ['O que fazer', ['Guarde o que não pode ser roído.', 'Ofereça mordedores seguros, separados para cada cão.', 'Crie uma caixa de cavar com panos.', 'Inclua jogos de faro todos os dias.']],
    ['Observe', ['Se só acontece quando ele fica sozinho, veja “Chorar sozinho”.', 'Se engolir pedaços, ligue para o veterinário.']]] },
  { id: 'sozinho', g: 'problema', t: 'Chorar sozinho', r: 'Ausências curtas que crescem aos poucos', b: [
    ['O que fazer', ['Comece com segundos: saia e volte antes do choro.', 'Aumente devagar e varie o tempo.', 'Faça saídas e chegadas calmas.', 'Filme para ver quando começa.']],
    ['Com dois', ['Ter companhia nem sempre resolve. Acostume cada um a ficar um pouco sem o outro.']],
    ['Procure ajuda', ['Pânico, ferimentos ou tentativa de fuga pedem veterinário comportamental.']]] },
  { id: 'sofa', g: 'problema', t: 'Subir no sofá', r: 'Pela rampa, sem pular', b: [
    ['O que fazer', ['Coloque uma rampa firme, larga e antiderrapante.', 'Guie com petisco, primeiro com ela no chão.', 'Treine a descida também.', 'Bloqueie o sofá quando não puder olhar.']],
    ['Se não quiser no sofá', ['Ofereça uma cama confortável ao lado e recompense lá.']]] },
  { id: 'brigas', g: 'problema', t: 'Ciúme e brigas', r: 'Evitar a disputa antes que comece', b: [
    ['Prevenir', ['Alimente em lugares separados.', 'Recolha potes e ossos depois.', 'Dê tempo individual para cada um, todos os dias.', 'Tenha camas, potes e brinquedos de sobra.']],
    ['Sinais para separar', ['Corpo duro, olhar fixo, rosnado ou bloquear a passagem.', 'Chame para longe com voz calma. Não puna o rosnado, ele é um aviso.']],
    ['Se brigarem', ['Não coloque as mãos entre eles.', 'Faça um barulho forte ou ponha uma almofada grande no meio.', 'Separe em cômodos e procure ferimentos.', 'Briga com ferimento ou repetida pede veterinário e profissional de comportamento.']]] },

  { id: 'coluna', g: 'cuidado', t: 'Coluna', r: 'Movimento sim, impacto não', b: [
    ['No dia a dia', ['Rampa no sofá e na cama.', 'Portão na escada.', 'Tapetes em piso liso.', 'Passeios regulares, porque músculo ajuda a proteger.', 'Nada de ficar em pé nas patas de trás.']],
    ['Sinais de alerta', ['Costas curvadas, tremor ou choro ao ser tocado.', 'Não querer andar, subir ou abaixar a cabeça.', 'Andar cambaleante ou arrastar as patas: emergência.']]] },
  { id: 'colo', g: 'cuidado', t: 'Colo certo', r: 'Sempre com duas mãos', b: [
    ['Como pegar', ['Uma mão sob o peito, a outra sob o quadril.', 'Mantenha as costas na horizontal.', 'Abaixe até as quatro patas tocarem o chão.']],
    ['Não faça', ['Levantar pelas axilas ou deixar o quadril pendurado.', 'Deixar pular do colo.', 'Carregar os dois ao mesmo tempo.']]] },
  { id: 'peso', g: 'cuidado', t: 'Peso', r: 'Cada quilo a mais pesa na coluna', b: [
    ['Confira', ['Você deve sentir as costelas com um toque leve.', 'Vista de cima, a cintura aparece.', 'Pese uma vez por mês e anote no perfil.']],
    ['Petiscos', ['Até 10% das calorias do dia.', 'Desconte da refeição e use pedaços minúsculos.', 'Pese a porção de cada cão. Eles podem precisar de quantidades diferentes.']]] },
  { id: 'higiene', g: 'cuidado', t: 'Dentes, orelhas e unhas', r: 'Pouco e sempre', b: [
    ['Rotina', ['Dentes: escove todo dia, se possível, com pasta para cães.', 'Orelhas: olhe toda semana. Cheiro forte ou coceira pede veterinário.', 'Unhas: apare quando tocarem o chão. Unha longa atrapalha a pisada.']],
    ['Como ensinar', ['Use “Toque e petisco”, do dia 6, com cada objeto.']]] },
  { id: 'dupla', g: 'cuidado', t: 'Treinar vários cães', r: 'Primeiro separados, depois juntos', b: [
    ['Como organizar', ['Treine um enquanto o outro rói algo em outro cômodo.', 'Alterne quem começa.', 'Não compare. É normal estarem em dias diferentes.', 'Junte os cães só quando cada um acertar sozinho.']]] },
];

const SOS = [
  { n: 'agora', t: 'Vá agora ao veterinário', i: ['Arrasta as patas, cambaleia ou não consegue ficar em pé.', 'Dificuldade para respirar, desmaio ou gengiva pálida ou azulada.', 'Convulsão.', 'Tenta urinar e não sai nada.', 'Barriga inchada e ânsia sem vomitar.', 'Comeu chocolate, uva, xilitol, cebola, remédio, veneno ou planta tóxica.', 'Muito calor: ofegante demais, mole ou confuso.', 'Atropelamento, queda ou sangramento que não para.'] },
  { n: 'hoje', t: 'Ligue ainda hoje', i: ['Costas curvadas, tremor ou choro ao se mexer.', 'Não quer andar, pular ou subir como antes.', 'Vômito ou diarreia repetidos. Com sangue ou apatia, vá agora.', 'Não come há um dia. Se for filhote, ligue já.', 'Olho fechado, vermelho ou opaco.', 'Mordida do outro cão, mesmo pequena.'] },
];
const SOS_COLUNA = ['Não deixe andar, pular nem subir escada.', 'Leve deitado em uma superfície firme ou caixa, com o corpo reto.', 'Não massageie, não estique e não espere para ver se melhora.', 'Não dê remédio de gente. Ibuprofeno, diclofenaco e paracetamol podem matar.'];

// Dias que envolvem a rua: versão para quem ainda não foi liberado pelo veterinário.
const EM_CASA = {
  3: 'Troque o passeio por um jogo de faro.', 6: 'Troque o passeio por um jogo de faro.', 9: 'Troque o passeio por um jogo de faro.', 13: 'Troque o passeio por um jogo de faro.',
  16: 'Faça o treino de guia no corredor ou no quintal onde só entram os cães da casa.',
  19: 'Faça só a primeira sessão. Troque a guia longa por chamar de um cômodo para outro.',
  20: 'Pratique dentro de casa, um cão com cada pessoa.',
  21: 'Troque o passeio pela brincadeira favorita.',
};

const XIXI = {
  vozes: ['“Banheiro”: ao caminhar até o local.', '“Faz xixi”: baixinho, enquanto ele faz.', '“Boa!”: assim que termina, com petisco ali mesmo.'],
  filhote: [
    ['Rotina de filhote', ['Leve ao acordar, depois de comer, beber, brincar e antes de dormir.', 'Fique junto por até 5 minutos. Não fez? Fique de olho e volte em 10 a 15.', 'Carregue até o local com as duas mãos se ela não aguenta chegar.', 'À noite, espere acordar uma ou duas vezes. Luz baixa, sem brincadeira.']],
    ['Espaço pequeno', ['Use um cercado com cama de um lado e tapete higiênico do outro.', 'Solte pela casa só com você olhando e logo depois do xixi.', 'Aumente o espaço após uma semana quase sem erros.']],
    ['Sinais de que vai fazer', ['Cheira o chão, roda, para de brincar ou se afasta.', 'Diga “banheiro” e leve na hora.']],
    ['Expectativa', ['Nessa idade ela ainda segura pouco. Erros são normais por alguns meses.', 'Filhote sem rua liberada usa o tapete ou uma área só dos cães da casa.']],
  ],
  adulto: [
    ['Recomeço de 2 semanas', ['Trate como se ele estivesse aprendendo agora.', 'Leve ao acordar, depois de comer, no meio do dia, à noite e antes de dormir.', 'Vá junto e recompense no local. Não basta abrir a porta.', 'Sem alguém olhando, deixe-o em um espaço menor e confortável.']],
    ['Xixi ou marcação?', ['Poça grande no chão costuma ser vontade ou falta de hábito.', 'Pouco xixi em móvel ou parede costuma ser marcação, comum quando chega um filhote.', 'Bloqueie os pontos marcados, limpe bem e converse com o veterinário sobre castração.']],
    ['Se ele já sabia e parou', ['Marque consulta. Pode ser infecção, dor ou outra doença.']],
  ],
  idoso: [
    ['Cão idoso', ['Deixe o banheiro perto, sem degraus, em piso que não escorregue.', 'Leve também no meio da noite se ela começar a não aguentar.', 'Escapes novos, muita sede ou dificuldade pedem consulta. Não é teimosia.']],
  ],
  todos: [
    ['Errou?', ['Se viu na hora, interrompa com calma e leve ao local.', 'Se já aconteceu, só limpe. Ele não liga a bronca ao xixi antigo.', 'Use produto enzimático. Evite os que têm amônia.']],
    ['Com mais de um', ['Leve um por vez no começo, para recompensar na hora certa.', 'Dê um tapete para cada, em lugares diferentes.', 'O mais velho não ensina sozinho. Cada um precisa da própria rotina.']],
  ],
};
