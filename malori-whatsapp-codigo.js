// ==UserScript==
// @name         malori TCG · WhatsApp (tudo num script só)
// @namespace    malori-tcg
// @version      4.32
// @description  Todos os scripts do WhatsApp da malori TCG num arquivo só: Núcleo (um por vez, /pausa, /status, /cmd), spoiler + Pix/envio + dados de envio, ajuste Pix/frete, lista de clientes, status na planilha, leilão automático, oferta do dia no grupo (19h), Caça Pokémon.
// @match        https://web.whatsapp.com/*
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @connect      docs.google.com
// @connect      googleusercontent.com
// @connect      raw.githubusercontent.com
// @connect      repositorio.sbrauble.com
// @connect      ligapokemon.com.br
// @connect      *
// @run-at       document-start
// @noframes
// @updateURL    https://raw.githubusercontent.com/gabmaloristore-ops/malori-whatsapp/main/malori-whatsapp-tudo.user.js
// @downloadURL  https://raw.githubusercontent.com/gabmaloristore-ops/malori-whatsapp/main/malori-whatsapp-tudo.user.js
// ==/UserScript==
// v2.81 (09/12/2026): foto da Liga em página de lista: só imagem de carta (pokemon_bkp/cd/), e o nome tem que estar DEPOIS da imagem (antes pegava o ícone da edição: Arceus/Uxie viraram ícone, Meloetta virou "BLK").
// v2.80 (09/12/2026): /atualiza (ou /atualizar) no seu chat recarrega o WhatsApp na hora (com o carregador, a recarga já traz o código novo do GitHub).
// v2.79 (09/12/2026): conferência da foto pela 1ª palavra do nome (Uxie LV.55 ↔ Uxie).
// v2.78 (09/12/2026): leilão 0.16.1 — foto da Liga CONFERIDA: busca sem o que está entre parênteses no nome ("Nidorina (AR, 30th)" → "Nidorina") e só aceita a imagem se a página/lista da Liga for da carta com esse nome (antes vinha Eevee, Bouffalant, Ariados no lugar). Sem foto certa → a carta não entra no sorteio.
// v2.77 (09/12/2026): leilão 0.16.0 — no último dia do prazo de pagamento (fim + 7 dias), lembrete no seu PV com quem ainda não pagou (aba Leilões da planilha).
// v2.76 (09/12/2026): abrir conversa — se a busca pelo nome inteiro não acha (emoji, "/" no nome, ex.: "🌊 Mar de Cartas/Grifo Geek", "VIT STORE TCG 💎🔥"), busca pelo pedaço de texto do nome e confere pelo título.
// v2.75 (09/12/2026): atualização sem o Tampermonkey checar — o script instalado vira um carregador (v3.0) que puxa este arquivo (malori-whatsapp-codigo.js) por @require; com "Recursos externos → Intervalo de atualizações: Sempre" no Tampermonkey, a versão nova entra na próxima recarga.
// v2.74 (09/12/2026): divulgação — no dia da live, a live passa na frente do leilão; VIT, PJ (2 posts/dia) e Biludo (até 5) recebem live E o outro tema no mesmo dia.
// v4.32 (01/01/2027): torneio no formato suíço (3 rodadas pra todo mundo, sem eliminar ninguém, e final entre os 2 primeiros; com número ímpar, quem sobra enfrenta um treinador do computador). Mata-mata continua como opção no menu. Medalha Pioneiro de Kanto: 40 Pokémon diferentes sem lendário e doce do dia em 43 dias até 26/02.
// v4.31 (01/01/2027): Pokémon por compra vem com doces junto: 2, 5 (R$ 100), 10 (R$ 300) ou 20 (R$ 1.000). O dono captura igual a todo mundo, com o mesmo sorteio; só fica fora do ranking e do pódio. Se foi ele que escolheu o Pokémon pelo nome no spawn, continua levando só se ninguém mais acertar.
// v4.30 (31/12/2026): Pokémon por compra com valores novos: incomum a partir de R$ 100, raro R$ 300, lendário R$ 1.000.
// v4.29 (31/12/2026): revisão da Caça antes de valer: explicações mais curtas, respostas no privado sem fila travada, trocas e pedidos repetidos, nível do ginásio no máximo 1 por dia. Pokémon de começo direto no grupo (/pidgey, /caterpie, /weedle, /mankey), todos os dias de check-in guardados, aparições automáticas das 8h às 23h, chaves dos ovos e da vitrine no menu (desligam ao começar do zero) e ginásio direto pela Pokédex.
// v4.28 (31/12/2026): /comecar (1 Pokémon de começo pra cada pessoa, no privado ou pela página; liga sozinho ao começar do zero), inicial de Kanto pra quem põe a Pokédex na tela do celular, ginásio com nível por pessoa (sobe a cada vitória), /checkin (só você: quem pegou o doce do dia), 2 doces a mais na 1ª captura do dia e lendário da caça de 3% pra 2%. /treino: contra o computador, com os próprios Pokémon ou sorteados e nível à escolha.
// v4.27 (31/12/2026): mais jeitos de ganhar doce: 1 por dia ao abrir a Pokédex e tocar em pegar (mais 3 a cada 7 dias seguidos), e 1 pra quem fica em 1º no placar da plateia de uma batalha do grupo (um por dia, no mínimo 3 pontos). Nada disso sai no grupo.
// v4.26 (31/12/2026): LENDÁRIO DA SEMANA (vem desligado, no menu > Pokémon no grupo): uma vez por semana, no dia e hora que você escolher, um lendário sorteado aparece no MALORI TCG com um link. Cada um luta do seu celular e a vida dele é uma só, dividida por todos. Se cair, todo mundo que lutou tem chance de capturar. /lendario mostra como está.
// v4.25 (31/12/2026): /analise no seu chat (só você): conta como foi a sua última batalha, turno a turno, e o que dá pra melhorar. /analise 3 resume as últimas três e /analise nome mostra a de outra pessoa. Vale pras lutas a partir de agora.
// v4.24 (31/12/2026): a revanche também sai no grupo, como amistosa e com o placar do duelo. Não dá doce nem conta no ranking.
// v4.23 (31/12/2026): o Pokémon extra por movimento pode aparecer a qualquer hora.
// v4.22 (31/12/2026): Pokémon extra por movimento no MALORI TCG, além dos do dia: quando várias pessoas conversam ou jogam, aparece um de surpresa. Divulgação, link, mensagem encaminhada, robô e as suas não contam. Limite por dia e chave no menu.
// v4.21 (31/12/2026): /testefoto no seu chat: manda uma foto sem abrir a tela. Se der certo, as fotos da Caça (aparição, captura, presente, evolução, ovo) passam a sair assim; se falhar, continua pela tela como antes. /testefoto não desliga.
// v4.20 (31/12/2026): pela página: pedir e aceitar troca, e pegar a entrada da batalha sem mandar mensagem.
// v4.19 (31/12/2026): 3 pódios seguidos no torneio dão um lendário, e quem ganhou pode arriscar outro na Pokédex online (50% lendário, 50% raro).
// v4.18 (31/12/2026): lojinha maior: mais 5 itens de batalha, ovo de tipo e vitrine do dia pra comprar Pokémon com doce. /ovo mostra quanto falta e choca.
// v4.17 (31/12/2026): torneio de batalha: abre pelo menu, /torneio inscreve e solta a luta de cada um, chave na Pokédex online, prêmio pra 1º, 2º e 3º.
// v4.16 (31/12/2026): lojinha de doces na Pokédex online: itens de batalha (faixa, sobras e lente agora são conquistados) e ovos, que chocam com o tempo. /batalhar sem responder ninguém chama o grupo todo, e o primeiro /bora entra.
// v4.15 (31/12/2026): evoluir custa mais: 6 doces (comum), 15 (incomum) e 25 (lendário). Antes: 3, 5 e 10.
// v4.14 (31/12/2026): Pokédex online: dá pra evoluir e dar nome pela página. Na primeira vez a pessoa manda /entrar dex no privado da loja e recebe um link só dela, com uma chave. A página manda o pedido assinado com essa chave pelo Firebase e o script confere, faz e publica a resposta. Não sai nada no grupo.
// v4.13 (31/12/2026): /explica: explicação curta de cada assunto do jogo (/explica dex, /explica batalha...). Qualquer um usa, no grupo ou no privado da loja; no seu chat a resposta vem só pra você. /explica sozinho mostra os assuntos.
// v4.12 (31/12/2026): CORREÇÃO: salvar o contato no WhatsApp usava o número digitado (com o 9 a mais) e não dizia qual era a conversa; em conta antiga, sem o 9, ou com o código novo do WhatsApp, o nome não aparecia. Agora usa o número e o código da própria conversa. Batalha: cada pessoa começa até 3 desafios por dia (de 1 a 10, no menu; você fica fora do limite). Pokédex online: o script publica no Firebase a Pokédex de cada um (nome que já sai no grupo, Pokémon, doces e ranking; sem telefone e sem IV) a cada mudança, e o /dex passa a mandar o link da pessoa. Só liga depois que as regras novas forem coladas no Firebase (menu > Pokémon no grupo > Pokédex online).
// v4.11 (31/12/2026): resultado automático da batalha: o menu aberto não segura mais a leitura, e se o Tampermonkey não deixar o script ler (falta a permissão do firebaseio.com) você recebe um aviso no seu chat.
// v4.10 (31/12/2026): CORREÇÃO: o cadastro (e ficha, venda, Pix) não reconhecia a conversa aberta de número não salvo ou sem foto (a inicial que aparece no lugar da foto entrava como nome). Agora compara também pelo telefone; se ainda assim não reconhecer, o menu diz o que viu no topo.
// v4.09 (31/12/2026): gerações liberadas na Caça, no menu (vem com todas): sorteio, prêmios, evoluções e o total da Pokédex seguem só as escolhidas. Pokémon que a pessoa já tem não some.
// v4.08 (31/12/2026): menos bagunça no grupo: uma batalha por vez (dá pra mudar no menu, de 1 a 5), cada pessoa em um desafio só, e /ginasio no grupo só aponta pro privado da loja. O resultado da batalha e do ginásio chega sozinho: a página deixa num recado no Firebase e o script lê a cada 15 s (o /resultado continua valendo).
// v4.07 (31/12/2026): a mensagem do link de batalha diz qual é a sala (o mesmo código aparece na página).
// v4.06 (31/12/2026): os links de batalha levam um número que muda a cada link, pra o aparelho nunca abrir uma versão velha da página.
// v4.05 (31/12/2026): /linkbatalha escrito por você em qualquer conversa manda um link de batalha aberto: os dois abrem o mesmo link e jogam, sem ser do grupo nem confirmar quem é. Não vale doce nem ranking.
// v4.04 (31/12/2026): /cmd aceita um assunto: /cmd nome, /cmd troca, /cmd leilao mostra só os comandos que têm a ver (primeiro os que têm a palavra no próprio comando). /cmd sozinho continua mostrando tudo. No MALORI TCG qualquer um pode mandar /cmd (ou /cmd troca) e vê só os comandos que todo mundo pode usar; os seus e os de adm não aparecem lá.
// v4.03 (31/12/2026): Batalha: /cancelar desiste do desafio aberto (quem desafiou ou foi desafiado, até os dois pegarem a entrada; o dono cancela qualquer um, a qualquer hora, também com o código).
// v4.02 (31/12/2026): /dardoce 5 pra fulano (só o dono, no seu chat ou no grupo respondendo a pessoa; número negativo tira; "calado" não avisa o grupo). Batalha: quem tem um shiny da espécie leva a cor shiny no link.
// v4.01 (31/12/2026): Batalha: só joga quem foi desafiado. O link do grupo serve pra assistir; quem vai batalhar toca em "Vou batalhar", manda /entrar CODIGO no privado da loja e recebe a entrada dele, depois de o script conferir o contato. O resultado só vale se os dois pegaram a entrada.
// v4.00 (31/12/2026): Caça Pokémon, só pro dono: /darpkm aceita "max" (IVs no máximo) e /mudariv muda os IVs de um Pokémon (max, uma porcentagem ou os 6 números), só no seu chat. O aviso do presente no grupo não fala de IV.
// v3.99 (31/12/2026): /ginasio: a mensagem diz pra mandar o comando de novo a cada dia (o link já vem com os Pokémon atualizados), em vez de guardar o link.
// v3.98 (31/12/2026): CORREÇÃO: /resultado, /ginasio e /topbatalha mandados por você no seu próprio chat não tinham resposta (o botão "Mandar o resultado" abre a conversa da loja, que pra você é o seu chat). O resultado agora é aceito até 3 h depois do fim do prazo do link.
// v3.97 (30/12/2026): Batalha Pokémon pelo grupo, com chave no menu (vem desligada; desligada, só você consegue desafiar, pra testar). /batalhar respondendo alguém solta o link com os Pokémon dos dois; o resultado volta com /resultado, no grupo ou no privado da loja, e vale uma vez só. /ginasio manda o link do ginásio do dia. Doces por batalha e ginásio, e /topbatalha com o ranking da semana.
// v3.96 (30/12/2026): Caça Pokémon: propor uma troca nova não apaga mais a anterior. Cada pessoa pode ter até 5 abertas; quem tem mais de uma esperando escolhe com /aceito e o nome do Pokémon.
// v3.95 (30/12/2026): Caça Pokémon: a Pokédex (tudo que a pessoa já teve) e os Pokémon que ela tem agora viraram duas listas. Quem troca não perde mais o registro na Pokédex. Comando novo: /meuspkm.
// v3.94 (30/12/2026): lembretes no MALORI TCG de vez em quando (padrão: 1 a cada 3 dias, entre 11h e 18h), alternando a Pokédex da Caça e o link do site. Tela no menu 🎴 > Lembretes do grupo; /pausa lembrete desliga.
// v3.93 (30/12/2026): Caça Pokémon: o sorteio agora é entre quem acertar até 5 segundos depois do primeiro (antes eram os 30 segundos inteiros, e dava pra copiar). Só vale se o primeiro acertar nos 30 segundos iniciais; depois disso, leva o primeiro.
// v3.92 (30/12/2026): Caça Pokémon: quem acerta nos primeiros 30 segundos entra num sorteio, com mais chance pra quem acertou antes (chave no menu). O dono só captura se mais ninguém acertar e fica fora do ranking e do pódio. Evoluções, trocas e nomes vão pra planilha. Pokémon por compra passa pro MALORI TCG, dizendo só quem ganhou o quê.
// v3.91 (30/12/2026): Caça Pokémon: botão "Começar do zero" no menu (zera Pokédex, doces, nomes e ranking de todo mundo, com cópia de segurança e desfazer) e aviso de temporada nova pro MALORI TCG. /resetdex também guarda a cópia. Tempo até o Pokémon fugir (mínimo e máximo) ajustável no menu.
// v3.90 (30/12/2026): Caça Pokémon: /evoluir responde com a foto do Pokémon novo (se a foto falhar, sai o texto). Pedido no meio de uma caçada é atendido quando ela acaba. Comando com o nome do Pokémon solto não conta mais como palpite.
// v3.89 (30/12/2026): /ban número motivo põe nos banidos quem nunca entrou no grupo (ou /ban respondendo um cartão de contato no seu chat). Pedido de entrada de quem está banido é recusado sozinho, com aviso no seu chat; se a pessoa entrar de outro jeito, só avisa.
// v3.88 (30/12/2026): lista de banidos: todo /rocket e /jenny fora anota quem saiu (aba Banidos da planilha), pede no privado o motivo pra quem removeu e avisa no seu chat se a pessoa pedir pra entrar ou voltar. /banidos, /desban 1234, /motivo 1234 texto.
// v3.87 (30/12/2026): quem é liberado (/adm ok ou menu) recebe no privado um aviso com o que pode fazer e como usar; comando novo liberado depois também avisa. /adm avisa nome manda de novo.
// v3.86 (30/12/2026): menu > Quem pode usar comandos: libera outra pessoa pra usar o /rocket no MALORI TCG, com chavinha pra /jenny e /lacrado. Pelo chat: /adm ok nome, /adm tira nome, /adm lista. Ela usa respondendo ou marcando a pessoa, e tudo que fizer chega no seu chat.
// v3.85 (28/12/2026): aviso da lista de alerta traz o nome dos grupos onde a pessoa foi apontada e a data (colunas da planilha), sempre com a explicação completa.
// v3.84 (28/12/2026): aviso da lista de alerta diz direto o que a regra manda pra aquela pessoa (tira ou pode ficar) e por quê; quem pede e entra em seguida gera um aviso só.
// v3.83 (28/12/2026): Caça Pokémon: /dex nome abre a Pokédex de outra pessoa (/dex nome completo lista todos). Só o Gabriel: no seu chat ou dentro do grupo.
// v3.82 (28/12/2026): /parceiro respondendo a mensagem do convite (link ou cartão): entra no grupo e já cadastra. Fora do seu chat, o comando é apagado da conversa.
// v3.81 (28/12/2026): /parceiro adiciona grupo parceiro na divulgação, escrito no seu chat (/parceiro nome do grupo) ou dentro do próprio grupo. Sem dizer o que divulgar, só nosso grupo e leilão. /parceiro tira desfaz.
// v3.80 (28/12/2026): /rocket e /jenny acham os anúncios de 48 h mesmo com o WhatsApp recém-aberto (antes liam só o pedaço mais novo da conversa).
// v3.79 (28/12/2026): /rocket e /jenny fora apagam a mensagem respondida e os anúncios da pessoa das últimas 48 h antes de remover; /jenny apaga o anúncio e adverte. Ao abrir, o script lê também o que passou no grupo enquanto estava fechado.
// v3.78 (28/12/2026): /jenny: aviso no grupo pra quem posta lacrado sem permissão, respondendo o anúncio; /jenny fora remove. /rocket fica só com despedidas da Equipe Rocket.
// v3.77 (28/12/2026): /rocket 1234 remove a pessoa do MALORI TCG (só o Gabriel; nunca adm). No grupo, respondendo a mensagem dela, sai com uma despedida; no seu chat, sai calado.
// v3.76 (28/12/2026): Caça Pokémon: /ivpkm aceita o Pokémon (/ivpkm charizard, /ivpkm charizard ricardo) ou o nome que deram a ele. Só no seu chat.
// v3.75 (28/12/2026): Guarda do grupo: avisa só no seu chat quando alguém da Lista de alerta pede pra entrar, entra ou está no MALORI TCG, e quando alguém sem permissão anuncia lacrado (/lacrado ok 1234 libera). Não remove nem escreve no grupo.
// v3.74 (28/12/2026): Caça Pokémon: evoluir melhora os IVs (+3 em cada atributo, até 31). Continuam escondidos.
// v3.73 (28/12/2026): Caça Pokémon: doces por raridade (1 comum, 2 incomum, 3 raro, 5 lendário) e /nomear: 10 doces dão um nome a um raro ou lendário na última forma. /tirarnome no seu chat apaga um nome.
// v3.72 (28/12/2026): Caça Pokémon: evoluir usa doces no lugar de 3 iguais. Cada captura dá 1 doce (as antigas contam); evoluir custa 3 (comum), 5 (incomum) ou 10 (raro e lendário).
// v3.71 (28/12/2026): Caça Pokémon: cada aparição vai pra planilha do jogo (aba Aparições: grupo, hora, se fugiu, quantos tentaram); freio nos comandos do jogo (5 por pessoa em 10 min); pódio do campeão da semana no MALORI TCG.
// v3.70 (28/12/2026): Caça Pokémon: ao ser capturado ou fugir no MALORI TCG, avisa a faixa de horário do próximo ("entre 16h30 e 17h"). Chave e tamanho da faixa (5 a 60 min) no menu. Só com o automático ligado.
// v3.69 (28/12/2026): campeão da semana sai com a foto de perfil do vencedor (sem foto ou foto privada: sai a inicial do nome). Menu ganha "Ver prévia do pódio", que mostra a arte sem mandar nada.
// v3.68 (28/12/2026): Caça Pokémon: /trocar (com /aceito e /recuso) e /evoluir (3 iguais viram a evolução) nos dois grupos. Em teste no Trubby: quem compra e paga ganha um Pokémon (raridade pelo valor) e, na segunda, pódio da semana com um raro pro campeão. Os dois têm chave no menu.
// v3.67 (28/12/2026): Caça Pokémon: sem aparição automática no Trubby (só /spawnpkm); 2 a 4 min pra capturar, com a tela livre pros outros scripts enquanto espera; ao fugir não diz qual era; dica só se alguém tentou até a metade do tempo; /darpkm pode contar pro ranking ("valendo").
// v3.66 (28/12/2026): Caça Pokémon revisada. Nome de OUTRO Pokémon não vale mais como erro de digitação (Latios x Latias, Slaking x Seaking...); comandos lidos pelos dados do WhatsApp nos dois grupos e no seu chat (antes o que chegava durante uma caçada se perdia no Trubby); jogador reconhecido pelo contato, não só pelo nome. Novo: /darpkm (dar um Pokémon), IVs escondidos (/ivpkm, só no seu chat), dica no meio, colocação na semana, "era o Fulano" quando foge, e o seu spawn no MALORI TCG passa a contar (chave no menu).
// v3.65 (28/12/2026): "Quem é esse Pokémon" (/kdpkm) desligado por enquanto e fora das mensagens, do menu, do /status e do /cmd. /rankpkm passa a ser o ranking da Caça (igual ao /topcaca). Pra voltar: KD_LIGADO=true.
// v3.64 (28/12/2026): /rankpkm, /topcaca e /dex também respondem no grupo MALORI TCG (qualquer pessoa manda) e no seu chat "(você)" (antes só no Trubby x Malori). No seu chat o /rankpkm traz os dois rankings: o do jogo e o da caça.
// v3.63 (28/12/2026): Caça Pokémon: resposta certa que não estava desenhada na tela (janela minimizada, conversa rolada) não era lida e o Pokémon "fugia". Agora lê as respostas direto dos dados do WhatsApp, e a tela fica de reserva. Credita uma vez a captura perdida de 28/12 às 11:17.
// v3.62 (26/12/2026): /pix, /site e /pix site: você escreve dentro da conversa (privado ou grupo, no celular ou no PC) e o script manda ali a chave Pix (sozinha, pra copiar) e/ou o link do site. Só vale mensagem sua. No menu: "Pix e site".
// v3.61 (26/12/2026): Caça Pokémon: a captura saiu só em texto porque o envio da foto era tentado 1 vez só. Agora tenta até 3 vezes (aparição e captura) e o /cacainfo mostra o motivo da última falha.
// v3.60 (26/12/2026): menu > Pokémon no grupo: liga/desliga o seu spawn (/spawnpkm malori) e o automático no MALORI TCG, com quantos por dia (1 a 10, das 9h às 21h). O automático começa desligado; as capturas dele contam na Pokédex.
// v3.59 (25/12/2026): conserta o "http 429" (Google limitando as leituras da planilha): leituras uma por vez, sem repetir aba lida há menos de 30 s, e nova tentativa sozinha; na ficha do cliente dá pra tentar de novo. Se a leitura falhar, o guardado diz que falhou em vez de dizer que não tem nada.
// v3.58 (25/12/2026): "Mandar o que está guardado" mandava só parte da lista (ex.: só a pelúcia, sem as cartas e sem o total): usava a lista antiga dos clientes quando a 2ª leitura da planilha falhava. Agora usa o que o menu acabou de ler (memória de 60 s) e, se a planilha não responder, avisa em vez de mandar lista incompleta.
// v3.57 (25/12/2026): "Mandar o que está guardado" dizia "não tem nada guardado" mesmo com itens na lista (a leitura da planilha voltava vazia ou falhava). Agora tenta 3 vezes e, se a planilha não responder, diz que não conseguiu ler em vez de dizer que não tem nada.
// v3.56 (25/12/2026): menu ganha "Lançar venda": lança a venda (cliente da conversa aberta, itens do estoque, canal, pagamento, entrega e frete). Vai pra planilha como "Venda;{...}" e a mesa de Separação lança nas abas Vendas/Vendas Cartas e cria o card. Não manda mensagem pra ninguém.
// v3.55 (25/12/2026): conserta salvar contato na agenda (erro "user must have an id, phone, username or pnJid"): o WhatsApp mudou o jeito de receber os dados.
// v3.54 (24/12/2026): ofertas do grupo viram UMA oferta do dia, às 19h (teste de 7 dias). Produto, preço e quantidade vêm da aba "Oferta do dia" da planilha; só sai com OK? = sim. Sem linha aprovada no dia, não posta nada.
// v3.53 (23/12/2026): leilão que nunca abriu não é mais "encerrado" no grupo quando chega o horário do fim (aconteceu com o #4, sorteado antes da trava). Com o leilão travado, também não abre nem posta spoiler de um que já estava sorteado.
// v3.52 (23/12/2026): foto própria das cartas. Leilão só entra carta com foto tirada pelo Gabriel (nunca imagem da Liga); ofertas do grupo: mesma regra (sem carta fotografada, saem só os lacrados).
// v3.51 (23/12/2026): pedido de avaliação: quando o pacote dos Correios consta como entregue (aba Vendas ou SuperFrete), o cliente recebe a mensagem no privado, uma vez por pacote. /avaliar fulano manda na hora; chavinha no menu e /pausa avaliacao.
// v3.50 (22/12/2026): com o menu aberto o script não começa nada novo (nem troca de conversa, nem recarrega); volta ao fechar o menu ou depois de 5 min sem mexer. Leilão rodando não espera. O menu mostra quem está usando a tela agora.
// v3.49 (22/12/2026): cadastro pelo menu acompanha a conversa aberta (dá pra abrir o cadastro antes ou depois da conversa) e avisa quando a pessoa já é cliente.
// v3.48 (22/12/2026): grupo parceiro que muda de nome continua sendo achado (guarda o código do grupo); no menu dá pra escolher o grupo quando não achar.
// v3.47 (22/12/2026): menu completo: divulgação do dia (liberar, tirar, postar agora), ofertas, cobrança, live, ficha do cliente da conversa aberta e cadastro de cliente; chavinha dos avisos da apostila (Krav Maga); bolinha vermelha quando algo falha; o mouse em cima mostra o comando.
// v3.46 (22/12/2026): menu na tela: botão 🎴 com chavinhas pra ligar/desligar cada parte, pausar tudo e ver o status (mesmas pausas do /pausa); boas-vindas também pode ser desligada.
// v3.45 (22/12/2026): tela travada e grupo não encontrado: abre conversa, manda aviso no seu chat e posta texto nos parceiros pelos módulos do WhatsApp (sem busca na tela, vale com a janela escondida); rascunho esquecido e ciclo preso não param mais tudo; o status da planilha diz por que cada grupo falhou.
// v3.44 (22/12/2026): correção de bugs: pedidos de Pix/frete da v3.04 que nunca eram reconhecidos, cobrança indo pra conversa parecida ou repetida, celular lido como CPF, CEP com ponto, post de parceiro sumindo no fim do horário, itens perdidos na fila da planilha.
// v3.43 (22/12/2026): lista de clientes e endereços saíram do código; lê das abas Clientes zap e Clientes com o seu login do Google, sem link público.
// v3.42 (22/12/2026): /venda (teste) entende "a custo" / "preço de custo".
// v3.41 (22/12/2026): /venda no seu chat, em MODO TESTE — lê cliente + itens, acha os produtos no Estoque/cartas, mostra preço, estoque e lucro. Não grava nada.
// v3.40 (22/12/2026): divulgação — quando o grupo não abre, o log guarda em que passo parou (busca, clique, topo da conversa, aviso na tela).
// v3.39 (22/12/2026): /etiqueta — endereço sem vírgula ("Rua X 81 ap 52") separa certo número e complemento; "Santo André sp" vira cidade, não nome do cliente. Divulgação: com a janela do Chrome escondida, adia em vez de desistir.
// v3.38 (22/12/2026): acha o seu chat pelo seu número (não pelo nome/tela) pra ler os comandos; grava diagnóstico da tela.
// v3.37 (22/12/2026): comandos do seu chat lidos direto das mensagens (se a lista de conversas estiver fora da tela, ou se você mandar outra coisa logo depois, o /etiqueta não se perde) e passam na frente da divulgação; depois de erro na divulgação a tela é arrumada.
// v3.36 (22/12/2026): /etiqueta não trava mais quando a busca da rua pelo CEP não responde (permissão do Tampermonkey pendente): espera 8 s e pede o endereço.
// v3.35 (22/12/2026): /etiqueta de quem não está na aba Clientes (nome ou CEP), com cadastro incompleto ou sem valor → o script pede os dados no seu PV; você responde ali mesmo (junto ou separado), ele completa a rua pelo CEP, cadastra na planilha e cria a etiqueta. "cancela" desiste. Medida da caixa agora vale em qualquer lugar do comando.
// v3.34 (21/12/2026): pedido do site — quando o cliente manda "Olá! Pedido na malori TCG: ..." no privado, o script lê (sem responder) e põe na fila da planilha ("Pedido;..."); o Apps Script malori-pedidos-do-site.gs cria a reserva e a mesa de Separação puxa.
// v3.33 (20/12/2026): /guardado mostra o que falta pagar: item da Vendas com Pagamento ≠ pago (e de Vendas Cartas/Leilões) sai marcado "(falta pagar)" e a mensagem traz "Já pago" e "Falta pagar". Item "embalado" (caixa fechada, ainda não postada) também conta como guardado.
// v3.32 (19/12/2026): LEILÃO TRAVADO (automático, spoiler, abertura e /iniciarleilao) até revisar o estoque — leilão #3 vendeu cartas que não estavam em estoque.
// v3.31 (19/12/2026): etiqueta da SuperFrete com rastreio → manda "Rastreio;cliente|código|serviço|preço" pra aba Dados do script; a mesa de separação põe o rastreio no card e na aba Vendas sozinha.
// v3.30 (19/12/2026): Pix recebido — o Apps Script da planilha lê o e-mail do Nubank (encaminhado do Hotmail pro Gmail), acha o cliente pelo nome de quem pagou, dá baixa no que ele deve (parcial ou a mais também) e deixa a mensagem na aba "Pix recebidos"; o script manda no PV do cliente ("Recebi seu Pix de R$ X… faltam R$ Y / sobraram R$ Z") e te avisa no PV. Pix sem dono: escreva o cliente na coluna D da aba.
// v3.29 (19/12/2026): quem arrematou no leilão e não está na aba Clientes vira cliente sozinho no fechamento: nome do perfil + 4 últimos dígitos ("Gabriel 2184"), contato salvo no WhatsApp (só se ainda não estiver salvo; nada é apagado) e linha "Cliente;" pra planilha (o Apps Script "cadastro automático" põe no fim da aba Clientes, já ligado às compras do leilão). Nome esquisito → entra como "cliente 1234" e o script pergunta o nome no PV; a resposta (ou /nome 1234 Fulano) troca o nome e salva o contato.
// v3.28 (19/12/2026): avisos da apostila saem pelos módulos do WhatsApp (pvNumero, igual às cobranças do leilão): sem recarregar e funciona com leilão rodando. O link com recarga fica só de reserva.
// v3.27 (19/12/2026): /avisos mostra o motivo do último ciclo e o log; leitura da planilha com limite de 45 s.
// v3.26 (19/12/2026): avisos da apostila — limite do dia só segura até amanhã (não para tudo); só envia se a página abriu mesmo pelo link do número; envio travado no meio vira erro em 6 min.
// v3.25 (19/12/2026): parte nova "Avisos da apostila": manda no WhatsApp os avisos da Apostila Revans que caem na planilha "Apostila Revans - Avisos WhatsApp" (um por vez, 20–40 s, limite 30/dia, para em QR/bloqueio). /avisos e /avisos volta no seu chat.
// v3.24 (19/12/2026): /frete (e /cotar) aceita caixa no fim: /frete 09230660 50x30x10 1kg · /frete fulano 30x20x10 500g · /frete fulano lacrado (caixa salva). Peso em kg ou g; sem peso usa 1 kg.
// v3.23 (19/12/2026): /guardado (e a resposta automática "o que tenho guardado?") também lê a aba Reservas: itens com status "reservado" aparecem marcados "(reservado, falta pagar)" e com o total separado. Eles NÃO entram no valor da declaração da etiqueta.
// v3.22 (18/12/2026): divulgação nos parceiros não precisa mais do /divulga ok — a prévia continua chegando no seu PV e os posts liberam sozinhos 30 min depois, se você não cancelar. /divulga ok libera na hora · /divulga vit cancelar tira um grupo · /divulga cancelar (sozinho) cancela a divulgação de hoje toda.
// v3.21 (15/12/2026): /horario N <quando> [duração] no seu chat — muda o horário do leilão preparado que ainda não abriu (ex.: /horario 7 sexta 21h · /horario 7 amanha 20h 2h · /horario 7 agora 30min). Mantém a duração se não disser outra, recalcula o spoiler e pede o /ok de novo.
// v3.20 (15/12/2026): /leilao (ou /verleilao) no seu chat — mostra o leilão preparado: grade das cartas (imagem) + resumo com status, horários, lance → arremate de cada carta, custo/lucro, totais e o próximo passo. Nada vai pro grupo.
// v3.19 (15/12/2026): /liga também nos grupos Trubby x Malori e MALORI TCG — qualquer pessoa manda, o script responde no grupo (mensagem automática, primeiro nome de quem pediu, sem preço do site, avisa se tem na loja). Limite: 1 pedido a cada 30 s por pessoa, 30 por hora. /pausa liga desliga.
// v3.18 (15/12/2026): /liga — Normal/Foil/Reverse só separa em carta comum/incomum/rara; ex, full art, ilustração etc. sai num preço só ("Carta"). Acentos no nome da edição (Her&oacute;is → Heróis).
// v3.17 (15/12/2026): /frete mandar — acompanha a resposta do cliente pela conversa em que a cotação acabou de ser enviada (antes procurava pelo número e não achava conversas com id novo do WhatsApp, "Não achei a conversa dele na lista").
// v3.16 (15/12/2026): /liga só com o código vale (/liga 125/197 pt) quando o código é de uma carta só; preço escondido no idioma → mostra o menor visível nesse idioma ao lado do geral.
// v3.15 (15/12/2026): /liga nome código idioma [estado] no seu chat → foto, edição, quantos anúncios tem no idioma/estado e o menor preço da Liga (+ preço do site, -10%). Sem anúncio no idioma/estado → "preço a combinar".
// v3.14 (14/12/2026): atualização — recarrega sem o aviso "Quer atualizar o site?" do WhatsApp (a página ficava parada esperando clique).
// v3.13 (14/12/2026): /cobrar — depois do aviso de prazo do leilão, /cobrar 2 (nº da lista), /cobrar fulano ou /cobrar todos monta a mensagem de cobrança (só o que falta, com o prazo) e manda a PRÉVIA no seu PV; /cobrar ok manda no privado do cliente + chave Pix separada. A lista do /cobranca e do lembrete agora vem numerada.
// v3.12 (14/12/2026): frete/etiqueta mais simples e só Correios (Mini Envios, PAC, SEDEX). /frete fulano cota (ou /frete CEP) · /frete mandar manda a cotação pro cliente · /etiqueta fulano [pac|sedex|mini] [valor] cria (valor = sacolinha se não passar) · /etiqueta mandar [fulano] [cobrar] avisa o cliente. Cliente que pede Loggi/Jadlog/J&T recebe aviso automático de que é só Correios.
// v3.11 (12/12/2026): /encerrar não diz mais "todas as cartas foram arrematadas" no resultado (essa frase só sai quando todas foram mesmo).
// v3.10 (12/12/2026): /encerrar N encerra o leilão que está rodando antes do horário (o vigia lê os votos uma última vez e fecha normal: resultado, planilha, cobranças).
// v3.09 (11/12/2026): tira o "teste rápido" de leilão que tinha sobrado do teste de 28/11 (sorteava um leilão TESTE de 10 min quando o leilão atual era cancelado). Só volta se for ligado de propósito.
// v3.08 (11/12/2026): CORREÇÃO: com o sorteio automático pausado (/pausa sorteio), o leilão já sorteado não abria nem avisava (a pausa travava a abertura e depois o leilão era cancelado). Agora a pausa só impede sortear um novo.
// v3.07 (11/12/2026): o cliente pergunta no PV o que tem guardado ("o que tenho guardado?", "minha sacolinha"...) e recebe a lista na hora (só se achar algo no nome dele; senão só avisa você). Comando no seu PV: /guardado fulano (manda pro cliente) · /guardado fulano ver (só pra você).
// v3.06 (11/12/2026): etiqueta paga avisa em até 1 min (nas primeiras 3 h depois de criada); link do PDF em A6 (térmica) + A4.
// v3.05 (11/12/2026): /etiqueta aceita loggi e jadlog (ex.: /etiqueta fulano 100 loggi); cotação também mostra Loggi quando a conta tiver.
// v3.04 (11/12/2026): muito mais formas de pedir frete/envio ("quanto pra mandar", "frete pro meu cep", "me manda as cartas", "pode postar", "fecha o envio"...) e Pix ("quanto te devo", "fecha a conta", "como te pago", "me passa o total", "qual o cnpj"...).
// v3.03 (10/12/2026): frete mais limpo — cliente com endereço salvo que pede envio recebe UMA mensagem (o que vai no pacote + endereço + opções de frete) só depois do seu /etiqueta ok; sacolinha soma como a aba Clientes zap (sacolinha/separado + leilão); caixa "lacrado" se tiver lacrado; mesmo nome (apelido) em todas as mensagens.
// v3.02 (10/12/2026): pedido de envio curto também conta ("Envio", "Faz envio", "faz o envio", "e o envio?", "pode mandar").
// v3.01 (10/12/2026): quando o cliente escolhe o frete, o script cria a etiqueta sozinho no carrinho da SuperFrete; declaração = soma da sacolinha dele (abas Vendas e Vendas Cartas). Pagamento continua com você.
// v3.00 (10/12/2026): depois que a cotação vai pro cliente, se ele responder o serviço ("prefiro sedex", "pac", "mini"), chega aviso no seu PV com o comando da etiqueta pronto.
// v2.99 (10/12/2026): a cotação de frete que chega no seu PV vem com /etiqueta ok → manda a cotação pro cliente (mensagem automática, ele escolhe o serviço).
// v2.98 (10/12/2026): quando o cliente pede envio (com endereço salvo) ou manda os dados com CEP, o script cota na SuperFrete (PAC, Mini Envios, SEDEX) e manda a cotação no SEU PV (teste; ainda não vai pro cliente).
// v2.97 (10/12/2026): chave Pix SEMPRE numa mensagem separada, sozinha (resposta automática de Pix, PV do arrematante do leilão e /etiqueta enviar ... valor), pra copiar fácil.
// v2.96 (10/12/2026): /etiqueta enviar funciona sem rastreio (ex.: /etiqueta enviar fulano valor pra cobrar o frete antes de postar); a mensagem avisa que o código vem depois.
// v2.95 (10/12/2026): resposta automática de Pix/envio também pra quem está no grupo MALORI TCG (ex.: arrematou no leilão), mesmo sem cadastro na aba Clientes.
// v2.94 (10/12/2026): /etiqueta enviar fulano valor → a mensagem leva o valor do frete (preço da etiqueta, ou /etiqueta enviar fulano valor 25) e a chave Pix. Sem "valor" vai só o rastreio.
// v2.93 (10/12/2026): /etiqueta enviar fulano → prévia no seu PV da mensagem automática com o rastreio; /etiqueta ok manda no privado do cliente (número da aba Clientes).
// v2.92 (10/12/2026): /etiqueta — caixas com nome (/etiqueta caixa lacrado 10x15x20 0.5; depois /etiqueta fulano 300 lacrado) ou medidas no fim do comando. 2x11x16 0.1 continua o padrão das cartas.
// v2.91 (10/12/2026): leilão 0.18.0 — /etiqueta: cria etiqueta da SuperFrete no carrinho (API oficial) com dados da aba Clientes e declaração de conteúdo; não paga; avisa rastreio + PDF depois de paga.
// v2.90 (10/12/2026): conserta o loop de recarga — a v2.89 tinha @version 2.89 mas AQUI/versao 2.88. Agora a versão rodando vem do @version lido pelo carregador 4.0.
// v2.89 (10/12/2026): divulgação — + parceiro Kingdom TCG Store (grupo MERCADO DO REINO da comunidade), 1x/dia, leilão e nosso grupo.
// v2.88 (10/12/2026): /divulga refazer — refaz o plano de divulgação de hoje dos grupos que ainda não receberam (ex.: plano feito sem leilão, agora tem). Prévia nova + /divulga ok.
// v2.87 (10/12/2026): /pausa sorteio (ou /pausa auto) para só o sorteio do leilão automático; o leilão que já existe continua normal. /volta sorteio religa.
// v2.86 (10/12/2026): leilão 0.17.2 — o automático vai pro grupo MALORI TCG (não mais Trubby x Malori). O leilão atual, se ainda não teve spoiler, muda junto.
// v2.85 (10/12/2026): leilão 0.17.1 — o automático começa sempre 3 dias depois do sorteio, às 20h (sorteio + prévia às 10h; spoiler 2 dias antes do início). Não usa mais terça/sexta.
// v2.84 (09/12/2026): checa o GitHub a cada 5 min (era 30) e, se recarregou e a versão não entrou, tenta de novo em 10 min (era 30). /atualiza e /atualizar funcionam (a v2.79 só entendia /atualizar). A busca-e-roda da v2.83 foi tirada (CSP do WhatsApp bloqueia eval).
// v2.82 (09/12/2026): leilão 0.17.0 — foto da carta vem primeiro do SITE (cópia no GitHub fotos/cartas + indice.json), Liga só se o site não tiver.
// v2.73 (09/12/2026): leilão 0.15.0 — automático sai VALENDO; /iniciarleilao aceita idioma (chines, ingles, japones, portugues) e faixa de lance (-20% +10%).
// v2.72 (08/12/2026): divulgação — Rota 16 TCG só até as 18h.
// v2.71 (08/12/2026): atualização — no máximo 4 recargas enquanto o Tampermonkey não instala (antes recarregava a cada versão nova); depois avisa no PV.
// v2.70 (07/12/2026): caça — /spawnpkm malori solta um Pokémon de teste no MALORI TCG (não salva captura nem pontos, não mexe no horário da próxima).
// v2.69 (07/12/2026): revisão — divulgação vê pelos módulos se o grupo parceiro está fechado (só admins) e nem abre; "fechado" vai pra planilha 1x por dia;
//   boas-vindas mandadas pelos módulos (sem abrir o grupo); fotos dos lacrados num arquivo separado no GitHub (script 1,7 MB → 0,4 MB, cópia no navegador);
//   só guarda os registros dos 5 últimos leilões; /status mostra Boas-vindas, Leilão 3x/dia e Atualização; memória do Pix/envio não cresce sem limite.
// v2.68 (07/12/2026): aviso "Mensagem automática" sempre no fim também nas mensagens mandadas pelos módulos (marcação oculta, respostas às cartas, PV do leilão).
// v2.67 (07/12/2026): boas-vindas pra quem entra sem nome no perfil sai só "Bem-vindo(a)", sem nome.
// v2.66 (07/12/2026): boas-vindas — quem entra no grupo é lido pelos eventos do WhatsApp (não depende mais do grupo estar aberto na tela; tinha gente ficando sem mensagem).
// v2.65 (06/12/2026): pagamento do leilão chega no PV também de quem não está salvo nos contatos ("~ Nome") — acha a pessoa entre os participantes do grupo.
// v2.64 (06/12/2026): encerramento do leilão no grupo só agradece e avisa que os arrematantes recebem no privado (sem lista de cartas).
// v2.63 (06/12/2026): leilão — lembrete na metade marcando todos; faltando 1 h, responde a foto de cada carta sem lance ("Sem lance! Na Liga X e aqui a partir de Y"), sem marcar. Divulgação: LYF = "LYF CARDS 🌳🐸🦎" (nome exato).
// v2.62 (06/12/2026): divulgação no Arremates só de segunda a sexta.
// v2.61 (06/12/2026): datas do leilão dizem "HOJE"/"amanhã" quando é o caso; parceiro da divulgação é achado primeiro só entre grupos (contato com o mesmo nome não atrapalha — Giik House).
// v2.60 (05/12/2026): "COMEÇA AQUI" do leilão responde a foto da carta 1 pelos módulos do WhatsApp (o menu Responder da tela não abria e saía sem citação).
// v2.59 (05/12/2026): leilão — voto de contato NÃO salvo (nome + telefone no painel) fazia a leitura da carta falhar sempre; arremate e lances dessas cartas não eram vistos. Corrigido.
// v2.58 (05/12/2026): mensagem de encerramento do leilão no grupo não lista mais as cartas sem lance (só no seu PV).
// v2.57 (05/12/2026): se recarregou antes do Tampermonkey instalar a versão nova, tenta de novo a cada 30 min (até 4x), em vez de esperar 3 h.
// v2.56 (05/12/2026): a recarga pra pegar versão nova não espera mais o leilão o dia todo; só segura de 45 min antes da abertura até o fechamento.
// v2.55 (05/12/2026): teste da atualização automática + comando /atualizar (abre a tela de atualização do Tampermonkey, só com você no PC).
// v2.54 (05/12/2026): marcação oculta — ofertas com @todos e avisos do leilão marcam todo mundo SEM o "@todos" no texto (parte nova "Marcação oculta"; se falhar, volta pro @todos). Primeira versão entregue pela atualização automática.
// v2.53 (05/12/2026): atualização automática pelo Tampermonkey (GitHub gabmaloristore-ops/malori-whatsapp). Parte nova "Atualização": vê se tem versão nova no GitHub, recarrega o WhatsApp com a tela livre pra pegar a versão que o Tampermonkey instalou e avisa no PV.
// v2.52 (05/12/2026): ofertas só com o que tem foto (lacrado com foto do site, carta com imagem achada na Liga). Fotos dos lacrados agora DENTRO deste script (pode apagar o script separado).
// v2.51 (05/12/2026): divulgação: Nacc's Hub exige "hub" no nome (o contato "Victor naccs" também batia com "nacc" e o grupo era pulado).
// v2.50 (05/12/2026): Ofertas do grupo (era script separado e parou de rodar desde 02/12) agora DENTRO do script único (parte "Ofertas do grupo" v1.3). /pausa oferta · /volta oferta. Aparece no /status e na planilha de status. Se o script separado de ofertas ainda estiver no Tampermonkey, DESLIGUE.
// v2.49 (03/12/2026): boas-vindas reconhece "entrou usando UM link de convite" (antes só "o link") + comando /boasvindas Nome.
// v2.48 (03/12/2026): boas-vindas: espera 30 s (antes 3 min) e fala do desconto exclusivo pra membros no site.
// v2.47 (03/12/2026): boas-vindas automáticas no MALORI TCG (primeiro nome, junta quem entrar em até 3 min, ignora pedido pra entrar).
// v2.46 (03/12/2026): a conferência de colagem da v2.42 recusava mensagens em que o "Aviso no fim" muda o 🤖 de lugar (Caça não anunciava captura nem fuga). Corrigido.
// v2.45 (03/12/2026): nomes certos — LYF = grupo de leilão ("LEILÃO ... LYF CARDS", a comunidade antiga sumiu), Arremates = "💥 ARREMATES 💥 Resultados", Amourah = "Leilão ... AmourahTCG 24h Grupo 2".
// v2.44 (03/12/2026): grupo/comunidade "não está mais disponível": fecha o aviso, pula o grupo e avisa no PV (antes o aviso travava a tela).
// v2.43 (03/12/2026): divulgação confundia a prévia do seu chat (que listava os nomes dos grupos) com o nome do grupo e dava "não abriu". Agora ignora o seu chat e textos de mensagem.
// v2.42 (03/12/2026): resposta no PV ia parar na busca de conversas (lista vazia, script travado). Agora tira o foco da busca antes de colar, confere se a colagem entrou na caixa e limpa a busca se o texto foi parar lá.
// v2.41 (03/12/2026): a resposta do /divulga tudo agora começava com "/divulga" e o script lia a própria resposta como comando novo.
// v2.40 (03/12/2026): /cmd mostra os comandos de oferta (/oferta, /oferta agora, /oferta todos) mesmo sem o script de ofertas ter rodado.
// v2.39 (03/12/2026): ofertas com @todos só à noite (19h), todo dia.
// v2.38 (03/12/2026): leilão no grupo da loja com horário próprio (~12h, ~17h com @todos, ~21h), longe das ofertas (10h, 15h, 19h); ofertas das 15h sem @todos em dia de leilão.
// v2.37 (03/12/2026): /divulga tudo agora (todos os parceiros que faltam hoje, 1 por minuto). Grupo parceiro fechado vai pra planilha (aba Divulgação – fechados) e o leilão também confere se o grupo está fechado. Com leilão, o horário das ofertas manda leilão + ofertas (as ofertas não somem).
// v2.36 (03/12/2026): leilão valendo no grupo da loja → do spoiler até abrir, os 3 horários das Ofertas (manhã, tarde com @todos, noite) divulgam o leilão no lugar das ofertas.
// v2.35 (03/12/2026): leilão 0.14.17: parceiros — acha grupo de comunidade, busca sem acento, desempata pelo nome cadastrado; Amourah e Psymaniack = grupo de leilão.
// v2.34 (02/12/2026): leilão 0.14.16: /iniciarleilao repetido (mesmo texto) era ignorado e o automático sorteava no lugar; depois de /cancelarleilao o automático espera 15 min.
// v2.33 (02/12/2026): leilão 0.14.15: foto da Liga escolhe a edição certa quando o código existe em mais de uma (Pikachu chinês 001/024 do Ney).
// v2.32 (02/12/2026): leilão 0.14.14: /parceiros lista os grupos parceiros, permissões, dias, horários e a situação de hoje.
// v2.31 (02/12/2026): leilão 0.14.13: /divulga <grupo> ok (libera só esse) e /divulga <grupo> cancelar (tira esse grupo hoje).
// v2.30 (02/12/2026): leilão 0.14.12: "COMEÇA AQUI" respondendo a carta 1 — acha o Responder do jeito novo do WhatsApp (e anota os itens do menu se falhar); leilão de 1 carta não manda o COMEÇA AQUI.
// v2.29 (02/12/2026): leilão 0.14.11: + parceiro [ARX] Pokémon TCG - Leilões (1x/dia, leilão e grupo).
// v2.28 (02/12/2026): leilão 0.14.10: corrigido — a prévia diária da divulgação nunca saía (no começo do dia o script achava que já tinha mandado).
// v2.27 (02/12/2026): leilão 0.14.9: busca na Liga com pausa entre páginas e até 3 tentativas (no #16, 10 das 24 cartas do Ney ficaram de fora porque a Liga parou de responder).
// v2.26 (02/12/2026): leilão 0.14.8: /divulga forçado só barra horário de grupo que tem regra de horário (Arremates, Amourah, Mar de Cartas, Buba); 10h–21h30 é só o padrão do automático.
// v2.25 (01/12/2026): leilão 0.14.7: /divulga ok atrasado → posts que já passaram da hora ganham horário novo espalhado no resto do dia.
// v2.24 (01/12/2026): leilão 0.14.6: textos de grupo e de live só citam o que cada parceiro libera (sem lacrados/live/leilão onde não pode); prévia mostra cada versão do texto.
// v2.23 (01/12/2026): leilão 0.14.5: leilão entra na divulgação assim que é aprovado (/ok), sem esperar o spoiler; no grupo de teste vale qualquer leilão aprovado; resposta diz o motivo quando não dá.
// v2.22 (01/12/2026): leilão 0.14.4: envio de texto confere a conversa pelo núcleo (grupo com emoji no nome dava 'chat errado'); erro da divulgação aparece na resposta.
// v2.21 (01/12/2026): leilão 0.14.3: /divulga ... agora posta na hora (não espera o próximo ciclo) e responde se saiu. Sem leilão, o ciclo do leilão agora roda a cada 20 s (antes 5 min ou parava) — comandos /live e /divulga respondem rápido.
// v2.20 (01/12/2026): leilão 0.14.2: /divulga aceita o grupo de teste (Trubby x Malori) e não confunde mais com o Trubby Cards.
// v2.19 (01/12/2026): leilão 0.14.1: /divulga [grupo] [tema] [quando] força um post num parceiro (respeita as regras do grupo, a não ser com "mesmo assim").
// v2.18 (01/12/2026): leilão 0.14: divulgação GERAL nos parceiros (leilão > live > nosso grupo > lacrados, respeitando o que cada grupo libera; /divulga ok; /live). Caça 0.8: palpites que chegam enquanto a foto sobe valem, espera máx. 30 s e a imagem da captura já fica pronta (resposta mais rápida). /cmd completo.
// v2.17 (01/12/2026): divulgação: + Mar de Cartas e Buba Card Store (seg–sex 10h–18h, 1x/dia, sem lacrados).
// v2.16 (01/12/2026): Caça: /dex completo (lista todos os capturados, na ordem da Pokédex). Divulgação: Mar de Cartas fora (sem liberação na aba Parcerias); AmourahTCG só seg–sáb 10h–18h.
// v2.15 (01/12/2026): núcleo 1.2: pausa por parte (/pausa caca · /pausa leilao 2h · /volta caca · /volta religa tudo). Partes: leilao, divulga, spoiler, pix, caca, kdpkm.
// v2.14 (01/12/2026): /status e planilha de status mostram a divulgação nos parceiros (aguardando /divulga, quantos postados, próximo, falhas).
// v2.13 (01/12/2026): nome de cliente nas mensagens do grupo: sempre só o primeiro nome (Caça Pokémon: captura, /dex, /topcaca; /kdpkm: chamou o jogo, ACERTOU, /rankpkm). Nunca o nome salvo no contato.
// v2.12 (01/12/2026): leilão 0.13.7 (grupo parceiro fechado: tenta de novo a cada 30 min, sem erro).
// v2.11 (01/12/2026): leilão 0.13.6 (+ Mar de Cartas, seg–sáb 10h–18h; parceiro pode ter dias da semana).
// v2.10 (01/12/2026): leilão 0.13.5 (parceiros achados por palavra-chave: aguenta troca de nome do grupo).
// v2.9 (01/12/2026): leilão 0.13.4 (+ Chapéu de Palha, 17 parceiros).
// v2.8 (01/12/2026): leilão 0.13.3 (texto da divulgação do consignado).
// v2.7 (01/12/2026): leilão 0.13.2 (+ AmourahTCG, 16 parceiros).
// v2.6 (01/12/2026): leilão 0.13.1 (15 parceiros na divulgação; Arremates TCG só até 18h).
// v2.5 (01/12/2026): leilão 0.13.0 (divulgação diária nos parceiros com aprovação: /divulga N).
// v2.4 (01/12/2026): leilão 0.12.0 (leilão no grupo da loja com "malori", "todas ..." nas cartas fixas, consignado com −20% até a Liga e dono na planilha).
// v2.3 (01/12/2026): leilão 0.11.2 (pagamento com aviso no fim + link curto) e parte nova "Aviso no fim" (toda mensagem automática sai com o aviso no FIM).
// v2.2 (01/12/2026): leilão 0.11.1 (espera 2 min antes de encerrar por tudo arrematado).
// v2.1 (01/12/2026): leilão 0.11.0 (todas as cartas arrematadas → encerra na hora).
// v2.0 (30/11/2026): os 8 scripts num só. Versões dentro: Principal (spoiler + Pix/envio) 1.6 · Ajuste Pix/frete 1.3.2 · Lista de clientes 1.1 · Status na planilha 1.6 · Leilão 0.11.1 · Caça Pokémon 0.7 · Quem é esse Pokémon 1.4 · Núcleo 1.1.1.
// Cada parte roda separada (se uma der erro ao carregar, as outras continuam). Ver o que carregou: no Console, __maloriTudo
// O Núcleo liga na hora (document-start); as outras partes quando a página termina de carregar.
// Para mudar uma parte, edite dentro do bloco dela (cada bloco começa com "// ======== PARTE: nome").
// DESLIGUE os scripts antigos separados no Tampermonkey (senão Status e Lista de clientes rodam dobrado).
const __corpo=function(){

const U=typeof unsafeWindow!=='undefined'?unsafeWindow:window;
if(U.__maloriTudo)return;
const TUDO=U.__maloriTudo={versao:((U.__maloriCarregador||{}).codigo)||'4.32',partes:{}};
const KD_LIGADO=false; // v3.65: jogo /kdpkm desligado a pedido do Gabriel; true traz tudo de volta (jogo, menu, comandos e textos)
const parte=(nome,fn)=>{try{fn();TUDO.partes[nome]='ok';}catch(e){TUDO.partes[nome]='ERRO: '+e;try{console.error('[malori] parte '+nome+' falhou',e);}catch(x){}}};
// v2.13: nome que aparece no GRUPO = só o primeiro nome ("Bruna trubby 0770 Ramos" → "Bruna"; "~ João" → "João"; só número → reserva)
const pNome=(n,reserva)=>{if(n==='Você')return 'Gabriel';const w=String(n||'').replace(/^[~\s]+/,'').split(/\s+/).map(x=>x.replace(/[^\p{L}'-]/gu,'')).find(x=>x.length>=2);return w?w[0].toUpperCase()+w.slice(1).toLowerCase():(reserva||'Alguém');};
TUDO.pNome=pNome;
// v2.18: resumo da divulgação geral nos parceiros (localStorage.malori_div + malori_live). longo=true → lista os grupos (pro /status)
const divResumo=longo=>{try{const dv=JSON.parse(localStorage.malori_div||'{}'),lv=JSON.parse(localStorage.malori_live||'null'),d=new Date(),hoje=`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;
 const hm=t=>new Date(t).toLocaleTimeString('pt-BR').slice(0,5),cur=s=>String(s||'').split(' ').pop().slice(0,5),ICO={leilao:'🔨',live:'🔴',grupo:'👥',lacrado:'📦'};
 const live=lv&&lv.ts>Date.now()?` · 🔴 live marcada ${new Date(lv.ts).toLocaleDateString('pt-BR').slice(0,5)} ${hm(lv.ts)}`:'';
 if(dv.dia!==hoje||!Object.keys(dv.plano||{}).length)return '📣 Divulgação: nada planejado hoje'+live;
 const P=dv.plano,gs=Object.keys(P).sort((a,b)=>P[a].t-P[b].t),f=gs.filter(g=>P[g].feito),dz=gs.filter(g=>!P[g].feito&&P[g].desistiu),ag=gs.filter(g=>!P[g].feito&&!P[g].desistiu&&P[g].ok),pe=gs.filter(g=>!P[g].feito&&!P[g].desistiu&&!P[g].ok);
 const ls=[`📣 Divulgação: ✅ ${f.length}/${gs.length} postados`+(ag.length?` · ⏰ ${ag.length} liberados`:'')+(pe.length?` · ⏳ ${pe.length} na prévia (liberam sozinhos em 30 min)`:'')+(dz.length?` · ❌ ${dz.length} não foram`+(longo?'':': '+dz.map(g=>`${g} (${String(P[g].desistiu).slice(0,60)})`).join(', ')):'')+live];
 if(longo){const it=g=>`${ICO[P[g].tema]||''}${g} ${P[g].feito?cur(P[g].feito):hm(P[g].t)}`;
  if(f.length)ls.push('  ✅ '+f.map(it).join(', '));if(ag.length)ls.push('  ⏰ '+ag.map(it).join(', '));if(pe.length)ls.push('  ⏳ '+pe.map(it).join(', '));
  if(dz.length)ls.push('  ❌ '+dz.map(g=>`${g} (${P[g].desistiu})`).join(', '));}
 return ls.join('\n');}catch(e){return '📣 Divulgação: erro ao ler ('+e+')';}};
TUDO.divResumo=divResumo;
const quandoPronto=fn=>{if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fn,{once:true});else fn();};
// ======== PARTE: Fotos dos lacrados (dados, 05/12/2026) ========
// 90 fotos pequenas dos lacrados do site (fotos/lacrados) + logo, usadas pela imagem das Ofertas. Chave = nome do arquivo sem "l-" e ".jpg".
// Produto novo: peça ao Claude pra regerar este bloco com as fotos do site. Era o script separado "Fotos dos lacrados (dados)" — pode apagar ele.
parte('Fotos dos lacrados',()=>{
// v2.69: as fotos (1,3 MB) saíram de dentro do script: ficam em fotos-lacrados.json no GitHub e uma cópia é guardada no navegador (IndexedDB).
// Foto nova: regerar o .json e trocar FOTOS_VER aqui (o script baixa de novo sozinho).
const FOTOS_VER='7b17cb3542',FOTOS_URL='https://raw.githubusercontent.com/gabmaloristore-ops/malori-whatsapp/main/fotos-lacrados.json';
const db=()=>new Promise((res,rej)=>{const r=indexedDB.open('malori',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);});
const kg=async k=>{try{const d=await db();return await new Promise(res=>{const q=d.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>res(q.result);q.onerror=()=>res(null);});}catch(e){return null;}};
const ks=async(k,v)=>{try{const d=await db();await new Promise(res=>{const t=d.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=()=>res(true);t.onerror=()=>res(false);});}catch(e){}};
const baixa=()=>new Promise((res,rej)=>GM_xmlhttpRequest({method:'GET',url:FOTOS_URL+'?v='+FOTOS_VER,timeout:60000,onload:r=>{try{if(r.status!==200)throw 'http '+r.status;const o=JSON.parse(r.responseText);if(!o||!o.fotos)throw 'sem fotos';res(o);}catch(e){rej(e);}},onerror:()=>rej('rede'),ontimeout:()=>rej('timeout')}));
const F=U.__maloriFotosInfo={ver:FOTOS_VER,de:null,erro:null};
U.__maloriFotosPronto=(async()=>{if(U.__maloriFotos&&U.__maloriFotos.fotos)return true;const c=await kg('fotos_lacrados');
 if(c&&c.ver===FOTOS_VER&&c.dados&&c.dados.fotos){U.__maloriFotos=c.dados;F.de='navegador';return true;}
 for(let i=0;i<3;i++){try{const o=await baixa();U.__maloriFotos=o;F.de='GitHub';await ks('fotos_lacrados',{ver:FOTOS_VER,dados:o,ts:Date.now()});return true;}catch(e){F.erro=String(e);await new Promise(r=>setTimeout(r,20000*(i+1)));}}
 if(c&&c.dados&&c.dados.fotos){U.__maloriFotos=c.dados;F.de='navegador (versão anterior)';return true;}return false;})();
});
// ======== PARTE: Marcação oculta (v1.0, 05/12/2026) ========
// Manda texto no grupo com TODO MUNDO marcado (notifica até quem silenciou), sem "@todos" aparecendo: usa os módulos internos
// do WhatsApp Web (require('WAWebSendTextMsgChatAction').sendTextMsgToChat com mentionedJidList = participantes).
// Testado em 05/12/2026 no grupo Trubby x Malori. Se o WhatsApp mudar os módulos, ok() fica false e tudo volta pro @todos pela tela.
// Console: __hidetag.ok() · __hidetag.enviar('nome ou id do grupo','texto') · __hidetag.desligado=true (desliga)
parte('Marcação oculta',()=>{
const nrm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^\p{L}\p{N} ]/gu,'').replace(/\s+/g,' ').trim();
const mod=n=>{try{return typeof U.require==='function'?U.require(n):null;}catch(e){return null;}};
const H=U.__hidetag={v:'1.0',usos:0,erros:0,desligado:false};
H.ok=()=>{if(H.desligado)return false;const M=mod('WAWebSendTextMsgChatAction'),C=mod('WAWebCollections');return !!(M&&typeof M.sendTextMsgToChat==='function'&&C&&C.Chat);};
// v2.68: aviso de mensagem automática sempre no FIM também no envio pelos módulos (a parte 'Aviso no fim' só pega colagem)
H.fim=t=>{const A='🤖 _Mensagem automática da malori TCG_',RE=/^\s*🤖 _Mensagem automática da malori TCG_[ \t]*\r?\n(\r?\n)?/;t=String(t||'');if(!RE.test(t))return t;const c=t.replace(RE,'').replace(/\s+$/,'');return c?c+'\n\n'+A:t;};
// v3.45: todo envio pelos módulos passa por aqui. Sem internet o WhatsApp não responde e a tela ficava presa: em 45 s segue (a mensagem já está na fila do WhatsApp, não reenviar)
H.mandar=(chat,txt,opt)=>{const M=mod('WAWebSendTextMsgChatAction');let t;return Promise.race([M.sendTextMsgToChat(chat,txt,opt||{}),new Promise(r=>{t=setTimeout(()=>{H.semResposta=(H.semResposta||0)+1;r({messageSendResult:'OK',semResposta:true});},45000);})]).finally(()=>clearTimeout(t));};
H.chat=alvo=>{const C=mod('WAWebCollections');if(!C)throw 'sem módulos do WhatsApp';
 if(/@g\.us$/.test(alvo)){const c=C.Chat.get(alvo);if(!c)throw 'grupo '+alvo+' não achado';return c;}
 const a=nrm(alvo),cs=C.Chat.getModelsArray().filter(c=>/@g\.us$/.test((c.id&&c.id._serialized)||'')&&nrm(c.formattedTitle||c.name)===a);
 if(cs.length!==1)throw (cs.length?cs.length+' grupos':'nenhum grupo')+' com o nome "'+alvo+'"';return cs[0];};
// v4.21: foto com legenda pelos módulos, sem abrir conversa nem o editor. Só dá erro se a foto não apareceu na conversa, então dá pra repetir de outro jeito
H.foto=async(chat,file,cap)=>{const O=mod('WAWebMediaOpaqueData'),P=[mod('WAWebPrepRawMedia'),mod('WAWebMediaPrep')].find(x=>x&&typeof x.prepRawMedia==='function'),D=O&&[O,O.default,O.OpaqueData].find(x=>x&&typeof x.createFromData==='function');
 if(!chat)throw 'conversa não achada';if(!D||!P)throw 'o WhatsApp mudou o módulo de foto';
 const ate=(p,ms,t)=>{let k;return Promise.race([p,new Promise((_,n)=>{k=setTimeout(()=>n(t),ms);})]).finally(()=>clearTimeout(k));};
 const mp=P.prepRawMedia(await ate(D.createFromData(file,file.type),15000,'foto não carregou'),{maxDimension:1600});await ate(mp.waitForPrep(),20000,'foto não ficou pronta');
 if(typeof mp.sendToChat!=='function')throw 'o WhatsApp mudou o envio de foto';
 const id=m=>String(m.id&&m.id.id),antes=new Set(chat.msgs.getModelsArray().map(id)),op={caption:H.fim(cap),addEvenWhilePreparing:false};let erro='';
 try{Promise.resolve(mp.sendToChat.length===1?mp.sendToChat({chat,options:op}):mp.sendToChat(chat,op)).catch(e=>{erro=String(e&&e.message||e);});}catch(e){erro=String(e&&e.message||e);}
 for(let i=0;i<60;i++){const m=chat.msgs.getModelsArray().slice(-30).find(m=>m.id&&m.id.fromMe&&m.type==='image'&&!antes.has(id(m)));if(m)return m;if(erro&&i>3)throw erro;await new Promise(r=>setTimeout(r,500));}
 throw erro||'a foto não apareceu na conversa';};
H.enviar=async(alvo,txt)=>{const chat=H.chat(alvo),M=mod('WAWebSendTextMsgChatAction');
 const P=chat.groupMetadata&&chat.groupMetadata.participants,ps=P&&P.getModelsArray?P.getModelsArray():[];
 if(!ps.length)throw 'grupo sem lista de participantes';
 const r=await H.mandar(chat,H.fim(txt),{mentionedJidList:ps.map(p=>p.id)});
 if(!r||r.messageSendResult!=='OK'){H.erros++;throw 'envio não confirmado ('+String(JSON.stringify(r)).slice(0,80)+')';}
 H.usos++;H.ultimo=new Date().toLocaleString('pt-BR')+' · '+(chat.formattedTitle||'')+' · '+ps.length+' marcados';return ps.length;};
// v2.60: responde (cita) uma mensagem do grupo sem mexer na tela. acha(msg) escolhe a mensagem; pega a mais recente que bate.
H.responder=async(alvo,acha,txt)=>{const chat=H.chat(alvo),M=mod('WAWebSendTextMsgChatAction');
 const ms=chat.msgs.getModelsArray().filter(m=>{try{return acha(m);}catch(e){return false;}});
 const q=ms[ms.length-1];if(!q)throw 'mensagem pra citar não está carregada';
 const r=await H.mandar(chat,H.fim(txt),{quotedMsg:q});
 if(!r||r.messageSendResult!=='OK')throw 'envio não confirmado ('+String(JSON.stringify(r)).slice(0,80)+')';return 'citando';};
// v2.65: manda no PRIVADO de alguém do grupo pelo nome que aparece no voto ("Fulano cliente 1234" ou "~ Fulano"),
// mesmo sem contato salvo (acha pelo nome salvo ou pelo nome do perfil entre os participantes; abre a conversa se não existir)
H.pvMembro=async(grupo,nome,txt)=>{const g=H.chat(grupo),C=mod('WAWebCollections'),M=mod('WAWebSendTextMsgChatAction'),F=mod('WAWebFindChatAction'),WF=mod('WAWebWidFactory');
 const alvoN=nrm(String(nome).replace(/^[~\s]+/,''));if(!alvoN)throw 'nome vazio';
 const P=g.groupMetadata&&g.groupMetadata.participants,ps=P&&P.getModelsArray?P.getModelsArray():[];
 const hits=ps.filter(p=>{const c=C.Contact.get(p.id);if(!c)return false;return [c.name,c.pushname,c.notifyName,c.verifiedName].some(x=>x&&nrm(x)===alvoN);});
 if(hits.length!==1)throw (hits.length?hits.length+' pessoas':'ninguém')+' com o nome "'+nome+'" no grupo';
 let chat=C.Chat.get(hits[0].id);
 if(!chat){const fk=F&&Object.keys(F).find(k=>/create/i.test(k));if(!fk)throw 'sem função pra abrir conversa';const r=await F[fk](WF.createWid(hits[0].id._serialized));chat=r&&(r.chat||r);}
 if(!chat)throw 'não abri a conversa';
 const r=await H.mandar(chat,H.fim(txt));if(!r||r.messageSendResult!=='OK')throw 'envio não confirmado ('+String(JSON.stringify(r)).slice(0,80)+')';return true;};
 // v2.99: manda no privado pelo TÍTULO exato da conversa (como aparece na lista)
 H.pvTitulo=async(title,txt)=>{const C=mod('WAWebCollections'),M=mod('WAWebSendTextMsgChatAction');const t=String(title||'').trim();
  const ch=C.Chat.getModelsArray().find(c=>!(c.id&&c.id.server==='g.us')&&String(c.formattedTitle||'').trim()===t);if(!ch)throw 'não achei a conversa "'+t+'"';
  const r=await H.mandar(ch,H.fim?H.fim(txt):txt);if(!r||r.messageSendResult!=='OK')throw 'envio não confirmado ('+String(JSON.stringify(r)).slice(0,80)+')';return t;};
 // v2.93: manda no privado de um NÚMERO (com DDD; sem +55 assume Brasil). Abre a conversa se não existir.
 H.pvNumero=async(numero,txt)=>{const C=mod('WAWebCollections'),M=mod('WAWebSendTextMsgChatAction'),F=mod('WAWebFindChatAction'),WF=mod('WAWebWidFactory');
  let d=String(numero||'').replace(/\D/g,'');if(!/^\+/.test(String(numero).trim())&&(d.length===10||d.length===11))d='55'+d;if(d.length<10)throw 'número inválido ('+numero+')';
  const wid=WF.createWid(d+'@c.us');let chat=C.Chat.get(wid);
  if(!chat){const fk=F&&Object.keys(F).find(k=>/create/i.test(k));if(!fk)throw 'sem função pra abrir conversa';const r=await F[fk](wid);chat=r&&(r.chat||r);}
  if(!chat)throw 'não abri a conversa com '+d;
  const r=await H.mandar(chat,H.fim?H.fim(txt):txt);if(!r||r.messageSendResult!=='OK')throw 'envio não confirmado ('+String(JSON.stringify(r)).slice(0,80)+')';H.ultChat={d,titulo:String(chat.formattedTitle||(chat.contact&&(chat.contact.name||chat.contact.pushname))||'').trim(),ts:Date.now()};return d;};// v3.17: guarda o título da conversa usada (o id dela pode não ser o número)
 // v3.29: dados de um membro do grupo pelo nome do voto: número, nome do perfil e nome salvo (se já estiver na agenda)
 H.membro=(grupo,nome)=>{const g=H.chat(grupo),C=mod('WAWebCollections');const alvoN=nrm(String(nome).replace(/^[~\s]+/,''));if(!alvoN)throw 'nome vazio';
  const P=g.groupMetadata&&g.groupMetadata.participants,ps=P&&P.getModelsArray?P.getModelsArray():[];
  const hits=ps.filter(p=>{const c=C.Contact.get(p.id);return c&&[c.name,c.pushname,c.notifyName,c.verifiedName].some(x=>x&&nrm(x)===alvoN);});
  if(hits.length!==1)throw (hits.length?hits.length+' pessoas':'ninguém')+' com o nome "'+nome+'" no grupo';
  const p=hits[0],c=C.Contact.get(p.id)||{},pn=c.phoneNumber;
  const tel=(pn&&(pn.user||String(pn._serialized||pn).replace(/@.*/,'')))||(p.id.server==='c.us'?p.id.user:'')||'';
  const salvo=(c.isAddressBookContact||c.isMyContact)&&c.name?c.name:'';
  return {tel:String(tel).replace(/\D/g,''),push:c.pushname||c.notifyName||c.verifiedName||'',salvo};};
 // v3.29: salva o contato na agenda (com sincronizar no celular). Só salva quem ainda NÃO está salvo: nunca mexe/apaga contato existente.
 H.salvarContato=async(tel,nome)=>{const C=mod('WAWebCollections'),WF=mod('WAWebWidFactory'),S=mod('WAWebSaveContactAction');
  let d=String(tel||'').replace(/\D/g,'');if(d.length<12)throw 'número incompleto ('+tel+')';
  // v4.12: o mesmo celular pode estar no WhatsApp com ou sem o 9: vale o número que a conta usa de verdade
  const k8=x=>{x=String(x||'').replace(/\D/g,'');return /^55\d{10,11}$/.test(x)?x.slice(2,4)+x.slice(-8):x;},numDe=c=>{const p=c.phoneNumber;return String((p&&(p.user||String(p._serialized||p).replace(/@.*/,'')))||(c.id&&c.id.server==='c.us'?c.id.user:'')||'').replace(/\D/g,'');};
  const mesmos=()=>C.Contact.getModelsArray().filter(c=>c&&c.id&&/^(c\.us|lid)$/.test(c.id.server||'')&&k8(numDe(c))===k8(d));
  const temChat=c=>{try{return C.Chat.getModelsArray().some(h=>h.id&&(h.id._serialized===c.id._serialized||h.contact===c));}catch(e){return false;}};
  const base=mesmos().sort((a,b)=>temChat(b)-temChat(a))[0];if(base)d=numDe(base);
  const wid=WF.createWid(d+'@c.us');let lid=((mesmos().find(c=>c.id.server==='lid'))||{id:{}}).id.user||null;
  if(!lid)try{const A=mod('WAWebApiContact'),w=A&&((A.getAlternateUserWid&&A.getAlternateUserWid(wid))||(A.getCurrentLid&&A.getCurrentLid(wid)));if(w&&w.server==='lid')lid=w.user;}catch(e){}
  // o mesmo contato pode estar guardado pelo número ou pelo código novo do WhatsApp (@lid)
  const acha=()=>[C.Contact.get(wid),...mesmos()].filter(Boolean);
  const c0=acha().find(c=>(c.isAddressBookContact||c.isMyContact)&&c.name);if(c0)return 'já estava salvo como '+c0.name;
  const f=S&&(S.saveContactAction||(S.default&&S.default.saveContactAction));if(typeof f!=='function')throw 'esse WhatsApp Web não tem a função de salvar contato';
  // v3.55: o WhatsApp novo recebe um objeto só; os antigos recebiam 5 ou 7 valores soltos
  if(f.length<=2)await f({phoneNumber:d,prevPhoneNumber:null,lid,username:null,firstName:nome,lastName:'',syncToAddressbook:true});
  else if(f.length>=6)await f(d,null,null,null,nome,'',true);else await f(d,null,nome,'',true);
  for(let i=0;i<12;i++){await new Promise(r=>setTimeout(r,800));if(acha().some(c=>c.name&&nrm(c.name)===nrm(nome)))return 'salvo';}
  throw 'pedi pra salvar, mas o WhatsApp não confirmou';};
 // v3.29: mensagens de texto que a pessoa mandou no privado depois de "desde" (ms)
 H.respostasDe=(tel,desde)=>{const C=mod('WAWebCollections'),WF=mod('WAWebWidFactory');const d=String(tel||'').replace(/\D/g,'');if(!d)return [];
  let ch=C.Chat.get(WF.createWid(d+'@c.us'));
  if(!ch)ch=C.Chat.getModelsArray().find(x=>!(x.id&&x.id.server==='g.us')&&x.contact&&x.contact.phoneNumber&&x.contact.phoneNumber.user===d);
  if(!ch||!ch.msgs)return [];
  return ch.msgs.getModelsArray().filter(m=>m.id&&!m.id.fromMe&&m.t*1000>desde&&m.type==='chat').map(m=>String(m.body||''));};
});
// ======== PARTE: Aviso no fim (v1.0, liga já) ========
// Toda mensagem colada pelos scripts que começa com "🤖 _Mensagem automática da malori TCG_" sai com o aviso no FIM
// (mesmo número de linhas, então as conferências de colagem continuam valendo). Rascunho que começa com outra coisa não muda.
parte('Aviso no fim',()=>{
if(U.__avisoFim)return;U.__avisoFim={v:'1.0',trocadas:0};
const AVISO='🤖 _Mensagem automática da malori TCG_';
const RE=/^\s*🤖 _Mensagem automática da malori TCG_[ \t]*\r?\n(\r?\n)?/;
const marcados=new WeakSet();
U.addEventListener('paste',e=>{
  if(marcados.has(e)||!e.clipboardData)return;
  const t=e.clipboardData.getData('text/plain');
  if(!t||!RE.test(t))return;
  const corpo=t.replace(RE,'').replace(/\s+$/,'');
  if(!corpo)return;
  const novo=corpo+'\n\n'+AVISO;
  e.stopImmediatePropagation();e.preventDefault();
  const dt=new DataTransfer();dt.setData('text/plain',novo);
  const ev=new ClipboardEvent('paste',{clipboardData:dt,bubbles:true,cancelable:true});
  marcados.add(ev);
  e.target.dispatchEvent(ev);
  U.__avisoFim.trocadas++;
},true);
});
// ======== PARTE: Núcleo (liga já) ========
parte('Núcleo',()=>{(function(window,HTMLInputElement){
// v1.2 (01/12): pausa por parte. /pausa <parte> [tempo] (sem tempo = até /volta <parte>) · /volta <parte> · /volta sozinho religa tudo.
//   Partes: leilao, divulga (só os posts nos parceiros), spoiler, pix (Pix/envio/dados), caca, kdpkm. Guardado em localStorage.malori_nucleo_pausas.
// v1.1.1 (30/11): tempo máximo da Caça 8 → 12 min (fuga agora vai até 180 s).
// v1.1 (30/11): /cmd (ou /comandos) no seu chat mostra todos os comandos de todos os scripts.
// v1.0.3 (30/11): o mesmo comando mandado de novo (ex.: /status duas vezes seguidas) vale de novo: a marca leva o horário da mensagem.
// v1.0.2 (30/11): abre o seu chat do mesmo jeito que o leilão (pelo nome); se a resposta falhar, tenta de novo (até 3x) em vez de ignorar o comando.
// v1.0.1 (30/11): também marca o tickDados2 do script "Ajuste Pix/frete" como Pix/envio (antes contava como leilão).
// v1.0 (30/11/2026)
// INSTALAR NO TOPO da lista do Tampermonkey (tem que carregar antes dos outros).
// Comandos no seu chat "Gabriel Malanzuk (você)": /pausa (1 h) · /pausa 30min · /pausa 2h · /volta · /status · /cmd
// Prioridade: leilão (1) > spoiler (2) > Pix/envio (3) > jogos (4). Quem está no meio termina; quando a tela fica livre,
//   quem tem prioridade maior e está esperando passa na frente.
// Tempo máximo segurando a tela: leilão 90 min, spoiler 10, Caça 12, /kdpkm 8, Pix/envio 5. Passou disso, solta e anota (aparece no /status).
// Funciona com o principal (v1.6) e o leilão (v0.10.x) SEM mexer neles: o núcleo assume o window.__ms.busy deles
//   e marca quem é quem embrulhando os ticks (__auto.tick/tickDados = Pix/envio, __ms.tick = spoiler, __leilao.tick = leilão).
//   Caça (v0.6+) e /kdpkm (v1.4+) usam o núcleo direto.
// Log: localStorage.malori_nucleo_log · status: localStorage.malori_nucleo_status · pausa: localStorage.malori_nucleo_pausa
// Console: __nucleo.status() · __nucleo.textoStatus() · __nucleo.pausar(min) · __nucleo.voltar() · __nucleo.trava
(function(){
'use strict';
const W=window;
if(W.__nucleo)return;
const N=W.__nucleo={VER:'1.2'};
const ms=W.__ms=W.__ms||{};
ms.__nucleo=true;
const PRIO={nucleo:0,leilao:1,spoiler:2,pix:3,kdpkm:4,caca:4};
const MAXMIN={nucleo:15,leilao:90,spoiler:10,pix:5,kdpkm:8,caca:12};
const NOME={nucleo:'núcleo',leilao:'leilão',sorteio:'sorteio automático do leilão',spoiler:'spoiler',pix:'Pix/envio',kdpkm:'jogo /kdpkm',liga:'/liga nos grupos',caca:'Caça Pokémon',divulga:'divulgação nos parceiros',oferta:'ofertas do grupo',boasvindas:'boas-vindas',avaliacao:'pedido de avaliação',avisos:'avisos da apostila (Krav Maga)',guarda:'avisos de moderação do grupo',lembrete:'lembretes do grupo',atualiza:'aviso de atualização'};
const DESEJO_MS=45000; // quem pediu a tela e não conseguiu fica na fila por 45 s (renova a cada tentativa)
const agora=()=>Date.now();
const sleep=x=>new Promise(r=>setTimeout(r,x));
const hora=t=>new Date(t).toLocaleString('pt-BR');
const hm=t=>new Date(t).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
const durTxt=x=>{const m=Math.round(x/60000);return m<60?m+' min':Math.floor(m/60)+'h'+(m%60?String(m%60).padStart(2,'0'):'');};
const jget=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}};
const jset=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
N.ev=m=>{const l=jget('malori_nucleo_log',{});l.eventos=(l.eventos||[]).slice(-150);l.eventos.push(hora(agora())+' · '+m);jset('malori_nucleo_log',l);};
N.log=()=>jget('malori_nucleo_log',{});
N.nome=d=>NOME[d]||d;

// ================= TRAVA =================
N.trava=null;N.desejos={};N.ctx=null;N.vencidas=jget('malori_nucleo_vencidas',[]);
const prioDe=(d,p)=>p!=null?p:(PRIO[d]!=null?PRIO[d]:3);
const vence=()=>{const t=N.trava;if(!t||agora()-t.desde<=t.max)return;
 const msg=`${N.nome(t.dono)} segurou a tela ${durTxt(agora()-t.desde)} (máx ${durTxt(t.max)})`;N.ev('TRAVA VENCIDA: '+msg+'. Soltei.');
 N.vencidas=[...N.vencidas,{ts:agora(),msg}].slice(-20);jset('malori_nucleo_vencidas',N.vencidas);N.trava=null;};
const naFrente=(dono,prio)=>{const t=agora();for(const d of Object.keys(N.desejos)){const w=N.desejos[d];if(t-w.ts>DESEJO_MS){delete N.desejos[d];continue;}if(d!==dono&&w.prio<prio)return d;}return null;};
N.pausa=()=>{const p=jget('malori_nucleo_pausa',null);if(p&&p.ate>agora())return p;if(p)localStorage.removeItem('malori_nucleo_pausa');return null;};
N.pausado=()=>!!N.pausa()||!!(W.__menu&&W.__menu.segura&&W.__menu.segura()); // v3.50: menu aberto também segura
// v1.2: pausa por parte. {dono:{desde,ate(null = até /volta),via}}
const ALIAS={lembrete:'lembrete',lembretes:'lembrete',guarda:'guarda',moderacao:'guarda',alerta:'guarda',lacrado:'guarda',lacrados:'guarda',avaliacao:'avaliacao',avaliacoes:'avaliacao',avaliar:'avaliacao',avisos:'avisos',apostila:'avisos',krav:'avisos',kravmaga:'avisos',boasvindas:'boasvindas',liga:'liga',leilao:'leilao',leiloes:'leilao',divulga:'divulga',divulgacao:'divulga',parceiros:'divulga',oferta:'oferta',ofertas:'oferta',spoiler:'spoiler',pix:'pix',envio:'pix',auto:'sorteio',sorteio:'sorteio',sorteioauto:'sorteio',leilaoauto:'sorteio',automatico:'sorteio',caca:'caca',cacapokemon:'caca',kdpkm:'kdpkm',jogo:'kdpkm',quemeessepokemon:'kdpkm'};
N.PARTES=['leilao','sorteio','divulga','oferta','spoiler','pix','caca','kdpkm','liga','boasvindas','avaliacao','avisos','guarda','lembrete'].filter(d=>d!=='kdpkm'||KD_LIGADO);
N.parteDe=t=>{const d=ALIAS[String(t||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z]/g,'')];return N.PARTES.includes(d)?d:null;};
N.pausas=()=>{const p=jget('malori_nucleo_pausas',{}),o={};let mudou=false;for(const d in p){if(p[d]&&(d!=='kdpkm'||KD_LIGADO)&&(p[d].ate==null||p[d].ate>agora()))o[d]=p[d];else mudou=true;}if(mudou)jset('malori_nucleo_pausas',o);return o;};
N.parado=d=>!!N.pausas()[d];
N.pararParte=(d,min,via)=>{const p=N.pausas();p[d]={desde:agora(),ate:min?agora()+min*60000:null,via:via||'console'};jset('malori_nucleo_pausas',p);delete N.desejos[d];N.ev('PAUSA '+N.nome(d)+(min?' até '+hora(p[d].ate):' até /volta')+' ('+p[d].via+')');return p[d];};
N.voltarParte=(d,via)=>{const p=N.pausas(),tinha=!!p[d];delete p[d];jset('malori_nucleo_pausas',p);N.ev('VOLTA '+N.nome(d)+' ('+(via||'console')+')');return tinha;};
N.textoPausas=()=>Object.entries(N.pausas()).map(([d,x])=>`⏸️ ${N.nome(d)} parado `+(x.ate?`até ${hm(x.ate)}`:'até /volta '+d));
// a tela está livre pra esse dono? (não muda nada)
N.livrePara=(dono,prio)=>{vence();prio=prioDe(dono,prio);if(N.parado(dono))return false;const t=N.trava;if(t)return t.dono===dono;if(dono!=='nucleo'&&N.pausado())return false;return !naFrente(dono,prio);};
N.livre=()=>{vence();return !N.trava&&!N.pausado();};
N.querer=(dono,prio)=>{N.desejos[dono]={prio:prioDe(dono,prio),ts:agora()};};
// tenta pegar a tela agora; se não der, entra na fila (pela prioridade) e devolve false. Mesmo dono pode pegar de novo (conta).
N.pegar=(dono,prio,opt={})=>{prio=prioDe(dono,prio);
 if(N.parado(dono))return false; // parte pausada: nem entra na fila
 if(!N.livrePara(dono,prio)){N.querer(dono,prio);return false;}
 if(N.trava){N.trava.n++;return true;}
 N.trava={dono,prio,desde:agora(),max:(opt.maxMin||MAXMIN[dono]||10)*60000,n:1};delete N.desejos[dono];return true;};
N.soltar=dono=>{const t=N.trava;if(!t||t.dono!==dono)return false;if(--t.n>0)return true;N.trava=null;N.ultimo={dono,ate:agora(),durou:agora()-t.desde};return true;};
N.esperar=async(dono,prio,opt={})=>{const fim=agora()+(opt.timeout||60000);for(;;){if(N.pegar(dono,prio,opt))return true;if(agora()>=fim)return false;await sleep(500);}};
N.OCUPADO='ocupado';
// roda fn segurando a tela; devolve N.OCUPADO se não conseguiu
N.com=async(dono,prio,fn,opt={})=>{const ok=opt.esperar?await N.esperar(dono,prio,opt):N.pegar(dono,prio,opt);if(!ok)return N.OCUPADO;try{return await fn();}finally{N.soltar(dono);}};

// ---------- compatibilidade com window.__ms.busy (principal v1.6 e leilão v0.10.x) ----------
// ler busy  = "não posso mexer na tela agora" (alguém com a trava, pausa, ou alguém mais importante esperando)
// busy=true = pega a trava · busy=false = solta (só a trava pega por esse caminho; nunca a da Caça/kdpkm)
// Quem é "eu": N.ctx, marcado pelos embrulhos dos ticks; sem marca = leilão.
const donoShim=()=>N.ctx||'leilao';
Object.defineProperty(ms,'busy',{configurable:true,enumerable:true,
 get(){vence();const d=donoShim();
  if(N.parado(d))return true; // v1.2: parte pausada
  if(N.trava){if(N.ctx&&N.trava.dono!==d)N.querer(d);return true;}
  if(N.pausado())return true;
  if(naFrente(d,prioDe(d))){if(N.ctx)N.querer(d);return true;}
  if(N.ctx)delete N.desejos[d];return false;},
 set(v){if(v){vence();const d=donoShim();
   if(N.parado(d))return;
   if(N.trava){if(!N.trava.shim)N.ev('busy=true de '+N.nome(d)+' com a tela em uso por '+N.nome(N.trava.dono)+' (não peguei)');return;}
   N.trava={dono:d,prio:prioDe(d),desde:agora(),max:(d==='leilao'&&!N.leilaoRodando()?40:MAXMIN[d]||10)*60000,n:1,shim:true};delete N.desejos[d];}
  else if(N.trava&&N.trava.shim){N.ultimo={dono:N.trava.dono,ate:agora(),durou:agora()-N.trava.desde};N.trava=null;}}});
// marca o dono durante a parte síncrona de cada tick (é ali que eles conferem e pegam o busy)
const embrulhar=(obj,nome,dono)=>{if(!obj||typeof obj[nome]!=='function'||obj[nome].__nucleo)return false;const o=obj[nome];
 const w=function(...a){const ant=N.ctx;N.ctx=dono;try{return o.apply(this,a);}finally{N.ctx=ant;}};w.__nucleo=true;w.orig=o;obj[nome]=w;return true;};
N.embrulhar=embrulhar;

// ================= WHATSAPP: abrir conversa, PV, colar e enviar (compartilhado) =================
N.DONO='Gabriel Malanzuk';N.GRUPO='Trubby x Malori 🧬';N.GCHK='Trubby x Malori';
const limpa=N.limpa=s=>String(s||'').normalize('NFC').replace(/[^\p{L}\p{N} ]/gu,'').replace(/\s+/g,' ').trim();
const nrm=N.norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[‎‏‪-‮]/g,'');
const header=N.header=()=>(document.querySelector('#main header')?.innerText||'').replace(/^\s*\p{L}\s*\n+(?=\s*\S)/u,'');
const click=el=>{const r=el.getBoundingClientRect();const o={bubbles:true,cancelable:true,view:W,clientX:r.x+r.width/2,clientY:r.y+r.height/2,button:0};['pointerdown','mousedown','pointerup','mouseup','click'].forEach(t=>el.dispatchEvent(new (t.startsWith('pointer')?PointerEvent:MouseEvent)(t,{...o,pointerId:1,isPrimary:true})));};
const wait=async(fn,t=10000)=>{const s=agora();while(agora()-s<t){const v=fn();if(v)return v;await sleep(300);}return null};
const setSearch=N.setSearch=v=>{const inp=document.querySelector('#side input');
 if(!inp){const ed=document.querySelector('#side [contenteditable=true]');if(!ed||(!v&&!ed.innerText.trim()))return; // v3.45: a busca também pode ser uma caixa editável
  ed.focus();const sel=getSelection(),r=document.createRange();r.selectNodeContents(ed);sel.removeAllRanges();sel.addRange(r);document.execCommand(v?'insertText':'delete',false,v||undefined);if(!v)ed.blur();return;}
 const set=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;set.call(inp,v);inp.dispatchEvent(new Event('input',{bubbles:true}));};
// v3.45: acha e abre a conversa pelos módulos do WhatsApp, sem busca nem clique. A lista da esquerda só desenha o que está na tela (e nada, se a janela estiver escondida), por isso o grupo "não era encontrado"
const mod=n=>{try{return typeof U.require==='function'?U.require(n):null;}catch(e){return null;}};
const mesmo=(a,b)=>!!a&&!!b&&!!a.id&&!!b.id&&a.id._serialized===b.id._serialized;
N.chatPor=title=>{try{if(!title)return null;if(title===N.DONO)return N.selfChat();const C=mod('WAWebCollections');if(!C||!C.Chat)return null;
 {const id=N.fixos&&N.fixos[title],c=id&&C.Chat.getModelsArray().find(x=>x.id&&x.id._serialized===id);if(c&&String(c.formattedTitle||c.name||'').trim()===String(title).trim())return c;} // v3.48: parceiro com código guardado (vale mesmo com dois grupos de nome igual)
 const cs=C.Chat.getModelsArray().filter(c=>c.id&&!/@(newsletter|broadcast)$/.test(c.id._serialized||'')),nm=c=>String(c.formattedTitle||c.name||'').trim(),t=String(title).trim();
 let a=cs.filter(c=>nm(c)===t);if(!a.length&&limpa(t))a=cs.filter(c=>limpa(nm(c))===limpa(t));return a.length===1?a[0]:null;}catch(e){return null;}}; // dois com o mesmo nome: não arrisca
N.telDe=c=>{const so=x=>String(x||'').replace(/\D/g,''),k=c.contact||{},u=x=>x&&(x.user||String(x._serialized||x).replace(/@.*/,''));let t=so(u(k.phoneNumber))||(c.id.server==='c.us'||/@c\.us$/.test(c.id._serialized||'')?so(c.id.user):'');
 if(!t)try{const m=mod('WAWebApiContact');t=so(u(m&&m.getPhoneNumber&&m.getPhoneNumber(c.id)));}catch(e){}return t;};
// só confia se bate com o topo da conversa. v4.10: olha as 3 primeiras linhas do topo (a inicial da foto pode vir antes do nome) e, em número não salvo, compara só os dígitos
const ehTel=x=>/^\+?[\d\s().\-‑–\u200e\u202a-\u202e\u2066-\u2069]{8,}$/.test(String(x||'').trim())&&String(x).replace(/\D/g,'').length>=8;N.telTopo=()=>{const l=header().split('\n').slice(0,3).find(ehTel);return l?l.replace(/\D/g,''):'';};
N.ativo=()=>{try{const C=mod('WAWebCollections'),as=C&&C.Chat?C.Chat.getModelsArray().filter(c=>c.active):[];if(!as.length)return null;const hs=header().split('\n').map(limpa).filter(Boolean).slice(0,3);if(!hs.length)return null;
 const grupo=c=>/@g\.us$/.test(c.id&&c.id._serialized||''),a=as.find(c=>limpa(c.formattedTitle||c.name)===hs[0])||as.find(c=>!grupo(c)&&hs.includes(limpa(c.formattedTitle||c.name)));if(a)return a;
 const p=N.telTopo().slice(-8);return as.find(c=>{if(grupo(c)||!c.id)return false;const k=c.contact||{};return [k.name,k.pushname,k.verifiedName].some(x=>x&&limpa(x)&&limpa(x)===hs[0])||!!p&&[N.telDe(c),ehTel(c.formattedTitle)?c.formattedTitle:''].some(x=>x&&String(x).replace(/\D/g,'').slice(-8)===p);})||null;}catch(e){return null;}};
N.abrirMod=async chat=>{const m=mod('WAWebCmd'),Cmd=m&&m.Cmd;if(!chat||!Cmd||typeof Cmd.openChatBottom!=='function')return false;const la=()=>mesmo(N.ativo(),chat);if(la())return true;
 for(const arg of [{chat},chat]){try{Promise.resolve(Cmd.openChatBottom(arg)).catch(()=>{});}catch(e){continue;}if(await wait(la,5000)){await sleep(500);return true;}} // o jeito de chamar mudou entre versões do WhatsApp
 return false;};
const titleMatch=(t,title)=>!!t&&(t===title||t.startsWith(title+' ')||(!!limpa(title)&&limpa(t)===limpa(title)));
// conversa aberta é essa? (aceita emoji virando imagem no cabeçalho e "(você)" no fim)
N.noChat=check=>{const h=header();if(!h||!check)return false;{const at=N.ativo(),c=at&&N.chatPor(check);if(c)return mesmo(at,c);} // v3.45: confere pela conversa de verdade ("King TCG" não passa por "King TCG 2")
 if(h.startsWith(check))return true;const a=limpa(h.split('\n')[0]),b=limpa(check);return !!a&&!!b&&(a===b||a.startsWith(b+' '));};
N.abrir=async(title,check)=>{check=check||title;if(N.noChat(check))return true;
 if(await N.abrirMod(N.chatPor(title))){N.ultAbrir={via:'módulos',topo:header().split('\n')[0].slice(0,40)};if(N.noChat(check))return true;}
 for(let i=0;i<3;i++){if(N.noChat(check))return true;
 const acha=sel=>{const a=[...document.querySelectorAll(sel)];return a.find(x=>x.title===title)||a.find(x=>titleMatch(x.title,title));};
 let s=acha('#pane-side span[title]');
 if(!s){const seg=(String(title).split(/[^\p{L}\p{N} ]+/u).map(x=>x.trim()).sort((a,b)=>b.length-a.length)[0])||title;setSearch(i===0||seg.length<4?title:seg);s=await wait(()=>acha('#side span[title]'),8000);}
 // v3.40: anota onde parou (só pro log de erro)
 const inp=document.querySelector('#side input');N.ultAbrir={tent:i+1,caixa:!!inp,busca:inp?inp.value.slice(0,30):'',linhas:document.querySelectorAll('#side [role=row],#side [role=listitem]').length,achou:!!s,vis:document.visibilityState};
 if(s){click(s.closest('[role=gridcell],[role=listitem],[role=row]')||s);await wait(()=>N.noChat(check),6000);}
 N.ultAbrir.topo=header().split('\n')[0].slice(0,40);N.ultAbrir.aviso=[...document.querySelectorAll('[role=dialog]')].map(x=>x.innerText.replace(/\s+/g,' ').slice(0,80))[0]||'';
 setSearch('');await sleep(800);if(N.noChat(check))return true;await sleep(1500);}
 return N.noChat(check);};
// seu chat: "Gabriel Malanzuk (você)", "Mensagens para mim" ou "Você"
N.ehSelfRow=r=>{const t=r.querySelector('span[title]')?.getAttribute('title')||'';const nt=nrm(t).trim();
 if(/^(mensagens para mim|message yourself|voce|voce \(voce\))$/.test(nt))return true;
 return (t===N.DONO||t.startsWith(N.DONO+' '))&&(/\(voc[eê]\)/i.test(t)||/\(voc[eê]\)/i.test(r.innerText));};
N.noSelf=()=>{const h=header();if(!h)return false;{const at=N.ativo();if(at&&mesmo(at,N.selfChat()))return true;}return (/\(voc[eê]\)/i.test(h)&&h.includes(N.DONO))||/^mensagens para mim/im.test(h);};
N.abrirSelf=async()=>{if(N.noSelf())return true;
 // 1º: igual ao leilão/principal (procura pelo nome e clica no título), que já funciona
 try{await N.abrir(N.DONO,N.DONO);}catch(e){}if(N.noSelf())return true;
 for(let i=0;i<2;i++){if(N.noSelf())return true;
 let row=[...document.querySelectorAll('#pane-side [role=row]')].find(N.ehSelfRow);
 for(const q of [N.DONO,'Mensagens para mim']){if(row)break;setSearch(q);row=await wait(()=>[...document.querySelectorAll('#side [role=row]')].find(N.ehSelfRow),5000);}
 if(row){click(row.querySelector('[role=gridcell]')||row);await wait(N.noSelf,6000);}
 setSearch('');await sleep(800);if(N.noSelf())return true;}
 return N.noSelf();};
// apaga a caixa de mensagem; soRobo = só se o rascunho tiver 🤖 (nunca apaga texto seu)
N.limparCaixa=async soRobo=>{for(let i=0;i<6;i++){const b=document.querySelector('footer [contenteditable=true]');if(!b||!b.innerText.trim())return true;if(soRobo&&!b.innerText.includes('🤖'))return false;
 b.focus();const sel=getSelection(),r=document.createRange();r.selectNodeContents(b);sel.removeAllRanges();sel.addRange(r);
 b.dispatchEvent(new InputEvent('beforeinput',{inputType:'deleteContentBackward',bubbles:true,cancelable:true}));await sleep(700);}
 return !document.querySelector('footer [contenteditable=true]')?.innerText.trim();};
// opt: check (conversa esperada) · self (seu chat) · limparRobo (apaga rascunho com 🤖) · linhas (confere a colagem)
N.colarEnviar=async(txt,opt={})=>{
 const certo=()=>opt.self?N.noSelf():opt.check?N.noChat(opt.check):true;
 if(!certo())throw 'chat errado';
 const b0=document.querySelector('footer [contenteditable=true]');if(!b0)throw 'sem caixa de texto';
 if(b0.innerText.trim()&&!(opt.limparRobo&&await N.limparCaixa(true)))throw 'caixa com rascunho';
 const box=document.querySelector('footer [contenteditable=true]');
 // v2.42: se o foco estiver na busca da lista de conversas, a colagem ia parar lá
 const ae=document.activeElement;if(ae&&ae.closest&&ae.closest('#side'))ae.blur();
 box.focus();
 const dt=new DataTransfer();dt.setData('text/plain',txt);box.dispatchEvent(new ClipboardEvent('paste',{clipboardData:dt,bubbles:true,cancelable:true}));await sleep(800);
 const naBusca=()=>{const i=document.querySelector('#side input');return i&&i.value&&txt.startsWith(i.value.slice(0,12));};
 if(naBusca()){setSearch('');throw 'colagem foi pra busca';}
 const ini20=limpa(box.innerText).slice(0,20);if(!ini20||!limpa(txt).includes(ini20)){await N.limparCaixa(false);throw 'colagem não entrou na caixa';}
 if(opt.linhas&&box.children.length!==txt.split('\n').length){await N.limparCaixa(false);throw 'colagem errada';}
 if(!certo())throw 'chat mudou';
 const b=document.querySelector('footer [aria-label="Enviar"]');if(!b)throw 'sem botao enviar';(b.closest('button,[role=button]')||b).click();await sleep(1500);return true;};
// manda no seu chat e volta pro grupo (quem chama precisa estar com a trava)
N.captura=null; // v3.47: o menu mostra no painel a resposta da ação que ele pediu (so=true: não manda pro seu chat)
N.pvMod=async txt=>{const cap=N.captura;if(cap){cap.txts.push(String(txt));if(cap.so)return true;}const c=N.selfChat(),H=U.__hidetag;if(!c||!H||!H.mandar||!H.ok())return false;try{const r=await H.mandar(c,H.fim(txt));return !!(r&&r.messageSendResult==='OK');}catch(e){N.ev('PV pelos módulos falhou: '+e);return false;}};
N.pv=async txt=>{if(await N.pvMod(txt))return true; // v3.45: aviso no seu chat sem mexer na tela
 try{if(!await N.abrirSelf())return false;await N.colarEnviar(txt,{self:true});return true;}
 catch(e){N.ev('PV falhou: '+e);return false;}
 finally{try{const i=document.querySelector('#side input');if(i&&/🤖/.test(i.value))setSearch('');}catch(e){}try{await N.abrir(ms.GROUP||N.GRUPO,ms.GCHK||N.GCHK);}catch(e){}}};
// os outros scripts acham essas funções em window.__ms (o principal redefine ao carregar; o núcleo põe de volta)
ms.sleep=ms.sleep||sleep;ms.click=ms.click||click;ms.header=ms.header||header;ms.wait=ms.wait||wait;ms.setSearch=ms.setSearch||setSearch;
ms.titleMatch=ms.titleMatch||titleMatch;ms.openChat=N.abrir;

// ================= /pausa · /volta · /status =================
// v3.37: o seu chat pelos módulos do WhatsApp (não depende da lista de conversas estar na tela)
// v3.38: acha pelo SEU NÚMERO (id), não pelo título — o WhatsApp mudou o nome desse chat ("Minhas notas"); reserva: o chat onde o próprio script avisou "Script atualizado"
N.meusIds=()=>{const o=new Set(),add=v=>{const u=String((v&&(v.user||v._serialized))||v||'').replace(/^"|"$/g,'').split('@')[0].split(':')[0].replace(/\D/g,'');if(u.length>=8)o.add(u);};
 try{const m=U.require('WAWebUserPrefsMeUser');for(const f of ['getMaybeMePnUser','getMaybeMeLidUser','getMaybeMeUser','getMeUser'])try{if(m&&typeof m[f]==='function')add(m[f]());}catch(e){}}catch(e){}
 for(const k of ['last-wid-md','last-wid','WALid'])try{add(localStorage.getItem(k));}catch(e){}return o;};
N.selfChat=()=>{try{const q=typeof U.require==='function'?U.require:null,C=q&&q('WAWebCollections');if(!C||!C.Chat)return null;const ids=N.meusIds();
 const todos=C.Chat.getModelsArray().filter(c=>c.id&&!/@(g\.us|newsletter|broadcast)$/.test(c.id._serialized||''));
 let cs=todos.filter(c=>ids.has(String(c.id.user||'')));N.selfVia='numero';
 if(!cs.length){cs=todos.filter(c=>(c.contact&&c.contact.isMe)||/\((voc[eê]|you)\)\s*$/i.test(String(c.formattedTitle||'')));N.selfVia='titulo';}
 if(!cs.length){cs=todos.filter(c=>c.msgs&&c.msgs.getModelsArray().some(m=>m.id&&m.id.fromMe&&/^🤖 Script atualizado: v/.test(String(m.body||''))));N.selfVia='aviso';}
 if(!cs.length){N.selfVia='nao achei';return null;}
 return cs.sort((a,b)=>(b.t||0)-(a.t||0))[0];}catch(e){N.selfVia='erro '+e;return null;}};
// diagnóstico (só contagens, sem conversa de ninguém): localStorage.malori_diag, a cada 1 min
N.diag=()=>{const rows=[...document.querySelectorAll('#pane-side [role=row]')],inp=document.querySelector('#side input'),c=N.selfChat(),d={hora:hora(agora()),v:TUDO.versao};
 try{d.linhas=rows.length;d.itens=document.querySelectorAll('#pane-side [role=listitem],#pane-side [role=gridcell]').length;d.spans=document.querySelectorAll('#pane-side span[title]').length;d.painel=!!document.querySelector('#pane-side');d.minhaLinha=rows.some(N.ehSelfRow);
  d.pareceMinha=[...document.querySelectorAll('#pane-side span')].map(x=>(x.getAttribute('title')||x.innerText||'')).filter(t=>t.length<60&&/gabriel malanzuk|minhas notas|\(voc[eê]\)/i.test(t)).slice(0,4);
  d.busca=inp?inp.value.slice(0,40):(document.querySelector('#side [contenteditable=true]')?'caixa editavel':'sem caixa');d.filtro=[...document.querySelectorAll('#side [aria-selected=true],#side [aria-pressed=true]')].filter(x=>!x.closest('#pane-side')).map(x=>(x.innerText||x.getAttribute('aria-label')||'').slice(0,20)).slice(0,4);
  d.avisos=[...document.querySelectorAll('[role=dialog]')].map(x=>x.innerText.replace(/\s+/g,' ').slice(0,160)).slice(0,2);d.rascunho=!!(document.querySelector('footer [contenteditable=true]')||{innerText:''}).innerText.trim();
  d.janela=innerWidth+'x'+innerHeight+' '+document.visibilityState;d.ids=N.meusIds().size;d.via=N.selfVia;d.chat=!!c;d.msgs=c&&c.msgs?c.msgs.getModelsArray().length:0;d.minhas10=N.selfMsgs(10).length;d.leilao=W.__leilao&&W.__leilao.ultimo;}catch(e){d.erro=String(e);}
 jset('malori_diag',d);return d;};
// mensagens que VOCÊ escreveu no seu chat nos últimos "min" minutos (sem as do robô), da mais velha pra mais nova
N.selfMsgs=min=>{try{const c=N.selfChat();if(!c||!c.msgs)return [];const de=agora()-(min||10)*60000;
 return c.msgs.getModelsArray().filter(m=>m.id&&m.id.fromMe&&m.type==='chat'&&m.t*1000>=de).map(m=>({id:String(m.id.id||m.id._serialized),raw:String(m.body||''),t:m.t*1000,txt:String(m.body||'').replace(/\s+/g,' ').trim()})).filter(m=>m.txt).sort((a,b)=>a.t-b.t);}catch(e){return [];}};
N.hhmm=t=>{const d=new Date(t);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');};
N.previaMod=()=>{const m=N.selfMsgs(10).pop();return m&&!m.txt.includes('🤖')?[m.txt,N.hhmm(m.t)]:[];};
// v3.47: o menu roda um comando do chat por dentro. Só o trecho que lê o comando enxerga ele, e a marca de "comando já feito" do chat volta como estava
N.injeta=(cmd,fn)=>{const ks=['malori_divcmd_ult','malori_live_cmdult','malori_ofertas_cmdult'],a=ks.map(k=>localStorage.getItem(k));N.inj=[cmd,'99:'+(10+Math.floor(Math.random()*90))];
 try{return fn();}finally{N.inj=null;ks.forEach((k,i)=>a[i]==null?localStorage.removeItem(k):localStorage.setItem(k,a[i]));}};
N.previaSelf=()=>{if(N.inj)return N.inj.slice();const row=[...document.querySelectorAll('#pane-side [role=row]')].find(N.ehSelfRow);if(!row)return N.previaMod();
 return [...[...row.querySelectorAll('span[title]')].map(s=>s.getAttribute('title')||''),...row.innerText.split('\n')].map(t=>t.replace(/^\s*Você:\s*/i,'').trim()).filter(Boolean);};
// minutos da pausa: "/pausa" = 60 · "/pausa 30" ou "30min" = 30 · "/pausa 2h" = 120 (1 min a 24 h)
N.minPausa=c=>{const m=nrm(c).trim().match(/^\/pausa(?:\s+(\d+(?:[.,]\d+)?)\s*(min|minutos?|m|h|horas?)?)?$/);if(!m)return null;if(!m[1])return 60;
 const v=parseFloat(m[1].replace(',','.')),min=/^h/.test(m[2]||'')?v*60:v;return min>=1&&min<=24*60?Math.round(min):null;};
N.pausar=(min,via)=>{const p={desde:agora(),ate:agora()+min*60000,via:via||'console'};jset('malori_nucleo_pausa',p);N.ev('PAUSA até '+hora(p.ate)+' ('+p.via+')');return p;};
N.voltar=via=>{const tinha=!!N.pausa();localStorage.removeItem('malori_nucleo_pausa');N.ev('VOLTA ('+(via||'console')+')');return tinha;};
N.leilaoRodando=()=>{try{const s=W.__leilao&&W.__leilao.status&&W.__leilao.status();return !!(s&&s.postagem&&s.postagem.comecou&&!s.cancelado&&!(s.fechamento&&s.fechamento.ok))?s:null;}catch(e){return null}};
N.scripts=()=>{const st=jget('malori_status',null),cz=jget('malori_clientes_zap',null),se=+(localStorage.getItem('malori_status_envio')||0),L=W.__leilao,A=W.__auto;
 const czErro=localStorage.getItem('malori_clientes_zap_erro');
 return [
  ['Principal (spoiler + Pix/envio)',A&&A.timer?'v'+((st&&st.versao)||'?')+(st&&agora()-st.ts<5*60000?'':' ⚠️ sem sinal há '+durTxt(agora()-((st&&st.ts)||0))):null],
  ['Leilão',L&&L.VER?'v'+L.VER+(L.ultimo?' · '+String(L.ultimo).slice(0,90):''):null],
  ['Ofertas do grupo',W.__ofertas&&W.__ofertas.CFG?'v'+W.__ofertas.v+(W.__ofertas.resumo?' · hoje: '+W.__ofertas.resumo():''):null],
  ['Marcação oculta',W.__hidetag?(W.__hidetag.ok()?'v'+W.__hidetag.v+' · usada '+W.__hidetag.usos+'x'+(W.__hidetag.erros?' · '+W.__hidetag.erros+' erro(s)':''):'⚠️ sem módulos do WhatsApp (usando @todos)'):null],
  ['Boas-vindas',W.__boasvindas?(()=>{try{const o=W.__boasvindas.estado(),u=o.ult;return 'ativa'+(u&&u.ts?' · última: '+hora(u.ts)+(u.nomes&&u.nomes.length?' ('+u.nomes.join(', ')+')':''):'')+(o.fila&&o.fila.length?' · na fila: '+o.fila.length:'');}catch(e){return 'ativa';}})():null],
  ['Guarda do grupo',W.__guarda?'v'+W.__guarda.v+(W.__guarda.erro?' ⚠️ '+W.__guarda.erro:W.__guarda.ultimo?' · conferiu às '+hm(W.__guarda.ultimo):''):null],
  ['Lembretes do grupo',W.__lembrete?'v'+W.__lembrete.v+W.__lembrete.resumo():null],
  ['Leilão no grupo 3x/dia',W.__leilao3x?'v'+W.__leilao3x.v+(W.__leilao3x.promo()?' · divulgando leilão':' · sem leilão pra divulgar'):null],
  ['Atualização',W.__atualiza?'v'+W.__atualiza.v+(W.__atualiza.ultima&&W.__atualiza.ultima.v!==W.__atualiza.v?' · GitHub tem v'+W.__atualiza.ultima.v:''):null],
  ['Caça Pokémon',W.__caca?'v'+W.__caca.v:null],
  ...(KD_LIGADO?[['Quem é esse Pokémon',W.__kdpkm?'v'+W.__kdpkm.v:null]]:[]),
  ['Lista de clientes',cz&&cz.ts?'lista de '+hora(cz.ts)+(czErro?' ⚠️ erro: '+czErro:''):null],
  ['Status na planilha',se?'último envio '+hora(se):null]];};
N.textoStatus=()=>{vence();const p=N.pausa(),t=N.trava,vh=N.vencidas.filter(v=>agora()-v.ts<86400000),fila=Object.keys(N.desejos).filter(d=>agora()-N.desejos[d].ts<=DESEJO_MS);
 const ls=[`🤖 *Status dos scripts* · ${hm(agora())}`,'',
  p?`⏸️ *Pausados* até ${hm(p.ate)}`:'▶️ Rodando',...N.textoPausas(),
  t?`🔒 Tela em uso: ${N.nome(t.dono)} (há ${durTxt(agora()-t.desde)})`:'🔓 Tela livre'];
 if(fila.length)ls.push('⏳ Esperando a tela: '+fila.map(N.nome).join(', '));
 ls.push('');
 for(const [n,v] of N.scripts())ls.push(`${v?'✅':'❌'} ${n}${v?': '+v:': não carregou'}`);
 ls.push('',divResumo(true));
 if(vh.length)ls.push('',`⚠️ ${vh.length} trava(s) vencida(s) nas últimas 24 h. Última: ${vh[vh.length-1].msg}`);
 ls.push('','Todos os comandos: manda /cmd');
 return ls.join('\n');};
N.status=()=>({ts:agora(),ver:N.VER,pausa:N.pausa(),pausas:N.pausas(),trava:N.trava&&{dono:N.trava.dono,desde:N.trava.desde},esperando:Object.keys(N.desejos),
 scripts:Object.fromEntries(N.scripts()),vencidas24h:N.vencidas.filter(v=>agora()-v.ts<86400000).length,ultimaVencida:(N.vencidas.slice(-1)[0]||{}).msg||''});
// lista de comandos (/cmd). Cada comando vem depois de "• " pra nenhum script achar que é um comando de verdade.
N.__ofertasCmd=true; // v2.40: as linhas do /oferta já estão aqui
N.textoCmds=()=>['🤖 *Comandos dos scripts*','',
 '📱 *No seu chat (você)*','_Geral_',
 '• /status · como estão os scripts',
 '• /pausa · /pausa 30min · /pausa 2h · pausa tudo (padrão 1 h)',
 '• /pausa caca · /pausa leilao 2h · para só uma parte (sem tempo = até /volta dela)',
 '   partes: leilao, sorteio (só o leilão automático: não sorteia leilão novo), divulga, oferta, spoiler, pix, caca, '+(KD_LIGADO?'kdpkm, ':'')+'liga, boasvindas, avaliacao, avisos (Krav Maga), guarda (moderação do grupo), lembrete (site e Pokédex no grupo)',
 '   no PC dá pra clicar: botão 🎴 na tela do WhatsApp Web',
 '• /volta caca · religa só essa parte',
 '• /volta · religa tudo',
 '• /cmd · esta lista · /cmd nome · só os comandos sobre esse assunto (ex.: /cmd troca, /cmd leilao, /cmd pix)',
 '• /avisos · avisos da apostila (/avisos volta religa)','',
 '_Leilão_',
 '• /iniciarleilao 20 sexta 20h · sorteia e manda a prévia',
 '   (qtde · quando: agora, 21h, amanha 20h, sexta 20h, 05/12 20h · duração: 30min, 2h, 24h · teste/valendo · chines/ingles/japones · lances -20% +10% · semspoiler · + cartas fixas separadas por ;)',
 '• /ok N · aprova o leilão N',
 '• /tira N · troca a carta N (até o spoiler sair)',
 '• /leilao · mostra o leilão preparado (grade + cartas, preços, lucro e status)',
 '• /horario N sexta 21h · muda o horário do leilão N antes de abrir (duração opcional: /horario N amanha 20h 2h)',
 '• /cancelarleilao N · cancela antes de abrir',
 '• /encerrar N · encerra o leilão que está rodando antes do horário (fecha normal)',
 '• /envia N · manda as cobranças no PV dos arrematantes',
 '• /cobranca · lista no seu PV quem ainda não pagou os leilões (aba Leilões). No último dia do prazo eu lembro sozinho.',
 '• /cobrar 2 (nº da lista) · /cobrar fulano · /cobrar todos · monta a mensagem de cobrança e manda a prévia no seu PV; /cobrar ok manda pro cliente',
 '• /guardado fulano · manda pro cliente o que está guardado pra ele (· /guardado fulano ver só pra você)',
 '• /avaliar fulano · pede a avaliação pro cliente agora (entrega dos Correios eu peço sozinho; use pra Uber ou em mãos)',
 '• /nome 1234 Fulano · dá o nome do cliente novo que entrou como "cliente 1234" (salva o contato e troca na planilha)',
 '• /liga nome código idioma [estado] · nome, menor preço da Liga (e do site, -10%) e foto · ex.: /liga Charizard ex 125/197 pt',
 '   (também funciona no Trubby x Malori e no MALORI TCG: qualquer um manda e eu respondo no grupo, sem preço do site, avisando se tem na loja · /pausa liga desliga nos grupos)',
 '• /venda fulano + itens nas linhas de baixo · EM TESTE: mostra o resumo da venda, não grava · /venda ajuda','• /frete fulano · cota o frete (Correios) · /frete mandar manda pro cliente',
 '• /etiqueta fulano [mini|pac|sedex] · faz a etiqueta (valor = sacolinha) · /etiqueta mandar fulano [cobrar] avisa o cliente · /etiqueta pra ver tudo','',
 '_Divulgação nos parceiros_',
 '• /divulga ok · libera já os posts da prévia (sem isso liberam sozinhos em 30 min) · /divulga cancelar · cancela a divulgação de hoje',
 '• /divulga vit ok · libera só esse grupo · /divulga vit cancelar · tira esse grupo hoje',
 '• /parceiros · lista os grupos parceiros, o que cada um libera e como está hoje',
 '• /parceiro nome do grupo · adiciona o grupo na divulgação (só nosso grupo e leilão) · /parceiro nome do grupo: leilao live · escolhe o que divulgar (grupo, leilao, live, lacrado, tudo)',
 '• /parceiro respondendo o convite de um grupo · entra no grupo e já adiciona (aqui no seu chat ninguém vê; em outra conversa eu apago o comando, mas fica o "mensagem apagada") · /parceiro link do convite · faz o mesmo aqui',
 '   (dentro do grupo: /parceiro ou /parceiro tudo; a resposta vem só aqui) · /parceiro tira nome do grupo · tira o que você adicionou por comando',
 '• /divulga tudo agora · manda pra todos os parceiros que faltam hoje, 1 por minuto',
 '• /divulga refazer · refaz o plano de hoje dos grupos que ainda não receberam (ex.: agora tem leilão)',
 '• /divulga vit leilao agora · /divulga biludo live 18h · força um post (temas: leilao, live, grupo, lacrado; "mesmo assim" no fim passa por cima das regras do grupo)',
 '• /live hoje 20h · /live sexta 19h30 · /live 05/12 20h · marca live (divulga 1 a 2 h antes)',
 '• /live cancela · desmarca a live','',
 '_Caça Pokémon_',
 '• /spawnpkm · solta um Pokémon no grupo (pode pôr nome, shiny, comum/incomum/raro/lendario)',
 '• /spawnpkm malori · solta no MALORI TCG (dá pra juntar: /spawnpkm malori pikachu shiny; com "teste" no fim não conta)',
 '• /darpkm charizard pra ricardo · dá um Pokémon de presente (pode pôr shiny; sem o nome do Pokémon, sorteia; com "valendo" no fim, conta pro ranking)',
 '   (no grupo: responde a mensagem da pessoa com /darpkm charizard, ou marca ela)',
 '• /ivpkm · os melhores IVs guardados · /ivpkm ricardo · os IVs de alguém · /ivpkm charizard · de um Pokémon · /ivpkm charizard ricardo (só você vê)',
 '• /darpkm charizard max pra ricardo · dá com os IVs no máximo (manda aqui no seu chat, pra ninguém ver o "max")',
 '• /dardoce 5 pra ricardo · dá doces e avisa o grupo (no grupo: responde a pessoa com /dardoce 5; com "calado" no fim não avisa; /dardoce -5 pra ricardo tira)',
 '• /mudariv charizard ricardo max · muda os IVs de um Pokémon (no lugar de max: 80% ou 31/31/31/20/20/31; pra um seu: /mudariv charizard meu max)',
 '• /tirarnome foguinho · apaga o nome que alguém deu a um Pokémon',
 '• /resetdex todos · /resetdex nome · zera a Pokédex, os doces e o ranking (guarda cópia; desfazer e avisar o grupo: menu 🎴 > Pokémon no grupo)',
 '• /checkin · quem pegou o doce do dia hoje, quem pegou ontem e quem parou',
 '• /analise · como foi a sua última batalha e o que melhorar · /analise 3 · resumo das últimas três · /analise othavio · a última de outra pessoa (só você vê)',
 '• /testefoto · manda uma foto aqui sem abrir a tela; se funcionar, as fotos da Caça passam a sair assim (/testefoto não desliga)',
 '• /cacainfo · próxima aparição e contadores',
 '   (ligar o automático no MALORI TCG e quantos por dia: menu 🎴 > Pokémon no grupo)','',
 '👋 Boas-vindas: quem entra no MALORI TCG recebe uma mensagem curta sozinho (junta quem entrar em até 30 s)',
 '• /lacrado ok 1234 · libera a pessoa (final do número) pra postar lacrado no grupo · /lacrado tira 1234 · /lacrado lista',
 '• /rocket · mostra quem da lista de alerta está no grupo · /rocket 1234 · apaga os anúncios dela (48 h) e remove calado (vários finais: /rocket 1234 5678)',
 '   (no grupo: responde a mensagem da pessoa com /rocket e ela sai com despedida; só vale se for você ou quem você liberou com /adm, e nunca remove adm)',
 '• /jenny 1234 · apaga o anúncio e adverte no grupo quem postou lacrado sem permissão (ou responde o anúncio no grupo com /jenny) · /jenny fora 1234 · apaga e remove',
 '• /adm ok nome (ou final do número) · libera essa pessoa pra usar o /rocket no grupo (ou responde a mensagem dela com /adm ok) · /adm ok nome jenny · libera mais um (rocket, jenny, lacrado ou tudo). A pessoa recebe no privado o que pode fazer',
 '   /adm avisa nome · manda esse aviso de novo · /adm tira nome · /adm tira nome jenny · tira só esse · /adm lista · também no menu 🎴 > Quem pode usar comandos',
 '• /banidos · quem saiu por /rocket ou /jenny fora, com o motivo (também na aba Banidos) · /desban 1234 · libera a pessoa (nome ou final)',
 '• /ban 11 91234-5678 motivo · bane quem nunca entrou (ou responde aqui um cartão de contato com /ban motivo); se pedir pra entrar, eu recuso sozinho e te aviso',
 '   /motivo 1234 texto · anota por que saiu (ou responde a mensagem do /rocket aqui no seu chat)',
 '• /boasvindas Victor · manda as boas-vindas já (vários: /boasvindas Victor, Ana)','',
 '🔥 *Oferta do dia no grupo* (19h com @todos, da aba Oferta do dia · em dia de leilão: leilão ~12h, ~17h com @todos, ~21h)',
 '• /oferta · prévia da próxima',
 '• /oferta agora · posta já (sem @todos)',
 '• /oferta todos · posta já com @todos','',
 '💳 *Em qualquer conversa ou grupo* (só vale se for você; o PC precisa estar com o WhatsApp Web aberto)',
 '• /pix · manda ali a chave Pix',
 '• /site · manda o link do site',
 '• /pix site · manda os dois','',
 '👥 *No grupo* (Trubby x Malori e MALORI TCG)',
 ...(KD_LIGADO?['• /kdpkm · Quem é esse Pokémon (só no Trubby x Malori)','• /resetpkm · zera o ranking dele (só vale se for você)']:[]),
 '• /cmd · no MALORI TCG, qualquer um manda e vê só os comandos que todo mundo pode usar (/cmd troca filtra)',
 '• /explica dex · explica cada parte do jogo: captura, dex, doces, evoluir, troca, batalha... (/explica mostra os assuntos; qualquer um usa)',
 '• /rankpkm · ranking da caça da semana'+(KD_LIGADO?' e do Quem é esse Pokémon':' (/topcaca faz o mesmo)'),
 '• /dex · Pokédex de quem mandou: tudo que já teve (/dex completo = lista todos)',
 '• /meuspkm · os Pokémon que a pessoa tem agora',
 '• /comecar · o Pokémon de começo, no grupo ou no privado (vale também /pidgey, /caterpie, /weedle e /mankey)',
 '• /entrar dex · o link da página de quem mandou (no privado da loja)',
 '   (/rankpkm, /dex e /meuspkm também respondem aqui no seu chat, só pra você)',
 '• /trocar caterpie por pikachu · respondendo a mensagem da pessoa (ela manda /aceito ou /recuso; sem responder ninguém, fica aberta)',
 '• /linkbatalha · em qualquer conversa: manda um link de batalha aberto, pra jogar com quem não é do grupo (sem confirmar quem é; não vale doce nem ranking)',
 '• /cancelar · cancela o desafio de batalha aberto (você cancela qualquer um: respondendo a pessoa, ou /cancelar CODIGO)',
 '• /batalhar · respondendo a mensagem da pessoa: solta o link da batalha; sozinho, chama o grupo, e o 1º /bora entra · /ginasio · link do ginásio do dia · /topbatalha · ranking da semana (liga no menu 🎴 > Pokémon no grupo)',
 '• /lendario · como está o lendário da semana (liga e solta no menu 🎴 > Pokémon no grupo)',
 '• /evoluir caterpie · gasta doces: 6 comum, 15 incomum, 25 lendário',
 '• /nomear charizard Foguinho · dá ou muda o nome (apelido) de um Pokémon raro ou lendário na última forma, 10 doces',
 ...(KD_LIGADO?['• /topcaca · só o ranking da caça da semana']:[]),
 '• /dex ricardo · abre a Pokédex de outra pessoa (/dex ricardo completo = lista todos) · só você pode; aqui ninguém vê, no grupo a resposta sai lá',
 '• /meuspkm ricardo · os Pokémon que outra pessoa tem agora · só você pode'].join('\n');
// v4.04: /cmd assunto. Filtra a própria lista de cima, então comando novo lá já entra na busca
N.CMD_SIN={pkm:['pokemon','pkm','dex','caca','evoluir','batalha','trocar','doce'],apelido:['nome','apelido'],moderacao:['rocket','jenny','adm','ban','banido','lacrado'],banir:['ban','rocket'],remover:['remove','rocket'],etiqueta:['etiqueta','frete'],frete:['frete','etiqueta'],mudar:['muda'],envio:['frete','etiqueta','envia']};
N.CMD_SIN.pokemon=N.CMD_SIN.poke=N.CMD_SIN.pkm;
// grupo=true: lista do MALORI TCG (só o que qualquer um usa)
N.textoCmdsDe=(busca,lista,grupo)=>{lista=lista||N.textoCmds();
 const pal=t=>nrm(t).split(/[^a-z0-9]+/).filter(Boolean),fora=/^(o|a|os|as|um|uma|de|do|da|dos|das|pra|para|por|no|na|em|e|cmd|comando|comandos)$/;
 const termos=pal(busca).filter(t=>!fora.test(t)).map(t=>t.length>3?t.replace(/s$/,''):t);
 if(!termos.length)return lista;
 const itens=[];let sec=[];
 for(const l of lista.split('\n').slice(1)){
  if(!l.trim()){sec=[];continue;}
  const h=l.match(/^(?:[^\s*_]+ )?[*_]([^*_]+)[*_]/);
  if(/^(• \/cmd|Pra achar)/.test(l))continue;
  if(h){sec=pal(h[1]).filter(w=>!/^(seu|chat|voce|grupo|qualquer|conversa|geral|dia)$/.test(w));continue;}
  if(/^\s/.test(l)&&itens.length)itens[itens.length-1].t+='\n'+l;else itens.push({t:l,sec});}
 // 2 = está no nome do comando · 1 = está na explicação ou no título da parte · 0 = nada a ver
 const nota=(i,t)=>Math.max(...(N.CMD_SIN[t]||[t]).map(x=>{
  const cs=(nrm(i.t.split('\n')[0]).match(/(?:• |· )\/[a-z]+/g)||[]).map(c=>c.replace(/^.*\//,''));
  return cs.some(c=>x.length>2?c.includes(x):c.startsWith(x)||c.endsWith(x))?2:pal(i.t).concat(i.sec).some(w=>w.startsWith(x))?1:0;}));
 const a=[],b=[];for(const i of itens){const n=termos.map(t=>nota(i,t));if(n.every(Boolean))(n.includes(2)?a:b).push(i.t);}
 const q=String(busca).replace(/[*_\n]/g,' ').trim();
 if(!a.length&&!b.length)return grupo?'🤖 Não achei comando sobre isso. Manda /cmd pra ver todos.':`🤖 Não achei comando sobre "${q}". Tenta uma palavra só (ex.: /cmd nome, /cmd troca, /cmd leilao) ou /cmd pra ver tudo.`;
 return [`🤖 *Comandos sobre "${q}"*`,...(a.length?['',...a]:[]),...(b.length?['',...(a.length?['_Também falam disso_']:[]),...b]:[]),'','Lista completa: manda /cmd'].join('\n');};
const RE_CMD=/^\/(pausa|volta|status|cmd|comandos|rankpkm|topcaca|dex|meuspkm)\b/i;N.falhas={};
N.cmdTick=async()=>{if(N.cmdRodando)return;
 const pv=N.previaSelf(),cmd=pv.find(t=>RE_CMD.test(t)),ult=localStorage.getItem('malori_nucleo_cmdult')||'';
 if(!cmd){if(ult)localStorage.removeItem('malori_nucleo_cmdult');return;}
 const sig=cmd+' @'+(pv.find(t=>/^\d{1,2}:\d{2}$/.test(t))||'');
 if(sig===ult)return;
 localStorage.setItem('malori_nucleo_cmdult',sig);N.ev('COMANDO '+cmd);N.cmdRodando=true;
 try{const c=nrm(cmd).trim();let resp;
  const mp=c.match(/^\/(pausa|volta)\s+([a-z]+)\s*(.*)$/),parte=mp&&N.parteDe(mp[2]);
  if(mp&&!parte&&!(mp[1]==='pausa'&&/^\d/.test(mp[2])))resp=`🤖 Não conheço a parte "${mp[2]}". Partes: ${N.PARTES.join(', ')}.\nEx.: /pausa caca · /pausa leilao 2h · /volta caca`;
  else if(parte&&mp[1]==='pausa'){let min=null;if(mp[3].trim()){min=N.minPausa('/pausa '+mp[3].trim());if(min==null)resp='🤖 Não entendi o tempo. Ex.: /pausa '+parte+' 30min · /pausa '+parte+' 2h · /pausa '+parte+' (até /volta '+parte+')';}
   if(!resp){const x=N.pararParte(parte,min,'comando');
    resp=`🤖 ⏸️ ${N.nome(parte)} parado `+(x.ate?`até ${hm(x.ate)}.`:`até você mandar /volta ${parte}.`)+'\nO que estava no meio termina; o resto continua rodando.'+
     (parte==='leilao'&&N.leilaoRodando()?'\n\n⚠️ Tem leilão rodando: o vigia também para. Se passar do fim, ele fecha quando voltar (até 6 h depois do fim).':'')+
     (parte==='leilao'?'\n(Junto para a divulgação nos parceiros, que roda dentro do leilão.)':'');}}
  else if(parte&&mp[1]==='volta')resp=N.voltarParte(parte,'comando')?`🤖 ▶️ ${N.nome(parte)} religado.`:`🤖 ${N.nome(parte)} já estava rodando.`;
  else if(c.startsWith('/pausa')){const min=N.minPausa(c);
   if(min==null)resp='🤖 Não entendi o tempo da pausa. Exemplos: /pausa · /pausa 30min · /pausa 2h (até 24h).';
   else{const p=N.pausar(min,'comando'),s=N.leilaoRodando();
    resp=`🤖 ⏸️ Scripts pausados até ${hm(p.ate)} (${durTxt(min*60000)}).\nO que estava no meio termina; nada novo começa.\nPra religar antes, manda: /volta`+
     (s?`\n\n⚠️ O leilão #${s.leilao} está rodando e o vigia também para. Se passar do fim, ele fecha quando voltar (até 6 h depois do fim).`:'');}}
  else if(c.startsWith('/volta')){const ps=Object.keys(N.pausas());for(const d of ps)N.voltarParte(d,'comando');const g=N.voltar('comando');
   resp=g||ps.length?'🤖 ▶️ Tudo religado'+(ps.length?' (inclusive '+ps.map(N.nome).join(', ')+')':'')+'.':'🤖 Os scripts já estavam rodando (não tinha pausa).';}
  else if(/^\/(rankpkm|topcaca|dex|meuspkm)\b/.test(c)){ // v3.64: só pra você ver, nada vai pro grupo
   const K=W.__kdpkm,Z=W.__caca,limpo=t=>String(t).replace(/^🤖 _Mensagem automática da malori TCG_\s*/,''),eu=localStorage.malori_caca_eu||'Gabriel';
   resp=!Z||(KD_LIGADO&&!K)?'🤖 A Caça Pokémon não carregou. Tenta de novo em 1 minuto.':'🤖 '+(c.startsWith('/meuspkm')?limpo(/^\S+\s+\S/.test(c)?Z.dexDe(cmd.trim().replace(/^\S+\s+/,''),null,true):Z.textoMeus(eu)):/^\/dex\s+(?!(completo|completa|tudo|todos)$)\S/.test(c)?limpo(Z.dexDe(cmd.trim().replace(/^\S+\s+/,''))):c.startsWith('/dex')?limpo(/\b(completo|completa|tudo|todos)\b/.test(c)?Z.textoDexCompleto(eu):Z.textoDex(eu)):(c.startsWith('/rankpkm')&&K?limpo(K.textoRank())+'\n\n':'')+limpo(Z.textoTop()));}
  else if(/^\/(cmd|comandos)\b/.test(c))resp=N.textoCmdsDe(cmd.trim().replace(/^\S+\s*/,''));
  else resp=N.textoStatus();
  // a resposta passa na frente de todo mundo, mas espera quem está no meio terminar
  const r=await N.com('nucleo',0,()=>N.pv(resp),{esperar:true,timeout:10*60000});
  if(r!==true){N.ev('não consegui responder '+cmd+' ('+r+') · cabeçalho: '+header().split('\n')[0]);
   N.falhas[cmd]=(N.falhas[cmd]||0)+1;if(N.falhas[cmd]<3)localStorage.removeItem('malori_nucleo_cmdult');} // tenta de novo no próximo ciclo
  else delete N.falhas[cmd];
 }catch(e){N.ev('ERRO comando '+cmd+': '+e);}finally{N.cmdRodando=false;}};

// ================= LIGA =================
N.iniciar=async()=>{
 if(typeof document==='undefined')return;
 await wait(()=>document.querySelector('#pane-side'),30*60000);
 N.ev('núcleo v'+N.VER+' carregado');
 setInterval(()=>{try{
  const A=W.__auto,L=W.__leilao;
  if(A){embrulhar(A,'tick','pix');embrulhar(A,'tickDados','pix');embrulhar(A,'tickDados2','pix');}
  if(W.__installResult)embrulhar(ms,'tick','spoiler');
  if(L)embrulhar(L,'tick','leilao');
  if(ms.openChat!==N.abrir)ms.openChat=N.abrir;if(ms.setSearch!==setSearch)ms.setSearch=setSearch;
  if(W.__installResult&&ms.pv!==N.pv)ms.pv=N.pv;
 }catch(e){N.ev('embrulho erro '+e);}},2000);
 setInterval(()=>{N.cmdTick().catch(e=>N.ev('cmd erro '+e));},5000);
 setInterval(()=>{try{N.diag();}catch(e){}},60000);
 const st=()=>{try{vence();jset('malori_nucleo_status',N.status());}catch(e){}};st();setInterval(st,30000);
};
if(!W.__nucleoNoAuto)N.iniciar();
})();
}).call(U,U,U.HTMLInputElement);});
quandoPronto(()=>{
// ======== PARTE: Principal (spoiler + Pix/envio) (v1.6) ========
parte('Principal (spoiler + Pix/envio)',()=>{
(function(window,HTMLInputElement,indexedDB){
// v1.1 (18/11): mensagem automática de Pix/envio só para clientes cadastrados (A.ONLY_CLIENTS=true)
// v1.2 (18/11): mensagens num tom mais solto; pra cliente com cadastro completo, o pedido de envio mostra o endereço salvo pra ele conferir.
// v1.3 (26/11): lista de clientes regerada da aba Clientes em 26/11/2026.
//               Se o cliente mandou 2+ mensagens não lidas e a última não pede nada, o script abre a conversa e lê as não lidas
//               (ex.: "me passa a chave" seguido de "tinha perdido a nossa conversa"). Acha o seu PV mesmo se o nome vier com "(você)".
// v1.3.1 (26/11): depois de ler, volta pro grupo e marca a conversa do cliente como NÃO LIDA (só olha de novo quando chegar mensagem nova).
// v1.4 (26/11): lista de clientes vem da aba "Clientes zap" (baixada pelo script "Lista de clientes", atualiza a cada 1 h, sem recarregar).
//               A lista abaixo fica só de reserva e para o endereço salvo na mensagem de envio (endereço não vai pro CSV público).
// v1.5 (26/11): pedido de envio mostra pro cliente o que está guardado pra ele (coluna Sacolinha da aba Clientes zap); se não tem nada,
//               avisa só o Gabriel no PV. Quando o cliente manda os dados, o script separa nome/CPF/CEP/endereço/envio e manda organizado no PV.
// v1.6 (26/11): os dados de envio também vão pra planilha (aba "Dados recebidos"), pelo form "malori - dados do script".
//               Quem envia é o script de Status (fila localStorage.malori_leilao_fila, linha "Envio;...").
(function(){
if(window.__maloriBoot)return;window.__maloriBoot=true;
// ---- guarda a imagem do spoiler no navegador (IndexedDB "malori") ----
const mdb=()=>new Promise((res,rej)=>{const r=indexedDB.open('malori',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
const kvGet=async k=>{const d=await mdb();return new Promise(res=>{const q=d.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>res(q.result);q.onerror=()=>res(null)})};
const kvSet=async(k,v)=>{const d=await mdb();return new Promise(res=>{const t=d.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=()=>res(true);t.onerror=()=>res(false)})};
window.__maloriKV={get:kvGet,set:kvSet};
const start=async()=>{
 window.__ms=window.__ms||{};
 try{const f=await kvGet('spoiler_img');if(f&&!window.__ms.file){window.__ms.file=f;window.__maloriSavedFile=f;}}catch(e){}
 if(!window.__installResult){
// v3.43: a lista de clientes NÃO fica mais no código (o GitHub é público). Vem da planilha com o seu login do Google (parte "Lista de clientes"). Nunca colocar dado de cliente aqui.
// ===== malori TCG · scripts do WhatsApp Web (instalador) =====
// Logs: localStorage.malori_spoiler_log e localStorage.malori_auto_log
(async()=>{
const ms=window.__ms=window.__ms||{};
ms.sleep=x=>new Promise(r=>setTimeout(r,x));
ms.click=el=>{const r=el.getBoundingClientRect();const o={bubbles:true,cancelable:true,view:window,clientX:r.x+r.width/2,clientY:r.y+r.height/2,button:0};['pointerdown','mousedown','pointerup','mouseup','click'].forEach(t=>el.dispatchEvent(new (t.startsWith('pointer')?PointerEvent:MouseEvent)(t,{...o,pointerId:1,isPrimary:true})));};
ms.header=()=>(document.querySelector('#main header')?.innerText||'').replace(/^\s*\p{L}\s*\n+(?=\s*\S)/u,'');
ms.wait=async(fn,t=10000)=>{const s=Date.now();while(Date.now()-s<t){const v=fn();if(v)return v;await ms.sleep(300);}return null};
ms.setSearch=v=>{const inp=document.querySelector('#side input');if(!inp)return;const set=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;set.call(inp,v);inp.dispatchEvent(new Event('input',{bubbles:true}));};
// v1.3: aceita título igual ou começando com o nome + espaço (ex.: "Gabriel Malanzuk (você)")
ms.titleMatch=(t,title)=>!!t&&(t===title||t.startsWith(title+' '));
ms.openChat=async(title,check)=>{for(let tent=0;tent<3;tent++){if(ms.header().startsWith(check))return true;
 let s=[...document.querySelectorAll('#pane-side span[title]')].find(x=>x.title===title)||[...document.querySelectorAll('#pane-side span[title]')].find(x=>ms.titleMatch(x.title,title));
 if(!s){ms.setSearch(title);s=await ms.wait(()=>[...document.querySelectorAll('#side span[title]')].find(x=>ms.titleMatch(x.title,title)),8000);}
 if(s){ms.click(s.closest('[role=gridcell],[role=listitem],[role=row]')||s);await ms.wait(()=>ms.header().startsWith(check),6000);}
 ms.setSearch('');await ms.sleep(800);if(ms.header().startsWith(check))return true;await ms.sleep(1500);}
 return ms.header().startsWith(check);};
ms.capBox=()=>[...document.querySelectorAll('[contenteditable=true]')].filter(e=>!e.closest('footer')&&!e.closest('#side')&&e.offsetParent).pop();
ms.clearOnce=async()=>{const b=document.querySelector('footer [contenteditable=true]');if(!b)return 0;b.focus();const sel=getSelection();const r=document.createRange();r.selectNodeContents(b);sel.removeAllRanges();sel.addRange(r);b.dispatchEvent(new InputEvent('beforeinput',{inputType:'deleteContentBackward',bubbles:true,cancelable:true}));await ms.sleep(400);return b.innerText.trim().length;};
ms.clearFooter=async()=>{let n=0;for(let i=0;i<6;i++){await ms.sleep(700);n=await ms.clearOnce();if(!n)return 0;}return n;};
if(!window.__oc){window.__oc=HTMLInputElement.prototype.click;HTMLInputElement.prototype.click=function(){if(this.type==='file'&&this.id!=='malori-store'){this.setAttribute('data-claude','fi');if(!this.isConnected){this.style.display='none';document.body.appendChild(this);}return;}return window.__oc.call(this);}}
let st=document.getElementById('malori-store');if(!st){st=document.createElement('input');st.type='file';st.id='malori-store';st.setAttribute('aria-label','MALORI STORE CLAUDE');st.style.display='none';document.body.appendChild(st);}
// ---------- PV do Gabriel ----------
ms.pv=async(txt)=>{const nu=window.__nucleo;if(nu&&nu.pvMod&&await nu.pvMod(txt))return true; // v3.45: aviso no seu chat sem mexer na tela
 try{if(!await ms.openChat('Gabriel Malanzuk','Gabriel Malanzuk'))return false;if(!/\(voc[eê]\)/i.test(ms.header()))return false;const box=document.querySelector('footer [contenteditable=true]');if(box.innerText.trim())return false;box.focus();const dt=new DataTransfer();dt.setData('text/plain',txt);box.dispatchEvent(new ClipboardEvent('paste',{clipboardData:dt,bubbles:true,cancelable:true}));await ms.sleep(700);const s=document.querySelector('footer [aria-label="Enviar"]');(s?.closest('button,[role=button]')||s)?.click();await ms.sleep(1500);await ms.openChat(ms.GROUP,ms.GCHK);return true}catch(e){return false}};
// ================= SPOILER AGENDADO =================
ms.GROUP='Trubby x Malori 🧬';ms.GCHK='Trubby x Malori';
ms.CAP=`👀 *SPOILER · LEILÃO #2 · malori TCG* ⚠️ TESTE

🗓️ Quarta 18/11 às 20h, aqui no grupo
⏳ 24h de leilão (até quinta 19/11 às 20h)

Marca aquele amigo que tá precisando de uma dessas 👀
Quarta, 20h. Não vai dormir no ponto ⏰`;
ms.SLOTS=['2026-11-16T15:00','2026-11-16T19:30','2026-11-17T10:00','2026-11-17T15:00','2026-11-17T19:30','2026-11-18T10:00','2026-11-18T15:00','2026-11-18T18:30'];
ms.KEY='malori_spoiler_log';
ms.log=()=>{try{return JSON.parse(localStorage[ms.KEY]||'{}')}catch(e){return {}}};
ms.save=l=>localStorage[ms.KEY]=JSON.stringify(l);
ms.ev=m=>{const l=ms.log();l.eventos=(l.eventos||[]).slice(-80);l.eventos.push(new Date().toLocaleString('pt-BR')+' · '+m);ms.save(l);};
ms.spRows=()=>[...document.querySelectorAll('#main [role=row]')].filter(r=>r.innerText.includes('SPOILER · LEILÃO #2'));
ms.rowTime=r=>{const p=r.querySelector('[data-pre-plain-text]')?.getAttribute('data-pre-plain-text')||'';const m=p.match(/\[(\d{2}):(\d{2}), (\d{2})\/(\d{2})\/(\d{4})\]/);return m?new Date(`${m[5]}-${m[4]}-${m[3]}T${m[1]}:${m[2]}:00-03:00`).getTime():null};
ms.postedSince=t=>ms.spRows().some(r=>{const x=ms.rowTime(r);return x===null||x>=t});
ms.post=async(dry,slotT)=>{
 if(!ms.file)throw {pre:true,m:'sem imagem carregada'};
 if(!await ms.openChat(ms.GROUP,ms.GCHK))throw {pre:true,m:'nao abriu o grupo'};
 await ms.sleep(1500);
 if(slotT&&ms.postedSince(slotT))return 'ja estava postado';
 const fb=document.querySelector('footer [contenteditable=true]');if(fb&&fb.innerText.trim())throw {pre:true,m:'caixa de mensagem com rascunho'};
 const ids=new Set(ms.spRows().map(r=>r.querySelector('[data-id]')?.getAttribute('data-id')));
 document.querySelectorAll('input[data-claude]').forEach(e=>e.removeAttribute('data-claude'));
 const plus=document.querySelector('footer [aria-label="Anexar"], footer button[title="Anexar"], footer [data-icon="plus-rounded"], footer [data-icon="plus"]');if(!plus)throw {pre:true,m:'sem botao +'};(plus.closest('button,[role=button]')||plus).click();
 const it=await ms.wait(()=>{const a=[...document.querySelectorAll('*')].filter(e=>e.children.length<4&&/^Fotos e vídeos$/.test(e.innerText?.trim()));return a[a.length-1]},5000);if(!it)throw {pre:true,m:'menu sem Fotos e vídeos'};
 (it.closest('li,[role=button],[role=menuitem],button,div[tabindex]')||it).click();
 const fi=await ms.wait(()=>document.querySelector('input[data-claude]'),5000);if(!fi)throw {pre:true,m:'sem input de foto'};
 if(!/image/.test(fi.accept))throw {pre:true,m:'input errado'};
 const dt=new DataTransfer();dt.items.add(ms.file);fi.files=dt.files;fi.dispatchEvent(new Event('change',{bubbles:true}));
 const box=await ms.wait(()=>ms.capBox(),12000);if(!box)throw {pre:true,m:'editor nao abriu'};
 await ms.sleep(800);box.focus();const d2=new DataTransfer();d2.setData('text/plain',ms.CAP);box.dispatchEvent(new ClipboardEvent('paste',{clipboardData:d2,bubbles:true,cancelable:true}));await ms.sleep(800);
 const ps=[...box.children].map(c=>c.textContent);if(ps.length!==ms.CAP.split('\n').length||!ps[0].includes('SPOILER'))throw {pre:true,m:'legenda errada'};
 if(!ms.header().startsWith(ms.GCHK))throw {pre:true,m:'grupo errado'};
 if(dry)return 'dry';
 const send=[...document.querySelectorAll('[aria-label^="Enviar"]')].filter(e=>e.offsetParent&&!e.closest('footer')).pop();if(!send)throw {pre:true,m:'sem botao enviar'};(send.closest('button,[role=button]')||send).click();
 const ok=await ms.wait(()=>ms.spRows().some(r=>!ids.has(r.querySelector('[data-id]')?.getAttribute('data-id'))),120000);
 if(!ok)throw {pre:false,m:'cliquei enviar mas nao vi a mensagem em 2 min'};return 'enviado';};
ms.busy=false;
ms.tick=async()=>{const l=ms.log();l.heartbeat=new Date().toLocaleString('pt-BR');l.slots=l.slots||{};ms.save(l);if(ms.busy)return;
 if(!document.querySelector('#pane-side'))return;
 for(const s of ms.SLOTS){const st=l.slots[s]||{};if(st.ok||st.desistiu)continue;const t=new Date(s+':00-03:00').getTime(),now=Date.now();if(now<t)continue;
  if(now-t>90*60000){st.desistiu=true;l.slots[s]=st;ms.save(l);ms.ev('PULOU '+s+' (90 min sem conseguir)');await ms.pv('⚠️ Spoiler das '+s.slice(11)+' do dia '+s.slice(8,10)+'/11 não saiu em 1h30 de tentativas ('+(st.erro||'passou do horário')+'). Leilão #2 TESTE.');continue;}
  if(st.ultima&&now-st.ultima<120000)continue;
  ms.busy=true;st.tentativas=(st.tentativas||0)+1;st.ultima=now;l.slots[s]=st;ms.save(l);
  try{const r=await ms.post(false,t);st.ok=true;ms.ev(r.toUpperCase()+' '+s);}catch(e){const m=e?.m||String(e);st.erro=m;ms.ev('ERRO '+s+' tentativa '+st.tentativas+': '+m);
   const x=[...document.querySelectorAll('[role=dialog] button')].find(b=>b.innerText.trim()==='Descartar');if(!x){const c=[...document.querySelectorAll('[aria-label="Fechar"]')].filter(e=>e.offsetParent).pop();c?.click();await ms.sleep(800);[...document.querySelectorAll('[role=dialog] button')].find(b=>b.innerText.trim()==='Descartar')?.click();}else x.click();
   await ms.sleep(800);const fb=document.querySelector('footer [contenteditable=true]');if(fb&&fb.innerText.includes('SPOILER · LEILÃO #2'))await ms.clearFooter();
   if(e?.pre===false){st.desistiu=true;await ms.pv('⚠️ Spoiler das '+s.slice(11)+': '+m+'. Confere no grupo Trubby x Malori. Não vou reenviar.');}}
  const l2=ms.log();l2.slots[s]=st;ms.save(l2);ms.busy=false;break;}};
if(ms.timer)clearInterval(ms.timer);ms.timer=setInterval(()=>ms.tick().catch(e=>{ms.busy=false;ms.ev('tick erro '+e)}),30000);
// ================= PIX / ENVIO AUTOMÁTICO =================
const A=window.__auto=window.__auto||{};
A.ONLY_CLIENTS=true; // true = só clientes da aba Clientes com WhatsApp (desde 18/11/2026)
A.CLIENTS={}; // {chave: {n:nome, d:temDadosCompletos, e:endereço pra conferir}} chave = DDD + 8 últimos dígitos
A.key=p=>{let d=String(p||'').replace(/@.*/,'').replace(/\D/g,'');if(!d)return null;if(d.startsWith('1')&&d.length===11)return 'X'+d;if(d.startsWith('55')&&d.length>=12)d=d.slice(2);return d.slice(0,2)+d.slice(-8);};
A.norm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[‎‏‪-‮]/g,'');
A.cleanT=s=>(s||'').normalize('NFC').replace(/[‎‏‪-‮]/g,'').replace(/\s+/g,' ').trim();
const idb=n=>new Promise((res,rej)=>{const r=indexedDB.open(n);r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
const db=await idb('model-storage');
const all=(s,f)=>new Promise(res=>{const a=[];const c=db.transaction(s,'readonly').objectStore(s).openCursor();c.onsuccess=e=>{const cur=e.target.result;if(cur){const v=f(cur.value);if(v)a.push(v);cur.continue()}else res(a)}});
A.titleKey={};A.titleKeyC={};
for(const [n,p] of await all('contact',v=>v.name&&(v.phoneNumber||String(v.id).endsWith('@c.us'))?[v.name,v.phoneNumber||v.id]:null)){const k=A.key(p);if(k){A.titleKey[n]=k;A.titleKeyC[A.cleanT(n)]=k;}}
// v1.4: junta a lista da aba "Clientes zap" (localStorage.malori_clientes_zap) com os endereços da aba Clientes (localStorage.malori_clientes_end, v3.43)
A.BASE={};
A.keySheet=p=>{const t=String(p||'').trim();const d=t.replace(/\D/g,'');if(!d)return null;if(t.startsWith('+1'))return 'X'+d;let x=d;if(x.startsWith('55')&&x.length>=12)x=x.slice(2);return x.slice(0,2)+x.slice(-8);};
A.mergeClients=()=>{try{const z=JSON.parse(localStorage.malori_clientes_zap||'null');if(!z||!Array.isArray(z.itens)||!z.itens.length)return 0;
 try{A.BASE=(JSON.parse(localStorage.malori_clientes_end||'null')||{}).c||{};}catch(e){A.BASE={}}
 const C={};for(const it of z.itens){const k=A.keySheet(it.w);if(!k)continue;const b=A.BASE[k]||{};const d=/^s/.test(it.d||'');
  const sc=(it.s||'').split('|').map(x=>x.trim()).filter(Boolean);
  if(C[k]){C[k].n+=' / '+it.n;C[k].s=(C[k].s||[]).concat(sc);}else C[k]={n:it.n,d:d&&!!b.e,e:d?b.e:undefined,s:sc,temLista:true};}
 try{const nv=JSON.parse(localStorage.malori_clientes_novos||'{}');for(const k in nv){if(C[k]||Date.now()-nv[k].ts>3*864e5)continue;C[k]={n:nv[k].n,d:false,s:[]};}}catch(e){} // v3.29
 A.CLIENTS=C;A.listaTs=z.ts;return Object.keys(C).length;}catch(e){return 0}};
A.mergeClients();setInterval(A.mergeClients,10*60*1000);
A.groupSubjects=new Set(await all('group-metadata',v=>v.subject?A.cleanT(v.subject):null));
A.isGroupRow=(r,title)=>A.groupSubjects.has(A.cleanT(title))||/ic-group|default-group|community/.test(r.innerHTML.slice(0,4000))||r.innerText.includes('ic-group');
A.RX_PIX=/\b(pix|chave)\b/;
A.RX_PIX_ASK=/(mand|envi|pass|qual|cade|pode|poderia|me ve|me da|\bda (a|o|ai|a chave)\b|quero|fala|favor|\?|chave|segue|bora|vou|joga|cola|solta|libera|ai)/;
A.RX_PAGAR=/((quero|vou|deixa eu|deixa|posso|preciso|consigo|ja quero|bora|pode|ja vou|to querendo|queria|gostaria de)\s.{0,15}\b(pagar|acertar|quitar|transferir|fazer o pagamento)\b)|\bcomo (eu )?(pago|faco (pra|para) pagar|que pago|e o pagamento|vai ser o pagamento)\b|\bonde (eu )?pago\b|\b(me cobra|pode cobrar|cobra ai|manda a cobranca|dados (de|do|pra|para) (pagamento|pagar)|forma de pagamento|pagamento como)\b|\bja (posso|pode) pagar\b/;
A.RX_PIX_NO=/(ja (te )?(mandei|enviei|fiz|paguei|transferi|pago)|\bpaguei\b|comprovante|fiz o pix|segue o (pix|comprovante|pagamento)|\bta pago\b|\besta pago\b|caiu\b|recebeu|cartao|parcel|credito|debito|link de pagamento|boleto)/;
A.RX_ENV=/((pode|podem|poderia|quero|queria|gostaria|consegue|da pra|ja pode|pode ja|bora|vamos|ja quero|quando)\s.{0,25}\b(enviar|envia|envie|envio|mandar|manda|mande|despachar|despacha|postar|posta|receber|fechar o envio|tirar da sacolinha)\b(?!.*\b(foto|fotos|video|print|audio|link|valor do|preco|lista|pix|chave)\b))|\b(manda|mande|envia|envie|despacha|posta) (pra|para) (mim|minha casa|casa)\b|\b(manda|envia|envie|mande) (as cartas|o pedido|minhas coisas|tudo|minha sacolinha|a sacolinha|meu pedido)\b|\bquero (o |fazer o )?envio\b|\bpode (ja )?enviar\b|\b(qual|quanto|quanto fica|quanto da|calcula|faz|faca|cota|me passa) (o )?frete\b|\bfrete (pra|para|ate)\b|\bvalor do frete\b|\b(manda|envia) (pelos?|pela) (correios|sedex|pac|loggi|uber)\b|\bsacolinha\b.{0,20}\b(envia|manda|enviar|mandar|despacha)\b|\b(envia|manda|enviar|mandar) .{0,10}sacolinha\b/;
A.classify=t=>{const n=A.norm(t).replace(/\s+/g,' ').trim();if(A.RX_PIX_NO.test(n))return A.RX_ENV.test(n)?'envio':null; /* v3.04: "paguei o pix, pode enviar" = envio */
 if(A.RX_PIX.test(n)&&(A.RX_PIX_ASK.test(n)||n.split(' ').length<=3))return 'pix';
 if(A.RX_PAGAR.test(n))return 'pix';
 if(!A.RX_PIX.test(n)&&A.RX_ENV.test(n))return 'envio';return null;};
A.MSG_PIX=`🤖 _Mensagem automática da malori TCG_

Bora! 💳 A chave *Pix (CNPJ)* vai na mensagem de baixo, sozinha, pra copiar fácil 👇

Assim que pagar, manda o comprovante aqui 🙏`;A.PIX_KEY='62155261000138'; // v2.97: chave sempre em mensagem separada
// {END} = endereço salvo do cliente (nome, endereço, cidade/UF e CEP), pra ele conferir
A.MSG_ENV_OK=`🤖 _Mensagem automática da malori TCG_

Bora enviar! 📦 Seus dados já tão salvos aqui ✅
Só confirma pra mim:
1️⃣ O endereço continua o mesmo?
📍 {END}
2️⃣ Qual envio você prefere? (Correios: Mini Envios, PAC ou SEDEX · ou Uber/retirada)

Aí já te passo o valor do frete 😉`;
A.MSG_ENV_NEW=`🤖 _Mensagem automática da malori TCG_

Bora enviar! 📦 Me manda esses dados:
👤 Nome completo
🪪 CPF
📮 CEP
🏠 Endereço completo (rua, número, complemento, bairro, cidade/UF)
🚚 Qual envio prefere (Correios: Mini Envios, PAC ou SEDEX · ou Uber/retirada)

Com isso já te passo o frete 😉`;
A.msgEnvOk=c=>A.MSG_ENV_OK.replace('{END}',c.e||'');
// v1.5: lista do que está guardado pro cliente, colada depois da 1ª linha ("Bora enviar! 📦 ...")
A.txtSacolinha=c=>(c&&c.s&&c.s.length)?'🛍️ *Guardado pra você:*\n'+c.s.map(x=>'• '+x).join('\n'):'';
A.comSacolinha=(txt,c)=>{const l=A.txtSacolinha(c);if(!l)return txt;const i=txt.indexOf('Bora enviar');return txt.slice(0,i)+l+'\n\n'+txt.slice(i);};
A.isEnvOk=txt=>txt.includes('Seus dados já tão salvos aqui');A.isEnvNew=txt=>txt.includes('Me manda esses dados:');
A.KEY='malori_auto_log';A.log=()=>{try{return JSON.parse(localStorage[A.KEY]||'{}')}catch(e){return {}}};A.save=l=>localStorage[A.KEY]=JSON.stringify(l);
A.ev=m=>{const l=A.log();l.eventos=(l.eventos||[]).slice(-80);l.eventos.push(new Date().toLocaleString('pt-BR')+' · '+m);A.save(l);};
// v1.3: olha as últimas 15 linhas (antes 8)
A.lastIncoming=()=>[...document.querySelectorAll('#main [role=row]')].slice(-15).map(r=>{const p=r.querySelector('[data-pre-plain-text]')?.getAttribute('data-pre-plain-text')||'';const mine=p.includes('] Gabriel:')||[...r.querySelectorAll('[aria-label]')].some(e=>/^\s*(Você:|Enviada|Entregue|Lida|Pendente)\s*$/.test(e.getAttribute('aria-label')));const txt=[...r.querySelectorAll('span.selectable-text, [data-pre-plain-text] span')].map(s=>s.innerText).join(' ')||r.innerText;return {mine,p,txt};});
A.recentMine=(needle,mins)=>{const now=Date.now();return [...document.querySelectorAll('#main [role=row]')].some(r=>{const p=r.querySelector('[data-pre-plain-text]')?.getAttribute('data-pre-plain-text')||'';if(!p.includes('] Gabriel:')||!A.norm(r.innerText).includes(needle))return false;const t=ms.rowTime(r);return t&&now-t<mins*60000;});};
A.send=async(title,txt)=>{const box=document.querySelector('footer [contenteditable=true]');if(!box||box.innerText.trim())throw 'rascunho';if(!ms.header().split('\n').some(l=>l.trim()===title.trim()))throw 'chat errado';
 box.focus();const dt=new DataTransfer();dt.setData('text/plain',txt);box.dispatchEvent(new ClipboardEvent('paste',{clipboardData:dt,bubbles:true,cancelable:true}));await ms.sleep(800);
 if([...box.children].length!==txt.split('\n').length){await ms.clearFooter();throw 'colagem'}
 const b=document.querySelector('footer [aria-label="Enviar"]');(b.closest('button,[role=button]')||b).click();
 const marca=A.norm(txt.replace(/[*_]/g,'').split('\n').filter(Boolean).pop()).slice(0,20);
 const ok=await ms.wait(()=>{const x=[...document.querySelectorAll('#main [role=row]')].pop();return x&&A.norm(x.innerText).includes(marca)},10000);if(!ok)throw 'nao confirmou';};
// tipo: 'pix' | 'envio' | '?' (v1.3: '?' = a última não pede nada, procura nas n mensagens não lidas)
A.handle=async(title,k,tipo,n)=>{
 const s=[...document.querySelectorAll('#pane-side span[title]')].find(x=>x.getAttribute('title')===title);if(!s)return 'sumiu';
 ms.click(s.closest('[role=gridcell],[role=listitem],[role=row]')||s);await ms.sleep(2500);
 if(!ms.header().split('\n').some(l=>l.trim()===title.trim()))return 'nao abriu';
 if(document.querySelector('#main header [aria-label="Dados do grupo"]')||/\(voc[eê]\)/i.test(ms.header()))return 'grupo ou proprio chat';
 const inc=A.lastIncoming();const lastMine=inc.map(x=>x.mine).lastIndexOf(true);let after=inc.slice(lastMine+1).filter(x=>!x.mine);
 if(n>0)after=after.slice(-Math.max(n,1));
 const hit=after.slice().reverse().find(x=>tipo==='?'?!!A.classify(x.txt):A.classify(x.txt)===tipo);if(!hit)return 'sem pedido confirmado';
 if(tipo==='?')tipo=A.classify(hit.txt);
 if(tipo==='pix'&&A.recentMine('62155261000138',30))return 'chave ja enviada <30min';
 if(tipo==='envio'&&(A.recentMine('cpf',30)||A.recentMine('endereco',30)))return 'dados ja pedidos <30min';
 const c=(k&&A.CLIENTS[k])||{n:'não cadastrado',d:false};const comEnd=!!(c.d&&c.e);
 if(tipo==='guardado'){ // v3.07
  if(A.recentMine('guardado com a gente',30))return 'lista ja enviada <30min';
  const Lz=window.__leilao;if(!Lz||!Lz.guardadoTexto)return 'modulo de etiqueta nao carregou';
  const ap=(k&&A.CLIENTS[k])?String(c.n).split(' / ')[0].trim():'';let g=null,falhou='';if(ap){try{g=await Lz.guardadoTexto(ap,c.s);}catch(e){falhou=String(e);A.ev('guardado erro '+e);}}
  if(!g||!g.itens.length){await ms.pv('🤖 Auto: *'+title+'* perguntou o que tem guardado ("'+hit.txt.slice(0,100)+'"), mas '+(falhou?falhou:ap?'não achei nada guardado no nome de '+ap+' na planilha':'ele não está na aba Clientes')+'. Não respondi.\nSe tiver algo, lança na planilha e manda /guardado '+(ap||'apelido'));return 'nada guardado';}
  await A.send(title,g.txt);A.ev('ENVIADO guardado → '+title+' ('+ap+')');
  await ms.pv('🤖 Auto: mandei pra *'+title+'* ('+ap+') o que tem guardado:\n'+g.itens.map(x=>'• '+x).join('\n')+(g.total?'\nTotal: R$ '+g.total.toFixed(2).replace('.',','):'')+'\nEscreveu: "'+hit.txt.slice(0,120)+'"');
  return 'enviado';}
 if(tipo==='envio'&&comEnd&&localStorage.malori_sf_token&&window.__leilao&&window.__leilao.sfCotarTexto){const cep=A.achaCep(c.e);if(cep){const t=await window.__leilao.sfCotarTexto(cep,c.n||title,title,{end:c.e,guardado:c.s});if(t&&/etiqueta ok/.test(t)){await ms.pv('📦 *'+title+'* ('+(c.n||'?')+') pediu envio: "'+hit.txt.slice(0,80)+'"\n\n'+t);A.ev('COTAÇÃO no PV (envio) → '+title);return 'cotação no seu PV (esperando /etiqueta ok)';}}} // v3.03: uma mensagem só, depois do seu ok
 let txt=tipo==='pix'?A.MSG_PIX:(comEnd?A.msgEnvOk(c):A.MSG_ENV_NEW);
 const temLista=!!c.temLista,sac=(c.s||[]);
 if(tipo==='envio')txt=A.comSacolinha(txt,c);
 await A.send(title,txt);if(tipo==='pix'){await ms.sleep(1200);try{await A.send(title,A.PIX_KEY);}catch(e){A.ev('chave Pix separada falhou: '+e);}}
 A.ev('ENVIADO '+tipo+' → '+title+' ('+c.n+') · pediu: '+hit.txt.slice(0,60));
 if(tipo==='envio'&&comEnd){try{const Lz=window.__leilao,cep=A.achaCep(c.e);if(Lz&&Lz.sfCotarTexto&&cep){const t=await Lz.sfCotarTexto(cep,c.n||title,title);if(t)await ms.pv(t);}}catch(e){A.ev('cotação falhou: '+e);}} // v2.98
 const sacNota=tipo!=='envio'?'':(!temLista?'\n(lista da planilha ainda não carregou, não sei o que tem guardado)':sac.length?'\n🛍️ Guardado: '+sac.join(' | '):'\n⚠️ *Não tem nada guardado pra '+c.n+'* na planilha (sacolinha/separado). Confere se falta lançar a venda.');
 await ms.pv('🤖 Auto: mandei '+(tipo==='pix'?'a chave Pix':(comEnd?'o pedido de confirmação de envio (com o endereço salvo)':'o pedido de dados de envio'))+' pra *'+title+'* ('+c.n+').\nEscreveu: "'+hit.txt.slice(0,120)+'"'+sacNota);
 return 'enviado';};
// v1.3.1: depois que o script abre e lê uma conversa não lida, volta pro grupo e marca a conversa como não lida de novo
A.markUnread=async title=>{try{
 if(ms.header().split('\n').some(l=>l.trim()===title.trim()))return 'ainda aberta';
 const s=[...document.querySelectorAll('#pane-side span[title]')].find(x=>x.getAttribute('title')===title);if(!s)return 'sumiu da lista';
 const row=s.closest('[role=row],[role=listitem]')||s;
 const already=[...row.querySelectorAll('[aria-label]')].some(a=>/n[aã]o lida/i.test(a.getAttribute('aria-label')));if(already)return 'ja estava';
 const find=()=>[...document.querySelectorAll('[role=application] [role=button],[role=application] li,ul li,[role=menuitem],[role=button]')].find(e=>e.offsetParent&&/^marcar como n[aã]o lida$/i.test((e.innerText||'').trim()));
 const r=(s.closest('[role=gridcell]')||row).getBoundingClientRect();
 (s.closest('[role=gridcell]')||row).dispatchEvent(new MouseEvent('contextmenu',{bubbles:true,cancelable:true,view:window,button:2,clientX:r.x+r.width/2,clientY:r.y+r.height/2}));
 let it=await ms.wait(find,2500);
 if(!it){ // plano B: setinha do menu da conversa (aparece no hover)
  row.dispatchEvent(new MouseEvent('mouseover',{bubbles:true}));await ms.sleep(400);
  const arrow=row.querySelector('[aria-label="Abrir menu da conversa"],[data-icon="down"],[data-icon="ic-chevron-down-menu"],[data-icon="chevron-down"]');
  if(arrow){ms.click(arrow.closest('button,[role=button]')||arrow);it=await ms.wait(find,2500);}}
 if(!it){document.body.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));return 'menu sem opcao';}
 ms.click(it);await ms.sleep(600);return 'ok';}catch(e){return 'erro '+e;}};
A.marcadas=()=>{try{return JSON.parse(localStorage.malori_auto_naolidas||'{}')}catch(e){return {}}};
A.jaMarcada=(title,prev)=>A.marcadas()[title]===prev;
A.lembraMarcada=(title,prev)=>{const m=A.marcadas();m[title]=prev;const k=Object.keys(m);if(k.length>200)delete m[k[0]];localStorage.malori_auto_naolidas=JSON.stringify(m);};
// v2.95 (10/12): quem está no grupo MALORI TCG (ex.: arrematou no leilão) também recebe resposta automática de Pix/envio, mesmo sem cadastro na aba Clientes. Quem não é cliente nem está no grupo continua sendo ignorado.
A.membroCache=A.membroCache||new Map();
A.membroLoja=title=>{const h=A.membroCache.get(title);if(h&&Date.now()-h.ts<10*60000)return h.ok;let ok=false;
 try{const rq=window.require||require,C=rq('WAWebCollections'),cs=C.Chat.getModelsArray();const ch=cs.find(c=>!(c.id&&c.id.server==='g.us')&&String(c.formattedTitle||'').trim()===String(title).trim());
  const g=cs.find(c=>c.id&&c.id.server==='g.us'&&/^MALORI TCG$/i.test(String(c.formattedTitle||'').trim()));const P=g&&g.groupMetadata&&g.groupMetadata.participants;
  ok=!!(ch&&P&&(P.get?P.get(ch.id):null));}catch(e){}
 A.membroCache.set(title,{ok,ts:Date.now()});return ok;};
A.seen=A.seen||new Set();
A.unreadN=r=>{const b=[...r.querySelectorAll('[aria-label]')].find(a=>/mensage(m|ns) não lida/.test(a.getAttribute('aria-label')));if(!b)return 0;const m=(b.getAttribute('aria-label')||'').match(/\d+/)||(b.innerText||'').match(/\d+/);return m?parseInt(m[0]):1;};
A.tick=async()=>{const l=A.log();l.heartbeat=new Date().toLocaleString('pt-BR');A.save(l);if(ms.busy||!document.querySelector('#pane-side'))return;
 for(const r of [...document.querySelectorAll('#pane-side [role=row]')]){const ts=[...r.querySelectorAll('span[title]')].map(s=>s.getAttribute('title'));const title=ts[0];if(!title)continue;
  const n=A.unreadN(r);if(!n)continue;
  if(/^Gabriel Malanzuk/.test(title)||A.isGroupRow(r,title))continue;
  const k=A.titleKey[title]||A.titleKeyC[A.cleanT(title)]||(/^\+?\d[\d\s()-]{8,}$/.test(title)?A.key(title):null);
  if(A.ONLY_CLIENTS&&(!k||!A.CLIENTS[k])&&!A.membroLoja(title))continue;
  const prev=(ts[1]||'').replace(/[‎‏‪-‮]/g,'');if(/^~?[^:]{1,40}: /.test(prev)&&!k)continue;
  if(window.__guarda&&window.__guarda.espera&&window.__guarda.espera(title))continue; // v3.88: está contando o motivo de um /rocket (pode citar pix, envio...)
  if(A.jaMarcada(title,prev))continue; // já li e marquei como não lida; só volta a olhar se chegar mensagem nova
  let tipo=A.classify(prev);
  if(!tipo&&n>=2)tipo='?'; // v1.3: a última não pede nada, mas tem outras não lidas antes
  if(!tipo)continue;
  const sig=title+'|'+prev+'|'+n;if(A.seen.has(sig))continue;A.seen.add(sig);
  ms.busy=true;let res;try{res=await A.handle(title,k,tipo,n);}catch(e){res='erro '+e;}
  if(res!=='enviado')A.ev(tipo+' '+title+': '+res);
  try{await ms.openChat(ms.GROUP,ms.GCHK);}catch(e){}
  if(res!=='sumiu'){const u=await A.markUnread(title);if(u!=='ok')A.ev('nao lida '+title+': '+u);A.lembraMarcada(title,prev);}
  ms.busy=false;break;}};
if(A.timer)clearInterval(A.timer);A.timer=setInterval(()=>A.tick().catch(e=>{ms.busy=false;A.ev('tick erro '+e)}),20000);
ms.ev('instalador rodou');A.ev('instalador rodou v1.4 ('+Object.keys(A.CLIENTS).length+' clientes'+(A.listaTs?', lista da planilha de '+new Date(A.listaTs).toLocaleString('pt-BR'):', lista da planilha ainda não baixou')+')');
window.__installResult={spoiler:!!ms.timer,auto:!!A.timer,clientes:Object.keys(A.CLIENTS).length,contatos:Object.keys(A.titleKey).length};
})();
// ===== Módulo de dados de envio (resposta automática + pendentes de frete) =====
(async()=>{await new Promise(r=>{const i=setInterval(()=>{if(window.__installResult){clearInterval(i);r()}},300)});
const ms=window.__ms,A=window.__auto;
A.MSG_ACK=`🤖 _Mensagem automática da malori TCG_

Recebi seus dados, valeu! 📦
Já já te mando as opções e o valor do frete 😉`;
A.RX_DADOS=/(\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b)|(\b\d{2}\.?\d{3}-?\d{3}\b)|\b(rua|avenida|av\.|travessa|estrada|alameda|rodovia|bairro|apto|apartamento|casa \d|n[º°o]\s?\d)/i;
A.RX_CONF=/\b(sim|isso|mesmo|mesma|continua|pode ser|correios|pac|sedex|loggi|uber|retir|tanto faz|o mais barato|qualquer)\b/;
A.pend=()=>A.log().pendentes||{};
// v1.5: separa os dados que o cliente mandou (pode vir em várias mensagens)
// v3.44: CEP com ponto ("76.387-050") também vale; devolve sempre 00000-000
A.achaCep=s=>{const m=String(s||'').match(/\b(\d{2})\.?(\d{3})-?(\d{3})\b/);return m?m[1]+m[2]+'-'+m[3]:'';};
// v3.44: celular de 11 dígitos não é CPF. Ganha o que fecha a conta, tem pontuação ou vem depois de "CPF"
A.cpfFecha=c=>{const d=String(c).replace(/\D/g,'');if(d.length!==11||/^(\d)\1+$/.test(d))return false;const dv=n=>{let s=0;for(let i=0;i<n;i++)s+=+d[i]*(n+1-i);return s*10%11%10;};return dv(9)===+d[9]&&dv(10)===+d[10];};
A.achaCpf=t=>{let melhor='',nota=-1;for(const m of String(t||'').matchAll(/\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/g)){
 const claro=/\D/.test(m[0])||/cpf\W*$/i.test(t.slice(0,m.index)),fone=/^[1-9][1-9]9\d{8}$/.test(m[0]),n=(A.cpfFecha(m[0])?4:0)+(claro?2:0)-(fone&&!claro?3:0);if(n>nota){nota=n;melhor=m[0];}}return melhor;};
A.parseDados=t=>{const L=t.split(/\n| \| /).map(x=>x.replace(/^[\s•*_\-–👤🪪📮🏠🚚📍]+/u,'').trim()).filter(Boolean);const o={};
 const tira=(x,re)=>x.replace(re,'').replace(/^[:\-–\s]+/,'').trim();
 const cpf=A.achaCpf(t);if(cpf)o.cpf=cpf;
 const cep=t.replace(cpf||'#','').match(/\b\d{2}\.?\d{3}-?\d{3}\b/);if(cep)o.cep=cep[0];
 const env=A.norm(t).match(/\b(sedex|pac|loggi|uber|retirada|retirar|retiro|em maos|correios|mais barato)\b/);if(env)o.envio=env[1];
 const end=[];for(const l0 of L){const l=l0,n=A.norm(l);
  if(/^nome\b/.test(n)){o.nome=tira(l,/^nome( completo)?/i);continue;}
  if(/^(cpf|cep)\b/.test(n)&&!/\b(rua|av|avenida)\b/.test(n))continue;
  if(/^(envio|frete|entrega)\b/.test(n))continue;
  if(/\b(rua|r\.|avenida|av\.?|travessa|tv\.|estrada|alameda|rodovia|praca|quadra|qd|bairro|apto|apartamento|bloco|casa|condominio|numero|n[º°o]|cidade|complemento)\b/.test(n)||/^endereco/.test(n)||/\/[a-z]{2}\b/.test(n)){end.push(tira(l,/^endere[cç]o( completo)?/i));continue;}
  if(!o.nome&&!/\d/.test(l)&&l.split(/\s+/).length>=2&&l.length<=60&&!/\b(sim|isso|oi|ola|bom dia|boa tarde|boa noite|obrigad|valeu|pode|quero|segue)\b/.test(n))o.nome=l;}
 if(end.length)o.endereco=end.join(', ');return o;};
// v1.6: formata CPF/CEP e põe na fila que o script de Status manda pro form (mesma fila/form do leilão)
A.FORM={url:'https://docs.google.com/forms/d/e/1FAIpQLSfom2laoQvcuoEg1mgU9VyqoWVUuC3BFso2zn18QOVZuCAncw/formResponse',entry:'entry.881405093'};
try{if(!localStorage.malori_leilao_form)localStorage.malori_leilao_form=JSON.stringify(A.FORM);}catch(e){}
A.fmtCpf=x=>{const d=String(x||'').replace(/\D/g,'');return d.length===11?d.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/,'$1.$2.$3-$4'):(x||'');};
A.fmtCep=x=>{const d=String(x||'').replace(/\D/g,'');return d.length===8?d.replace(/(\d{5})(\d{3})/,'$1-$2'):(x||'');};
A.filaPlanilha=(cli,title,o,sac,orig)=>{try{const f=JSON.parse(localStorage.malori_leilao_fila||'[]');
 const c=v=>String(v||'').replace(/[|\n]+/g,' / ').trim();
 f.push({ts:Date.now(),txt:'Envio;'+[cli,title,o.nome,A.fmtCpf(o.cpf),A.fmtCep(o.cep),o.endereco,o.envio,sac,orig].map(c).join('|')});
 localStorage.malori_leilao_fila=JSON.stringify(f);return true;}catch(e){return false}};
A.fmtDados=o=>['👤 '+(o.nome||'—'),'🪪 '+(o.cpf||'—'),'📮 '+(o.cep||'—'),'🏠 '+(o.endereco||'—'),'🚚 '+(o.envio||'—')].join('\n');
A.savePend=p=>{const l=A.log();l.pendentes=p;A.save(l);};
A.markAsked=(title,k,temDados)=>{const p=A.pend();p[title]={k:k||null,pedido:Date.now(),temDados:!!temDados,status:'aguardando dados'};A.savePend(p);};
const _send=A.send;
A.send=async(title,txt)=>{await _send(title,txt);if(A.isEnvOk(txt)||A.isEnvNew(txt)){const k=A.titleKey[title]||A.titleKeyC[A.cleanT(title)]||null;A.markAsked(title,k,A.isEnvOk(txt));}};
A.handleDados=async(title)=>{const s=[...document.querySelectorAll('#pane-side span[title]')].find(x=>x.getAttribute('title')===title);if(!s)return 'sumiu';
 ms.click(s.closest('[role=gridcell],[role=listitem],[role=row]')||s);await ms.sleep(2500);
 if(!ms.header().split('\n').some(l=>l.trim()===title.trim()))return 'nao abriu';
 if(document.querySelector('#main header [aria-label="Dados do grupo"]')||/\(voc[eê]\)/i.test(ms.header()))return 'grupo ou proprio chat';
 const inc=A.lastIncoming();const lastMine=inc.map(x=>x.mine).lastIndexOf(true);const after=inc.slice(lastMine+1).filter(x=>!x.mine);
 const p=A.pend()[title];const txt=after.map(x=>x.txt).join(' | ');
 const ok=after.some(x=>A.RX_DADOS.test(x.txt))||(p.temDados&&after.some(x=>A.RX_CONF.test(A.norm(x.txt))));
 if(!ok)return 'resposta sem dados';
 await _send(title,A.MSG_ACK);
 const c=(p.k&&A.CLIENTS[p.k])||{};const temNovos=after.some(x=>A.RX_DADOS.test(x.txt));
 const dados=temNovos?A.parseDados(after.map(x=>x.txt).join('\n')):{nome:'(mesmo endereço salvo)',endereco:(c.e||'').replace(/\n/g,', '),envio:(A.norm(txt).match(/\b(sedex|pac|loggi|uber|retirada|retirar|correios|mais barato)\b/)||[])[1]};
 const pp=A.pend();pp[title].status='dados recebidos';pp[title].recebido=Date.now();pp[title].dados=dados;A.savePend(pp);
 A.ev('DADOS recebidos de '+title+' → respondi e deixei pendente pra cotar frete');
 A.filaPlanilha(c.n||'',title,dados,(c.s||[]).join(' / '),txt.slice(0,400));
 const sac=c.temLista?(c.s&&c.s.length?'\n\n🛍️ Guardado: '+c.s.join(' | '):'\n\n⚠️ Não tem nada guardado pra ele na planilha.'):'';
 await ms.pv('📦 Auto: *'+title+'*'+(c.n?' ('+c.n+')':'')+' mandou os dados de envio. Respondi que já já passo o frete.\n\n'+A.fmtDados(dados)+sac+'\n\nTexto original: "'+txt.slice(0,300)+'"\n📊 Vai pra aba Dados recebidos da planilha.');
 try{const Lz=window.__leilao,novoSemCep=temNovos&&!!dados.endereco&&!A.achaCep(dados.cep)&&!A.achaCep(dados.endereco),cep=A.achaCep(dados.cep)||A.achaCep(dados.endereco)||(novoSemCep?'':A.achaCep(c.e));if(novoSemCep)await ms.pv('💰 Frete: *'+title+'* mandou endereço sem CEP, então não cotei (o CEP antigo podia ser de outro lugar). Pede o CEP e manda /frete.');if(Lz&&Lz.sfCotarTexto&&cep){const t=await Lz.sfCotarTexto(cep,c.n||title,title);if(t)await ms.pv(t);}}catch(e){A.ev('cotação falhou: '+e);}
 return 'ack';};
A.tickDados=async()=>{if(ms.busy||!document.querySelector('#pane-side'))return;const p=A.pend();
 for(const r of [...document.querySelectorAll('#pane-side [role=row]')]){const title=r.querySelector('span[title]')?.getAttribute('title');if(!title||!p[title]||p[title].status!=='aguardando dados')continue;
  if(Date.now()-p[title].pedido>48*3600000)continue;
  const unread=[...r.querySelectorAll('[aria-label]')].some(a=>/mensage(m|ns) não lida/.test(a.getAttribute('aria-label')));if(!unread)continue;
  const prev=(r.querySelectorAll('span[title]')[1]?.getAttribute('title')||'');if(A.jaMarcada(title,prev.replace(/[\u200e\u200f\u202a-\u202e]/g,'')))continue;const sig='D|'+title+'|'+prev;if(A.seen.has(sig))continue;A.seen.add(sig);
  ms.busy=true;let res;try{res=await A.handleDados(title);}catch(e){res='erro '+e;}if(res!=='ack')A.ev('dados '+title+': '+res);
  try{await ms.openChat(ms.GROUP,ms.GCHK);}catch(e){}
  if(res!=='sumiu'){const u=await A.markUnread(title);if(u!=='ok')A.ev('nao lida '+title+': '+u);A.lembraMarcada(title,prev.replace(/[\u200e\u200f\u202a-\u202e]/g,''));}
  ms.busy=false;break;}};
A.timerD&&clearInterval(A.timerD);A.timerD=setInterval(()=>A.tickDados().catch(e=>{ms.busy=false;A.ev('tickDados erro '+e)}),20000);
A.ev('modulo de dados de envio instalado');window.__installResult.dados=true;
})();
// ===== Ajustes de reconhecimento (17/11 00:20) =====
(async()=>{await new Promise(r=>{const i=setInterval(()=>{if(window.__installResult&&window.__auto?.RX_PIX_NO){clearInterval(i);r()}},300)});const A=window.__auto;
A.RX_PIX_NO=new RegExp(A.RX_PIX_NO.source.slice(0,-1)+'|\\bmeu pix\\b|\\bminha chave\\b|\\bte passar (o |é |e )?meu)');
A.RX_ENV=new RegExp(A.RX_ENV.source+'|\\b(manda|mande|passa|passe|me passa|me fala|fala|e o|cade o|qual e o|quanto e o) (o )?frete\\b'); A.RX_ENV=new RegExp(A.RX_ENV.source+'|\\b(faz|faca|fazer|pode fazer|pode faze|bora fazer|vamos fazer|quero fazer|ja faz|da pra fazer|consegue fazer) (o |um |meu )?envio\\b|^\\s*(o )?(envio|enviar|envia|envia ai|manda ai|pode mandar|pode enviar|despacha|bora enviar|bora mandar)[\\s!.?]*$|\\b(e o|cade o|como fica o|como faz o|e sobre o) envio\\b'); // v3.02: "Envio", "Faz envio" (Ney 10/12)
A.RX_ENV=new RegExp(A.RX_ENV.source+'|'+"\\b(quero|queria|gostaria de|preciso|vou querer|bora) (receber|que (envie|mande|envia|manda|despache|poste))\\b|\\b(como|quando) (eu )?(recebo|faco pra receber|faz pra receber|vai ser o envio|fica o envio)\\b|\\b(me envia|me envie|me manda|me mande) (as cartas|o pedido|minhas coisas|tudo|o que ta guardado|o que esta guardado|o box|os boosters|minha compra)\\b|\\b(manda|envia|mande|envie) (as minhas|o que ta guardado|o que esta guardado|minha compra|meus itens|minhas cartas)\\b|\\b(pode|consegue|da pra|ja pode|ja da pra) (postar|despachar|entregar|mandar pelos correios|enviar pelos correios|mandar pra mim|enviar pra mim)\\b|\\b(fecha|fechar|fechamos|vamos fechar|bora fechar) (o|meu)? ?(envio|pacote|frete)\\b|\\b(quanto|qual o valor|qual valor|quanto custa|quanto sai|quanto fica|quanto da|quanto vai ficar|quanto ficaria) (pra|para) (mandar|enviar|postar|despachar|entregar)\\b|\\b(quanto custa|preco|pre\u00e7o|custo|valor) (o|do|de|pro) (frete|envio|sedex|pac)\\b|\\b(frete|envio) (pro|pra|para o|para) (meu )?(cep|endereco|cidade|estado|casa)\\b|\\bcalcula(r)? (o )?(frete|envio)\\b|\\b(cota|cotar|cotacao|orcamento) (do |de )?(frete|envio)\\b|^\\s*(e )?(o )?(frete|envio)\\s*\\??\\s*$|\\b(e|cade|como fica|como faz|e sobre) o frete\\b|\\b(tira|tirar|libera|liberar) (da|minha) sacolinha\\b|\\bpode (mandar|enviar|despachar|postar) (tudo|o pacote|o que tem|as cartas)\\b"); A.RX_PAGAR=new RegExp(A.RX_PAGAR.source+'|'+"\\b(quanto (eu )?te devo|quanto (que )?(deu|ficou|fica|da) (tudo|o total|no total|minha conta|meu pedido)|me (manda|passa|fala) (o )?total|qual (e )?(o )?total|fecha (a )?(conta|minha conta|meu pedido|pra mim)|faz (a )?conta|manda (os )?dados (pra|para|de) (pagar|pagamento|transferencia|deposito)|qual (a |o |e o |e a )?(conta|cnpj|chave)|^\\s*cnpj(?=\\s*\\??\\s*$)|(posso|vou|ja vou|quero) (te )?(pagar|transferir|depositar|mandar o dinheiro|fazer a transferencia|fazer o pagamento)|(como|onde) (eu )?(te )?(pago|transfiro|deposito|fa\u00e7o o pagamento|faco o pagamento)|(quero|vou|bora) (acertar|quitar|pagar) (tudo|a conta|o que devo|o leilao|os leiloes|as cartas)?|(manda|passa|me da|me passa) (os )?dados (bancarios|pra transferencia)|aceita (pix|transferencia))\\b"); // v3.04: muitas formas de pedir frete/envio e Pix
// v3.44: essas duas listas da v3.04 estavam na mesma linha de um comentário e nunca rodavam. Só "sedex"/"pac" sozinho ficou de fora: é a resposta da cotação.
})();

 }
 // ---- status a cada 30 s (lido pelo script de status → planilha) ----
 const stat=async()=>{try{
  const ms=window.__ms||{},A=window.__auto||{};
  if(ms.file&&ms.file!==window.__maloriSavedFile){window.__maloriSavedFile=ms.file;await kvSet('spoiler_img',ms.file);}
  if(!document.querySelector('#pane-side'))return;
  const sl=JSON.parse(localStorage.malori_spoiler_log||'{}'),al=JSON.parse(localStorage.malori_auto_log||'{}');
  const next=(ms.SLOTS||[]).find(s=>{const st=(sl.slots||{})[s]||{};return !st.ok&&!st.desistiu;});
  const pend=Object.entries(al.pendentes||{}).filter(([k,v])=>v.status==='dados recebidos').map(([k])=>k);
  localStorage.malori_status=JSON.stringify({ts:Date.now(),whatsapp:true,spoiler:!!ms.timer,auto:!!A.timer,dados:!!A.timerD,imagem:!!ms.file,proximoSpoiler:next||'nenhum',ultSpoiler:(sl.eventos||[]).slice(-1)[0]||'',ultAuto:(al.eventos||[]).slice(-1)[0]||'',pendentesFrete:pend.join(', '),versao:'1.6',clientes:Object.keys(A.CLIENTS||{}).length+(A.listaTs?' (planilha '+new Date(A.listaTs).toLocaleString('pt-BR')+')':' (lista embutida)')+(localStorage.malori_clientes_zap_erro?' · erro lista: '+localStorage.malori_clientes_zap_erro:'')});
 }catch(e){}};
 setTimeout(stat,5000);setInterval(stat,30000);
};
const w=setInterval(()=>{if(document.querySelector('#pane-side')){clearInterval(w);setTimeout(start,4000);}},2000);
})();
}).call(U,U,U.HTMLInputElement,U.indexedDB||indexedDB);
});
// ======== PARTE: Ajuste Pix/frete (v1.3.2) ========
parte('Ajuste Pix/frete',()=>{
(function(window,HTMLInputElement,indexedDB){
// v1.3   (19/11): "frete" em qualquer frase; "já respondi" vale 30 min; olha as últimas prévias da conversa.
// v1.3.1 (19/11): ignora citação da mensagem automática.
// v1.3.2 (19/11): em vez de ignorar a mensagem inteira, tira só o trecho citado (a cliente responde citando e manda os dados);
//                 dados de envio são lidos mesmo se a conversa já foi lida no celular.
(async () => {
const W = window;
await new Promise(r => { const i = setInterval(() => { const A = W.__auto; if (W.__installResult && A && A.classify && A.seen && A.RX_DADOS && A.handleDados) { clearInterval(i); r(); } }, 500); });
const A = W.__auto, ms = W.__ms;
if (A.__ajuste13) return; A.__ajuste13 = true;

// ---- tira da mensagem o trecho citado da mensagem automática ----
const N = s => A.norm(s).replace(/[^a-z0-9]+/g, ' ').trim();
A.botLines = () => [...((W.__pixSite && W.__pixSite.TEXTOS) || []), ...((W.__lembrete && W.__lembrete.TEXTOS) || []), A.MSG_PIX, A.MSG_ENV_NEW, A.MSG_ENV_OK, A.MSG_ACK].filter(Boolean).join('\n').split('\n')
  .map(x => N(x.replace(/\{END\}/, ''))).filter(x => x.length >= 6).sort((a, b) => b.length - a.length);
A.semCitacao = t => { let n = ' ' + N(t) + ' '; n = n.replace(/^ voce /, ' '); for (const l of A.botLines()) n = n.split(' ' + l + ' ').join(' '); n = n.replace(/mensagem automatica da malori tcg/g, ' '); return n.replace(/\s+/g, ' ').trim(); };

// ---- classificação: "frete" em qualquer frase + histórico de prévias ----
const orig = A.classify;
const frete = t => { const r = orig(t); if (r) return r; const n = A.norm(t); if (/\bfrete/.test(n) && !/\bfrete gratis\b/.test(n)) return 'envio'; return null; };
A.prevHist = A.prevHist || {};
A.classify = t => {
  const r = A.semCitacao(t); if (!r) return null;
  const x = frete(r); if (x) return x;
  if (A.__override) for (const [title, hit] of Object.entries(A.__override)) { const h = A.prevHist[title] || []; if (h[h.length - 1] === t) { const s = A.semCitacao(hit); return s ? frete(s) : null; } }
  return null;
};
// v3.07: "o que eu tenho guardado?" → manda a lista da sacolinha (pix/envio têm prioridade: "pode enviar o que tenho guardado" = envio)
A.RX_GUARD = /\b(o que|oque|oq|q|que|quais|quanto|qnt|qto|qual)\b.{0,30}\b(guardad|separad|sacolinha|reservad)|\b(minha|minhas|na minha|da minha|ver minha|ver a minha) (sacolinha|coisas guardadas|cartas guardadas|coisas separadas)|\b(tenho|tem|ficou|ta|esta) (algo |alguma coisa |coisa |mais alguma coisa |alguma carta |carta |cartas |mais coisa )?(guardad|separad|na sacolinha|reservad)|\blista\b.{0,20}\b(guardad|separad|sacolinha)|^sacolinha\??$/;
{ const cls2 = A.classify; A.classify = t => { const r0 = cls2(t); if (r0 === 'pix' || r0 === 'envio') return r0; const r = A.semCitacao(t); if (r && A.RX_GUARD.test(A.norm(r).replace(/\s+/g, ' ').trim())) return 'guardado'; return r0; }; }
const rx = new RegExp(A.RX_DADOS.source, 'i');
A.RX_DADOS = { test: t => { const r = A.semCitacao(t); return !!r && rx.test(r); }, source: rx.source };

// ---- "já vi essa prévia" vale só 30 min ----
{ const m = new Map(); for (const s of A.seen) m.set(s, Date.now()); A.seen = { has: s => { const t = m.get(s); return !!t && Date.now() - t < 30 * 60000; }, add: s => { m.set(s, Date.now()); if (m.size > 500) { const lim = Date.now() - 30 * 60000; for (const [k, t] of m) if (t < lim) m.delete(k); } return A.seen; } }; } // v2.69: esquece o que passou de 30 min

// ---- guarda as prévias vistas de cada conversa não lida (cliente que manda várias mensagens seguidas) ----
setInterval(() => { try { for (const r of document.querySelectorAll('#pane-side [role=row]')) { const ts = [...r.querySelectorAll('span[title]')].map(s => s.getAttribute('title')); const title = ts[0]; if (!title) continue; const unread = [...r.querySelectorAll('[aria-label]')].some(a => /mensage(m|ns) não lida/.test(a.getAttribute('aria-label'))); if (!unread) { delete A.prevHist[title]; continue; } const p = (ts[1] || '').replace(/[‎‏‪-‮]/g, ''); const h = A.prevHist[title] = A.prevHist[title] || []; if (p && h[h.length - 1] !== p) h.push(p); if (h.length > 12) h.shift(); } } catch (e) {} }, 3000);
const tick0 = A.tick;
A.tick = async () => { A.__override = null; for (const [title, h] of Object.entries(A.prevHist)) { const hit = [...h].reverse().find(x => A.classify(x)); if (hit) (A.__override = A.__override || {})[title] = hit; } return tick0(); };
if (A.timer) { clearInterval(A.timer); A.timer = setInterval(() => A.tick().catch(e => { ms.busy = false; A.ev('tick erro ' + e); }), 20000); }

// ---- dados de envio mesmo com a conversa já lida (ex.: Gabriel abriu no celular) ----
A.__d2last = {};
for (const r of document.querySelectorAll('#pane-side [role=row]')) { const ts = [...r.querySelectorAll('span[title]')].map(s => s.getAttribute('title')); if (ts[0]) A.__d2last[ts[0]] = (ts[1] || '').replace(/[‎‏‪-‮]/g, ''); }
A.tickDados2 = async () => {
  if (ms.busy || !document.querySelector('#pane-side')) return; const p = A.pend();
  for (const r of document.querySelectorAll('#pane-side [role=row]')) {
    const ts = [...r.querySelectorAll('span[title]')].map(s => s.getAttribute('title')); const title = ts[0];
    if (!title || !p[title] || p[title].status !== 'aguardando dados' || Date.now() - p[title].pedido > 48 * 3600000) continue;
    const prev = (ts[1] || '').replace(/[‎‏‪-‮]/g, ''); if (!prev || A.__d2last[title] === prev) continue; A.__d2last[title] = prev;
    if (!A.semCitacao(prev) || A.seen.has('D|' + title + '|' + prev)) continue;
    ms.busy = true; let res; try { res = await A.handleDados(title); } catch (e) { res = 'erro ' + e; }
    if (res !== 'ack') A.ev('dados(lida) ' + title + ': ' + res);
    try { await ms.openChat(ms.GROUP, ms.GCHK); } catch (e) {} ms.busy = false; break;
  }
};
A.timerD2 = setInterval(() => A.tickDados2().catch(e => { ms.busy = false; A.ev('tickDados2 erro ' + e); }), 20000);

A.ev && A.ev('ajuste v1.3.2 carregado');
})();
}).call(U,U,U.HTMLInputElement,U.indexedDB||indexedDB);
});
// ======== PARTE: Lista de clientes (v1.1) ========
parte('Lista de clientes',()=>{
if(U.__maloriClientesBoot)return;U.__maloriClientesBoot=true;
// v1.1 (26/11): lê também a coluna "Sacolinha" (itens guardados p/ envio: sacolinha, separado, separar; "(falta pagar)" quando não pago).
// v1.0 (26/11/2026). Resultado em localStorage.malori_clientes_zap = {ts, itens:[{n:cliente, w:whatsapp, d:"sim"/"não", s:"1x item | 2x item"}]}
// Erro do último download em localStorage.malori_clientes_zap_erro. O script principal (v1.4+) junta essa lista com a dele.
(function(){
// v3.43: lê com o seu login do Google (como a etiqueta), sem depender da aba publicada na web
const URL_CSV='https://docs.google.com/spreadsheets/d/1Ryr9-9qtVfedK3_iVlz11IJLfQyBdJWlHYa-YsyZq0E/export?format=csv&gid=2016870664',URL_END='https://docs.google.com/spreadsheets/d/1Ryr9-9qtVfedK3_iVlz11IJLfQyBdJWlHYa-YsyZq0E/export?format=csv&gid=248692430';
const CADA=60*60*1000; // 1 h
const csv=t=>{const rows=[];let row=[],f='',q=false;
 for(let i=0;i<t.length;i++){const c=t[i];
  if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++;}else q=false;}else f+=c;}
  else if(c==='"')q=true;else if(c===','){row.push(f);f='';}
  else if(c==='\n'||c==='\r'){if(c==='\r'&&t[i+1]==='\n')i++;row.push(f);rows.push(row);row=[];f='';}
  else f+=c;}
 if(f||row.length){row.push(f);rows.push(row);}return rows;};
const baixar=()=>GM_xmlhttpRequest({method:'GET',url:URL_CSV+'&t='+Date.now(),timeout:30000,
 onload:r=>{try{
  if(r.status!==200)throw 'http '+r.status;
  if(/^\s*<!DOCTYPE|<html/i.test(r.responseText))throw 'o Google pediu login (abre a planilha neste Chrome)';
  const rows=csv(r.responseText);const h=(rows[0]||[]).map(x=>x.trim().toLowerCase());
  const iN=h.indexOf('cliente'),iW=h.findIndex(x=>x.startsWith('whatsapp')),iD=h.findIndex(x=>x.startsWith('dados')),iS=h.findIndex(x=>x.startsWith('sacolinha'));
  if(iN<0||iW<0)throw 'cabeçalho inesperado: '+rows[0];
  const itens=rows.slice(1).map(x=>({n:(x[iN]||'').trim(),w:(x[iW]||'').trim(),d:(x[iD]||'').trim().toLowerCase(),s:iS<0?'':(x[iS]||'').trim()})).filter(x=>x.n&&/\d{8}/.test(x.w.replace(/\D/g,'')));
  if(!itens.length)throw 'lista vazia';
  localStorage.malori_clientes_zap=JSON.stringify({ts:Date.now(),itens});delete localStorage.malori_clientes_zap_erro;juntar();
 }catch(e){localStorage.malori_clientes_zap_erro=new Date().toLocaleString('pt-BR')+' · '+e;}},
 onerror:()=>{localStorage.malori_clientes_zap_erro=new Date().toLocaleString('pt-BR')+' · rede';},
 ontimeout:()=>{localStorage.malori_clientes_zap_erro=new Date().toLocaleString('pt-BR')+' · timeout';}});
// v3.43: nome, endereço e CEP de quem tem cadastro completo → localStorage.malori_clientes_end = {ts, c:{chave:{e:texto}}} (fica só neste navegador)
const juntar=()=>{try{const A=U.__auto;if(A&&A.mergeClients)A.mergeClients();}catch(e){}};
const chave=p=>{const t=String(p||'').trim(),d=t.replace(/\D/g,'');if(d.length<8)return null;if(t.startsWith('+1'))return 'X'+d;const x=d.startsWith('55')&&d.length>=12?d.slice(2):d;return x.slice(0,2)+x.slice(-8);};
const erroEnd=m=>{localStorage.malori_clientes_end_erro=new Date().toLocaleString('pt-BR')+' · '+m;};
const baixarEnd=()=>GM_xmlhttpRequest({method:'GET',url:URL_END+'&t='+Date.now(),timeout:30000,
 onload:r=>{try{
  if(r.status!==200)throw 'http '+r.status;
  if(/^\s*<!DOCTYPE|<html/i.test(r.responseText))throw 'o Google pediu login (abre a planilha neste Chrome)';
  const rows=csv(r.responseText),hi=rows.findIndex(x=>(x[0]||'').trim().toLowerCase()==='cliente');if(hi<0)throw 'cabeçalho da aba Clientes não achado';
  const h=rows[hi].map(x=>x.trim().toLowerCase()),col=(ini)=>h.findIndex(x=>x.startsWith(ini));
  const iW=col('whatsapp'),iN=col('nome completo'),iE=col('endere'),iC=col('cidade'),iZ=col('cep');if([iW,iN,iE,iC,iZ].some(x=>x<0))throw 'colunas da aba Clientes mudaram';
  const c={};for(const x of rows.slice(hi+1)){const v=i=>(x[i]||'').trim(),k=chave(v(iW));if(!k||c[k]||!v(iN)||!v(iE)||!v(iZ))continue;
   const z=v(iZ).replace(/\D/g,'').padStart(8,'0');c[k]={e:v(iN)+'\n'+v(iE)+'\n'+(v(iC)?v(iC)+' · ':'')+'CEP '+z.slice(0,5)+'-'+z.slice(5)};}
  localStorage.malori_clientes_end=JSON.stringify({ts:Date.now(),c});delete localStorage.malori_clientes_end_erro;juntar();
 }catch(e){erroEnd(e);}},onerror:()=>erroEnd('rede'),ontimeout:()=>erroEnd('timeout')});
setTimeout(baixar,3000);setInterval(baixar,CADA);setTimeout(baixarEnd,5000);setInterval(baixarEnd,CADA);
})();
});
// ======== PARTE: Status na planilha (v1.6) ========
parte('Status na planilha',()=>{
if(U.__maloriStatusBoot)return;U.__maloriStatusBoot=true;
// v1.6 (30/11): status único com o Núcleo: situação mostra PAUSADO e falta do Núcleo; detalhes ganham a linha do Núcleo
//       (tela em uso, quem espera, travas vencidas e versão de cada script). Marca localStorage.malori_status_envio a cada envio.
// v1.5: envia a fila de resultados do leilão (localStorage.malori_leilao_fila) pro form configurado em localStorage.malori_leilao_form
//       = {"url":"https://docs.google.com/forms/d/e/<id>/formResponse","entry":"entry.<n>"}; mostra a fila no status.
// v1.4: mostra os últimos eventos do jogo /kdpkm no status. v1.3: corrigido o link da lista de Pokémon (os "&" estavam quebrados na v1.2)
(function(){
// ---------------- status dos scripts ----------------
const FORM='https://docs.google.com/forms/d/e/1FAIpQLSdRtYmmJubtUiJ3ZBDQZDFUeDpOLaC8vjEoIpvwBO8yhMwYhw/formResponse';
const E_SIT='entry.1483776763',E_DET='entry.36561697';
const sim=v=>v?'sim':'NÃO';
const hm=t=>new Date(t).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
const send=()=>{let s=null,nu=null;try{s=JSON.parse(localStorage.malori_status||'null')}catch(e){}try{nu=JSON.parse(localStorage.malori_nucleo_status||'null')}catch(e){}
 const wa=!!document.querySelector('#pane-side');const idade=s?Math.round((Date.now()-s.ts)/1000):null;
 const nuOk=nu&&Date.now()-nu.ts<5*60000;
 let sit='OK';
 if(!s)sit='SEM STATUS (script principal não rodou)';
 else if(!wa)sit='WhatsApp desconectado / aberto em outra janela';
 else if(idade>180)sit='PARADO há '+Math.round(idade/60)+' min';
 else if(!nuOk)sit='SEM NÚCLEO (instalar/ligar o script Núcleo no topo do Tampermonkey)';
 else if(nu.pausa)sit='PAUSADO até '+hm(nu.pausa.ate)+' (/volta no seu chat)';
 else if(!s.spoiler||!s.auto)sit='Script incompleto';
 let kd='não carregado';try{const l=JSON.parse(localStorage.malori_kdpkm_lista||'null');kd=l?(l.itens.length+' Pokémon, lista de '+new Date(l.ts).toLocaleString('pt-BR')):'lista ainda não baixada'+(localStorage.malori_kdpkm_lista_erro?' ('+localStorage.malori_kdpkm_lista_erro+')':'');}catch(e){}
 let lei='—';try{const l=JSON.parse(localStorage.malori_leilao_log||'{}'),f=JSON.parse(localStorage.malori_leilao_fila||'[]');
  lei=l.n?('#'+l.n+' · '+(l.fech&&l.fech.ok?'fechado '+l.fech.ok:l.encerrado?'encerrado, fechamento pendente':'vigia, última checagem '+(l.ultimaChecagem||'—'))+' · fila planilha: '+f.length+(f.length&&!localStorage.malori_leilao_form?' (form não configurado)':'')+(localStorage.malori_leilao_form_erro?' · erro: '+localStorage.malori_leilao_form_erro:'')):'—';}catch(e){}
 let nuc='NÃO está rodando';
 if(nuOk){const sc=Object.entries(nu.scripts||{}).map(([n,v])=>(v?'✅ ':'❌ ')+n+(v?' '+String(v).split(' · ')[0]:'')).join(' | ');
  nuc='v'+nu.ver+' · '+(nu.pausa?'PAUSADO até '+hm(nu.pausa.ate):'rodando')+(nu.pausas&&Object.keys(nu.pausas).length?' · parados: '+Object.entries(nu.pausas).map(([d,x])=>d+(x.ate?' até '+hm(x.ate):' até /volta')).join(', '):'')+' · tela: '+(nu.trava?nu.trava.dono+' há '+Math.round((Date.now()-nu.trava.desde)/60000)+' min':'livre')+
   ((nu.esperando||[]).length?' · esperando: '+nu.esperando.join(', '):'')+(nu.vencidas24h?' · ⚠️ '+nu.vencidas24h+' trava(s) vencida(s) em 24 h (última: '+nu.ultimaVencida+')':'')+'\nScripts: '+sc;}
 const det=s?[
  'Núcleo: '+nuc,
  'Spoiler: '+sim(s.spoiler)+' · Pix/envio: '+sim(s.auto)+' · Dados de envio: '+sim(s.dados)+' · Imagem do spoiler: '+sim(s.imagem),
  'Próximo spoiler: '+s.proximoSpoiler,
  'Último spoiler: '+s.ultSpoiler,
  'Último Pix/envio: '+s.ultAuto,
  'Pendentes de frete: '+(s.pendentesFrete||'nenhum'),
  'Lista de Pokémon: '+kd,
  ...(!KD_LIGADO?[]:['Último evento do jogo: '+((()=>{try{return (JSON.parse(localStorage.malori_kdpkm_log||'{}').eventos||[]).slice(-3).join(' | ')}catch(e){return ''}})()||'nenhum')]),
  'Leilão: '+lei,'🔥 Ofertas: '+(U.__ofertas&&U.__ofertas.resumo?U.__ofertas.resumo():'NÃO carregou'),divResumo(false)].join('\n'):'—';
 const body=E_SIT+'='+encodeURIComponent(sit)+'&'+E_DET+'='+encodeURIComponent(det);
 GM_xmlhttpRequest({method:'POST',url:FORM,headers:{'Content-Type':'application/x-www-form-urlencoded'},data:body,timeout:60000,
  onload:r=>{if(r.status===200)localStorage.malori_status_envio=String(Date.now());}});};
setTimeout(send,90000);setInterval(send,15*60000);

// ---------------- jogo /kdpkm: lista de Pokémon ----------------
const LISTA_URL='https://docs.google.com/spreadsheets/d/e/2PACX-1vSJOu6FMHDcOyyUC0J6bfEr-CP8mVjxwzzDIBtcPTQBVNzD7WNEcHtCtSxHuiXwePBM0kbFZo3mD8I7/pub?gid=1976863146&single=true&output=csv';
const csv=t=>{const rows=[];let r=[],f='',q=false;
 for(let i=0;i<t.length;i++){const c=t[i];
  if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++;}else q=false;}else f+=c;}
  else if(c==='"')q=true;else if(c===','){r.push(f);f='';}
  else if(c==='\n'||c==='\r'){if(c==='\r'&&t[i+1]==='\n')i++;r.push(f);rows.push(r);r=[];f='';}
  else f+=c;}
 if(f!==''||r.length){r.push(f);rows.push(r);}return rows;};
const nrm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]/g,'');
const baixarLista=()=>GM_xmlhttpRequest({method:'GET',url:LISTA_URL+'&t='+Date.now(),anonymous:true,timeout:60000,onload:r=>{
 try{if(r.status!==200)throw 'status '+r.status;
  const rows=csv(r.responseText);const H=rows.shift().map(h=>nrm(h));const c=k=>H.findIndex(h=>h.startsWith(k));
  const I={n:c('n'),nome:c('nome'),aceita:c('aceita'),cor:c('cor'),alt:c('altura'),peso:c('peso'),hab:c('habitat'),ger:c('geracao'),reg:c('regiao'),tipos:c('tipos'),de:c('evoluide'),para:c('evoluipara'),esp:c('especial'),ex:c('dicasextras'),at:c('ativo')};
  const itens=rows.filter(x=>x[I.nome]&&nrm(x[I.at]||'sim')!=='nao').map(x=>({
   n:+x[I.n],nome:x[I.nome].trim(),
   aceita:[...new Set([nrm(x[I.nome]),...(x[I.aceita]||'').split(',').map(nrm)])].filter(Boolean),
   cor:x[I.cor],altura:x[I.alt],peso:x[I.peso],habitat:x[I.hab],geracao:+x[I.ger]||'',regiao:x[I.reg],
   tipos:(x[I.tipos]||'').split('/').map(s=>s.trim()).filter(Boolean),de:x[I.de],para:x[I.para],especial:x[I.esp],
   extras:(x[I.ex]||'').split('|').map(s=>s.trim()).filter(Boolean)}));
  if(itens.length<1)throw 'lista vazia';
  localStorage.malori_kdpkm_lista=JSON.stringify({ts:Date.now(),itens});
  delete localStorage.malori_kdpkm_lista_erro;
 }catch(e){localStorage.malori_kdpkm_lista_erro=String(e);console.log('[malori] lista kdpkm: '+e);}},
 onerror:()=>{localStorage.malori_kdpkm_lista_erro='erro de rede';},ontimeout:()=>{localStorage.malori_kdpkm_lista_erro='timeout';}});
setTimeout(baixarLista,20000);setInterval(baixarLista,6*3600000);

// ---------------- jogo /kdpkm: vitórias para o formulário ----------------
const VFORM='https://docs.google.com/forms/d/e/1FAIpQLSeAiaramtXEqzSBP9x7HSqg-4353RZujmdhVD9ZFZbx-CwWfA/formResponse',E_VIT='entry.1578805240';
let enviando=false;
// v3.44: tira da fila só o item que foi enviado (dois com o mesmo horário sumiam juntos e um nunca chegava na planilha)
const semItem=(f,v)=>{const k=JSON.stringify(v),i=f.findIndex(x=>JSON.stringify(x)===k);return i<0?f:[...f.slice(0,i),...f.slice(i+1)];};
const enviarVitorias=()=>{if(enviando)return;let fila=[];try{fila=JSON.parse(localStorage.malori_kdpkm_fila||'[]')}catch(e){}
 if(!fila.length)return;const v=fila[0];enviando=true;
 const txt=[v.autor,v.pts,v.pk].map(s=>String(s).replace(/\|/g,'/').trim()).join('|');
 GM_xmlhttpRequest({method:'POST',url:VFORM,headers:{'Content-Type':'application/x-www-form-urlencoded'},data:E_VIT+'='+encodeURIComponent(txt),timeout:60000,
  onload:r=>{enviando=false;if(r.status===200){let f=[];try{f=JSON.parse(localStorage.malori_kdpkm_fila||'[]')}catch(e){}
   localStorage.malori_kdpkm_fila=JSON.stringify(semItem(f,v));}},onerror:()=>{enviando=false;},ontimeout:()=>{enviando=false;}});};
setInterval(enviarVitorias,30000);

// ---------------- leilão: resultados para a planilha (v1.5) ----------------
// uma linha por envio, na ordem; só tira da fila quando o Google responde 200
let enviandoL=false;
const enviarLeilao=()=>{if(enviandoL)return;let cfg=null,fila=[];
 try{cfg=JSON.parse(localStorage.malori_leilao_form||'null');fila=JSON.parse(localStorage.malori_leilao_fila||'[]')}catch(e){}
 if(!cfg||!cfg.url||!cfg.entry||!fila.length)return;const v=fila[0];enviandoL=true;
 GM_xmlhttpRequest({method:'POST',url:cfg.url,headers:{'Content-Type':'application/x-www-form-urlencoded'},data:cfg.entry+'='+encodeURIComponent(v.txt),timeout:60000,
  onload:r=>{enviandoL=false;if(r.status===200){let f=[];try{f=JSON.parse(localStorage.malori_leilao_fila||'[]')}catch(e){}
   localStorage.malori_leilao_fila=JSON.stringify(semItem(f,v));delete localStorage.malori_leilao_form_erro;}
   else localStorage.malori_leilao_form_erro='status '+r.status;},
  onerror:()=>{enviandoL=false;localStorage.malori_leilao_form_erro='erro de rede';},ontimeout:()=>{enviandoL=false;localStorage.malori_leilao_form_erro='timeout';}});};
setInterval(enviarLeilao,20000);
})();
});
// ======== PARTE: Leilão (v0.13.7) ========
parte('Leilão',()=>{
// Configuração do leilão atual: DEFAULT_CFG abaixo, ou localStorage.malori_leilao_cfg (JSON no mesmo formato).
//   teste: true  → votos do Gabriel ("Você") contam e NADA vai pra planilha.
//   teste: false → votos do Gabriel são ignorados e os resultados vão pra fila da planilha.
//   pvDireto: false → mensagens de pagamento vão como rascunho pro PV do Gabriel (padrão por enquanto).
//   pvDireto: true  → manda direto no PV de cada arrematante (título do chat = nome do voto, ou contatos[nome]).
//   postar: true → (v0.4) o script posta o leilão sozinho. Sem isso, funciona como a v0.3 (só vigia + fechamento).
//   spoiler: ISO (padrão: inicio − 2 dias) · false = sem spoiler.
//   fotoSite: modelo de URL da foto do site, ex. 'https://.../fotos/cartas/c-{cod}.jpg' ({cod} = código com "-" no lugar da "/").
//   cartas[k]: { nome, liga, custo?, opcoes? [6 valores], max?, cod?, colecao?, idioma? ('PT'), estado? ('NM'), img? (url ou [urls]), ligaImg?, ok? }
//     - opcoes: se faltar, calcula da liga (≥ R$ 5: −15% a +15%; abaixo: degraus fixos). max = maior opção.
//     - custo: se o lance inicial ficar abaixo do custo, o script NÃO posta (avisa no PV) — a não ser que a carta tenha ok:true.
//     - imagem: tenta img → foto própria do Gabriel (indice.json); imagem da Liga não entra mais (v3.52). Guarda no IndexedDB "malori_leilao" (baixa no spoiler).
// Log: localStorage.malori_leilao_log  {n, snaps, eventos, parabens, arremates, cards, preFim, post, fech, ...}
// Fila da planilha: localStorage.malori_leilao_fila  [{ts, txt}] — quem envia é o script de Status (v1.5+), pro form em localStorage.malori_leilao_form
// Objeto na página: window.__leilao
//   .status() .stop() .start() .tick() .resultado() .previa() .fechar()
//   v0.5: .auto() .configAuto({...}) .simularSorteio() .hist() .candidatas() .varrerLiga() .semLiga()
//   v0.4.1: .aprovar() .pedirAprovacao()
//   v0.4: .checar() .previaAbertura() .preparar() (baixa as imagens) .verBanner(k) .verGrade() .abrir() (abertura manual) .spoiler() (spoiler manual) .limparImagens()
// v0.9 (28/11): no grupo, cada arrematante é marcado com @ (ARREMATADO! e encerramento); se não achar na lista do @, vai o primeiro nome.
// v0.13.7 (01/12): grupo parceiro fechado (só admins) → tenta de novo em 30 min, até o fim da janela do grupo; não conta como erro.
// v0.13.6 (01/12): + Mar de Cartas (seg–sáb 10h–18h); campo dias por parceiro.
// v0.13.5 (01/12): parceiros por palavra-chave no nome (troca de nome não quebra).
// v0.13.4 (01/12): + Chapéu de Palha na divulgação (17 parceiros).
// v0.13.3 (01/12): divulgação de leilão só com consignado: "todas com lance a partir de 20% abaixo da Liga".
// v0.13.2 (01/12): + AmourahTCG na divulgação (16 parceiros).
// v0.13.1 (01/12): 15 parceiros (+ Trubby, TPP, Rota 16, Giik House, Psymaniack, Arremates TCG só até 18h); janela de horário por grupo.
// v0.13.0 (01/12): divulgação diária nos grupos parceiros (só leilão valendo no grupo da loja): prévia no seu PV e posta depois do /divulga N.
// v0.12.0 (01/12): "malori" no /iniciarleilao posta no grupo da loja (MALORI TCG); "+ todas consignado ney" pega todas as cartas que batem;
//       carta consignada: lances de −20% da Liga até a Liga, sem conta de lucro, e o dono vai pra planilha (aba Leilões, coluna F).
// v0.11.2 (01/12): mensagem de pagamento com o aviso de mensagem automática no FIM e link curto do site (tinyurl.com/maloritcg).
// v0.11.1 (01/12): antes de encerrar por tudo arrematado, espera 2 min (cfg.esperaTodasMin) com todos os arrematantes ainda votando
//       no máximo; se alguém tirar o voto nesse tempo, cancela a contagem (e te avisa no PV).
// v0.11.0 (01/12): se TODAS as cartas forem arrematadas (lance máximo), o leilão encerra na hora: o fim vira agora
//       (o horário original fica em cfg.fimOriginal), não manda o aviso de "falta pouco" e fecha como sempre. Regra nova nas regras do grupo.
// v0.10.3 (29/11): @todos de verdade (digita só "@" e clica em "todos · Mencione todos os membros do grupo", que vira @all);
//       @ de cada arrematante agora acha a pessoa (a lista do WhatsApp usa <button>); limpar a caixa apaga letra por letra se precisar.
// v0.10.2 (29/11): corrigido "COMEÇA AQUI" sem citar a carta 1 (o WhatsApp põe linha em branco na legenda e a busca não achava a foto).
//       Trava de rolagem: ao procurar mensagens, nunca sobe além do início do leilão (aviso "COMEÇANDO AGORA" / regras do leilão #N).
// v0.10.1 (29/11): na abertura, espera 30–60 s (sorteado) entre a enquete de uma carta e a foto da próxima. Config: cfg.pausaCartasSeg [min, max].
// v0.10 (29/11): /iniciarleilao aceita cartas fixas depois de "+" (ex.: /iniciarleilao 10 agora 10h + brock henrique; 199/165; linha 87). Elas entram sempre (ignoram faixa/repetição/origem), contam no total e o resto é sorteado.
// v0.8.2 (28/11): mensagens pro cliente e pro grupo usam só o primeiro nome ("Bruna trubby 0770 Ramos" → "Bruna").
// v0.8.1 (28/11): /envia e /ok achados mesmo se outra mensagem chegou depois (abre o seu chat e procura); confere o /envia a cada 30 s.
// v0.8 (28/11): linha da planilha leva código, estado, idioma, lance inicial e o nome do cliente da aba Clientes (pelo número do WhatsApp);
//       a aba "Leilões" puxa sozinha cada arremate (venda), pra separação/sacolinha/estoque.
// v0.7 (28/11): @todos na abertura ("começando agora") e antes do fim (1 h; leilão curto: 1/5 da duração, mín. 2 min);
//       depois de postar todas as cartas, "👆 COMEÇA AQUI!" respondendo a foto da carta 1. Sem a menção no WhatsApp, manda com 📢.
// v0.6.1 (28/11): prévia do leilão "agora" mostra "abre X min depois do /ok · dura N min" (antes mostrava o horário provisório e "0h").
// v0.6 (28/11): comandos no seu chat "Gabriel Malanzuk (você)":
//       /iniciarleilao [qtde] [quando] [duração] [teste|valendo] [semspoiler]  ex.: /iniciarleilao 10 agora 30min · /iniciarleilao 20 sexta 20h
//       /cancelarleilao N (só antes de abrir). Depois do sorteio vem a prévia e o /ok N de sempre.
// v0.5.5 (28/11): teste rápido de 10 min SEM spoiler (id teste-28-11), abre 1 min depois do /ok, pra testar o fechamento.
// v0.5.4 (27/11): antes de mandar o pagamento, te manda no PV quem arrematou o quê e espera "/envia N".
// v0.5.3 (27/11): mensagem de pagamento vai DIRETO no PV de cada arrematante (combinado 24/11); se não achar o chat, cai como rascunho no seu PV.
// v0.5.2 (26/11): enquete sai logo depois da foto de cada carta (sem esperar a foto subir); novo teste rápido de 30 min (id teste-26-11-b).
// v0.5.1 (26/11): varredura semanal das cartas na Liga; as que não acham página pelo nome vão numa lista pro seu PV (pra corrigir na Compras Cartas).
// v0.5 (26/11): LEILÃO AUTOMÁTICO. Calendário (terça e sexta 20h, 24 h), sorteio das cartas pela aba "Leilão candidatas" (CSV publicado),
//       faixas, lucro mínimo, histórico (7 dias / sem lance volta depois de 2 / 3 sem lance = fora / arrematada = fora), imagem buscada na
//       página da carta na Liga, prévia no seu PV, /tira N troca carta, /ok N aprova. Config: AUTO_DEF abaixo ou localStorage.malori_leilao_auto;
//       liga com __leilao.configAuto({ligado:true, grupo:'...', gchk:'...', teste:false}). Histórico: localStorage.malori_leilao_hist.
// v0.4.1 (26/11): APROVAÇÃO obrigatória — antes de qualquer coisa no grupo, manda no seu PV a imagem e o texto do spoiler + opções/lucro
//       e espera "/ok N" no seu chat (ou __leilao.aprovar()). Mudou carta/preço/horário → pede de novo. Spoiler (imagem em fileira + texto) igual ao do leilão #2 (teste).
// v0.4 (26/11): postagem automática. Spoiler (grade) no horário do spoiler; aviso no PV 15 min antes pra fechar o grupo (manual);
//       na abertura: regras → grade → (banner + enquete) de cada carta. Cada etapa fica marcada em log.post (não repete se cair no meio).
//       Abertura só sozinha até 30 min depois do horário; depois disso avisa e espera __leilao.abrir(). 3 tentativas incompletas → espera __leilao.abrir().
// v0.3: fechamento automático (até 6 h depois do fim; depois disso só com __leilao.fechar()), votos do Gabriel ignorados
//       fora de teste, votos dados depois do fim não contam, arremate vale mesmo se a pessoa tirou o voto.
(function () {
'use strict';
const W = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
const DEFAULT_CFG = {
  n: 2, teste: true, pvDireto: false,
  grupo: 'Trubby x Malori 🧬', gchk: 'Trubby x Malori',
  inicio: '2026-11-18T19:20:00-03:00',
  fim: '2026-11-19T20:00:00-03:00',
  intervaloSeg: 30,
  missclickMin: 2.5,
  prazoDias: 7,
  contatos: {},
  cartas: {
    1: { nome: 'Espírito de Luta da Iris 292/217', max: 197 },
    2: { nome: 'Mew ex 216/091', max: 172 },
    3: { nome: 'Houndoom 179/163', max: 161 },
    4: { nome: 'Metagross ex do Steven 289/217', max: 310 },
    5: { nome: 'Mawile 246/217', max: 36 },
    6: { nome: 'Slurpuff 236/217', max: 31 },
  },
};
const PIX = '62155261000138';
const GRUPO_LOJA = { grupo: 'MALORI TCG', gchk: 'MALORI TCG' }; // v0.12: grupo de vendas da loja ("malori" no /iniciarleilao)
const SITE = 'https://tinyurl.com/maloritcg'; // v0.11.2: link curto
const JANELA_AUTO_H = 6;    // fecha sozinho só se o fim foi há menos de 6 h (PC desligado mais tempo → avisa e espera)
const ABRE_ATRASO_MIN = 30; // abre sozinho só até 30 min depois do horário de início
const AVISO_GRUPO_MIN = 15; // aviso no PV pra fechar o grupo, X min antes do início

if (W.__leilao && W.__leilao.stop) W.__leilao.stop();
const L = W.__leilao = { VER: '0.18.6' };
const ms = W.__ms = W.__ms || { busy: false };
const sleep = x => new Promise(r => setTimeout(r, x));
const wait = async (fn, t = 8000) => { const s = Date.now(); while (Date.now() - s < t) { const v = fn(); if (v) return v; await sleep(300); } return null; };
const header = () => (document.querySelector('#main header')?.innerText || '').replace(/^\s*\p{L}\s*\n+(?=\s*\S)/u,'');
const click = el => { const r = el.getBoundingClientRect(); const o = { bubbles: true, cancelable: true, view: W, clientX: r.x + r.width / 2, clientY: r.y + r.height / 2, button: 0 }; ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click'].forEach(t => el.dispatchEvent(new (t.startsWith('pointer') ? PointerEvent : MouseEvent)(t, { ...o, pointerId: 1, isPrimary: true }))); };
const brl = v => 'R$ ' + (Number.isInteger(v) ? String(v) : v.toFixed(2).replace('.', ','));
const num = v => Number.isInteger(v) ? String(v) : v.toFixed(2).replace('.', ',');
const now = () => new Date().toLocaleString('pt-BR');
const dmy = t => new Date(t).toLocaleDateString('pt-BR');
const dm = t => new Date(t).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
const T = s => new Date(s).getTime();
const quem = nome => nome === 'Você' ? 'Gabriel' : nome;
// v0.8.2: só o primeiro nome nas mensagens que o cliente/grupo vê ("Bruna trubby 0770 Ramos" → "Bruna"; número/sem letras → '')
const primeiroNome = nome => { if (nome === 'Você') return 'Gabriel'; const w = String(nome || '').replace(/^[~\s]+/, '').split(/\s+/).map(x => x.replace(/[^\p{L}'-]/gu, '')).find(x => x.length >= 2);
  return w ? w[0].toUpperCase() + w.slice(1).toLowerCase() : ''; };
const lt = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\p{L}\p{N}]/gu, '');
// "sexta (28/11) às 20h" / "terça (01/12) às 20h30"
// v2.61: no próprio dia diz "hoje", na véspera "amanhã" (antes, no domingo dizia "domingo (06/12)" e parecia o domingo seguinte)
const fmtDia = t => { const d = new Date(t), w = d.toLocaleDateString('pt-BR', { weekday: 'long' }).replace('-feira', ''), m = d.getMinutes(), h = `${d.getHours()}h${m ? String(m).padStart(2, '0') : ''}`;
  const z = x => { const y = new Date(x); y.setHours(0, 0, 0, 0); return y.getTime(); }, dd = Math.round((z(t) - z(Date.now())) / 864e5);
  if (dd === 0) return `HOJE (${dm(t)}) às ${h}`; if (dd === 1) return `amanhã, ${w} (${dm(t)}), às ${h}`; return `${w} (${dm(t)}) às ${h}`; };
const hm = t => new Date(t).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
const durFmt = ms => { const m = Math.round(ms / 60000); return m >= 60 && m % 60 === 0 ? (m / 60) + 'h' : m >= 60 ? Math.floor(m / 60) + 'h' + String(m % 60).padStart(2, '0') : m + ' min'; };

L.cfg = () => { try { const c = JSON.parse(localStorage.malori_leilao_cfg || 'null'); if (c && c.n >= DEFAULT_CFG.n) return c; } catch (e) {} return DEFAULT_CFG; };
const KEY = 'malori_leilao_log';
L.log = () => { try { return JSON.parse(localStorage[KEY] || '{}'); } catch (e) { return {}; } };
// v2.69: guarda só os registros dos 5 últimos leilões (os antigos iam acumulando no navegador)
L.podaLogs = () => { try { const n = +(L.cfg().n || 0); if (!n) return 0; let x = 0;
  for (const k of Object.keys(localStorage)) { const m = k.match(/^malori_leilao_log_(\d+)$/); if (m && +m[1] <= n - 5) { delete localStorage[k]; x++; } } return x; } catch (e) { return 0; } };
setTimeout(() => L.podaLogs(), 60000);
L.save = l => { localStorage[KEY] = JSON.stringify(l); };
L.initLog = () => {
  const c = L.cfg(), l = L.log();
  if (l.n !== c.n) {
    if (Object.keys(l).length) localStorage[KEY + '_' + (l.n || 1)] = JSON.stringify(l);
    L.podaLogs();
    L.save({ n: c.n, snaps: [], eventos: [], parabens: [], arremates: {}, cards: {}, falhas: 0, inicio: now() });
    L.imgs = {}; L.imgFonte = {}; L.bubs = null; L.full = {};
  }
};
L.initLog();
L.ev = (e) => { const l = L.log(); l.eventos = (l.eventos || []).slice(-300); l.eventos.push({ hora: now(), ...e }); L.save(l); };
L.ksAll = () => Object.keys(L.cfg().cartas).map(Number).sort((a, b) => a - b);
// v0.5: carta "pulada" na abertura (vendida/reservada depois do sorteio) não é postada nem entra no resultado
L.ks = () => { const pul = ((L.log().post || {}).pulada) || {}; return L.ksAll().filter(k => !pul[k]); };

// ---------- opções da enquete (v0.4) ----------
// Liga ≥ R$ 5: 6 valores de −15% a +15% (passos de 6%); Liga < 30 arredonda em 0,50, senão inteiro. Maior = arremate.
// Liga < R$ 5: degraus fixos (até 1 / até 3 / até 5).
// v0.12: carta consignada: 6 lances de −20% da Liga até a Liga (o maior = Liga = arremate)
L.calcOpcoesConsig = liga => {
  liga = Number(liga); if (!(liga > 0)) return null;
  if (liga < 5) return L.calcOpcoes(liga);
  const meio = liga < 30, r = v => meio ? Math.round(v * 2) / 2 : Math.round(v), passo = meio ? 0.5 : 1;
  const o = [0.80, 0.84, 0.88, 0.92, 0.96, 1].map(f => r(liga * f));
  for (let i = 1; i < 6; i++) if (o[i] <= o[i - 1]) o[i] = o[i - 1] + passo;
  return o;
};
L.calcOpcoes = liga => {
  liga = Number(liga); if (!(liga > 0)) return null;
  if (liga < 5) { const b = liga <= 1 ? 0.5 : liga <= 3 ? 2 : 4.5; return [0, 1, 2, 3, 4, 5].map(i => b + i * 0.5); }
  const meio = liga < 30, r = v => meio ? Math.round(v * 2) / 2 : Math.round(v), passo = meio ? 0.5 : 1;
  const o = [0.85, 0.91, 0.97, 1.03, 1.09, 1.15].map(f => r(liga * f));
  for (let i = 1; i < 6; i++) if (o[i] <= o[i - 1]) o[i] = o[i - 1] + passo;
  return o;
};
// v0.15.0: lances de de% a ate% da Liga (ex.: -20, +10), 6 opções em degraus iguais. Liga < R$ 5 continua com os degraus fixos.
L.calcOpcoesFaixa = (liga, de, ate) => {
  liga = Number(liga); if (!(liga > 0)) return null;
  if (liga < 5) return L.calcOpcoes(liga);
  const meio = liga < 30, r = v => meio ? Math.round(v * 2) / 2 : Math.round(v), passo = meio ? 0.5 : 1, a = 1 + de / 100, b = 1 + ate / 100;
  const o = [0, 1, 2, 3, 4, 5].map(i => Math.max(passo, r(liga * (a + (b - a) * i / 5))));
  for (let i = 1; i < 6; i++) if (o[i] <= o[i - 1]) o[i] = o[i - 1] + passo;
  return o;
};
L.opcoes = k => { const cd = L.cfg().cartas[k] || {}; if (Array.isArray(cd.opcoes) && cd.opcoes.length) return cd.opcoes.map(Number); return L.calcOpcoes(cd.liga); };
L.maxDe = k => { const cd = L.cfg().cartas[k] || {}; if (cd.max) return cd.max; const o = L.opcoes(k); return o ? o[o.length - 1] : Infinity; };
// separa "Mew ex 216/091" em ["Mew ex", "216/091"] (cod da config tem prioridade)
L.partes = k => { const cd = L.cfg().cartas[k]; const m = String(cd.nome).match(/^(.*?)\s+(\S*\d+\/\S+)$/); return m ? [m[1], cd.cod || m[2]] : [cd.nome, cd.cod || '']; };
const IDIOMA = { PT: 'Português', EN: 'Inglês', JP: 'Japonês', ES: 'Espanhol', IT: 'Italiano', FR: 'Francês', DE: 'Alemão', CN: 'Chinês', KR: 'Coreano' };
L.idioma = k => { const i = String(L.cfg().cartas[k].idioma || 'PT').toUpperCase(); return IDIOMA[i] || i; };
L.pergunta = k => `🔨 LEILÃO #${L.cfg().n} · CARTA ${k} – ${L.cfg().cartas[k].nome} · Qual seu lance?`;

// conferência antes de postar: erros bloqueiam a postagem; avisos só vão pro PV
L.checar = () => {
  const c = L.cfg(), erros = [], avisos = [], ks = L.ks();
  if (!ks.length) erros.push('Nenhuma carta na config.');
  if (!(T(c.inicio) < T(c.fim))) erros.push('Início/fim inválidos na config.');
  for (const k of ks) {
    const cd = c.cartas[k], o = L.opcoes(k), nm = `Carta ${k} (${cd.nome})`;
    if (!o) { erros.push(`${nm}: sem "liga" nem "opcoes".`); continue; }
    if (o.length !== 6 || o.some((v, i) => !(v > 0) || (i && v <= o[i - 1]))) { erros.push(`${nm}: opções inválidas (${o.join(' / ')}).`); continue; }
    if (cd.max && cd.max !== o[5]) avisos.push(`${nm}: max ${brl(cd.max)} diferente da maior opção ${brl(o[5])} (arremate usa ${brl(cd.max)}).`);
    if (cd.consig) continue; // v0.12: consignado não tem custo nem lucro pra loja
    if (cd.custo == null) { avisos.push(`${nm}: sem custo na config (não conferi o lucro).`); continue; }
    if (o[0] < cd.custo && !cd.ok) erros.push(`${nm}: lance inicial ${brl(o[0])} abaixo do custo ${brl(cd.custo)} — PREJUÍZO. Ajuste as opções ou ponha ok:true na carta.`);
    else { const fx = cd.faixa && L.auto().faixas.find(f => f.id === cd.faixa), lucro = Math.round((o[0] - cd.custo) * 100) / 100, min = fx ? fx.lucro : (cd.liga || o[0]) < 15 ? 2 : 5; if (lucro < min && min > 0) avisos.push(`${nm}: lucro no lance inicial só ${brl(lucro)} (mínimo ${brl(min)}).`); }
  }
  return { erros, avisos };
};

// ---------- WhatsApp helpers ----------
L.openChat = async (title, check) => {
  if (W.__nucleo && W.__nucleo.noChat ? W.__nucleo.noChat(check) : header().startsWith(check)) return true;
  if (ms.openChat) return ms.openChat(title, check);
  const inp = document.querySelector('#side input'); const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
  set.call(inp, title); inp.dispatchEvent(new Event('input', { bubbles: true }));
  const s = await wait(() => [...document.querySelectorAll('#side span[title]')].find(x => x.title === title));
  if (s) { click(s.closest('[role=gridcell],[role=listitem],[role=row]') || s); await wait(() => header().startsWith(check), 6000); }
  set.call(inp, ''); inp.dispatchEvent(new Event('input', { bubbles: true }));
  return header().startsWith(check);
};
L.scroller = () => [...document.querySelectorAll('#main *')].find(e => e.scrollHeight > e.clientHeight + 50 && /auto|scroll/.test(getComputedStyle(e).overflowY));
L.toBottom = () => { const s = L.scroller(); if (s) s.scrollTop = s.scrollHeight; };
L.panelHdr = () => [...document.querySelectorAll('header')].find(x => /Dados da enquete/.test(x.innerText));
L.closePanel = async () => {
  const h = L.panelHdr();
  if (h) { h.querySelector('[aria-label="Fechar"]')?.click(); await wait(() => !L.panelHdr(), 4000); await sleep(300); }
};
// v0.14.4: confere a conversa pelo núcleo (emoji no nome vira imagem no cabeçalho; "Trubby x Malori 🧬" dava 'chat errado')
const noChatL = check => W.__nucleo && W.__nucleo.noChat ? W.__nucleo.noChat(check) : header().startsWith(check);
// v3.44: deu errado depois de colar → tira da caixa o texto que o próprio script colou (ficava lá e travava todos os envios seguintes)
const tiraColado = async txt => { const nu = W.__nucleo, b = document.querySelector('footer [contenteditable=true]'); if (!nu || !b) return;
  const ini = nu.limpa(b.innerText).slice(0, 20); if (ini && nu.limpa(txt).includes(ini)) await nu.limparCaixa(false); };
L.sendHere = async (txt, check) => {
  if (!noChatL(check)) throw 'chat errado';
  const box = document.querySelector('footer [contenteditable=true]');
  if (!box || box.innerText.trim()) throw 'caixa com rascunho';
  box.focus(); const dt = new DataTransfer(); dt.setData('text/plain', txt);
  box.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
  await sleep(800);
  if (box.children.length !== txt.split('\n').length) { const n = box.children.length; await tiraColado(txt); throw 'colagem errada (' + n + ' linhas)'; }
  if (!noChatL(check)) { await tiraColado(txt); throw 'chat mudou'; }
  const b = document.querySelector('footer [aria-label="Enviar"]'); if (!b) { await tiraColado(txt); throw 'sem botão enviar'; } (b.closest('button,[role=button]') || b).click();
  await sleep(1500); return true;
};
L.sendGroup = async txt => { const c = L.cfg(); await L.closePanel(); if (!await L.openChat(c.grupo, c.gchk)) throw 'nao abriu o grupo'; return L.sendHere(txt, c.gchk); };
const noSelfL = () => W.__nucleo && W.__nucleo.noSelf ? W.__nucleo.noSelf() : header().includes('(você)');
L.pv = async txt => {
  const c = L.cfg(), nu = W.__nucleo;
  if (nu && nu.pvMod && await nu.pvMod(txt)) return true; // v3.45: pelos módulos primeiro. Pela tela perdia até 50 s quando não achava o seu chat
  await L.closePanel();
  try {
    if (!await L.openChat('Gabriel Malanzuk', 'Gabriel Malanzuk') || !noSelfL()) return false;
    await L.sendHere(txt, 'Gabriel Malanzuk'); return true;
  } catch (e) { L.ev({ tipo: 'ERRO PV', msg: String(e) }); return false; }
  finally { await L.openChat(c.grupo, c.gchk); }
};
// v0.3: PV de um arrematante (só com pvDireto). Título do chat = contatos[nome] ou o nome que aparece no voto.
// v3.44: o cabeçalho tem que ser o nome INTEIRO ("Ana" não serve pra "Ana Paula"): aqui vai cobrança e Pix
const tituloExato = t => { const h = header().split('\n')[0].trim(); if (h && h === t) return true; const nu = W.__nucleo; if (!nu) return false; const a = nu.limpa(h), b = nu.limpa(t); return !!b && a === b; };
// v3.44: a chave Pix é uma etapa separada: se só ela falhar, tenta de novo e avisa; não repete a cobrança
const mandaPix = async (nome, envia) => { let err; for (let i = 0; i < 2; i++) { try { await sleep(1200); await envia(); return true; } catch (e) { err = e; } }
  L.ev({ tipo: 'chave Pix não foi', nome, msg: String(err) }); await L.pv(`🤖 ⚠️ A mensagem foi pra *${nome}*, mas a chave Pix não. Manda você: ${PIX}`); return false; };
L.pvPara = async (nome, txt) => {
  const c = L.cfg(), title = (c.contatos || {})[nome] || nome;
  // v2.65: primeiro pelos módulos (funciona com contato não salvo, "~ Nome"); se falhar, jeito antigo pela tela
  const comPix = /a chave vai na mensagem de baixo/.test(txt); // v2.97: chave Pix sempre sozinha, logo depois
  const H = U.__hidetag;
  if (H && H.pvMembro && H.ok()) { let foi = false; try { await H.pvMembro(c.grupo, nome, txt); foi = true; } catch (e) { L.ev({ tipo: 'PV pelos módulos falhou', nome, msg: String(e) }); }
    if (foi) { if (comPix) await mandaPix(nome, () => H.pvMembro(c.grupo, nome, PIX)); return true; } }
  await L.closePanel();
  try {
    if (!tituloExato(title)) await L.openChat(c.grupo, c.gchk); // sai de um chat parecido que esteja aberto
    if (!await L.openChat(title, title)) return false;
    if (!tituloExato(title)) { L.ev({ tipo: 'PV arrematante: abriu outra conversa, não mandei', nome }); return false; }
    await L.sendHere(txt, title);
    if (comPix) await mandaPix(nome, async () => { if (!tituloExato(title)) throw 'chat mudou'; await L.sendHere(PIX, title); });
    return true;
  } catch (e) { L.ev({ tipo: 'ERRO PV arrematante', nome, msg: String(e) }); return false; }
  finally { await L.openChat(c.grupo, c.gchk); }
};

// ---------- anexos: foto e enquete (v0.4) ----------
// seletor de arquivo interceptado (mesmo esquema da Caça): o input de "Fotos e vídeos" fica marcado com data-claude
if (!W.__oc) { W.__oc = W.HTMLInputElement.prototype.click; W.HTMLInputElement.prototype.click = function () { if (this.type === 'file' && this.id !== 'malori-store') { this.setAttribute('data-claude', 'fi'); if (!this.isConnected) { this.style.display = 'none'; document.body.appendChild(this); } return; } return W.__oc.call(this); }; }
L.menuItem = async re => {
  const plus = document.querySelector('footer [aria-label="Anexar"], footer button[title="Anexar"], footer [data-icon="plus-rounded"], footer [data-icon="plus"]');
  if (!plus) throw 'sem botão +';
  (plus.closest('button,[role=button]') || plus).click();
  const it = await wait(() => { const a = [...document.querySelectorAll('*')].filter(e => e.children.length < 4 && re.test((e.innerText || '').trim())); return a[a.length - 1]; }, 5000);
  if (!it) { document.body.click(); throw 'menu sem ' + re; }
  (it.closest('li,[role=button],[role=menuitem],button,div[tabindex]') || it).click();
};
L.fecharEditor = async () => {
  const x = [...document.querySelectorAll('[role=dialog] button')].find(b => b.innerText.trim() === 'Descartar');
  if (!x) { [...document.querySelectorAll('[aria-label="Fechar"]')].filter(e => e.offsetParent).pop()?.click(); await sleep(800); [...document.querySelectorAll('[role=dialog] button')].find(b => b.innerText.trim() === 'Descartar')?.click(); }
  else x.click();
  await sleep(800);
};
// pv = true → manda no chat "Gabriel Malanzuk (você)" (prévia pra aprovar), senão no grupo
L.sendFoto = async (file, cap, pv = false) => {
  const c = L.cfg(), dest = pv && pv.t ? pv : pv ? { t: 'Gabriel Malanzuk', chk: 'Gabriel Malanzuk' } : { t: c.grupo, chk: c.gchk }; if (pv && pv.t) pv = false; await L.closePanel();
  const noDest = () => W.__nucleo ? W.__nucleo.noChat(dest.chk) : header().startsWith(dest.chk); // v0.13: nome com emoji
  if (!await L.openChat(dest.t, dest.chk) || !noDest() || (pv && !noSelfL())) throw pv ? 'nao abriu o seu PV' : 'nao abriu ' + dest.t;
  const b0 = document.querySelector('footer [contenteditable=true]'); if (b0 && b0.innerText.trim()) throw 'caixa com rascunho';
  if (!b0 && /somente (os )?admin|apenas (os )?admin|only admins/i.test((document.querySelector('#main footer') || document.querySelector('#main')).innerText || '')) throw 'FECHADO'; // v0.13.7: grupo fechado (só admins)
  document.querySelectorAll('input[data-claude]').forEach(e => e.removeAttribute('data-claude'));
  await L.menuItem(/^Fotos e vídeos$/);
  try {
    const fi = await wait(() => document.querySelector('input[data-claude]'), 5000); if (!fi) throw 'sem input de foto';
    const dt = new DataTransfer(); dt.items.add(file); fi.files = dt.files; fi.dispatchEvent(new Event('change', { bubbles: true }));
    const box = await wait(() => [...document.querySelectorAll('[contenteditable=true]')].filter(e => !e.closest('footer') && !e.closest('#side') && e.offsetParent).pop(), 15000);
    if (!box) throw 'editor da foto não abriu';
    await sleep(800); box.focus();
    const d2 = new DataTransfer(); d2.setData('text/plain', cap); box.dispatchEvent(new ClipboardEvent('paste', { clipboardData: d2, bubbles: true, cancelable: true }));
    await sleep(800);
    if (!noDest()) throw 'chat mudou';
    const b = [...document.querySelectorAll('[aria-label^="Enviar"]')].filter(e => e.offsetParent && !e.closest('footer')).pop(); if (!b) throw 'sem botão enviar (foto)';
    (b.closest('button,[role=button]') || b).click(); await sleep(3000);
  } catch (e) { await L.fecharEditor(); throw e; }
};
// linha de foto já no grupo (com a legenda que tem o texto re) — evita repetir se caiu no meio
L.linhaFoto = re => [...document.querySelectorAll('#main [role=row]')].filter(r => !L.isPollRow(r) && re.test(r.innerText) && [...r.querySelectorAll('img')].some(i => i.width > 80)).pop();
L.pendente = r => [...r.querySelectorAll('[aria-label]')].some(e => /pendente/i.test(e.getAttribute('aria-label')));
L.esperaFoto = async (re, t = 150000) => { L.toBottom(); const ok = await wait(() => { L.toBottom(); const r = L.linhaFoto(re); return r && !L.pendente(r); }, t); if (!ok) L.ev({ tipo: 'foto demorou pra subir (segui mesmo assim)', re: String(re) }); return !!ok; };
L.digitar = async (el, txt) => {
  el.focus(); const s = getSelection(), r = document.createRange(); r.selectNodeContents(el); s.removeAllRanges(); s.addRange(r);
  const dt = new DataTransfer(); dt.setData('text/plain', txt);
  el.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
  await sleep(400);
  if (lt(el.innerText) !== lt(txt)) { el.focus(); document.execCommand('selectAll'); document.execCommand('insertText', false, txt); await sleep(400); }
  return lt(el.innerText) === lt(txt);
};
L.fecharDialogo = async d => {
  if (!d || !d.isConnected) return;
  const b = d.querySelector('[aria-label="Fechar"],[aria-label="Cancelar"]') || [...d.querySelectorAll('button')].find(x => /^(Cancelar|Descartar)$/.test(x.innerText.trim()));
  if (b) (b.closest('button,[role=button]') || b).click();
  await sleep(800);
  [...document.querySelectorAll('[role=dialog] button')].find(x => x.innerText.trim() === 'Descartar')?.click();
  await sleep(500);
};
L.criarEnquete = async k => {
  const c = L.cfg(), perg = L.pergunta(k), ops = L.opcoes(k).map(brl);
  await L.closePanel(); if (!await L.openChat(c.grupo, c.gchk)) throw 'nao abriu o grupo';
  const b0 = document.querySelector('footer [contenteditable=true]'); if (b0 && b0.innerText.trim()) throw 'caixa com rascunho';
  await L.menuItem(/^Enquete$/);
  const dlg = await wait(() => [...document.querySelectorAll('[role=dialog]')].find(d => d.querySelectorAll('[contenteditable=true]').length >= 2), 8000);
  if (!dlg) throw 'janela da enquete não abriu';
  try {
    const eds = () => [...dlg.querySelectorAll('[contenteditable=true]')];
    if (!await L.digitar(eds()[0], perg)) throw 'pergunta não entrou';
    for (const op of ops) {
      const e = await wait(() => eds().slice(1).find(x => !lt(x.innerText)), 4000);
      if (!e) throw 'sem campo vazio pra opção ' + op;
      if (!await L.digitar(e, op)) throw 'opção não entrou: ' + op;
      await sleep(300);
    }
    // "Permitir várias respostas" desligado
    const multi = () => { const cb = dlg.querySelector('input[type=checkbox]'); return (cb && cb.checked) ? cb : dlg.querySelector('[role=switch][aria-checked=true],[role=checkbox][aria-checked=true]'); };
    for (let i = 0; i < 2 && multi(); i++) { const m = multi(); m.tagName === 'INPUT' ? m.click() : click(m); await sleep(400); }
    if (multi()) throw 'não consegui desligar "várias respostas"';
    const got = eds().slice(1).map(x => lt(x.innerText)).filter(Boolean);
    if (JSON.stringify(got) !== JSON.stringify(ops.map(lt))) throw 'opções conferidas erradas: ' + got.join(' / ');
    if (!lt(eds()[0].innerText).includes(lt(`CARTA ${k}`))) throw 'pergunta conferida errada';
    if (!header().startsWith(c.gchk)) throw 'chat mudou';
    const b = dlg.querySelector('[aria-label="Enviar"]'); if (!b) throw 'sem botão enviar (enquete)';
    (b.closest('button,[role=button]') || b).click();
    if (!await wait(() => !dlg.isConnected, 8000)) throw 'janela da enquete não fechou depois de enviar';
  } catch (e) { await L.fecharDialogo(dlg); throw e; }
  await sleep(1500); L.toBottom();
  if (!await wait(() => { L.toBottom(); return L.rowOf(k); }, 20000)) throw 'enquete não apareceu no grupo';
};

// ---------- v0.7: @todos e "Começa aqui!" ----------
// limpa a caixa de mensagem (só usada depois de a gente mesmo ter digitado)
L.limparCaixa = async () => { for (let i = 0; i < 6; i++) { const b = document.querySelector('footer [contenteditable=true]'); if (!b || !b.innerText.trim()) return true;
  b.focus(); const sel = getSelection(), r = document.createRange(); r.selectNodeContents(b); sel.removeAllRanges(); sel.addRange(r);
  b.dispatchEvent(new InputEvent('beforeinput', { inputType: 'deleteContentBackward', bubbles: true, cancelable: true })); document.execCommand('delete'); await sleep(500); }
  // v0.10.3: se selecionar tudo e apagar não funcionou (menção/@ na caixa), apaga letra por letra do fim
  for (let i = 0; i < 400; i++) { const b = document.querySelector('footer [contenteditable=true]'); if (!b || !b.innerText.trim()) return true;
    b.focus(); const sel = getSelection(), r = document.createRange(); r.selectNodeContents(b); r.collapse(false); sel.removeAllRanges(); sel.addRange(r);
    b.dispatchEvent(new KeyboardEvent('keydown', { key: 'Backspace', bubbles: true })); document.execCommand('delete', false); await sleep(60); }
  return !document.querySelector('footer [contenteditable=true]')?.innerText.trim(); };
// digita "@todos" e escolhe a opção de mencionar todo mundo na lista do WhatsApp; se não aparecer, desiste (false)
// v0.10.3: no WhatsApp Web, digitando só "@" aparece o botão "todos / Mencione todos os membros do grupo"; clicando, a caixa fica "@all "
L.mencionarTodos = async box => {
  box.focus(); document.execCommand('insertText', false, '@');
  const achar = () => [...document.querySelectorAll('button,[role=button],[role=option],[role=listitem]')].find(e => e.offsetParent && !e.closest('#main [role=row]') && !e.closest('#pane-side') && /Mencione todos os membros|Mencionar todos|Mention everyone/i.test(e.innerText || ''));
  const opt = await wait(achar, 4000);
  if (!opt) return false;
  click(opt); await sleep(900);
  const b = document.querySelector('footer [contenteditable=true]') || box;
  return /^@(all|todos|everyone)\b/i.test(b.innerText.trim()) && !achar();
};
// manda no grupo uma mensagem começando com @todos (menção de verdade); se o WhatsApp não oferecer a menção, manda sem ela
L.sendTodos = async txt => {
  const c = L.cfg();
  // v2.54: marcação oculta (todo mundo marcado, sem @ no texto); se falhar, volta pro @todos pela tela
  if (U.__hidetag && U.__hidetag.ok()) { try { await U.__hidetag.enviar(c.grupo, '📢 ' + txt); return 'com marcação oculta'; } catch (e) { L.ev({ tipo: 'marcação oculta falhou', msg: String(e) }); } }
  await L.closePanel(); if (!await L.openChat(c.grupo, c.gchk)) throw 'nao abriu o grupo';
  const box = document.querySelector('footer [contenteditable=true]'); if (!box) throw 'sem caixa'; if (box.innerText.trim()) throw 'caixa com rascunho';
  let mencao = false;
  try { mencao = await L.mencionarTodos(box); } catch (e) {}
  if (!mencao) { await L.limparCaixa(); await L.sendHere('📢 ' + txt, c.gchk); L.ev({ tipo: '@todos sem menção (o WhatsApp não ofereceu)' }); return 'sem menção'; }
  const b2 = document.querySelector('footer [contenteditable=true]'); b2.focus();
  const sel = getSelection(), r = document.createRange(); r.selectNodeContents(b2); r.collapse(false); sel.removeAllRanges(); sel.addRange(r);
  const dt = new DataTransfer(); dt.setData('text/plain', ' ' + txt); b2.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
  await sleep(900);
  if (!header().startsWith(c.gchk)) throw 'chat mudou';
  if (!lt(b2.innerText).includes(lt(txt.split('\n')[0]).slice(0, 15))) { await L.limparCaixa(); await L.sendHere('📢 ' + txt, c.gchk); return 'sem menção (colagem falhou)'; }
  const s = document.querySelector('footer [aria-label="Enviar"]'); (s.closest('button,[role=button]') || s).click(); await sleep(1500);
  return 'com menção';
};
// responde (cita) a foto da carta k com um texto — usado no "Começa aqui!"
L.responderCarta = async (k, txt) => {
  const c = L.cfg();
  // v2.60: primeiro pelos módulos do WhatsApp (cita a foto da carta sem abrir menu); se não der, volta pro jeito pela tela
  if (U.__hidetag && U.__hidetag.ok()) {
    const re = new RegExp('Leil[aã]o #' + c.n + ' · Carta ' + k + '\\b', 'i');
    try { await U.__hidetag.responder(c.grupo, m => m.type === 'image' && re.test(m.caption || ''), txt); return 'citando (módulos)'; }
    catch (e) { L.ev({ tipo: 'resposta pelos módulos falhou', msg: String(e) }); }
  }
  await L.closePanel(); if (!await L.openChat(c.grupo, c.gchk)) throw 'nao abriu o grupo';
  const sc = L.scroller(); L.toBottom(); await sleep(700);
  let row = null; for (let i = 0; i < 60 && !(row = L.linhaFoto(reCarta(k))); i++) { if (L.passouInicio()) { await sleep(500); row = L.linhaFoto(reCarta(k)); break; } if (sc) sc.scrollTop -= 600; await sleep(350); }
  if (!row) L.toBottom();
  if (!row) throw 'não achei a foto da carta ' + k;
  row.scrollIntoView({ block: 'center' }); await sleep(500);
  const bolha = row.querySelector('[data-id]') || row;
  // v0.14.12: aceita o item pelo texto OU pelo aria-label (o WhatsApp mudou o menu e o texto ficou dentro de outro elemento)
  const ehResp = e => e.offsetParent && (/^(responder|reply)$/i.test((e.innerText || '').trim()) || /^(responder|reply)$/i.test((e.getAttribute('aria-label') || '').trim()));
  const acharResp = () => [...document.querySelectorAll('[role=application] li,[role=menuitem],[role=button],li,button,div[aria-label],span[aria-label]')].find(ehResp);
  const itensMenu = () => [...new Set([...document.querySelectorAll('[role=application] li,[role=menuitem],li[tabindex]')].filter(e => e.offsetParent).map(e => (e.innerText || e.getAttribute('aria-label') || '').trim()).filter(Boolean))].slice(0, 12).join(' / ');
  { const rb = bolha.getBoundingClientRect(), o = { bubbles: true, clientX: rb.x + rb.width / 2, clientY: rb.y + 20 };
    ['pointerover', 'pointerenter', 'mouseover', 'mouseenter', 'pointermove', 'mousemove'].forEach(t => bolha.dispatchEvent(new (t.startsWith('pointer') ? PointerEvent : MouseEvent)(t, o))); } await sleep(500);
  const seta = row.querySelector('[aria-label="Menu de contexto"],[aria-label="Mais opções"],[aria-label="Context menu"],[data-icon="down-context"],[data-icon="ic-chevron-down-menu"],[data-icon="down"],[data-icon="chevron-down"]') || [...row.querySelectorAll('[data-icon]')].find(e => /down|chevron/i.test(e.getAttribute('data-icon')));
  // v0.14.12: atalho do próprio WhatsApp — o botão "Responder" que aparece ao passar o mouse
  { const direto = [...row.querySelectorAll('[aria-label]')].find(e => /^(responder|reply)$/i.test(e.getAttribute('aria-label').trim()));
    if (direto) { click(direto.closest('button,[role=button]') || direto); await sleep(800); if (/Carta\s*\d/i.test(document.querySelector('footer')?.innerText || '')) { L.toBottom(); return L.sendHere(txt, c.gchk); } } }
  let it = null;
  if (seta) { click(seta.closest('button,[role=button]') || seta); it = await wait(acharResp, 2500); }
  if (!it) { const rc = bolha.getBoundingClientRect(); bolha.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true, view: W, button: 2, clientX: rc.x + rc.width / 2, clientY: rc.y + rc.height / 2 })); it = await wait(acharResp, 2500); }
  if (!it) { const im = itensMenu(); document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); document.body.click(); throw 'menu sem Responder' + (im ? ' (itens: ' + im + ')' : ' (menu não abriu)'); }
  click(it.closest('li,[role=menuitem],[role=button]') || it); await sleep(800);
  const box = document.querySelector('footer [contenteditable=true]');
  if (!box || box.innerText.trim()) throw 'caixa com rascunho';
  if (!/Carta\s*\d/i.test(document.querySelector('footer')?.innerText || '')) { L.ev({ tipo: 'resposta: não vi a citação no rodapé' }); }
  L.toBottom();
  return L.sendHere(txt, c.gchk);
};
L.avisoAntesMin = () => { const c = L.cfg(), dur = (T(c.fim) - T(c.inicio)) / 60000; return dur > 120 ? 60 : Math.max(2, Math.round(dur / 5)); };
L.msgInicio = () => { const c = L.cfg(); return `🔨 *LEILÃO #${c.n} COMEÇANDO AGORA!*${c.teste ? ' ⚠️ TESTE' : ''}\n🃏 ${L.ks().length} cartas · encerra ${fmtDia(T(c.fim))}\nAs cartas vêm logo abaixo 👇`; };
L.msgComecaAqui = () => { const c = L.cfg(); return `👆 *COMEÇA AQUI!* Carta 1 de ${L.ks().length}.\nRole pra baixo e vote na enquete de cada carta 🔨\n⏳ Encerra ${fmtDia(T(c.fim))}.`; };
// v2.63: lembrete da metade (marca todo mundo) e aviso por carta sem lance (responde a foto da carta, sem marcar)
L.msgMetade = () => { const c = L.cfg(); return `🔨 *Leilão #${c.n} na metade!*\n🃏 ${L.ks().length} cartas · encerra ${fmtDia(T(c.fim))}\nAinda dá tempo de dar seu lance: é só votar na enquete de cada carta 👆`; };
L.msgSemLance = k => { const cd = L.cfg().cartas[k] || {}, op = L.opcoes(k) || cd.opcoes || [], ini = op.length ? Math.min(...op) : null;
  return `😱 *Sem lance!* ${cd.nome || 'Carta ' + k}\n` + [cd.liga > 0 ? `Na Liga *${brl(cd.liga)}*` : null, ini != null ? `aqui a partir de *${brl(ini)}*` : null].filter(Boolean).join(' e ') + ' 🔨'; };
L.msgFaltaPouco = () => { const c = L.cfg(), m = L.avisoAntesMin(); return `⏰ *Falta ${m >= 60 ? (m / 60) + ' hora' + (m > 60 ? 's' : '') : m + ' min'} pro fim do Leilão #${c.n}!*\nEncerra às ${hm(T(c.fim))}. Última chance de dar seu lance 🔨`; };

// ---------- v0.9: @ de cada arrematante no grupo ----------
// No texto, {{@nome do voto}} vira menção de verdade (escolhida na lista do @ do WhatsApp). Se não achar a pessoa na lista, vai só o primeiro nome.
const MARCA = /\{\{@([^}]+)\}\}/g;
L.semMarcas = t => String(t).replace(MARCA, (m, n) => primeiroNome(n) || 'arrematante');
const caretFim = el => { el.focus(); const s = getSelection(), r = document.createRange(); r.selectNodeContents(el); r.collapse(false); s.removeAllRanges(); s.addRange(r); };
const colar = async (el, t) => { if (!t) return; caretFim(el); const dt = new DataTransfer(); dt.setData('text/plain', t); el.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true })); await sleep(500); };
L.inserirMencao = async (box, nome) => {
  if (nome === 'Você') { await colar(box, 'Gabriel'); return false; }
  const q = String(nome).replace(/^[~\s]+/, '').split(/\s+/)[0];
  caretFim(box); document.execCommand('insertText', false, '@' + q); await sleep(1500);
  const opts = [...document.querySelectorAll('button,[role=option],[role=listitem],[role=button],div[tabindex]')]
    .filter(e => e.offsetParent && !e.closest('#main [role=row]') && !e.closest('#pane-side') && !e.closest('footer [contenteditable]') && (e.innerText || '').trim() && (e.innerText || '').length < 120);
  const nomeDe = e => ((e.querySelector('span[title]')?.getAttribute('title')) || (e.innerText || '').split('\n')[0]).trim();
  const alvo = opts.find(e => nomeDe(e) === nome) || opts.find(e => lt(nomeDe(e)) === lt(nome));
  if (alvo) { click(alvo.closest('[role=option],[role=listitem],[role=button]') || alvo); await sleep(700); return true; }
  // não achou: apaga o "@xxx" digitado e põe o primeiro nome
  caretFim(box); for (let i = 0; i < q.length + 1; i++) document.execCommand('delete'); await sleep(300);
  await colar(box, primeiroNome(nome) || 'arrematante'); return false;
};
L.sendGroupM = async txt => {
  if (!MARCA.test(txt)) return L.sendGroup(txt);
  MARCA.lastIndex = 0;
  const c = L.cfg(); await L.closePanel(); if (!await L.openChat(c.grupo, c.gchk)) throw 'nao abriu o grupo';
  const box = document.querySelector('footer [contenteditable=true]'); if (!box || box.innerText.trim()) throw 'caixa com rascunho';
  let ok = 0, falha = 0;
  try {
    const partes = String(txt).split(/(\{\{@[^}]+\}\})/);
    for (const p of partes) {
      const m = p.match(/^\{\{@([^}]+)\}\}$/);
      if (m) { (await L.inserirMencao(document.querySelector('footer [contenteditable=true]'), m[1])) ? ok++ : falha++; }
      else await colar(document.querySelector('footer [contenteditable=true]'), p);
    }
    await sleep(600);
    if (!header().startsWith(c.gchk)) throw 'chat mudou';
    const b = document.querySelector('footer [aria-label="Enviar"]'); (b.closest('button,[role=button]') || b).click(); await sleep(1500);
  } catch (e) { await L.limparCaixa(); L.ev({ tipo: 'menções falharam, mandei com primeiro nome', msg: String(e) }); return L.sendGroup(L.semMarcas(txt)); }
  if (falha) L.ev({ tipo: 'menção não achada', ok, falha });
  return true;
};

// ---------- imagens (v0.4) ----------
const gmBlob = url => new Promise((res, rej) => {
  if (typeof GM_xmlhttpRequest === 'undefined') return rej('sem GM_xmlhttpRequest');
  GM_xmlhttpRequest({ method: 'GET', url, responseType: 'blob', timeout: 25000,
    onload: r => (r.status === 200 && r.response && r.response.size > 1000) ? res(r.response) : rej('http ' + r.status),
    onerror: () => rej('rede'), ontimeout: () => rej('timeout') });
});
const IDB = W.indexedDB || indexedDB;
const idb = () => new Promise((res, rej) => { const q = IDB.open('malori_leilao', 1); q.onupgradeneeded = () => q.result.createObjectStore('img'); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); });
const idbGet = async k => { const db = await idb(); return new Promise(r => { const q = db.transaction('img').objectStore('img').get(k); q.onsuccess = () => r(q.result || null); q.onerror = () => r(null); }); };
const idbPut = async (k, v) => { const db = await idb(); return new Promise(r => { const t = db.transaction('img', 'readwrite'); t.objectStore('img').put(v, k); t.oncomplete = () => r(true); t.onerror = () => r(false); }); };
const idbClear = async () => { const db = await idb(); return new Promise(r => { const t = db.transaction('img', 'readwrite'); t.objectStore('img').clear(); t.oncomplete = () => r(true); t.onerror = () => r(false); }); };
L.imgs = {}; L.imgFonte = {};
// v0.17.0 (09/12): fotos do SITE primeiro. Cópia das fotos do site no GitHub (fotos/cartas/) + indice.json (código → [idioma, arquivo, nome]).
// Só usa a foto do site se o código bate, o idioma bate (quando conhecido) e o nome do Pokémon aparece no nome do produto.
const SITE_FOTOS = 'https://raw.githubusercontent.com/gabmaloristore-ops/malori-whatsapp/main/fotos/cartas/';
L.siteIdx = null;
L.carregarSiteIdx = async (forcar) => {
  try { const c = JSON.parse(localStorage.malori_site_idx || 'null'); if (!forcar && c && Date.now() - c.ts < 3 * 3600e3) return (L.siteIdx = c.idx); } catch (e) {}
  try { const t = await gmText(SITE_FOTOS + 'indice.json?t=' + Date.now()); L.siteIdx = JSON.parse(t); localStorage.malori_site_idx = JSON.stringify({ ts: Date.now(), idx: L.siteIdx }); } catch (e) { console.warn('[leilão] índice de fotos do site:', e); }
  return L.siteIdx;
};
const idiomaChave = v => { const s = String(v || 'PT').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase(); return /^(CN|CH|ZH)/.test(s) ? 'CN' : /^(JP|JA)/.test(s) ? 'JP' : /^(EN|IN)/.test(s) ? 'EN' : /^(KR|KO|CO)/.test(s) ? 'KR' : 'PT'; };
L.fotoSiteDe = k => {
  const idx = L.siteIdx; if (!idx) return null;
  const [nome, cod] = L.partes(k), cd = L.cfg().cartas[k];
  return L.fotoPropria({ carta: nome, codigo: cd.cod || cod, estado: cd.estado, idioma: cd.idioma });
};
// v3.52: só foto tirada pelo Gabriel. No indice.json ela tem 5 campos: [idioma, arquivo, nome, estado, 'propria'] (as antigas, da Liga, têm 3).
// Código, idioma e estado têm que bater (foto de carta NM não serve pra SP). Gem Pack (CBB) é sempre chinês, mesmo sem idioma na planilha.
L.fotoPropria = ({ carta, codigo, estado, idioma }) => {
  const idx = L.siteIdx; if (!idx) return null;
  const cod = String(codigo || '').replace(/[()\s]/g, '').toUpperCase(), lista = idx[cod]; if (!lista) return null;
  const junto = s => chaveN(s).replace(/ /g, ''), poke = junto(chaveN(String(carta).replace(/\(.*?\)/g, ' ')).split(' ')[0]);
  const id = v => /^CBB/.test(cod) ? 'CN' : idiomaChave(v), est = v => String(v || 'NM').trim().toUpperCase();
  const f = lista.find(([l, , n, e, tipo]) => tipo === 'propria' && id(l) === id(idioma) && est(e) === est(estado) && (!poke || junto(n).includes(poke)));
  return f ? SITE_FOTOS + f[1] : null;
};
L.fontes = k => {
  const c = L.cfg(), cd = c.cartas[k], out = [].concat(cd.img || []);
  const site = L.fotoSiteDe(k); if (site) out.push(site);
  return out;
};
const gmText0 = url => new Promise((res, rej) => {
  if (typeof GM_xmlhttpRequest === 'undefined') return rej('sem GM_xmlhttpRequest');
  GM_xmlhttpRequest({ method: 'GET', url, timeout: 30000, onload: r => r.status === 200 ? res(r.responseText) : rej('http ' + r.status), onerror: () => rej('rede'), ontimeout: () => rej('timeout') });
});
// v3.59: o Google responde "http 429" quando a planilha é lida muitas vezes seguidas (cada ficha do menu lê 5 abas). Agora as leituras vão
// uma por vez, a mesma aba lida há menos de 30 s não é baixada de novo e, no 429, todas esperam e tentam mais 3 vezes.
const PLAN = { memo: {}, indo: {}, fila: Promise.resolve(), livre: 0, espera: [4000, 10000, 20000], vale: 30000, folga: 300 };
const dorme = ms => new Promise(r => setTimeout(r, ms));
const planLer = async url => { for (let i = 0; ; i++) {
  const falta = PLAN.livre - Date.now(); if (falta > 0) await dorme(falta);
  try { const t = await gmText0(url + '&t=' + Date.now()); PLAN.livre = Date.now() + PLAN.folga; return t; }
  catch (e) { if (!/^http (429|5\d\d)$/.test(e)) throw e; if (i >= PLAN.espera.length) throw e === 'http 429' ? 'o Google está limitando as leituras da planilha. Tenta de novo em 1 minuto' : e; PLAN.livre = Date.now() + PLAN.espera[i]; } } };
const gmText = url => { if (!/docs\.google\.com\/spreadsheets\/d\/[^/]+\/export\?format=csv/.test(url)) return gmText0(url);
  const k = url.replace(/&t=\d+$/, ''), m = PLAN.memo[k]; if (m && Date.now() - m.ts < PLAN.vale) return Promise.resolve(m.t); if (PLAN.indo[k]) return PLAN.indo[k];
  const p = PLAN.indo[k] = PLAN.fila.then(() => planLer(k)).then(t => { delete PLAN.indo[k]; if (t.trim() && !/^\s*<!DOCTYPE|<html/i.test(t)) PLAN.memo[k] = { ts: Date.now(), t }; return t; }, e => { delete PLAN.indo[k]; throw e; });
  PLAN.fila = p.catch(() => {}); return p; };
// v0.5: link da imagem oficial na página da carta na Liga (o HTML traz o container-zoom com a imagem do repositorio.sbrauble.com)
L.ligaPage = (carta, cod) => 'https://www.ligapokemon.com.br/?view=cards/card&tipo=1&card=' + encodeURIComponent(`${carta} (${cod})`);
// v0.14.17 (03/12): acharParceiro: 2 títulos por linha, campo tem/busca, desempate por nome igual, erro com nomes curtos.
// v0.14.16 (02/12): comando repetido vale (marca com horário); automático espera 15 min após /cancelarleilao.
// v0.14.15 (02/12): LIGA_EDICAO — foto da edição certa (Pikachu 001/024 = Legendary Celebration, não V Starter Set).
// v0.14.14 (02/12): /parceiros.
// v0.14.13 (02/12): /divulga <grupo> ok · /divulga <grupo> cancelar (por grupo, vale só pro dia).
// v0.14.12 (02/12): Responder achado pelo aria-label/botão direto; erro mostra os itens do menu; 1 carta = sem COMEÇA AQUI.
// v0.14.11 (02/12): + [ARX] Pokémon TCG - Leilões na divulgação.
// v0.14.10 (02/12): prévia da divulgação não saía num dia novo (pv e pedido vazios eram tratados como 'já enviada').
// v0.14.9: a Liga começa a recusar depois de ~14 páginas seguidas (leilão #16: as 10 últimas cartas do Ney ficaram de fora).
// Agora espera 1,2 s entre páginas e tenta de novo até 3x (3 s, 8 s) antes de desistir.
// v0.14.15: cartas cujo código existe em mais de uma edição na Liga → qual edição usar pra foto
const LIGA_EDICAO = [
  { cod: '001/024', nome: /chin|csdc/i, edicao: /Legendary Celebration/i }, // Pikachu chinês do Ney (não o V Starter Set japonês)
];
L.ligaImgDe = async (carta, cod) => {
  // v0.16.1: nome sem parênteses e conferência do nome na página da Liga
  const cartaOrig = carta; carta = String(carta || '').replace(/\s*\([^)]*\)/g, '').replace(/\s+/g, ' ').trim() || String(cartaOrig || '');
  const alvo = chaveN(carta).split(' ')[0] || chaveN(carta), bate = txt => (' ' + chaveN(txt) + ' ').includes(' ' + alvo + ' '); // 1ª palavra (nome do Pokémon): "Uxie LV.55" ↔ "Uxie", "Arceus VSTAR" ↔ "Arceus-VSTAR"
  for (let i = 0; i < 3; i++) {
    const esp = (L.ultLiga || 0) + 1200 - Date.now(); if (esp > 0) await sleep(esp); L.ultLiga = Date.now();
    try { const h = await gmText(L.ligaPage(carta, cod));
      // v0.14.15: quando a Liga devolve uma LISTA (mesmo código em edições diferentes), escolhe pela edição certa
      const ed = LIGA_EDICAO.find(x => x.cod === String(cod).replace(/[()]/g, '').trim() && (!x.nome || x.nome.test(carta)));
      if (ed) { const re = /(\/\/repositorio\.sbrauble\.com\/arquivos\/in\/[^'")\s]+\.(?:jpg|png|webp))/gi, ms = [...h.matchAll(re)];
        for (let j = 0; j < ms.length; j++) { const trecho = h.slice(ms[j].index, j + 1 < ms.length ? ms[j + 1].index : ms[j].index + 3000).replace(/<[^>]+>/g, ' ');
          if (ed.edicao.test(trecho)) return 'https:' + ms[j][1]; }
        L.ev({ tipo: 'Liga: não achei a edição certa na lista', carta, cod }); }
      const tit = ((h.match(/<title>([^<]*)/i) || [])[1] || '').replace(/&amp;/g, '&');
      if (/^\s*Busca/i.test(tit) || !h.includes('container-zoom')) {
        // página de LISTA (a Liga não tem a carta exata com esse código): só aceita imagem cujo trecho tenha o nome da carta
        const corpo = h.slice(Math.max(0, h.search(/Itens encontrados/i))), re = /(\/\/repositorio\.sbrauble\.com\/arquivos\/in\/pokemon_bkp\/cd\/[^'")\s]+\.(?:jpg|png|webp))/gi, ms = [...corpo.matchAll(re)].filter((m, j, a) => !j || m[1] !== a[j - 1][1]);
        for (let j = 0; j < ms.length; j++) { const ate = j + 1 < ms.length ? ms[j + 1].index : ms[j].index + 6000, lc = corpo.toLowerCase().indexOf('lista de compras', ms[j].index), tr = corpo.slice(ms[j].index, lc > 0 && lc < ate ? lc : ate).replace(/<[^>]+>/g, ' ');
          if (bate(tr) && tr.includes(String(cod).split('/')[0])) return 'https:' + ms[j][1]; }
        L.ev({ tipo: 'Liga: carta não encontrada (lista sem essa carta)', carta: cartaOrig, cod }); return null; }
      if (!bate(tit)) { L.ev({ tipo: 'Liga: página é de outra carta', carta: cartaOrig, cod, pagina: tit.slice(0, 80) }); return null; }
      const m = h.match(/id="container-zoom"[^>]*background-image:\s*url\(\s*['"]?([^'")]+)/) || h.match(/(\/\/repositorio\.sbrauble\.com\/arquivos\/in\/[^'")\s]+\.(?:jpg|png|webp))/i);
      if (m) return m[1].startsWith('//') ? 'https:' + m[1] : m[1];
    } catch (e) { L.ev({ tipo: 'Liga falhou', carta, cod, tentativa: i + 1, msg: String(e) }); }
    await sleep(i === 0 ? 3000 : 8000);
  }
  return null;
};
L.img = async k => {
  if (L.imgs[k]) return L.imgs[k];
  const key = L.cfg().n + ';' + k + ';' + L.cfg().cartas[k].nome; let blob = null, fonte = 'cache';
  try { blob = await idbGet(key); } catch (e) {}
  if (!blob && !L.siteIdx) await L.carregarSiteIdx();
  if (!blob) for (const u of L.fontes(k)) {
    try { blob = await gmBlob(u); fonte = u; try { await idbPut(key, blob); } catch (e) {} break; }
    catch (e) { L.ev({ tipo: 'imagem falhou', carta: k, url: u, msg: String(e) }); }
  }
  let bmp = null; if (blob) try { bmp = await createImageBitmap(blob); } catch (e) { L.ev({ tipo: 'imagem inválida', carta: k }); }
  L.imgFonte[k] = bmp ? fonte : 'sem imagem'; if (bmp) L.imgs[k] = bmp;
  return bmp;
};
L.preparar = async () => { await L.carregarSiteIdx(); const out = {}; for (const k of L.ks()) { await L.img(k); out[k] = L.imgFonte[k]; } return out; };
L.limparImagens = async () => { L.imgs = {}; L.imgFonte = {}; await idbClear(); return 'imagens apagadas do cache'; };

// ---------- desenho (canvas) ----------
const F = (w, s) => `${w} ${s}px Arial, Helvetica, sans-serif`;
const rr = (x, X, Y, w, h, r) => { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); };
const quebra = (x, txt, maxW, maxL) => {
  const ws = String(txt).split(/\s+/), ls = []; let cur = '';
  for (const w of ws) { const t = cur ? cur + ' ' + w : w; if (x.measureText(t).width <= maxW) cur = t; else { if (cur) ls.push(cur); cur = w; if (x.measureText(w).width > maxW) return null; } }
  if (cur) ls.push(cur); return ls.length <= maxL ? ls : null;
};
// maior fonte em que o texto cabe em maxL linhas; se não couber nem na menor, corta com "…"
const caber = (x, txt, maxW, maxL, sizes, peso) => {
  for (const s of sizes) { x.font = F(peso, s); const ls = quebra(x, txt, maxW, maxL); if (ls) return { s, ls }; }
  const s = sizes[sizes.length - 1]; x.font = F(peso, s); let t = String(txt);
  while (t.length > 3 && !quebra(x, t + '…', maxW, maxL)) t = t.slice(0, -1);
  return { s, ls: quebra(x, t + '…', maxW, maxL) || [t] };
};
const desenhaCarta = (x, img, bx, by, bw, bh, raio) => {
  let w = bw, h = bh;
  if (img) { const s = Math.min(bw / img.width, bh / img.height); w = img.width * s; h = img.height * s; }
  else { const s = Math.min(bw / 5, bh / 7); w = 5 * s; h = 7 * s; }
  const dx = bx + (bw - w) / 2, dy = by + (bh - h) / 2;
  x.save(); x.shadowColor = 'rgba(0,0,0,.6)'; x.shadowBlur = 30; x.shadowOffsetY = 10; rr(x, dx, dy, w, h, raio); x.fillStyle = '#1f2937'; x.fill(); x.restore();
  x.save(); rr(x, dx, dy, w, h, raio); x.clip();
  if (img) x.drawImage(img, dx, dy, w, h);
  else { const g = x.createLinearGradient(dx, dy, dx + w, dy + h); g.addColorStop(0, '#334155'); g.addColorStop(1, '#0f172a'); x.fillStyle = g; x.fillRect(dx, dy, w, h); x.font = F(400, Math.round(w / 3)); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff'; x.fillText('🃏', dx + w / 2, dy + h / 2); x.textBaseline = 'alphabetic'; }
  x.restore();
};
const arquivo = (cv, nome) => new Promise(res => cv.toBlob(b => res(new File([b], nome, { type: 'image/jpeg' })), 'image/jpeg', 0.92));
// banner de uma carta: 1200×760, carta à esquerda, dados à direita
L.banner = async k => {
  const c = L.cfg(), cd = c.cartas[k], o = L.opcoes(k), [nome, cod] = L.partes(k), img = await L.img(k);
  const Wd = 1200, H = 760, cv = document.createElement('canvas'); cv.width = Wd; cv.height = H; const x = cv.getContext('2d');
  const g = x.createRadialGradient(300, 380, 60, 300, 380, 950); g.addColorStop(0, '#1e3a8a'); g.addColorStop(1, '#0b1020'); x.fillStyle = g; x.fillRect(0, 0, Wd, H);
  desenhaCarta(x, img, 50, 40, 480, 680, 18);
  const X0 = 590, MW = 570; let y = 70; x.textAlign = 'left';
  const tag = `🔨 LEILÃO #${c.n} · CARTA ${k}`; x.font = F(900, 26); const tw = x.measureText(tag).width + 44;
  rr(x, X0, y, tw, 52, 26); x.fillStyle = '#facc15'; x.fill(); x.fillStyle = '#111'; x.fillText(tag, X0 + 22, y + 36); y += 52 + 24;
  const t = caber(x, nome, MW, 3, [64, 58, 52, 46, 40, 36], 800); x.font = F(800, t.s); x.fillStyle = '#fff';
  for (const ln of t.ls) { y += t.s * 1.08; x.fillText(ln, X0, y); }
  y += 14;
  const sub = [cod, cd.colecao].filter(Boolean).join(' · ');
  if (sub) { y += 34; x.font = F(400, 26); x.fillStyle = 'rgba(255,255,255,.8)'; x.fillText(sub, X0, y); }
  y += 48; x.font = F(400, 28); x.fillStyle = '#fff'; x.fillText(`${L.idioma(k)} · ✨ ${cd.estado || 'NM'}`, X0, y);
  if (cd.liga) { y += 62; x.font = F(400, 34); x.fillStyle = '#fff'; x.fillText('Liga: ', X0, y); const lw = x.measureText('Liga: ').width; x.font = F(800, 34); x.fillStyle = '#4ade80'; x.fillText(brl(Number(cd.liga)), X0 + lw, y); }
  y += 52; x.font = F(400, 30); x.fillStyle = 'rgba(255,255,255,.92)'; x.fillText(`Lance inicial: ${brl(o[0])}`, X0, y);
  y += 46; x.font = F(700, 30); x.fillStyle = '#facc15'; x.fillText(`⚡ Arremate: ${brl(o[5])}`, X0, y);
  x.font = F(400, 22); x.fillStyle = 'rgba(255,255,255,.6)'; x.fillText('malori TCG · vote na enquete abaixo 👇', X0, H - 48);
  return arquivo(cv, `leilao${c.n}-carta${k}.jpg`);
};
// idioma/estado iguais em todas as cartas? (aí vai uma vez só no topo / no fim do texto)
L.comum = () => { const ks = L.ks(), id = ks.map(L.idioma), es = ks.map(k => L.cfg().cartas[k].estado || 'NM'); return { idioma: id.every(v => v === id[0]) ? id[0] : null, estado: es.every(v => v === es[0]) ? es[0] : null }; };
// "Quarta 18/11 · 20h"
const diaCurto = (t, sep = ' · ') => { const d = new Date(t), w = d.toLocaleDateString('pt-BR', { weekday: 'long' }).replace('-feira', ''), m = d.getMinutes(); return `${w[0].toUpperCase() + w.slice(1)} ${dm(t)}${sep}${d.getHours()}h${m ? String(m).padStart(2, '0') : ''}`; };
// grade com todas as cartas — formato EXATO do spoiler do leilão #2 (teste, 18/11), aprovado pelo Gabriel:
// até 6 cartas numa fileira; com mais, grade (7–8 → 4 col., 9–10 → 5, 11–12 → 4, 13–20 → 5, 21+ → 6); no topo selo amarelo + data grande do lado,
// selo TESTE vermelho à direita, linha "Aqui no grupo · 24h de leilão · Português · NM"; embaixo de cada carta nome, código e lance inicial em verde
L.grade = async modo => {
  const c = L.cfg(), ks = L.ks(), n = ks.length, ini = T(c.inicio), fim = T(c.fim), cm = L.comum();
  for (const k of ks) await L.img(k);
  // até 6 cartas: uma fileira (igual ao teste); mais que isso: grade com cartas grandes o bastante pra ver no celular
  const porLinha = n <= 6 ? n : n <= 8 ? 4 : n <= 10 ? 5 : n <= 12 ? 4 : n <= 15 ? 5 : n <= 20 ? 5 : 6, rows = Math.ceil(n / porLinha);
  const Wd = 1600, pad = 30, gap = 10, cw = (Wd - 2 * pad - (porLinha - 1) * gap) / porLinha, ch = Math.round(cw * 1.4);
  const fs = Math.max(13, Math.min(22, Math.round(cw * 0.075))), txtH = Math.round(fs * 4.6), top = 150;
  const H = top + rows * (ch + txtH) + (rows - 1) * 14 + 26;
  const cv = document.createElement('canvas'); cv.width = Wd; cv.height = H; const x = cv.getContext('2d');
  const g = x.createRadialGradient(Wd / 2, H * 0.25, 0, Wd / 2, H * 0.25, Wd * 0.7); g.addColorStop(0, '#1e3a8a'); g.addColorStop(1, '#0b1020'); x.fillStyle = g; x.fillRect(0, 0, Wd, H);
  // topo: selo amarelo + data na mesma linha, TESTE à direita
  x.textBaseline = 'middle'; x.textAlign = 'left';
  const tag = modo === 'spoiler' ? `👀 SPOILER · LEILÃO #${c.n}` : `🔨 LEILÃO #${c.n}`;
  x.font = F(900, 28); const tw = x.measureText(tag).width + 44;
  rr(x, pad, 26, tw, 54, 27); x.fillStyle = '#facc15'; x.fill(); x.fillStyle = '#111'; x.fillText(tag, pad + 22, 54);
  x.font = F(700, 40); x.fillStyle = '#fff'; x.fillText(modo === 'spoiler' ? (c.rapido && !L.aprovado() ? `Abre ${c.rapido.abreEmMin} min depois do /ok` : diaCurto(ini)) : `Até ${diaCurto(fim).replace(/^./, s2 => s2.toLowerCase())}`, pad + tw + 22, 54);
  if (c.teste) { x.font = F(900, 26); try { x.letterSpacing = '3px'; } catch (e) {} const w2 = x.measureText('TESTE').width + 40; rr(x, Wd - pad - w2, 30, w2, 48, 10); x.fillStyle = '#ef4444'; x.fill(); x.fillStyle = '#fff'; x.fillText('TESTE', Wd - pad - w2 + 20, 55); try { x.letterSpacing = '0px'; } catch (e) {} }
  const h = durFmt(fim - ini), extra = [cm.idioma, cm.estado].filter(Boolean).join(' · ');
  x.font = F(400, 22); x.fillStyle = 'rgba(255,255,255,.85)';
  x.fillText(modo === 'spoiler' ? `Aqui no grupo · ${h} de leilão${extra ? ' · ' + extra : ''}` : `Vote na enquete de cada carta · maior lance leva${extra ? ' · ' + extra : ''}`, pad, 108);
  x.textBaseline = 'alphabetic';
  // cartas lado a lado
  ks.forEach((k, i) => {
    const r = Math.floor(i / porLinha), ci = i % porLinha, naLinha = Math.min(porLinha, n - r * porLinha);
    const x0 = (Wd - (naLinha * cw + (naLinha - 1) * gap)) / 2 + ci * (cw + gap), y0 = top + r * (ch + txtH + 14), cx = x0 + cw / 2;
    desenhaCarta(x, L.imgs[k] || null, x0, y0, cw, ch, 8);
    const rb = Math.max(12, Math.round(cw * 0.065));
    x.beginPath(); x.arc(x0 + rb * 0.6, y0 + rb * 0.6, rb, 0, Math.PI * 2); x.fillStyle = '#facc15'; x.fill();
    x.fillStyle = '#111'; x.font = F(900, Math.round(rb * (k >= 10 ? 0.9 : 1.15))); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(k), x0 + rb * 0.6, y0 + rb * 0.65); x.textBaseline = 'alphabetic';
    const [nome, cod] = L.partes(k), cd = c.cartas[k], dif = [!cm.idioma && L.idioma(k), !cm.estado && (cd.estado || 'NM')].filter(Boolean).join(' · ');
    let y = y0 + ch + fs * 1.4;
    const t = caber(x, nome, cw - 4, 1, [fs, fs - 1, fs - 2, fs - 3, fs - 4], 700); x.font = F(700, t.s); x.fillStyle = '#fff'; x.fillText(t.ls[0], cx, y);
    y += fs * 1.05; x.font = F(400, Math.round(fs * 0.8)); x.fillStyle = 'rgba(255,255,255,.75)'; x.fillText([cod, dif].filter(Boolean).join(' · '), cx, y);
    y += fs * 1.35; x.font = F(700, Math.round(fs * 0.95)); x.fillStyle = '#4ade80'; x.fillText(`Lance inicial ${brl(L.opcoes(k)[0])}`, cx, y);
  });
  return arquivo(cv, `leilao${c.n}-${modo}.jpg`);
};
L.verBanner = async (k = 1) => { const f = await L.banner(k); W.open(URL.createObjectURL(f)); return L.imgFonte[k]; };
L.verGrade = async (modo = 'spoiler') => { const f = await L.grade(modo); W.open(URL.createObjectURL(f)); return { ...L.imgFonte }; };

// ---------- textos da postagem (v0.4) ----------
L.msgRegras = () => {
  const c = L.cfg();
  return [`🔨 *LEILÃO #${c.n} · malori TCG*`, '',
    '📌 *Como funciona*',
    '• Cada carta tem uma foto e uma enquete logo abaixo.',
    '• Vote no valor que você quer pagar. O maior lance leva.',
    '• 💥 Votou no *maior valor da enquete*? Arrematou na hora!',
    '• Empate: leva quem votou primeiro.',
    `• Encerramento: ${fmtDia(T(c.fim))}.`,
    `• ⚡ Se todas as cartas forem arrematadas, o leilão encerra ${c.esperaTodasMin != null ? c.esperaTodasMin : 2} min depois do último arremate.`, '',
    '⚖️ *Regras*',
    '• Voto é compromisso: honre seus lances.',
    '• Marcou sem querer? Você tem *até 1 minuto* pra tirar o voto e avisar o adm.',
    '• Depois disso, não retire nem baixe seu voto. Trocas são registradas e quem não respeitar pode ser removido do grupo e denunciado à comunidade.', '',
    '💳 *Pagamento e envio*',
    `• Pix em até *${c.prazoDias || 7} dias* após o fim do leilão.`,
    '• Cartão parcelado, com a taxa da maquininha por conta do comprador.',
    '• Frete por conta do comprador, calculado pelo CEP.',
    '• 🛍️ Pode deixar na *sacolinha* (pago) pelo tempo que quiser e enviar tudo junto depois.',
    '• Cartas a partir de R$ 50 vão com toploader.', '',
    'Boa sorte! 🍀'].join('\n');
};
// texto do spoiler — EXATO do leilão #2 (teste, 18/11), aprovado pelo Gabriel
L.capSpoiler = () => {
  const c = L.cfg(), ini = T(c.inicio), fim = T(c.fim), d = new Date(ini), m = d.getMinutes();
  const w = d.toLocaleDateString('pt-BR', { weekday: 'long' }).replace('-feira', ''), hora = `${d.getHours()}h${m ? String(m).padStart(2, '0') : ''}`;
  return [`👀 *SPOILER · LEILÃO #${c.n} · malori TCG*${c.teste ? ' ⚠️ TESTE' : ''}`, '',
    `🗓️ ${diaCurto(ini, ' às ')}, aqui no grupo`,
    `⏳ ${durFmt(fim - ini)} de leilão (até ${diaCurto(fim, ' às ').replace(/^./, s => s.toLowerCase())})`, '',
    'Marca aquele amigo que tá precisando de uma dessas 👀',
    `${w[0].toUpperCase() + w.slice(1)}, ${hora}. Não vai dormir no ponto ⏰`].join('\n');
};
L.capGrade = () => `🃏 *Cartas do Leilão #${L.cfg().n}*\nCada uma vem logo abaixo, com foto e enquete 👇`;
L.capCarta = k => { const c = L.cfg(); return `🃏 *Leilão #${c.n} · Carta ${k}* — ${c.cartas[k].nome}\n👇 Vote na enquete abaixo`; };
const reCarta = k => new RegExp(`Leil[ãa]o #${L.cfg().n} · Carta ${k} —[^\\n]*\\n[\\s\\S]{0,40}Vote na enquete`, 'i');
// v0.10.2: marco do início do leilão atual (aviso de começo ou regras) — a rolagem pra cima para aqui
const reInicioLeilao = () => new RegExp(`LEIL[ÃA]O #${L.cfg().n} (COMEÇANDO|· malori TCG)`, 'i');
L.passouInicio = () => [...document.querySelectorAll('#main [role=row]')].some(r => reInicioLeilao().test(r.innerText));
const reGrade = () => new RegExp(`Cartas do Leil[ãa]o #${L.cfg().n}`, 'i');
const reSpoiler = () => new RegExp(`SPOILER · LEIL[ÃA]O #${L.cfg().n}`, 'i');
L.listaCartas = () => L.ks().map(k => {
  const cd = L.cfg().cartas[k], o = L.opcoes(k) || [];
  const lucro = cd.custo != null && o.length ? ` · custo ${brl(cd.custo)} (lucro ${brl(Math.round((o[0] - cd.custo) * 100) / 100)}–${brl(Math.round((o[5] - cd.custo) * 100) / 100)})` : '';
  return `${k}. ${cd.nome}${cd.consig ? ' · 🤝 consignado ' + (cd.dono || '') : ''}${cd.liga ? ' · Liga ' + brl(Number(cd.liga)) : ''} · ${o.map(num).join('/')}${lucro} · 📷 ${L.imgFonte[k] ? (L.imgFonte[k] === 'sem imagem' ? '❌ sem foto' : 'ok') : '?'}`;
});
L.previaAbertura = () => { const c = L.cfg(); return { checar: L.checar(), spoiler: c.spoiler === false ? '(sem spoiler)' : { quando: new Date(c.spoiler ? T(c.spoiler) : T(c.inicio) - 2 * 864e5).toLocaleString('pt-BR'), legenda: L.capSpoiler() }, regras: L.msgRegras(), grade: L.capGrade(), cartas: L.ks().map(k => ({ k, legenda: L.capCarta(k), pergunta: L.pergunta(k), opcoes: L.opcoes(k), arremate: L.maxDe(k) })), log: L.log().post || null }; };

// ---------- postagem (v0.4) ----------
const setPost = o => { const l = L.log(); l.post = { ...(l.post || {}), ...o }; L.save(l); };
const setPostCarta = (k, o) => { const l = L.log(); l.post = l.post || {}; l.post.cartas = l.post.cartas || {}; l.post.cartas[k] = { ...(l.post.cartas[k] || {}), ...o }; L.save(l); };
L.lock = async fn => { ms.busy = true; L.running = true; try { return await fn(); } finally { await L.closePanel(); ms.busy = false; L.running = false; } };
L.spoilerCore = async () => {
  if (LEILAO_TRAVADO) return MSG_TRAVADO; // v3.53
  const c = L.cfg();
  await L.preparar();
  try {
    await L.closePanel(); if (!await L.openChat(c.grupo, c.gchk)) throw 'nao abriu o grupo';
    L.toBottom(); await sleep(800);
    if (!L.linhaFoto(reSpoiler())) await L.sendFoto(await L.grade('spoiler'), L.capSpoiler());
    setPost({ spoiler: now() }); L.ev({ tipo: 'SPOILER postado' });
  } catch (e) {
    const p = L.log().post || {}; setPost({ spoilerTent: (p.spoilerTent || 0) + 1 }); L.ev({ tipo: 'ERRO spoiler', msg: String(e) });
    if ((p.spoilerTent || 0) + 1 >= 3) { setPost({ spoiler: 'falhou' }); await L.pv(`🤖 Leilão #${c.n}: não consegui postar o spoiler (${e}). Desisti depois de 3 tentativas; rode __leilao.spoiler() se quiser.`); }
    return 'spoiler falhou';
  }
  const ch = L.checar();
  await L.pv([`🤖 Leilão #${c.n}${c.teste ? ' (TESTE)' : ''}: spoiler postado no grupo.`,
    `Abre ${fmtDia(T(c.inicio))} · fecha ${fmtDia(T(c.fim))}.`, '', ...L.listaCartas(),
    ...(ch.avisos.length ? ['', ...ch.avisos.map(a => '⚠️ ' + a)] : []),
    '', `Na abertura posto sozinho: regras → grade → foto + enquete de cada carta. ${AVISO_GRUPO_MIN} min antes te lembro de fechar o grupo.`].join('\n'));
  return 'spoiler postado';
};
L.abrirCore = async () => {
  if (LEILAO_TRAVADO && !(L.log().post || {}).comecou) return MSG_TRAVADO; // v3.53: os que já abriram terminam normal
  const c = L.cfg(); let p = L.log().post || {};
  setPost({ comecou: p.comecou || now(), tentativas: (p.tentativas || 0) + 1 });
  const passo = { atual: '' };
  try {
    if (c.auto && !(L.log().post || {}).conferido) { passo.atual = 'conferir estoque'; await L.conferirEstoque(); }
    passo.atual = 'imagens'; await L.preparar();
    passo.atual = 'abrir o grupo'; await L.closePanel(); if (!await L.openChat(c.grupo, c.gchk)) throw 'nao abriu o grupo';
    p = L.log().post || {};
    if (!p.avisoInicio) { passo.atual = '@todos de início'; let r0 = 'falhou';
      try { r0 = await L.sendTodos(L.msgInicio()); } catch (e) { L.ev({ tipo: 'ERRO @todos início', msg: String(e) }); }
      setPost({ avisoInicio: r0 }); p = L.log().post || {}; }
    if (!p.regras) { passo.atual = 'regras'; await L.sendGroup(L.msgRegras()); setPost({ regras: now() }); L.ev({ tipo: 'REGRAS postadas' }); }
    if (!p.grade) {
      passo.atual = 'grade'; L.toBottom(); await sleep(800);
      if (!L.linhaFoto(reGrade())) { await L.sendFoto(await L.grade('abertura'), L.capGrade()); await L.esperaFoto(reGrade()); }
      setPost({ grade: now() }); L.ev({ tipo: 'GRADE postada' });
    }
    const ksA = L.ks(), pausa = c.pausaCartasSeg || [30, 60];
    L.postouAgora = false;
    for (const k of ksA) {
      const pk = ((L.log().post || {}).cartas || {})[k] || {};
      // v0.10.1: pausa entre a enquete da carta anterior e a foto desta (só quando a anterior foi postada agora)
      if (!pk.foto && L.postouAgora) { const seg = pausa[0] + Math.random() * Math.max(0, pausa[1] - pausa[0]); passo.atual = `pausa antes da carta ${k}`; await sleep(seg * 1000); }
      L.postouAgora = false;
      if (!pk.foto) {
        passo.atual = `foto da carta ${k}`; L.toBottom(); await sleep(600);
        if (!L.linhaFoto(reCarta(k))) await L.sendFoto(await L.banner(k), L.capCarta(k)); // v0.5.2: enquete logo em seguida (sem esperar a foto subir)
        setPostCarta(k, { foto: now() });
      }
      if (!pk.enquete) {
        passo.atual = `enquete da carta ${k}`; L.toBottom(); await sleep(600);
        if (!L.rowOf(k)) await L.criarEnquete(k);
        setPostCarta(k, { enquete: now() }); L.ev({ tipo: 'CARTA postada', carta: k }); L.postouAgora = true;
      }
    }
    if (!(L.log().post || {}).comecaAqui && L.ks().length === 1) setPost({ comecaAqui: 'pulado (1 carta só)' }); // v0.14.12
    if (!(L.log().post || {}).comecaAqui) { passo.atual = 'começa aqui'; let r1 = 'respondendo a carta 1';
      try { await L.responderCarta(L.ks()[0], L.msgComecaAqui()); } catch (e) { r1 = 'sem citação (' + e + ')'; L.ev({ tipo: 'Começa aqui sem citação', msg: String(e) }); await L.closePanel(); await L.sendGroup(L.msgComecaAqui().replace('👆', '⬆️')); }
      setPost({ comecaAqui: r1 }); }
    setPost({ ok: now() }); L.ev({ tipo: 'ABERTURA completa' });
    const atraso = Math.round((Date.now() - T(c.inicio)) / 60000);
    await L.pv([`🤖 Leilão #${c.n}${c.teste ? ' (TESTE)' : ''} aberto: ${L.ks().length} cartas postadas (regras, grade, fotos e enquetes).`,
      `Vigia rodando até ${fmtDia(T(c.fim))}.`, ...(atraso > 20 ? [`⚠️ Terminei de postar ${atraso} min depois do horário; o fim continua ${hm(T(c.fim))} (mude o "fim" na config se quiser).`] : []),
      ...L.ks().filter(k => L.imgFonte[k] === 'sem imagem').map(k => `⚠️ Carta ${k}: foi sem foto da carta (não consegui baixar).`)].join('\n'));
    return 'aberto';
  } catch (e) {
    L.ev({ tipo: 'ERRO abertura', passo: passo.atual, msg: String(e) });
    const t = (L.log().post || {}).tentativas || 0;
    await L.pv(`🤖 Leilão #${c.n}: abertura parou em "${passo.atual}" (${e}). ${t >= 3 ? 'Parei depois de 3 tentativas: confira o grupo e rode __leilao.abrir().' : 'Tento de novo em 1 min (continua de onde parou).'}`);
    return 'abertura incompleta';
  }
};
// ---------- aprovação do Gabriel (v0.4.1) ----------
// Nada vai pro grupo (spoiler nem abertura) sem aprovação. O script manda no seu PV a imagem do spoiler exatamente como vai sair,
// o texto, as opções e o lucro, e espera você responder "/ok N" (N = número do leilão) no seu chat.
// Mudou carta, preço, opções ou horário na config depois de aprovar → pede aprovação de novo.
L.assinatura = () => { const c = L.cfg(); return JSON.stringify({ n: c.n, teste: !!c.teste, i: c.rapido ? 0 : c.inicio, f: c.rapido ? 0 : c.fim, s: c.rapido ? 0 : c.spoiler, cs: L.ksAll().map(k => { const cd = c.cartas[k]; return [k, cd.nome, L.opcoes(k), cd.idioma || 'PT', cd.estado || 'NM', cd.max || null]; }) }); };
L.aprovado = () => { const a = (L.log().post || {}).aprov || {}; return !!a.ok && a.sig === L.assinatura(); };
const reOk = () => new RegExp(`^\\s*/ok\\s*#?${L.cfg().n}\\s*$`, 'i');
const ehSelfRow = r => { const t = r.querySelector('span[title]')?.getAttribute('title') || ''; return (t === 'Gabriel Malanzuk' || t.startsWith('Gabriel Malanzuk ')) && /\(voc[eê]\)/i.test(t + ' ' + r.innerText); };
const rowTime = r => { const p = r.querySelector('[data-pre-plain-text]')?.getAttribute('data-pre-plain-text') || ''; const m = p.match(/\[(\d{1,2}):(\d{2}), (\d{2})\/(\d{2})\/(\d{4})\]/); return m ? new Date(+m[5], +m[4] - 1, +m[3], +m[1], +m[2]).getTime() : null; };
// textos que aparecem na prévia do seu chat na lista de conversas (título dos spans + linhas, sem "Você:")
L.previaSelf = () => { if (W.__nucleo && W.__nucleo.inj) return W.__nucleo.inj.slice(); const row = [...document.querySelectorAll('#pane-side [role=row]')].find(ehSelfRow); if (!row) return W.__nucleo && W.__nucleo.previaMod ? W.__nucleo.previaMod() : []; // v3.37
  return [...[...row.querySelectorAll('span[title]')].map(sp => sp.getAttribute('title') || ''), ...row.innerText.split('\n')].map(t => t.replace(/^\s*Você:\s*/i, '').trim()).filter(Boolean); };
// procura o "/ok N" na prévia do seu chat (lista de conversas) e, se o seu chat estiver aberto, nas mensagens (só as mandadas depois do pedido)
L.achouOk = () => {
  const a = (L.log().post || {}).aprov || {}; if (!a.pedido || a.sig !== L.assinatura()) return false;
  const re = reOk();
  if (L.previaSelf().some(t => re.test(t))) return true;
  if (header().startsWith('Gabriel Malanzuk') && header().includes('(você)'))
    return [...document.querySelectorAll('#main [role=row]')].some(r => { const t = [...r.querySelectorAll('span.selectable-text')].map(s => s.innerText).join(' '); const tm = rowTime(r); return re.test(t) && tm && tm >= a.pedido - 60000; });
  return false;
};
L.pedirAprovacao = async () => {
  const c = L.cfg(), sig = L.assinatura(), ch = L.checar();
  await L.preparar();
  const pedido = Date.now();
  try {
    await L.sendFoto(await L.grade('spoiler'), `🤖 *PRÉVIA do Leilão #${c.n}* — nada foi postado no grupo ainda.\n\n` + (c.rapido ? `${c.rapido.semSpoiler ? 'Sem spoiler no grupo. ' : ''}Abre ${c.rapido.abreEmMin} min depois do seu /ok ${c.n} e dura ${durFmt(c.rapido.min * 60000)}.` : L.capSpoiler()), true);
  } catch (e) { L.ev({ tipo: 'ERRO prévia (foto)', msg: String(e) }); await L.openChat(c.grupo, c.gchk); return 'prévia falhou'; }
  const spo = c.spoiler === false ? null : (c.spoiler ? T(c.spoiler) : T(c.inicio) - 2 * 864e5);
  const ok = await L.pv([`🤖 Leilão #${c.n}${c.teste ? ' (TESTE)' : ''} — conferência pra aprovar`,
    c.rapido ? `${c.rapido.semSpoiler ? 'Sem spoiler · ' : ''}abre ${c.rapido.abreEmMin} min depois do /ok · dura ${durFmt(c.rapido.min * 60000)}` : spo ? `Spoiler: ${fmtDia(spo)} · abre ${fmtDia(T(c.inicio))} · fecha ${fmtDia(T(c.fim))}` : `Sem spoiler · abre ${fmtDia(T(c.inicio))} · fecha ${fmtDia(T(c.fim))}`, '',
    ...L.listaCartas(), ...(ch.avisos.length ? ['', ...ch.avisos.map(a => '⚠️ ' + a)] : []), '',
    ...(c.auto ? [...(c.faltas || []).map(f => '⚠️ ' + f), `🔁 Quer trocar alguma? Responde /tira N (ex.: /tira 7 ou /tira 3 7).`] : []),
    `✅ Pra aprovar, responde aqui só: /ok ${c.n}`,
    'Sem o /ok não posto nada no grupo. Se mudar alguma carta, preço ou horário, te mando a prévia de novo.'].join('\n'));
  if (!ok) return 'prévia falhou';
  setPost({ aprov: { sig, pedido, ok: null } }); L.ev({ tipo: 'PRÉVIA enviada pra aprovação' });
  return 'prévia enviada, esperando /ok ' + c.n;
};
L.aprovar = () => { const c = L.cfg(), spo = c.spoiler ? T(c.spoiler) : T(c.inicio) - 2 * 864e5, l = L.log(); l.post = l.post || {}; l.post.aprov = { ...(l.post.aprov || {}), sig: L.assinatura(), ok: now(), via: 'console' }; if (Date.now() >= spo && !l.post.spoilerEspera) l.post.spoilerEspera = now(); L.save(l); L.ev({ tipo: 'APROVADO (console)' }); return 'aprovado'; };

// agenda: spoiler, aviso de fechar o grupo, abertura. Devolve texto (= este tick acabou aqui) ou null (= segue pro vigia)
L.agenda = async () => {
  const c = L.cfg(), l = L.log(), p = l.post || {}, agora = Date.now(), ini = T(c.inicio), spo = c.spoiler ? T(c.spoiler) : ini - 2 * 864e5;
  if (p.ok) return null;
  const ch = L.checar();
  if (ch.erros.length) {
    const sig = ch.erros.join('|');
    if (p.bloqAviso !== sig) { setPost({ bloqAviso: sig }); await L.lock(() => L.pv(`🤖 Leilão #${c.n}: NÃO vou postar enquanto isso não for resolvido na config:\n` + ch.erros.map(x => '❌ ' + x).join('\n'))); }
    return 'bloqueado: ' + ch.erros[0];
  }
  // v0.5: /tira N (troca carta) — vale até o spoiler sair (depois de aprovar também: a troca pede aprovação de novo)
  if (c.auto) {
    const t = L.achouTira();
    if (!t && p.tiraUlt) setPost({ tiraUlt: null });
    if (t && t.txt !== p.tiraUlt) {
      setPost({ tiraUlt: t.txt });
      if (p.spoiler && p.spoiler !== 'pulado (atrasado)') { await L.lock(() => L.pv(`🤖 O spoiler do leilão #${c.n} já saiu, não dá mais pra trocar carta.`)); return 'tira recusado'; }
      return L.lock(() => L.tirar(t.nums));
    }
  }
  // v0.4.1: aprovação obrigatória antes de qualquer coisa no grupo
  if (!L.aprovado()) {
    const a = p.aprov || {};
    let okCmd = a.pedido && a.sig === L.assinatura() && L.achouOk();
    if (!okCmd && a.pedido && a.sig === L.assinatura() && Date.now() - (L.ultScanOk || 0) > 120000) { L.ultScanOk = Date.now(); okCmd = await L.lock(() => L.cmdNoChat(reOk(), a.pedido)); }
    if (okCmd) {
      setPost({ aprov: { ...a, ok: now(), via: 'chat' }, ...(agora >= spo ? { spoilerEspera: p.spoilerEspera || now() } : {}) }); L.ev({ tipo: 'APROVADO pelo Gabriel' });
      if (c.rapido) { const ini2 = agora + c.rapido.abreEmMin * 60000; c.inicio = isoLocal(ini2); c.fim = isoLocal(ini2 + c.rapido.min * 60000); if (!c.rapido.semSpoiler) c.spoiler = isoLocal(agora); localStorage.malori_leilao_cfg = JSON.stringify(c);
        await L.lock(() => L.pv(`🤖 Leilão #${c.n} (TESTE RÁPIDO) aprovado ✅ ${c.rapido.semSpoiler ? 'Sem spoiler;' : 'Spoiler sai agora,'} abre às ${hm(ini2)} e fecha às ${hm(ini2 + c.rapido.min * 60000)}.`)); return 'aprovado'; }
      await L.lock(() => L.pv(`🤖 Leilão #${c.n} aprovado ✅ ` + (c.spoiler !== false && !p.spoiler ? `Spoiler ${agora >= spo ? 'sai agora' : 'sai ' + fmtDia(spo)}.` : `Abre ${fmtDia(ini)}.`)));
      return 'aprovado';
    }
    if (agora >= ini) {
      if (!p.semAprovAviso) { setPost({ semAprovAviso: now() }); await L.lock(() => L.pv(`🤖 Leilão #${c.n} devia abrir ${fmtDia(ini)}, mas não foi aprovado (falta o /ok ${c.n}). Não postei nada. Ajuste início/fim na config, aprove e rode __leilao.abrir().`)); }
      return 'sem aprovação (abertura não feita)';
    }
    if (!a.pedido || a.sig !== L.assinatura()) return L.lock(() => L.pedirAprovacao());
    if (c.spoiler !== false && !p.spoiler && agora >= spo && !p.spoilerEspera) { setPost({ spoilerEspera: now() }); await L.lock(() => L.pv(`🤖 Leilão #${c.n}: deu o horário do spoiler, mas ainda não tenho o seu /ok ${c.n}. Fico esperando; quando aprovar, o spoiler sai na hora.`)); }
    return 'esperando aprovação (/ok ' + c.n + ')';
  }
  if (c.spoiler !== false && !p.spoiler && agora >= spo && agora < ini) {
    // spoiler atrasado por falta de aprovação sai mesmo assim (spoilerEspera); atrasado por PC desligado > 6 h é pulado
    if (agora - spo > JANELA_AUTO_H * 3600000 && !p.spoilerEspera) { setPost({ spoiler: 'pulado (atrasado)' }); await L.lock(() => L.pv(`🤖 Leilão #${c.n}: o spoiler era ${fmtDia(spo)} e o PC estava desligado. Pulei. Rode __leilao.spoiler() se quiser postar agora.`)); return 'spoiler pulado'; }
    return L.lock(() => L.spoilerCore());
  }
  if (!p.aviso && agora >= ini - AVISO_GRUPO_MIN * 60000 && agora < ini) {
    setPost({ aviso: now() });
    await L.lock(() => L.pv(`🤖 Leilão #${c.n} abre às ${hm(ini)}. Fecha o grupo pra mensagens agora (só admins). Reabrir é no fim, manual.`));
    return 'aviso de fechar o grupo';
  }
  if (agora < ini) return 'aguardando abertura (' + new Date(ini).toLocaleString('pt-BR') + ')';
  if (!p.comecou && agora - ini > ABRE_ATRASO_MIN * 60000) {
    if (!p.atrasoAviso) { setPost({ atrasoAviso: now() }); await L.lock(() => L.pv(`🤖 Leilão #${c.n} devia abrir ${fmtDia(ini)} e o PC estava desligado. Não abri sozinho. Ajuste início/fim na config e rode __leilao.abrir().`)); }
    return 'abertura atrasada: __leilao.abrir()';
  }
  if ((p.tentativas || 0) >= 3) return 'abertura incompleta depois de 3 tentativas: __leilao.abrir()';
  return L.lock(() => L.abrirCore());
};
// manuais (ignoram janela de horário e limite de tentativas)
// v3.32 (19/12/2026): LEILÃO TRAVADO até revisar o estoque 100% (leilão #3 vendeu cartas que o Gabriel não tinha). Pra destravar, só o Claude muda esta linha pra false numa versão nova.
const LEILAO_TRAVADO = true, MSG_TRAVADO = '🤖 Leilão TRAVADO: o leilão #3 vendeu cartas que não estavam em estoque. Nenhum leilão roda (nem automático, nem /iniciarleilao) até revisar o estoque com o Claude.';
L.abrir = async () => {
  if (LEILAO_TRAVADO) return { bloqueado: [MSG_TRAVADO] };
  if (L.running) return 'ocupado agora, tente em alguns segundos';
  const ch = L.checar(); if (ch.erros.length) return { bloqueado: ch.erros };
  if (!L.aprovado()) return 'falta aprovação: responda /ok ' + L.cfg().n + ' no seu chat (ou __leilao.aprovar())';
  if (!await wait(() => !L.busyOthers(), 60000)) return 'outro script ocupado';
  setPost({ tentativas: 0 }); return L.lock(() => L.abrirCore());
};
L.spoiler = async () => { if (LEILAO_TRAVADO) return { bloqueado: [MSG_TRAVADO] };
  if (L.running) return 'ocupado agora, tente em alguns segundos';
  const ch = L.checar(); if (ch.erros.length) return { bloqueado: ch.erros };
  if (!L.aprovado()) return 'falta aprovação: responda /ok ' + L.cfg().n + ' no seu chat (ou __leilao.aprovar())';
  if (!await wait(() => !L.busyOthers(), 60000)) return 'outro script ocupado';
  setPost({ spoiler: null, spoilerTent: 0 }); return L.lock(() => L.spoilerCore());
};

// ---------- v0.5: leilão automático (calendário + sorteio + /tira) ----------
const AUTO_DEF = {
  ligado: true,                 // desliga com __leilao.configAuto({ligado:false})
  // teste rápido (roda UMA vez por id): sorteia já, manda a prévia; no /ok posta o spoiler e abre em 3 min, com a duração de "min"
  rapido: null, // v3.09: desligado (era o teste de 28/11)
  rapidoAntigo: { id: 'teste-28-11', min: 10, abreEmMin: 1, semSpoiler: true, qtd: { 'destaque': 1, 'média': 2, 'barata': 1, 'baratinha': 1, 'solta': 1 } },
  csv: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vT4gw0G6BFki1o1M77xIMkXc3N6-ozP2y1bYqkEdIqLe6c8aOUQSTtcZtdMYBrOJb09hJpekU9CgLpH/pub?gid=1067859891&single=true&output=csv',
  dias: [2, 5], hora: 20, minuto: 0, duracaoH: 24,   // terça e sexta às 20h, 24 h
  diasAFrente: 3,                                     // v0.17.1 (10/12, Gabriel): o leilão automático começa SEMPRE 3 dias depois do sorteio, às 20h (não usa mais dia fixo da semana)
  spoilerDias: 2, previaHora: 10,                     // spoiler 2 dias antes (mesma hora); sorteio + prévia às 10h do dia do spoiler
  antecedenciaMinH: 24,                               // não monta leilão com menos de 24 h até o início (pula pro próximo dia)
  grupo: GRUPO_LOJA.grupo, gchk: GRUPO_LOJA.gchk, teste: false, pvDireto: true, // v0.17.2 (10/12, Gabriel): automático vai pro grupo da loja (MALORI TCG); antes ia pro Trubby x Malori (5 pessoas)
 /* antigo: grupo Trubby x Malori */ // v0.15.0 (09/12): Gabriel mandou valer (antes teste: true); pvDireto: pagamento direto no PV de cada arrematante (combinado 24/11)
  faixas: [ // CONFIRMADO 18/11: 20 cartas; lucro mínimo no lance inicial
    { id: 'destaque', min: 100, max: 1e9, qtd: 4, lucro: 5 },
    { id: 'média', min: 30, max: 100, qtd: 6, lucro: 5 },
    { id: 'barata', min: 15, max: 30, qtd: 5, lucro: 5 },
    { id: 'baratinha', min: 5, max: 15, qtd: 3, lucro: 2 },
    { id: 'solta', min: 0, max: 5, qtd: 2, lucro: 0 },
  ],
  semRepetirDias: 7, voltaDepois: 2, maxSemLance: 3, foraOrigem: 'walsh|consignad',
};
// v0.15.0: config salva no navegador com teste:true deixava o automático em teste → vale a partir de 09/12 (1x só)
// v0.17.2: 1x — leilão atual (valendo, ainda sem spoiler/abertura) no Trubby x Malori passa pro grupo da loja; config salva do automático também
try { if (!localStorage.malori_auto_loja_1012) { const c = JSON.parse(localStorage.malori_leilao_cfg || '{}'), l = JSON.parse(localStorage.malori_leilao_log || '{}'), p = (l && l.post) || {};
  if (c && /^Trubby x Malori/.test(c.grupo || '') && !c.teste && !p.spoiler && !p.comecou) { c.grupo = GRUPO_LOJA.grupo; c.gchk = GRUPO_LOJA.gchk; localStorage.malori_leilao_cfg = JSON.stringify(c); }
  const a = JSON.parse(localStorage.malori_leilao_auto || '{}'); if ('grupo' in a || 'gchk' in a) { delete a.grupo; delete a.gchk; localStorage.malori_leilao_auto = JSON.stringify(a); }
  localStorage.malori_auto_loja_1012 = '1'; } } catch (e) {}
try { if (!localStorage.malori_leilao_valendo_0912) { const a = JSON.parse(localStorage.malori_leilao_auto || '{}'); if ('teste' in a) { a.teste = false; localStorage.malori_leilao_auto = JSON.stringify(a); } localStorage.malori_leilao_valendo_0912 = '1'; } } catch (e) {}
L.auto = () => { try { const o = JSON.parse(localStorage.malori_leilao_auto || '{}'), r = { ...AUTO_DEF, ...o }; if (r.rapido && r.rapido.id === 'teste-28-11') r.rapido = null; return r; } catch (e) { return AUTO_DEF; } };
L.configAuto = o => { let cur = {}; try { cur = JSON.parse(localStorage.malori_leilao_auto || '{}'); } catch (e) {} localStorage.malori_leilao_auto = JSON.stringify({ ...cur, ...o }); return L.auto(); };
const csvParse = t => { const rows = []; let row = [], f = '', q = false;
  for (let i = 0; i < t.length; i++) { const ch = t[i];
    if (q) { if (ch === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += ch; }
    else if (ch === '"') q = true; else if (ch === ',') { row.push(f); f = ''; }
    else if (ch === '\n' || ch === '\r') { if (ch === '\r' && t[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = ''; }
    else f += ch; }
  if (f || row.length) { row.push(f); rows.push(row); } return rows; };
const dinheiro = s => { s = String(s || '').replace(/[R$\s]/g, ''); if (!s) return null; if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.'); const v = parseFloat(s); return isNaN(v) ? null : v; };
const dataBR = s => { const m = String(s || '').match(/(\d{1,2})\/(\d{1,2})\/(\d{2,4})/); if (!m) return 0; const y = +m[3] < 100 ? 2000 + +m[3] : +m[3]; return new Date(y, +m[2] - 1, +m[1]).getTime(); };
const isoLocal = t => { const d = new Date(t), z = -d.getTimezoneOffset(), p = x => String(Math.abs(x)).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}:00${z >= 0 ? '+' : '-'}${p(Math.floor(Math.abs(z) / 60))}:${p(Math.abs(z) % 60)}`; };
L.chave = (cod, estado, idioma) => `${String(cod || '').trim().toUpperCase()}|${(estado || 'NM').toUpperCase()}|${(idioma || 'PT').toUpperCase()}`;
L.chaveDe = cd => cd.chave || L.chave(cd.cod || (String(cd.nome).match(/(\S*\d+\/\S+)$/) || [])[1], cd.estado, cd.idioma);
// lê a aba "Leilão candidatas" (cartas em estoque) publicada em CSV
L.candidatas = async () => {
  const A = L.auto(); if (!A.csv) throw 'sem link do CSV (aba Leilão candidatas)';
  const rows = csvParse(await gmText(A.csv + '&t=' + Date.now())), h = (rows[0] || []).map(x => x.trim().toLowerCase());
  const ix = n => h.indexOf(n); if (ix('codigo') < 0 || ix('liga') < 0) throw 'CSV com cabeçalho inesperado: ' + rows[0];
  return rows.slice(1).filter(r => r[ix('codigo')]).map(r => ({ linha: +r[ix('linha')], data: r[ix('data')], origem: r[ix('origem')] || '', carta: (r[ix('carta')] || '').trim(), codigo: (r[ix('codigo')] || '').trim(),
    estado: (r[ix('estado')] || 'NM').trim().toUpperCase(), idioma: (r[ix('idioma')] || 'PT').trim().toUpperCase(), custo: dinheiro(r[ix('custo')]), liga: dinheiro(r[ix('liga')]), reservado: (r[ix('reservado')] || '').trim().toLowerCase() }));
};
// histórico das cartas que já foram a leilão: {chave: [{n, ts, res: 'arrematada'|'sem lance'}]}
L.hist = () => { try { return JSON.parse(localStorage.malori_leilao_hist || '{}'); } catch (e) { return {}; } };
L.registrarHist = r => {
  const H = L.hist(), c = L.cfg(), add = (k, res) => { const cd = c.cartas[k]; if (!cd) return; const ch = L.chaveDe(cd); H[ch] = (H[ch] || []).filter(x => x.n !== r.n); H[ch].push({ n: r.n, ts: r.fim, res, teste: !!r.teste }); };
  for (const x of r.cartas) add(x.k, 'arrematada');
  for (const s of r.semLance) add(s.k, 'sem lance');
  localStorage.malori_leilao_hist = JSON.stringify(H);
};
// cartas que podem entrar, já com faixa, lucro e prioridade (nunca leiloada > mais tempo parada > mais lucro)
L.elegiveis = (cands, n, op = {}) => {
  const A = L.auto(), H = L.hist(), agora = Date.now(), fora = new RegExp(A.foraOrigem, 'i'), vistos = new Set(), out = [];
  for (const r of cands) {
    if (!(r.liga > 0) || r.reservado === 'sim' || fora.test(r.origem)) continue;
    if (op.idioma && r.idioma !== op.idioma) continue; // v0.15.0
    const chave = L.chave(r.codigo, r.estado, r.idioma); if (vistos.has(chave)) continue; // 1 cópia por carta
    const h = (H[chave] || []).filter(x => !x.teste), sl = h.filter(x => x.res === 'sem lance');
    if (h.some(x => x.res === 'arrematada')) continue;
    if (h.some(x => agora - x.ts < A.semRepetirDias * 864e5)) continue;
    if (sl.length >= A.maxSemLance) continue;
    if (sl.length && n - Math.max(...sl.map(x => x.n)) <= A.voltaDepois) continue;
    const f = A.faixas.find(f => r.liga >= f.min && r.liga < f.max); if (!f) continue;
    const o = op.lance ? L.calcOpcoesFaixa(r.liga, op.lance.de, op.lance.ate) : L.calcOpcoes(r.liga); if (!o) continue;
    const custo = r.custo || 0, lucro = Math.round((o[0] - custo) * 100) / 100;
    if (o[0] < custo || lucro < f.lucro) continue;
    vistos.add(chave);
    out.push({ ...r, chave, faixa: f.id, lucro, nunca: !h.length, dt: dataBR(r.data) });
  }
  return out.sort((a, b) => (b.nunca - a.nunca) || (a.dt - b.dt) || (a.linha - b.linha) || (b.lucro - a.lucro));
};
L.cartaCfg = e => ({ nome: `${e.carta} ${e.codigo}`, cod: e.codigo, liga: e.liga, custo: e.custo == null ? null : e.custo, estado: e.estado, idioma: e.idioma, chave: e.chave, linha: e.linha, faixa: e.faixa, ...(/consignad/i.test(e.origem || '') ? { consig: true, dono: String(e.origem).trim().split(/[\s(]/)[0].toLowerCase(), opcoes: L.calcOpcoesConsig(e.liga), custo: null } : {}) }); // v0.12: consignado
// pega a próxima elegível da faixa que tenha foto própria (v3.52: antes era imagem da Liga)
L.pegar = async (pool, faixa, usados) => {
  if (!L.siteIdx) await L.carregarSiteIdx();
  for (const e of pool) { if (e.faixa !== faixa || usados.has(e.chave)) continue; usados.add(e.chave);
    if (L.fotoPropria(e)) return L.cartaCfg(e); }
  return null;
};
L.proximoSlot = (desde = Date.now()) => {
  const A = L.auto();
  if (A.diasAFrente) { const x = new Date(desde); x.setDate(x.getDate() + A.diasAFrente); x.setHours(A.hora, A.minuto, 0, 0); return x.getTime(); }
  for (let d = 0; d < 21; d++) { const x = new Date(desde); x.setDate(x.getDate() + d); x.setHours(A.hora, A.minuto, 0, 0);
    if (A.dias.includes(x.getDay()) && x.getTime() - desde >= A.antecedenciaMinH * 3600000) return x.getTime(); }
  return null;
};
L.horaPrevia = S => { const A = L.auto(), x = new Date(S - (A.diasAFrente || A.spoilerDias) * 864e5); x.setHours(A.previaHora, 0, 0, 0); return x.getTime(); };
// leilão atual terminou (fechado/cancelado), nunca abriu, ou ficou abandonado há mais de 3 dias
L.livre = () => { const c = L.cfg(), l = L.log(); if (l.n !== c.n) return true; const f = l.fech || {}; if (f.pagPedido && !f.pagAprovado && Date.now() - (f.pagPedidoTs || 0) < 3 * 864e5) return false; if (f.ok || l.cancelado) return true; return Date.now() - T(c.fim) > 3 * 864e5; };
// divide um total de cartas entre as faixas na mesma proporção do leilão de 20 (4/6/5/3/2), pelo maior resto
L.distribuir = total => { const fx = L.auto().faixas, soma = fx.reduce((a, f) => a + f.qtd, 0), base = fx.map(f => f.qtd * total / soma), q = base.map(Math.floor);
  let falta = total - q.reduce((a, b) => a + b, 0); const ord = base.map((v, i) => [v - Math.floor(v), i]).sort((a, b) => b[0] - a[0]);
  for (let j = 0; falta > 0; j = (j + 1) % ord.length, falta--) q[ord[j][1]]++;
  const out = {}; fx.forEach((f, i) => { out[f.id] = q[i]; }); return out; };
// v0.10: cartas fixas pedidas no /iniciarleilao (depois do "+"). Busca em todas as cartas em estoque não reservadas,
// por todas as palavras em carta+código+origem, ou "linha N". Ignora faixa/repetição/origem; precisa de preço da Liga e foto própria.
L.acharFixas = async (termos, n, op = {}) => {
  const nz = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  let cands; try { cands = (await L.candidatas()).filter(r => r.reservado !== 'sim' && (!op.idioma || r.idioma === op.idioma)); } catch (e) { return { cartas: [], notas: ['⚠️ não consegui ler a planilha pras cartas fixas (' + e + ')'] }; }
  const cartas = [], notas = [], usadas = new Set();
  for (const t of termos) {
    const todas = /^(todas|tudo|todos)\b/.test(nz(t).trim()), t2 = todas ? nz(t).trim().replace(/^(todas|tudo|todos)\s*(as|os)?\s*/, '') : t; // v0.12: "todas consignado ney"
    const lm = nz(t2).match(/^(?:linha|l)\s*(\d+)$/), ws = nz(t2).split(/\s+/).filter(Boolean);
    const ach = lm ? cands.filter(r => r.linha === +lm[1]) : cands.filter(r => { const h = nz(`${r.carta} ${r.codigo} ${r.origem}`); return ws.every(w => h.includes(w)); });
    const porCh = new Map(); for (const r of ach) { const ch = L.chave(r.codigo, r.estado, r.idioma); if (!usadas.has(ch) && !porCh.has(ch)) porCh.set(ch, r); }
    const ops = [...porCh.values()];
    if (!ops.length) { notas.push(`❌ "${t}": não achei em estoque${ach.length ? ' (já está no leilão)' : ''}.`); continue; }
    for (const r0 of (todas ? ops : [ops[0]])) {
    const r = { ...r0, carta: r0.carta.replace(/\s*\([^)]*\)/g, '').replace(/\s+[—–-]\s+.*$/, '').trim() || r0.carta }, ch = L.chave(r.codigo, r.estado, r.idioma), nome = `${r.carta} ${r.codigo} (linha ${r.linha}${r.origem ? ', ' + r.origem : ''})`;
    if (!(r.liga > 0)) { notas.push(`❌ "${t}" → ${nome}: sem preço da Liga na planilha, não entrou.`); continue; }
    const consig = /consignad/i.test(r.origem || ''), o = op.lance ? L.calcOpcoesFaixa(r.liga, op.lance.de, op.lance.ate) : consig ? L.calcOpcoesConsig(r.liga) : L.calcOpcoes(r.liga); if (!o) { notas.push(`❌ "${t}" → ${nome}: não consegui montar os lances.`); continue; }
    if (!L.fotoPropria(r)) { notas.push(`❌ "${t}" → ${nome}: ainda não tem foto sua, não entrou.`); continue; }
    const A = L.auto(), f = A.faixas.find(f => r.liga >= f.min && r.liga < f.max), custo = consig ? 0 : (r.custo || 0), lucro = Math.round((o[0] - custo) * 100) / 100;
    usadas.add(ch); cartas.push(L.cartaCfg({ ...r, chave: ch, faixa: f ? f.id : null }));
    let nota = `✅ "${t}" → ${nome} · Liga ${brl(r.liga)} · lance inicial ${brl(o[0])}` + (consig ? ` · consignado (100% pro dono), arremate ${brl(o[5])}` : r.custo != null ? ` · lucro no lance inicial ${brl(lucro)}` : '');
    if (!consig && r.custo != null && lucro < 0) nota += ' ⚠️ PREJUÍZO no lance inicial';
    if (!todas && ops.length > 1) nota += `\n   (também achei: ${ops.slice(1, 4).map(x => `linha ${x.linha} ${x.carta} ${x.codigo}`).join('; ')} — se era outra, /cancelarleilao ${n} e manda de novo com "linha N")`;
    notas.push(nota);
    }
  }
  return { cartas, notas };
};
// op (v0.6, comando /iniciarleilao): {total, teste, durMin, semSpoiler, manual, fixas}
L.montarLeilao = async (S, rapido, op = {}) => {
  const A = L.auto(), c0 = L.cfg(), n = Math.max(c0.n || 0, L.log().n || 0) + 1;
  let pool; try { pool = L.elegiveis(await L.candidatas(), n, op); }
  catch (e) { L.ev({ tipo: 'ERRO sorteio', msg: String(e) }); if (!L.avisoCsv) { L.avisoCsv = 1; await L.pv(`🤖 Leilão automático: não consegui ler a aba "Leilão candidatas" (${e}). Confere se ela está publicada na web em CSV.`); } return 'sorteio falhou'; }
  await L.carregarSiteIdx(true); // v3.52: fotos novas valem na hora
  const usados = new Set(), escolhidas = [], faltas = [];
  const fx = op.fixas && op.fixas.length ? await L.acharFixas(op.fixas, n, op) : { cartas: [], notas: [] };
  for (const cd of fx.cartas) { usados.add(cd.chave); escolhidas.push(cd); }
  const dist = op.total ? L.distribuir(Math.max(0, op.total - fx.cartas.length)) : null;
  for (const f of A.faixas) { const qtd = dist ? dist[f.id] : rapido ? (rapido.qtd[f.id] || 0) : f.qtd; let k = 0; for (let i = 0; i < qtd; i++) { const cd = await L.pegar(pool, f.id, usados); if (!cd) break; escolhidas.push(cd); k++; }
    if (k < qtd && !fx.cartas.length) faltas.push(`Faixa ${f.id}: só achei ${k} de ${qtd} cartas (com lucro e foto sua).`); }
  if (!escolhidas.length) { await L.pv('🤖 Leilão automático: nenhuma carta elegível. Não montei leilão.'); return 'sem cartas'; }
  if (op.lance) for (const cd of escolhidas) { cd.opcoes = L.calcOpcoesFaixa(cd.liga, op.lance.de, op.lance.ate); delete cd.max; } // v0.15.0: faixa de lance do comando vale pra todas (consignado também)
  escolhidas.sort((a, b) => b.liga - a.liga);
  const cartas = {}; escolhidas.forEach((cd, i) => { cartas[i + 1] = cd; });
  const spo = rapido ? Date.now() : Math.max(S - A.spoilerDias * 864e5, Date.now()), durMs = op.durMin ? op.durMin * 60000 : A.duracaoH * 3600000;
  if (rapido) S = Date.now() + 60 * 60000; // provisório: no /ok vira "agora + 3 min"
  const cfg = { n, auto: true, teste: op.teste !== undefined ? !!op.teste : rapido ? true : !!A.teste, manual: op.manual || undefined, rapido: rapido ? { min: rapido.min, abreEmMin: rapido.abreEmMin, semSpoiler: !!rapido.semSpoiler } : undefined, pvDireto: !!A.pvDireto, postar: true, grupo: op.loja ? GRUPO_LOJA.grupo : (A.grupo || c0.grupo), gchk: op.loja ? GRUPO_LOJA.gchk : (A.gchk || c0.gchk),
    inicio: isoLocal(S), fim: isoLocal(S + (rapido ? rapido.min * 60000 : durMs)), spoiler: (rapido && rapido.semSpoiler) || op.semSpoiler ? false : isoLocal(spo), intervaloSeg: c0.intervaloSeg || 30, missclickMin: c0.missclickMin || 2.5,
    prazoDias: c0.prazoDias || 7, contatos: c0.contatos || {}, faltas, vetos: [], cartas, idiomaSo: op.idioma || undefined, lance: op.lance || undefined };
  localStorage.malori_leilao_cfg = JSON.stringify(cfg); L.initLog();
  L.ev({ tipo: 'SORTEIO', cartas: escolhidas.length, inicio: cfg.inicio });
  const durTxt = m => m >= 60 && m % 60 === 0 ? (m / 60) + ' h' : m + ' min';
  if (fx.notas.length) await L.pv(`🤖 Cartas fixas do leilão #${n}:\n` + fx.notas.join('\n'));
  const pct = v => (v > 0 ? '+' : '') + v + '%', extraTxt = [op.idioma ? 'só cartas em ' + (IDIOMA[op.idioma] || op.idioma) : '', op.lance ? `lances de ${pct(op.lance.de)} a ${pct(op.lance.ate)} da Liga` : ''].filter(Boolean).join(' · ');
  if (op.manual && extraTxt) await L.pv(`🤖 Leilão #${n}: ${extraTxt}.`);
  if (op.manual) await L.pv(`🤖 ${fx.cartas.length ? `${fx.cartas.length} fixa(s) + sorteei ${escolhidas.length - fx.cartas.length}, total ${escolhidas.length}` : `Sorteei ${escolhidas.length}`} cartas pro leilão #${n}${cfg.teste ? ' (TESTE)' : ''} — ${rapido ? `abre ${rapido.abreEmMin} min depois do seu /ok ${n}` : `abre ${fmtDia(S)}`}, dura ${durTxt(rapido ? rapido.min : durMs / 60000)}${cfg.spoiler === false ? ', sem spoiler' : `, spoiler ${fmtDia(T(cfg.spoiler))} (ou logo depois do /ok, se aprovar depois disso)`}. A prévia vem em seguida.`);
  else await L.pv(rapido ? `🤖 TESTE RÁPIDO: sorteei ${escolhidas.length} cartas pro leilão #${n} (TESTE, ${rapido.min} min). A prévia vem em seguida; quando você mandar /ok ${n}, ${rapido.semSpoiler ? 'o leilão abre' : 'o spoiler sai na hora e o leilão abre'} ${rapido.abreEmMin} min depois e dura ${rapido.min} min.`
    : `🤖 Sorteei as ${escolhidas.length} cartas do leilão #${n}${cfg.teste ? ' (TESTE)' : ''} (${fmtDia(S)}). A prévia vem em seguida.`);
  return 'sorteado';
};
L.autoTick = async () => {
  if (LEILAO_TRAVADO) return null;
  const c = L.cfg(), l = L.log(), agora = Date.now();
  // varredura da Liga em segundo plano: na 1ª vez e depois toda semana
  { const v = L.semLiga(); if (!L.varrendo && (!v || agora - v.ts > 7 * 864e5) && agora - (L.varrerErro || 0) > 3600000) L.varrerLiga(); }
  // leilão automático que passou do horário sem abrir (sem aprovação) → cancela e segue pro próximo
  if (c.auto && l.n === c.n && !(l.post || {}).comecou && !(l.post || {}).ok && !l.encerrado && !(l.fech || {}).ok && !l.cancelado && agora > T(c.inicio) + ABRE_ATRASO_MIN * 60000) {
    l.cancelado = now(); L.save(l); L.ev({ tipo: 'CANCELADO (não abriu)' });
    await L.lock(() => L.pv(`🤖 Leilão #${c.n} não abriu (faltou o /ok ou o PC estava desligado). Cancelei; vou montar o próximo.`));
    return 'cancelado';
  }
  if (+(localStorage.malori_auto_espera || 0) > agora) return null; // v0.14.16
  if (W.__nucleo && W.__nucleo.parado && W.__nucleo.parado('sorteio')) return null; // v0.17.3 · v3.08: null (antes devolvia texto e travava a abertura do leilão já sorteado)
  const A = L.auto();
  // teste rápido novo: se o leilão atual é um teste rápido que ainda não abriu, cancela ele e monta o novo
  if (A.rapido && localStorage.malori_leilao_rapido_feito !== A.rapido.id && c.rapido && l.n === c.n && !(l.post || {}).comecou && !l.cancelado) {
    l.cancelado = now(); L.save(l); L.ev({ tipo: 'CANCELADO (trocado por teste rápido novo)' });
  }
  const rapNovo = A.rapido && localStorage.malori_leilao_rapido_feito !== A.rapido.id;
  if (!L.livre() && !(rapNovo && c.teste && l.n === c.n && (l.fech || {}).ok)) return null;
  if (A.rapido && localStorage.malori_leilao_rapido_feito !== A.rapido.id) { localStorage.malori_leilao_rapido_feito = A.rapido.id; return L.lock(() => L.montarLeilao(null, A.rapido)); }
  const S = L.proximoSlot(); if (!S) return 'sem data no calendário';
  const P = L.horaPrevia(S);
  if (agora < P) return 'aguardando sorteio (' + new Date(P).toLocaleString('pt-BR') + ')';
  return L.lock(() => L.montarLeilao(S));
};
// v0.5: varredura semanal das cartas em estoque na Liga (sem crédito, roda no PC): junta as que não acham página/imagem
// pelo nome+código e manda a lista no seu PV pra corrigir o nome na Compras Cartas. Resultado em localStorage.malori_leilao_semliga.
L.varrerLiga = async () => {
  if (L.varrendo) return 'já está varrendo'; L.varrendo = true;
  try {
    const cands = await L.candidatas(), vistos = new Set(), falta = [];
    for (const r of cands) {
      const ch = (r.carta + '|' + r.codigo).toLowerCase(); if (vistos.has(ch)) continue; vistos.add(ch);
      if (!(await L.ligaImgDe(r.carta, r.codigo))) falta.push({ linha: r.linha, carta: r.carta, codigo: r.codigo, liga: r.liga });
      await sleep(4000);
    }
    localStorage.malori_leilao_semliga = JSON.stringify({ ts: Date.now(), total: vistos.size, falta });
    L.ev({ tipo: 'VARREDURA Liga', total: vistos.size, falta: falta.length });
    const txt = falta.length
      ? `🤖 Varredura da Liga: de ${vistos.size} cartas em estoque, ${falta.length} não acharam página na Liga pelo nome + código (ficam fora do leilão automático).\nCorrige o nome (coluna C) ou o código (coluna D) na Compras Cartas, do jeito que está na Liga:\n\n` + falta.map(f => `• linha ${f.linha}: ${f.carta} (${f.codigo})${f.liga ? ' · Liga ' + brl(f.liga) : ''}`).join('\n')
      : `🤖 Varredura da Liga: todas as ${vistos.size} cartas em estoque acharam página na Liga ✅`;
    await wait(() => !L.busyOthers(), 30 * 60000);
    await L.lock(() => L.pv(txt));
    return falta;
  } catch (e) { L.varrerErro = Date.now(); L.ev({ tipo: 'ERRO varredura Liga', msg: String(e) }); return 'erro ' + e; }
  finally { L.varrendo = false; }
};
L.semLiga = () => { try { return JSON.parse(localStorage.malori_leilao_semliga || 'null'); } catch (e) { return null; } };
// /tira N no seu chat (prévia da lista de conversas)
L.achouTira = () => {
  for (const t of L.previaSelf()) { const m = t.match(/^\/tira\s+([\d\s,e]+)$/i); if (m) return { txt: t, nums: [...new Set(m[1].match(/\d+/g).map(Number))] }; }
  return null;
};
L.tirar = async nums => {
  const c = L.cfg(), notas = [];
  let pool; try { pool = L.elegiveis(await L.candidatas(), c.n); } catch (e) { await L.pv(`🤖 Não consegui ler a planilha pra trocar (${e}). Tenta /tira de novo daqui a pouco.`); return 'tira falhou'; }
  const usados = new Set([...Object.values(c.cartas).map(L.chaveDe), ...(c.vetos || [])]);
  for (const k of nums) {
    const cd = c.cartas[k]; if (!cd) { notas.push(`Carta ${k}: não existe nesse leilão.`); continue; }
    const novo = await L.pegar(pool, cd.faixa, usados);
    if (!novo) { notas.push(`Carta ${k} (${cd.nome}): não achei outra na faixa ${cd.faixa || '?'} com lucro e foto sua. Ficou a mesma.`); continue; }
    c.vetos = [...(c.vetos || []), L.chaveDe(cd)]; c.cartas[k] = novo; delete L.imgs[k];
    notas.push(`Carta ${k}: ${cd.nome} → ${novo.nome} (Liga ${brl(novo.liga)})`);
  }
  localStorage.malori_leilao_cfg = JSON.stringify(c); L.ev({ tipo: '/tira', nums });
  await L.pv('🤖 Troca de cartas do leilão #' + c.n + '\n' + notas.join('\n') + '\n\nA prévia nova vem em seguida (precisa do /ok de novo).');
  return 'trocado';
};
// ---------- v0.6: comandos no seu chat — /iniciarleilao [qtde] [quando] [duração] [teste|valendo] [semspoiler] · /cancelarleilao N ----------
// v3.44: data sem ano que já passou = ano que vem, se for logo ali (em dezembro, "05/01 20h" dava "já passou")
const viraAno = d => { if (d.getTime() > Date.now()) return d; const x = new Date(d); x.setFullYear(x.getFullYear() + 1); return x.getTime() - Date.now() < 90 * 864e5 ? x : d; };
const DIA_N = { domingo: 0, segunda: 1, terca: 2, quarta: 3, quinta: 4, sexta: 5, sabado: 6, dom: 0, seg: 1, ter: 2, qua: 3, qui: 4, sex: 5, sab: 6 };
const AJUDA_CMD = ['Exemplos:', '/iniciarleilao 10 agora 30min', '/iniciarleilao 20 21h', '/iniciarleilao 15 amanha 20h', '/iniciarleilao 20 sexta 20h 24h valendo', '/iniciarleilao 8 05/12 19h30 2h teste semspoiler', '/iniciarleilao 10 agora 10h + brock henrique; 199/165; linha 87', '/iniciarleilao 24 quinta 20h 24h valendo malori + todas consignado ney', '/iniciarleilao 15 sexta 20h valendo chines -20% +10%',
  '', 'qtde = nº de cartas (padrão 20) · quando = agora, 21h, hoje 21h, amanha 20h, sexta 20h ou 05/12 20h · duração = 30min, 2h, 24h (padrão 24h) · teste/valendo (padrão: ' + (AUTO_DEF.teste ? 'teste' : 'valendo') + ') · idioma: chines, ingles, japones, portugues (só cartas desse idioma) · lances: -20% +10% (início e fim em % da Liga; padrão -15% a +15%, consignado -20% a 0%) · malori = no grupo da loja · semspoiler · depois de "+": cartas fixas (nome, código, origem ou "linha N" da Compras Cartas), separadas por ; ("todas ..." pega todas as que batem)'].join('\n');
L.parseIniciar = txt => {
  const ip = String(txt).search(/\+(?!\s*\d+\s*%)/), fixas = ip < 0 ? [] : String(txt).slice(ip + 1).split(/[;,]|\s+e\s+|\s\+\s*/).map(x => x.trim()).filter(Boolean);
  if (ip >= 0) txt = String(txt).slice(0, ip);
  const A = L.auto(), toks = String(txt).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/^\s*\/iniciarleilao/, '').trim().split(/\s+/).filter(Boolean);
  const o = { total: 20, teste: undefined, durMin: null, agora: false, semSpoiler: false, fixas }, pcts = [];
  const IDI = { chines: 'CN', chinesa: 'CN', chinesas: 'CN', cn: 'CN', ingles: 'EN', inglesa: 'EN', en: 'EN', japones: 'JP', japonesa: 'JP', jp: 'JP', portugues: 'PT', pt: 'PT', ptbr: 'PT', coreano: 'KR', coreana: 'KR', kr: 'KR' };
  let totalOk = false, dataT = null, semAno = false, diaOff = null, wd = null, hh = null, mm = 0;
  for (let t of toks) {
    t = t.replace(/-feira$/, '').replace(/[.,;]$/, '');
    let m;
    if (/^\d+$/.test(t) && !totalOk) { o.total = +t; totalOk = true; continue; }
    if (t === 'malori' || t === 'loja' || t === 'grupo') { o.loja = true; continue; } // v0.12: posta no grupo da loja
    if (t === 'teste') { o.teste = true; continue; }
    if (t in IDI) { o.idioma = IDI[t]; continue; } // v0.15.0
    if ((m = t.match(/^([+-]?\d{1,2})%$/))) { pcts.push(+m[1]); continue; } // v0.15.0: -20% +10%
    if (t === 'lance' || t === 'lances' || t === 'a' || t === 'ate') continue;
    if (t === 'valendo' || t === 'real') { o.teste = false; continue; }
    if (/^sem-?spoiler$/.test(t)) { o.semSpoiler = true; continue; }
    if (t === 'agora' || t === 'ja') { o.agora = true; continue; }
    if (t === 'hoje') { diaOff = 0; continue; }
    if (t === 'amanha') { diaOff = 1; continue; }
    if (t in DIA_N) { wd = DIA_N[t]; continue; }
    if ((m = t.match(/^(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?$/))) { const y = m[3] ? (+m[3] < 100 ? 2000 + +m[3] : +m[3]) : new Date().getFullYear(); dataT = new Date(y, +m[2] - 1, +m[1]); semAno = !m[3]; continue; }
    if ((m = t.match(/^(\d+)(?:min|m)$/))) { o.durMin = +m[1]; continue; }
    if ((m = t.match(/^(\d{1,2})(?:h|:)(\d{2})?$/)) && hh === null && !o.agora) { hh = +m[1]; mm = +(m[2] || 0); continue; }
    if ((m = t.match(/^(\d+)h$/))) { o.durMin = +m[1] * 60; continue; }
    return { erro: `não entendi "${t}".` };
  }
  if (pcts.length > 2) return { erro: 'faixa de lance: manda no máximo 2 porcentagens (início e fim), ex.: -20% +10%.' };
  if (pcts.length) { const de = pcts[0], ate = pcts.length > 1 ? pcts[1] : 15; if (!(de < ate)) return { erro: `faixa de lance: o início (${de}%) tem que ser menor que o fim (${ate}%).` }; if (de < -60 || ate > 60) return { erro: 'faixa de lance: use de -60% a +60%.' }; o.lance = { de, ate }; }
  if (fixas.length > o.total) o.total = fixas.length;
  if (!(o.total >= 1 && o.total <= 40)) return { erro: 'a quantidade de cartas tem que ser de 1 a 40.' };
  if (o.durMin !== null && !(o.durMin >= 5 && o.durMin <= 7 * 1440)) return { erro: 'a duração tem que ser de 5 min a 7 dias.' };
  if (!o.durMin) o.durMin = A.duracaoH * 60;
  if (o.agora) { o.semSpoiler = true; return o; }
  if (hh === null && dataT === null && diaOff === null && wd === null) return { erro: 'faltou dizer quando (agora, 21h, amanha 20h, sexta 20h ou 05/12 20h).' };
  if (hh === null) { hh = A.hora; mm = A.minuto; }
  if (hh > 23 || mm > 59) return { erro: 'horário inválido.' };
  const agoraT = Date.now();
  let d;
  if (dataT) d = dataT;
  else if (wd !== null) { d = new Date(); d.setHours(hh, mm, 0, 0); let add = (wd - d.getDay() + 7) % 7; if (add === 0 && d.getTime() <= agoraT) add = 7; d.setDate(d.getDate() + add); }
  else if (diaOff !== null) { d = new Date(); d.setDate(d.getDate() + diaOff); }
  else { d = new Date(); d.setHours(hh, mm, 0, 0); if (d.getTime() <= agoraT) d.setDate(d.getDate() + 1); }
  d.setHours(hh, mm, 0, 0);
  if (dataT && semAno) d = viraAno(d);
  o.inicio = d.getTime();
  if (o.inicio < agoraT + 5 * 60000) return { erro: 'esse horário já passou ou é daqui a menos de 5 min (use "agora").' };
  if (o.inicio - agoraT < 3 * 3600000) o.semSpoiler = true; // começa em menos de 3 h: sem spoiler
  return o;
};
// v0.18.5: /leilao (ou /verleilao) no seu chat = mostra o leilão preparado (grade + resumo). Nada vai pro grupo.
L.estadoLeilao = () => {
  const c = L.cfg(), l = L.log(), p = l.post || {}, f = l.fech || {};
  if (!c.cartas || !Object.keys(c.cartas).length || l.n !== c.n) return { tem: false };
  if (l.cancelado) return { tem: false, ult: `o #${c.n} foi cancelado` };
  if (f.ok || l.encerrado) return { tem: false, ult: `o #${c.n} já fechou` + (f.pagPedido && !f.pagAprovado ? ` · falta seu /envia ${c.n}` : '') };
  if (p.comecou) return { tem: true, rodando: true, txt: '🟢 *Rodando agora no grupo*', prox: `👉 Fechar antes da hora: /encerrar ${c.n}` };
  if (L.aprovado()) return { tem: true, txt: '✅ *Aprovado*' + (c.spoiler !== false && p.spoiler ? ' · spoiler já saiu' : ''), prox: `🕒 Mudar horário: /horario ${c.n} sexta 21h\n🗑️ Desistir antes de abrir: /cancelarleilao ${c.n}` };
  if ((p.aprov || {}).pedido) return { tem: true, txt: `🟡 *Esperando seu /ok ${c.n}*`, prox: `👉 Aprovar: /ok ${c.n}\n🔁 Trocar carta: /tira N (ex.: /tira 3 7)\n🕒 Mudar horário: /horario ${c.n} sexta 21h\n🗑️ Desistir: /cancelarleilao ${c.n}` };
  return { tem: true, txt: '⏳ *Sorteado* · a prévia pra aprovar ainda vai chegar', prox: `🕒 Mudar horário: /horario ${c.n} sexta 21h\n🗑️ Desistir: /cancelarleilao ${c.n}` };
};
L.textoVerLeilao = () => {
  const c = L.cfg(), e = L.estadoLeilao();
  if (!e.tem) return `🤖 Nenhum leilão preparado agora${e.ult ? ' (' + e.ult + ')' : ''}.\n\nPra preparar um:\n/iniciarleilao 20 sexta 20h\n/iniciarleilao 10 agora 30min teste`;
  const r2 = v => Math.round(v * 100) / 100, LN = '━━━━━━━━━━━━━━', p = L.log().post || {}, ks = L.ks(), ch = L.checar();
  const ini = T(c.inicio), fim = T(c.fim), spo = c.spoiler === false ? null : (c.spoiler ? T(c.spoiler) : ini - 2 * 864e5);
  const rapSemOk = c.rapido && !L.aprovado();
  let vIni = 0, vMax = 0, lIni = 0, lMax = 0, nConsig = 0, nSemCusto = 0;
  const cartas = ks.map(k => {
    const cd = c.cartas[k], o = L.opcoes(k) || [], mx = o.length ? L.maxDe(k) : 0;
    const extra = [cd.idioma && cd.idioma !== 'PT' ? (IDIOMA[cd.idioma] || cd.idioma) : '', cd.estado && cd.estado !== 'NM' ? cd.estado : ''].filter(Boolean).join(' · ');
    const preju = !cd.consig && cd.custo != null && o.length && o[0] < cd.custo && !cd.ok;
    let info = cd.liga ? 'Liga ' + brl(Number(cd.liga)) : '';
    if (o.length) { vIni += o[0]; vMax += mx; }
    if (cd.consig) { nConsig++; info += (info ? ' · ' : '') + '🤝 consignado' + (cd.dono ? ' ' + cd.dono : ''); }
    else if (cd.custo != null && o.length) { lIni += o[0] - cd.custo; lMax += mx - cd.custo; info += (info ? ' · ' : '') + `custo ${brl(cd.custo)} · lucro ${brl(r2(o[0] - cd.custo))} a ${brl(r2(mx - cd.custo))}`; }
    else nSemCusto++;
    return [`*${k}.* ${cd.nome}${cd.cod ? ' (' + cd.cod + ')' : ''}${extra ? ' · ' + extra : ''}${preju ? ' ❌' : ''}`,
      o.length ? `      ${brl(o[0])} → *${brl(mx)}*` : '      ⚠️ sem preço',
      info ? '      ' + info : ''].filter(Boolean).join('\n');
  });
  const obs = [nConsig ? `${nConsig} consignada(s) fora do lucro` : '', nSemCusto ? `${nSemCusto} sem custo` : ''].filter(Boolean).join(' · ');
  return [
    `🔨 *LEILÃO #${c.n}* · malori TCG ${c.teste ? '🧪 TESTE' : '💰 VALENDO'}`,
    e.txt,
    LN,
    rapSemOk ? `⚡ Abre ${c.rapido.abreEmMin} min depois do seu /ok e dura ${durFmt(c.rapido.min * 60000)}${c.rapido.semSpoiler ? ' · sem spoiler' : ''}`
      : [spo ? `👀 Spoiler: ${fmtDia(spo)}${p.spoiler && p.spoiler !== 'pulado (atrasado)' ? ' ✔️' : ''}` : '👀 Sem spoiler',
         `🟢 Abre: ${fmtDia(ini)}${p.comecou ? ' ✔️' : ''}`,
         `🏁 Fecha: ${fmtDia(fim)} · ${durFmt(fim - ini)}`].join('\n'),
    `📍 ${c.grupo || 'grupo'}`,
    LN,
    `🃏 *${ks.length} cartas* · lance inicial → arremate`,
    '',
    cartas.join('\n\n'),
    LN,
    '💵 *Se todas venderem*',
    `No lance inicial: ${brl(r2(vIni))} · lucro ${brl(r2(lIni))}`,
    `No arremate: ${brl(r2(vMax))} · lucro ${brl(r2(lMax))}`,
    ...(obs ? ['_(' + obs + ')_'] : []),
    ...(ch.erros.length || ch.avisos.length ? [LN, ...ch.erros.map(x => '❌ ' + x), ...ch.avisos.map(x => '⚠️ ' + x)] : []),
    LN,
    e.prox
  ].join('\n');
};
L.verLeilao = async () => {
  const c = L.cfg(), e = L.estadoLeilao(), txt = L.textoVerLeilao();
  if (e.tem) {
    try { await L.preparar(); await L.sendFoto(await L.grade(e.rodando ? 'abertura' : 'spoiler'), `🤖 Leilão #${c.n} — só pra você ver, nada vai pro grupo.`, true); }
    catch (err) { L.ev({ tipo: 'ERRO /leilao (foto)', msg: String(err) }); }
  }
  await L.pv(txt); L.ev({ tipo: '/leilao respondido' });
  return 'mostrei o leilão';
};
// v0.18.6: /horario N <quando> [duração] — muda o horário do leilão preparado (ainda não aberto). Pede o /ok de novo.
L.trocarHorario = cmd => {
  const c = L.cfg(), l = L.log(), p = l.post || {}, e = L.estadoLeilao();
  const ex = `Ex.: /horario ${c.n} sexta 21h · /horario ${c.n} amanha 20h 2h · /horario ${c.n} 20/12 19h30 · /horario ${c.n} agora 30min`;
  const m = String(cmd).trim().match(/^\/horario\s+#?(\d+)\s+(.+)$/i);
  if (!m) return `🤖 Manda o número do leilão e o novo horário.\n${ex}`;
  const n = +m[1], resto = m[2];
  if (!e.tem || n !== c.n) return `🤖 O leilão #${n} não está preparado agora.` + (e.tem ? ` O preparado é o #${c.n}.` : '');
  if (p.comecou) return `🤖 O leilão #${n} já abriu no grupo; não dá pra mudar o horário. Pra fechar antes: /encerrar ${n}`;
  const o = L.parseIniciar('/iniciarleilao 1 ' + resto.replace(/^\s*(?:pra|para)\s+/i, ''));
  if (o.erro) return `🤖 /horario: ${o.erro}\n${ex}`;
  if (o.loja || o.teste !== undefined || o.idioma || o.lance || (o.fixas && o.fixas.length)) return `🤖 /horario só muda quando começa e quanto dura.\n${ex}`;
  const toks = resto.toLowerCase().split(/\s+/), hOuMin = toks.filter(t => /^\d+(?:h\d{0,2}|min|m|:\d{2})$/.test(t));
  const durDada = toks.some(t => /^\d+(?:min|m)$/.test(t)) || hOuMin.length >= 2 || (o.agora && hOuMin.length >= 1);
  const durAntiga = c.rapido ? c.rapido.min * 60000 : T(c.fim) - T(c.inicio), dur = durDada ? o.durMin * 60000 : durAntiga;
  const ini = o.agora ? Date.now() + 2 * 60000 : o.inicio, antes = { i: c.inicio, f: c.fim };
  const spoSaiu = p.spoiler && p.spoiler !== 'pulado (atrasado)';
  c.inicio = isoLocal(ini); c.fim = isoLocal(ini + dur); delete c.rapido;
  if (!spoSaiu) c.spoiler = c.spoiler === false || o.semSpoiler ? false : isoLocal(Math.max(ini - L.auto().spoilerDias * 864e5, Date.now()));
  localStorage.malori_leilao_cfg = JSON.stringify(c);
  for (const k of ['aviso', 'semAprovAviso', 'atrasoAviso', 'spoilerEspera']) delete p[k];
  if (p.spoiler === 'pulado (atrasado)') delete p.spoiler;
  l.post = p; L.save(l); L.ev({ tipo: 'HORÁRIO trocado pelo comando', antes, inicio: c.inicio, fim: c.fim, spoiler: c.spoiler });
  return [`🤖 Leilão #${n}: horário trocado ✅`,
    `🟢 Abre: ${fmtDia(ini)}`, `🏁 Fecha: ${fmtDia(ini + dur)} · ${durFmt(dur)}`,
    spoSaiu ? '⚠️ O spoiler já saiu com a data antiga. Se quiser, avisa no grupo a data nova.' : c.spoiler === false ? '👀 Sem spoiler' : `👀 Spoiler: ${fmtDia(T(c.spoiler))}`,
    '', `Já te mando a prévia de novo. Pra valer, responde /ok ${n}.`].join('\n');
};
L.cmdTick = async () => {
  const linhas = L.previaSelf(), cmd = linhas.find(t => /^\/(iniciarleilao|cancelarleilao|encerrar(?:leilao)?|(?:ver)?leilao|horario)\b/i.test(t)), ult = localStorage.malori_leilao_cmdult || '';
  if (!cmd) { if (ult) delete localStorage.malori_leilao_cmdult; return null; }
  const sig = cmd + ' @' + (linhas.find(t => /^\d{1,2}:\d{2}$/.test(t)) || ''); // v0.14.16: o mesmo comando mandado de novo (outro horário) vale de novo
  if (sig === ult || cmd === ult) return null;
  localStorage.malori_leilao_cmdult = sig; L.ev({ tipo: 'COMANDO', cmd });
  if (/^\/(?:ver)?leilao\b/i.test(cmd)) return L.lock(() => L.verLeilao()); // v0.18.5
  if (/^\/horario\b/i.test(cmd)) { const r = L.trocarHorario(cmd); return L.lock(() => L.pv(r)); } // v0.18.6
  if (LEILAO_TRAVADO && /^\/iniciarleilao/i.test(cmd)) return L.lock(() => L.pv(MSG_TRAVADO));
  const c = L.cfg(), l = L.log(), p = l.post || {};
  if (/^\/encerrar/i.test(cmd)) { // v3.10
    const n = +((cmd.match(/\d+/) || [])[0] || 0);
    if (!n) return L.lock(() => L.pv('🤖 Manda com o número do leilão: /encerrar ' + c.n));
    if (n !== c.n || l.n !== c.n || l.cancelado || l.encerrado || (l.fech || {}).ok) return L.lock(() => L.pv(`🤖 O leilão #${n} não está rodando agora.`));
    if (!p.comecou) return L.lock(() => L.pv(`🤖 O leilão #${n} ainda não abriu. Pra desistir dele: /cancelarleilao ${n}`));
    c.fimOriginal = c.fimOriginal || c.fim; c.fim = isoLocal(Date.now()); localStorage.malori_leilao_cfg = JSON.stringify(c);
    l.fimManual = now(); L.save(l); L.ev({ tipo: 'ENCERRADO antes pelo comando', fimOriginal: c.fimOriginal });
    return L.lock(() => L.pv(`🤖 Leilão #${n}: encerrando agora (era até ${fmtDia(T(c.fimOriginal))}). Leio os votos uma última vez e fecho normal.`));
  }
  if (/^\/cancelarleilao/i.test(cmd)) {
    const n = +((cmd.match(/\d+/) || [])[0] || 0);
    if (!n) return L.lock(() => L.pv('🤖 Manda com o número do leilão: /cancelarleilao ' + c.n));
    if (n !== c.n || l.n !== c.n || l.cancelado || (l.fech || {}).ok) return L.lock(() => L.pv(`🤖 O leilão #${n} não está preparado nem rodando agora.`));
    if (p.comecou) return L.lock(() => L.pv(`🤖 O leilão #${n} já abriu no grupo; não dá pra cancelar pelo comando.`));
    l.cancelado = now(); L.save(l); L.ev({ tipo: 'CANCELADO pelo comando' });
    localStorage.malori_auto_espera = String(Date.now() + 15 * 60000); // v0.14.16: depois do cancelar, o automático espera 15 min (dá tempo de mandar o /iniciarleilao)
    return L.lock(() => L.pv(`🤖 Leilão #${n} cancelado (não postei nada no grupo).`));
  }
  if (!L.livre()) {
    const msg = p.comecou ? `🤖 O leilão #${c.n} está rodando agora. Espera ele fechar pra iniciar outro.`
      : `🤖 Já tem o leilão #${c.n} preparado (ainda não abriu). Se quiser trocar, manda /cancelarleilao ${c.n} e depois o /iniciarleilao de novo.`;
    return L.lock(() => L.pv(msg));
  }
  const o = L.parseIniciar(cmd);
  if (o.erro) return L.lock(() => L.pv('🤖 /iniciarleilao: ' + o.erro + '\n\n' + AJUDA_CMD));
  const rapido = o.agora ? { min: o.durMin, abreEmMin: 1, semSpoiler: true } : null;
  return L.lock(() => L.montarLeilao(o.agora ? null : o.inicio, rapido, { total: o.total, teste: o.teste, durMin: o.durMin, semSpoiler: o.semSpoiler, manual: true, fixas: o.fixas, loja: o.loja, idioma: o.idioma, lance: o.lance }));
};

// na abertura: carta vendida/reservada depois do sorteio não é postada
L.conferirEstoque = async () => {
  const c = L.cfg(); let cands;
  try { cands = await L.candidatas(); } catch (e) { L.ev({ tipo: 'não conferi estoque na abertura', msg: String(e) }); return; }
  const disp = new Set(cands.filter(r => r.reservado !== 'sim').map(r => L.chave(r.codigo, r.estado, r.idioma))), pul = {};
  for (const k of L.ksAll()) if (!disp.has(L.chaveDe(c.cartas[k]))) pul[k] = true;
  setPost({ conferido: now(), pulada: pul });
  const ks = Object.keys(pul);
  if (ks.length) await L.pv(`🤖 Leilão #${c.n}: ${ks.map(k => `carta ${k} (${c.cartas[k].nome})`).join(', ')} saiu do estoque ou foi reservada depois do sorteio. Não vou postar.`);
};
// simula o sorteio sem mandar nada (pra conferir no console)
L.simularSorteio = async () => { const S = L.proximoSlot(), n = Math.max(L.cfg().n || 0, L.log().n || 0) + 1, pool = L.elegiveis(await L.candidatas(), n), A = L.auto(), out = {};
  for (const f of A.faixas) out[f.id] = pool.filter(e => e.faixa === f.id).slice(0, f.qtd + 3).map(e => `${e.carta} ${e.codigo} · Liga ${e.liga} · custo ${e.custo} · lucro ${e.lucro}`);
  return { leilao: n, inicio: S && new Date(S).toLocaleString('pt-BR'), sorteioEPrevia: S && new Date(L.horaPrevia(S)).toLocaleString('pt-BR'), elegiveis: pool.length, porFaixa: out }; };

// ---------- v0.13: divulgação do leilão nos grupos parceiros (aba Parcerias) ----------
// Só no leilão VALENDO do grupo da loja. Todo dia, do spoiler até o fim do leilão, manda no seu PV a prévia (imagem + texto + grupos e horários)
// e espera "/divulga N". Com o ok, posta em cada grupo no horário sorteado daquele dia (10h–21h30, variando). 1 post por grupo por dia.
// título do grupo no WhatsApp (emoji pode faltar: a busca ignora) · de/ate = janela de horário do grupo (padrão 10h–21h30)
// v0.13.5: cada parceiro tem uma PALAVRA-CHAVE (k). O script busca o grupo cujo nome CONTÉM a chave (sem ligar pra maiúscula, acento ou emoji).
// Assim, se o dono mudar o nome (ex.: "leilão 19h Rota 16 TCG", "Leilão QUARTA AmourahTCG"), continua achando. t = nome que aparece pra você.
// pode: g = nosso grupo · l = leilão · v = live · c = lacrados (aba Parcerias; vazio/"?" = não). semana: temas só 1x por semana.
// de/ate = horário do grupo (padrão 10h–21h30) · dias: 0=dom … 6=sáb (sem dias = todo dia). Sempre 1 post por dia por grupo.
const PARCEIROS = [
  { t: 'VIT STORE TCG', k: 'vit store', pode: 'glvc', max: 2 }, { t: 'PJ TCG | Chat da Resenha', k: 'chat da resenha', pode: 'glvc', max: 2 },
  { t: 'LYF CARDS', k: 'lyf cards', titulo: 'LYF CARDS 🌳🐸🦎', busca: 'lyf', pode: 'glc' }, { t: 'Pikeno TCG', k: 'pikeno', pode: 'gl' }, { t: 'King TCG', k: 'king tcg', pode: 'glvc' },
  { t: 'Trio de Kanto TCG', k: 'trio de kanto', pode: 'glv' }, { t: "Nacc's Hub TCG", k: 'nacc', tem: 'hub', busca: 'nacc', pode: 'gl' }, { t: 'Biludo TCG', k: 'biludo', pode: 'glvc', max: 5 },
  { t: 'LIMA CARDS', k: 'lima cards', pode: 'glvc', semana: 'vc' }, { t: 'Trubby Cards', k: 'trubby', pode: 'gl' }, { t: 'TPP POKÉMONS', k: 'tpp', pode: 'gl' },
  { t: 'Rota 16 TCG', k: 'rota 16', pode: 'gl', ate: 18 }, { t: 'Leilão Giik House', k: 'giik house', pode: 'gl' }, { t: 'Psymaniack', k: 'psymaniack', tem: 'leilao', pode: 'gl' },
  { t: 'ARREMATES TCG', k: 'arremates', busca: 'arremates', pode: 'gl', de: 10, ate: 18, dias: [1, 2, 3, 4, 5] }, { t: 'AmourahTCG', k: 'amourahtcg 24h grupo 2', tem: 'leilao', busca: 'amourah', pode: 'gl', de: 10, ate: 18, dias: [1, 2, 3, 4, 5, 6] },
  { t: 'Taberna Chapéu de palha', k: 'taberna chapeu', pode: 'glvc' },
  { t: 'Mar de Cartas', k: 'mar de cartas', busca: 'mar de cartas', pode: 'glv', de: 10, ate: 18, dias: [1, 2, 3, 4, 5] }, { t: 'Buba Card Store', k: 'buba', pode: 'glv', de: 10, ate: 18, dias: [1, 2, 3, 4, 5] },
  { t: '[ARX] Pokémon TCG - Leilões', k: 'arx pokemon', busca: 'arx', pode: 'gl' },
  { t: 'MERCADO DO REINO', k: 'mercado do reino', busca: 'reino', pode: 'gl' }]; // v2.89: Kingdom TCG Store (comunidade), 1x/dia, leilão e nosso grupo
const chaveN = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\p{L}\p{N} ]/gu, ' ').replace(/\s+/g, ' ').trim();
// acha o nome atual do grupo pela chave: busca na lista de conversas; se achar mais de um grupo diferente, não arrisca
// v3.48: cada grupo do WhatsApp tem um código que não muda quando o dono troca o nome. Na 1ª vez que acha o parceiro pelo nome (ou quando você escolhe no menu),
// guarda o código em localStorage.malori_parc_ids {parceiro: {id, nome, manual, antes}}; daí em diante vale o código, não o nome.
const PARC_IDS = 'malori_parc_ids';
L.gruposWA = () => { try { const C = typeof U.require === 'function' && U.require('WAWebCollections'); if (!C || !C.Chat) return [];
  return C.Chat.getModelsArray().filter(c => /@g\.us$/.test((c.id && c.id._serialized) || '')).map(c => ({ id: c.id._serialized, nome: String(c.formattedTitle || c.name || '').trim(), saiu: !!c.isReadOnly })).filter(g => g.nome); } catch (e) { return []; } };
const grupoMeu = (p, t) => !p.teste && [GRUPO_LOJA.grupo, 'Trubby x Malori'].some(x => chaveN(x) === chaveN(t)); // "Trubby x Malori" não é o parceiro "Trubby Cards"
L.parcPorNome = (p, gs) => { const k = chaveN(p.k || p.t), tem = chaveN(p.tem || '').split(' ').filter(Boolean), alvo = chaveN(p.t);
  const b = gs.filter(g => { const n = chaveN(g.nome); return !grupoMeu(p, g.nome) && n.includes(k) && tem.every(w => n.includes(w)); }); if (p.titulo) { const x = b.filter(g => g.nome === p.titulo.trim()); if (x.length === 1) return x[0]; }
  if (b.length > 1) { const x = b.filter(g => chaveN(g.nome) === alvo); if (x.length === 1) return x[0]; } return b.length === 1 ? b[0] : null; };
// grupo do parceiro agora: {id, nome} ou null
L.parcGrupo = (p, lista) => { const gs = lista || L.gruposWA(), ids = jL(PARC_IDS, {}), v = ids[p.t]; let g = v && gs.find(x => x.id === v.id && !x.saiu);
  if (g) { if (g.nome !== v.nome) { ids[p.t] = { ...v, nome: g.nome, antes: v.nome }; localStorage[PARC_IDS] = JSON.stringify(ids); L.ev({ tipo: 'PARCEIRO mudou o nome do grupo', grupo: p.t, de: v.nome, para: g.nome }); } return g; }
  if (p.extra) return null; // v3.81: adicionado por comando só vale pelo código do grupo
  g = L.parcPorNome(p, gs.filter(x => !x.saiu)); if (!g || Object.entries(ids).some(([t, x]) => t !== p.t && x.id === g.id)) return null; // grupo que já é de outro parceiro não serve
  if (!v || !gs.some(x => x.id === v.id && !x.saiu)) { ids[p.t] = { id: g.id, nome: g.nome }; localStorage[PARC_IDS] = JSON.stringify(ids); L.ev({ tipo: 'PARCEIRO: código do grupo guardado', grupo: p.t, nome: g.nome }); } return g; };
L.parcAprende = () => { if (Date.now() - (L.parcTs || 0) < 10 * 60000) return; const gs = L.gruposWA(); if (gs.length < 3) return; L.parcTs = Date.now(); for (const p of PARCEIROS) L.parcGrupo(p, gs); };
L.acharParceiro = async p => {
  { const g = L.parcGrupo(p); if (g) { if (W.__nucleo) (W.__nucleo.fixos = W.__nucleo.fixos || {})[g.nome] = g.id; return g.nome; } } // v3.48
  if (p.extra) throw 'não achei o grupo (você saiu dele?): manda /parceiro lá dentro de novo ou escolhe no menu 🎴 > Divulgação > Grupos';
  // v0.14.17: (1) olha os 2 primeiros títulos da linha (grupo de comunidade mostra o nome da comunidade em cima);
  // (2) "tem": palavra que também tem que estar no nome (ex.: leilao); (3) com mais de um, fica o de nome igual ao cadastrado;
  // (4) a busca usa uma palavra só, sem acento (a busca do WhatsApp não acha "chapeu" em "Chapéu" nem "arx pokemon" em "[ARX] Pokémon").
  const k = chaveN(p.k || p.t), tem = chaveN(p.tem || '').split(' ').filter(Boolean), alvo = chaveN(p.t);
  const dosOutros = Object.entries(jL(PARC_IDS, {})).filter(([t]) => t !== p.t).map(x => x[1].nome);
  const ok = t => { const n = chaveN(t); return !grupoMeu(p, t) && !dosOutros.includes(String(t).trim()) && n.includes(k) && tem.every(w => n.includes(w)); };
  const GEN = ['cards', 'card', 'tcg', 'store', 'house', 'de', 'da', 'do', 'pokemon', 'pokemons', 'leilao', 'leiloes', 'cartas', 'grupo', 'hub'], busca = p.busca || k.split(' ').filter(w => !GEN.includes(w)).sort((a, b) => b.length - a.length)[0] || k;
  const setS = v => { if (W.__nucleo && W.__nucleo.setSearch) return W.__nucleo.setSearch(v); const inp = document.querySelector('#side input'); if (!inp) return; Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(inp, v); inp.dispatchEvent(new Event('input', { bubbles: true })); };
  // v0.14.19: ignora o seu chat e textos de mensagem (a prévia da última mensagem também tem title; a lista do /divulga tudo tinha os nomes dos grupos)
  const ehNome = t => t && t.length <= 90 && !/[\n\u202a\u202c]|🤖/.test(t);
  const lista = () => [...new Set([...document.querySelectorAll('#side [role=row], #side [role=listitem]')].filter(r => !(W.__nucleo && W.__nucleo.ehSelfRow && W.__nucleo.ehSelfRow(r)) && !/\(voc[eê]\)|mensagens para mim/i.test(r.innerText.split('\n')[0] || ''))
    .map(r => [...r.querySelectorAll('span[title]')].slice(0, 2).map(e => e.getAttribute('title')).find(t => ehNome(t) && ok(t))).filter(Boolean))];
  const escolhe = ts => { if (ts.length > 1) { const ig = ts.filter(t => chaveN(t) === alvo); if (ig.length === 1) return ig; } return ts; };
  // v2.61: primeiro pelos módulos do WhatsApp — só GRUPOS de verdade (contato "Assistente Giik House" ou "Victor naccs" não atrapalha mais)
  try { const C = typeof U.require === 'function' && U.require('WAWebCollections');
    if (C && C.Chat) { const gs = [...new Set(C.Chat.getModelsArray().filter(c => /@g\.us$/.test((c.id && c.id._serialized) || '')).map(c => c.formattedTitle || c.name || '').filter(t => ehNome(t) && ok(t)))];
      // v2.63: "titulo" = nome exato do grupo (dois grupos LYF CARDS, só os emojis mudam de ordem)
      if (p.titulo) { const ex = gs.filter(t => t.trim() === p.titulo.trim()); if (ex.length === 1) return ex[0]; }
      const e = escolhe(gs); if (e.length === 1) return e[0]; } } catch (e) {}
  let ts = escolhe(lista());
  if (ts.length !== 1) { setS(busca); await wait(() => lista().length, 8000); await sleep(800); ts = escolhe(lista()); setS(''); await sleep(600); }
  const curto = t => t.length > 26 ? t.slice(0, 25) + '…' : t;
  if (!ts.length) throw 'não achei o grupo (mudou de nome?): escolhe ele no menu 🎴 > Divulgação > Grupos. Procurei ' + `grupo com "${k}"${tem.length ? ' + "' + tem.join(' ') + '"' : ''} no nome`;
  if (ts.length > 1) throw `${ts.length} grupos batem: ${ts.map(curto).join(' | ')}`;
  return ts[0];
};
const CONVITE = 'https://chat.whatsapp.com/G8LPWU0n7kE1zrQeWkbdkf';
const hojeKey = (t = Date.now()) => { const d = new Date(t); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
// v0.14.5: "leilão preparado" = aprovado com /ok (não espera mais o spoiler). Pros parceiros só o leilão VALENDO no grupo da loja;
// pro grupo de teste (qualquer = true) vale qualquer leilão aprovado.
L.divPorqueNao = qualquer => { const c = L.cfg(), l = L.log();
  if (l.n !== c.n || l.cancelado || (l.fech || {}).ok) return 'não tem leilão preparado agora';
  if (l.encerrado || Date.now() >= T(c.fim) - 60 * 60000) return `o leilão #${c.n} já acabou ou acaba em menos de 1 h`;
  if (!L.aprovado()) return `o leilão #${c.n} ainda não foi aprovado (falta o /ok ${c.n})`;
  if (!qualquer && c.grupo !== GRUPO_LOJA.grupo) return `o leilão #${c.n} é no grupo ${c.grupo}, não no grupo da loja (pros parceiros só vai leilão do grupo da loja; use "malori" no /iniciarleilao)`;
  if (!qualquer && c.teste) return `o leilão #${c.n} é TESTE`;
  return null; };
L.divAtiva = qualquer => !L.divPorqueNao(qualquer);
L.divTexto = () => {
  const c = L.cfg(), ini = T(c.inicio), fim = T(c.fim), abriu = Date.now() >= ini, ks = L.ks(), min = Math.min(...ks.map(k => L.opcoes(k)[0]));
  const top = ks.slice().sort((a, b) => (c.cartas[b].liga || 0) - (c.cartas[a].liga || 0)).slice(0, 3).map(k => L.partes(k)[0]);
  return [abriu ? `🔨 *LEILÃO #${c.n} ROLANDO AGORA na malori TCG!*` : `🔨 *LEILÃO #${c.n} da malori TCG*`, '',
    abriu ? `⏳ Termina ${fmtDia(fim)}` : `🗓️ ${diaCurto(ini, ' às ')} · ${durFmt(fim - ini)} de leilão`,
    ks.every(k => c.cartas[k].consig) ? `🃏 ${ks.length} cartas, todas com lance a partir de 20% abaixo da Liga` : `🃏 ${ks.length} cartas, lances a partir de ${brl(min)}`, `⭐ Destaques: ${top.join(', ')}`, '',
    '👉 Pra dar lance, entra no grupo:', CONVITE, '', '🤖 _Mensagem automática da malori TCG_'].join('\n');
};
// ---------- v0.14: divulgação GERAL nos parceiros (leilão > live > nosso grupo > lacrados) ----------
// Regras (Gabriel, 01/12/2026): 1 post por grupo por dia, só o que cada grupo libera (aba Parcerias), dentro do dia/horário dele.
//   Tema do dia, por prioridade: leilão (se tem leilão valendo no grupo da loja) > live (marcada com /live, sai 1 a 2 h antes)
//   > nosso grupo > lacrados (só onde não deu nenhum dos outros). Na dúvida, não manda.
// Aprovação: manda a prévia no seu PV (um exemplo de cada tema + grupos e horários) e só posta depois do "/divulga ok".
//   Mudou o tema de algum grupo (ex.: saiu o spoiler do leilão, você marcou live) → prévia nova só desses, precisa de outro /divulga ok.
// Estado: localStorage.malori_div {dia, plano: {grupo: {tema, t, ok, pv, feito, erros, desistiu}}, pedido, lacrados, lacDia}
//   live: localStorage.malori_live {ts} · semanal (LIMA): localStorage.malori_div_semana {grupo: {live: ts, lacrado: ts}}
const DIV_AUTO = 30 * 60000; // v3.22: prévia libera sozinha depois disso
const DIV_KEY = 'malori_div', TEMAS = ['leilao', 'live', 'grupo', 'lacrado'], LETRA = { leilao: 'l', live: 'v', grupo: 'g', lacrado: 'c' };
const TEMA_NOME = { leilao: 'Leilão', live: 'Live', grupo: 'Nosso grupo', lacrado: 'Lacrados' }, TEMA_ICO = { leilao: '🔨', live: '🔴', grupo: '👥', lacrado: '📦' };
const jL = (k, d) => { try { const v = JSON.parse(localStorage[k] || 'null'); return v == null ? d : v; } catch (e) { return d; } };
L.divGet = () => jL(DIV_KEY, {}); L.divSet = o => { localStorage[DIV_KEY] = JSON.stringify(o); };
const horaHoje = h => { const d = new Date(); d.setHours(Math.floor(h), Math.round((h % 1) * 60), 0, 0); return d.getTime(); };
L.live = () => { const v = jL('malori_live', null); return v && v.ts > Date.now() - 3 * 3600000 ? v : null; };
// janela [de, até] em que o tema pode sair hoje (null = não tem esse tema hoje)
L.divJanela = tema => { const agora = Date.now();
  if (tema === 'leilao') return L.divAtiva() ? [agora, T(L.cfg().fim) - 60 * 60000] : null;
  if (tema === 'live') { const lv = L.live(); return lv && hojeKey(lv.ts) === hojeKey() ? [lv.ts - 2 * 3600000, lv.ts - 60 * 60000] : null; }
  return [agora, horaHoje(23.98)]; };
// melhor tema possível hoje pra este grupo: {tema, a, b} ou null
// v0.15.1 (09/12, Gabriel): no dia da live, live > leilão > grupo > lacrados. "sem" = tema que já tem post hoje (2º post de quem libera mais de 1).
const PRIO = ['live', 'leilao', 'grupo', 'lacrado'];
L.divOpcao = (p, dv, semTema) => {
  if (p.dias && !p.dias.includes(new Date().getDay())) return null;
  const agora = Date.now(), sem = jL('malori_div_semana', {})[p.t] || {};
  for (const tema of PRIO) {
    if (tema === semTema) continue;
    if (!(p.pode || '').includes(LETRA[tema])) continue;
    if ((p.semana || '').includes(LETRA[tema]) && agora - (sem[tema] || 0) < 7 * 864e5) continue;
    if (tema === 'lacrado' && !(dv.lacrados || []).length) continue;
    const j = L.divJanela(tema); if (!j) continue;
    const a = Math.max(j[0], agora + 15 * 60000, horaHoje(p.de || 10)), b = Math.min(j[1], horaHoje(p.ate || 21.5));
    if (b > a) return { tema, a, b };
  }
  return null; };
// textos
// v0.14.6: o texto só fala do que o grupo libera (sem lacrados onde não pode lacrado, sem live/leilão onde não pode)
const podeP = (p, l) => !p || (p.pode || '').includes(l);
L.divTextoLive = p => { const lv = L.live(); return [`🔴 *LIVE HOJE às ${hm(lv.ts)} no TikTok da malori TCG!*`, '',
  podeP(p, 'c') ? '📦 Abertura de lacrados e cartas avulsas abaixo da Liga' : '🃏 Cartas avulsas abaixo da Liga', '', '👉 Segue e ativa o lembrete: tiktok.com/@malori_tcg', '', '🤖 _Mensagem automática da malori TCG_'].join('\n'); };
L.divTextoGrupo = p => ['🧬 *Conhece o grupo da malori TCG?*', '', ...(podeP(p, 'l') ? ['🔨 Leilões de cartas avulsas'] : []),
  podeP(p, 'c') ? '💸 Cartas e lacrados abaixo da Liga' : '💸 Cartas avulsas abaixo da Liga',
  ...(podeP(p, 'v') ? ['🔴 Aviso das lives no TikTok'] : []), '💳 Pix ou cartão · envio pra todo o Brasil', '', '👉 Entra aqui: ' + CONVITE, '', '🤖 _Mensagem automática da malori TCG_'].join('\n');
L.divTextoLacrado = dv => { const ls = dv.lacrados || [], abaixo = ls.length && ls.every(x => x.liga > x.p);
  return ['📦 *Lacrados na malori TCG*' + (abaixo ? ' · abaixo da Liga' : ''), '', ...ls.map(x => `• ${x.nome} · *${brl(x.p)}*` + (x.liga > x.p ? ` _(Liga ${brl(x.liga)})_` : '')), '',
    '🛒 Todos no site: tinyurl.com/maloritcg', '💬 Ou chama no grupo: ' + CONVITE, '', '🤖 _Mensagem automática da malori TCG_'].join('\n'); };
L.divTextoDe = (tema, dv, p) => tema === 'leilao' ? L.divTexto() : tema === 'live' ? L.divTextoLive(p) : tema === 'grupo' ? L.divTextoGrupo(p) : L.divTextoLacrado(dv);
const parceiroDe = g => [...PARCEIROS, DIV_TESTE].find(x => x.t === g);
// sugestão de lacrados (aba "Ofertas zap"): com estoque, R$ 25+, sem acessório; primeiro os abaixo da Liga, depois os parados há mais tempo
const CSV_LACRADOS = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vT4gw0G6BFki1o1M77xIMkXc3N6-ozP2y1bYqkEdIqLe6c8aOUQSTtcZtdMYBrOJb09hJpekU9CgLpH/pub?gid=1712012026&single=true&output=csv';
L.divLacrados = async () => {
  const rows = csvParse(await gmText(CSV_LACRADOS + '&t=' + Date.now())), h = (rows[0] || []).map(chaveN), ix = n => h.indexOf(n);
  if (ix('produto') < 0) throw 'aba Ofertas zap com cabeçalho inesperado';
  return rows.slice(1).map(r => ({ nome: (r[ix('produto')] || '').trim(), q: parseInt(r[ix('qtde')]) || 0, p: dinheiro(r[ix('preco')]), d: parseInt(r[ix('dias')]) || 0, liga: ix('liga') < 0 ? null : dinheiro(r[ix('liga')]) }))
    .filter(x => x.nome && x.q > 0 && x.p >= 25 && !/sleeve|toploader|chaveirinho/i.test(x.nome))
    .sort((a, b) => ((b.liga > b.p) - (a.liga > a.p)) || b.d - a.d).slice(0, 3);
};
// manda só texto num grupo parceiro (grupo fechado pra admins → 'FECHADO')
L.sendTextoPara = async (nome, txt) => {
  // v3.45: texto vai direto pelos módulos (funciona com a janela escondida e não ocupa a tela). Grupo que não aceita mensagem segue pela tela, que sabe dizer o motivo
  const nu = W.__nucleo, H = U.__hidetag, ch = nu && nu.chatPor && nu.chatPor(nome);
  if (ch && H && H.mandar && H.ok() && !ch.isReadOnly && /@g\.us$/.test(ch.id._serialized)) { if (L.fechadoMod(nome) === true) throw 'FECHADO'; let q = null, er = '';
    try { q = await H.mandar(ch, H.fim(txt)); } catch (e) { er = String(e); }
    if (q && q.messageSendResult === 'OK') return true;
    L.ev({ tipo: 'divulgação: módulos não confirmaram, vou pela tela', grupo: nome, msg: er || String(JSON.stringify(q)).slice(0, 80) }); }
  await L.closePanel();
  { const ab = await L.openChat(nome, nome); await sleep(800); if (await L.avisoIndisp()) throw 'INDISPONIVEL'; if (!ab) throw 'nao abriu ' + nome; }
  if (!await L.openChat(nome, nome) || !(W.__nucleo ? W.__nucleo.noChat(nome) : header().startsWith(nome))) throw 'nao abriu ' + nome;
  const b0 = document.querySelector('footer [contenteditable=true]');
  if (!b0) { if (/somente (os )?admin|apenas (os )?admin|only admins/i.test((document.querySelector('#main footer') || document.querySelector('#main')).innerText || '')) throw 'FECHADO'; throw 'sem caixa de texto'; }
  if (b0.innerText.trim()) throw 'caixa com rascunho';
  return L.sendHere(txt, nome); };
// v2.69: grupo fechado (só admins mandam) visto pelos módulos, SEM abrir o grupo na tela. true = fechado · false = aberto · null = não sei
L.fechadoMod = nome => { try { const C = typeof U.require === 'function' && U.require('WAWebCollections'); if (!C || !C.Chat) return null;
  const cs = C.Chat.getModelsArray().filter(c => /@g\.us$/.test((c.id && c.id._serialized) || '') && (c.formattedTitle || c.name || '').trim() === String(nome).trim()); { const x = cs.length > 1 && W.__nucleo && W.__nucleo.chatPor && W.__nucleo.chatPor(nome); if (x) cs.splice(0, cs.length, x); } if (cs.length !== 1) return null;
  const g = cs[0].groupMetadata; if (!g || typeof g.announce !== 'boolean') return null; if (!g.announce) return false;
  const P = g.participants; return !(P && typeof P.iAmAdmin === 'function' && P.iAmAdmin()); } catch (e) { return null; } };
// v0.14.18: grupo parceiro fechado (só admins mandam) → registra na planilha (aba "Divulgação – fechados", via form)
L.registraFechado = (g, tema) => { try { const f = JSON.parse(localStorage.malori_leilao_fila || '[]'), d = new Date();
  f.push({ ts: Date.now() + Math.random(), txt: `Fechado;${g}|${TEMA_NOME[tema] || tema}|${d.toLocaleDateString('pt-BR')} ${hm(d.getTime())}` });
  localStorage.malori_leilao_fila = JSON.stringify(f); } catch (e) {} };
// v0.14.19: "Esta comunidade/grupo não está mais disponível" → fecha o aviso (Ignorar) e avisa que o grupo não existe mais
L.avisoIndisp = async () => { const d = [...document.querySelectorAll('[role=dialog]')].find(x => /n[aã]o est[aá] mais dispon[ií]vel|no longer available/i.test(x.innerText || ''));
  if (!d) return false; const b = [...d.querySelectorAll('button,[role=button]')].find(x => /^(ignorar|ok|fechar|dismiss)$/i.test((x.innerText || '').trim())); if (b) b.click(); await sleep(800); return true; };
L.checaFechado = async nome => { await L.closePanel();
  const aberto = await L.openChat(nome, nome); await sleep(800); if (await L.avisoIndisp()) throw 'INDISPONIVEL';
  if (!aberto || !(W.__nucleo ? W.__nucleo.noChat(nome) : header().startsWith(nome))) throw 'nao abriu ' + nome; if (!document.querySelector('footer [contenteditable=true]') && /somente (os )?admin|apenas (os )?admin|only admins/i.test((document.querySelector('#main footer') || document.querySelector('#main')).innerText || '')) throw 'FECHADO'; };
// atualiza o plano do dia (sem mexer na tela). Devolve true se mudou algo.
const SEG2 = ' (2º post)';
// v3.44: divOpcao só oferece horário 15 min pra frente; nos últimos minutos da janela o post já marcado era apagado (ou trocado) sem sair. Agora ele fica.
L.divSegura = (p, e, o, dv) => { if (!e || !e.tema || !PRIO.includes(e.tema)) return false; if (o && PRIO.indexOf(o.tema) <= PRIO.indexOf(e.tema)) return false;
  const agora = Date.now(), j = L.divJanela(e.tema), sem = jL('malori_div_semana', {})[p.t] || {}; if (!j || (p.dias && !p.dias.includes(new Date().getDay()))) return false;
  if (!(p.pode || '').includes(LETRA[e.tema]) || ((p.semana || '').includes(LETRA[e.tema]) && agora - (sem[e.tema] || 0) < 7 * 864e5) || (e.tema === 'lacrado' && !(dv.lacrados || []).length)) return false;
  const lim = Math.min(j[1], horaHoje(p.ate || 21.5)); return e.t <= lim && agora + 15 * 60000 >= lim && agora <= lim + 15 * 60000; };
L.divAtualizar = dv => { let mud = false; dv.plano = dv.plano || {};
  for (const p of PARCEIROS) { const e = dv.plano[p.t]; if (e && (e.feito || e.desistiu || e.forcado || e.tudo)) continue;
    const o = L.divOpcao(p, dv);
    if (L.divSegura(p, e, o, dv)) continue;
    if (!o) { if (e) { delete dv.plano[p.t]; mud = true; } continue; }
    if (e && e.tema === o.tema && e.t <= o.b) continue; // continua igual
    dv.plano[p.t] = { tema: o.tema, t: Math.round(o.a + Math.random() * (o.b - o.a)), ok: false }; mud = true; }
  // v0.15.1: grupo que libera 2+ posts por dia (VIT, PJ, Biludo) e tem live hoje → live + o melhor outro tema, em horários separados
  for (const p of PARCEIROS) { if ((p.max || 1) < 2) continue; const k2 = p.t + SEG2, e1 = dv.plano[p.t], e2 = dv.plano[k2];
    if (e2 && (e2.feito || e2.desistiu || e2.forcado)) continue;
    let o = null; if (e1 && !e1.desistiu) { if (e1.tema === 'live') o = L.divOpcao(p, dv, 'live'); else { const o1 = L.divOpcao(p, dv); if (o1 && o1.tema === 'live') o = o1; } } // 1º já foi outro tema (ex.: leilão postado antes do /live) → o 2º é a live
    if (e2 && e1 && !e1.desistiu && e1.tema !== e2.tema && (e1.tema === 'live' || e2.tema === 'live') && L.divSegura(p, e2, o, dv)) continue;
    if (!o) { if (e2) { delete dv.plano[k2]; mud = true; } continue; }
    if (e2 && e2.tema === o.tema && e2.t <= o.b) continue;
    let tt = 0; for (let i = 0; i < 8; i++) { tt = Math.round(o.a + Math.random() * (o.b - o.a)); if (Math.abs(tt - e1.t) >= 90 * 60000) break; }
    dv.plano[k2] = { tema: o.tema, t: tt, ok: false, g: p.t }; mud = true; }
  return mud; };
L.divTick = async () => {
  if (W.__nucleo && W.__nucleo.parado && W.__nucleo.parado('divulga')) return null; // /pausa divulga
  L.parcAprende();
  const hoje = hojeKey(), agora = Date.now(); let dv = L.divGet();
  if (dv.dia !== hoje) { dv = { dia: hoje, plano: {} }; L.divSet(dv); }
  if (dv.lacDia !== hoje && PARCEIROS.some(p => (p.pode || '').includes('c')) && agora - (L.divLacTent || 0) > 30 * 60000) {
    L.divLacTent = agora; try { dv.lacrados = await L.divLacrados(); dv.lacDia = hoje; } catch (e) { L.ev({ tipo: 'divulgação: lacrados não carregaram', msg: String(e) }); } L.divSet(dv); }
  if (L.divAtualizar(dv)) L.divSet(dv);
  const P = dv.plano, gs = Object.keys(P);
  // 1) prévia do que ainda não foi aprovado (8h às 22h, no máx. 1 a cada 3 min)
  const novos = gs.filter(g => !P[g].ok && !P[g].feito && !P[g].desistiu && !(P[g].pv && P[g].pv === dv.pedido)); // v0.14.10: no começo do dia pv e pedido estão vazios (undefined === undefined) e a prévia nunca saía
  const hr = new Date().getHours();
  if (novos.length && !dv.cancelTudo && hr >= 8 && hr < 22 && agora - (dv.pedido || 0) > 3 * 60000) return L.lock(async () => {
    const pedido = Date.now(), temas = TEMAS.filter(t => novos.some(g => P[g].tema === t));
    for (const t of temas) {
      if (t === 'leilao') { await L.preparar(); try { await L.sendFoto(await L.grade(Date.now() >= T(L.cfg().inicio) ? 'abertura' : 'spoiler'), L.divTexto(), true); continue; } catch (e) { L.ev({ tipo: 'ERRO prévia divulgação', msg: String(e) }); } }
      const vari = {}; for (const g of novos.filter(g => P[g].tema === t)) { const tx = L.divTextoDe(t, dv, parceiroDe(P[g].g || g)); (vari[tx] = vari[tx] || []).push(g); }
      for (const [tx, gs3] of Object.entries(vari)) await L.pv(`🤖 Exemplo · ${TEMA_ICO[t]} ${TEMA_NOME[t]}` + (Object.keys(vari).length > 1 ? ` (vai pro: ${gs3.join(', ')})` : '') + `:\n— — —\n` + tx);
    }
    const pend = gs.filter(g => !P[g].ok && !P[g].feito && !P[g].desistiu).sort((a, b) => P[a].t - P[b].t);
    const ja = gs.filter(g => P[g].ok && !P[g].feito && !P[g].desistiu);
    await L.pv(['🤖 *Divulgação nos parceiros · hoje* (os textos são as mensagens acima)', '',
      ...TEMAS.filter(t => pend.some(g => P[g].tema === t)).map(t => `${TEMA_ICO[t]} *${TEMA_NOME[t]}*: ` + pend.filter(g => P[g].tema === t).map(g => `${g} ${hm(P[g].t)}`).join(' · ')),
      ...(ja.length ? ['', `✅ Já liberados antes (continuam): ${ja.map(g => `${g} ${hm(P[g].t)}`).join(' · ')}`] : []), '',
      `⏱️ Libera sozinho às ${hm(pedido + DIV_AUTO)} se você não cancelar.`, '✅ Liberar já: /divulga ok · 🎯 tirar um grupo: /divulga vit cancelar · ❌ cancelar tudo hoje: /divulga cancelar'].join('\n'));
    const d2 = L.divGet(); for (const g of pend) if (d2.plano[g]) d2.plano[g].pv = pedido; d2.pedido = pedido; L.divSet(d2);
    L.ev({ tipo: 'DIVULGAÇÃO: prévia enviada', grupos: pend.length }); return 'divulgação: prévia enviada'; });
  // 2) aprovação: "/divulga ok" (também vale /divulga, /divulga sim, /divulga N) depois da última prévia
  // v0.18.x (18/12, Gabriel): sem /divulga ok → libera sozinho DIV_AUTO depois da última prévia (a não ser /divulga cancelar)
  if (dv.pedido && !dv.cancelTudo && gs.some(g => P[g].pv && !P[g].ok && !P[g].feito && !P[g].desistiu)) {
    const re = /^\s*\/divulga(\s+(ok|sim|#?\d+))?\s*$/i;
    let ok = String(dv.pedido) !== localStorage.malori_div_okult && L.previaSelf().some(t => re.test(t));
    if (!ok && agora - (L.ultScanDiv || 0) > 120000) { L.ultScanDiv = agora; ok = await L.lock(() => L.cmdNoChat(re, dv.pedido)); }
    const auto = !ok && agora - dv.pedido >= DIV_AUTO; if (auto) ok = true;
    if (ok) { localStorage.malori_div_okult = String(dv.pedido); const d2 = L.divGet(); let n = 0;
      let rem = 0;
      for (const g in d2.plano) { const e = d2.plano[g]; if (e.pv && !e.ok && !e.feito && !e.desistiu) { e.ok = now(); n++;
        // v0.14.7: ok atrasado → o que já passou da hora ganha horário novo espalhado no resto do dia (não sai tudo de uma vez)
        if (e.t < Date.now() + 2 * 60000 && !e.forcado) { const o = L.divOpcao(parceiroDe(e.g || g) || { t: g }, d2, e.g && e.g !== g ? (d2.plano[e.g] || {}).tema : undefined); if (o && o.tema === e.tema) { e.t = Math.round(o.a + Math.random() * (o.b - o.a)); rem++; } } } }
      L.divSet(d2); L.ev({ tipo: auto ? 'DIVULGAÇÃO liberada sozinha (30 min)' : 'DIVULGAÇÃO aprovada', grupos: n });
      return L.lock(() => L.pv(`🤖 ✅ Divulgação liberada${auto ? ' (sozinha, 30 min depois da prévia)' : ''}: ${n} post${n === 1 ? '' : 's'} hoje.` + (rem ? ` ${rem} já tinha${rem === 1 ? '' : 'm'} passado da hora e ganhou horário novo, espalhado pelo resto do dia.` : '') + ' Acompanha no /status.')); }
  }
  // 3) posta o que está aprovado e já deu a hora
  const g = gs.filter(g => P[g].ok && !P[g].feito && !P[g].desistiu && (P[g].erros || 0) < 3 && agora >= P[g].t).sort((a, b) => P[a].t - P[b].t)[0];
  if (!g) return null;
  return L.divPostar(g);
};
// posta UM item do plano agora (usado pelo ciclo e pelo /divulga ... agora)
L.divPostar = async g => {
  const dv = L.divGet(), P = dv.plano || {}, agora = Date.now(); if (!P[g]) return null;
  const e = P[g], j = e.forcado ? (L.divTemaExiste(e.tema, dv, [...PARCEIROS, DIV_TESTE].find(x => x.t === (e.g || g))) ? null : [0, Infinity]) : L.divJanela(e.tema), gn = e.g || g;
  if (!parceiroDe(gn)) { delete P[g]; L.divSet(dv); return null; } // v3.81: parceiro que você tirou
  if (!j || agora > j[1] + 15 * 60000) { delete P[g]; L.divSet(dv); L.ev({ tipo: 'divulgação: tema não vale mais, refaço o plano', grupo: g, tema: e.tema }); return null; }
  const resumo = d => { const gs2 = Object.keys(d.plano), fim = gs2.every(x => d.plano[x].feito || d.plano[x].desistiu); if (!fim) return null;
    const f = gs2.filter(x => d.plano[x].feito), dz = gs2.filter(x => d.plano[x].desistiu);
    return `🤖 Divulgação de hoje: ${f.length} de ${gs2.length} grupos postados.` + (dz.length ? '\n❌ Não foi: ' + dz.map(x => `${x} (${d.plano[x].desistiu})`).join(', ') : ''); };
  return L.lock(async () => {
    try { L.agora = 'divulgação no ' + gn; const pp = [...PARCEIROS, DIV_TESTE].find(x => x.t === gn) || { t: gn, k: gn }, nome = await L.acharParceiro(pp);
      if (L.fechadoMod(nome) === true) throw 'FECHADO'; // v2.69
      if (e.tema === 'leilao') { await L.checaFechado(nome); await L.preparar(); await L.sendFoto(await L.grade(Date.now() >= T(L.cfg().inicio) ? 'abertura' : 'spoiler'), L.divTexto(), { t: nome, chk: nome }); }
      else await L.sendTextoPara(nome, L.divTextoDe(e.tema, dv, pp));
      const d2 = L.divGet(); if (d2.plano[g]) d2.plano[g].feito = now(); L.divSet(d2);
      if ((pp.semana || '').includes(LETRA[e.tema])) { const s = jL('malori_div_semana', {}); s[gn] = { ...(s[gn] || {}), [e.tema]: Date.now() }; localStorage.malori_div_semana = JSON.stringify(s); }
      L.ev({ tipo: 'DIVULGAÇÃO postada', grupo: gn, tema: e.tema, forcado: !!e.forcado });
      const r = resumo(d2); if (r) await L.pv(r);
      return 'divulgação: ' + g + ' (' + e.tema + ')'; }
    catch (x) { const d2 = L.divGet(), e2 = d2.plano[g]; if (!e2) return 'divulgação: ' + g + ' sumiu do plano';
      if (x === 'INDISPONIVEL') { e2.desistiu = 'grupo/comunidade não existe mais'; L.divSet(d2); L.ev({ tipo: 'DIVULGAÇÃO: grupo indisponível', grupo: g });
        await L.pv(`🤖 Divulgação: o "${gn}" que eu achei diz que não está mais disponível (o dono pode ter mudado pra comunidade ou apagado). Fechei o aviso e pulei. Me passa o nome novo do grupo.`);
        const r = resumo(d2); if (r) await L.pv(r); return 'divulgação: grupo indisponível: ' + g; }
      if (x === 'FECHADO') { const pp = PARCEIROS.find(y => y.t === gn) || {}, lim = Math.min(j[1], horaHoje(e.forcado ? 23.9 : (pp.ate || 21.5))), prox = Date.now() + 30 * 60000;
        e2.fechado = (e2.fechado || 0) + 1; if (!pp.teste && e2.fechado === 1) L.registraFechado(gn, e.tema); // v2.69: registra na planilha 1x por dia
        if (prox <= lim) e2.t = prox; else e2.desistiu = 'grupo fechado'; L.divSet(d2); L.ev({ tipo: 'DIVULGAÇÃO: grupo fechado', grupo: g });
        const r = resumo(d2); if (r) await L.pv(r); return 'divulgação: grupo fechado: ' + g; }
      // v3.39: janela do Chrome escondida/minimizada → a busca de conversas não aparece na tela; não gasta tentativa, espera 10 min e tenta de novo
      if (/^nao abriu/.test(String(x)) && document.visibilityState === 'hidden') { e2.t = Date.now() + 10 * 60000; L.divSet(d2); L.ev({ tipo: 'divulgação adiada: janela do WhatsApp escondida', grupo: g, det: W.__nucleo && W.__nucleo.ultAbrir }); return 'divulgação adiada (janela escondida): ' + g; }
      e2.erros = (e2.erros || 0) + 1; e2.t = Date.now() + 10 * 60000; if (e2.erros >= 3) e2.desistiu = String(x).slice(0, 60); L.divSet(d2); L.ev({ tipo: 'ERRO divulgação', grupo: g, msg: String(x), det: /^nao abriu/.test(String(x)) && W.__nucleo ? W.__nucleo.ultAbrir : undefined });
      try { if (ms.setSearch) ms.setSearch(''); await sleep(600); const c0 = L.cfg(); await L.openChat(c0.grupo, c0.gchk); } catch (y) {} // v3.37: não deixa a tela parada na busca
      if (e2.desistiu) { await L.pv(`🤖 Divulgação: não consegui postar em "${g}" (${x}). Desisti por hoje nesse grupo.`); const r = resumo(d2); if (r) await L.pv(r); }
      return 'divulgação falhou: ' + g + ' (' + String(x).slice(0, 80) + ')'; }
  });
};
// v0.14.1: /divulga [grupo] [leilao|live|grupo|lacrado] [agora|15h|15h30|15:30] [mesmo assim] → força um post (não precisa de /divulga ok)
// grupo de teste: aceita qualquer tema, a qualquer hora, sem limite (não entra no plano automático)
const DIV_TESTE = { t: 'Trubby x Malori 🧬', k: 'trubby x malori', pode: 'glvc', de: 0, ate: 24, teste: true };
const TEMA_ALIAS = { leilao: 'leilao', leiloes: 'leilao', live: 'live', lives: 'live', grupo: 'grupo', nossogrupo: 'grupo', convite: 'grupo', lacrado: 'lacrado', lacrados: 'lacrado' };
L.divTemaExiste = (tema, dv, alvo) => { const agora = Date.now();
  if (tema === 'leilao') return L.divPorqueNao(alvo && alvo.teste);
  if (tema === 'live') { const lv = L.live(); return lv && hojeKey(lv.ts) === hojeKey() && lv.ts > agora ? null : 'não tem live marcada pra hoje (usa /live hoje 20h antes)'; }
  if (tema === 'lacrado') return (dv.lacrados || []).length ? null : 'não consegui sugerir lacrados (aba Ofertas zap)';
  return null; };
L.divCmdTick = async () => {
  const linhas = L.previaSelf(), cmd = linhas.find(t => /^\/divulga\s+\S/i.test(t) && !/^\s*\/divulga\s+(ok|sim|#?\d+)\s*$/i.test(t)); if (!cmd) return null;
  const sig = cmd + ' @' + (linhas.find(t => /^\d{1,2}:\d{2}$/.test(t)) || '');
  if (sig === localStorage.malori_divcmd_ult) return null; localStorage.malori_divcmd_ult = sig; L.ev({ tipo: 'COMANDO', cmd });
  // v3.22: /divulga cancelar (sozinho) → nada de divulgação hoje: tira tudo que não foi postado e não manda prévia nova até amanhã (/divulga vit ok ainda libera um grupo)
  if (/^\s*\/divulga\s+(cancelar|cancela|nao|não|tira|tirar|para|parar)(\s+(tudo|hoje))?\s*$/i.test(cmd)) {
    const dv = L.divGet(), hoje = hojeKey(); if (dv.dia !== hoje) { dv.dia = hoje; dv.plano = {}; }
    let n = 0; const feitos = [];
    for (const [g, e] of Object.entries(dv.plano || {})) { if (e.feito) { feitos.push(g); continue; } if (!e.desistiu) { e.ok = false; e.desistiu = 'cancelado por você'; n++; } }
    dv.cancelTudo = true; L.divSet(dv); L.ev({ tipo: 'DIVULGAÇÃO: /divulga cancelar (tudo)', grupos: n });
    return L.lock(() => L.pv(`🤖 ❌ Divulgação de hoje cancelada: ${n} post${n === 1 ? '' : 's'} tirado${n === 1 ? '' : 's'}.` + (feitos.length ? ` Já tinham saído: ${feitos.join(', ')}.` : '') + ' Amanhã volta normal. Pra mandar num grupo mesmo assim: /divulga vit ok.')); }
  // v0.17.4 (10/12, Gabriel): /divulga refazer → refaz o plano de hoje dos grupos que AINDA NÃO receberam (ex.: plano feito sem leilão, agora tem leilão).
  // Os já postados hoje ficam (1 post por dia por grupo). Prévia nova vem no seu PV e precisa de /divulga ok.
  if (/^\s*\/divulga\s+(refazer|refaz|atualizar|atualiza|recalcular)\s*$/i.test(cmd)) {
    const dv = L.divGet(), hoje = hojeKey(); if (dv.dia !== hoje) { dv.dia = hoje; dv.plano = {}; }
    const antes = {}, feitos = []; for (const [g, e] of Object.entries(dv.plano || {})) {
      if (e.feito) { feitos.push(g); continue; } if (e.desistiu === 'cancelado por você') continue;
      antes[g] = e.tema; delete dv.plano[g]; }
    delete dv.pedido; L.divAtualizar(dv); L.divSet(dv);
    const mud = [], cont = {}; for (const [g, e] of Object.entries(dv.plano)) { if (e.feito) continue; cont[e.tema] = (cont[e.tema] || 0) + 1; if (antes[g] && antes[g] !== e.tema) mud.push(`${g}: ${TEMA_NOME[antes[g]]} → ${TEMA_NOME[e.tema]}`); }
    const pq = L.divPorqueNao(); L.ev({ tipo: 'DIVULGAÇÃO: /divulga refazer', temas: cont });
    return L.lock(() => L.pv(['🤖 Divulgação de hoje refeita.',
      Object.keys(cont).length ? 'Agora: ' + Object.entries(cont).map(([t, n]) => `${TEMA_ICO[t]} ${TEMA_NOME[t]} ${n}`).join(' · ') : 'Nenhum grupo pra mandar hoje.',
      ...(mud.length ? ['', 'Mudou:', ...mud.slice(0, 25).map(x => '• ' + x)] : []),
      ...(feitos.length ? ['', `Já receberam hoje (ficam como estão): ${feitos.join(', ')}`] : []),
      ...(pq ? ['', `⚠️ Leilão ainda não entra: ${pq}. Quando resolver, o plano troca sozinho pro leilão e vem prévia nova.`] : []),
      '', 'A prévia nova vem em seguida e libera sozinha em 30 min (ou /divulga ok pra liberar já).'].join('\n'))); }
  // v0.14.18: /divulga tudo agora → todos os parceiros que ainda não receberam hoje, 1 por minuto, com o melhor tema que cada um libera AGORA
  if (/^\s*\/divulga\s+(tudo|todos)(\s+agora)?\s*$/i.test(cmd)) {
    const dv = L.divGet(), hoje = hojeKey(); if (dv.dia !== hoje) { dv.dia = hoje; dv.plano = {}; }
    const ag = Date.now(), vai = [], fora = []; let k = 0;
    for (const p of PARCEIROS) { const e = dv.plano[p.t];
      if (e && e.feito) { fora.push(`${p.t} (já recebeu hoje)`); continue; }
      if (e && e.desistiu === 'cancelado por você') { fora.push(`${p.t} (você tirou hoje)`); continue; }
      let o = null; for (const tema of PRIO) { if (!(p.pode || '').includes(LETRA[tema])) continue;
        if ((p.semana || '').includes(LETRA[tema]) && ag - ((jL('malori_div_semana', {})[p.t] || {})[tema] || 0) < 7 * 864e5) continue;
        if (tema === 'lacrado' && !(dv.lacrados || []).length) continue;
        const j = L.divJanela(tema); if (!j || j[0] > ag + 60000 || j[1] < ag) continue; o = tema; break; }
      const hr = new Date().getHours() + new Date().getMinutes() / 60;
      if (p.dias && !p.dias.includes(new Date().getDay())) { fora.push(`${p.t} (não aceita post hoje)`); continue; }
      if ((p.de != null && hr < p.de) || (p.ate != null && hr > p.ate)) { fora.push(`${p.t} (só ${p.de || 10}h–${p.ate}h)`); continue; }
      if (!o) { fora.push(`${p.t} (nenhum tema que ele libera vale agora)`); continue; }
      dv.plano[p.t] = { tema: o, t: ag + k * 60000, ok: now(), tudo: true }; vai.push(`${hm(ag + k * 60000)} ${TEMA_ICO[o]} ${p.t}`); k++; }
    L.divSet(dv); L.ev({ tipo: 'DIVULGAÇÃO: /divulga tudo agora', grupos: vai.length });
    return L.lock(() => L.pv(['🤖 Divulgação geral agora: ' + (vai.length ? `${vai.length} grupo${vai.length > 1 ? 's' : ''}, 1 por minuto:` : 'nenhum grupo pra mandar agora.'), ...vai,
      ...(fora.length ? ['', '⏭️ Fora: ' + fora.join(' · ')] : []), '', 'Grupo fechado: tento de novo a cada 30 min e anoto na planilha (aba Divulgação – fechados).'].join('\n'))); }
  const AJ = '\nEx.: /divulga vit leilao agora · /divulga biludo live 18h · /divulga lima grupo 15h30\nTemas: leilao, live, grupo, lacrado. Pra passar por cima das regras do grupo, põe "mesmo assim" no fim.';
  let s = chaveN(String(cmd).replace(/(\d{1,2}):(\d{2})/g, '$1h$2')).replace(/^divulga\s*/, ''); const forca = /\b(mesmo assim|forca|forcar)\b/.test(s); s = s.replace(/\b(mesmo assim|forcar|forca)\b/g, ' ');
  // v0.14.13: /divulga vit ok (libera só esse grupo hoje) · /divulga vit cancelar (tira esse grupo da divulgação de hoje)
  { const mA = s.match(/^(.+?)\s+(ok|sim|libera|liberar|cancelar|cancela|nao|tira|tirar)$/);
    if (mA && !mA[1].split(/\s+/).some(t => TEMA_ALIAS[t])) {
      const q2 = mA[1].trim(), acao = /^(ok|sim|libera|liberar)$/.test(mA[2]) ? 'ok' : 'cancelar', resp2 = txt => L.lock(() => L.pv('🤖 /divulga: ' + txt));
      const ex = PARCEIROS.filter(p => chaveN(p.t) === q2 || chaveN(p.k || '') === q2), ach = ex.length ? ex : PARCEIROS.filter(p => chaveN(p.t).includes(q2) || chaveN(p.k || '').includes(q2));
      if (ach.length !== 1) return resp2(ach.length ? `"${q2}" bate com mais de um grupo: ${ach.map(p => p.t).join(', ')}.` : `não achei parceiro com "${q2}". Parceiros: ${PARCEIROS.map(p => p.t).join(', ')}.`);
      const p = ach[0], dv = L.divGet(), hoje = hojeKey(); if (dv.dia !== hoje) { dv.dia = hoje; dv.plano = {}; }
      const e = dv.plano[p.t];
      if (acao === 'cancelar') {
        if (e && e.feito) return resp2(`o ${p.t} já recebeu o post de hoje (${String(e.feito).split(' ').pop().slice(0, 5)}); não dá pra desfazer.`);
        dv.plano[p.t] = { ...(e || { tema: '-', t: 0 }), ok: false, desistiu: 'cancelado por você' }; { const x2 = dv.plano[p.t + SEG2]; if (x2 && !x2.feito) dv.plano[p.t + SEG2] = { ...x2, ok: false, desistiu: 'cancelado por você' }; } L.divSet(dv); L.ev({ tipo: 'DIVULGAÇÃO cancelada pelo comando', grupo: p.t });
        return resp2(`❌ ${p.t} fora da divulgação de hoje. Amanhã ele volta na prévia.`); }
      if (!e || e.desistiu === 'cancelado por você') {
        if (e) { delete dv.plano[p.t]; L.divAtualizar(dv); }
        const e2 = dv.plano[p.t]; if (!e2) { L.divSet(dv); return resp2(`o ${p.t} não tem post possível hoje (dia, horário ou tema que ele não libera).`); }
        e2.ok = now(); L.divSet(dv); L.ev({ tipo: 'DIVULGAÇÃO liberada pelo comando', grupo: p.t });
        return resp2(`✅ ${p.t} liberado: ${TEMA_ICO[e2.tema]} ${TEMA_NOME[e2.tema]} às ${hm(e2.t)}.`); }
      if (e.feito) return resp2(`o ${p.t} já recebeu o post de hoje.`);
      if (e.ok) return resp2(`o ${p.t} já estava liberado (${TEMA_NOME[e.tema]} às ${hm(e.t)}).`);
      e.ok = now(); if (e.t < Date.now() + 2 * 60000) { const o = L.divOpcao(p, dv); if (o && o.tema === e.tema) e.t = Math.round(o.a + Math.random() * (o.b - o.a)); }
      L.divSet(dv); L.ev({ tipo: 'DIVULGAÇÃO liberada pelo comando', grupo: p.t });
      return resp2(`✅ ${p.t} liberado: ${TEMA_ICO[e.tema]} ${TEMA_NOME[e.tema]} às ${hm(e.t)}.`); } }
  let tema = null, hh = null, mm = 0; const resto = [];
  const toks = s.split(/\s+/).filter(Boolean), it = toks.map(t => !!TEMA_ALIAS[t]).lastIndexOf(true); // o tema é a ÚLTIMA palavra de tema (o nome do grupo pode ter "leilão")
  for (const [i, t] of toks.entries()) { let m;
    if (i === it) tema = TEMA_ALIAS[t];
    else if (t === 'agora' || t === 'ja') hh = -1;
    else if ((m = t.match(/^(\d{1,2})h(\d{2})?$/))) { hh = +m[1]; mm = +(m[2] || 0); }
    else if (!/^(as|a|no|na|em|o|de|do|da|pra|para)$/.test(t)) resto.push(t); }
  const resp = txt => L.lock(() => L.pv('🤖 /divulga: ' + txt));
  if (!tema) return resp('faltou o tema.' + AJ);
  const q = resto.join(' ');
  if (!q) return resp('faltou o grupo.' + AJ);
  const alvos = [...PARCEIROS, DIV_TESTE], exato = alvos.filter(p => chaveN(p.t) === q || chaveN(p.k || '') === q);
  const achados = exato.length ? exato : alvos.filter(p => { const a = chaveN(p.t), k = chaveN(p.k || ''); return a.includes(q) || (k && k.includes(q)); }); // v0.14.2: sem o "q contém a chave" ("trubby x malori" achava o Trubby Cards)
  if (achados.length !== 1) return resp((achados.length ? `"${q}" bate com mais de um grupo: ${achados.map(p => p.t).join(', ')}.` : `não achei parceiro com "${q}". Parceiros: ${PARCEIROS.map(p => p.t).join(', ')}.`) + AJ);
  const p = achados[0], dv = L.divGet(), hoje = hojeKey(); if (dv.dia !== hoje) { dv.dia = hoje; dv.plano = {}; }
  const falta = L.divTemaExiste(tema, dv, p); if (falta) return resp(falta + '.');
  let t = Date.now(); if (hh !== null && hh >= 0) { const d = new Date(); d.setHours(hh, mm, 0, 0); t = d.getTime(); if (t < Date.now() - 60000) return resp('esse horário já passou.'); }
  if (tema === 'live') { const lv = L.live(); if (t >= lv.ts) return resp('esse horário é depois do começo da live.'); }
  const regras = [], e0 = dv.plano[p.t];
  if (!(p.pode || '').includes(LETRA[tema])) regras.push(`o ${p.t} não libera ${TEMA_NOME[tema].toLowerCase()}`);
  if (p.dias && !p.dias.includes(new Date(t).getDay())) regras.push(`o ${p.t} não aceita post nesse dia`);
  const hr = new Date(t).getHours() + new Date(t).getMinutes() / 60; if ((p.de != null || p.ate != null) && (hr < (p.de || 0) || hr > (p.ate || 24))) regras.push(`o horário do ${p.t} é ${p.de || 10}h–${String(p.ate || 21.5).replace('.5', 'h30')}${String(p.ate || 21.5).includes('.') ? '' : 'h'}`); // v0.14.8: só bloqueia se o GRUPO tem horário próprio (10h–21h30 é só o padrão do automático)
  if (e0 && e0.feito) regras.push(`o ${p.t} já recebeu o post de hoje (${String(e0.feito).split(' ').pop().slice(0, 5)}); a regra é 1 por dia`);
  if (regras.length && !forca) return resp('não mandei, porque ' + regras.join('; ') + '.\nSe quiser mesmo assim, manda de novo com "mesmo assim" no fim.');
  const chave = e0 && e0.feito ? p.t + ' (extra ' + hm(Date.now()) + ')' : p.t;
  dv.plano[chave] = { tema, t, ok: now(), forcado: true, g: p.t }; L.divSet(dv); L.ev({ tipo: 'DIVULGAÇÃO forçada', grupo: p.t, tema, quando: hm(t) });
  if ((hh === null || hh < 0) && !(W.__nucleo && W.__nucleo.parado && W.__nucleo.parado('divulga'))) { // v0.14.3: agora = posta já, sem esperar o ciclo
    const res = await L.divPostar(chave), d2 = L.divGet(), e2 = d2.plano[chave] || {};
    return resp(e2.feito ? `✅ ${TEMA_ICO[tema]} ${TEMA_NOME[tema]} postado no ${p.t} agora (${String(e2.feito).split(' ').pop().slice(0, 5)}).` + (regras.length ? '\n⚠️ Passei por cima: ' + regras.join('; ') + '.' : '')
      : `❌ Não consegui postar no ${p.t} agora (${res || e2.desistiu || 'erro'}). ` + (e2.desistiu ? 'Desisti.' : 'Tento de novo em 10 min.')); }
  return resp(`✅ ${TEMA_ICO[tema]} ${TEMA_NOME[tema]} no ${p.t} ${hh === null || hh < 0 ? 'agora (no próximo ciclo)' : 'às ' + hm(t)}. Não precisa de /divulga ok.` + (regras.length ? '\n⚠️ Passando por cima: ' + regras.join('; ') + '.' : '') + (W.__nucleo && W.__nucleo.parado && W.__nucleo.parado('divulga') ? '\n⏸️ A divulgação está pausada: só sai depois do /volta divulga.' : '')); };
// ===== v3.81 (28/12/2026): /parceiro adiciona grupo na divulgação =====
// No seu chat: /parceiro nome do grupo · /parceiro nome do grupo: leilao live · /parceiro tira nome do grupo
// v3.82: respondendo a mensagem que tem o convite (link ou cartão), em qualquer conversa: entra no grupo e cadastra. No seu chat também vale /parceiro link.
// Dentro do grupo (só mensagem SUA): /parceiro · /parceiro tudo · /parceiro tira. O script não escreve nada fora do seu chat, e apaga o comando de lá.
// Sem dizer o que divulgar = nosso grupo e leilão (Gabriel, 28/12/2026). Regras: 1 post por dia, 10h–21h30, todo dia.
// Ficam em localStorage.malori_parc_extras [{t, k, pode}], ligados pelo código do grupo (malori_parc_ids), e cada mudança vai pra planilha (linha "Parceiro;").
const PARC_EXTRA = 'malori_parc_extras', PARC_VISTOS = 'malori_parc_cmds', PARC_JANELA = 12 * 3600000, PARC_PEND = 'malori_parc_pend';
for (const x of jL(PARC_EXTRA, [])) if (x && x.t && !PARCEIROS.some(p => p.t === x.t)) PARCEIROS.push({ ...x, extra: true });
const parcSalva = () => { localStorage[PARC_EXTRA] = JSON.stringify(PARCEIROS.filter(p => p.extra).map(({ t, k, pode }) => ({ t, k, pode }))); };
const parcLibera = p => TEMAS.filter(t => (p.pode || '').includes(LETRA[t])).map(t => TEMA_ICO[t] + ' ' + TEMA_NOME[t].toLowerCase()).join(' · ');
const parcPlanilha = (p, nome, sit) => { const d = new Date(); L.filaPlanilha('Parceiro;' + [nome, parcLibera(p), sit, `${d.toLocaleDateString('pt-BR')} ${hm(d.getTime())}`].map(x => String(x).replace(/[|\n]/g, '/').trim() || '-').join('|')); };
// "leilao live" → "lv" · "tudo" → "glvc" · null = tem palavra que não é tema
const parcTemas = s => { let o = ''; for (const w of chaveN(s).split(' ').filter(w => w && w !== 'e')) { if (/^(tudo|todos)$/.test(w)) o += 'glvc'; else if (TEMA_ALIAS[w]) o += LETRA[TEMA_ALIAS[w]]; else return null; } return [...'glvc'].filter(l => o.includes(l)).join(''); };
const PARC_AJ = '\n\nEx.: /parceiro nome do grupo · /parceiro nome do grupo: leilao live · /parceiro tira nome do grupo\nO que dá pra divulgar: grupo, leilao, live, lacrado ou tudo. Sem dizer nada, vai só nosso grupo e leilão.';
// grupos que batem com o texto: nome igual > contém o texto > tem todas as palavras
const parcAcha = (q, gs) => { const k = chaveN(q); if (!k) return []; const ws = k.split(' ');
  for (const f of [n => n === k, n => n.includes(k), n => ws.every(w => n.split(' ').includes(w))]) { const a = gs.filter(g => f(chaveN(g.nome))); if (a.length) return a; } return []; };
L.parcAdd = (g, pode) => {
  if (grupoMeu({}, g.nome)) throw `o "${g.nome}" é grupo seu, não entra na divulgação de parceiros`;
  if (g.saiu) throw `você não está mais no "${g.nome}"`;
  const gs = L.gruposWA(); for (const p of PARCEIROS) L.parcGrupo(p, gs); // liga os antigos antes, pra não cadastrar o mesmo grupo 2 vezes
  const dono = Object.entries(jL(PARC_IDS, {})).find(([, v]) => v.id === g.id), ja = dono && PARCEIROS.find(p => p.t === dono[0]);
  if (ja && (!ja.extra || !pode || pode === ja.pode)) return `ℹ️ *${g.nome}* já é parceiro. Divulgo lá: ${parcLibera(ja)}.` + (pode && !ja.extra && pode !== ja.pode ? '\nEsse é dos antigos, com regra própria: pra mudar o que ele recebe, me pede no Claude.' : '');
  if (ja) { ja.pode = pode; parcSalva(); parcPlanilha(ja, g.nome, 'mudou o que divulga'); L.ev({ tipo: 'PARCEIRO mudou pelo comando', grupo: ja.t, pode });
    const dv = L.divGet(), P = dv.plano || {}; for (const c in P) if ((c === ja.t || P[c].g === ja.t) && !P[c].feito && !podeP(ja, LETRA[P[c].tema])) delete P[c]; L.divSet(dv);
    return `✅ *${g.nome}* atualizado. Agora divulgo lá: ${parcLibera(ja)}.`; }
  let t = g.nome, n = 2; while (PARCEIROS.some(p => p.t === t) || t === DIV_TESTE.t) t = `${g.nome} (${n++})`;
  const p = { t, k: chaveN(g.nome), pode: pode || 'gl', extra: true }; PARCEIROS.push(p); parcSalva();
  const ids = jL(PARC_IDS, {}); ids[t] = { id: g.id, nome: g.nome, manual: true }; localStorage[PARC_IDS] = JSON.stringify(ids);
  parcPlanilha(p, g.nome, 'adicionado'); L.ev({ tipo: 'PARCEIRO adicionado pelo comando', grupo: t, pode: p.pode });
  return [`✅ *${g.nome}* entrou nos parceiros (agora são ${PARCEIROS.length}).`, `Divulgo lá: ${parcLibera(p)}`, '1 post por dia, entre 10h e 21h30. Antes do primeiro post vem a prévia aqui, como sempre.',
    ...(L.fechadoMod(g.nome) === true ? ['⚠️ Hoje só os adms conseguem escrever nesse grupo. Enquanto estiver assim, o post não sai.'] : []), '', `Pra desfazer: /parceiro tira ${g.nome}`].join('\n'); };
L.parcTira = p => {
  if (!p.extra) return `ℹ️ *${p.t}* é dos parceiros antigos, não sai por comando. Pra pular só hoje: /divulga ${p.k || p.t} cancelar. Pra tirar de vez, me pede no Claude.`;
  const ids = jL(PARC_IDS, {}), nome = (ids[p.t] || {}).nome || p.t; delete ids[p.t]; localStorage[PARC_IDS] = JSON.stringify(ids);
  PARCEIROS.splice(PARCEIROS.indexOf(p), 1); parcSalva();
  const dv = L.divGet(), P = dv.plano || {}; for (const c in P) if ((c === p.t || P[c].g === p.t) && !P[c].feito) delete P[c]; L.divSet(dv);
  parcPlanilha(p, nome, 'tirado'); L.ev({ tipo: 'PARCEIRO tirado pelo comando', grupo: p.t }); return `✅ *${nome}* saiu dos parceiros. Não divulgo mais nada lá.`; };
// txt = o comando · g = grupo onde foi escrito (null = seu chat)
L.parcComando = (txt, g) => {
  let s = String(txt).replace(/^\s*\/parceiro\b/i, '').replace(/\s+/g, ' ').trim(); const mT = s.match(/^(tira|tirar|remove|remover)(?:\s+(.+))?$/i);
  const varios = a => `⚠️ Achei mais de um: ${a.slice(0, 8).map(x => x.nome || x.t).join(' | ')}${a.length > 8 ? ' e outros' : ''}. Escreve o nome mais completo, ou manda o comando dentro do grupo.`;
  if (g) { if (mT && !mT[2]) { const ids = jL(PARC_IDS, {}), p = PARCEIROS.find(p => ids[p.t] && ids[p.t].id === g.id); return p ? L.parcTira(p) : `ℹ️ *${g.nome}* não está nos parceiros.`; }
    const pode = parcTemas(s); return pode === null ? `⚠️ Não entendi "${s}" no *${g.nome}*, então não adicionei. Lá dentro é só /parceiro, ou /parceiro com o que divulgar: grupo, leilao, live, lacrado ou tudo.` : L.parcAdd(g, pode); }
  if (mT) { if (!mT[2]) return '⚠️ Faltou o nome do grupo.' + PARC_AJ; const ids = jL(PARC_IDS, {}), a = parcAcha(mT[2], PARCEIROS.map(p => ({ p, nome: (ids[p.t] || {}).nome || p.t })));
    const b = a.length ? a : parcAcha(mT[2], PARCEIROS.map(p => ({ p, nome: p.t }))); return b.length === 1 ? L.parcTira(b[0].p) : b.length ? varios(b) : parcTiraPend(mT[2]) || `⚠️ Não achei parceiro com "${mT[2]}". Manda /parceiros pra ver a lista.`; }
  const gs = L.gruposWA().filter(x => !x.saiu && !grupoMeu({}, x.nome)); if (!gs.length) throw 'o WhatsApp ainda não carregou os grupos';
  let pode = '', a = parcAcha(s, gs), q = s;
  if (a.length !== 1) { // o que divulgar vem no fim, com ou sem ":" (o nome do grupo também pode ter "leilão", por isso o nome inteiro é tentado antes)
    const i = s.lastIndexOf(':'), pd = i > 0 ? parcTemas(s.slice(i + 1)) : null;
    if (pd) { q = s.slice(0, i).trim(); pode = pd; a = parcAcha(q, gs); }
    else { const ws = s.split(' '); for (let n = ws.length - 1; n > 0; n--) { const t = parcTemas(ws.slice(n).join(' ')); if (t === null) break; const b = parcAcha(ws.slice(0, n).join(' '), gs); if (t && b.length) { q = ws.slice(0, n).join(' '); pode = t; a = b; if (b.length === 1) break; } } } }
  return a.length === 1 ? L.parcAdd(a[0], pode) : (a.length ? varios(a) : `⚠️ Não achei nenhum grupo seu com "${q}" no nome.`) + PARC_AJ; };
// ---- convite de grupo ----
const RE_CONV = /chat\.whatsapp\.com\/(?:invite\/)?([A-Za-z0-9]{16,40})/g, wid = x => String((x && (x._serialized || x.$1)) || x || '');
const comPrazo = (p, ms, erro) => { let t; return Promise.race([p, new Promise((_, no) => { t = setTimeout(() => no(erro), ms); })]).finally(() => clearTimeout(t)); };
// função de um módulo do WhatsApp; alguns só carregam quando a tela que usa eles abre, então pede pra carregar
const parcMod = async (nome, fn, tela) => { const le = () => { try { const m = U.require(nome); return m && typeof m[fn] === 'function' ? m : null; } catch (e) { return null; } };
  const m = le(); if (m || !tela) return m; try { let B = U.require('Bootloader'); if (B && !B.loadModules) B = B.default; await comPrazo(new Promise(ok => B.loadModules([tela], ok, 'malori')), 20000, 'demorou'); } catch (e) {} return le(); };
// convite dentro da mensagem respondida (ou no texto do comando): {link: [códigos]} ou {cartao: {...}}
const parcConvite = (m, ch) => { const q = (m.quotedStanzaID && ch.msgs.getModelsArray().find(x => String((x.id && x.id.id) || '') === String(m.quotedStanzaID))) || m.quotedMsg || null, cs = [q, m.quotedMsg].filter(Boolean);
  const c = cs.find(x => x.type === 'groups_v4_invite' && x.inviteCode); if (c) return { cartao: { cod: c.inviteCode, exp: c.inviteCodeExp, gid: wid(c.inviteGrp), nome: String(c.inviteGrpName || '').trim(), de: wid((q && (q.author || (q.id && q.id.participant))) || m.quotedParticipant || (q && q.from)) } };
  const t = [m.body, ...cs.flatMap(x => [x.body, x.caption, x.matchedText, x.canonicalUrl])].filter(x => typeof x === 'string').join('\n'); return { link: [...new Set([...t.matchAll(RE_CONV)].map(x => x[1]))] }; };
const parcNoGrupo = id => L.gruposWA().find(g => g.id === id && !g.saiu);
const parcPendGuarda = (id, nome, pode) => { const o = jL(PARC_PEND, {}); o[id] = { nome, pode, ts: Date.now() }; localStorage[PARC_PEND] = JSON.stringify(o); };
const parcTiraPend = q => { const o = jL(PARC_PEND, {}), a = parcAcha(q, Object.entries(o).map(([id, x]) => ({ id, nome: x.nome }))); if (a.length !== 1) return ''; delete o[a[0].id]; localStorage[PARC_PEND] = JSON.stringify(o);
  return `✅ *${a[0].nome}* não entra mais nos parceiros. O pedido pra entrar no grupo continua lá: se quiser, cancela pelo WhatsApp.`; };
L.parcEntrar = async (c, pode) => {
  let id = '', nome = '', aprova = false, entra;
  if (c.cartao) { const k = c.cartao; id = k.gid; nome = k.nome || 'grupo do convite'; if (!parcNoGrupo(id)) {
      if (!+k.exp || +k.exp * 1000 < Date.now()) throw 'esse convite venceu, pede outro';
      const M = await parcMod('WAWebGroupInviteV4Job', 'joinGroupViaInviteV4', 'WAWebGroupInviteLinkDrawer.react'); if (!M) throw 'esse WhatsApp Web não me deixou usar o convite em cartão: entra pelo celular e manda /parceiro nome do grupo aqui';
      entra = () => M.joinGroupViaInviteV4(k.cod, String(k.exp), id, U.require('WAWebWidFactory').createWid(k.de)); } }
  else { const cod = c.link[0]; if (CONVITE.endsWith('/' + cod)) throw 'esse convite é do seu próprio grupo';
    const Q = await parcMod('WAWebGroupQueryJob', 'queryGroupInvite'); if (!Q) throw 'esse WhatsApp Web não me deixou abrir o convite: entra pelo celular e manda /parceiro nome do grupo aqui';
    let i; try { i = await comPrazo(Q.queryGroupInvite(cod), 30000, 'demorou'); } catch (e) { throw e === 'demorou' ? 'o WhatsApp não respondeu, manda de novo daqui a pouco' : 'o convite não abriu (deve ter vencido ou sido trocado), pede outro'; }
    i = (i && i.groupInfo) || i || {}; id = wid(i.id); nome = String(i.subject || '').trim(); aprova = !!i.membershipApprovalMode; if (!/@g\.us$/.test(id)) throw 'o convite não abriu (deve ter vencido ou sido trocado), pede outro';
    if (i.isParentGroup) throw `"${nome}" é uma comunidade, com vários grupos dentro. Entra pelo celular e manda /parceiro nome do grupo aqui, com o grupo certo`;
    if (!parcNoGrupo(id)) { const M = await parcMod('WAWebGroupInviteJob', 'joinGroupViaInvite', 'WAWebGroupInviteLinkDrawer.react'); if (!M) throw `esse WhatsApp Web não me deixou entrar no "${nome}": entra pelo celular e manda /parceiro ${nome} aqui`; entra = () => M.joinGroupViaInvite(cod, aprova); } }
  if (grupoMeu({}, nome)) throw `o "${nome}" é grupo seu, não entra na divulgação de parceiros`;
  let entrei = false;
  if (entra) { try { const x = await comPrazo(Promise.resolve(entra()), 40000, 'demorou'); if (x && x.gid) id = wid(x.gid); }
    catch (e) { if (/UnexpectedJoin/i.test(String((e && e.name) || '') + e)) aprova = true; else if (e !== 'demorou') { L.ev({ tipo: 'PARCEIRO: não entrei pelo convite', grupo: nome, msg: String((e && e.message) || e) }); throw `não consegui entrar no "${nome}" (grupo cheio, convite cancelado ou você já foi removido de lá)`; } }
    for (let i = 0; i < 20 && !parcNoGrupo(id); i++) { if (aprova && i > 3) break; await sleep(L.parcPasso || 1000); } entrei = !!parcNoGrupo(id); L.ev({ tipo: 'PARCEIRO: convite usado', grupo: nome, entrei, aprova });
    if (!entrei) { parcPendGuarda(id, nome, pode); return aprova ? `⏳ Pedi pra entrar no *${nome}*, mas lá um adm precisa aprovar. Quando aprovarem, eu coloco nos parceiros sozinho e te aviso.\n\nPra desistir: /parceiro tira ${nome}`
      : `⏳ Usei o convite do *${nome}*, mas o WhatsApp ainda não mostrou o grupo. Quando aparecer, eu coloco nos parceiros sozinho e te aviso.`; } }
  return (entrei ? '🚪 Entrei no grupo.\n' : '') + L.parcAdd(parcNoGrupo(id), pode); };
// grupos que estavam esperando aprovação do adm (até 14 dias)
const parcPendVe = async n => { const o = jL(PARC_PEND, {}); for (const id in o) { const g = parcNoGrupo(id), x = o[id], velho = Date.now() - x.ts > 14 * 864e5; if (!g && !velho) continue; delete o[id]; localStorage[PARC_PEND] = JSON.stringify(o);
  let r; try { r = g ? '🚪 Você entrou no grupo.\n' + L.parcAdd(g, x.pode) : `⌛ Faz 14 dias e o *${x.nome}* não aprovou sua entrada. Parei de esperar.`; } catch (e) { r = `⚠️ Não adicionei: ${(e && e.message) || e}.`; } await n.pvMod('🤖 🤝 ' + r); } };
// apaga pra todos só o SEU comando, na conversa onde ele foi escrito
const parcApaga = async (ch, m) => { try { const A = U.require('WAWebChatSendMessages'); await comPrazo(Promise.resolve(A.sendRevokeMsgs(ch, { type: 'message', list: [m] }, true)), 20000, 'demorou'); for (let i = 0; i < 6; i++) { if (m.type === 'revoked' || !ch.msgs.getModelsArray().includes(m)) return true; await sleep(L.parcPasso || 500); } } catch (e) { L.ev({ tipo: 'PARCEIRO: não apaguei o comando', msg: String(e) }); } return false; };
let parcOcup = false;
L.parcAddTick = async () => {
  const n = W.__nucleo, H = U.__hidetag; if (parcOcup || !n || !n.selfChat || n.captura || !H || !H.ok()) return; parcOcup = true;
  try { const C = U.require('WAWebCollections'), eu = n.selfChat(), de = Date.now() - PARC_JANELA, vi = jL(PARC_VISTOS, {}), fila = []; if (!eu) return;
    for (const ch of C.Chat.getModelsArray()) { const id = (ch.id && ch.id._serialized) || ''; if (/@(newsletter|broadcast)$/.test(id) || !ch.msgs || (ch !== eu && (ch.t || 0) * 1000 < de)) continue;
      for (const m of ch.msgs.getModelsArray()) { if (!m.id || !m.id.fromMe || m.type !== 'chat' || m.t * 1000 < de) continue; const txt = String(m.body || '').replace(/\s+/g, ' ').trim(), mid = String(m.id.id || m.id._serialized || '');
        if (!mid || vi[mid] || !/^\/parceiro(\s|$)/i.test(txt) || (ch === eu && !m.quotedStanzaID && /^\/parceiro$/i.test(txt))) continue; // só "/parceiro" solto no seu chat continua sendo a lista
        fila.push({ mid, txt, m, ch, t: m.t, g: /@g\.us$/.test(id) ? { id, nome: String(ch.formattedTitle || ch.name || '').trim(), saiu: !!ch.isReadOnly } : null }); } }
    for (const x of fila.sort((a, b) => a.t - b.t)) { vi[x.mid] = Date.now(); for (const k in vi) if (Date.now() - vi[k] > 2 * 864e5) delete vi[k]; localStorage[PARC_VISTOS] = JSON.stringify(vi);
      const c = parcConvite(x.m, x.ch), resp = !!x.m.quotedStanzaID, fora = x.ch !== eu, apagou = fora ? await parcApaga(x.ch, x.m) : true; let r;
      try { const tira = /^\/parceiro\s+(tira|tirar|remove|remover)\b/i.test(x.txt);
        if (!tira && (c.cartao || c.link.length)) { const s = x.txt.replace(/^\/parceiro/i, '').replace(/(https?:\/\/)?chat\.whatsapp\.com\/\S+/gi, ' ').trim(), pode = parcTemas(s);
          if (pode === null) r = `⚠️ Não entendi "${s}", então não entrei no grupo. Junto do convite só vale o que divulgar: grupo, leilao, live, lacrado ou tudo.`;
          else if (!c.cartao && c.link.length > 1) r = '⚠️ Essa mensagem tem mais de um convite. Manda aqui /parceiro e o link do grupo certo.';
          else r = await L.parcEntrar(c, pode); }
        else if (!tira && resp) r = '⚠️ A mensagem que você respondeu não tem convite de grupo. Responde a que tem o link, ou manda aqui /parceiro e o link.';
        else if (fora && !x.g) r = '⚠️ Em conversa, o /parceiro tem que responder a mensagem do convite. Também dá pra mandar aqui: /parceiro e o link.';
        else r = L.parcComando(x.txt, x.g); }
      catch (e) { r = `⚠️ Não adicionei: ${(e && e.message) || e}.`; }
      await n.pvMod('🤖 🤝 ' + r + (apagou ? '' : '\n\n👀 Não consegui apagar seu comando da conversa. Se não quiser que vejam, apaga por lá.')); }
    await parcPendVe(n);
  } catch (e) { L.ev({ tipo: 'ERRO /parceiro', msg: String(e) }); } finally { parcOcup = false; } };
setInterval(L.parcAddTick, 4000);
// /live [quando] [hora] no seu chat · /live cancela
// v0.14.14: /parceiros → lista os grupos parceiros e o que cada um libera
L.parcCmdTick = async () => {
  const linhas = L.previaSelf(), cmd = linhas.find(t => /^\/parceiros?\s*$/i.test(t)); if (!cmd) return null;
  try { const eu = W.__nucleo.selfChat(), m = eu.msgs.getModelsArray().filter(x => x.id && x.id.fromMe && /^\/parceiros?\s*$/i.test(String(x.body || '').trim())).pop(); if (m && m.quotedStanzaID && /^\/parceiro\s*$/i.test(String(m.body).trim())) return null; } catch (e) {} // v3.82: respondendo convite não é a lista
  const sig = cmd + ' @' + (linhas.find(t => /^\d{1,2}:\d{2}$/.test(t)) || '');
  if (sig === localStorage.malori_parc_cmdult) return null; localStorage.malori_parc_cmdult = sig; L.ev({ tipo: 'COMANDO', cmd });
  const DS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'], hh = h => String(Math.floor(h)) + 'h' + (h % 1 ? String(Math.round((h % 1) * 60)).padStart(2, '0') : '');
  const dias = d => { if (!d) return 'todo dia'; const o = d.slice().sort((a, b) => a - b); const seq = o.every((x, i) => !i || x === o[i - 1] + 1); return seq && o.length > 2 ? DS[o[0]] + '–' + DS[o[o.length - 1]] : o.map(x => DS[x]).join(', '); };
  const dv = L.divGet(), hoje = dv.dia === hojeKey() ? dv.plano || {} : {};
  const linhasP = PARCEIROS.map(p => { const lib = TEMAS.filter(t => (p.pode || '').includes(LETRA[t])).map(t => TEMA_ICO[t] + ' ' + TEMA_NOME[t].toLowerCase() + ((p.semana || '').includes(LETRA[t]) ? ' (1x/sem)' : '')).join(' · ');
    const e = hoje[p.t], st = !e ? '' : e.feito ? ' ✅ hoje: postado' : e.desistiu ? ` ❌ hoje: ${e.desistiu}` : e.ok ? ` ⏰ hoje: ${TEMA_NOME[e.tema] || e.tema} ${hm(e.t)}` : ` ⏳ hoje: esperando liberar`;
    return `• *${p.t}* (${p.k})\n   ${lib || 'nada liberado'}\n   📅 ${dias(p.dias)} · 🕒 ${hh(p.de || 10)}–${hh(p.ate || 21.5)} · 1 post/dia${(p.max || 1) > 1 ? ' (2 em dia de live)' : ''}${st}`; });
  return L.lock(() => L.pv([`🤖 *Parceiros da divulgação* (${PARCEIROS.length})`, '', ...linhasP, '',
    'Pra adicionar outro: /parceiro nome do grupo (ou /parceiro respondendo o convite).',
    'Entre parênteses: a palavra que o script procura no nome do grupo (use ela no /divulga, ex.: /divulga vit cancelar).',
    'Ordem do tema do dia: live > leilão > nosso grupo > lacrados.'].join('\n'))); };
L.liveCmdTick = async () => {
  const linhas = L.previaSelf(), cmd = linhas.find(t => /^\/live\b/i.test(t)); if (!cmd) return null;
  const sig = cmd + ' @' + (linhas.find(t => /^\d{1,2}:\d{2}$/.test(t)) || '');
  if (sig === localStorage.malori_live_cmdult) return null; localStorage.malori_live_cmdult = sig; L.ev({ tipo: 'COMANDO', cmd });
  const toks = chaveN(cmd).replace(/^live\s*/, '').split(/\s+/).filter(Boolean);
  if (toks.some(t => /^(cancela|cancelar|cancelada|nao|desmarca)$/.test(t))) { const tinha = L.live(); delete localStorage.malori_live;
    const dv = L.divGet(); for (const g in dv.plano || {}) if (dv.plano[g].tema === 'live' && !dv.plano[g].feito) delete dv.plano[g]; L.divSet(dv);
    return L.lock(() => L.pv(tinha ? '🤖 Live desmarcada. Não vou divulgar live.' : '🤖 Não tinha live marcada.')); }
  let diaOff = null, wd = null, dt = null, hh = null, mm = 0, semAno = false;
  const raw = String(cmd).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/^\s*\/live\s*/, '').split(/\s+/).filter(Boolean);
  for (let t of raw) { t = t.replace(/-feira$/, '').replace(/[.,;]$/, ''); let m;
    if (t === 'hoje') diaOff = 0; else if (t === 'amanha') diaOff = 1; else if (t in DIA_N) wd = DIA_N[t];
    else if ((m = t.match(/^(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?$/))) dt = new Date(m[3] ? (+m[3] < 100 ? 2000 + +m[3] : +m[3]) : new Date().getFullYear(), +m[2] - 1, +m[1]), semAno = !m[3];
    else if ((m = t.match(/^(\d{1,2})(?:h|:)(\d{2})?$/))) { hh = +m[1]; mm = +(m[2] || 0); }
    else if (t !== 'as' && t !== 'a' && t !== 'de') return L.lock(() => L.pv(`🤖 /live: não entendi "${t}". Ex.: /live hoje 20h · /live sexta 19h30 · /live 05/12 20h · /live cancela`)); }
  if (hh === null) return L.lock(() => L.pv('🤖 /live: falta a hora. Ex.: /live hoje 20h · /live sexta 19h30 · /live 05/12 20h'));
  let d = dt || new Date(); if (!dt) { d.setDate(d.getDate() + (diaOff || 0)); if (wd !== null) { const off = (wd - new Date().getDay() + 7) % 7; d.setTime(Date.now()); d.setDate(d.getDate() + off); } }
  d.setHours(hh, mm, 0, 0); if (dt && semAno) d = viraAno(d); if (d.getTime() <= Date.now()) return L.lock(() => L.pv('🤖 /live: esse horário já passou.'));
  localStorage.malori_live = JSON.stringify({ ts: d.getTime(), marcada: now() });
  const libera = PARCEIROS.filter(p => (p.pode || '').includes('v')).map(p => p.t);
  return L.lock(() => L.pv(`🤖 🔴 Live marcada: ${fmtDia(d.getTime())}.\nNo dia, a divulgação sai entre ${hm(d.getTime() - 2 * 3600000)} e ${hm(d.getTime() - 3600000)} nos grupos que liberam live (${libera.join(', ')}), dentro do horário de cada um na frente do leilão. Libera sozinho 30 min depois da prévia (ou /divulga cancelar).\nPra desmarcar: /live cancela`)); };

// ---------- leitura das enquetes ----------
const val = s => { const m = String(s).match(/R\$\s*([\d.]+(?:,\d+)?)/); return m ? parseFloat(m[1].replace(/\./g, '').replace(',', '.')) : null; };
L.isPollRow = r => r.querySelectorAll('input').length >= 2 && /Selecione|Mostrar votos/.test(r.innerText);
L.cardOf = r => { const m = r.innerText.match(/LEIL[ÃA]O #(\d+) · CARTA (\d+)/i); return m && +m[1] === L.cfg().n ? +m[2] : null; };
L.rowOf = k => [...document.querySelectorAll('#main [role=row]')].filter(L.isPollRow).find(x => L.cardOf(x) === k);
L.bubble = r => { const ls = r.innerText.split('\n').map(x => x.trim()).filter(Boolean); const c = {}; for (let i = 0; i < ls.length - 1; i++) { if (/^R\$/.test(ls[i]) && /^\d+$/.test(ls[i + 1])) c[val(ls[i])] = +ls[i + 1]; } return c; };
// "Hoje às 19:27" / "Ontem às 08:10" / "17/11/2026 às 10:00" / dia da semana ("terça-feira às 10:00")
const DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
L.quando = (q, ref) => {
  const s = String(q || '').toLowerCase();
  const hm = s.match(/(\d{1,2}):(\d{2})/); if (!hm) return null;
  const d = new Date(ref || Date.now());
  const m = s.match(/(\d{2})\/(\d{2})\/(\d{4})/);
  if (m) d.setFullYear(+m[3], +m[2] - 1, +m[1]);
  else if (/ontem/.test(s)) d.setDate(d.getDate() - 1);
  else if (!/hoje/.test(s)) { const w = DIAS.findIndex(x => s.startsWith(x)); if (w < 0) return null; let back = (d.getDay() - w + 7) % 7; if (!back) back = 7; d.setDate(d.getDate() - back); }
  d.setHours(+hm[1], +hm[2], 0, 0); return d.getTime();
};
// v0.2: só aceita o painel se for da carta certa (antes lia o painel da carta anterior ainda aberto)
L.readPanel = async (row, k) => {
  await L.closePanel();
  const btnTxt = [...row.querySelectorAll('*')].filter(e => e.innerText && e.innerText.trim() === 'Mostrar votos').pop();
  if (!btnTxt) return null;
  (btnTxt.closest('button,[role=button]') || btnTxt).click();
  const re = new RegExp('CARTA ' + k + ' –'); let p = null;
  const achou = await wait(() => { const h = L.panelHdr(); if (!h) return null; let q = h; for (let i = 0; i < 8 && q && !/membros? vot/.test(q.innerText); i++) q = q.parentElement; if (q && re.test(q.innerText)) { p = q; return true; } return null; }, 6000);
  if (!achou) { await L.closePanel(); return null; }
  await sleep(1000);
  const ls = p.innerText.split('\n').map(x => x.trim()).filter(Boolean);
  const i0 = ls.findIndex(x => /membros? vot/.test(x));
  const out = {}; let cur = null, last = null;
  for (const x of ls.slice(i0 + 1)) {
    if (/^R\$/.test(x)) { cur = val(x); out[cur] = out[cur] || []; last = null; continue; }
    if (cur === null || /^\d+ votos?$/.test(x)) continue;
    if (/^(Hoje|Ontem|\d{2}\/\d{2}\/\d{4}|(domingo|segunda|terça|quarta|quinta|sexta|sábado))/i.test(x) && last) { last.quando = x; continue; }
    if (/^Ver todos/.test(x)) continue;
    // v2.59: contato não salvo aparece como "~ Nome" + linha com o telefone; o telefone é do mesmo voto, não outro votante
    // (antes contava 2 votos, a conferência falhava e a carta nunca era lida: arremate não saía)
    if (last && !last.quando && /^\+?[\d\s().-]{8,}$/.test(x)) { last.tel = x; continue; }
    last = { nome: x, quando: '' }; out[cur].push(last);
  }
  await L.closePanel();
  return out;
};
// lê todas as cartas: devolve {carta: {nome: {v, quando, t}}} só das cartas lidas com sucesso
// v0.2.1: só abre o painel quando a contagem de alguma opção mudou, e de qualquer jeito a cada 5 min por carta
// v0.3: guarda também t (hora do voto em ms), pra não depender de "Hoje/Ontem" quando o log é lido em outro dia
// v0.4: procura mais longe quando tem muitas cartas (cada carta agora tem banner + enquete)
L.readAll = async () => {
  const c = L.cfg(), want = L.ks(), res = {};
  const sc = L.scroller(); if (!sc) return res;
  const lg = L.log(); L.bubs = L.bubs || lg.bubs || {}; L.full = L.full || {};
  L.toBottom(); await sleep(800);
  for (let step = 0; step < Math.max(25, want.length * 4) && Object.keys(res).length < want.length; step++) {
    const ks = [...document.querySelectorAll('#main [role=row]')].filter(L.isPollRow).map(L.cardOf).filter(k => k && !(k in res) && want.includes(k)).reverse();
    for (const k of ks) {
      let ok = null, vazio = false, igual = false;
      for (let t = 0; t < 3 && !ok && !vazio && !igual; t++) {
        let row = L.rowOf(k); if (!row) break;
        const b2 = L.bubble(row), total = Object.values(b2).reduce((a, b) => a + b, 0);
        if (!Object.keys(b2).length) { row.scrollIntoView({ block: 'center' }); await sleep(800); continue; }
        if (!total) { vazio = true; L.bubs[k] = b2; break; }
        if (JSON.stringify(L.bubs[k]) === JSON.stringify(b2) && lg.cards && lg.cards[k] && Date.now() - (L.full[k] || 0) < 5 * 60000) { igual = true; break; }
        row.scrollIntoView({ block: 'center' }); await sleep(500); row = L.rowOf(k) || row;
        const pan = await L.readPanel(row, k);
        if (!pan) { await sleep(1000); continue; }
        const b3 = L.bubble(L.rowOf(k) || row);
        const match = Object.keys(b3).every(v => (pan[v] || []).length === b3[v]) && Object.keys(pan).every(v => (b3[v] || 0) === pan[v].length);
        if (match) { ok = {}; for (const v in pan) for (const p of pan[v]) ok[p.nome] = { v: +v, quando: p.quando, t: L.quando(p.quando), ...(p.tel ? { tel: p.tel } : {}) }; /* v3.29: tel */ L.bubs[k] = b3; L.full[k] = Date.now(); }
        else await sleep(1500);
      }
      if (vazio) res[k] = {};
      else if (igual) res[k] = lg.cards[k];
      else if (ok) res[k] = ok;
      else { const l = L.log(); l.falhas = (l.falhas || 0) + 1; L.save(l); L.ev({ tipo: 'leitura falhou (mantive o estado anterior)', carta: k }); res[k] = undefined; }
    }
    if (L.passouInicio()) break; // v0.10.2: não sobe além do início do leilão
    sc.scrollTop -= 500; await sleep(400);
  }
  L.toBottom();
  const l = L.log(); l.bubs = L.bubs; L.save(l);
  return res;
};

// ---------- mensagens do vigia ----------
L.msgArremate = (k, v, nome) => { const c = L.cfg(); return `🎉 *ARREMATADO!* 🔨\n🃏 Leilão #${c.n} · Carta ${k} — ${c.cartas[k].nome}\n💰 ${brl(v)} (lance máximo)\n🏆 Parabéns, {{@${nome}}}!`; };
L.msgRetirado = k => { const c = L.cfg(); return `⚠️ *VOTO RETIRADO*\n🃏 Leilão #${c.n} · Carta ${k} — ${c.cartas[k].nome}\n\nRespeitem o leilão e honrem seus lances.\n🚫 Quem não seguir pode ser removido do grupo e denunciado à comunidade.\n❓ Marcou sem querer? Avise o adm do grupo.`; };

// ---------- resultado (v0.3) ----------
// arremates: log novo guarda em l.arremates; log antigo (v0.2) é reconstruído pelos eventos ARREMATE
L.arremates = (l = L.log()) => {
  const a = { ...(l.arremates || {}) };
  for (const e of l.eventos || []) if (e.tipo === 'ARREMATE' && !a[e.carta]) a[e.carta] = { nome: e.nome, v: e.para, quando: e.quando || '' };
  return a;
};
// estado final = última leitura feita antes do fim + votos lidos depois com hora ≤ fim (voto dado depois do fim não conta)
L.estadoFinal = (l = L.log()) => {
  const c = L.cfg(), fim = new Date(c.fim).getTime(), fimMin = fim - (fim % 60000), out = {};
  const pre = (l.preFim && l.preFim.cards) || l.cards || {}, pos = l.cards || {};
  for (const k of Object.keys(c.cartas)) {
    const f = { ...(pre[k] || {}) };
    for (const [nome, p] of Object.entries(pos[k] || {})) { const t = p.t || L.quando(p.quando); if (t && t <= fimMin) f[nome] = p; }
    if (!c.teste) delete f['Você'];
    out[k] = f;
  }
  return out;
};
L.resultado = (l = L.log()) => {
  const c = L.cfg(), fin = L.estadoFinal(l), arr = L.arremates(l), cartas = [], semLance = [], alertas = [];
  const tt = p => p.t || L.quando(p.quando) || Infinity;
  for (const k of L.ks()) {
    const card = c.cartas[k], max = L.maxDe(k), votos = Object.entries(fin[k] || {}).map(([nome, p]) => ({ nome, v: p.v, t: tt(p), quando: p.quando }));
    votos.sort((a, b) => b.v - a.v || a.t - b.t);
    let a = arr[k]; if (a && !c.teste && a.nome === 'Você') a = null;
    let win = null, flag = {};
    if (a) {
      win = { nome: a.nome, v: a.v }; flag.arremate = true;
      const ainda = votos.find(x => x.nome === a.nome && x.v >= max);
      if (!ainda) flag.tirou = true;
    } else if (votos.length) {
      win = { nome: votos[0].nome, v: votos[0].v };
      const top = votos.filter(x => x.v === votos[0].v);
      if (top.length > 1) { flag.empate = true; if (top[0].t === top[1].t) { flag.mesmoMinuto = true; alertas.push(`⚠️ Carta ${k}: empate em ${brl(win.v)} no mesmo minuto (${top.map(x => quem(x.nome)).join(', ')}). Fiquei com ${quem(win.nome)}; confira no painel.`); } }
    }
    if (!win) { semLance.push({ k, nome: card.nome }); continue; }
    const seg = votos.find(x => x.nome !== win.nome) || null;
    cartas.push({ k, nome: card.nome, estado: card.estado || 'NM', cod: card.cod || '', max, comprador: win.nome, v: win.v, segundo: seg && { nome: seg.nome, v: seg.v }, ...flag });
  }
  const por = {};
  for (const x of cartas) (por[x.comprador] = por[x.comprador] || []).push(x);
  const compradores = Object.entries(por).map(([nome, cs]) => ({ nome, cartas: cs, total: Math.round(cs.reduce((s, x) => s + x.v, 0) * 100) / 100 }))
    .sort((a, b) => b.total - a.total);
  return { n: c.n, teste: !!c.teste, fim: new Date(c.fim).getTime(), cartas, semLance, compradores, alertas };
};

// ---------- mensagens do fechamento ----------
// v2.64: no grupo, só o encerramento + agradecimento (sem lista de arremates nem de sem lance — pedido do Gabriel, 06/12).
// Quem arrematou o quê vai no seu PV (pra aprovar com /envia) e cada arrematante recebe no privado.
L.msgEncerramento = r => {
  const ls = [`🔨 *LEILÃO #${r.n} · ENCERRADO* 🔨`, ''];
  if (L.log().fimAntecipado) ls.push('⚡ *Todas as cartas foram arrematadas!* Leilão encerrado antes do horário.', '');
  ls.push('Obrigado a todos que participaram! 🙏');
  if (r.compradores.some(b => b.nome !== 'Você')) ls.push('📩 Quem arrematou vai receber no privado as informações de pagamento e envio.');
  ls.push('', 'Próximo leilão em breve 👀');
  return ls.join('\n');
};
L.msgPagamento = (r, b) => {
  // prazo conta do fim; se o fechamento atrasou mais de 1 dia (PC desligado), conta de hoje
  const dias = L.cfg().prazoDias || 7, base = Date.now() - r.fim > 86400000 ? Date.now() : r.fim, prazo = dm(base + dias * 86400000), varias = b.cartas.length > 1;
  const ls = [`Olá${primeiroNome(b.nome) ? ', ' + primeiroNome(b.nome) : ''}! 🎉 Parabéns pelo arremate no *Leilão #${r.n} da malori TCG*!`, '', `*${varias ? 'Seus arremates' : 'Seu arremate'}:*`];
  for (const x of b.cartas) ls.push(`🃏 ${x.nome} · ${x.estado} · ${brl(x.v)}`);
  for (const x of b.cartas.filter(x => x.tirou)) ls.push(`_Obs.: você tirou o voto da carta ${x.k} (${x.nome}) depois de arrematar, mas o arremate vale e a carta ficou pra você._`);
  ls.push('', `*Total das cartas: ${brl(b.total)}*`, '',
    `💳 *Pagamento:* até ${prazo} (${dias} dias)`, `• *Pix (CNPJ):* a chave vai na mensagem de baixo, sozinha, pra copiar fácil 👇`, '• Ou cartão parcelado, com a taxa por sua conta. É só pedir o link.', 'Manda o comprovante aqui depois de pagar 🙏', '',
    '📦 *Envio:* me manda seu CEP que eu calculo o frete. Se preferir, deixo na sua *sacolinha* (já pago) e você envia depois junto com outras compras, num frete só.', '',
    '🛒 Aproveita e dá uma olhada no site: tem mais cartas avulsas, lacrados e acessórios, e dá pra mandar junto com o seu arremate:', SITE, '',
    'Qualquer dúvida, é só chamar. Obrigado por participar! 🔨', '', '🤖 _Mensagem automática da malori TCG_'); // v0.11.2: aviso no FIM
  return ls.join('\n');
};
// uma linha por carta (inclusive sem lance, pra contar tentativas) — formato:
// Leilão;Carta | Carta | Arrematante | Valor | Fim do leilão | 2º lance (nome) | 2º lance (valor) | Obs
// v0.8: nome do cliente como está na aba Clientes, achado pelo número do WhatsApp de quem votou (usa a lista do script principal)
L.clienteDe = nome => { try { const A = W.__auto; if (!A || !A.titleKey) return quem(nome);
  const k = A.titleKey[nome] || (A.titleKeyC && A.cleanT ? A.titleKeyC[A.cleanT(nome)] : null), cl = k && A.CLIENTS && A.CLIENTS[k];
  return cl && cl.n ? cl.n.split(' / ')[0].trim() : quem(nome); } catch (e) { return quem(nome); } };
// v3.29: quem arrematou e não está na aba Clientes vira cliente sozinho no fechamento:
//   nome = primeiro nome do perfil + 4 últimos dígitos (ex.: "Gabriel 2184"), contato salvo no WhatsApp com esse nome
//   (só se ainda não estiver salvo), linha "Cliente;" pra planilha (o Apps Script põe no fim da aba Clientes).
//   Nome esquisito (emoji, loja, apelido) → entra como "cliente 2184" e o script pergunta o nome no PV; a resposta troca o nome.
L.clienteDe0 = L.clienteDe;
L.clienteDe = nome => { try { const m = (L.log().fech || {}).cliNomes || {}; if (m[nome]) return m[nome]; } catch (e) {} return L.clienteDe0(nome); };
const NOME_RUIM = /^(tcg|store|loja|cards?|cartas?|pokemon|pokémon|colecionador|collector|oficial|official|shop|games?|geek|oi|ola|olá|opa|eu|sr|sra|dr|mr|mrs|the|sim|nao|não|ok|beleza|blz|obrigad[oa]|valeu|vlw|bom|boa|pode|manda|quero|qual|tudo|bem|aqui|ai|aí|claro|certo|perfeito|show|top|legal|entendi|vou|vamos|bora|meu|minha|nome|cliente|leilao|leilão|pix|frete|envio)$/i;
L.primeiroNome = s => { const w = (String(s || '').normalize('NFC').replace(/^[~\s]+/, '').split(/\s+/)[0] || '').replace(/[.,!:;]+$/, ''); const limpo = w.replace(/[^\p{L}'-]/gu, '');
  if (limpo.length < 2 || limpo.length > 14 || limpo !== w || !/[aeiouáéíóúâêôãõày]/i.test(limpo) || NOME_RUIM.test(limpo) || /(store|tcg|card|shop|pok[eé]|loja|colec|game)/i.test(limpo)) return '';
  return limpo.charAt(0).toUpperCase() + limpo.slice(1).toLowerCase(); };
L.nomeDaResposta = t => { let s = String(t || '').trim(); if (!s || s.length > 80) return '';
  const m = s.match(/(?:meu nome (?:é|e)|me chamo|pode (?:me )?chamar de|sou (?:o|a)|aqui (?:é|e)(?: (?:o|a))?|nome:)\s*([\p{L}'-]+)/iu); if (m) return L.primeiroNome(m[1]);
  s = s.replace(/^(oi+|olá|ola|opa|eae|e a[ií]|boa (noite|tarde)|bom dia)[,!.\s]*/i, ''); const ws = s.split(/\s+/).filter(Boolean);
  if (!ws.length || ws.length > 3 || /[\d?]/.test(s)) return ''; return L.primeiroNome(ws[0]); };
L.telDe = nome => { const l = L.log(); for (const src of [l.cards, l.preFim && l.preFim.cards]) for (const k in (src || {})) { const p = src[k] && src[k][nome]; if (p && p.tel) return String(p.tel).replace(/\D/g, ''); } return ''; };
const jLS = (k, d) => { try { return JSON.parse(localStorage[k] || '') || d; } catch (e) { return d; } };
L.filaPlanilha = txt => { const f = jLS('malori_leilao_fila', []); f.push({ ts: Date.now() + f.length, txt }); localStorage.malori_leilao_fila = JSON.stringify(f); };
L.lembraNovo = (tel, nome) => { const A = W.__auto, k = tel && A && A.key ? A.key(tel) : null; if (!k) return; const nv = jLS('malori_clientes_novos', {}); nv[k] = { n: nome, ts: Date.now() }; localStorage.malori_clientes_novos = JSON.stringify(nv); if (A.CLIENTS) A.CLIENTS[k] = { ...(A.CLIENTS[k] || {}), n: nome, d: false }; };
L.cadastrarArrematantes = async r => {
  const c = L.cfg(), A = W.__auto, H = U.__hidetag, nota = [];
  let l = L.log(); l.fech.cliNomes = l.fech.cliNomes || {}; l.fech.cliFeito = l.fech.cliFeito || {}; L.save(l);
  for (const b of r.compradores) {
    if (b.nome === 'Você' || l.fech.cliFeito[b.nome]) continue;
    if (L.clienteDe0(b.nome) !== quem(b.nome)) { l = L.log(); l.fech.cliFeito[b.nome] = 'já era cliente'; L.save(l); continue; }
    let info = { tel: '', push: '', salvo: '' }; try { if (H && H.membro && H.ok()) info = H.membro(c.grupo, b.nome); } catch (e) { L.ev({ tipo: 'cadastro: membro não achado', nome: b.nome, msg: String(e) }); }
    const tel = info.tel || L.telDe(b.nome), fim4 = tel.slice(-4), k = tel && A && A.key ? A.key(tel) : null;
    if (k && A.CLIENTS && A.CLIENTS[k]) { l = L.log(); l.fech.cliNomes[b.nome] = A.CLIENTS[k].n.split(' / ')[0].trim(); l.fech.cliFeito[b.nome] = 'já era cliente'; L.save(l); continue; }
    let nome, pedir = false, contato = '';
    if (info.salvo) { nome = info.salvo; contato = 'contato já estava salvo'; }
    else { const pn = L.primeiroNome(info.push || b.nome); if (pn && fim4) nome = pn + ' ' + fim4; else { nome = 'cliente ' + (fim4 || String(Date.now()).slice(-4)); pedir = true; } }
    if (!info.salvo && !pedir) { if (!tel) contato = '⚠️ sem o número, não salvei o contato'; else try { const sv = await H.salvarContato(tel, nome); contato = sv === 'salvo' ? 'contato salvo no zap' : sv; } catch (e) { contato = `⚠️ não salvei o contato (${e}): salva na mão como ${nome}`; } }
    if (pedir) {
      const msg = ['🤖 _Mensagem automática da malori TCG_', '', `Oi! Aqui é da malori TCG 👋 Parabéns pelo arremate no leilão #${r.n}! 🔨`, 'Pra eu salvar seu contato direitinho: qual é o seu nome? 😊'].join('\n');
      try { if (!tel) throw 'sem número'; await H.pvMembro(c.grupo, b.nome, msg); const pd = jLS('malori_nome_pend', {}); pd[tel] = { tel, tmp: nome, voto: b.nome, ts: Date.now() }; localStorage.malori_nome_pend = JSON.stringify(pd); contato = 'perguntei o nome no PV (quando responder, troco o nome e salvo o contato)'; }
      catch (e) { contato = `⚠️ nome esquisito e não consegui perguntar (${e}): /nome ${fim4 || 'XXXX'} Fulano`; }
    }
    const limpa = x => String(x == null ? '' : x).replace(/[|\n]/g, '/').trim();
    L.filaPlanilha('Cliente;' + [nome, tel ? '+' + tel : '', b.nome, info.push, `Arrematou no leilão #${r.n}: ` + b.cartas.map(x => `${x.nome} ${brl(x.v)}`).join(', ')].map(limpa).join('|'));
    L.lembraNovo(tel, nome);
    l = L.log(); l.fech.cliNomes[b.nome] = nome; l.fech.cliFeito[b.nome] = contato || 'ok'; L.save(l);
    L.ev({ tipo: 'CLIENTE NOVO', nome, voto: b.nome, contato });
    nota.push(`👤 Cliente novo: *${nome}*${b.nome !== nome ? ` (no grupo: ${b.nome})` : ''}${tel ? ' · +' + tel : ''} — ${contato}`);
  }
  return nota;
};
// v3.30: Pix recebido — a planilha (Apps Script) lê o e-mail do Nubank, dá baixa e deixa a mensagem na aba "Pix recebidos";
// aqui o script manda a mensagem no PV do cliente (situação "avisar") e te avisa no seu PV de tudo que precisa de olho.
const PIX_SHEET = 'https://docs.google.com/spreadsheets/d/1Ryr9-9qtVfedK3_iVlz11IJLfQyBdJWlHYa-YsyZq0E/export?format=csv&gid=686905720';
L.pixTick = async () => {
  if (Date.now() - (L.pixUlt || 0) < 120000) return null; L.pixUlt = Date.now();
  if (PLAN.livre > Date.now() + 1000) return null; // v3.59: roda dentro do laço do leilão, então não espera o Google: tenta na próxima
  let t; try { t = await gmText0(PIX_SHEET + '&t=' + Date.now()); } catch (e) { if (e === 'http 429') PLAN.livre = Date.now() + PLAN.espera[1]; return null; }
  if (/^\s*<!DOCTYPE|<html/i.test(t)) return null;
  const rows = csvParse(t).slice(1).filter(r => r[9]), vistos = jLS('malori_pix_vistos', {}), H = U.__hidetag;
  const recente = s => { const m = String(s || '').match(/(\d{1,2})\/(\d{1,2})\/(\d{2,4})/); if (!m) return false; const d = new Date((m[3].length === 2 ? 2000 : 0) + +m[3], m[2] - 1, m[1]); return Date.now() - d.getTime() < 3 * 864e5; };
  for (const r of rows) {
    const [quando, pagador, valor, cli, onde, sobra, sit, msg, zap, id] = r.map(x => String(x || '').trim());
    if (/^(avisado|transfer|repasse)/i.test(sit) || !recente(quando)) continue;
    const chave = id + '|' + (sit === 'avisar' ? 'a' : sit.slice(0, 8)); if (vistos[chave]) continue;
    vistos[chave] = Date.now(); const ks = Object.keys(vistos); if (ks.length > 300) delete vistos[ks[0]]; localStorage.malori_pix_vistos = JSON.stringify(vistos);
    if (sit === 'avisar') return L.lock(async () => {
      let ok = ''; try { if (!H || !H.pvNumero) throw 'envio pelo WhatsApp não está pronto'; await H.pvNumero(zap, msg); ok = 'mandei pro cliente'; L.filaPlanilha('PixAvisado;' + id); }
      catch (e) { // v3.44: tenta 3 vezes (a cada 2 min) e só então te avisa, uma vez. Antes repetia o aviso no seu PV sem parar, por até 3 dias
        const tn = jLS('malori_pix_tent', {}), n = (tn[chave] || 0) + 1; tn[chave] = n; const kt = Object.keys(tn); if (kt.length > 100) delete tn[kt[0]]; localStorage.malori_pix_tent = JSON.stringify(tn);
        L.ev({ tipo: 'PIX: aviso ao cliente falhou', cli, tentativa: n, msg: String(e) });
        if (n < 3) { delete vistos[chave]; localStorage.malori_pix_vistos = JSON.stringify(vistos); return 'pix: tento de novo'; }
        ok = '⚠️ não consegui mandar em 3 tentativas (' + e + '). Mensagem pra copiar:\n\n' + msg; }
      L.ev({ tipo: 'PIX', cli, valor, ok: ok.slice(0, 40) });
      await L.pv(`💰 Pix de *${pagador}* (${valor}) → *${cli}*\nBaixa: ${onde || '—'}${sobra ? `\nSobrou: ${sobra}` : ''}\n${ok}`); return 'pix: ' + cli; });
    return L.lock(async () => {
      const extra = /^sem dono/.test(sit) ? `\nNão sei de quem é. Na aba "Pix recebidos", escreva o cliente na coluna D (como está na aba Clientes) que eu dou baixa e aviso ele.`
        : /^sem whats/i.test(sit) ? `\nBaixa: ${onde}\nEle está sem WhatsApp na aba Clientes. Mensagem pra mandar:\n\n${msg}` : `\n${sit}`;
      await L.pv(`💰 Pix de *${pagador}* (${valor})${cli ? ' → *' + cli + '*' : ''}${extra}`); return 'pix: aviso'; });
  }
  return null;
};
// v3.29: resposta do nome (cliente que tinha nome esquisito) e comando /nome 1234 Fulano no seu chat
L.nomeDefinir = async (p, pn, origem) => {
  const H = U.__hidetag, novo = pn + ' ' + (p.tel ? p.tel.slice(-4) : String(p.tmp).split(' ').pop());
  let contato; try { contato = p.tel ? await H.salvarContato(p.tel, novo) : 'sem número'; contato = contato === 'salvo' ? 'contato salvo no zap' : contato; } catch (e) { contato = '⚠️ não salvei o contato (' + e + ')'; }
  L.filaPlanilha('Nome;' + [p.tmp, novo, p.tel ? '+' + p.tel : ''].join('|')); L.lembraNovo(p.tel, novo);
  const pd = jLS('malori_nome_pend', {}); delete pd[p.tel]; localStorage.malori_nome_pend = JSON.stringify(pd);
  L.ev({ tipo: 'NOME definido', de: p.tmp, para: novo, origem });
  await L.pv(`👤 ${origem}: *${p.voto}* agora é *${novo}* (${contato}). Troquei "${p.tmp}" por "${novo}" na planilha.`); return 'nome: ' + novo;
};
L.nomeTick = async () => {
  const pv = L.previaSelf ? L.previaSelf() : [], cmd = pv.find(x => /^\s*\/nome\b/i.test(x));
  if (cmd) { const sig = cmd + '@' + (pv.find(x => /^\d{1,2}:\d{2}$/.test(x)) || ''); if (sig !== localStorage.malori_nome_sig) { localStorage.malori_nome_sig = sig; L.ev({ tipo: 'COMANDO', cmd });
    const m = cmd.match(/^\s*\/nome\s+(\d{4})\s+(.+)$/i), pd = jLS('malori_nome_pend', {});
    const lista = Object.values(pd).map(p => `• ${p.tmp} (${p.voto})`).join('\n') || '• ninguém esperando nome';
    if (!m) return L.lock(async () => { await L.pv('🤖 */nome 1234 Fulano* · dá o nome do cliente novo que entrou como "cliente 1234" (salva o contato e troca na planilha).\nEsperando nome:\n' + lista); return 'nome: ajuda'; });
    const p = Object.values(pd).find(x => (x.tel || '').endsWith(m[1]) || String(x.tmp).endsWith(m[1])), pn = L.primeiroNome(m[2]) || (m[2].trim().charAt(0).toUpperCase() + m[2].trim().slice(1));
    if (!p) return L.lock(async () => { await L.pv(`🤖 /nome: ninguém com final ${m[1]} esperando nome.\n` + lista); return 'nome: não achei'; });
    return L.lock(() => L.nomeDefinir(p, pn, 'Pelo /nome')); } }
  const pd = jLS('malori_nome_pend', {}), ps = Object.values(pd); if (!ps.length || Date.now() - (L.nomeUlt || 0) < 60000) return null; L.nomeUlt = Date.now();
  const H = U.__hidetag; if (!H || !H.respostasDe || !H.ok()) return null;
  for (const p of ps) {
    if (Date.now() - p.ts > 3 * 864e5) { delete pd[p.tel]; localStorage.malori_nome_pend = JSON.stringify(pd); return L.lock(async () => { await L.pv(`👤 *${p.voto}* não respondeu o nome em 3 dias. Continua como "${p.tmp}". Se souber: /nome ${p.tel.slice(-4)} Fulano`); return 'nome: expirou'; }); }
    let msgs = []; try { msgs = H.respostasDe(p.tel, p.ts); } catch (e) { continue; }
    for (const t of msgs) { const pn = L.nomeDaResposta(t); if (pn) return L.lock(() => L.nomeDefinir(p, pn, `Respondeu "${t.slice(0, 60)}"`)); }
  }
  return null;
};
// formato (v0.8): N;k | Carta | Cliente | Valor | Fim | 2º nome | 2º valor | Obs | Código | Estado | Idioma | Lance inicial | Nome no WhatsApp
// (as 8 primeiras continuam iguais; a aba "Leilões" lê todas)
L.linhasPlanilha = r => {
  const c = L.cfg(), fim = dmy(r.fim), limpa = s => String(s == null ? '' : s).replace(/[|\n]/g, '/').trim(), out = [];
  const extra = k => { const cd = c.cartas[k] || {}, o = L.opcoes(k) || []; return [L.partes(k)[1], cd.estado || 'NM', cd.idioma || 'PT', o.length ? num(o[0]) : '']; };
  for (const x of r.cartas) {
    const obs = [x.arremate && 'arremate', x.tirou && 'tirou o voto depois do arremate', x.empate && 'empate (levou quem votou primeiro)', x.mesmoMinuto && 'empate no mesmo minuto: conferir'].filter(Boolean).join('; ');
    out.push([`${r.n};${x.k}`, x.nome, L.clienteDe(x.comprador), num(x.v), fim, x.segundo ? L.clienteDe(x.segundo.nome) : '', x.segundo ? num(x.segundo.v) : '', obs, ...extra(x.k), quem(x.comprador), (c.cartas[x.k] || {}).dono || ''].map(limpa).join('|'));
  }
  for (const s of r.semLance) out.push([`${r.n};${s.k}`, s.nome, 'SEM LANCE', '', fim, '', '', '', ...extra(s.k), '', (c.cartas[s.k] || {}).dono || ''].map(limpa).join('|'));
  return out;
};
L.previa = () => { const r = L.resultado(); return { resultado: r, grupo: L.semMarcas(L.msgEncerramento(r)), pagamentos: r.compradores.filter(b => b.nome !== 'Você').map(b => L.msgPagamento(r, b)), planilha: r.teste ? '(teste: nada vai pra planilha)' : L.linhasPlanilha(r) }; };

// ---------- fechamento ----------
// cada etapa marca l.fech.* — se cair no meio, rodar de novo continua de onde parou sem repetir mensagens
L.nuncaAbriu = (c = L.cfg(), l = L.log()) => { const p = l.post || {}; return !!c.postar && l.n === c.n && !p.comecou && !p.ok; };
L.fecharCore = async () => {
  if (L.nuncaAbriu()) return 'esse leilão nunca abriu, não tem o que fechar'; // v3.53
  const c = L.cfg(), r = L.resultado();
  let l = L.log(); l.fech = l.fech || { pv: {} }; l.fech.pv = l.fech.pv || {}; l.fech.tentativas = (l.fech.tentativas || 0) + 1; l.resultado = r; L.save(l);
  const nota = [];
  if (!l.fech.grupo) {
    const m = L.msgEncerramento(r);
    try { await L.sendGroupM(m); l = L.log(); l.fech.grupo = now(); L.save(l); L.ev({ tipo: 'ENCERRAMENTO no grupo' }); nota.push('✅ Encerramento postado no grupo.'); }
    catch (e) { L.ev({ tipo: 'ERRO encerramento grupo', msg: String(e) }); nota.push('❌ Não consegui postar o encerramento no grupo (' + e + '). Rode __leilao.fechar() de novo.'); }
  }
  if (!r.teste && !l.fech.clientes) { // v3.29: arrematante vira cliente (antes da planilha, pra linha já ir com o nome novo)
    try { const nc = await L.cadastrarArrematantes(r); nota.push(...nc); l = L.log(); l.fech.clientes = now(); L.save(l); }
    catch (e) { L.ev({ tipo: 'ERRO cadastro de clientes', msg: String(e) }); nota.push('⚠️ Cadastro dos clientes novos falhou (' + e + ').'); l = L.log(); l.fech.clientes = 'erro'; L.save(l); }
  }
  const direto = c.pvDireto || (c.auto && L.auto().pvDireto), pagantes = r.compradores.filter(b => b.nome !== 'Você');
  // v0.5.4: envio direto só depois do "/envia N" do Gabriel (ele recebe antes a lista de quem arrematou o quê)
  if (direto && pagantes.length && !l.fech.pagAprovado) {
    if (!l.fech.pagPedido) {
      const ok = await L.pv(L.msgAprovarPagamentos(r));
      if (ok) { l = L.log(); l.fech.pagPedido = now(); l.fech.pagPedidoTs = Date.now(); L.save(l); nota.push(`⏸️ Mensagens de pagamento esperando seu /envia ${c.n}.`); }
      else nota.push('❌ Não consegui te mandar a lista de arrematantes pra aprovar (tento de novo).');
    }
  } else for (const b of r.compradores) {
    if (b.nome === 'Você' || L.log().fech.pv[b.nome]) continue;
    const m = L.msgPagamento(r, b);
    let ok = false, como = '';
    if (direto) { ok = await L.pvPara(b.nome, m); como = 'mandada no PV dele'; }
    if (!ok) { ok = await L.pv(`📝 Rascunho para *${b.nome}* (${brl(b.total)}) — copie e mande no PV dele:\n\n` + m); como = direto ? 'não achei o chat dele; rascunho no seu PV' : 'rascunho no seu PV'; }
    if (ok) { l = L.log(); l.fech.pv[b.nome] = como; L.save(l); }
    nota.push(`${ok ? '✅' : '❌'} ${b.nome} — ${brl(b.total)}: ${ok ? como : 'falhou (rode __leilao.fechar() de novo)'}`);
  }
  if (!l.fech.planilha) {
    if (r.teste) { l = L.log(); l.fech.planilha = 'teste'; L.save(l); nota.push('🧪 Leilão de teste: nada lançado na planilha.'); }
    else {
      let fila = []; try { fila = JSON.parse(localStorage.malori_leilao_fila || '[]'); } catch (e) {}
      const linhas = L.linhasPlanilha(r);
      linhas.forEach((txt, i) => fila.push({ ts: Date.now() + i, txt }));
      localStorage.malori_leilao_fila = JSON.stringify(fila);
      l = L.log(); l.fech.planilha = now(); L.save(l);
      nota.push(`📊 ${linhas.length} linha${linhas.length > 1 ? 's' : ''} na fila da planilha` + (localStorage.malori_leilao_form ? ' (o script de Status envia).' : ' — ⚠️ form da planilha não configurado (malori_leilao_form).'));
    }
  }
  l = L.log();
  const tudo = l.fech.grupo && l.fech.planilha && (r.compradores.every(b => b.nome === 'Você' || l.fech.pv[b.nome]) || (l.fech.pagPedido && !l.fech.pagAprovado));
  if (tudo && !l.fech.ok) { l.fech.ok = now(); L.save(l); L.registrarHist(r); }
  if (nota.length || r.alertas.length) await L.pv(`🤖 Fechamento do leilão #${c.n}${r.teste ? ' (TESTE)' : ''}\n` + [...r.alertas, ...nota].join('\n') + (tudo ? '\n\nFalta só: reabrir o grupo (manual).' : ''));
  return tudo ? 'fechado' : 'fechamento incompleto';
};
L.msgAprovarPagamentos = r => {
  const ls = [`🤖 Leilão #${r.n}${r.teste ? ' (TESTE)' : ''} encerrado. Quem arrematou o quê (ainda NÃO mandei nada pra eles):`, ''];
  for (const b of r.compradores.filter(b => b.nome !== 'Você')) {
    ls.push(`👤 *${b.nome}* — ${b.cartas.length} carta${b.cartas.length > 1 ? 's' : ''} · *${brl(b.total)}*`);
    for (const x of b.cartas) ls.push(`• Carta ${x.k} · ${x.nome} — ${brl(x.v)}${x.arremate ? ' ⚡' : ''}${x.tirou ? ' (tirou o voto depois do arremate)' : ''}${x.empate ? ' (empate: votou primeiro)' : ''}`);
    ls.push('');
  }
  if (r.semLance.length) ls.push('🃏 Sem lance: ' + r.semLance.map(s => `carta ${s.k}`).join(', '), '');
  ls.push(`✅ Pra eu mandar a mensagem de pagamento no PV de cada um, responde aqui: /envia ${r.n}`);
  return ls.join('\n');
};
// depois do /envia N: manda direto no PV de cada arrematante (se não achar o chat, rascunho no seu PV)
L.mandarPagamentos = async () => {
  const l0 = L.log(), r = l0.resultado || L.resultado(), nota = [];
  for (const b of r.compradores) {
    if (b.nome === 'Você' || (L.log().fech.pv || {})[b.nome]) continue;
    const m = L.msgPagamento(r, b);
    let ok = await L.pvPara(b.nome, m), como = 'mandada no PV dele';
    if (!ok) { ok = await L.pv(`📝 Rascunho para *${b.nome}* (${brl(b.total)}) — não achei o chat dele, copie e mande:\n\n` + m); como = 'não achei o chat dele; rascunho no seu PV'; }
    if (ok) { const l = L.log(); l.fech.pv[b.nome] = como; L.save(l); }
    nota.push(`${ok ? '✅' : '❌'} ${b.nome} — ${brl(b.total)}: ${ok ? como : 'falhou'}`);
  }
  await L.pv(`🤖 Pagamentos do leilão #${r.n}:\n` + nota.join('\n'));
  return 'pagamentos enviados';
};
// v0.8.1: se o comando não está na prévia (outra mensagem chegou depois), abre o seu chat e procura nas mensagens desde 'desde'
L.cmdNoChat = async (re, desde) => {
  const c = L.cfg(), nu = W.__nucleo;
  // v3.45: lê suas mensagens pelos módulos; pela tela só de 15 em 15 min (antes abria o seu chat a cada 2 min enquanto esperava resposta)
  if (nu && nu.selfChat && nu.selfChat()) {
    if (nu.selfMsgs((Date.now() - desde) / 60000 + 1).some(m => re.test(m.txt))) return true;
    if (Date.now() - (L.ultTelaCmd || 0) < 15 * 60000) return false; L.ultTelaCmd = Date.now(); }
  await L.closePanel();
  try {
    if (!await L.openChat('Gabriel Malanzuk', 'Gabriel Malanzuk') || !noSelfL()) return false;
    await sleep(1500); L.toBottom(); await sleep(600);
    return [...document.querySelectorAll('#main [role=row]')].slice(-40).some(r => { const t = [...r.querySelectorAll('span.selectable-text')].map(x => x.innerText).join(' ').trim(), tm = rowTime(r); return re.test(t) && (!tm || tm >= desde - 60000); });
  } catch (e) { return false; }
  finally { await L.openChat(c.grupo, c.gchk); }
};
L.achouEnvia = n => { const re = new RegExp(`^\\s*/envia\\s*#?${n}\\s*$`, 'i'); return L.previaSelf().some(t => re.test(t)); };
L.fechar = async () => {
  if (L.running) return 'vigia rodando agora, tente em alguns segundos';
  if (!await wait(() => !L.busyOthers(), 60000)) return 'outro script ocupado';
  if (Date.now() < new Date(L.cfg().fim).getTime()) return 'o leilão ainda não terminou';
  ms.busy = true; L.running = true;
  try { const l = L.log(); if (!l.encerrado) { l.encerrado = now(); L.save(l); } return await L.fecharCore(); }
  finally { await L.closePanel(); ms.busy = false; L.running = false; }
};

// ---------- ciclo ----------
// v0.2.2: durante o leilão a Caça Pokémon não aparece sozinha (empurra a próxima aparição pra 30 min depois do fim
// e trava a aparição por movimento). /spawnpkm do dono continua funcionando.
// v0.4: a trava começa 30 min antes do início (pra Caça não aparecer no meio da postagem).
L.bloqueiaCaca = () => {
  try {
    const c = L.cfg(), fim = new Date(c.fim).getTime(), ini = c.inicio ? new Date(c.inicio).getTime() - 30 * 60000 : 0, agora = Date.now();
    if (agora < ini || agora >= fim || L.log().encerrado) return false;
    const e = JSON.parse(localStorage.malori_caca_estado || 'null'); if (!e) return false;
    let mud = false;
    if (e.proximo < fim + 30 * 60000) { e.proximo = fim + 30 * 60000; mud = true; }
    if ((e.ultima || 0) < fim - 10 * 60000) { e.ultima = fim - 10 * 60000; mud = true; }
    if (mud) localStorage.malori_caca_estado = JSON.stringify(e);
    return true;
  } catch (x) { return false; }
};
L.busyOthers = () => ms.busy || W.__kdpkm?.on || (W.__caca?.on && !W.__caca.esperando);
// ---------- v0.16.0 (09/12/2026): lembrete de cobrança no PV ----------
// Lê a aba "Leilões" da planilha (publicada em CSV). Leilão = nº antes do ";" no "Item #"; fim = coluna Data.
// No último dia do prazo (fim + prazoDias, padrão 7), a partir das 10h, manda no seu PV quem ainda não está pago
// (Situação ≠ pago ou Falta > 0), por arrematante. 1x por leilão. Se o PC estava desligado no dia, manda até 3 dias depois ("venceu").
// Só lembra VOCÊ; não manda nada pra cliente. Comando: /cobranca no seu chat → lista agora tudo que está em aberto.
const CSV_LEILOES = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vT4gw0G6BFki1o1M77xIMkXc3N6-ozP2y1bYqkEdIqLe6c8aOUQSTtcZtdMYBrOJb09hJpekU9CgLpH/pub?gid=1108613220&single=true&output=csv';
const COB_KEY = 'malori_cobranca';
L.cobrancaDados = async () => {
  const txt = await gmText(CSV_LEILOES + '&t=' + Date.now());
  if (/<html/i.test(txt.slice(0, 300))) throw 'aba Leilões não está publicada em CSV';
  const rows = csvParse(txt), hi = rows.findIndex(r => chaveN(r[0]) === 'data' && r.some(x => chaveN(x) === 'arrematante'));
  if (hi < 0) throw 'aba Leilões com cabeçalho inesperado';
  const h = rows[hi].map(x => chaveN(String(x).split('\n')[0])), ix = n => h.indexOf(n);
  const iD = ix('data'), iI = ix('item'), iC = ix('carta'), iCod = ix('codigo'), iV = ix('valor arrematado'), iA = ix('arrematante'), iP = ix('pago'), iS = ix('situacao'), iF = ix('falta');
  const out = [];
  for (const r of rows.slice(hi + 1)) {
    const item = String(r[iI] || '').trim(), m = item.match(/^#?\s*(\d+)\s*;/), d = String(r[iD] || '').match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})/);
    if (!m || !d || !(r[iA] || '').trim()) continue;
    const ano = +d[3] < 100 ? 2000 + +d[3] : +d[3], fim = new Date(ano, +d[2] - 1, +d[1]).getTime();
    const sit = chaveN(r[iS] || ''), falta = iF < 0 ? null : dinheiro(r[iF]), valor = dinheiro(r[iV]) || 0, pago = dinheiro(r[iP]) || 0;
    const aberto = falta != null ? falta > 0.009 : (sit !== 'pago' && pago < valor - 0.009);
    out.push({ n: +m[1], item, fim, carta: [(r[iC] || '').trim(), (r[iCod] || '').trim()].filter(Boolean).join(' '), quem: (r[iA] || '').replace(/^~\s*/, '').trim(), valor, falta: falta != null ? falta : valor - pago, aberto });
  }
  return out;
};
L.cobrancaTexto = (linhas, titulo) => {
  const porQuem = {}; for (const x of linhas) (porQuem[x.quem] = porQuem[x.quem] || []).push(x);
  const total = linhas.reduce((s, x) => s + x.falta, 0);
  const ord = Object.entries(porQuem).sort((a, b) => b[1].reduce((s, x) => s + x.falta, 0) - a[1].reduce((s, x) => s + x.falta, 0));
  try { localStorage.malori_cobrar_lista = JSON.stringify({ nomes: ord.map(([q]) => q), ts: Date.now() }); } catch (e) {} // v3.12: ordem pro /cobrar N
  return [titulo, '', ...ord.map(([q, xs], i) =>
    `${i + 1}. *${q}* · falta ${brl(xs.reduce((s, x) => s + x.falta, 0))}\n   ` + xs.map(x => `${x.carta} (${brl(x.falta)})`).join(' · ')),
    '', `Total em aberto: *${brl(total)}* · ${Object.keys(porQuem).length} pessoa${Object.keys(porQuem).length === 1 ? '' : 's'}.`,
    'Quando pagarem, marca o valor na coluna J (Pago) da aba Leilões.',
    `💬 Pra eu montar a mensagem de cobrança: /cobrar 1 (o número da lista) ou /cobrar nome · /cobrar todos. Você confere a prévia e libera com /cobrar ok.`].join('\n');
};
// ---------- v3.12 (14/12/2026): /cobrar → mensagem de cobrança pro cliente, com prévia no seu PV ----------
// /cobrar · lista numerada de quem está em aberto (igual /cobranca)
// /cobrar 2 · /cobrar mario · /cobrar todos → monta a mensagem (só o que ainda falta, de todos os leilões dele) e manda a PRÉVIA no seu PV
// /cobrar ok → manda no privado do cliente (número da aba Clientes; se não tiver, pelo grupo) + a chave Pix numa mensagem separada
// /cobrar cancela → descarta a prévia. Nada vai pro cliente sem o seu /cobrar ok.
const COBRAR_ENV = 'malori_cobrar_env';
L.msgCobrar = (quem, xs) => {
  const dias = L.cfg().prazoDias || 7, hoje0 = new Date(); hoje0.setHours(0, 0, 0, 0);
  const Pn = primeiroNome(quem), porN = {}; for (const x of xs) (porN[x.n] = porN[x.n] || []).push(x);
  const ns = Object.keys(porN).sort((a, b) => a - b), total = Math.round(xs.reduce((s, x) => s + x.falta, 0) * 100) / 100;
  const ls = [`Oi${Pn ? ', ' + Pn : ''}! Tudo bem? 😊`, `Passando pra lembrar do pagamento ${ns.length > 1 ? 'dos leilões' : 'do leilão'} da malori TCG:`];
  for (const n of ns) {
    const ys = porN[n], prazo = new Date(Math.max(...ys.map(x => x.fim)) + dias * 864e5); prazo.setHours(0, 0, 0, 0);
    const at = Math.round((hoje0 - prazo) / 864e5);
    ls.push('', `🔨 *Leilão #${n}* · ${at > 0 ? 'o prazo venceu em ' + dm(prazo.getTime()) : at === 0 ? 'o prazo termina HOJE (' + dm(prazo.getTime()) + ')' : 'prazo até ' + dm(prazo.getTime())}`);
    for (const x of ys) ls.push(`🃏 ${x.carta} · ${brl(x.falta)}${x.falta < x.valor - 0.009 ? ' (falta)' : ''}`);
  }
  ls.push('', `*Total: ${brl(total)}*`, '', '• *Pix (CNPJ):* a chave vai na mensagem de baixo, sozinha, pra copiar fácil 👇', '• Ou cartão parcelado, com a taxa por sua conta. É só pedir o link.', 'Manda o comprovante aqui depois de pagar 🙏', '',
    '📦 Depois de pago, eu envio (me passa o CEP pro frete) ou deixo guardado na sua *sacolinha* pra mandar junto com outras compras.', '',
    'Qualquer coisa, é só chamar. Obrigado! 🙏', '', '🤖 _Mensagem automática da malori TCG_');
  return ls.join('\n');
};
// manda no privado: 1º pelo número da aba Clientes; se não tiver número, pelo grupo do leilão (nome no WhatsApp, sem o "~")
L.cobrarEnviar = async (quem, txt) => {
  const H = U.__hidetag, nome = String(quem).replace(/^~\s*/, '').trim();
  let zap = ''; try { const cs = L.sfAchar(await L.sfClientes(), nome).filter(c => c.zap); if (cs.length === 1) zap = cs[0].zap; } catch (e) {}
  if (zap && H && H.pvNumero && H.ok()) { let foi = false; try { await H.pvNumero(zap, txt); foi = true; } catch (e) { L.ev({ tipo: 'cobrar: PV pelo número falhou', quem, msg: String(e) }); }
    if (foi) return 'no PV (' + zap + ')' + (await mandaPix(quem, () => H.pvNumero(zap, PIX)) ? '' : ', sem a chave Pix'); }
  return (await L.pvPara(nome, txt)) ? 'no PV (pelo grupo)' : '';
};
L.cobrarComando = async arg => {
  const a = String(arg || '').trim();
  if (/^(cancela|cancelar)$/i.test(a)) { delete localStorage[COBRAR_ENV]; await L.pv('🤖 Cobrança: prévia descartada, não mandei nada.'); return 'cobrar: cancelado'; }
  if (/^ok$/i.test(a)) {
    const pe = jL(COBRAR_ENV, null);
    if (!pe || Date.now() - pe.ts > 6 * 3600e3) { await L.pv('🤖 Cobrança: não tem prévia esperando (manda /cobrar nome).'); return 'cobrar: nada'; }
    delete localStorage[COBRAR_ENV]; const nota = [];
    for (const m of pe.lista) { let como = ''; try { como = await L.cobrarEnviar(m.quem, m.txt); } catch (e) { como = ''; }
      L.ev({ tipo: 'COBRANÇA enviada', quem: m.quem, como });
      nota.push(como ? `✅ ${m.quem} · ${brl(m.total)} · mandei ${como}` : `❌ ${m.quem} · não achei o chat dele. Copie a prévia e mande você.`); }
    await L.pv('🤖 Cobrança:\n' + nota.join('\n')); return 'cobrar: enviado';
  }
  let ls; try { ls = (await L.cobrancaDados()).filter(x => x.aberto); } catch (e) { await L.pv('🤖 Cobrança: não consegui ler a planilha (' + e + ').'); return 'cobrar: erro'; }
  if (!ls.length) { await L.pv('🤖 Cobrança: nenhum arremate em aberto na aba Leilões. ✅'); return 'cobrar: nada'; }
  if (!a) { await L.pv(L.cobrancaTexto(ls, '🤖 *Leilões · em aberto agora*')); return 'cobrar: lista'; }
  const nomes = [...new Set(ls.map(x => x.quem))]; let alvo = [];
  if (/^todos$/i.test(a)) alvo = nomes;
  else if (/^\d+$/.test(a)) { const ord = (jL('malori_cobrar_lista', {}).nomes) || []; const q = ord[+a - 1]; if (q && nomes.includes(q)) alvo = [q]; else { await L.pv(`🤖 Cobrança: o nº ${a} não está na lista de agora. Manda /cobrar pra ver a lista atualizada.`); return 'cobrar: nº inválido'; } }
  else { const k = semAc(a).replace(/~/g, '').trim(); alvo = nomes.filter(q => semAc(q).replace(/~/g, '').trim() === k); if (!alvo.length) alvo = nomes.filter(q => semAc(q).includes(k));
    if (alvo.length > 1) { await L.pv(`🤖 Cobrança: "${a}" bate com ${alvo.join(', ')}. Manda o nome inteiro ou o número da lista (/cobrar).`); return 'cobrar: ambíguo'; }
    if (!alvo.length) { await L.pv(`🤖 Cobrança: "${a}" não tem nada em aberto na aba Leilões. Manda /cobrar pra ver a lista.`); return 'cobrar: não achei'; } }
  const lista = alvo.map(q => { const xs = ls.filter(x => x.quem === q); return { quem: q, total: Math.round(xs.reduce((s, x) => s + x.falta, 0) * 100) / 100, txt: L.msgCobrar(q, xs) }; });
  localStorage[COBRAR_ENV] = JSON.stringify({ lista, ts: Date.now() });
  const prev = lista.map(m => `👤 *${m.quem}* · ${brl(m.total)}\n\n${m.txt}`).join('\n\n———\n\n');
  await L.pv(`🤖 *Prévia da cobrança* (${lista.length} mensage${lista.length > 1 ? 'ns' : 'm'}, cada uma + a chave Pix numa mensagem separada):\n\n${prev}\n\nPra mandar: /cobrar ok · pra descartar: /cobrar cancela`);
  return 'cobrar: prévia';
};
// ===== v0.18.0 (10/12/2026): ETIQUETA na SuperFrete (API oficial) =====
// /etiqueta token → abre uma caixinha pra colar o token (fica só neste navegador, nunca no GitHub).
// /etiqueta <cliente> <valor> [pac|sedex|mini] → lê nome/endereço/CEP/CPF na aba Clientes (com o seu login do Google, sem publicar a aba),
//   cota, e cria a etiqueta NO CARRINHO da SuperFrete com declaração de conteúdo (cartas, 1, valor). NÃO paga: você paga no site.
//   Depois de paga, eu mando no seu PV o rastreio e o link do PDF.
// /etiqueta caixa 2x11x16 0.1 → muda a caixa padrão (altura x largura x comprimento em cm, peso em kg).
const SF_API = 'https://api.superfrete.com/api/v0', SF_UA = 'maloriTCG-WhatsApp/1.0';
const SF_SHEET = 'https://docs.google.com/spreadsheets/d/1Ryr9-9qtVfedK3_iVlz11IJLfQyBdJWlHYa-YsyZq0E/export?format=csv&gid=248692430';
const SF_FROM = { name: 'Gabriel Malanzuk Oristanio', address: 'Rua Heitor Peixoto', number: '303', district: 'Cambuci', city: 'São Paulo', state_abbr: 'SP', postal_code: '01543000' };
const SF_SERV = { pac: 1, sedex: 2, mini: 17, minienvios: 17, minienvio: 17 }, SF_CORREIOS = '1,2,17', SF_OUTRAS = /\b(loggi|jadlog|j ?& ?t|jt express|total ?express|azul ?cargo|buslog|latam ?cargo|transportadora|pegaki)\b/i, SF_NOME = { 1: 'PAC', 2: 'SEDEX', 17: 'Mini Envios', 3: 'Jadlog', 31: 'Loggi', 33: 'J&T' };
// v0.18.1: caixas com nome (/etiqueta caixa lacrado 10x15x20 0.5) e caixa na hora (/etiqueta fulano 300 10x15x20 0.5 ou /etiqueta fulano 300 lacrado)
L.sfCaixas = () => { try { return JSON.parse(localStorage.malori_sf_caixas || '{}'); } catch (e) { return {}; } };
const SF_DIM = /(\d+(?:[.,]\d+)?)\s*x\s*(\d+(?:[.,]\d+)?)\s*x\s*(\d+(?:[.,]\d+)?)\s+(\d+(?:[.,]\d+)?)\s*(kg|g)?/i;
const sfDim = m => { const n = x => parseFloat(String(x).replace(',', '.')); let w = n(m[4]); if (/^g$/i.test(m[5] || '') || w > 30) w = w / 1000; return { height: n(m[1]), width: n(m[2]), length: n(m[3]), weight: w }; };
L.sfCaixa = () => { try { return JSON.parse(localStorage.malori_sf_caixa || 'null') || { height: 2, width: 11, length: 16, weight: 0.1 }; } catch (e) { return { height: 2, width: 11, length: 16, weight: 0.1 }; } };
L.sf = (met, path, body) => new Promise((res, rej) => {
  const tk = localStorage.malori_sf_token; if (!tk) return rej('sem token (manda /etiqueta token)');
  GM_xmlhttpRequest({ method: met, url: SF_API + path, timeout: 30000, data: body ? JSON.stringify(body) : undefined,
    headers: { Authorization: 'Bearer ' + tk, 'User-Agent': SF_UA, 'Content-Type': 'application/json', Accept: 'application/json' },
    onload: r => { let j = null; try { j = JSON.parse(r.responseText); } catch (e) {} r.status >= 200 && r.status < 300 ? res(j) : rej('SuperFrete ' + r.status + ': ' + String((j && (j.message || j.error || JSON.stringify(j.errors || ''))) || r.responseText || '').slice(0, 200)); },
    onerror: () => rej('rede'), ontimeout: () => rej('timeout') }); });
const semAc = t => String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim();
L.sfClientes = async () => {
  const t = await gmText(SF_SHEET + '&t=' + Date.now());
  if (/^\s*<!DOCTYPE|<html/i.test(t)) throw 'o Google pediu login (abre a planilha neste Chrome logado na sua conta e tenta de novo)';
  const rows = csvParse(t), hi = rows.findIndex(r => semAc(r[0]) === 'cliente'); if (hi < 0) throw 'não achei o cabeçalho da aba Clientes';
  return rows.slice(hi + 1).filter(r => r[0]).map(r => ({ apelido: r[0], zap: r[1], nome: r[4], end: r[5], cid: r[6], cep: r[7], cpf: r[8], obs: r[9] }));
};
L.sfAchar = (cs, q) => { const k = semAc(q); const ex = cs.filter(c => semAc(c.apelido) === k || semAc(c.nome) === k); if (ex.length) return ex;
  return cs.filter(c => semAc(c.apelido).includes(k) || semAc(c.nome).includes(k)); };
L.sfDestino = c => {
  const fal = []; if (!c.nome) fal.push('nome completo'); if (!c.end) fal.push('endereço'); if (!c.cid) fal.push('cidade/UF'); if (!c.cep) fal.push('CEP'); if (!c.cpf) fal.push('CPF');
  if (fal.length) throw `${c.apelido}: falta ${fal.join(', ')} na aba Clientes`;
  const p = String(c.end).split(',').map(x => x.trim()).filter(Boolean), [cid, uf] = String(c.cid).split('/').map(x => x.trim());
  let address = p[0], number = '', resto = p.slice(1);
  if (resto.length && /^(\d+[a-z]?|s\/?n)$/i.test(resto[0])) { number = resto[0]; resto = resto.slice(1); }
  const district = resto.length ? resto[resto.length - 1] : 'Centro', complement = resto.slice(0, -1).join(', ');
  if (!uf || uf.length !== 2) throw `${c.apelido}: Cidade/UF tem que ser tipo "Nova Iguaçu/RJ" (está "${c.cid}")`;
  return { name: c.nome, address, number, complement: complement || undefined, district, city: cid, state_abbr: uf.toUpperCase(), postal_code: String(c.cep).replace(/\D/g, ''), document: String(c.cpf).replace(/\D/g, '') };
};
const sfBrl = v => 'R$ ' + Number(v || 0).toFixed(2).replace('.', ',');
L.sfPend = () => { try { return JSON.parse(localStorage.malori_sf_pend || '[]'); } catch (e) { return []; } };
L.sfSetPend = a => { localStorage.malori_sf_pend = JSON.stringify(a.slice(-40)); };
// v3.31: rastreio da etiqueta vai pra planilha (aba Dados do script, linha "Rastreio;cliente|código|serviço|preço"); a mesa de separação lê e põe no card + aba Vendas (uma vez por etiqueta)
L.sfRastreioPlanilha = e => { if (!e || !e.rastreio || e.planilha === e.rastreio) return; L.filaPlanilha(`Rastreio;${e.cli}|${e.rastreio}|${e.serv || ''}|${e.preco || ''}`); e.planilha = e.rastreio; };
// v2.98: cotação rápida pra resposta automática de envio (por enquanto só vai pro seu PV, não pro cliente)
L.sfCotarTexto = async (cep, quem, tit, opt = {}) => {
  // v3.03: uma mensagem só pro cliente (guardado + endereço salvo + opções de frete); caixa de lacrado se tiver lacrado na sacolinha; total da sacolinha já calculado
  const d = String(cep || '').replace(/\D/g, ''); if (d.length !== 8) return null; if (!localStorage.malori_sf_token) return '💰 Frete: sem token da SuperFrete (manda /etiqueta token).';
  let sac = null; if (quem) try { sac = await L.sfSacolinhaTotal(quem); } catch (e) { L.ev({ tipo: 'sacolinha: erro', msg: String(e) }); }
  const cxs = L.sfCaixas(), temLac = !!(sac && sac.lacrados > 0), cxNome = opt.cx ? opt.cxNome : (temLac && cxs.lacrado ? 'lacrado' : ''), cx = opt.cx || (cxNome ? cxs.lacrado : L.sfCaixa());
  try { const cot = await L.sf('POST', '/calculator', { from: { postal_code: SF_FROM.postal_code }, to: { postal_code: d }, services: SF_CORREIOS, package: cx, options: { insurance_value: null, receipt: false, own_hand: false } });
    const ops = (Array.isArray(cot) ? cot : []).filter(o => !o.error && o.price).sort((a, b) => a.price - b.price);
    if (!ops.length) return `💰 Frete pra ${quem || 'o cliente'} (CEP ${d.slice(0, 5)}-${d.slice(5)}): a SuperFrete não deu nenhuma opção.`;
    const linhas = ops.map(o => `• ${SF_NOME[o.id] || o.name}: ${sfBrl(o.price)} · ${o.delivery_time || (o.delivery_range && o.delivery_range.max) || '?'} dias úteis`);
    const cab = [`💰 *Frete pra ${quem || 'o cliente'}* · CEP ${d.slice(0, 5)}-${d.slice(5)}`,
      `📦 Caixa: ${cxNome || 'cartas'} ${cx.height}x${cx.width}x${cx.length} cm, ${cx.weight} kg` + (temLac && !cxNome && !opt.cx ? ' ⚠️ tem lacrado na sacolinha e você não salvou caixa "lacrado" (/etiqueta caixa lacrado AxLxC peso): o valor real vai ser maior' : ''),
      sac ? `🛍️ Sacolinha: ${sac.total > 0 ? sfBrl(sac.total) + ' (vai na declaração)' : 'nada achado nas abas'}` : '🛍️ Sacolinha: não consegui ler a planilha'];
    if (!tit && !opt.zap) return [...cab, ...linhas].join('\n');
    const Pn = sfPrimeiro(quem), itens = (opt.guardado && opt.guardado.length ? opt.guardado : (sac ? sac.itens : [])).slice(0, 12);
    const txt = ['🤖 _Mensagem automática da malori TCG_', '', `Oi${Pn ? ', ' + Pn : ''}! Bora enviar 📦`,
      ...(itens.length ? ['', '🛍️ *Vai no pacote:*', ...itens.map(x => '• ' + x)] : []),
      ...(opt.end ? ['', '📍 *Endereço:*', String(opt.end).trim()] : []),
      '', '🚚 *Frete:*', ...linhas, '', opt.end ? 'Me responde com o serviço que você prefere (e me avisa se o endereço mudou) que eu já gero a etiqueta 🙏' : 'Me responde com o serviço que você prefere que eu já gero a etiqueta 🙏'].join('\n');
    localStorage.malori_sf_env = JSON.stringify({ cli: quem || tit, tit, zap: opt.zap || '', txt, cod: '', pix: false, cot: ops.map(o => ({ id: o.id, p: o.price })), cx: opt.cxArg || cxNome, ts: Date.now() });
    return [...cab, '', '*Prévia pro cliente:*', txt.replace('🤖 _Mensagem automática da malori TCG_\n\n', ''), '', 'Pra mandar pro cliente: /frete mandar'].join('\n');
  } catch (e) { return '💰 Frete: não consegui cotar (' + e + ').'; } };
const sfPrimeiro = q => { const w = String(q || '').trim().split(/\s+/)[0] || ''; return /^[a-zà-ú]+$/i.test(w) ? w.charAt(0).toUpperCase() + w.slice(1).toLowerCase() : ''; };
// v3.01: valor da declaração = soma do que está na SACOLINHA do cliente (aba Vendas sem a linha "frete" + aba Vendas Cartas), lido com o seu login do Google
const SF_BASE = 'https://docs.google.com/spreadsheets/d/1Ryr9-9qtVfedK3_iVlz11IJLfQyBdJWlHYa-YsyZq0E/export?format=csv&gid=';
// v3.75: uma aba da planilha da loja em linhas, pras outras partes do script
L.lerAba = async gid => { const t = await gmText(SF_BASE + gid); if (/^\s*<!DOCTYPE|<html/i.test(t)) throw 'o Google pediu login (abre a planilha neste Chrome)'; return csvParse(t); };
const sfNum = v => { const t = String(v || '').replace(/[^\d,.-]/g, ''); return parseFloat(t.replace(/\./g, '').replace(',', '.')) || 0; };
// v3.58: guarda o resultado por 60 s (o menu lê ao abrir e o "Mandar o que está guardado" lê de novo segundos depois;
// a 2ª leitura seguida às vezes volta vazia/bloqueada pelo Google). force=true ignora a memória.
L.sfSacMemo = {};
L.sfSacolinhaTotal = async (apelido, force) => {
  const mk = semAc(apelido), mm = L.sfSacMemo[mk]; if (!force && mm && Date.now() - mm.ts < 60000) return mm.v;
  const v = await L.sfSacolinhaTotal0(apelido); if (!v.resErro) L.sfSacMemo[mk] = { ts: Date.now(), v }; return v; };
L.sfSacolinhaTotal0 = async apelido => {
  const k = semAc(apelido).replace(/~/g, '').trim(), out = { total: 0, itens: [], lacrados: 0, falta: 0 }, RX = /^(sacolinha|separad[oa]|separar|embalad[oa])$/;
  const ler = async (gid, hdr) => { const t = await gmText(SF_BASE + gid + '&t=' + Date.now()); if (/^\s*<!DOCTYPE|<html/i.test(t)) throw 'o Google pediu login'; const rows = csvParse(t), hi = rows.findIndex(hdr); if (hi < 0) throw 'a planilha voltou incompleta'; return rows.slice(hi + 1); };
  const hData = r => /^data/.test(semAc(r[0])) && /cliente/.test(semAc(r[1]));
  for (const r of await ler(614636644, hData)) { if (semAc(r[1]) !== k || !RX.test(semAc(r[9])) || /^frete$/.test(semAc(r[3])) || !r[3]) continue; const v = sfNum(r[12]), np = semAc(r[7]) !== 'pago'; out.total += v; out.lacrados++; if (np) out.falta += v; out.itens.push(`${r[4] || 1}x ${r[3]}` + (np ? ' (falta pagar)' : '')); }
  let cli = '', ent = '', pag = ''; for (const r of await ler(1206548691, hData)) { if (r[1]) { cli = r[1]; ent = r[9]; pag = r[7]; } if (!r[3] || semAc(cli) !== k || !RX.test(semAc(ent))) continue; const v = sfNum(r[10]), np = semAc(pag) !== 'pago'; out.total += v; if (np) out.falta += v; out.itens.push('1x ' + r[3] + (np ? ' (falta pagar)' : '')); }
  for (const r of await ler(1108613220, r => /^data/.test(semAc(r[0])) && /item/.test(semAc(r[1])))) { if (!r[2] || semAc(r[8]).replace(/~/g, '').trim() !== k) continue; const e = semAc(r[10]); if (e && !RX.test(e)) continue; out.total += sfNum(r[7]); const fl = semAc(r[12]) === 'pago' ? 0 : (r[13] !== undefined && r[13] !== '' ? sfNum(r[13]) : sfNum(r[7])); out.falta += fl; out.itens.push('1x ' + r[2] + ' (leilão' + (fl > 0 ? ', falta pagar' : '') + ')'); }
  // v3.23: reservas (aba Reservas, status "reservado") — só pra lista do /guardado; não entram no total da declaração
  out.reservas = []; out.totalRes = 0;
  try { for (const r of await ler(777300, hData)) { const nome = semAc(String(r[1] || '').replace(/\(.*?\)/g, '')).replace(/~/g, '').trim();
      if (!r[4] && !r[3] || nome !== k || semAc(r[7]) !== 'reservado') continue; const q = parseInt(r[5], 10) || 1;
      out.totalRes += sfNum(r[6]) * q; out.reservas.push(`${q}x ${r[4] || r[3]} (reservado, falta pagar)`); } } catch (e) { out.resErro = String(e); L.ev({ tipo: 'reservas: erro', msg: out.resErro }); }
  out.totalRes = Math.round(out.totalRes * 100) / 100;
  out.falta = Math.round(out.falta * 100) / 100; out.total = Math.round(out.total * 100) / 100; return out; };
// ---------- v3.12: /frete e /etiqueta (sintaxe nova, só Correios) ----------
L.sfAjuda = () => ['🤖 *Frete e etiqueta* (só Correios: mini, pac, sedex)', '',
  '*Cotar*', '• /frete fulano · cota pro endereço dele (caixa e valor da sacolinha automáticos)', '• /frete 01310100 · cota só pelo CEP', '• /frete 01310100 50x30x10 1kg · com outra caixa (peso em kg ou g; vale com fulano também)', '• /frete fulano lacrado · usa uma caixa salva', '• /frete mandar · manda essa cotação pro cliente escolher', '',
  '*Fazer a etiqueta* (fica no carrinho da SuperFrete pra você pagar)', '• /etiqueta fulano · a mais barata, valor da declaração = sacolinha dele', '• /etiqueta fulano sedex · escolhe: mini, pac ou sedex', '• /etiqueta fulano sedex 150 · com o valor da declaração na mão', '• /etiqueta fulano lacrado · usa a caixa salva com esse nome', '• /etiqueta 01310100 25x40x8 0.6kg sedex · cliente novo: eu peço os dados aqui, cadastro na planilha e faço a etiqueta', '',
  '*Avisar o cliente*', '• /etiqueta mandar fulano · manda o rastreio (ou "etiqueta pronta" se ainda não postou)', '• /etiqueta mandar fulano cobrar · junto com o valor do frete + Pix separado (ou cobrar 25 pra outro valor)', '• sem o nome vale a última etiqueta', '',
  '*Ajustes*', `• /etiqueta caixa 2x11x16 0.1 · caixa padrão das cartas (agora ${(c => c.height + 'x' + c.width + 'x' + c.length + ' ' + c.weight + 'kg')(L.sfCaixa())})`, '• /etiqueta caixa lacrado 10x15x20 0.5 · caixa com nome (lacrado é usada sozinha quando tem lacrado na sacolinha)', '• /etiqueta token · cola o token da SuperFrete'].join('\n');
L.sfMandarCore = async () => {
  let pe = null; try { pe = JSON.parse(localStorage.malori_sf_env || 'null'); } catch (x) {}
  if (!pe || Date.now() - pe.ts > 6 * 3600e3) { await L.pv('🤖 Não tem nada esperando pra mandar. Primeiro: /frete fulano (cotação) ou /etiqueta mandar fulano.'); return 'etiqueta: nada'; }
  try { const H = W.__hidetag; if (!H || !H.pvNumero) throw 'o envio pelo WhatsApp não está pronto (recarrega a página)';
    const envia = t => pe.tit ? H.pvTitulo(pe.tit, t) : H.pvNumero(pe.zap, t), num = await envia(pe.txt); if (pe.pix) { await sleep(1200); await envia(PIX); }
    let tit = pe.tit; if (!tit && H.ultChat && H.ultChat.titulo && Date.now() - H.ultChat.ts < 60000) tit = H.ultChat.titulo; // v3.17: a conversa em que acabou de mandar
    if (!tit && pe.zap) { try { const d = String(pe.zap).replace(/\D/g, '').slice(-8), ch = (window.require || require)('WAWebCollections').Chat.getModelsArray().find(x => x.id && x.id.server !== 'g.us' && String(x.id.user || '').endsWith(d)); tit = ch && String(ch.formattedTitle || '').trim(); } catch (x) {} }
    if (tit && pe.cot) { const ag = JSON.parse(localStorage.malori_sf_escolha || '{}'); ag[tit] = { cli: pe.cli, cot: pe.cot, cx: pe.cx || '', ts: Date.now() }; localStorage.malori_sf_escolha = JSON.stringify(ag); }
    delete localStorage.malori_sf_env;
    const pend = L.sfPend(), e = [...pend].reverse().find(x => semAc(x.cli) === semAc(pe.cli)); if (e && !pe.cot) { e.avisado = Date.now(); L.sfSetPend(pend); }
    L.ev({ tipo: pe.cot ? 'FRETE: cotação enviada' : 'ETIQUETA: cliente avisado', cli: pe.cli, cod: pe.cod });
    await L.pv(`🤖 Mandei ${pe.cot ? 'a cotação de frete' : 'o aviso da etiqueta' + (pe.pix ? ' (com o valor + Pix)' : '')} pro ${pe.cli} (${num || pe.zap || pe.tit}) ✅` + (pe.cot && !tit ? '\n⚠️ Não achei a conversa dele na lista, então não vou perceber sozinho quando ele escolher o serviço.' : '')); return 'etiqueta: enviado'; }
  catch (x) { await L.pv('🤖 Não consegui mandar pro ' + pe.cli + ' (' + x + ').'); return 'etiqueta: erro envio'; } };
L.sfFrete = async arg => {
  if (!arg || /^(ajuda|help)$/i.test(arg)) return L.lock(() => L.pv(L.sfAjuda()));
  if (/^(mandar|ok|enviar)$/i.test(arg)) return L.lock(() => L.sfMandarCore());
  if (SF_OUTRAS.test(arg)) return L.lock(() => L.pv('🤖 Frete: a gente só trabalha com Correios (Mini Envios, PAC, SEDEX).'));
  return L.lock(async () => {
    try { if (!localStorage.malori_sf_token) throw 'falta o token: manda /etiqueta token';
      // v3.24: caixa no fim do comando (50x30x10 1kg · 30x20x10 500g · 50x30x10 sem peso = 1 kg) ou nome de caixa salva
      let ox = {}, x = arg.match(/\s+(\d+(?:[.,]\d+)?)\s*x\s*(\d+(?:[.,]\d+)?)\s*x\s*(\d+(?:[.,]\d+)?)(?:\s*cm)?(?:\s+(\d+(?:[.,]\d+)?)\s*(kg|g)?)?\s*$/i);
      if (x) { const cx = sfDim([x[0], x[1], x[2], x[3], x[4] || '1', x[5]]); if (!(cx.height > 0 && cx.width > 0 && cx.length > 0 && cx.weight > 0)) throw 'medida inválida (use tipo 50x30x10 1kg)';
        if (cx.weight > 30 || Math.max(cx.height, cx.width, cx.length) > 100 || cx.height + cx.width + cx.length > 200) throw `caixa ${cx.height}x${cx.width}x${cx.length} cm, ${cx.weight} kg passa do limite dos Correios (até 30 kg, 100 cm num lado, 200 cm somando os 3)`;
        ox = { cx, cxNome: 'na hora', cxArg: `${cx.height}x${cx.width}x${cx.length} ${cx.weight}` }; arg = arg.slice(0, x.index).trim(); }
      else { const w = arg.match(/\s+([a-zà-ú]+)\s*$/i), cs = L.sfCaixas(), t = w && w[1].toLowerCase(); if (t && cs[t]) { ox = { cx: cs[t], cxNome: t, cxArg: t }; arg = arg.slice(0, w.index).trim(); } }
      if (!arg) throw 'faltou o cliente ou o CEP (ex.: /frete 01310100 50x30x10 1kg)';
      const cep = arg.replace(/\D/g, ''); if (/^\d{5}-?\d{3}$/.test(arg.trim())) { const t = await L.sfCotarTexto(cep, '', null, ox); await L.pv(t || '🤖 Frete: CEP inválido.'); return 'frete: cep'; }
      const cs = L.sfAchar(await L.sfClientes(), arg);
      if (!cs.length) throw `não achei "${arg}" na aba Clientes (pra cotar só pelo CEP: /frete 01310100)`;
      if (cs.length > 1) throw `"${arg}" bate com ${cs.length} clientes: ${cs.slice(0, 6).map(c => c.apelido).join(', ')}.`;
      const c = cs[0], d = String(c.cep || '').replace(/\D/g, ''); if (d.length !== 8) throw `${c.apelido} está sem CEP na aba Clientes`;
      const zap = String(c.zap || '').replace(/\D/g, '') ? c.zap : '', end = [c.end, c.cid, c.cep ? 'CEP ' + c.cep : ''].filter(Boolean).join(' · ');
      const t = await L.sfCotarTexto(d, c.apelido, null, zap ? { zap, end, ...ox } : ox);
      await L.pv(t + (zap ? '' : '\n\n(sem WhatsApp na aba Clientes: não dá pra mandar pra ele daqui)')); return 'frete: cotado';
    } catch (e) { await L.pv('🤖 Frete: ' + e); return 'frete: erro'; } }); };
// ---------- v3.35: /etiqueta de quem não está na aba Clientes (ou está com dado faltando) → pede os dados no seu PV, você responde ali mesmo ----------
// Pedido em aberto: localStorage.malori_sf_novo (some quando a etiqueta sai, no "cancela" ou depois de 6 h). Lê só o que VOCÊ escrever no seu chat depois do pedido.
const SF_NOVO = 'malori_sf_novo', soD = s => String(s || '').replace(/\D/g, '');
const cpfVale = c => { const d = soD(c); if (d.length !== 11 || /^(\d)\1+$/.test(d)) return false; const dv = n => { let s = 0; for (let i = 0; i < n; i++) s += +d[i] * (n + 1 - i); return (s * 10 % 11) % 10; }; return dv(9) === +d[9] && dv(10) === +d[10]; };
const foneVale = d => { d = soD(d); if (d.length >= 12 && d.startsWith('55')) d = d.slice(2); return /^[1-9][1-9](9\d{8}|[2-5]\d{7})$/.test(d) ? d : ''; };
// v3.36: no máximo 8 s — na 1ª vez o Tampermonkey abre uma aba pedindo permissão pro site e o pedido fica pendurado até alguém clicar
L.sfViaCep = async cep => { const d = soD(cep); if (d.length !== 8) return null; try { const j = JSON.parse(await Promise.race([gmText(`https://viacep.com.br/ws/${d}/json/`), new Promise((_, rej) => setTimeout(() => rej('sem resposta'), 8000))])); return j.erro ? { erro: true } : { rua: j.logradouro || '', bairro: j.bairro || '', cid: j.localidade || '', uf: j.uf || '' }; } catch (e) { L.ev({ tipo: 'viacep falhou', msg: String(e) }); return null; } };
const SF_CIDUF = /^[^\d,]{2,40}?[\s\/,-]+(ac|al|ap|am|ba|ce|df|es|go|ma|mt|ms|mg|pa|pb|pr|pe|pi|rj|rn|rs|ro|rr|sc|sp|se|to)$/i; // v3.39: "Santo André sp" é cidade, não nome
const SF_COMPL = /\b(apto?|ap|apartamento|bloco|bl|casa|fundos|torre|sala|loja|conjunto|cj|lote|andar|cobertura|sobrado)\b/i;
const SF_RUA = /^\s*(rua|r\.|avenida|av\.?|travessa|tv\.?|estrada|estr\.?|alameda|al\.|rodovia|rod\.?|pra[cç]a|p[cç]a\.?|largo|viela|quadra|servid[aã]o)\s/i;
const sfNumCompl = t => { const m = String(t).trim().match(/^(?:n[º°o.]*\s*|n[uú]mero:?\s*)?(\d{1,6}[a-z]?|s\/?n)(?![\d])[\s,;-]*(.*)$/i); return m ? { num: m[1], compl: m[2].replace(/[\s,;-]+$/, '') } : null; };
// lê os dados de uma mensagem (com ou sem rótulo, em qualquer ordem) e junta em g; devolve os avisos
L.sfLerDados = (g, texto) => {
  const av = []; let bairroOk = false;
  const setCpf = v => { if (cpfVale(v)) g.cpf = soD(v).replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4'); else av.push('esse CPF não fecha, confere os números'); };
  const setCep = v => { const d = soD(v); if (d.length !== 8) return av.push('o CEP tem que ter 8 números'); const f = d.slice(0, 5) + '-' + d.slice(5); if (f !== g.cep) { g.cep = f; delete g.via; } };
  const setZap = v => { const d = foneVale(v); if (d) g.zap = '55' + d; else av.push('não entendi o WhatsApp (manda com DDD)'); };
  const setVal = v => { let t = String(v).replace(/[^\d.,]/g, ''); if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.'); else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, ''); const n = parseFloat(t); if (n > 0) g.valor = n; else av.push('não entendi o valor'); };
  const setCid = v => { const m = String(v).trim().match(/^(.+?)\s*[\/,-]\s*([a-z]{2})$/i) || (SF_CIDUF.test(String(v).trim()) && String(v).trim().match(/^(.+?)\s+([a-z]{2})$/i)); if (m) { g.cid = m[1].trim(); g.uf = m[2].toUpperCase(); } else av.push('a cidade tem que vir tipo Santo André/SP'); };
  const setEnd = v => { let p = String(v).split(/\s*,\s*|\s+-\s+/).map(x => x.trim()).filter(Boolean); if (!p.length) return;
    const uf = p.length > 1 && p[p.length - 1].match(/^[a-z]{2}$/i); if (uf) { const u = p.pop(), c = p.pop(); setCid(c + '/' + u); } else if (p.length > 1 && (/^[^\d]+\/\s*[a-z]{2}$/i.test(p[p.length - 1]) || (SF_CIDUF.test(p[p.length - 1]) && !SF_COMPL.test(p[p.length - 1])))) setCid(p.pop());
    const mc = p[0].match(/^(.*?\D)\s+(\d{1,6}[a-z]?)\s+((?:apto?|ap|apartamento|bloco|bl|casa|fundos|torre|sala|loja|conjunto|cj|lote|andar|cobertura|sobrado)\b.*)$/i); // v3.39: "Rua X 81 ap 52" → rua, 81, ap 52 (antes virava nº 52)
    if (mc) p.splice(0, 1, mc[1], mc[2], mc[3]);
    const m0 = p[0].match(/^(.*\D)\s+(\d{1,6}[a-z]?)$/i); // "Rua X 45"
    if (m0 && !(p[1] && sfNumCompl(p[1]))) p.splice(0, 1, m0[1], m0[2]);
    g.rua = p.shift(); if (!p.length) return; const nc = sfNumCompl(p[0]); if (nc) { g.num = nc.num; p.shift(); if (nc.compl) p.unshift(nc.compl); }
    const co = []; while (p.length && SF_COMPL.test(p[0])) co.push(p.shift()); if (co.length) g.compl = co.join(', ');
    if (p.length) { g.bairro = p.pop(); bairroOk = true; if (p.length) g.compl = [g.compl, ...p].filter(Boolean).join(', '); } };
  for (let l of String(texto || '').split(/\n|\s\|\s|;/)) {
    l = l.replace(/^[\s•*_\-–👤🪪📮🏠📱💰]+/u, '').replace(/[*_]+/g, '').trim(); if (!l) continue;
    const r = l.match(/^(nome(?: completo)?|cpf|cep|whats ?app|whats|zap|telefone|tel|celular|valor|n[uú]mero(?: e complemento)?|num|n[º°]|complemento|compl|bairro|cidade(?:\s*\/\s*uf)?|endere[cç]o(?: completo)?)\b\s*[:=\-]?\s*(.*)$/i);
    if (r) { const k = semAc(r[1]), v = r[2].trim(); if (!v) continue;
      if (/^nome/.test(k)) g.nome = v; else if (k === 'cpf') setCpf(v); else if (k === 'cep') setCep(v); else if (/^(whats|zap|tel|cel)/.test(k)) setZap(v); else if (k === 'valor') setVal(v);
      else if (/^(num|n[º°o]?$)/.test(k)) { const nc = sfNumCompl(v); if (nc) { g.num = nc.num; if (nc.compl) g.compl = nc.compl; } else av.push('não entendi o número da casa'); }
      else if (/^compl/.test(k)) g.compl = v; else if (k === 'bairro') g.bairro = v; else if (/^cidade/.test(k)) setCid(v); else setEnd(v);
      continue; }
    // sem rótulo: tira o que dá pra reconhecer e vê o que sobra
    l = l.replace(/r\$\s*(\d[\d.,]*)/i, (_, v) => { setVal(v); return ' '; });
    l = l.replace(/\b\d{3}\.\d{3}\.\d{3}-?\d{2}\b|\b\d{9}-\d{2}\b/, v => { setCpf(v); return ' '; });
    l = l.replace(/(?:\bcep:?\s*)?\b\d{5}-\d{3}\b|\bcep:?\s*\d{8}\b/i, v => { setCep(v); return ' '; });
    l = l.replace(/(?:\+?55[\s-]*)?\(?\b[1-9]\d\)?[\s-]*9?\d{4}[\s-]?\d{4}\b/, v => { const d = soD(v); if (d.length === 11 && cpfVale(d) && !/[()\s+-]/.test(v.trim())) { if (!g.cpf) { setCpf(d); return ' '; } } if (foneVale(d)) { setZap(d); return ' '; } if (d.length === 11) { setCpf(d); return ' '; } return v; });
    l = l.replace(/^\s*\d{8}\s*$/, v => { setCep(v); return ' '; }).replace(/^\s*\d{11}\s*$/, v => { setCpf(v); return ' '; });
    l = l.replace(/^[\s,;-]+|[\s,;-]+$/g, ''); if (!l) continue;
    if (SF_RUA.test(l)) { setEnd(l); continue; }
    if (/^\d+[.,]\d{2}$/.test(l)) { setVal(l); continue; }
    const nc = sfNumCompl(l);
    if (nc && (!nc.compl || SF_COMPL.test(nc.compl)) && !g.num && (g.falta || []).some(x => x === 'num' || x === 'rua')) { g.num = nc.num; if (nc.compl) g.compl = nc.compl; continue; }
    if (/^\d+$/.test(l)) { if ((g.falta || []).includes('valor')) setVal(l); continue; }
    if (SF_COMPL.test(l) && /\d|fundos|casa/i.test(l) && !g.compl) { g.compl = l; continue; }
    if (/^[^\d]+\/\s*[a-z]{2}$/i.test(l) || (SF_CIDUF.test(l) && !SF_COMPL.test(l))) { setCid(l); continue; }
    if (!g.nome) { // "Fulano de Tal, 45 apto 2" também vale
      const p = l.split(/\s*,\s*/).filter(Boolean); if (/^[\p{L}' .-]{5,60}$/u.test(p[0]) && p[0].split(/\s+/).length >= 2) { g.nome = p.shift(); if (p.length) { const n2 = sfNumCompl(p.join(', ')); if (n2) { g.num = n2.num; if (n2.compl) g.compl = n2.compl; } } continue; } }
    av.push(`não entendi "${l.slice(0, 40)}"`); }
  return av; };
// completa rua/bairro/cidade pelo CEP e diz o que falta
L.sfNovoFalta = async g => {
  if (g.cep && !g.via && !g.temEnd) { const v = await L.sfViaCep(g.cep); g.semVia = !v; if (v && !v.erro) g.via = v; else if (v && v.erro) { g.cepRuim = g.cep; delete g.cep; } }
  const v = g.via || {}, f = [];
  if (g.nome && !/^[\p{L}' .-]{5,60}$/u.test(g.nome) || (g.nome && g.nome.trim().split(/\s+/).length < 2)) { (g.avisos = g.avisos || []).push('preciso do nome completo (nome e sobrenome)'); delete g.nome; }
  if (!g.nome) f.push('nome'); if (!g.cpf) f.push('cpf'); if (!g.cep) f.push('cep');
  if (!g.temEnd) { if (!v.rua && !g.rua) f.push('rua'); if (!g.num) f.push('num'); if (!v.bairro && !g.bairro) f.push('bairro'); if (!v.cid && !g.cid) f.push('cidade'); }
  if (!g.valor) f.push('valor');
  g.falta = f; return f; };
const SF_ROT = { nome: 'Nome completo:', cpf: 'CPF:', cep: 'CEP:', rua: 'Endereço: (rua, número, complemento)', num: 'Número: (e complemento)', bairro: 'Bairro:', cidade: 'Cidade: (tipo Santo André/SP)', valor: 'Valor: (da declaração)' };
const sfNovoEnd = g => { const v = g.via || {}; return { rua: v.rua || g.rua || '', bairro: v.bairro || g.bairro || '', cid: v.cid || g.cid || '', uf: v.uf || g.uf || '' }; };
L.sfNovoPede = async (g, topo) => {
  const f = g.falta, e = sfNovoEnd(g), campos = f.includes('cep') ? f.filter(k => !['rua', 'bairro', 'cidade'].includes(k)) : f.filter(k => !(k === 'num' && f.includes('rua'))); // com o CEP eu acho rua, bairro e cidade
  const ls = [topo, ...(g.cepRuim ? [`⚠️ O CEP ${g.cepRuim} não existe nos Correios.`] : []), ...(g.avisos && g.avisos.length ? ['⚠️ ' + g.avisos.join(' · ')] : [])]; delete g.cepRuim; delete g.avisos;
  if (e.rua || e.cid) ls.push(`📍 ${g.cep || ''}: ${[e.rua, e.bairro, e.cid && e.cid + '/' + e.uf].filter(Boolean).join(', ')}`);
  ls.push('', 'Me responde aqui com:', ...campos.map(k => '• ' + SF_ROT[k]), ...(!g.zap && !g.apelido ? ['• WhatsApp: (se tiver, com DDD)'] : []), '', 'Pode ser tudo junto ou em várias mensagens. Pra desistir: cancela', ...(g.semVia && g.cep && !g.via ? ['', '(Não consegui achar a rua pelo CEP. Se no PC tiver uma aba do Tampermonkey pedindo acesso ao viacep.com.br, clica em "Sempre permitir" que da próxima eu acho sozinho.)'] : []));
  g.desde = Date.now(); localStorage[SF_NOVO] = JSON.stringify(g); // grava antes de mandar: resposta rápida não se perde
  await L.pv('🤖 ' + ls.join('\n')); };
// começa o pedido. o = { quem, c (cliente achado), serv, cx, cxNome, valor }
L.sfNovoAbre = async (o, todos) => {
  if (!(U.__hidetag && U.__hidetag.ok())) throw o.c ? `${o.c.apelido}: falta dado na aba Clientes` : `não achei "${o.quem}" na aba Clientes`; // sem os módulos do WhatsApp não dá pra ler a resposta
  const c = o.c, ehCep = !c && /^\d{5}-?\d{3}$/.test(String(o.quem || '').trim());
  const g = { ts: Date.now(), quem: ehCep ? '' : String(o.quem || ''), serv: o.serv || null, cx: o.cx || null, cxNome: o.cxNome || '', valor: o.valor || null };
  let topo;
  if (c) { Object.assign(g, { apelido: c.apelido, nome: c.nome || '', cpf: c.cpf || '', cep: soD(c.cep).length === 8 ? c.cep : '', zap: soD(c.zap), velho: { end: c.end || '', cid: c.cid || '', cep: c.cep || '' } });
    if (g.zap) g.zap = foneVale(g.zap) ? '55' + foneVale(g.zap) : ''; if (g.cpf && ![11, 14].includes(soD(g.cpf).length)) g.cpf = '';
    if (c.end && /\/\s*[a-z]{2}\s*$/i.test(c.cid || '') && g.cep) g.temEnd = true; else if (c.end) L.sfLerDados(g, 'Endereço: ' + String(c.end).replace(/\n/g, ', '));
    g.soValor = !!(g.temEnd && g.nome && g.cpf); topo = `Etiqueta: pra fazer a do *${c.apelido}* falta coisa no cadastro.`;
    if (g.soValor && !g.valor) topo = `Etiqueta: não achei nada guardado pro *${c.apelido}* na planilha, então preciso do valor pra declaração.`; }
  else { if (ehCep) g.cep = soD(o.quem).replace(/(\d{5})(\d{3})/, '$1-$2');
    const ja = ehCep ? (todos || []).filter(x => soD(x.cep) === soD(o.quem)).slice(0, 4) : [];
    topo = `Etiqueta: não achei ${ehCep ? 'cliente com o CEP ' + g.cep : '"' + o.quem + '"'} na aba Clientes. Me passa os dados que eu cadastro e já faço a etiqueta.`;
    if (ja.length) topo = `Etiqueta: nesse CEP já tem ${ja.map(x => x.apelido).join(', ')} (se for ele: /etiqueta ${ja[0].apelido}). Se for outra pessoa, me passa os dados que eu cadastro e já faço a etiqueta.`; }
  await L.sfNovoFalta(g); if (!g.falta.length) return L.sfNovoFecha(g, todos);
  await L.sfNovoPede(g, topo); return 'etiqueta: pedi os dados'; };
// tudo certo: cadastra (fila da planilha → Apps Script) e cria a etiqueta com os dados que você acabou de mandar
L.sfNovoFecha = async (g, todos) => {
  const e = sfNovoEnd(g), limpa = x => String(x == null ? '' : x).replace(/[|\n]/g, '/').trim();
  const end = g.temEnd ? g.velho.end : [e.rua, g.num, g.compl, e.bairro].map(x => String(x || '').trim()).filter(Boolean).join(', '), cid = g.temEnd ? g.velho.cid : e.cid + '/' + e.uf;
  let nota = '', apelido = g.apelido;
  if (!apelido) { const k8 = z => { const d = foneVale(z); return d ? d.slice(0, 2) + d.slice(-8) : ''; }, k = k8(g.zap);
    const ja = (todos || []).find(x => (k && k8(x.zap) === k) || (soD(x.cpf).length === 11 && soD(x.cpf) === soD(g.cpf)));
    if (ja) { apelido = ja.apelido; g.velho = { end: ja.end || '', cid: ja.cid || '', cep: ja.cep || '' }; nota = `👤 Já era cliente: *${apelido}* (mesmo ${k && k8(ja.zap) === k ? 'WhatsApp' : 'CPF'}). Completei só o que estava vazio na planilha.`; }
    else { const pn = L.primeiroNome(g.nome) || g.nome.trim().split(/\s+/)[0]; apelido = g.quem || (g.zap ? pn + ' ' + g.zap.slice(-4) : g.nome.trim());
      const base = apelido; for (let i = 2; (todos || []).some(x => semAc(x.apelido) === semAc(apelido)); i++) apelido = base + ' ' + i;
      L.filaPlanilha('Cliente;' + [apelido, g.zap ? '+' + g.zap : '', '', '', 'cadastrado pelo /etiqueta'].map(limpa).join('|')); if (g.zap) L.lembraNovo(g.zap, apelido);
      nota = `👤 Cliente novo na planilha: *${apelido}*${g.zap ? '' : ' (sem WhatsApp)'}`; } }
  else nota = `👤 Completei o cadastro do *${apelido}* na planilha.`;
  if (!g.soValor) L.filaPlanilha('Envio;' + [apelido, g.zap ? '+' + g.zap : '', g.nome, g.cpf, g.cep, end + ', ' + cid, SF_NOME[g.serv] || '', '', 'pelo /etiqueta'].map(limpa).join('|')); else nota = '';
  if (g.velho && g.velho.end && !g.temEnd && (semAc(g.velho.end) !== semAc(end) || soD(g.velho.cep) !== soD(g.cep))) nota += '\n⚠️ O endereço salvo dele é diferente desse. A etiqueta saiu com o NOVO; na planilha ficou o antigo.';
  L.ev({ tipo: 'ETIQUETA: dados recebidos no PV', cli: apelido }); delete localStorage[SF_NOVO];
  const c = { apelido, zap: g.zap ? '+' + g.zap : '', nome: g.nome.trim(), end, cid, cep: g.cep, cpf: g.cpf };
  try { return await L.sfCriar(c, { valor: g.valor, serv: g.serv, cx: g.cx, cxNome: g.cxNome, nota }); }
  catch (x) { await L.pv(`🤖 Etiqueta: ${x}${nota ? '\n' + nota : ''}\nPra tentar de novo daqui a uns minutos: /etiqueta ${apelido} ${g.valor}`); return 'etiqueta: erro'; } };
// suas mensagens no seu chat depois do pedido, menos as já lidas (acha a conversa pelo pedido que o próprio script mandou lá)
L.sfMinhasMsgs = (desde, vistos) => { const C = (U.require || (() => null))('WAWebCollections'); if (!C || !C.Chat) return [];
  for (const ch of C.Chat.getModelsArray()) { if (/@g\.us$/.test((ch.id && ch.id._serialized) || '') || !ch.msgs) continue;
    const ms = ch.msgs.getModelsArray(), meu = m => m.id && m.id.fromMe && m.t * 1000 >= desde - 59000;
    const i = ms.map(m => !!(meu(m) && /^🤖 [\s\S]*Me responde aqui com:/.test(String(m.body || '')))).indexOf(true); if (i < 0) continue;
    const sc = W.__nucleo && W.__nucleo.selfChat && W.__nucleo.selfChat(), me = (sc && sc === ch) || (ch.contact && ch.contact.isMe) || /^Gabriel Malanzuk/.test(String(ch.formattedTitle || '')); if (!me) continue;
    return ms.slice(i + 1).filter(m => m.id && m.id.fromMe && m.type === 'chat' && m.t * 1000 >= desde - 2000).map(m => ({ id: String(m.id.id || m.id._serialized), t: m.t * 1000, txt: String(m.body || '') })).filter(m => m.txt.trim() && !/🤖/.test(m.txt) && !/^\s*\//.test(m.txt) && !(vistos || []).includes(m.id)); }
  return []; };
L.sfNovoTick = async () => {
  const g = jLS(SF_NOVO, null); if (!g || !g.desde) return null;
  if (Date.now() - g.ts > 6 * 3600e3) { delete localStorage[SF_NOVO]; return null; }
  let ms = []; try { ms = L.sfMinhasMsgs(g.ts, g.vistos); } catch (e) { L.ev({ tipo: 'etiqueta: não li o seu chat', msg: String(e) }); return null; }
  if (!ms.length || Date.now() - Math.max(...ms.map(m => m.t)) < 12000) return null; // espera você terminar de mandar
  g.vistos = [...(g.vistos || []), ...ms.map(m => m.id)];
  return L.lock(async () => {
    if (ms.some(m => /^\s*(cancela|cancelar|deixa|desisto)\W*$/i.test(m.txt))) { delete localStorage[SF_NOVO]; await L.pv('🤖 Etiqueta: beleza, cancelei. Não cadastrei nada.'); return 'etiqueta: cancelada'; }
    try { const av = []; for (const m of ms) if (!/^\s*(ok|tenta de novo|de novo)\W*$/i.test(m.txt)) av.push(...L.sfLerDados(g, m.txt)); g.avisos = av;
      await L.sfNovoFalta(g); if (g.falta.length) { await L.sfNovoPede(g, 'Etiqueta: anotei, mas ainda falta:'); return 'etiqueta: falta dado'; }
      const todos = await L.sfClientes(); return await L.sfNovoFecha(g, todos); }
    catch (x) { g.desde = Date.now(); localStorage[SF_NOVO] = JSON.stringify(g); await L.sfNovoPede({ ...g, falta: g.falta || [] }, 'Etiqueta: deu erro (' + x + '). Manda "ok" que eu tento de novo.'); return 'etiqueta: erro'; } }); };
// v3.35: cria a etiqueta no carrinho (cliente já resolvido). o0 = { valor, serv, cx, cxNome, nota }
L.sfCriar = async (c, o0) => {
    const { valor, serv, cxNome } = o0, to = L.sfDestino(c), cx = o0.cx || L.sfCaixa();
    const cot = await L.sf('POST', '/calculator', { from: { postal_code: SF_FROM.postal_code }, to: { postal_code: to.postal_code }, services: serv ? String(serv) : SF_CORREIOS, package: cx, options: { insurance_value: null, receipt: false, own_hand: false } });
    const ops = (Array.isArray(cot) ? cot : []).filter(o => !o.error && o.price).sort((a, b) => a.price - b.price);
    if (!ops.length) throw 'a SuperFrete não deu nenhum frete pra esse CEP';
    const o = ops[0], pk = o.packages && o.packages[0], vol = pk && pk.dimensions ? { height: +pk.dimensions.height, width: +pk.dimensions.width, length: +pk.dimensions.length, weight: +pk.weight || cx.weight } : cx;
    const cart = await L.sf('POST', '/cart', { from: SF_FROM, to, service: o.id, volumes: vol, products: [{ name: 'cartas', quantity: 1, unitary_value: valor }], options: { insurance_value: null, receipt: false, own_hand: false }, platform: 'malori TCG' });
    const pend = L.sfPend(); pend.push({ id: cart.id, cli: c.apelido, nome: c.nome, valor, serv: SF_NOME[o.id] || o.name, preco: cart.price || o.price, ts: Date.now() }); L.sfSetPend(pend);
    L.ev({ tipo: 'ETIQUETA no carrinho', cli: c.apelido, id: cart.id });
    await L.pv([`🤖 *Etiqueta no carrinho da SuperFrete* ✅`, `${c.nome} (${c.apelido})`, `${to.address}${to.number ? ', ' + to.number : ''}${to.complement ? ', ' + to.complement : ''} · ${to.district} · ${to.city}/${to.state_abbr} · CEP ${c.cep}`,
      `${SF_NOME[o.id] || o.name}: ${sfBrl(cart.price || o.price)} · prazo ${o.delivery_time || (o.delivery_range && o.delivery_range.max) || '?'} dias úteis`, `Declaração: cartas · 1 · ${sfBrl(valor)}`, `Caixa: ${cxNome || 'cartas'} ${cx.height}x${cx.width}x${cx.length} cm, ${cx.weight} kg`,
      ops.length > 1 ? 'Outras: ' + ops.slice(1).map(x => `${SF_NOME[x.id] || x.name} ${sfBrl(x.price)}`).join(' · ') : '',
      o0.nota || '', '', 'Falta pagar: SuperFrete → Etiquetas → carrinho. Quando pagar, eu mando o rastreio e o PDF aqui.', `Pra avisar o cliente já (rastreio vem depois): /etiqueta mandar ${c.apelido} · com o valor do frete pra ele pagar: /etiqueta mandar ${c.apelido} cobrar`].filter(x => x !== '').join('\n'));
    return 'etiqueta: carrinho'; };
L.sfComando = async arg => {
    if (/^cancelar?$/i.test(arg)) { const tem = !!localStorage[SF_NOVO]; delete localStorage[SF_NOVO]; return L.lock(() => L.pv(tem ? '🤖 Etiqueta: beleza, cancelei. Não cadastrei nada.' : '🤖 Etiqueta: não tinha nada esperando dados.')); }
    delete localStorage[SF_NOVO]; // comando novo: larga o pedido de dados anterior
    if (/^(ajuda|help)?$/i.test(arg)) return L.lock(() => L.pv(L.sfAjuda()));
    { const mm = arg.match(/^mandar\b\s*(.*)$/i); if (mm) { let r = mm[1].trim(); const u = L.sfPend().slice(-1)[0]; // v3.12: /etiqueta mandar [fulano] [cobrar [valor]] → manda direto
        if (!r) { let pe = null; try { pe = JSON.parse(localStorage.malori_sf_env || 'null'); } catch (x) {} if (pe && !pe.cot && Date.now() - pe.ts < 6 * 3600e3) return L.lock(() => L.sfMandarCore()); }
        if (!r || /^(cobrar|valor|com valor)(\s+(r\$\s*)?\d+([.,]\d{1,2})?)?$/i.test(r)) { if (!u) return L.lock(() => L.pv('🤖 Etiqueta: não achei etiqueta recente. Manda: /etiqueta mandar fulano')); r = (u.cli + ' ' + r).trim(); }
        L.sfDireto = true; arg = 'enviar ' + r; } }
    // v0.18.2: /etiqueta enviar <cliente> [rastreio] → monta a mensagem pro cliente com o rastreio e manda a PRÉVIA no seu PV; /etiqueta ok envia.
    // v0.18.3: "valor" no fim → a mensagem leva o valor do frete (o preço da etiqueta, ou o número que vier depois) + chave Pix pra ele pagar
    let argE = arg.replace(/\s+sem\s+(?:valor|frete)\s*$/i, ''), cobra = null; { const v = argE.match(/\s+(?:com\s+)?(?:valor|frete|cobrar)(?:\s+(?:r\$\s*)?(\d+(?:[.,]\d{1,2})?))?\s*$/i);
      if (v) { cobra = v[1] ? parseFloat(v[1].replace(',', '.')) : 'etiqueta'; argE = argE.slice(0, v.index); } else argE = argE.replace(/\s+sem\s+valor\s*$/i, ''); }
    let me = argE.match(/^enviar\s+(.+?)(?:\s+([A-Z]{2}\d{9}[A-Z]{2}|[A-Z0-9]{10,20}))?$/i);
    if (me) return L.lock(async () => {
      try {
        const H = W.__hidetag; if (!H || !H.pvNumero) throw 'o envio pelo WhatsApp não está pronto (recarrega a página)';
        const cs = L.sfAchar(await L.sfClientes(), me[1]);
        if (!cs.length) throw `não achei "${me[1]}" na aba Clientes`;
        if (cs.length > 1) throw `"${me[1]}" bate com ${cs.length} clientes: ${cs.slice(0, 6).map(c => c.apelido).join(', ')}.`;
        const c = cs[0]; if (!String(c.zap || '').replace(/\D/g, '')) throw `${c.apelido} está sem WhatsApp na aba Clientes`;
        const pend = L.sfPend(), e = [...pend].reverse().find(x => semAc(x.cli) === semAc(c.apelido));
        let cod = me[2] ? me[2].toUpperCase() : (e && e.rastreio) || '', serv = (e && e.serv) || '';
        if (!cod && e) { try { const i = await L.sf('GET', '/order/info/' + e.id); cod = i.tracking || ''; if (cod) { e.rastreio = cod; L.sfSetPend(pend); } } catch (x) {} } if (e && e.rastreio) { L.sfRastreioPlanilha(e); L.sfSetPend(pend); }
        // v0.18.4: sem rastreio também vai (ex.: cobrar o frete antes de postar); a mensagem diz que o código vem depois
        const Pn = sfPrimeiro(c.apelido) || sfPrimeiro(c.nome);
        let vFrete = null; if (cobra === 'etiqueta') { vFrete = e && e.preco; if (!vFrete) throw 'não sei o valor da etiqueta dele: manda /etiqueta enviar ' + c.apelido + ' valor 25 (com o número)'; } else if (typeof cobra === 'number') vFrete = cobra;
        const txt = ['🤖 _Mensagem automática da malori TCG_', '', ...(cod ? [`Oi${Pn ? ', ' + Pn : ''}! Seu pedido da malori TCG foi enviado 📦`, '', `Código de rastreio${serv ? ' (' + serv + ')' : ''}: *${cod}*`, 'Dá pra acompanhar no site ou no app dos Correios.']
            : [`Oi${Pn ? ', ' + Pn : ''}! A etiqueta do seu pedido da malori TCG já está pronta 📦` + (serv ? ` (${serv})` : ''), 'O código de rastreio eu te mando assim que postar.']),
          ...(vFrete ? ['', `Valor do frete: *${sfBrl(vFrete)}*`, '💳 A chave *Pix (CNPJ)* vai na mensagem de baixo, sozinha, pra copiar fácil 👇', 'Manda o comprovante aqui quando pagar 🙏'] : []), '', 'Qualquer coisa é só chamar aqui. Obrigado pela compra! 💛'].join('\n');
        localStorage.malori_sf_env = JSON.stringify({ cli: c.apelido, zap: c.zap, txt, cod, pix: !!vFrete, ts: Date.now() });
        if (L.sfDireto) { L.sfDireto = false; return await L.sfMandarCore(); } // v3.12: /etiqueta mandar manda direto (sem prévia)
        await L.pv(`🤖 *Prévia pro ${c.apelido}* (${c.zap}):\n\n${txt.replace('🤖 _Mensagem automática da malori TCG_\n\n', '')}\n🤖 _Mensagem automática da malori TCG_${vFrete ? '\n\n+ mensagem separada só com a chave: ' + PIX : ''}\n\nPra mandar: /etiqueta ok`);
        return 'etiqueta: prévia envio';
      } catch (x) { L.sfDireto = false; await L.pv('🤖 Etiqueta: ' + x); return 'etiqueta: erro'; } });
    if (/^(ok|mandar)$/i.test(arg)) return L.lock(() => L.sfMandarCore());
    if (false) return L.lock(async () => {
      let pe = null; try { pe = JSON.parse(localStorage.malori_sf_env || 'null'); } catch (x) {}
      if (!pe || Date.now() - pe.ts > 6 * 3600e3) { await L.pv('🤖 Etiqueta: não tem mensagem esperando aprovação (manda /etiqueta enviar fulano).'); return 'etiqueta: nada'; }
      try { const H = W.__hidetag, envia = t => pe.tit ? H.pvTitulo(pe.tit, t) : H.pvNumero(pe.zap, t), num = await envia(pe.txt); if (pe.pix) { await sleep(1200); await envia(PIX); } if (pe.tit && pe.cot) { const ag = JSON.parse(localStorage.malori_sf_escolha || '{}'); ag[pe.tit] = { cli: pe.cli, cot: pe.cot, cx: pe.cx || '', ts: Date.now() }; localStorage.malori_sf_escolha = JSON.stringify(ag); } delete localStorage.malori_sf_env;
        const pend = L.sfPend(), e = [...pend].reverse().find(x => semAc(x.cli) === semAc(pe.cli)); if (e) { e.avisado = Date.now(); L.sfSetPend(pend); }
        L.ev({ tipo: 'ETIQUETA: rastreio enviado', cli: pe.cli, cod: pe.cod });
        await L.pv(`🤖 Mandei ${pe.tit ? 'a cotação de frete' : 'a mensagem'} pro ${pe.cli} (${num}) ✅`); return 'etiqueta: enviado'; }
      catch (x) { await L.pv('🤖 Etiqueta: não consegui mandar pro ' + pe.cli + ' (' + x + ').'); return 'etiqueta: erro envio'; } });
    if (/^token$/i.test(arg)) {
      const tk = (window.prompt('Cole aqui o token da SuperFrete (Integrações → Desenvolvedores). Ele fica guardado só neste navegador.') || '').trim();
      if (!tk) return L.lock(() => L.pv('🤖 Etiqueta: nenhum token colado.'));
      localStorage.malori_sf_token = tk;
      return L.lock(async () => { try { await L.sf('POST', '/calculator', { from: { postal_code: SF_FROM.postal_code }, to: { postal_code: '01543000' }, services: '1,2,17', package: L.sfCaixa() });
        await L.pv('🤖 Etiqueta: token salvo e testado ✅. Agora é só mandar /etiqueta <cliente> <valor>.'); } catch (e) { await L.pv('🤖 Etiqueta: salvei o token, mas o teste falhou (' + e + ').'); } return 'etiqueta: token'; }); }
    let m = arg.match(/^caixa\s+(?:([a-zà-ú]+)\s+)?(.+)$/i), dm = m && m[2].match(new RegExp('^' + SF_DIM.source + '$', 'i'));
    if (m && dm) { const cx = sfDim(dm), nome = (m[1] || '').toLowerCase();
      if (nome && nome !== 'padrao' && nome !== 'padrão') { const cs = L.sfCaixas(); cs[nome] = cx; localStorage.malori_sf_caixas = JSON.stringify(cs);
        return L.lock(() => L.pv(`🤖 Etiqueta: caixa "${nome}" = ${cx.height}x${cx.width}x${cx.length} cm, ${cx.weight} kg. Use: /etiqueta fulano 300 ${nome}`)); }
      localStorage.malori_sf_caixa = JSON.stringify(cx);
      return L.lock(() => L.pv(`🤖 Etiqueta: caixa padrão (cartas) agora ${cx.height}x${cx.width}x${cx.length} cm, ${cx.weight} kg.`)); }
    if (!arg || /^(ajuda|help)$/i.test(arg)) { const cx = L.sfCaixa();
      return L.lock(() => L.pv(['🤖 *Etiqueta SuperFrete*', '• /etiqueta fulano 150 · cria a etiqueta (mais barata) no carrinho da SuperFrete', '• /etiqueta fulano 150 sedex · escolhe o serviço (pac, sedex, mini, loggi, jadlog)', '• /etiqueta caixa 2x11x16 0.1 · caixa padrão das cartas (alt x larg x comp em cm, peso em kg)', '• /etiqueta caixa lacrado 10x15x20 0.5 · salva uma caixa com nome', '• /etiqueta fulano 300 lacrado · usa a caixa com nome (ou 10x15x20 0.5 direto no fim)', '• /etiqueta enviar fulano · prévia da mensagem com o rastreio pro cliente; /etiqueta ok manda','• /etiqueta enviar fulano valor · igual, com o valor do frete (preço da etiqueta) e a chave Pix · /etiqueta enviar fulano valor 25 · com outro valor','• /etiqueta token · cola o token', 'Caixas salvas: ' + (Object.entries(L.sfCaixas()).map(([k, v]) => `${k} ${v.height}x${v.width}x${v.length} ${v.weight}kg`).join(' · ') || 'nenhuma'), `Padrão (cartas): ${cx.height}x${cx.width}x${cx.length} cm, ${cx.weight} kg. Eu NÃO pago: você paga no site e eu te mando rastreio + PDF.`].join('\n'))); }
    let resto = arg, cxEsc = null, cxNome = '', serv = null, x;
    if ((x = resto.match(new RegExp('\\s+' + SF_DIM.source + '(?=\\s|$)', 'i')))) { cxEsc = sfDim(x); cxNome = 'na hora'; resto = (resto.slice(0, x.index) + resto.slice(x.index + x[0].length)).trim(); } // v3.35: medida em qualquer lugar (antes só no fim)
    for (let k = 0; k < 2; k++) { const w = resto.match(/\s+([a-zà-ú&]+)$/i); if (!w) break; const t = w[1].toLowerCase();
      if (SF_SERV[t] && !serv) { serv = SF_SERV[t]; resto = resto.slice(0, w.index).trim(); continue; }
      const cs = L.sfCaixas(); if (cs[t] && !cxEsc) { cxEsc = cs[t]; cxNome = t; resto = resto.slice(0, w.index).trim(); continue; } break; }
    if (SF_OUTRAS.test(arg)) return L.lock(() => L.pv('🤖 Etiqueta: a gente só trabalha com Correios (mini, pac ou sedex). Ex.: /etiqueta fulano sedex'));
    m = resto.match(/^(.+?)\s+(?:r\$\s*)?(\d+(?:[.,]\d{1,2})?)$/i);
    return L.lock(async () => {
      try {
        if (!localStorage.malori_sf_token) throw 'falta o token: manda /etiqueta token';
        const todos = await L.sfClientes(); let quem = resto, valor = null, cs = L.sfAchar(todos, resto);
        if (cs.length !== 1 && m) { quem = m[1]; valor = parseFloat(m[2].replace(',', '.')); cs = L.sfAchar(todos, quem); } // v3.12: "fulano 1234" é nome; número no fim só vira valor se o nome sozinho não bater
        if (cs.length === 1 && (valor === null || !cxEsc)) { let sac = null; try { sac = await L.sfSacolinhaTotal(cs[0].apelido); } catch (x) {}
          if (valor === null) { valor = sac && sac.total > 0 ? sac.total : null; if (valor === null) return await L.sfNovoAbre({ quem, c: cs[0], serv, cx: cxEsc, cxNome }, todos); }
          if (!cxEsc && sac && sac.lacrados > 0 && L.sfCaixas().lacrado) { cxEsc = L.sfCaixas().lacrado; cxNome = 'lacrado'; } }
        if (!cs.length) { if (m && /^\d{4}$/.test(m[2]) && !/^\d{5}-?\d{3}$/.test(quem)) { quem = resto; valor = null; } return await L.sfNovoAbre({ quem, serv, cx: cxEsc, cxNome, valor }, todos); } // v3.35: pede os dados aqui mesmo
        if (cs.length > 1) throw `"${quem}" bate com ${cs.length} clientes: ${cs.slice(0, 6).map(c => c.apelido).join(', ')}. Manda o nome do jeito que está na coluna Cliente.`;
        try { L.sfDestino(cs[0]); } catch (x) { return await L.sfNovoAbre({ quem, c: cs[0], serv, cx: cxEsc, cxNome, valor }, todos); }
        return await L.sfCriar(cs[0], { valor, serv, cx: cxEsc, cxNome });
      } catch (e) { await L.pv('🤖 Etiqueta: ' + e); return 'etiqueta: erro'; } });   return null; };
// ---------- v3.41: /venda no seu chat — MODO TESTE: lê a venda, acha os produtos e mostra o resumo. NÃO grava nada na planilha. ----------
// /venda Fulano            (1ª linha: cliente como está na aba Clientes)
// 2x etb escuridao         (sem preço = preço normal; carta = 10% abaixo da Liga)
// 1x gem pack vol4 350     (com preço = o que você escrever, por unidade)   · linhas opcionais: frete 25 · pago · sacolinha
const VD_SIN = { pt: 'ptbr', br: 'ptbr', portugues: 'ptbr', brasil: 'ptbr', cn: 'chines', chinesa: 'chines', china: 'chines', chineses: 'chines', chinesas: 'chines', en: 'ingles', inglesa: 'ingles', eng: 'ingles', jp: 'japones', japonesa: 'japones', triplepack: 'triplo', triplepacks: 'triplo', triple: 'triplo', tripla: 'triplo', triplos: 'triplo', quad: 'quadruplo', quadpack: 'quadruplo', doublepack: 'duplo', double: 'duplo', dupla: 'duplo', unitaria: 'unitario', unitarios: 'unitario', colecao: '', treinador: 'etb', avancado: '', elite: 'etb', bb: 'boosterbox', de: '', da: '', do: '', a: '', o: '', e: '', um: '', uma: '', com: '', absoluta: '', reais: '' };
const vdToks = t => semAc(t).replace(/pt[\s-]*br/g, 'ptbr').replace(/booster\s*box/g, 'boosterbox').replace(/\bvol(?:ume)?\.?\s*(\d+)/g, 'vol$1').replace(/\bme\s*(\d(?:\.5)?)\b/g, 'me$1').replace(/[^a-z0-9/.∞]+/g, ' ').split(' ').map(w => w.replace(/^\.+|\.+$/g, '')).filter(Boolean).map(w => VD_SIN[w] !== undefined ? VD_SIN[w] : w).filter(Boolean);
const vdBate = (q, ts) => ts.some(t => t === q || (q.length >= 4 && /[a-z]/.test(q) && (t.startsWith(q) || (t.length >= 4 && q.startsWith(t) && q.length - t.length <= 2))));
L.vdCatalogo = async () => {
  const ler = async gid => { const t = await gmText(SF_BASE + gid + '&t=' + Date.now()); if (/^\s*<!DOCTYPE|<html/i.test(t)) throw 'o Google pediu login (abre a planilha neste Chrome)'; return csvParse(t); };
  let nomes = {}; try { nomes = JSON.parse(await gmText('https://raw.githubusercontent.com/gabmaloristore-ops/malori-whatsapp/main/nomes-site.json?t=' + Date.now())); } catch (e) {}
  const site = {}; for (const [n, k] of Object.entries(nomes)) (site[semAc(k)] = site[semAc(k)] || []).push(n);
  const res = {}; try { for (const r of (await ler(777300)).slice(4)) if (semAc(r[7]) === 'reservado') res[semAc(r[3])] = (res[semAc(r[3])] || 0) + (parseInt(r[5], 10) || 1); } catch (e) { L.ev({ tipo: 'venda: reservas não lidas', msg: String(e) }); }
  const est = await ler(777007), hi = est.findIndex(r => semAc(r[0]) === 'produto' && /estoque/.test(semAc(r[1]))); if (hi < 0) throw 'aba Estoque com cabeçalho inesperado';
  const cat = est.slice(hi + 1).filter(r => String(r[0] || '').trim()).map(r => { const k = r[0].trim(), ns = site[semAc(k)] || []; return { tipo: 'lacrado', chave: k, nome: k, ts: vdToks(k), ts2: [...new Set([...vdToks(k), ...ns.flatMap(vdToks)])], est: (parseFloat(String(r[4]).replace(',', '.')) || 0) - (res[semAc(k)] || 0), res: res[semAc(k)] || 0, preco: sfNum(r[5]), custo: sfNum(r[6]) }; });
  try { const m = {}; for (const c of await L.candidatas()) { const k = [c.codigo, c.estado, c.idioma].join('|'); const x = m[k] = m[k] || { tipo: 'carta', chave: 'carta:' + c.codigo, cod: c.codigo, nome: `${c.carta} (${c.codigo}) ${c.estado}${c.idioma !== 'PT' ? ' ' + c.idioma : ''}`, ts: [...vdToks(c.carta), semAc(c.codigo)], est: 0, res: 0, preco: c.liga > 0 ? Math.floor(c.liga * 0.9 * 100 + 1e-6) / 100 : 0, custo: c.custo || 0 }; x.ts2 = [...x.ts, ...vdToks(c.idioma + ' ' + c.estado)]; if (c.reservado !== 'sim') x.est++; else x.res++; } cat.push(...Object.values(m)); } catch (e) { cat.semCartas = String(e); }
  return cat; };
// acha o produto: todas as palavras têm que bater. Devolve { p } (um só), { op: [...] } (dúvida) ou {} (nada)
L.vdAcha = (cat, txt) => {
  const q = vdToks(txt); if (!q.length) return {};
  const ig = cat.filter(p => semAc(p.chave) === semAc(txt)); if (ig.length === 1) return { p: ig[0] };
  const cod = q.find(w => /^[a-z]*\d+\/\S+$/.test(w)); let ls;
  if (cod) { const nc = x => semAc(x).replace(/\b0+(?=\d)/g, ''); ls = cat.filter(p => p.cod && nc(p.cod) === nc(cod)); const r = q.filter(w => w !== cod), f = ls.filter(p => r.every(w => vdBate(w, p.ts2))); if (f.length) ls = f; }
  else { ls = cat.filter(p => q.every(w => vdBate(w, p.ts))); if (!ls.length) ls = cat.filter(p => q.every(w => vdBate(w, p.ts2))); }
  if (!q.includes('case') && !q.includes('kit')) ls = ls.filter(p => !p.ts.includes('case')); // case só se você escrever "case"
  if (!q.includes('vazia') && !q.includes('vazio')) ls = ls.filter(p => !p.ts.includes('vazia'));
  const LG = ['ingles', 'chines', 'japones', 'coreano', 'coreana', 'chn']; if (!cod && !q.some(w => LG.includes(w))) { const f = ls.filter(p => p.tipo === 'carta' || !p.ts.some(w => LG.includes(w))); if (f.length) ls = f; } // sem idioma dito = português, se existir
  if (!ls.length) return {}; if (ls.length === 1) return { p: ls[0] };
  const iguais = ls.filter(p => p.ts.length === new Set(q).size && p.ts.every(t => q.includes(t))); if (iguais.length === 1) return { p: iguais[0], outros: ls.length - 1 };
  const tem = ls.filter(p => p.est > 0); if (tem.length === 1) return { p: tem[0], outros: ls.length - 1 };
  return { op: (tem.length ? tem : ls).sort((a, b) => a.ts.length - b.ts.length), sem: !tem.length }; };
L.vdItem = (cat, linha) => {
  let l = linha.replace(/^[\s•\-–*]+/, '').trim(), q = 1, preco = null, tot = null, m;
  if ((m = l.match(/^(\d{1,3})\s*x\s+(.+)$/i)) || (m = l.match(/^(\d{1,2})\s+(?!anos\b)(.+)$/i))) { if (+m[1] > 0 && (/^\d+\s*x/i.test(l) || +m[1] <= 20)) { q = +m[1]; l = m[2].trim(); } }
  else if ((m = l.match(/^(.+?)\s+x\s*(\d{1,3})$/i))) { q = +m[2]; l = m[1]; }
  let aCusto = false; { const c = l.match(/^(.+?)[\s,(\-–]+(?:(?:a|ao|no|pelo|por|com)\s+)?(?:(?:o\s+)?pre[cç]o\s+(?:de\s+)?)?custo\)?\W*$/i); if (c) { aCusto = true; l = c[1].trim(); } } // v3.42: "a custo", "preço de custo", "pelo custo"
  const val = s => { let t = s.replace(/\s/g, ''); if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.'); else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, ''); return parseFloat(t); };
  if ((m = l.match(/^(.+?)\s*(?:por|a|=|-|–)?\s*(total\s*)?(?:de\s*)?r\$\s*([\d.,]+)\s*(cada|total|tudo)?$/i)) || (m = l.match(/^(.+?)\s+(?:por|a|=)\s*(total\s*)?([\d.,]+)\s*(cada|total|tudo)?$/i)) || (m = l.match(/^(.+?)\s+(total\s*)?(\d+[.,]\d{2})\s*(cada|total|tudo)?$/i)) || (m = l.match(/^(.+?)\s+(total\s+)?(\d+)\s*(cada|total|tudo)$/i)) || (m = l.match(/^(.+?)\s+(total\s+)(\d+)()$/i))) {
    l = m[1].trim(); if (m[2] || /total|tudo/i.test(m[4] || '')) tot = val(m[3]); else preco = val(m[3]); }
  let r = L.vdAcha(cat, l);
  if (preco === null && tot === null && (m = l.match(/^(.+?)\s+(\d{1,5})$/))) { const s = L.vdAcha(cat, m[1]); if (!r.p && !r.op && (s.p || s.op)) { r = s; preco = +m[2]; l = m[1]; } } // "etb caos 300": só é preço se o número não fizer parte do nome
  if (tot !== null) preco = Math.round(tot / q * 100) / 100;
  if (aCusto && r.p) preco = Math.round(r.p.custo * 100) / 100;
  return { linha, q, txt: l, dito: preco, aCusto, ...r }; };
L.vdLer = body => {
  let t = String(body || '').replace(/\r/g, '').replace(/^\s*\/venda\b[ \t]*/i, ''), ls = t.split('\n').map(x => x.trim()).filter(Boolean);
  if (ls.length && ls[0].includes(':')) { const i = ls[0].indexOf(':'); ls = [ls[0].slice(0, i).trim(), ...ls[0].slice(i + 1).split(/,\s+|;|\s\+\s/).map(x => x.trim()), ...ls.slice(1)].filter(Boolean); }
  const o = { cli: ls[0] || '', itens: [], frete: 0, pago: false, sac: false };
  for (const l of ls.slice(1)) { let m; if ((m = l.match(/^frete\s*:?\s*(?:r\$\s*)?([\d.,]+)$/i))) o.frete = sfNum(m[1].includes(',') ? m[1] : m[1].replace('.', ',')); else if (/^(j[aá]\s+)?pag(o|ou)\W*$/i.test(l)) o.pago = true; else if (/^sacolinha\W*$/i.test(l)) o.sac = true; else o.itens.push(l); }
  return o; };
L.vdResumo = (o, cs, cat) => {
  const out = ['🤖 *Venda · TESTE* (não gravei nada)', ''], prob = [];
  if (cs.length === 1) out.push(`👤 *${cs[0].apelido}*`); else { out.push(`👤 ${o.cli}`); prob.push(cs.length ? `cliente "${o.cli}" bate com ${cs.length}: ${cs.slice(0, 6).map(c => c.apelido).join(', ')}` : `não achei o cliente "${o.cli}" na aba Clientes`); }
  let tot = 0, luc = 0, semC = false;
  for (const l of o.itens) { const x = L.vdItem(cat, l);
    if (x.p) { const p = x.p, v = x.dito !== null ? x.dito : p.preco, s = Math.round(v * x.q * 100) / 100; tot += s; if (p.custo > 0) luc += s - p.custo * x.q; else semC = true;
      out.push('', `✅ *${x.q}x* ${p.nome}`, `   ${v > 0 ? `${sfBrl(v)}${x.q > 1 ? ' cada = ' + sfBrl(s) : ''} · ${x.aCusto ? 'a preço de custo' : x.dito !== null ? 'preço que você falou' : p.tipo === 'carta' ? 'Liga −10%' : 'preço normal'}` : 'sem preço na planilha'} · custo ${sfBrl(p.custo)}`);
      if (x.outros) out.push(`   (você escreveu "${x.txt}"; tem ${x.outros} parecido${x.outros > 1 ? 's' : ''}, peguei esse)`);
      if (!(v > 0)) prob.push(x.aCusto ? `${p.nome}: não tem custo na planilha` : `${p.nome}: falta o preço`);
      if (p.est < x.q) prob.push(`${p.nome}: tem ${Math.max(0, p.est)} livre${p.res ? ` (${p.res} reservado)` : ''}, você vendeu ${x.q}`);
      if (!x.aCusto && p.custo > 0 && v > 0 && v < p.custo) prob.push(`${p.nome}: abaixo do custo`); }
    else if (x.op) { out.push('', `❓ *${x.q}x* ${x.txt}${x.sem ? ' (nenhum com estoque)' : ''} — qual?`, ...x.op.slice(0, 6).map(p => `   • ${p.nome} · ${sfBrl(p.preco)} · tem ${Math.max(0, p.est)}`), ...(x.op.length > 6 ? [`   … e mais ${x.op.length - 6}`] : [])); prob.push(`"${x.txt}": escreve mais completo`); }
    else { const q = vdToks(x.txt), pt = cat.map(p => ({ p, n: q.filter(w => vdBate(w, p.ts2)).length })).filter(z => z.n > 0 && z.n >= q.length - 1).sort((a, b) => b.n - a.n || (b.p.est > 0) - (a.p.est > 0)).slice(0, 4);
      out.push('', `❌ *${x.q}x* ${x.txt}`, ...(pt.length ? ['   Parecidos:', ...pt.map(z => `   • ${z.p.nome} · ${sfBrl(z.p.preco)} · tem ${Math.max(0, z.p.est)}`)] : [])); prob.push(`não achei "${x.txt}"`); } }
  if (!o.itens.length) prob.push('faltou os itens (um por linha)');
  if (o.frete) out.push('', `🚚 Frete ${sfBrl(o.frete)}`);
  out.push('', `💰 *Total: ${sfBrl(tot + o.frete)}* · lucro ${sfBrl(luc)}${semC ? ' (tem item sem custo)' : ''}`, `${o.pago ? 'Pago' : 'Falta pagar'}${o.sac ? ' · sacolinha' : ''}`);
  if (cat.semCartas) prob.push('não consegui ler as cartas avulsas agora');
  if (prob.length) out.push('', '⚠️ *Confere:*', ...prob.map(p => '• ' + p)); else out.push('', 'Entendi tudo certo?');
  return out.join('\n'); };
L.vendaTick = async () => {
  const n = W.__nucleo; if (!n || !n.selfMsgs) return null; const ft = jLS('malori_venda_feitos', []);
  const m = n.selfMsgs(10).find(x => /^\s*\/venda\b/i.test(x.raw || '') && !ft.includes(x.id)); if (!m) return null;
  localStorage.malori_venda_feitos = JSON.stringify([...ft, m.id].slice(-40)); L.ev({ tipo: 'COMANDO', cmd: '/venda (teste)' });
  return L.lock(async () => { try { const o = L.vdLer(m.raw);
      if (!o.cli || /^(ajuda|help)$/i.test(o.cli)) { await L.pv(['🤖 */venda* (em teste: mostra o resumo e não grava)', '', '/venda Fulano', '2x etb escuridao', '1x gem pack vol4 350', 'frete 25', 'pago', '', 'Sem preço = preço normal (carta = Liga −10%). Com preço = por unidade; pra dar o total: "total 600". A preço de custo: "a custo". Frete, pago e sacolinha são opcionais.'].join('\n')); return 'venda: ajuda'; }
      const [cl, cat] = [await L.sfClientes(), await L.vdCatalogo()]; const t = L.vdResumo(o, L.sfAchar(cl, o.cli), cat);
      const lg = jLS('malori_venda_log', []); lg.push({ ts: Date.now(), pedi: m.raw.slice(0, 500), resp: t.slice(0, 1200) }); localStorage.malori_venda_log = JSON.stringify(lg.slice(-15));
      await L.pv(t); return 'venda: teste'; }
    catch (x) { await L.pv('🤖 Venda (teste): não consegui ler (' + x + '). Não gravei nada.'); return 'venda: erro'; } }); };
// v3.07: lista do que o cliente tem guardado (sacolinha/separado), pra mandar pra ele
L.guardadoTexto = async (apelido, lista) => {
  // v3.59: quem insiste quando a planilha não responde é o gmText; aqui, leitura que falhou nunca vira "não tem nada" nem lista pela metade
  let sac; try { sac = await L.sfSacolinhaTotal(apelido); if (sac.resErro) throw sac.resErro; } catch (e) { L.ev({ tipo: 'guardado: erro planilha', msg: String(e) }); throw 'não consegui ler a planilha agora (' + e + ')'; }
  const res = sac && sac.reservas ? sac.reservas : [], totalRes = sac ? sac.totalRes || 0 : 0;
  const itens = [...sac.itens, ...res].slice(0, 30); // v3.58: vale a planilha, nunca a lista antiga dos clientes
  if (!itens.length) return { itens: [], txt: '', total: 0 };
  const total = sac ? sac.total : 0, Pn = sfPrimeiro(apelido);
  const txt = ['🤖 _Mensagem automática da malori TCG_', '', `Oi${Pn ? ', ' + Pn : ''}! Isso é o que está guardado com a gente pra você 🛍️`, '', ...itens.map(x => '• ' + x),
    ...(total > 0 ? ['', `Total das compras: *${sfBrl(total)}*`] : []), ...(sac && sac.falta > 0.004 ? (sac.falta < total - 0.004 ? [`Já pago: ${sfBrl(total - sac.falta)}`, `*Falta pagar: ${sfBrl(sac.falta)}*`] : [`*Ainda falta pagar: ${sfBrl(sac.falta)}*`]) : []), ...(totalRes > 0 ? [`${total > 0 ? '' : '\n'}Reservado (falta pagar): *${sfBrl(totalRes)}*`] : []), '', 'Quando quiser receber, é só falar "pode enviar" que eu já te passo o frete 📦'].join('\n');
  return { itens, txt, total }; };
L.guardadoTick = async () => {
  const p = L.previaSelf ? L.previaSelf() : [], cmd = p.find(x => /^\s*\/(guardado|sacolinha)\b/i.test(x)); if (!cmd) return null;
  const sig = cmd + '@' + (p.find(x => /^\d{1,2}:\d{2}$/.test(x)) || ''); if (sig === localStorage.malori_guard_sig) return null; localStorage.malori_guard_sig = sig; L.ev({ tipo: 'COMANDO', cmd });
  let arg = cmd.replace(/^\s*\/(guardado|sacolinha)\s*/i, '').trim(); const ver = /\s+ver$/i.test(arg); arg = arg.replace(/\s+ver$/i, '').trim();
  return L.lock(async () => {
    try {
      if (!arg) { await L.pv('🤖 *Guardado*\n• /guardado fulano · manda pro cliente a lista do que está guardado pra ele\n• /guardado fulano ver · só mostra aqui pra você\n• O cliente também recebe sozinho se perguntar no PV ("o que tenho guardado?", "minha sacolinha").'); return 'guardado: ajuda'; }
      const cs = L.sfAchar(await L.sfClientes(), arg);
      if (!cs.length) throw `não achei "${arg}" na aba Clientes`;
      if (cs.length > 1) throw `"${arg}" bate com ${cs.length} clientes: ${cs.slice(0, 6).map(c => c.apelido).join(', ')}.`;
      const c = cs[0], A = W.__auto, ck = A && A.key ? A.key(c.zap) : null, lista = ck && A.CLIENTS[ck] ? A.CLIENTS[ck].s : null;
      const g = await L.guardadoTexto(c.apelido, lista);
      if (!g.itens.length) throw `não tem nada guardado pra ${c.apelido} na planilha (sacolinha/separado/reservado)`;
      if (ver || !String(c.zap || '').replace(/\D/g, '')) { await L.pv(`🛍️ *Guardado do ${c.apelido}*${ver ? '' : ' (sem WhatsApp na aba Clientes, não mandei)'}\n\n` + g.txt.replace('🤖 _Mensagem automática da malori TCG_\n\n', '')); return 'guardado: ver'; }
      const H = W.__hidetag; if (!H || !H.pvNumero) throw 'o envio pelo WhatsApp não está pronto (recarrega a página)';
      const num = await H.pvNumero(c.zap, g.txt); L.ev({ tipo: 'GUARDADO enviado', cli: c.apelido });
      await L.pv(`🤖 Mandei pro ${c.apelido} (${num || c.zap}) o que está guardado ✅\n` + g.itens.map(x => '• ' + x).join('\n') + (g.total ? '\nTotal: ' + sfBrl(g.total) : '')); return 'guardado: enviado';
    } catch (x) { await L.pv('🤖 Guardado: ' + x); return 'guardado: erro'; } }); };
// ===== v3.51 (23/12/2026): pedido de avaliação quando o pacote é entregue =====
// De onde vem a entrega: aba Vendas (Entrega = "entregue" e código dos Correios em Envio / rastreio) e as etiquetas feitas aqui, pela SuperFrete.
// malori_aval = { ini, v: { código: quando }, cli: { apelido: quando pediu }, tent: { código: tentativas } }
const AV_K = 'malori_aval', AV_COD = /[A-Z]{2}\d{9}[A-Z]{2}/g, AV_DIAS = 7, AV_MAX = 4;
const avKey = q => semAc(q).replace(/~/g, '').trim();
L.avalGet = () => { const o = jLS(AV_K, {}); return { ini: o.ini || 0, v: o.v || {}, cli: o.cli || {}, tent: o.tent || {}, semLer: o.semLer || '' }; };
L.avalSet = o => { localStorage[AV_K] = JSON.stringify(o); };
L.avalTexto = c => { const Pn = sfPrimeiro(c.apelido) || sfPrimeiro(c.nome);
  return ['🤖 _Mensagem automática da malori TCG_', '', `Fala${Pn ? ', ' + Pn : ''}! Vi aqui que seu pacote chegou 📦🔥`, '', 'Topa deixar uma avaliação? É só escrever do seu jeito: uma frase sobre a compra e uma nota de 1 a 5. A gente faz o resto e coloca no site 😉', '',
    'Você pode:', '👉 responder aqui mesmo no meu PV, ou', '👉 copiar sua avaliação e postar no grupo com uma foto', '', '🎁 Postando no grupo *COM FOTO*, você garante os 5% de desconto na próxima compra pelo site.', '',
    '📸 A foto pode ser do que chegou, da abertura ou do hit.', '', 'No site vai só seu primeiro nome com a inicial do sobrenome. Valeu! 🙏'].join('\n'); };
// linhas da Vendas já entregues, com código. O filtro da aba esconde as entregues: se o CSV normal vier sem elas, lê pelo outro caminho
L.avalPlanilha = async () => {
  for (const url of [SF_BASE + '614636644', SF_BASE.replace('export?format=csv&gid=', 'gviz/tq?tqx=out:csv&headers=0&gid=') + '614636644']) {
    const t = await gmText(url + '&t=' + Date.now()); if (/^\s*<!DOCTYPE|<html/i.test(t)) throw 'o Google pediu login';
    const out = []; for (const r of csvParse(t)) if (r[1] && semAc(r[9]) === 'entregue') for (const cod of String(r[10] || '').toUpperCase().match(AV_COD) || []) if (!out.some(x => x.cod === cod)) out.push({ cod, cli: String(r[1]).trim() });
    if (out.length) return out; }
  return []; };
// etiquetas feitas pelo /etiqueta que a SuperFrete diz que foram entregues (até 40 dias)
L.avalSuperFrete = async () => {
  const out = []; if (!localStorage.malori_sf_token) return out;
  for (const e of L.sfPend()) { if (!e.fim || /cancel|expirou/i.test(e.fim) || Date.now() - e.ts > 40 * 864e5) continue;
    if (!e.entregue) { const i = await L.sf('GET', '/order/info/' + e.id); if (!i || !(/^(delivered|entregue)$/i.test(String(i.status || '')) || i.delivered_at)) continue;
      e.entregue = String(i.tracking || e.rastreio || e.id).toUpperCase(); const p = L.sfPend(), x = p.find(y => y.id === e.id); if (x) { x.entregue = e.entregue; L.sfSetPend(p); } }
    out.push({ cod: e.entregue, cli: e.cli }); }
  return out; };
// v3.68: compras já pagas (abas Vendas e Vendas Cartas, sem frete), somadas por cliente e dia, com o WhatsApp da aba Clientes. Usado pela Caça Pokémon
L.cacaCompras = async () => {
  const hData = r => /^data/.test(semAc(r[0])) && /cliente/.test(semAc(r[1])), por = {};
  const ler = async gid => { const t = await gmText(SF_BASE + gid + '&t=' + Date.now()); if (/^\s*<!DOCTYPE|<html/i.test(t)) throw 'o Google pediu login'; const rows = csvParse(t), hi = rows.findIndex(hData); if (hi < 0) throw 'a planilha voltou incompleta'; return rows.slice(hi + 1); };
  const soma = (data, cli, v) => { const m = String(data || '').match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})$/); if (!m || !cli || !(v > 0)) return; const ts = new Date(+m[3] < 100 ? 2000 + +m[3] : +m[3], m[2] - 1, +m[1], 12).getTime(), k = avKey(cli) + '|' + new Date(ts).toLocaleDateString('pt-BR'); (por[k] = por[k] || { k, cli: String(cli).trim(), ts, total: 0 }).total += v; };
  for (const r of await ler(614636644)) if (r[3] && semAc(r[7]) === 'pago' && !/^frete$/.test(semAc(r[3]))) soma(r[0], r[1], sfNum(r[12]));
  let d = '', cli = '', pag = ''; for (const r of await ler(1206548691)) { if (r[1]) { d = r[0]; cli = r[1]; pag = r[7]; } if (r[3] && semAc(pag) === 'pago') soma(d, cli, sfNum(r[10])); }
  const out = Object.values(por); for (const x of out) x.total = Math.round(x.total * 100) / 100; return out; };
L.cacaZap = async cli => { const c = (await L.sfClientes()).find(c => avKey(c.apelido) === avKey(cli)); return c ? String(c.zap || '').replace(/\D/g, '') : ''; };
L.avalManda = async (c, cods) => { const H = W.__hidetag; if (!H || !H.pvNumero || !H.ok()) throw 'o envio pelo WhatsApp não está pronto (recarrega a página)'; if (!String(c.zap || '').replace(/\D/g, '')) throw c.apelido + ' está sem WhatsApp na aba Clientes';
  const num = await H.pvNumero(c.zap, L.avalTexto(c)), o = L.avalGet(); o.cli[avKey(c.apelido)] = Date.now(); for (const k of cods) { o.v[k] = Date.now(); delete o.tent[k]; } L.avalSet(o);
  L.avalAvisaMesa(c.apelido, cods); L.ev({ tipo: 'AVALIAÇÃO pedida', cli: c.apelido }); return num || c.zap; };
// a mesa de Separação lê essa linha e para de pedir a mensagem de avaliação no card
L.avalAvisaMesa = (cli, cods) => { for (const k of cods.length ? cods : ['']) L.filaPlanilha(`Avaliacao;${String(cli).replace(/[|\n]/g, '/')}|${k}|${new Date().toISOString()}`); };
L.avalTick = async () => {
  const p = L.previaSelf ? L.previaSelf() : [], cmd = p.find(x => /^\s*\/avalia(r|cao|ção)(\s|$)/i.test(x));
  if (cmd) { const sig = cmd + '@' + (p.find(x => /^\d{1,2}:\d{2}$/.test(x)) || '');
    if (sig !== localStorage.malori_aval_sig) { localStorage.malori_aval_sig = sig; L.ev({ tipo: 'COMANDO', cmd }); const arg = cmd.replace(/^\s*\/\S+\s*/, '').trim();
      return L.lock(async () => { try {
        if (!arg) { await L.pv('🤖 *Avaliação*\n• Pacote dos Correios entregue: eu peço a avaliação sozinho, das 9h às 21h.\n• /avaliar fulano · pede agora (entrega em mãos, Uber...)\n• /pausa avaliacao · desliga'); return 'avaliação: ajuda'; }
        const cs = L.sfAchar(await L.sfClientes(), arg); if (!cs.length) throw `não achei "${arg}" na aba Clientes`; if (cs.length > 1) throw `"${arg}" bate com ${cs.length} clientes: ${cs.slice(0, 6).map(c => c.apelido).join(', ')}.`;
        const num = await L.avalManda(cs[0], []); await L.pv(`🤖 Pedi a avaliação pro ${cs[0].apelido} (${num}) ✅`); return 'avaliação: enviada'; }
        catch (x) { await L.pv('🤖 Avaliação: ' + x); return 'avaliação: erro'; } }); } }
  const agora = Date.now(), h = new Date().getHours(); if (agora - (L.avalUlt || 0) < 10 * 60000) return null;
  const off = !!(W.__nucleo && W.__nucleo.parado && W.__nucleo.parado('avaliacao')); if (!off && (h < 9 || h >= 21)) return null; L.avalUlt = agora;
  let o = L.avalGet(), ent; const comSF = !o.ini || agora - (L.avalSfUlt || 0) > 3 * 3600e3;
  try { ent = await L.avalPlanilha(); } catch (e) { L.ev({ tipo: 'avaliação: não li a planilha', msg: String(e) }); return null; }
  if (comSF) try { ent.push(...(await L.avalSuperFrete()).filter(x => !ent.some(y => y.cod === x.cod))); L.avalSfUlt = agora; } catch (e) { L.ev({ tipo: 'avaliação: SuperFrete', msg: String(e) }); if (!o.ini) return null; }
  o = L.avalGet();
  // 1ª vez: o que já estava entregue antes não recebe mensagem
  if (!o.ini) { if (!ent.length) { const d = new Date().toDateString(); if (o.semLer !== d) { o.semLer = d; L.avalSet(o); await L.lock(() => L.pv('🤖 ⚠️ Avaliação: não achei nenhuma venda entregue com código dos Correios na aba Vendas, então ainda não estou pedindo avaliação sozinho.')); } return null; }
    o.ini = agora; for (const x of ent) o.v[x.cod] = agora; L.avalSet(o); L.ev({ tipo: 'avaliação: ligada', jaEntregues: ent.length }); return null; }
  const novos = ent.filter(x => !o.v[x.cod]); if (!novos.length) return null;
  const marca = xs => { const q = L.avalGet(); for (const x of xs) { q.v[x.cod] = Date.now(); delete q.tent[x.cod]; } L.avalSet(q); };
  if (off) { marca(novos); return null; }
  const quem = [...new Set(novos.map(x => avKey(x.cli)))];
  // muita entrega de uma vez = a planilha foi mexida ou o filtro mudou: não sai mandando
  if (quem.length > AV_MAX) { marca(novos); return L.lock(async () => { await L.pv(`🤖 ⚠️ Avaliação: apareceram ${quem.length} clientes entregues de uma vez, então não mandei pra ninguém. Se for pra pedir: ${quem.map(q => '/avaliar ' + q).join(' · ')}`); return 'avaliação: muitos'; }); }
  L.avalUlt = agora - 8 * 60000; // tem mais gente ou precisa tentar de novo: volta em 2 min
  const meus = novos.filter(x => avKey(x.cli) === quem[0]), cods = meus.map(x => x.cod), cli = meus[0].cli;
  if (agora - (o.cli[quem[0]] || 0) < AV_DIAS * 864e5) { marca(meus); L.avalAvisaMesa(cli, cods); L.ev({ tipo: 'avaliação: já pedi faz pouco', cli }); return null; }
  return L.lock(async () => {
    let c; try { c = (await L.sfClientes()).find(x => avKey(x.apelido) === quem[0]); } catch (e) { L.ev({ tipo: 'avaliação: não li os clientes', msg: String(e) }); return 'avaliação: tento de novo'; }
    if (!c || !String(c.zap || '').replace(/\D/g, '')) { marca(meus); await L.pv(`🤖 O pacote do *${cli}* foi entregue (${cods.join(', ')}), mas ele está sem WhatsApp na aba Clientes. Não pedi a avaliação. Preenche o número e manda /avaliar ${cli}`); return 'avaliação: sem zap'; }
    try { const num = await L.avalManda(c, cods); await L.pv(`🤖 O pacote do *${c.apelido}* foi entregue (${cods.join(', ')}). Pedi a avaliação no PV dele (${num}) ✅`); return 'avaliação: enviada'; }
    catch (x) { const q = L.avalGet(), n = (q.tent[cods[0]] || 0) + 1; q.tent[cods[0]] = n; L.avalSet(q); L.ev({ tipo: 'avaliação: falhou', cli, tentativa: n, msg: String(x) }); if (n < 3) return 'avaliação: tento de novo';
      marca(meus); await L.pv(`🤖 ⚠️ O pacote do *${cli}* foi entregue, mas não consegui pedir a avaliação em 3 tentativas (${x}). Pra tentar de novo: /avaliar ${cli}`); return 'avaliação: erro'; } }); };
// ===== v3.47 (22/12/2026): o que o menu 🎴 usa (a tela dele fica na parte "Menu na tela") =====
// Nada aqui manda mensagem sozinho: quem manda é o clique de confirmação no menu.
const mnPlano = () => { const dv = L.divGet(); if (dv.dia !== hojeKey()) throw 'o plano de hoje ainda não foi montado'; dv.plano = dv.plano || {}; return dv; };
const mnParc = (g, e) => parceiroDe((e && e.g) || g) || { t: (e && e.g) || g };
const mnK8 = z => { const A = W.__auto; return (A && A.key && A.key(z)) || ''; };
const mnLimpa = x => String(x == null ? '' : x).replace(/[|\n]/g, '/').trim();
// carta avulsa sai 10% abaixo da Liga, menos estas três das Celebrações, com preço fixo (Gabriel, 23/12/2026)
const VENDA_FIXO = { '03/25': 172.9, '01/25': 136.5, '11/25': 40.04 };
L.mn = {
  brl, hm,
  // ---- divulgação do dia ----
  div: () => { const dv = L.divGet(), P = dv.dia === hojeKey() ? dv.plano || {} : {};
    return Object.keys(P).sort((a, b) => (P[a].t || 0) - (P[b].t || 0)).map(g => { const e = P[g], tirado = e.desistiu === 'cancelado por você';
      return { g, tema: TEMA_NOME[e.tema] || '', ico: TEMA_ICO[e.tema] || '', st: e.feito ? 'feito' : tirado ? 'tirado' : e.desistiu ? 'falhou' : e.ok ? 'liberado' : 'previa',
        hora: e.feito ? String(e.feito).split(' ').pop().slice(0, 5) : e.t ? hm(e.t) : '', motivo: tirado ? '' : e.desistiu || '', erros: e.feito ? 0 : e.erros || 0 }; }); },
  divSemPost: () => { const dv = L.divGet(), P = dv.dia === hojeKey() ? dv.plano || {} : {}; return PARCEIROS.filter(p => !P[p.t]).map(p => p.t); },
  // libera um post (ou devolve pro plano um que você tirou)
  divOk: g => { const dv = mnPlano(); let e = dv.plano[g]; if (!e) throw g + ' saiu do plano de hoje'; if (e.feito) throw g + ' já recebeu o post de hoje';
    if (e.desistiu) { delete dv.plano[g]; L.divAtualizar(dv); e = dv.plano[g]; if (!e) { L.divSet(dv); throw `${g} não tem mais post possível hoje (dia, horário ou tema)`; } }
    if (!e.ok) { e.ok = now(); mnRemarca(g, e, dv); } L.divSet(dv); L.ev({ tipo: 'MENU: divulgação liberada', grupo: g }); return `${g} liberado: ${TEMA_NOME[e.tema]} às ${hm(e.t)}`; },
  divOkTudo: () => { const dv = mnPlano(); let n = 0; for (const g in dv.plano) { const e = dv.plano[g]; if (e.ok || e.feito || e.desistiu) continue; e.ok = now(); mnRemarca(g, e, dv); n++; }
    L.divSet(dv); L.ev({ tipo: 'MENU: divulgação liberada', grupos: n }); return n ? `${n} post${n > 1 ? 's' : ''} liberado${n > 1 ? 's' : ''}` : 'Não tinha nada esperando'; },
  divTira: g => { const dv = mnPlano(), e = dv.plano[g]; if (!e) throw g + ' saiu do plano de hoje'; if (e.feito) throw g + ' já recebeu o post de hoje';
    e.ok = false; e.desistiu = 'cancelado por você'; L.divSet(dv); L.ev({ tipo: 'MENU: divulgação tirada', grupo: g }); return g + ' fora da divulgação de hoje'; },
  // o que vai sair e as regras do grupo que seriam furadas se postar agora
  divPreve: g => { const dv = mnPlano(), e = dv.plano[g]; if (!e) throw g + ' saiu do plano de hoje'; if (e.feito) throw g + ' já recebeu o post de hoje';
    const p = mnParc(g, e), tema = TEMA_NOME[e.tema] ? e.tema : (L.divOpcao(p, dv) || {}).tema; if (!tema) throw `${g} não tem tema possível agora`;
    const falta = L.divTemaExiste(tema, dv, p); if (falta) throw falta;
    const h = new Date().getHours() + new Date().getMinutes() / 60, av = [];
    if (!(p.pode || '').includes(LETRA[tema])) av.push('esse grupo não libera ' + TEMA_NOME[tema].toLowerCase());
    if (p.dias && !p.dias.includes(new Date().getDay())) av.push('esse grupo não aceita post hoje');
    if (h < (p.de || 0) || h > (p.ate || 24)) av.push(`o horário desse grupo é das ${p.de || 10}h às ${String(p.ate || 21.5).replace('.5', 'h30')}${p.ate ? 'h' : ''}`);
    return { tema, nome: TEMA_NOME[tema], avisos: av, texto: tema === 'leilao' ? L.divTexto() : L.divTextoDe(tema, dv, p) }; },
  divJa: async (g, tema) => { const dv = mnPlano(), e = dv.plano[g] || {}; if (e.feito) throw g + ' já recebeu o post de hoje';
    dv.plano[g] = { tema, t: Date.now(), ok: now(), forcado: true, g: e.g || g }; L.divSet(dv); L.ev({ tipo: 'MENU: divulgação agora', grupo: g, tema });
    const r = await L.divPostar(g), e2 = (L.divGet().plano || {})[g] || {}; if (e2.feito) return `✅ Postado em ${g}`;
    throw `não consegui postar em ${g} (${e2.desistiu || r || 'erro'})` + (e2.desistiu ? '' : '. Tento de novo sozinho em alguns minutos'); },
  // ---- grupos dos parceiros ----
  parceiros: () => { const gs = L.gruposWA(); return PARCEIROS.map(p => { const g = L.parcGrupo(p, gs), v = jL(PARC_IDS, {})[p.t] || {}; return { t: p.t, nome: g ? g.nome : '', antes: g && v.antes ? v.antes : '' }; }); },
  grupos: t => { const ws = chaveN(t).split(' ').filter(w => w.length > 2 && !/^(tcg|cards?|store|house|pokemons?|leilao|leiloes|cartas|grupo|chat|hub)$/.test(w)), usado = Object.entries(jL(PARC_IDS, {}));
    return L.gruposWA().filter(g => !g.saiu && ![GRUPO_LOJA.grupo, DIV_TESTE.t].some(x => chaveN(x) === chaveN(g.nome))).map(g => ({ ...g, de: (usado.find(([k, x]) => k !== t && x.id === g.id) || [''])[0], perto: ws.filter(w => chaveN(g.nome).includes(w)).length })).sort((a, b) => b.perto - a.perto || a.nome.localeCompare(b.nome)); },
  acha: (nome, q) => chaveN(q).split(' ').every(w => chaveN(nome).includes(w)),
  ligaGrupo: (t, id) => { const g = L.gruposWA().find(x => x.id === id); if (!PARCEIROS.some(p => p.t === t) || !g) throw 'esse grupo não está mais na lista'; const ids = jL(PARC_IDS, {}), o = Object.entries(ids).find(([k, x]) => k !== t && x.id === id); if (o) throw `esse grupo já está ligado a ${o[0]}`;
    ids[t] = { id, nome: g.nome, manual: true }; localStorage[PARC_IDS] = JSON.stringify(ids); L.ev({ tipo: 'MENU: grupo do parceiro escolhido', grupo: t, nome: g.nome }); return `✅ ${t} agora é o grupo "${g.nome}". Se mudar de nome de novo, eu continuo achando.`; },
  // ---- cobrança dos leilões ----
  cobAbertos: async () => { const o = {}; for (const x of await L.cobrancaDados()) if (x.aberto) (o[x.quem] = o[x.quem] || []).push(x);
    return Object.entries(o).map(([quem, xs]) => ({ quem, total: Math.round(xs.reduce((s, x) => s + x.falta, 0) * 100) / 100, cartas: xs.map(x => `${x.carta} (${brl(x.falta)})`) })).sort((a, b) => b.total - a.total); },
  cobPrevia: async quem => { await L.lock(() => L.cobrarComando(quem)); const pe = jL(COBRAR_ENV, null); if (!pe || pe.lista.length !== 1 || pe.lista[0].quem !== quem) return null; return { ts: pe.ts, texto: pe.lista[0].txt }; },
  cobManda: (quem, ts) => { const pe = jL(COBRAR_ENV, null); if (!pe || pe.ts !== ts || pe.lista.length !== 1 || pe.lista[0].quem !== quem) throw 'a prévia mudou, abre de novo'; return L.lock(() => L.cobrarComando('ok')); },
  // ---- cliente ----
  clientes: () => L.sfClientes(),
  achaTel: (cs, tel) => { const k = mnK8(tel); return k ? cs.filter(c => soD(c.zap).length >= 8 && mnK8(c.zap) === k) : []; },
  achaNome: (cs, n) => cs.filter(c => semAc(c.apelido) === semAc(n)),
  falta: c => [['nome', 'nome completo'], ['cpf', 'CPF'], ['cep', 'CEP'], ['end', 'endereço'], ['cid', 'cidade']].filter(([k]) => !String(c[k] || '').trim()).map(x => x[1]),
  guardado: async c => { const s = await L.sfSacolinhaTotal(c.apelido); if (s.resErro) throw s.resErro; return { itens: [...s.itens, ...(s.reservas || [])], total: s.total, falta: s.falta, reservado: s.totalRes || 0 }; },
  guardPrevia: async c => { const A = W.__auto, k = mnK8(c.zap), g = await L.guardadoTexto(c.apelido, k && A.CLIENTS[k] ? A.CLIENTS[k].s : null); if (!g.itens.length) throw 'não tem nada guardado pra ' + c.apelido; return g; },
  guardManda: (c, g) => L.lock(async () => { const H = U.__hidetag; if (!H || !H.ok()) throw 'o envio pelo WhatsApp não está pronto (recarrega a página)'; if (!soD(c.zap)) throw c.apelido + ' está sem WhatsApp na planilha';
    await H.pvNumero(c.zap, g.txt); L.ev({ tipo: 'GUARDADO enviado', cli: c.apelido }); await L.pv(`🤖 Mandei pro ${c.apelido} o que está guardado ✅ (pelo menu)\n` + g.itens.map(x => '• ' + x).join('\n')); return 'Mandei pro ' + c.apelido + ' ✅'; }),
  avalPrevia: c => L.avalTexto(c),
  avalManda: c => L.lock(async () => { const num = await L.avalManda(c, []); await L.pv(`🤖 Pedi a avaliação pro ${c.apelido} (${num}) ✅ (pelo menu)`); return 'Mandei pro ' + c.apelido + ' ✅'; }),
  fretePrevia: async c => { const d = soD(c.cep); if (d.length !== 8) throw c.apelido + ' está sem CEP na planilha'; if (!soD(c.zap)) throw c.apelido + ' está sem WhatsApp na planilha';
    delete localStorage.malori_sf_env; const t = await L.sfCotarTexto(d, c.apelido, null, { zap: c.zap, end: [c.end, c.cid, 'CEP ' + c.cep].filter(Boolean).join(' · ') }), pe = jL('malori_sf_env', null);
    if (!pe) throw String(t || 'não consegui cotar').replace(/^💰 Frete: /, ''); return { ts: pe.ts, texto: pe.txt, resumo: String(t).split('\n\n*Prévia')[0].replace(/\*/g, '') }; },
  freteManda: (c, ts) => { const pe = jL('malori_sf_env', null); if (!pe || pe.ts !== ts || pe.cli !== c.apelido) throw 'a cotação mudou, cota de novo'; return L.lock(() => L.sfMandarCore()); },
  // ---- cadastro ----
  apelido: (nome, tel) => { const pn = L.primeiroNome(nome || ''), f = soD(tel).slice(-4); return pn ? pn + (f ? ' ' + f : '') : ''; },
  lerDados: texto => { const g = { falta: ['nome', 'cpf', 'cep', 'rua', 'num', 'bairro', 'cidade'] }, t = String(texto || '').split('\n').filter(x => /\d|:/.test(x) || !/\b(sim|isso|oi+|ola|opa|bom dia|boa tarde|boa noite|obrigad[oa]|valeu|pode|quero|segue|meus dados|tudo bem)\b/.test(semAc(x))).join('\n'), avisos = L.sfLerDados(g, t); return { g, avisos }; },
  cep: c => L.sfViaCep(c),
  // f = campos do formulário; velho = cliente que já está na planilha (só completa o que está vazio)
  cadastrar: async (f, velho) => {
    const v = {}; for (const k in f) v[k] = typeof f[k] === 'string' ? f[k].replace(/\s+/g, ' ').trim() : f[k];
    const apelido = velho ? velho.apelido : v.apelido; if (!apelido) throw 'falta como você quer chamar o cliente';
    let zap = ''; if (v.zap) { const d = foneVale(v.zap); zap = d ? '55' + d : v.telChat && soD(v.zap).slice(-10) === soD(v.telChat).slice(-10) ? soD(v.telChat) : ''; if (!zap) throw 'o WhatsApp precisa ter DDD e o número certo'; }
    if (v.nome && (!/^[\p{L}' .-]{5,60}$/u.test(v.nome) || v.nome.split(' ').length < 2)) throw 'o nome completo precisa ter nome e sobrenome, sem números';
    if (v.cpf && !cpfVale(v.cpf)) throw 'esse CPF não fecha, confere os números';
    if (v.cep && soD(v.cep).length !== 8) throw 'o CEP tem que ter 8 números';
    let end = ''; if (v.rua || v.num || v.bairro || v.cid || v.uf || v.compl) { const fal = [['cep', 'CEP'], ['rua', 'rua'], ['num', 'número'], ['bairro', 'bairro'], ['cid', 'cidade'], ['uf', 'estado']].filter(([k]) => !v[k]).map(x => x[1]);
      if (fal.length) throw 'no endereço falta ' + fal.join(', '); if (!/^[a-z]{2}$/i.test(v.uf)) throw 'o estado é a sigla, tipo SP'; end = [v.rua, v.num, v.compl, v.bairro].filter(Boolean).join(', ') + ', ' + v.cid + '/' + v.uf.toUpperCase(); }
    if (!velho && !zap && !v.cpf) throw 'preciso do WhatsApp ou do CPF, pra não duplicar cliente';
    if (velho && !zap && !v.nome && !v.cpf && !v.cep) throw 'preenche pelo menos um campo';
    // confere na planilha de agora: não duplica nem mistura dois clientes
    const cs = await L.sfClientes(), cpf = soD(v.cpf), dono = cs.find(c => (zap && mnK8(c.zap) === mnK8(zap)) || (cpf && soD(c.cpf) === cpf));
    if (dono && (!velho || semAc(dono.apelido) !== semAc(velho.apelido))) throw `esse ${zap && mnK8(dono.zap) === mnK8(zap) ? 'WhatsApp' : 'CPF'} já é do cliente "${dono.apelido}"`;
    if (!velho && cs.some(c => semAc(c.apelido) === semAc(apelido))) throw `já tem um cliente chamado "${apelido}", usa outro nome`;
    const env = jL('malori_menu_cad', {}); for (const k in env) if (Date.now() - env[k].ts > 864e5) delete env[k];
    if (!velho && (env[semAc(apelido)] || (zap && Object.values(env).some(x => x.k && x.k === mnK8(zap))))) throw 'esse cadastro já foi mandado, espera ele aparecer na planilha';
    if (!velho) { L.filaPlanilha('Cliente;' + [apelido, zap ? '+' + zap : '', '', '', v.obs || 'cadastrado pelo menu'].map(mnLimpa).join('|')); if (zap) L.lembraNovo(zap, apelido); env[semAc(apelido)] = { ts: Date.now(), k: zap ? mnK8(zap) : '' }; localStorage.malori_menu_cad = JSON.stringify(env); }
    if (v.nome || cpf || v.cep || end || (velho && zap)) L.filaPlanilha('Envio;' + [apelido, zap ? '+' + zap : '', v.nome, cpf ? cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4') : '', v.cep ? soD(v.cep).replace(/(\d{5})(\d{3})/, '$1-$2') : '', end, '', '', 'pelo menu'].map(mnLimpa).join('|'));
    L.ev({ tipo: velho ? 'MENU: cadastro completado' : 'MENU: cliente cadastrado', cli: apelido });
    let r = `✅ ${apelido} ${velho ? 'completado' : 'cadastrado'}. Entra na planilha em até 5 minutos.`;
    if (!velho && v.agenda && zap) { try { const s = await U.__hidetag.salvarContato(zap, apelido); r += s === 'salvo' ? '\nContato salvo no WhatsApp.' : '\nContato: ' + s + '.'; } catch (e) { r += `\n⚠️ Não salvei o contato no WhatsApp (${e}).`; } }
    return r; },
  // ---- venda (v3.56): vai pra fila "Venda;{...}" e a mesa de Separação, quando está aberta, lança na planilha e cria o card ----
  estoque: async () => {
    const [E, C] = (await Promise.all(['777007', '961244744'].map(g => gmText(SF_BASE + g + '&t=' + Date.now())))).map(t => { if (/^\s*<!DOCTYPE|<html/i.test(t)) throw 'o Google pediu login (abre a planilha neste Chrome logado na sua conta e tenta de novo)'; return csvParse(t); });
    const corpo = (rows, col, nome) => { const i = rows.findIndex(r => semAc(r[col]).startsWith(nome)); if (i < 0) throw 'não achei o cabeçalho do estoque na planilha'; return rows.slice(i + 1); }, n = v => dinheiro(v) || 0;
    const out = corpo(E, 0, 'produto').filter(r => String(r[0] || '').trim() && n(r[4]) > 0).map(r => ({ t: 'l', n: r[0].trim(), cod: '', estado: '', idioma: '', est: n(r[4]), p: n(r[5]), cu: n(r[6]) })), m = {};
    for (const r of corpo(C, 2, 'carta')) { if (!String(r[2] || '').trim() || semAc(r[9]) === 'vendida') continue; const x = { t: 'c', n: r[2].trim(), cod: String(r[3] || '').trim(), estado: String(r[4] || '').trim() || 'NM', idioma: String(r[5] || '').trim() }, k = [x.n, x.cod, x.estado, x.idioma].map(semAc).join('|'), q = n(r[6]) || 1;
      const o = m[k] || (m[k] = { ...x, est: 0, cuT: 0, liga: n(r[8]) }); o.est += q; o.cuT += n(r[7]); }
    for (const o of Object.values(m)) { const c2 = o.cod.replace(/[()\s]/g, ''); out.push({ ...o, cu: Math.round(o.cuT / o.est * 100) / 100, p: (o.estado === 'NM' && VENDA_FIXO[c2]) || Math.round(o.liga * 90) / 100 }); }
    return out.map(x => ({ ...x, k: chaveN(x.n + ' ' + x.cod.replace(/[()]/g, '') + ' ' + x.idioma) })); },
  achaItem: (es, q) => { const w = chaveN(q).split(' ').filter(Boolean); return w.length ? es.filter(x => w.every(y => x.k.includes(y))).slice(0, 12) : []; },
  vender: v => { if (!v.cli) throw 'falta o cliente'; if (!v.its.length) throw 'falta escolher o que vendeu';
    for (const x of v.its) { if (!(x.q >= 1)) throw 'confere a quantidade de ' + x.n; if (x.q > x.est) throw `só tem ${x.est} de ${x.n} em estoque`; if (!(x.pr >= 0) || x.pr === null) throw 'falta o preço de ' + x.n; }
    if (!localStorage.malori_leilao_form) throw 'o envio pra planilha não está configurado neste navegador';
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    L.filaPlanilha('Venda;' + JSON.stringify({ id, ts: Date.now(), cli: v.cli, canal: v.canal, pago: !!v.pago, ent: v.ent, fr: v.fr, fc: v.fc, its: v.its.map(x => ({ t: x.t, n: x.n, cod: x.cod, estado: x.estado, idioma: x.idioma, q: x.q, pr: x.pr })) }));
    L.ev({ tipo: 'MENU: venda lançada', cli: v.cli, itens: v.its.length }); return `✅ Venda de ${v.cli} mandada. Entra na planilha e vira card na Separação assim que a mesa estiver aberta (até 5 minutos).`; },
  filaN: () => jL('malori_leilao_fila', []).length };
// liberado depois da hora: ganha horário novo no resto do dia (igual ao /divulga ok)
const mnRemarca = (g, e, dv) => { if (e.t >= Date.now() + 2 * 60000 || e.forcado) return; const o = L.divOpcao(mnParc(g, e), dv, e.g && e.g !== g ? (dv.plano[e.g] || {}).tema : undefined); if (o && o.tema === e.tema) e.t = Math.round(o.a + Math.random() * (o.b - o.a)); };
// v3.15: /liga — lê a página da carta na Liga (HTML) e resume preço por idioma/estado
const ligaJson = (h, nome) => {
  const m = h.match(new RegExp('var\\s+' + nome + '\\s*=\\s*([\\[{])')); if (!m) return null;
  let i = m.index + m[0].length - 1, d = 0, str = false, esc = false; const ini = i;
  for (; i < h.length; i++) { const ch = h[i];
    if (str) { if (esc) esc = false; else if (ch === '\\') esc = true; else if (ch === '"') str = false; continue; }
    if (ch === '"') str = true; else if (ch === '[' || ch === '{') d++; else if (ch === ']' || ch === '}') { d--; if (!d) break; } }
  try { return JSON.parse(h.slice(ini, i + 1)); } catch (e) { return null; }
};
const LIGA_IDI = { pt: [8, 11], portugues: [8, 11], br: [8, 11], en: [2], ing: [2], ingles: [2], jp: [6], ja: [6], jap: [6], japones: [6], cn: [10, 12], chi: [10, 12], chines: [10, 12], tw: [10], kr: [7], ko: [7], coreano: [7], es: [3], espanhol: [3], fr: [4], frances: [4], de: [1], alemao: [1], it: [5], italiano: [5] };
const LIGA_EST = { m: 1, nm: 2, sp: 3, mp: 4, hp: 5, d: 6 };
L.ligaParse = (h, cod, idis, est) => {
  const eds = ligaJson(h, 'cards_editions'), stock = ligaJson(h, 'cards_stock') || [], langs = ligaJson(h, 'dataLanguage') || [], extras = ligaJson(h, 'dataExtras') || [], quals = ligaJson(h, 'dataQuality') || [];
  if (!eds || !eds.length) return null;
  const num = String(cod || '').split('/')[0].replace(/\D/g, '').replace(/^0+/, '');
  const ed = eds.find(e => String(e.num || '').replace(/\D/g, '').replace(/^0+/, '') === num) || eds[0];
  const lang = id => (langs.find(l => +l.id === +id) || {}).acron || '?', ext = id => +id === 0 ? 'Normal' : (extras.find(x => +x.id === +id) || {}).label || 'extra ' + id;
  const qual = id => (quals.find(q => +q.id === +id) || {}).acron || '?';
  const ent = t => { try { const x = document.createElement('textarea'); x.innerHTML = String(t || ''); return x.value; } catch (e) { return String(t || ''); } }; // v3.18: Her&oacute;is → Heróis
  const doEd = stock.filter(s => String(s.idEdicao) === String(ed.id));
  const noIdi = doEd.filter(s => idis.includes(+s.idioma)), noEst = noIdi.filter(s => +s.qualid > 0 && +s.qualid <= est);
  // a lista vem do mais barato pro mais caro; a Liga esconde o preço de parte dos anúncios
  const porExt = {};
  const comum = /^(comum|incomum|rara)( holo\S*)?$/i.test(((ed.rarid || {}).label || '').trim()) || !(ed.rarid || {}).label, JUNTA = [0, 2, 3]; // v3.18: fora de carta comum, Normal/Foil/Reverse é tudo a mesma coisa
  const chaveExt = x => !comum && JUNTA.includes(+x || 0) ? -1 : (+x || 0), ext0 = ext;
  for (const s of noEst) { const k = chaveExt(s.extras), o = porExt[k] = porExt[k] || { n: 0, primeiroVisivel: null, menorVisivel: null };
    o.n++; const v = s.precoFinal ? +s.precoFinal : null; if (o.n === 1) o.primeiroVisivel = v;
    if (v != null && (o.menorVisivel == null || v < o.menorVisivel)) o.menorVisivel = v; }
  let geral = Object.entries(ed.price || {}).map(([k, p]) => ({ k: chaveExt(k), tipo: ext0(k), menor: +p.p, medio: +p.m, maior: +p.g }));
  if (!comum) { const js = geral.filter(g => g.k === -1); if (js.length) geral = [{ k: -1, tipo: 'Carta', menor: Math.min(...js.map(g => g.menor)), medio: Math.min(...js.map(g => g.medio)), maior: Math.max(...js.map(g => g.maior)) }, ...geral.filter(g => g.k !== -1)]; }
  const outrosIdi = {}; for (const s of doEd) if (!idis.includes(+s.idioma)) outrosIdi[lang(s.idioma)] = (outrosIdi[lang(s.idioma)] || 0) + 1;
  return { nome: ent((h.match(/<title>([^<|]*)/i) || [])[1].trim()), edicao: ent(ed.name), sigla: ed.code, raridade: (ed.rarid || {}).label || '',
    img: ed.img ? (String(ed.img).startsWith('//') ? 'https:' + ed.img : ed.img) : null, nIdi: noIdi.length, nEst: noEst.length,
    porExt: Object.entries(porExt).map(([k, o]) => ({ tipo: +k === -1 ? 'Carta' : ext0(k), ...o })), geral, comum, outrosIdi, estAcr: qual(est), varias: eds.length > 1 };
};
// v3.19: a resposta do /liga fica numa função só (seu PV e grupos). grupo = true → versão pro cliente (sem preço do site, com estoque da loja)
const LIGA_AJ = '🤖 *Liga*\n• /liga nome código idioma [estado]\n• ex.: /liga Charizard ex 125/197 pt · /liga 125/197 · /liga Pikachu 001/024 en sp\n• idioma: pt (padrão), en, jp, chines, coreano, es, fr, de, it · estado: nm (padrão), m, sp, mp, hp, d';
L.ligaResposta = async (argStr, grupo) => {
  const nz = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const toks = String(argStr || '').trim().split(/\s+/).filter(Boolean);
  let idis = LIGA_IDI.pt, idiNome = 'PT', est = 2;
  for (let k = 0; k < 2 && toks.length; k++) { const t = nz(toks[toks.length - 1]);
    if (LIGA_EST[t] && toks.length > 2) { est = LIGA_EST[t]; toks.pop(); continue; }
    if (LIGA_IDI[t]) { idis = LIGA_IDI[t]; idiNome = t.toUpperCase().slice(0, 7); toks.pop(); continue; } break; }
  const ci = toks.map(t => /\d/.test(t)).lastIndexOf(true);
  const AJ = grupo ? '🤖 _Mensagem automática da malori TCG_\n\nPra consultar uma carta na Liga: */liga nome código idioma*\nEx.: /liga Charizard ex 125/197 pt · /liga 125/197 en' : LIGA_AJ;
  if (ci < 0) return { txt: AJ, ajuda: true };
  const cod = toks[ci].replace(/[()]/g, ''), nome = toks.filter((t, i) => i !== ci).join(' ').replace(/\s*\([^)]*\)/g, '').trim();
  const url = nome ? L.ligaPage(nome, cod) : 'https://www.ligapokemon.com.br/?view=cards/card&tipo=1&card=' + encodeURIComponent(cod); // v3.16: só código vale
  const f2 = v => 'R$ ' + v.toFixed(2).replace('.', ','), site = v => f2(Math.floor(v * 0.9 * 100) / 100), cab = grupo ? ['🤖 _Mensagem automática da malori TCG_', ''] : [];
  let h; try { h = await gmText(url); } catch (e) { return { txt: (grupo ? cab.join('\n') : '🤖 ') + 'A Liga não respondeu agora (' + e + '). Tenta de novo daqui a pouco.' }; }
  const r = L.ligaParse(h, cod, idis, est);
  if (!r) { const img = nome ? await L.ligaImgDe(nome, cod).catch(() => null) : null;
    return { img, txt: [...cab, `${grupo ? '' : '🤖 '}*Liga · ${nome ? nome + ' ' : ''}${cod}*`, `Não achei a página exata dessa carta (a Liga mostrou uma lista: ${nome ? 'nome diferente ou ' : ''}o código existe em mais de uma edição${nome ? '' : '; manda com o nome também, ex.: /liga Pikachu ' + cod}). Confere aqui:`, url].join('\n') }; }
  const L1 = [...cab, `🃏 *${r.nome}*`, `${r.edicao} (${r.sigla})${r.raridade ? ' · ' + r.raridade : ''}${r.varias ? ' · ⚠️ esse código tem mais de uma edição, peguei a do nº ' + cod : ''}`, ''];
  const outros = Object.entries(r.outrosIdi).map(([k, n]) => `${k} ${n}`).join(' · ');
  if (!r.nEst) {
    L1.push(`❌ Nenhum anúncio em ${idiNome} ${r.estAcr} (ou melhor) na Liga${grupo ? '' : ' → *preço a combinar*'}${r.nIdi ? ` (em ${idiNome} tem ${r.nIdi} em estado pior)` : ''}`);
    if (r.geral.length) L1.push('', 'Referência geral da Liga (menor · médio · maior):', ...r.geral.map(g => `• ${g.tipo}: ${f2(g.menor)} · ${f2(g.medio)} · ${f2(g.maior)}`));
  } else {
    L1.push(`🌐 ${idiNome} · ${r.estAcr} ou melhor: ${r.nEst} anúncio${r.nEst > 1 ? 's' : ''}`, '');
    for (const e of r.porExt) { const g = r.geral.find(x => x.tipo === e.tipo), menor = e.primeiroVisivel != null ? e.primeiroVisivel : g ? g.menor : e.menorVisivel;
      L1.push(`• *${e.tipo}* (${e.n}): menor ${menor != null ? '*' + f2(menor) + '*' : 'escondido pela Liga'}${e.primeiroVisivel == null && g ? ' (geral, todos os idiomas)' : ''}${menor != null && !grupo ? ' → site ' + site(menor) : ''}${g ? ` · médio ${f2(g.medio)}` : ''}`);
      if (e.primeiroVisivel == null) L1.push(`   ${idiNome}: o mais barato está com preço escondido pela Liga${e.menorVisivel != null ? `; menor visível em ${idiNome}: ${f2(e.menorVisivel)}` : ''}`); }
  }
  if (outros) L1.push('', 'Outros idiomas: ' + outros);
  if (grupo) { // tem na loja?
    try { const cn = x => String(x || '').replace(/[()\s]/g, '').replace(/^0+/, '').toLowerCase(), ik = idiomaChave(idiNome === 'CHINES' || idiNome === 'CHI' || idiNome === 'CN' || idiNome === 'TW' ? 'CN' : idiNome === 'JAPONES' || idiNome === 'JAP' ? 'JP' : idiNome === 'INGLES' || idiNome === 'ING' ? 'EN' : idiNome === 'COREANO' ? 'KR' : idiNome);
      const tem = (await L.candidatas()).filter(c => c.reservado !== 'sim' && cn(c.codigo) === cn(cod) && idiomaChave(c.idioma) === ik);
      if (tem.length) L1.push('', `✅ *Tem na malori TCG* (${[...new Set(tem.map(c => c.estado || 'NM'))].join(', ')})! Chama no PV ou confere no site: https://tinyurl.com/maloritcg`); } catch (e) { L.ev({ tipo: 'liga grupo: estoque não lido', msg: String(e) }); } }
  L1.push('', '🔗 ' + url, '_imagem ilustrativa (Liga)_');
  return { txt: L1.join('\n'), img: r.img };
};
L.ligaMandar = async (res, dest) => { // dest: undefined = seu PV · {t, chk} = grupo
  if (res.img) { try { const b = await gmBlob(res.img); await L.sendFoto(new File([b], 'liga.jpg', { type: b.type || 'image/jpeg' }), res.txt, dest || true); return true; } catch (e) { L.ev({ tipo: 'liga: foto falhou', msg: String(e) }); } }
  if (!dest) return L.pv(res.txt);
  await L.closePanel(); if (!await L.openChat(dest.t, dest.chk)) throw 'não abri ' + dest.t; return L.sendHere(res.txt, dest.chk);
};
L.ligaCmdTick = async () => {
  const p = L.previaSelf ? L.previaSelf() : [], cmd = p.find(x => /^\s*\/liga\b/i.test(x)); if (!cmd) return null;
  const sig = cmd + '@' + (p.find(x => /^\d{1,2}:\d{2}$/.test(x)) || ''); if (sig === localStorage.malori_liga_sig) return null; localStorage.malori_liga_sig = sig; L.ev({ tipo: 'COMANDO', cmd });
  return L.lock(async () => { try { const res = await L.ligaResposta(cmd.replace(/^\s*\/liga\s*/i, ''), false); await L.ligaMandar(res); return 'liga: ok'; }
    catch (x) { await L.pv('🤖 Liga: ' + x + '\n\n' + LIGA_AJ); return 'liga: erro'; } });
};
// v3.19: /liga nos grupos (qualquer pessoa manda e o script responde no grupo). Lê as mensagens pelos módulos do WhatsApp, sem abrir o grupo.
const LIGA_GRUPOS = [{ nome: 'Trubby x Malori', chk: 'Trubby x Malori' }, { nome: 'MALORI TCG', chk: 'MALORI TCG' }];
L.ligaGrupoTick = async () => {
  if (W.__nucleo && W.__nucleo.parado && W.__nucleo.parado('liga')) return null;
  const H = W.__hidetag; if (!H || !H.chat) return null;
  let st = {}; try { st = JSON.parse(localStorage.malori_liga_grp || '{}'); } catch (e) {}
  const agora = Date.now(); st.desde = st.desde || {}; st.quem = st.quem || {}; st.hora = (st.hora || []).filter(t => agora - t < 3600e3);
  for (const g of LIGA_GRUPOS) {
    let chat; try { chat = H.chat(g.nome); } catch (e) { continue; }
    if (!st.desde[g.nome]) { st.desde[g.nome] = agora; localStorage.malori_liga_grp = JSON.stringify(st); continue; } // 1ª vez: não responde coisa antiga
    const ms = (chat.msgs && chat.msgs.getModelsArray ? chat.msgs.getModelsArray() : []).filter(m => m.t * 1000 > st.desde[g.nome] && /^\s*\/liga\b/i.test(String(m.body || m.caption || '')));
    if (!ms.length) continue;
    const m = ms.sort((a, b) => a.t - b.t)[0]; st.desde[g.nome] = m.t * 1000; localStorage.malori_liga_grp = JSON.stringify(st);
    const autorId = String((m.author && m.author._serialized) || (m.id && m.id.fromMe ? 'eu' : '?')), so = m.senderObj || {};
    const primeiro = String(so.pushname || m.notifyName || so.verifiedName || '').replace(/^[~\s]+/, '').trim().split(/\s+/)[0] || 'alguém';
    if (agora - (st.quem[autorId] || 0) < 30000 || st.hora.length >= 30) { L.ev({ tipo: 'liga grupo: ignorado (muitos pedidos)', grupo: g.nome, autor: primeiro }); continue; }
    st.quem[autorId] = agora; st.hora.push(agora); localStorage.malori_liga_grp = JSON.stringify(st);
    const arg = String(m.body || m.caption || '').replace(/^\s*\/liga\s*/i, ''); L.ev({ tipo: 'COMANDO no grupo', grupo: g.nome, autor: primeiro, cmd: '/liga ' + arg });
    return L.lock(async () => {
      try { const res = await L.ligaResposta(arg, true); if (!res.ajuda) res.txt = res.txt.replace('\n\n', `\n\n🔎 Pedido de *${primeiro}*\n\n`);
        await L.ligaMandar(res, { t: chat.formattedTitle || g.nome, chk: g.chk }); return 'liga grupo: ok'; }
      catch (x) { L.ev({ tipo: 'liga grupo: erro', msg: String(x) }); try { await H.responder(g.nome, q => q === m, '🤖 _Mensagem automática da malori TCG_\n\nNão consegui consultar a Liga agora 😕 Tenta de novo daqui a pouco.'); } catch (e) {} return 'liga grupo: erro'; } });
  }
  localStorage.malori_liga_grp = JSON.stringify(st); return null;
};
L.etiquetaTick = async () => {
  if (W.__nucleo && W.__nucleo.parado && W.__nucleo.parado('etiqueta')) return null;
  // v3.37: lê os comandos direto das suas mensagens (não perde se você mandar outra coisa depois nem se a lista estiver fora da tela); a prévia da lista fica de reserva
  const RC = /^\s*\/(etiquetas?|fretes?|cotar)\b/i, nk = x => String(x).replace(/\s+/g, ' ').trim().toLowerCase(), nuc = W.__nucleo;
  const feitos = jLS('malori_sf_feitos', []).filter(x => Date.now() - x.ts < 24 * 3600e3);
  const p = L.previaSelf ? L.previaSelf() : [], pc = p.find(x => RC.test(x)), ph = p.find(x => /^\d{1,2}:\d{2}$/.test(x)) || '';
  const cand = (nuc && nuc.selfMsgs ? nuc.selfMsgs(10) : []).filter(m => RC.test(m.txt)).map(m => ({ c: m.txt, h: nuc.hhmm(m.t) })); if (pc) cand.push({ c: pc, h: ph });
  const ja = x => (x.c + '@' + x.h) === localStorage.malori_sf_sig || feitos.some(f => f.c === nk(x.c) && (f.h === x.h || ((!f.h || !x.h) && Date.now() - f.ts < 15 * 60000)));
  const novo = cand.find(x => !ja(x)), cmd = novo && novo.c;
  if (cmd) { feitos.push({ c: nk(cmd), h: novo.h, ts: Date.now() }); localStorage.malori_sf_feitos = JSON.stringify(feitos.slice(-30)); localStorage.malori_sf_sig = cmd + '@' + novo.h; L.ev({ tipo: 'COMANDO', cmd });
    const arg = cmd.replace(/^\s*\/(etiquetas?|fretes?|cotar)\s*/i, '').trim();
    return /^\s*\/(frete|cotar)/i.test(cmd) ? L.sfFrete(arg) : L.sfComando(arg); }
  { const nv = await L.sfNovoTick(); if (nv) return nv; } // v3.35: resposta com os dados do cliente
  // v3.00: cliente que recebeu a cotação responde "prefiro sedex" / "pac" / "mini" → aviso no seu PV com o comando pronto
  { let ag = {}; try { ag = JSON.parse(localStorage.malori_sf_escolha || '{}'); } catch (x) {}
    const tits = Object.keys(ag).filter(t => Date.now() - ag[t].ts < 3 * 864e5);
    if (tits.length) for (const r of document.querySelectorAll('#pane-side [role=row]')) {
      const ts = [...r.querySelectorAll('span[title]')].map(x => x.getAttribute('title')), t = ts[0]; if (!t || !tits.includes(t)) continue;
      const prev = semAc((ts[1] || '').replace(/[\u200e\u200f\u202a-\u202e]/g, '')), mm = prev.match(/\b(sedex|pac|mini ?envios?|mini)\b/);
      if (!mm) { const ou = prev.match(SF_OUTRAS); if (!ou || ag[t].outra === prev) continue; ag[t].outra = prev; localStorage.malori_sf_escolha = JSON.stringify(ag); // v3.12: só Correios
        const msgO = ['🤖 _Mensagem automática da malori TCG_', '', `Por aqui a gente envia só pelos *Correios*: Mini Envios, PAC ou SEDEX 📦`, 'Qual desses você prefere?'].join('\n');
        try { await L.lock(async () => { await W.__hidetag.pvTitulo(t, msgO); await L.pv(`🤖 *${ag[t].cli}* pediu ${ou[1]} ("${(ts[1] || '').slice(0, 100)}"). Avisei que é só Correios e perguntei qual dos três.`); }); } catch (x) { L.ev({ tipo: 'aviso só Correios falhou', msg: String(x) }); }
        return 'etiqueta: so correios'; }
      const id = /sedex/.test(mm[1]) ? 2 : /pac/.test(mm[1]) ? 1 : /mini/.test(mm[1]) ? 17 : null, e = ag[t];
      const pr = id && (e.cot || []).find(o => o.id === id); delete ag[t]; localStorage.malori_sf_escolha = JSON.stringify(ag);
      L.ev({ tipo: 'FRETE escolhido', cli: e.cli, serv: mm[1] });
      const sv = id === 2 ? 'sedex' : id === 17 ? 'mini' : 'pac';
      let sac = null; try { sac = await L.sfSacolinhaTotal(e.cli); } catch (x) { L.ev({ tipo: 'sacolinha: erro', msg: String(x) }); }
      const auto = !!(id && sac && sac.total > 0);
      await L.lock(() => L.pv([`🤖 *${e.cli}* escolheu *${id ? SF_NOME[id] : mm[1]}*${pr ? ' (' + sfBrl(pr.p) + ')' : ''}.`, `Respondeu: "${(ts[1] || '').slice(0, 120)}"`,
        auto ? `Sacolinha: ${sfBrl(sac.total)} (${sac.itens.slice(0, 8).join(', ')}${sac.itens.length > 8 ? '…' : ''}) → criando a etiqueta com esse valor na declaração…` : `⚠️ ${id ? 'Não achei nada na sacolinha dele nas abas Vendas/Vendas Cartas' : 'Esse serviço eu não cotei'}. Cria na mão: /etiqueta ${e.cli} VALOR ${sv}`].join('\n')));
      if (auto) return L.sfComando(`${e.cli} ${sac.total.toFixed(2)} ${sv}${e.cx ? ' ' + e.cx : ''}`);
      return 'etiqueta: escolha'; } }
  // acompanha as do carrinho: quando forem pagas, manda rastreio + PDF (confere a cada 5 min, por até 7 dias)
  const pend = L.sfPend(), agora = Date.now();
  const recente = pend.some(x => !x.fim && agora - x.ts < 3 * 3600e3); // v3.06: etiqueta criada há pouco → confere a cada 1 min
  if (pend.some(x => !x.fim) && localStorage.malori_sf_token && agora - (L.sfUlt || 0) > (recente ? 60000 : 5 * 60000)) { L.sfUlt = agora;
    for (const e of pend.filter(x => !x.fim)) {
      if (agora - e.ts > 7 * 864e5) { e.fim = 'expirou'; continue; }
      try { const i = await L.sf('GET', '/order/info/' + e.id); const st = String(i && i.status || '');
        if (/cancel/i.test(st)) { e.fim = 'cancelada'; continue; }
        if (/released|posted|delivered|paid/i.test(st)) { let url = i.print && i.print.url; if (!url) { try { url = (await L.sf('POST', '/tag/print', { orders: [e.id] })).url; } catch (x) {} } if (url) url = /format=/.test(url) ? url.replace(/format=A4/i, 'format=A6') : url + (url.includes('?') ? '&' : '?') + 'format=A6'; // v3.06: PDF pra impressora térmica (A6)
          e.fim = st; e.rastreio = i.tracking || ''; L.ev({ tipo: 'ETIQUETA paga', cli: e.cli, rastreio: e.rastreio }); L.sfRastreioPlanilha(e);
          await L.lock(() => L.pv([`🤖 *Etiqueta paga* · ${e.nome} (${e.cli})`, `${e.serv} · ${sfBrl(e.preco)}`, e.rastreio ? `Rastreio: ${e.rastreio}` : 'Rastreio: ainda não saiu (vem na postagem)', url ? `PDF (A6, térmica): ${url}\nA4: ${url.replace('format=A6', 'format=A4')}` : '', `Pra mandar o rastreio pro cliente: /etiqueta mandar ${e.cli} (com o valor do frete + Pix: /etiqueta mandar ${e.cli} cobrar)`].filter(Boolean).join('\n'))); }
      } catch (x) { L.ev({ tipo: 'etiqueta: consulta', id: e.id, msg: String(x) }); }
    }
    L.sfSetPend(pend); }
  return null;
};
L.cobrancaTick = async () => {
  if (W.__nucleo && W.__nucleo.parado && W.__nucleo.parado('cobranca')) return null;
  const agora = Date.now();
  // v3.12: comando /cobrar no seu chat (prévia da mensagem de cobrança; /cobrar ok manda)
  { const p = L.previaSelf ? L.previaSelf() : [], cmd = p.find(x => /^\s*\/cobrar\b/i.test(x));
    const sig = cmd ? cmd + '@' + (p.find(x => /^\d{1,2}:\d{2}$/.test(x)) || '') : '';
    if (cmd && sig !== localStorage.malori_cobrar_sig) { localStorage.malori_cobrar_sig = sig; L.ev({ tipo: 'COMANDO', cmd });
      const arg = cmd.replace(/^\s*\/cobrar\s*/i, '').trim();
      return L.lock(() => L.cobrarComando(arg)); } }
  // comando /cobranca no seu chat
  { const p = L.previaSelf ? L.previaSelf() : [], cmd = p.find(x => /^\s*\/cobran[cç]a\s*$/i.test(x));
    const sig = cmd ? cmd + '@' + (p.find(x => /^\d{1,2}:\d{2}$/.test(x)) || '') : '';
    if (cmd && sig !== L.cobSig) { L.cobSig = sig;
      return L.lock(async () => { let ls; try { ls = (await L.cobrancaDados()).filter(x => x.aberto); } catch (e) { await L.pv('🤖 Cobrança: não consegui ler a planilha (' + e + ').'); return 'cobrança: erro'; }
        if (!ls.length) { await L.pv('🤖 Cobrança: nenhum arremate em aberto na aba Leilões. ✅'); return 'cobrança: nada'; }
        const dias = L.cfg().prazoDias || 7, venc = ls.filter(x => x.fim + dias * 864e5 < agora - 864e5 + 1);
        await L.pv(L.cobrancaTexto(ls, `🤖 *Leilões · em aberto agora*` + (venc.length ? ` (${venc.length} já passou do prazo)` : ''))); return 'cobrança: lista enviada'; }); } }
  if (new Date().getHours() < 10 || new Date().getHours() >= 22) return null;
  if (agora - (L.cobUlt || 0) < 30 * 60000) return null; L.cobUlt = agora;
  let ls; try { ls = await L.cobrancaDados(); } catch (e) { L.ev({ tipo: 'cobrança: planilha', msg: String(e) }); return null; }
  const st = jL(COB_KEY, {}), dias = L.cfg().prazoDias || 7, hoje0 = new Date(); hoje0.setHours(0, 0, 0, 0);
  const porN = {}; for (const x of ls) (porN[x.n] = porN[x.n] || []).push(x);
  for (const [n, xs] of Object.entries(porN)) {
    if (st[n]) continue;
    const prazo = new Date(Math.max(...xs.map(x => x.fim)) + dias * 864e5); prazo.setHours(0, 0, 0, 0);
    const atraso = Math.round((hoje0 - prazo) / 864e5); if (atraso < 0 || atraso > 3) continue;
    const ab = xs.filter(x => x.aberto);
    return L.lock(async () => {
      const ok = ab.length ? await L.pv(L.cobrancaTexto(ab, `🤖 *Leilão #${n} · ${atraso ? 'prazo venceu ' + dm(prazo.getTime()) : 'HOJE é o último dia pra pagar'}* (${dm(prazo.getTime())})\nAinda não pagaram:`))
        : await L.pv(`🤖 Leilão #${n}: prazo de pagamento ${atraso ? 'venceu' : 'termina hoje'} (${dm(prazo.getTime())}) e está tudo pago. ✅`);
      if (ok !== false) { const s2 = jL(COB_KEY, {}); s2[n] = now(); localStorage[COB_KEY] = JSON.stringify(s2); }
      L.ev({ tipo: 'COBRANÇA: lembrete no PV', leilao: n, abertos: ab.length }); return 'cobrança: lembrete #' + n; });
  }
  return null;
};
L.tick = async () => {
  L.bloqueiaCaca();
  if (!document.querySelector('#pane-side')) return 'whatsapp nao carregado';
  if (L.busyOthers()) return 'ocupado';
  const draft = document.querySelector('footer [contenteditable=true]');
  // v3.45: rascunho esquecido parava tudo pra sempre (comandos, divulgação, leilão). Resto do robô é apagado; texto seu, parado há 3 min, fica salvo naquela conversa e o script segue
  const rasc = draft ? draft.innerText.trim() : '';
  if (rasc && !(rasc.includes('🤖') && W.__nucleo && await W.__nucleo.limparCaixa(true))) {
    if (!L.rasc || L.rasc.t !== rasc) L.rasc = { t: rasc, ts: Date.now() };
    if (Date.now() - L.rasc.ts < 3 * 60000) return 'rascunho na caixa';
  } else L.rasc = null;
  // v0.6: comandos /iniciarleilao e /cancelarleilao no seu chat
  { const cm = await L.cmdTick(); if (cm) return cm; }
  // v0.13: divulgação diária nos parceiros (só leilão valendo no grupo da loja)
  { const pc = await L.parcCmdTick(); if (pc) return pc; }
  { const lv = await L.liveCmdTick(); if (lv) return lv; }
  { const dc = await L.divCmdTick(); if (dc) return dc; }
  { const cb = await L.cobrancaTick(); if (cb) return cb; } // v0.16.0
  { const et = await L.etiquetaTick(); if (et) return et; } // v0.18.0
  { const gd = await L.guardadoTick(); if (gd) return gd; } // v3.07
  { const av = await L.avalTick(); if (av) return av; } // v3.51
  { const vd = await L.vendaTick(); if (vd) return vd; } // v3.41
  { const nm = await L.nomeTick(); if (nm) return nm; } // v3.29
  { const px = await L.pixTick(); if (px) return px; } // v3.30
  { const lg = await L.ligaCmdTick(); if (lg) return lg; } // v3.15
  { const lgg = await L.ligaGrupoTick(); if (lgg) return lgg; } // v3.19
  { const dv = await L.divTick(); if (dv) return dv; } // v3.37: divulgação por último — seus comandos passam na frente
  // v0.5: leilão automático (sorteia o próximo quando não tem leilão em andamento)
  if (L.auto().ligado) { const a = await L.autoTick(); if (a) return a; }
  const c = L.cfg(), l0 = L.log(), fimT = new Date(c.fim).getTime();
  // v3.53: leilão sorteado que nunca abriu. Antes, no horário do fim, o vigia lia o grupo e postava "ENCERRADO" (leilão #4, 23/12)
  if (L.nuncaAbriu(c, l0) && !l0.cancelado && (LEILAO_TRAVADO || Date.now() >= fimT)) return L.lock(async () => {
    const l = L.log(), postou = !!(l.fech && l.fech.grupo); l.cancelado = now(); L.save(l); L.ev({ tipo: 'CANCELADO (nunca abriu)' });
    // não conta como "foi a leilão e ficou sem lance"
    const H = L.hist(); for (const k in H) { H[k] = H[k].filter(x => x.n !== c.n); if (!H[k].length) delete H[k]; } localStorage.malori_leilao_hist = JSON.stringify(H);
    await L.pv(`🤖 Leilão #${c.n} cancelado: ele estava sorteado, mas nunca abriu.` + (postou ? ' O aviso de "encerrado" que saiu no grupo foi erro meu, pode apagar.' : ' Não postei nada no grupo.'));
    return 'cancelado'; });
  if (l0.cancelado) return 'cancelado';
  if (l0.fech && l0.fech.ok) {
    const f = l0.fech;
    if (f.pagPedido && !f.pagAprovado && Date.now() - (f.pagPedidoTs || 0) < 3 * 864e5) {
      let ok = L.achouEnvia(c.n);
      if (!ok && Date.now() - (L.ultScanEnvia || 0) > 120000) { L.ultScanEnvia = Date.now(); ok = await L.lock(() => L.cmdNoChat(new RegExp(`^\\s*/envia\\s*#?${c.n}\\s*$`, 'i'), f.pagPedidoTs || 0)); }
      if (!ok) return 'esperando /envia ' + c.n;
      const l = L.log(); l.fech.pagAprovado = now(); L.save(l); L.ev({ tipo: 'PAGAMENTOS aprovados' });
      return L.lock(() => L.mandarPagamentos());
    }
    return 'fechado';
  }
  // v0.4: postagem (spoiler / aviso / abertura). Enquanto a abertura não termina, o vigia não lê.
  if (c.postar && !l0.encerrado && Date.now() < fimT) { const a = await L.agenda(); if (a) return a; }
  // encerrado: tenta fechar (se ainda dentro da janela) e não lê mais nada
  if (l0.encerrado) {
    if (Date.now() - fimT > JANELA_AUTO_H * 3600000) {
      if (!l0.fechAviso) { ms.busy = true; L.running = true; try { const l = L.log(); l.fechAviso = now(); L.save(l); await L.pv(`🤖 Leilão #${c.n} terminou há mais de ${JANELA_AUTO_H} h (PC desligado?). Não fechei sozinho. Confira e rode __leilao.fechar() quando quiser.`); } finally { ms.busy = false; L.running = false; } }
      return 'encerrado (fechamento pendente: __leilao.fechar())';
    }
    if (((l0.fech || {}).tentativas || 0) >= 3) return 'encerrado (fechamento incompleto depois de 3 tentativas: __leilao.fechar())';
    ms.busy = true; L.running = true;
    try { return await L.fecharCore(); } finally { await L.closePanel(); ms.busy = false; L.running = false; }
  }
  ms.busy = true; L.running = true;
  const grupo = [], pv = [], t0 = Date.now();
  try {
    if (!await L.openChat(c.grupo, c.gchk)) return 'nao abriu o grupo';
    await sleep(1200);
    const lida = await L.readAll();
    if (!c.teste) for (const k in lida) if (lida[k]) delete lida[k]['Você']; // v0.3: fora de teste, voto do Gabriel não existe
    const l = L.log(); l.cards = l.cards || {}; l.parabens = l.parabens || []; l.arremates = l.arremates || {};
    const base = !l.baseline, agora = Date.now(), depoisFim = t0 >= fimT;
    for (const k of L.ks()) {
      const cur = lida[k]; if (cur === undefined) continue;
      const prev = l.cards[k] || {}, max = L.maxDe(k), cname = `Leilão #${c.n} · Carta ${k}`;
      for (const [nome, p] of Object.entries(cur)) {
        const o = prev[nome];
        if (!o) L.ev({ tipo: base ? 'votou (já estava)' : 'votou', carta: k, nome, para: p.v, quando: p.quando });
        else if (o.v !== p.v) {
          L.ev({ tipo: 'TROCOU voto', carta: k, nome, de: o.v, para: p.v, quando: p.quando });
          if (p.v < o.v) pv.push(`🔻 ${cname}: *${nome}* baixou o lance de ${brl(o.v)} para ${brl(p.v)} (${p.quando || now()}).`);
        }
      }
      for (const [nome, o] of Object.entries(prev)) {
        if (cur[nome]) continue;
        const t = o.t || L.quando(o.quando), miss = t && (agora - t) <= c.missclickMin * 60000;
        L.ev({ tipo: miss ? 'tirou em seguida (missclick)' : 'REMOVEU voto', carta: k, nome, de: o.v, quando: o.quando });
        if (depoisFim) continue; // depois do fim não avisa no grupo; o fechamento usa o estado de antes do fim
        if (miss) pv.push(`↩️ ${cname}: *${nome}* votou ${brl(o.v)} e tirou em seguida (${o.quando}). Sem aviso no grupo.`);
        else { grupo.push(L.msgRetirado(k)); pv.push(`⚠️ ${cname}: *${nome}* retirou o voto de ${brl(o.v)} (votou ${o.quando}; vi às ${new Date().toLocaleTimeString('pt-BR').slice(0, 5)}). Aviso sem nome mandado no grupo.`); }
      }
      if (!l.parabens.includes(k)) {
        const noMax = Object.entries(cur).filter(([, p]) => p.v >= max && (!p.t || p.t <= fimT)).sort((a, b) => ((a[1].t || L.quando(a[1].quando)) || 0) - ((b[1].t || L.quando(b[1].quando)) || 0));
        if (noMax.length) {
          const [nome, p] = noMax[0];
          l.parabens.push(k); l.arremates[k] = { nome, v: p.v, quando: p.quando, t: p.t };
          if (!depoisFim) grupo.push(L.msgArremate(k, p.v, nome));
          L.ev({ tipo: 'ARREMATE', carta: k, nome, para: p.v, quando: p.quando }); pv.push(`🎉 ${cname} arrematada por *${nome}* (${brl(p.v)}).`);
        }
      }
      l.cards[k] = cur;
    }
    const l2 = L.log(); l2.cards = l.cards; l2.parabens = l.parabens; l2.arremates = l.arremates; l2.baseline = true; l2.ultimaChecagem = now();
    if (!depoisFim) l2.preFim = { hora: now(), cards: l.cards };
    l2.snaps = (l2.snaps || []).slice(-40); l2.snaps.push({ hora: now(), dados: l.cards }); L.save(l2);
    for (const m of grupo) { try { await L.sendGroupM(m); L.ev({ tipo: 'msg grupo', msg: m.split('\n')[0] }); } catch (e) { L.ev({ tipo: 'ERRO msg grupo', msg: String(e) }); pv.push('⚠️ Não consegui mandar no grupo: ' + m.split('\n').slice(0, 2).join(' ')); } }
    // v0.11: todas as cartas arrematadas → encerra agora
    // v0.11.1: só conta se quem arrematou ainda está votando no máximo; encerra depois de 2 min assim (tempo pra corrigir clique errado)
    const espera = c.esperaTodasMin != null ? c.esperaTodasMin : 2;
    const arrOk = k => { const a = (L.log().arremates || {})[k], v = a && (l.cards[k] || {})[a.nome]; return !!(v && v.v >= L.maxDe(k)); };
    const todasAgora = !depoisFim && L.ks().length > 0 && L.ks().every(k => (L.log().parabens || []).includes(k) && arrOk(k));
    let todasArr = false;
    { const lx = L.log();
      if (todasAgora) {
        if (!lx.todasArrDesde) { lx.todasArrDesde = Date.now(); L.save(lx); pv.push(`⚡ Todas as cartas arrematadas. Se ninguém tirar o voto, encerro o leilão em ${espera} min.`); }
        else if (Date.now() - lx.todasArrDesde >= espera * 60000) todasArr = true;
      } else if (lx.todasArrDesde) { delete lx.todasArrDesde; L.save(lx); pv.push('↩️ Um arrematante tirou o voto: não vou encerrar antes da hora por enquanto.'); } }
    if (c.postar && !depoisFim && !todasAgora) { const pp = L.log().post || {};
      if (pp.ok && !pp.avisoFim && Date.now() >= fimT - L.avisoAntesMin() * 60000) {
        let r2 = 'falhou'; try { r2 = await L.sendTodos(L.msgFaltaPouco()); } catch (e) { L.ev({ tipo: 'ERRO aviso de fim', msg: String(e) }); pv.push('⚠️ Não consegui mandar o aviso de fim no grupo: ' + e); }
        setPost({ avisoFim: r2 }); }
      // v2.63: na METADE do leilão, lembrete marcando todo mundo (marcação oculta)
      const p2 = L.log().post || {}, iniT = T(c.inicio), meioT = iniT + (fimT - iniT) / 2;
      if (p2.ok && !p2.meio && Date.now() >= meioT && Date.now() < fimT - 60 * 60000) {
        let r3 = 'falhou'; try { r3 = await L.sendTodos(L.msgMetade()); } catch (e) { L.ev({ tipo: 'ERRO lembrete da metade', msg: String(e) }); pv.push('⚠️ Não consegui mandar o lembrete da metade: ' + e); }
        setPost({ meio: r3 }); }
      // v2.63: faltando 1 h, responde a foto de cada carta SEM LANCE (sem marcar todos): "Sem lance! Na Liga X e aqui Y"
      const p3 = L.log().post || {};
      if (p3.ok && !p3.semLanceAviso && Date.now() >= fimT - 60 * 60000) {
        const cards = L.log().cards || {}, sem = L.ks().filter(k => cards[k] && !Object.keys(cards[k]).length), feitas = [];
        setPost({ semLanceAviso: 'mandando' });
        for (const k of sem) { try { await L.responderCarta(k, L.msgSemLance(k)); feitas.push(k); await sleep(2500); } catch (e) { L.ev({ tipo: 'ERRO aviso sem lance', carta: k, msg: String(e) }); } }
        setPost({ semLanceAviso: feitas.length + '/' + sem.length });
        if (sem.length) pv.push(`🃏 Avisei ${feitas.length} de ${sem.length} carta(s) sem lance (${feitas.map(k => 'carta ' + k).join(', ') || 'nenhuma'}).`); } }
    if (pv.length) await L.pv(`🤖 Vigia do leilão #${c.n}\n` + pv.join('\n'));
    if (todasArr) {
      const c2 = L.cfg(); c2.fimOriginal = c2.fimOriginal || c2.fim; c2.fim = isoLocal(Date.now()); localStorage.malori_leilao_cfg = JSON.stringify(c2);
      const l3 = L.log(); l3.encerrado = now(); l3.fimAntecipado = now(); L.save(l3);
      L.ev({ tipo: 'TODAS AS CARTAS ARREMATADAS: encerrei antes do horário', fimOriginal: c2.fimOriginal });
      return await L.fecharCore();
    }
    if (Date.now() >= fimT) {
      const l3 = L.log(); l3.encerrado = now(); L.save(l3);
      L.ev({ tipo: 'FIM do horário: vigia parado, fechando' });
      return await L.fecharCore();
    }
    return 'ok';
  } finally { await L.closePanel(); ms.busy = false; L.running = false; }
};
// v0.2: um loop só por vez (gen); chamada sem gen é ignorada
L.gen = 0;
L.loop = async (g) => {
  if (g === undefined || g !== L.gen) return;
  L.tickDesde = Date.now();
  let r; try { r = await L.tick(); } catch (e) { r = 'erro ' + e; L.ev({ tipo: 'ERRO tick', msg: String(e) }); ms.busy = false; L.running = false; }
  if (g === L.gen) L.tickDesde = 0;
  L.ultimo = now() + ' · ' + r;
  const auto = L.auto().ligado;
  if (g !== L.gen) return; // v0.14.3: não para mais sem leilão (divulgação, /live e /divulga moram aqui)
  clearTimeout(L.timer);
  const fp = (L.log().fech || {}); if (r === 'fechado' && fp.pagPedido && !fp.pagAprovado) r = 'esperando /envia';
  const seg = r === 'ocupado' || r === 'rascunho na caixa' ? 15 : r === 'fechamento incompleto' ? 120 : r === 'prévia falhou' ? 180 : r === 'abertura incompleta' || r === 'spoiler falhou' ? 60 : /^esperando \/envia/.test(r) ? 30 : /^(aguardando|bloqueado|abertura atrasada|esperando)/.test(r) ? 60 : (r === 'fechado' || r === 'cancelado' || /^encerrado/.test(r)) ? 20 : L.cfg().intervaloSeg; // v0.14.3: 300 → 20 s (comandos respondiam em até 5 min)
  L.timer = setTimeout(() => L.loop(g), seg * 1000);
};
// v3.50: o que o leilão está fazendo agora, pro menu mostrar (tudo daqui usa a tela com o nome "leilão")
L.agora = ''; for (const [k, t] of Object.entries({ cmdTick: 'comando do leilão', parcCmdTick: 'comando dos parceiros', liveCmdTick: 'comando da live', divCmdTick: 'comando da divulgação', cobrancaTick: 'cobrança do leilão', etiquetaTick: 'etiqueta e frete', guardadoTick: 'lista do que está guardado', vendaTick: 'lançamento de venda',
  nomeTick: 'nome de cliente novo', pixTick: 'baixa de Pix', ligaCmdTick: 'preço da Liga', ligaGrupoTick: 'preço da Liga no grupo', divTick: 'divulgação nos parceiros', autoTick: 'preparo do próximo leilão', abrirCore: 'abertura do leilão', spoilerCore: 'spoiler do leilão', fecharCore: 'fechamento do leilão', readAll: 'leitura dos votos do leilão' })) {
  const o = L[k]; if (typeof o !== 'function') continue;
  L[k] = function (...a) { const ant = L.agora; L.agora = t; let r; try { r = o.apply(this, a); } catch (e) { L.agora = ant; throw e; } if (r && typeof r.finally === 'function') return r.finally(() => { L.agora = ant; }); L.agora = ant; return r; }; }
L.start = () => { L.gen++; clearTimeout(L.timer); L.loop(L.gen); return 'rodando'; };
// v3.45: se um ciclo travar no meio, o leilão, a divulgação e os comandos paravam até recarregar. Passou do limite, começa um ciclo novo
setInterval(() => { const lim = W.__nucleo && W.__nucleo.leilaoRodando && W.__nucleo.leilaoRodando() ? 95 : 45;
  if (L.timer && L.tickDesde && Date.now() - L.tickDesde > lim * 60000) { L.ev({ tipo: 'CICLO TRAVADO há mais de ' + lim + ' min: recomecei' }); L.tickDesde = 0; L.running = false; L.start(); } }, 60000);
L.stop = () => { L.tickDesde = 0; L.gen++; clearTimeout(L.timer); L.timer = null; return 'parado'; };
L.status = () => { const l = L.log(), c = L.cfg(); let fila = 0; try { fila = JSON.parse(localStorage.malori_leilao_fila || '[]').length; } catch (e) {} return { ver: L.VER, leilao: l.n, teste: !!c.teste, postar: !!c.postar, auto: L.auto().ligado, aprovado: L.aprovado(), cancelado: l.cancelado || false, inicio: c.inicio, fim: c.fim, ultimo: L.ultimo, postagem: l.post || null, ultimaChecagem: l.ultimaChecagem, parabens: l.parabens, falhas: l.falhas, encerrado: l.encerrado || false, fechamento: l.fech || null, filaPlanilha: fila, ultimosEventos: (l.eventos || []).slice(-5) }; };
// espera o WhatsApp carregar e começa
if (typeof document !== 'undefined' && !W.__leilaoNoAuto) (async () => { await wait(() => document.querySelector('#pane-side'), 120000); await sleep(20000); L.start(); })();
})();
});
// ======== PARTE: Leilão no grupo da loja, 3x por dia (v1.3, 03/12/2026) ========
// Regra (Gabriel): com leilão VALENDO no grupo da loja, do spoiler até a abertura, divulga o leilão 3x por dia
// (manhã, tarde com @todos, noite), com HORAS de intervalo das ofertas. As ofertas continuam (10h, 15h, 19h).
// Horários do leilão: ~12h, ~17h (@todos) e ~21h, com até 20 min sorteados. Ofertas: @todos só às 19h (v1.3).
// Pula horário que passou de 1h30 (PC desligado). /pausa oferta também pausa isto.
(function () {
  'use strict';
  const W = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
  const sleep = x => new Promise(r => setTimeout(r, x));
  const nrm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\p{L}\p{N} ]/gu, '').replace(/\s+/g, ' ').trim();
  const SLOTS = [{ id: 'manhã', h: 12, todos: false }, { id: 'tarde', h: 17, todos: true }, { id: 'noite', h: 21, todos: false }], JIT = 20, ATRASO = 90, KEY = 'malori_leilao_grupo3x';
  const promo = () => { try { const L = W.__leilao; if (!L || !L.divAtiva || !L.cfg) return false; const c = L.cfg(), p = L.log().post || {};
    if (nrm(c.grupo) !== 'malori tcg' || c.teste || !L.divAtiva()) return false;
    if (!p.spoiler || /falhou|pulado/.test(String(p.spoiler)) || p.comecou) return false;
    return Date.now() < new Date(c.inicio).getTime(); } catch (e) { return false; } };
  const texto = () => { const t = W.__leilao.divTexto().split('\n'), i = t.findIndex(x => /entra no grupo/i.test(x));
    if (i >= 0) t.splice(i, 2, '👀 As cartas estão na imagem. Ativa as notificações do grupo pra não perder a abertura!');
    return t.join('\n'); };
  const postar = async todos => { const L = W.__leilao, c = L.cfg();
    await L.preparar(); await L.sendFoto(await L.grade('spoiler'), texto());
    if (!todos) return 'com foto';
    await sleep(2500); const r = await L.sendTodos(`🔨 Leilão #${c.n} chegando! Confere as cartas aí em cima 👆`);
    return 'com foto + @todos' + (r === 'sem menção' ? ' (sem menção)' : ''); };
  const jget = () => { try { return JSON.parse(localStorage[KEY] || '{}'); } catch (e) { return {}; } };
  const hoje = () => new Date().toDateString();
  const plano = () => { const l = jget(); if (l.dia !== hoje()) { l.dia = hoje(); l.jit = SLOTS.map(() => Math.floor(Math.random() * (JIT + 1))); l.st = {}; localStorage[KEY] = JSON.stringify(l); }
    const b = new Date(); return SLOTS.map((x, i) => ({ ...x, t: new Date(b.getFullYear(), b.getMonth(), b.getDate(), x.h, l.jit[i]).getTime(), st: l.st[x.id] || {} })); };
  const marca = (id, o) => { const l = jget(); if (l.dia !== hoje()) return; l.st[id] = { ...(l.st[id] || {}), ...o }; localStorage[KEY] = JSON.stringify(l); };
  W.__leilaoGrupo3x = { plano, promo, texto, postar };
  let rodando = false;
  const tick = async () => { const nu = W.__nucleo; if (rodando || !nu || !W.__leilao || nu.pausado() || (nu.parado && nu.parado('oferta')) || !promo()) return;
    const ag = Date.now();
    for (const s of plano()) { if (s.st.ok || s.st.pulado || ag < s.t) continue;
      if (ag - s.t > ATRASO * 60000) { marca(s.id, { pulado: 'atrasado' }); continue; }
      rodando = true;
      try { const L = W.__leilao, r = await nu.com('oferta', 2, () => postar(s.todos), { esperar: true, timeout: 10 * 60000 });
        if (r === nu.OCUPADO) return;
        marca(s.id, { ok: new Date().toLocaleTimeString('pt-BR').slice(0, 5), como: r }); L.ev({ tipo: 'LEILÃO no grupo (' + s.id + ')', msg: r }); }
      catch (e) { const n = (s.st.erros || 0) + 1; marca(s.id, { erros: n }); if (n >= 3) { marca(s.id, { pulado: 'erro' });
        try { await nu.com('oferta', 2, () => nu.pv(`🤖 Divulgação do leilão no grupo (${s.id}) não saiu: ${e}. Pulei esse horário.`), { esperar: true, timeout: 5 * 60000 }); } catch (x) {} } }
      finally { rodando = false; }
      return; } };
  W.__leilao3x = { v: '1.3', promo }; // v2.69: aparece no /status
  (async () => {
    for (let i = 0; i < 600 && !(W.__nucleo && W.__leilao); i++) await sleep(1000);
    setInterval(() => tick().catch(() => {}), 60000);
    // v1.3: ofertas com @todos só à noite (19h), todo dia. Manhã e tarde sem @todos.
    for (let i = 0; i < 600 && !(W.__ofertas && W.__ofertas.CFG); i++) await sleep(1000);
    const O = W.__ofertas; if (!O || !O.CFG || O.__todosNoite) return; O.__todosNoite = true;
    for (const h of O.CFG.HORARIOS) h.todos = /noite/.test(h.id);
  })();
})();

// ======== PARTE: Boas-vindas no grupo da loja (v1.0, 03/12/2026) ========
// Quem entra no MALORI TCG (link de convite, adicionado ou aprovado) recebe uma mensagem curta, pelo primeiro nome.
// Várias entradas em até 30 s viram uma mensagem só. Pedido pra entrar ("pediu para entrar") não conta.
// Como acha: olha a prévia do grupo na lista de conversas e, quando o grupo está aberto, as mensagens de sistema da conversa.
(function () {
  'use strict';
  const W = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
  const sleep = x => new Promise(r => setTimeout(r, x));
  const GRUPO = 'MALORI TCG', KEY = 'malori_boasvindas', JUNTA_MS = 30000;
  const ENTROU = /\bentrou\b|adicionou|foi adicionad|aprovou|joined|added/i, NAO = /pediu para entrar|requested to join|saiu|removeu|left|removed/i;
  const jget = () => { try { return JSON.parse(localStorage[KEY] || '{}'); } catch (e) { return {}; } };
  const jset = o => { localStorage[KEY] = JSON.stringify(o); };
  const limpa = t => String(t || '').replace(/[‎‏‪-‮]/g, '').replace(/\s+/g, ' ').trim();
  const primeiro = n => { n = limpa(n).replace(/^~\s*/, ''); if (!n || /^\+?\d[\d\s()-]+$/.test(n) || /^voc[eê]$/i.test(n)) return null; const w = n.split(' ')[0]; return w.charAt(0).toUpperCase() + w.slice(1); };
  // nomes de quem entrou numa mensagem de sistema
  const nomesDe = t => { t = limpa(t); if (!ENTROU.test(t) || NAO.test(t)) return [];
    let m;
    if ((m = t.match(/^(.+?) entrou/i))) return [m[1]];
    if ((m = t.match(/adicionou (.+)$/i))) return m[1].split(/,| e /).map(x => x.trim()).filter(Boolean);
    if ((m = t.match(/aprovou (?:o pedido de |a entrada de )?(.+?)(?: para entrar| no grupo|$)/i))) return [m[1]];
    if ((m = t.match(/(.+?) foi adicionad/i))) return [m[1]];
    return []; };
  const noGrupo = () => { const h = limpa((document.querySelector('#main header') || {}).innerText || '').split(' ')[0] && limpa(((document.querySelector('#main header') || {}).innerText || '').split('\n')[0]); return !!h && h.toUpperCase().startsWith(GRUPO); };
  // mensagens de sistema visíveis na conversa aberta (não têm autor nem horário)
  const sistemas = () => [...document.querySelectorAll('#main [role=row]')].map(r => limpa(r.innerText)).filter(t => t && t.length < 200 && ENTROU.test(t) && !NAO.test(t));
  const rowGrupo = () => [...document.querySelectorAll('#pane-side [role=row], #pane-side [role=listitem]')].find(r => { const t = r.querySelector('span[title]')?.getAttribute('title') || ''; return limpa(t).toUpperCase() === GRUPO; });
  const anota = textos => { const o = jget(); o.vistos = o.vistos || []; o.fila = o.fila || []; let novos = 0;
    for (const t of textos) { if (o.vistos.includes(t)) continue; o.vistos.push(t); if (o.ini) for (const n of nomesDe(t)) { const p = primeiro(n) || '?'; if (p === '?' || !o.fila.includes(p)) { o.fila.push(p); novos++; } } }
    o.vistos = o.vistos.slice(-300); if (novos && !o.desde) o.desde = Date.now(); o.ini = true; jset(o); return novos; };
  const texto = (todos) => { const nomes = [...new Set(todos.filter(n => n !== '?'))], ns = nomes.length > 1 ? nomes.slice(0, -1).join(', ') + ' e ' + nomes[nomes.length - 1] : nomes[0] || '';
    return ['🤖 _Mensagem automática da malori TCG_', '', `👋 Bem-vindo${todos.length > 1 ? 's' : '(a)'} à *malori TCG*${ns ? ', ' + ns : ''}!`, '📌 Lê as regras na descrição do grupo', '🛒 Desconto exclusivo pra membros no nosso site, com cartas e lacrados abaixo da Liga: tinyurl.com/maloritcg', '🔴 Lives no TikTok 2x por mês, aos sábados'].join('\n'); };
  let rodando = false;
  // v2.66: entradas lidas pelos módulos do WhatsApp (eventos do grupo), sem depender da tela. Antes só via quando o grupo estava
  // aberto ou pela prévia da lista, e perdia gente (ex.: Eduardo, 07/12 16:34). Se os módulos não responderem, volta pro jeito da tela.
  const ENTRADA = /^(invite|add|linked_group_join|v4_add_invite_join|membership_approval_request_approved|approve)$/;
  const pelosModulos = () => { try {
      const C = typeof W.require === 'function' && W.require('WAWebCollections'); if (!C || !C.Chat) return false;
      const g = C.Chat.getModelsArray().find(c => /@g\.us$/.test((c.id && c.id._serialized) || '') && limpa(c.formattedTitle || c.name).toUpperCase() === GRUPO); if (!g || !g.msgs) return false;
      const o = jget(); if (!o.gp2Ult) { o.gp2Ult = Date.now() / 1000; o.ini = true; jset(o); return true; }
      const ev = g.msgs.getModelsArray().filter(m => m.type === 'gp2' && ENTRADA.test(m.subtype || '') && m.t > o.gp2Ult).sort((a, b) => a.t - b.t);
      if (!ev.length) return true;
      o.fila = o.fila || []; let novos = 0;
      for (const m of ev) { for (const w of (m.recipients || [])) { let n = null; try { const c = C.Contact.get(w); n = c && (c.name || c.pushname || c.notifyName || c.verifiedName); } catch (e) {}
          const p = primeiro(n) || '?'; if (p === '?' || !o.fila.includes(p)) { o.fila.push(p); novos++; } }
        o.gp2Ult = Math.max(o.gp2Ult, m.t); }
      if (novos && !o.desde) o.desde = Date.now(); jset(o); return true;
    } catch (e) { return false; } };
  const tick = async () => { const nu = W.__nucleo; if (rodando || !nu || !document.querySelector('#pane-side')) return;
    // v3.46: desligada (menu ou /pausa boasvindas): quem entrar nesse tempo não recebe nada depois, ao religar
    if (nu.parado && nu.parado('boasvindas')) { const o = jget(); o.gp2Ult = Date.now() / 1000; o.fila = []; o.desde = 0; if (noGrupo()) { o.vistos = [...new Set([...(o.vistos || []), ...sistemas()])].slice(-300); } o.ini = true; jset(o); return; }
    // 0) v2.66: pelos módulos; se funcionou, pula a leitura pela tela (evita boas-vindas em dobro)
    if (pelosModulos()) {}
    // 1) grupo aberto: lê as mensagens de sistema
    else if (noGrupo()) anota(sistemas());
    else { const o = jget(); if (!o.ini && !rowGrupo()) return;
      // 2) prévia da lista: alguém entrou e a gente ainda não viu → abre o grupo pra ler
      const r = rowGrupo(), pv = r ? limpa(r.innerText.split('\n').slice(1).join(' ')) : '';
      const precisa = !o.ini || (pv && ENTROU.test(pv) && !NAO.test(pv) && !(o.vistos || []).some(v => pv.includes(v) || v.includes(pv.replace(/^\d{1,2}:\d{2}\s*/, ''))));
      if (precisa && !nu.pausado() && Date.now() - (o.ultAbre || 0) > 60000) { const o2 = jget(); o2.ultAbre = Date.now(); jset(o2); rodando = true;
        try { await nu.com('boasvindas', 3, async () => { if (await nu.abrir(GRUPO, GRUPO)) { await sleep(1500); anota(sistemas()); } }, { esperar: true, timeout: 60000 }); } catch (e) {} finally { rodando = false; } } }
    // 3) manda quando a fila tem gente há 3 min (junta quem entrar perto)
    const o = jget();
    if (o.fila && o.fila.length && o.desde && Date.now() - o.desde >= JUNTA_MS && !nu.pausado()) { rodando = true;
      try { const nomes = o.fila.slice(0, 8);
        // v2.69: manda pelos módulos (não abre o grupo nem disputa a tela); se não der, vai pela tela como antes
        let r = null; const H = W.__hidetag;
        if (H && H.ok()) { try { const x = await H.mandar(H.chat(GRUPO), H.fim(texto(nomes))); if (x && x.messageSendResult === 'OK') r = 'ok'; } catch (e) { nu.ev && nu.ev('Boas-vindas pelos módulos falhou: ' + e); } }
        if (r !== 'ok') r = await nu.com('boasvindas', 3, async () => { if (!await nu.abrir(GRUPO, GRUPO)) throw 'não abri o grupo'; await sleep(1000); await nu.colarEnviar(texto(nomes), { check: GRUPO, limparRobo: true }); return 'ok'; }, { esperar: true, timeout: 5 * 60000 });
        if (r === 'ok') { const o3 = jget(); o3.fila = (o3.fila || []).filter(n => !nomes.includes(n)); o3.desde = o3.fila.length ? Date.now() : 0; o3.ult = { ts: Date.now(), nomes }; jset(o3); nu.ev && nu.ev('Boas-vindas: ' + nomes.join(', ')); } }
      catch (e) { nu.ev && nu.ev('Boas-vindas falhou: ' + e); const o3 = jget(); o3.desde = Date.now(); jset(o3); }
      finally { rodando = false; } } };
  // /boasvindas Victor (ou /boasvindas Victor, Ana) no seu chat → manda já no grupo
  const cmdTick = async () => { const nu = W.__nucleo; if (rodando || !nu || !nu.previaSelf) return;
    const ls = nu.previaSelf(), cmd = ls.find(t => /^\/boas-?vindas\b/i.test(t)); if (!cmd) return;
    const sig = cmd + ' @' + (ls.find(t => /^\d{1,2}:\d{2}$/.test(t)) || ''); if (sig === localStorage.malori_bv_cmdult) return; localStorage.malori_bv_cmdult = sig;
    if (nu.parado && nu.parado('boasvindas')) { await nu.com('nucleo', 0, () => nu.pv('🤖 As boas-vindas estão desligadas. Religa no menu 🎴 ou manda /volta boasvindas.'), { esperar: true, timeout: 60000 }); return; }
    const nomes = cmd.replace(/^\/boas-?vindas\s*/i, '').split(/,| e /).map(primeiro).filter(Boolean); rodando = true;
    try { const r = await nu.com('boasvindas', 3, async () => { if (!await nu.abrir(GRUPO, GRUPO)) throw 'não abri o grupo'; await sleep(1000); await nu.colarEnviar(texto(nomes.length ? nomes : ['?']), { check: GRUPO, limparRobo: true }); return 'ok'; }, { esperar: true, timeout: 5 * 60000 });
      await nu.com('boasvindas', 3, () => nu.pv('🤖 Boas-vindas no grupo: ' + (r === 'ok' ? 'mandei' + (nomes.length ? ' (' + nomes.join(', ') + ')' : '') : 'não consegui (' + r + ')')), { esperar: true, timeout: 60000 }); }
    catch (e) { nu.ev && nu.ev('Boas-vindas (comando) falhou: ' + e); } finally { rodando = false; } };
  W.__boasvindas = { texto, nomesDe, estado: jget, tick, cmdTick };
  (async () => { for (let i = 0; i < 600 && !W.__nucleo; i++) await sleep(1000); await sleep(20000); setInterval(() => tick().catch(() => {}), 20000); setInterval(() => cmdTick().catch(() => {}), 6000); })();
})();

// ======== PARTE: Ofertas do grupo (v1.3, 05/12/2026) ========
// Era o script separado "malori TCG · Ofertas do grupo (3x por dia)" (v1.2); entrou no script único na v2.50 pra não se perder em reinstalação.
// v1.3: /pausa oferta · /volta oferta; aparece no /status e na planilha de status; @todos só à noite (igual à regra da v2.39).
// Lacrados: aba "Ofertas zap" da planilha (fórmula, publicada na web em CSV). Cartas: aba "Leilão candidatas" (já publicada).
// Horários: 10h, 15h e 19h (@todos), cada um com até 25 min a mais sorteados por dia. Se o PC estava desligado
//   e passou 1h30 do horário, pula aquele. Durante leilão no mesmo grupo, não posta.
// Comandos no seu chat (você): /oferta (prévia da próxima) · /oferta agora (posta já, sem @todos) · /oferta todos (posta já, com @todos)
// Log: localStorage.malori_ofertas_log · Console: __ofertas.texto(0) · __ofertas.postar(false) · __ofertas.plano()
// v1.4: só entra produto com foto. Fotos dos lacrados: parte "Fotos dos lacrados" deste script (window.__maloriFotos).
parte('Ofertas do grupo',()=>{
(function(){
'use strict';
const W=typeof unsafeWindow!=='undefined'?unsafeWindow:window;
if(W.__ofertas)return;
const O=W.__ofertas={v:'2.0'};
const PUB='https://docs.google.com/spreadsheets/d/e/2PACX-1vT4gw0G6BFki1o1M77xIMkXc3N6-ozP2y1bYqkEdIqLe6c8aOUQSTtcZtdMYBrOJb09hJpekU9CgLpH/pub';
const CFG=O.CFG={
  GRUPO:'malori tcg',  // nome do grupo (maiúscula/emoji não importam)
  SITE:'https://tinyurl.com/maloritcg',
  LINK_GRUPO:'https://chat.whatsapp.com/G8LPWU0n7kE1zrQeWkbdkf',
  PV:'(11) 95297-7978',
  // v3.54: uma oferta por dia, da aba "Oferta do dia". Pra voltar ao rodízio 3x por dia: UNICA:false e os horários manhã 10h, tarde 15h e noite 19h.
  UNICA:true,
  CSV_DIA:'https://docs.google.com/spreadsheets/d/1Ryr9-9qtVfedK3_iVlz11IJLfQyBdJWlHYa-YsyZq0E/export?format=csv&gid=1224250001',
  LIGA_VALE_DIAS:10,   // preço da Liga conferido há mais tempo que isso não aparece na mensagem
  HORARIOS:[{id:'noite',h:19,m:0,todos:true}],
  JITTER_MIN:25,       // até X min a mais, sorteado por dia
  ATRASO_MAX_MIN:90,   // passou disso do horário (PC desligado), pula
  N_LACRADOS:4, N_CARTAS:4, N_CARTAS_CARAS:1, CARTA_CARA:50,
  PRECO_MIN_LACRADO:25,
  FORA:/sleeve|toploader|chaveirinho/i,   // não entram nas ofertas
  FORA_ORIGEM:/walsh|consignad/i,
  CSV_LACRADOS:PUB+'?gid=1712012026&single=true&output=csv',
  CSV_CARTAS:PUB+'?gid=1067859891&single=true&output=csv',
};
const sleep=x=>new Promise(r=>setTimeout(r,x));
const wait=async(fn,t=8000)=>{const s=Date.now();while(Date.now()-s<t){const v=fn();if(v)return v;await sleep(300);}return null;};
const jget=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}};
const jset=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const KEY='malori_ofertas_log';
const ev=m=>{const l=jget(KEY,{});l.eventos=(l.eventos||[]).slice(-100);l.eventos.push(new Date().toLocaleString('pt-BR')+' · '+m);jset(KEY,l);};
const nrm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N} ]/gu,'').replace(/\s+/g,' ').trim();
const click=el=>{const r=el.getBoundingClientRect();const o={bubbles:true,cancelable:true,view:W,clientX:r.x+r.width/2,clientY:r.y+r.height/2,button:0};['pointerdown','mousedown','pointerup','mouseup','click'].forEach(t=>el.dispatchEvent(new (t.startsWith('pointer')?PointerEvent:MouseEvent)(t,{...o,pointerId:1,isPrimary:true})));};
const brl=v=>'R$ '+v.toLocaleString('pt-BR',{minimumFractionDigits:v%1?2:0,maximumFractionDigits:2});
const dinheiro=s=>{s=String(s||'').replace(/[R$\s]/g,'');if(!s)return null;if(s.includes(','))s=s.replace(/\./g,'').replace(',','.');const v=parseFloat(s);return isNaN(v)?null:v;};
const csv=t=>{const rows=[];let row=[],f='',q=false;
 for(let i=0;i<t.length;i++){const c=t[i];
  if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++;}else q=false;}else f+=c;}
  else if(c==='"')q=true;else if(c===','){row.push(f);f='';}
  else if(c==='\n'||c==='\r'){if(c==='\r'&&t[i+1]==='\n')i++;row.push(f);rows.push(row);row=[];f='';}
  else f+=c;}
 if(f||row.length){row.push(f);rows.push(row);}return rows;};
const baixar=url=>new Promise((res,rej)=>GM_xmlhttpRequest({method:'GET',url:url+'&t='+Date.now(),timeout:30000,
 onload:r=>r.status===200&&!/<html/i.test(r.responseText.slice(0,200))?res(r.responseText):rej('http '+r.status+' (aba publicada em CSV?)'),onerror:()=>rej('rede'),ontimeout:()=>rej('timeout')}));

// ---------- nomes bonitos (planilha → mensagem) ----------
const PALAVRA={etb:'ETB',bb:'BB',ptbr:'PT-BR',ingles:'inglês',chines:'chinês',chinesa:'chinesa',chn:'chinês',coreana:'coreana',escuridao:'Escuridão',
 equilibrio:'Equilíbrio',prfto:'Perfeito',caos:'Caos',megaevolucao:'Megaevolução',prismatica:'Prismática',unitario:'unitário',pelucia:'pelúcia',
 fichario:'fichário',celebracoes:'Celebrações',fantasmagorico:'Fantasmagórico',herois:'Heróis',me1:'ME1',ex:'ex',de:'de',do:'do',da:'da',e:'e',
 x:'X',v:'V',vol2:'vol. 2',vol3:'vol. 3',vol4:'vol. 4',vol5:'vol. 5',vol6:'vol. 6',gempack:'Gem Pack',bra:'BRA',quad:'Quad',triplo:'Triplo',
 mini:'Mini',box:'Box',case:'Case',serie:'Série',boneco:'Boneco',lata:'Lata',tin:'Tin',baralho:'Baralho',deck:'Deck',batalha:'Batalha'};
O.bonito=n=>String(n||'').trim().split(/\s+/).map((w,i)=>{const k=nrm(w);if(PALAVRA[k]!=null)return i===0?PALAVRA[k].replace(/^\p{Ll}/u,c=>c.toUpperCase()):PALAVRA[k];return w[0].toUpperCase()+w.slice(1);}).join(' ').replace(/ (inglês|chinês|chinesa|coreana|PT-BR)$/,' ($1)');

// ---------- dados ----------
O.dados=async()=>{
 try{
  const [tl,tc]=await Promise.all([baixar(CFG.CSV_LACRADOS),baixar(CFG.CSV_CARTAS)]);
  const rl=csv(tl),hl=(rl[0]||[]).map(x=>nrm(x)),il=n=>hl.indexOf(n);
  if(il('produto')<0)throw 'aba Ofertas zap com cabeçalho inesperado';
  const lac=rl.slice(1).map(r=>({nome:(r[il('produto')]||'').trim(),q:parseInt(r[il('qtde')])||0,p:dinheiro(r[il('preco')]),d:parseInt(r[il('dias')])||0,liga:il('liga')<0?null:dinheiro(r[il('liga')])}))
   .filter(x=>x.nome&&x.q>0&&x.p>=CFG.PRECO_MIN_LACRADO&&!CFG.FORA.test(x.nome)).sort((a,b)=>b.d-a.d);
  const rc=csv(tc),hc=(rc[0]||[]).map(x=>nrm(x)),ic=n=>hc.indexOf(n);
  if(ic('codigo')<0||ic('liga')<0)throw 'aba Leilão candidatas com cabeçalho inesperado';
  const vistos=new Set(),car=[];
  for(const r of rc.slice(1)){
   const c={carta:(r[ic('carta')]||'').trim(),cod:(r[ic('codigo')]||'').trim(),estado:(r[ic('estado')]||'NM').trim().toUpperCase()||'NM',idioma:(r[ic('idioma')]||'PT').trim().toUpperCase()||'PT',
    custo:dinheiro(r[ic('custo')]),liga:dinheiro(r[ic('liga')]),res:nrm(r[ic('reservado')]),origem:r[ic('origem')]||''};
   if(!c.carta||!(c.liga>0)||c.res==='sim'||CFG.FORA_ORIGEM.test(c.origem))continue;
   c.p=Math.floor(c.liga*0.9);if(c.p<3||(c.custo!=null&&c.p<=c.custo))continue; // 10% abaixo da Liga (preço do site), só com lucro
   const ch=c.cod+'|'+c.estado+'|'+c.idioma;if(vistos.has(ch))continue;vistos.add(ch);car.push(c);}
  car.sort((a,b)=>b.p-a.p);
  const d={ts:Date.now(),lac,car};jset('malori_ofertas_dados',d);return d;
 }catch(e){const c=jget('malori_ofertas_dados',null);ev('planilha: '+e+(c?' · usei a cópia de '+new Date(c.ts).toLocaleString('pt-BR'):''));
  if(c&&Date.now()-c.ts<36*3600000)return c;throw e;}
};

// ---------- oferta do dia (v3.54) ----------
O.SEM_OFERTA='sem oferta aprovada na aba Oferta do dia';
const dataBR=s=>{const m=String(s||'').trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})$/);return m?new Date(+m[3]<100?2000+ +m[3]:+m[3],m[2]-1,+m[1]):null;};
O.doDia=async()=>{
 const [td,tl]=await Promise.all([baixar(CFG.CSV_DIA),baixar(CFG.CSV_LACRADOS)]);
 const rd=csv(td),hd=(rd[0]||[]).map(nrm),id=n=>hd.indexOf(n);
 for(const n of ['data','produto','oferta','liga','liga conferida em','unidades','ok'])if(id(n)<0)throw 'aba Oferta do dia sem a coluna "'+n+'"';
 const h=new Date();h.setHours(0,0,0,0);
 const r=rd.slice(1).find(x=>{const d=dataBR(x[id('data')]);return d&&d.getTime()===h.getTime()&&nrm(x[id('ok')])==='sim';});
 if(!r)throw O.SEM_OFERTA;
 const nome=(r[id('produto')]||'').trim(),p=dinheiro(r[id('oferta')]);
 if(!nome||!(p>0))throw 'oferta do dia sem produto ou sem preço';
 const rl=csv(tl),hl=(rl[0]||[]).map(nrm),il=n=>hl.indexOf(n),e=rl.slice(1).find(x=>nrm(x[il('produto')])===nrm(nome));
 const est=e?parseInt(e[il('qtde')])||0:0,normal=e?dinheiro(e[il('preco')]):null;
 if(est<1)throw '"'+nome+'" está sem estoque na planilha';
 if(!(normal>p))throw 'a oferta de "'+nome+'" não está abaixo do preço normal';
 const lim=parseInt(r[id('unidades')])||1,lc=dataBR(r[id('liga conferida em')]),lp=dinheiro(r[id('liga')]);
 const ligaOk=lp>p&&lc&&h-lc>=0&&h-lc<=CFG.LIGA_VALE_DIAS*864e5;
 const tit=(r[id('nome na mensagem')]||'').trim()||O.bonito(nome);
 return {nome,tit,p,normal,q:Math.min(lim,est),liga:ligaOk?lp:null};};
O.textoDia=o=>['🔥 *OFERTA DO DIA – malori TCG* 🔥','',
 `📦 *${o.tit}*`,`De ~${brl(o.normal)}~ por *${brl(o.p)}*`,
 ...(o.liga?[`Na Liga: a partir de ${brl(o.liga)}`]:[]),'',
 `⏳ Só hoje, até meia-noite ou acabar (${o.q>1?o.q+' unidades':'última unidade'})`,'',
 '👉 Responde *QUERO* aqui no grupo. Vale a ordem de resposta.',
 `🔎 Ver o produto: ${CFG.SITE}#${slug(o.nome)}`,
 'O preço da oferta vale pedindo por aqui e não soma com cupom. Frete à parte, e pode deixar na *sacolinha*.','',
 '_🤖 mensagem automática_'].join('\n');
O.imagemDia=async o=>{
 const FT=W.__maloriFotos||{fotos:{}},k=O.fotoKey(o.nome),img=k?await bmpB64(FT.fotos[k]).catch(()=>null):null,S=1080;
 const cv=document.createElement('canvas');cv.width=cv.height=S;const x=cv.getContext('2d');
 const g=x.createRadialGradient(S/2,S*0.4,0,S/2,S*0.4,S*0.8);g.addColorStop(0,'#1e3a8a');g.addColorStop(1,'#0b1020');x.fillStyle=g;x.fillRect(0,0,S,S);
 x.textAlign='center';x.textBaseline='middle';
 x.font=F(900,44);const t='OFERTA DO DIA',tw=x.measureText(t).width+72;rr(x,(S-tw)/2,40,tw,80,40);x.fillStyle='#facc15';x.fill();x.fillStyle='#111';x.fillText(t,S/2,82);
 desenhaLacrado(x,img,240,150,600,520);
 x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';
 const n=caber(x,o.tit,S-120,2,[48,42,36],800);n.ls.forEach((l,i)=>x.fillText(l,S/2,(n.ls.length>1?718:744)+i*n.s*1.12));
 x.font=F(400,38);x.fillStyle='rgba(255,255,255,.65)';const de='de '+brl(o.normal);x.fillText(de,S/2,828);const dw=x.measureText(de).width;x.fillRect(S/2-dw/2,828,dw,3);
 x.font=F(900,104);x.fillStyle='#4ade80';x.fillText(brl(o.p),S/2,908);
 x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,S-104,S,104);x.font=F(800,36);x.fillStyle='#facc15';
 x.fillText('Só hoje · '+(o.q>1?o.q+' unidades':'última unidade')+' · responde QUERO',S/2,S-52);
 return new Promise(res=>cv.toBlob(b=>res(new File([b],'oferta-do-dia.jpg',{type:'image/jpeg'})),'image/jpeg',0.92));};

// ---------- texto (rodízio por dia e horário) ----------
const diaN=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/864e5);
const pega=(arr,n,seq)=>{if(!arr.length)return[];const out=[],st=(seq*n)%arr.length;for(let i=0;i<Math.min(n,arr.length);i++)out.push(arr[(st+i)%arr.length]);return out;};
O.selecao=async(slot,d)=>{
 if(CFG.UNICA){try{await Promise.race([W.__maloriFotosPronto||0,new Promise(r=>setTimeout(r,90000))]);}catch(e){}return {dia:await O.doDia(),lac:[],car:[]};}
 try{await Promise.race([W.__maloriFotosPronto||0,new Promise(r=>setTimeout(r,90000))]);}catch(e){} // v2.69: fotos vêm do GitHub/navegador
 d=d||await O.dados();const seq=diaN()*CFG.HORARIOS.length+slot;
 // v1.4 (05/12): só entra o que tem foto. Lacrado: foto do site (parte "Fotos dos lacrados"). Carta: foto do Gabriel (v3.52).
 const lac=pega(d.lac.filter(l=>O.fotoKey(l.nome)),CFG.N_LACRADOS,seq);
 const roda=(arr,n)=>{if(!arr.length)return[];const st=(seq*n)%arr.length;return arr.slice(st).concat(arr.slice(0,st));};
 const comFoto=async(arr,n)=>{const out=[];if(n<=0)return out;for(const c of roda(arr,n).slice(0,n+8)){if(out.length>=n)break;if(await O.imgCarta(c))out.push(c);}return out;};
 // v3.52: carta só entra com foto do Gabriel (as outras saíram do site até ele fotografar)
 const prop=[];for(const c of d.car)if(await O.fotoPropria(c).catch(()=>null))prop.push(c);const base=prop;
 const caras=base.filter(c=>c.p>=CFG.CARTA_CARA),baratas=base.filter(c=>c.p<CFG.CARTA_CARA);
 const cc=await comFoto(caras,CFG.N_CARTAS_CARAS),car=[...cc,...await comFoto(baratas,CFG.N_CARTAS-cc.length)];
 if(!lac.length&&!car.length)throw 'nada com foto pra oferecer (planilha vazia?)';
 return {lac,car};};
O.texto=async(slot,sel)=>{
 sel=sel||await O.selecao(slot);if(sel.dia)return O.textoDia(sel.dia);
 const {lac,car}=sel;
 const ls=['🔥 *OFERTAS DO DIA – malori TCG* 🔥',''];
 if(lac.length){ls.push('📦 *Lacrados*');for(const x of lac)ls.push(`• ${O.bonito(x.nome)} – *${brl(x.p)}*${x.q>1?` (${x.q} un.)`:' (última!)'}`);ls.push('');}
 if(car.length){const e0=car[0].estado,i0=car[0].idioma,igual=car.every(c=>c.estado===e0&&c.idioma===i0);
  ls.push('🃏 *Cartas avulsas'+(igual?` (${e0}, ${i0})`:'')+'*');
  for(const c of car)ls.push(`• ${c.carta} ${c.cod} – *${brl(c.p)}*${igual?'':` (${c.estado}, ${c.idioma})`}`);ls.push('');}
 ls.push(`🛒 *Compre pelo site:* ${CFG.SITE}`,
  '🎟️ Cupom *ZAP5* = 5% off na 1ª compra pelo site! (nas próximas, vale pra quem avaliar com foto aqui no grupo)',
  '🛍️ Pode deixar na *sacolinha* e mandar tudo junto depois',
  `💬 Dúvidas? Chama no PV: ${CFG.PV}`,
  `👥 Ajude a divulgar o grupo: ${CFG.LINK_GRUPO}`,'',
  '_🤖 mensagem automática_');
 return ls.join('\n');
};

// ---------- imagem ----------
const slug=s=>nrm(s).replace(/\s+/g,'-');
const ALIAS={'box-festival-do-barco':'box-festival-barco-dragao-2026','box-ano-novo-chines':'box-ano-novo-chines-2026','coinpack-rivais-chines':'coin-pack-rivais',
 'case-quad-mega-ptbr':'case-quad-mega-ptbr','triple-pack-megaevo':'triple-pack-megaevo','box-mega-forcas':'box-mega-forcas-darkrai'};
O.fotoKey=nome=>{const F=(W.__maloriFotos||{}).fotos||{},k=slug(nome);if(F[k])return k;if(ALIAS[k]&&F[ALIAS[k]])return ALIAS[k];
 const tk=k.split('-');let best=null,bs=0;for(const x of Object.keys(F)){const xs=x.split('-').filter(t=>!/^20\d\d$/.test(t));const c=xs.filter(t=>tk.includes(t)).length;
  if(c===xs.length&&c>=2&&c>bs){bs=c;best=x;}}return best;};
const bmpB64=b64=>fetch('data:image/jpeg;base64,'+b64).then(r=>r.blob()).then(createImageBitmap);
const gmTxt=url=>new Promise((res,rej)=>GM_xmlhttpRequest({method:'GET',url,timeout:30000,onload:r=>r.status===200?res(r.responseText):rej('http '+r.status),onerror:()=>rej('rede'),ontimeout:()=>rej('timeout')}));
const gmBlob=url=>new Promise((res,rej)=>GM_xmlhttpRequest({method:'GET',url,responseType:'blob',timeout:25000,onload:r=>(r.status===200&&r.response&&r.response.size>1000)?res(r.response):rej('http '+r.status),onerror:()=>rej('rede'),ontimeout:()=>rej('timeout')}));
const cacheCarta={};
O.fotoPropria=async c=>{const L=W.__leilao;if(!L||!L.fotoPropria)return null;await L.carregarSiteIdx();return L.fotoPropria({carta:c.carta,codigo:c.cod,estado:c.estado,idioma:c.idioma});};
// v3.52: só a foto do Gabriel (antes vinha da página da carta na Liga)
O.imgCarta=async c=>{const k=c.carta+'|'+c.cod+'|'+c.estado+'|'+c.idioma;if(k in cacheCarta)return cacheCarta[k];let bmp=null;
 try{const u=await O.fotoPropria(c);if(u)bmp=await createImageBitmap(await gmBlob(u));}catch(e){ev('foto própria '+c.carta+': '+e);}
 if(bmp)cacheCarta[k]=bmp;return bmp;}; // v3.44: falha não fica guardada
const F=(w,s)=>`${w} ${s}px Arial, Helvetica, sans-serif`;
const rr=(x,X,Y,w,h,r)=>{x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath();};
const caber=(x,t,maxW,maxL,sizes,peso)=>{for(const s of sizes){x.font=F(peso,s);const ls=quebra(x,t,maxW);if(ls.length<=maxL)return {s,ls};}
 const s=sizes[sizes.length-1];x.font=F(peso,s);const ls=quebra(x,t,maxW).slice(0,maxL);let l=ls[maxL-1];while(l.length>1&&x.measureText(l+'…').width>maxW)l=l.slice(0,-1);ls[maxL-1]=l+'…';return {s,ls};};
const quebra=(x,t,maxW)=>{const ws=String(t).split(/\s+/),ls=[];let cur='';for(const w of ws){const s=cur?cur+' '+w:w;if(x.measureText(s).width<=maxW)cur=s;else{if(cur)ls.push(cur);cur=w;}}if(cur)ls.push(cur);return ls;};
const sombra=(x,f)=>{x.save();x.shadowColor='rgba(0,0,0,.55)';x.shadowBlur=28;x.shadowOffsetY=10;f();x.restore();};
// carta: igual ao spoiler do leilão (cantos arredondados, sombra; sem imagem = verso escuro com 🃏)
const desenhaCarta=(x,img,bx,by,bw,bh,raio)=>{let w=bw,h=bh;
 if(img){const s=Math.min(bw/img.width,bh/img.height);w=img.width*s;h=img.height*s;}else{const s=Math.min(bw/5,bh/7);w=5*s;h=7*s;}
 const dx=bx+(bw-w)/2,dy=by+(bh-h)/2;
 sombra(x,()=>{rr(x,dx,dy,w,h,raio);x.fillStyle='#1f2937';x.fill();});
 x.save();rr(x,dx,dy,w,h,raio);x.clip();
 if(img)x.drawImage(img,dx,dy,w,h);else{const g=x.createLinearGradient(dx,dy,dx+w,dy+h);g.addColorStop(0,'#334155');g.addColorStop(1,'#0f172a');x.fillStyle=g;x.fillRect(dx,dy,w,h);
  x.font=F(400,Math.round(w/3));x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.fillText('🃏',dx+w/2,dy+h/2);x.textBaseline='alphabetic';}
 x.restore();};
// lacrado: foto num "cartão" branco com sombra (as fotos do site têm fundo branco)
const desenhaLacrado=(x,img,bx,by,bw,bh)=>{sombra(x,()=>{rr(x,bx,by,bw,bh,16);x.fillStyle='#fff';x.fill();});
 if(img){x.save();rr(x,bx,by,bw,bh,16);x.clip();const p=14,s=Math.min((bw-2*p)/img.width,(bh-2*p)/img.height),w=img.width*s,h=img.height*s;x.drawImage(img,bx+(bw-w)/2,by+(bh-h)/2,w,h);x.restore();}
 else{x.font=F(400,Math.round(bw/3.2));x.textAlign='center';x.textBaseline='middle';x.fillText('📦',bx+bw/2,by+bh/2);x.textBaseline='alphabetic';}};
const diaCurto=t=>{const d=new Date(t),w=d.toLocaleDateString('pt-BR',{weekday:'long'}).replace('-feira','');return w[0].toUpperCase()+w.slice(1)+' '+d.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'});};
// mesmo visual do spoiler do leilão: fundo azul, selo amarelo + data grande, fileira de produtos com nome, código e preço em verde
O.imagem=async sel=>{
 if(sel.dia)return O.imagemDia(sel.dia);
 const FT=W.__maloriFotos||{fotos:{}},lacI=[],carI=[];
 for(const l of sel.lac){const k=O.fotoKey(l.nome);lacI.push(k?await bmpB64(FT.fotos[k]).catch(()=>null):null);}
 for(const c of sel.car)carI.push(await O.imgCarta(c));
 const Wd=1600,pad=40,gap=26,top=168;
 const fila=n=>{const cw=Math.min(330,(Wd-2*pad-(n-1)*gap)/n);return {cw,x0:(Wd-(n*cw+(n-1)*gap))/2};};
 const nl=sel.lac.length,nc=sel.car.length,fL=fila(Math.max(nl,1)),fC=fila(Math.max(nc,1));
 const fs=24,txtH=Math.round(fs*5.4),hL=Math.round(fL.cw*1.08),hC=Math.round(fC.cw*1.4),rot=58;
 const H=top+(nl?rot+hL+txtH:0)+(nl&&nc?26:0)+(nc?rot+hC+txtH:0)+130;
 const cv=document.createElement('canvas');cv.width=Wd;cv.height=H;const x=cv.getContext('2d');
 const g=x.createRadialGradient(Wd/2,H*0.25,0,Wd/2,H*0.25,Wd*0.75);g.addColorStop(0,'#1e3a8a');g.addColorStop(1,'#0b1020');x.fillStyle=g;x.fillRect(0,0,Wd,H);
 // brilhos discretos
 for(const [cx,cy,r,a] of [[Wd*0.12,H*0.18,260,.10],[Wd*0.9,H*0.55,320,.08],[Wd*0.3,H*0.9,240,.06]]){const rg=x.createRadialGradient(cx,cy,0,cx,cy,r);rg.addColorStop(0,`rgba(250,204,21,${a})`);rg.addColorStop(1,'rgba(250,204,21,0)');x.fillStyle=rg;x.fillRect(0,0,Wd,H);}
 // topo: selo amarelo + data, logo à direita
 x.textBaseline='middle';x.textAlign='left';
 const tag='🔥 OFERTAS DO DIA · malori TCG';x.font=F(900,30);const tw=x.measureText(tag).width+48;
 rr(x,pad,30,tw,58,29);x.fillStyle='#facc15';x.fill();x.fillStyle='#111';x.fillText(tag,pad+24,60);
 x.font=F(700,42);x.fillStyle='#fff';x.fillText(diaCurto(Date.now()),pad+tw+24,60);
 if(FT.logo)try{const lg=await bmpB64(FT.logo),R=58;x.save();x.beginPath();x.arc(Wd-pad-R,64,R,0,Math.PI*2);x.closePath();x.clip();const s=Math.max(2*R/lg.width,2*R/lg.height);x.drawImage(lg,Wd-pad-R-lg.width*s/2,64-lg.height*s/2,lg.width*s,lg.height*s);x.restore();
  x.beginPath();x.arc(Wd-pad-R,64,R,0,Math.PI*2);x.lineWidth=4;x.strokeStyle='#facc15';x.stroke();}catch(e){}
 x.font=F(400,24);x.fillStyle='rgba(255,255,255,.88)';x.fillText('Compre pelo site · cupom ZAP5 = 5% off na 1ª compra · pode deixar na sacolinha',pad,124);
 x.textBaseline='alphabetic';
 let y=top;
 const rotulo=t=>{x.textAlign='left';x.font=F(900,26);x.fillStyle='#facc15';x.fillText(t,pad,y+34);const w=x.measureText(t).width;
  x.fillStyle='rgba(250,204,21,.35)';x.fillRect(pad+w+18,y+24,Wd-2*pad-w-18,3);y+=rot;};
 const legenda=(cx,cw,nome,sub,preco,liga,yy)=>{x.textAlign='center';
  const t=caber(x,nome,cw-6,2,[fs,fs-2,fs-4],700);x.font=F(700,t.s);x.fillStyle='#fff';let ly=yy+fs*1.35;
  if(t.ls.length===1)ly+=fs*0.5;t.ls.forEach((l,i)=>x.fillText(l,cx,ly+i*fs*1.1));ly+=(t.ls.length-1)*fs*1.1;
  if(sub){ly+=fs*1.05;x.font=F(400,Math.round(fs*0.8));x.fillStyle='rgba(255,255,255,.72)';x.fillText(sub,cx,ly);}else ly+=fs*1.05;
  ly+=fs*1.5;x.font=F(800,Math.round(fs*1.3));const pt=brl(preco);
  if(liga&&liga>preco*1.02){x.font=F(400,Math.round(fs*0.85));const lt='Liga '+brl(liga),lw=x.measureText(lt).width;x.font=F(800,Math.round(fs*1.3));const pw=x.measureText(pt).width,tot=lw+16+pw,x1=cx-tot/2;
   x.textAlign='left';x.font=F(400,Math.round(fs*0.85));x.fillStyle='rgba(255,255,255,.6)';x.fillText(lt,x1,ly-2);x.fillRect(x1,ly-9,lw,2);
   x.font=F(800,Math.round(fs*1.3));x.fillStyle='#4ade80';x.fillText(pt,x1+lw+16,ly);x.textAlign='center';}
  else{x.fillStyle='#4ade80';x.fillText(pt,cx,ly);}};
 if(nl){rotulo('📦 LACRADOS');sel.lac.forEach((l,i)=>{const X=fL.x0+i*(fL.cw+gap);desenhaLacrado(x,lacI[i],X,y,fL.cw,hL);
   legenda(X+fL.cw/2,fL.cw,O.bonito(l.nome),l.q>1?l.q+' unidades':'última unidade!',l.p,l.liga,y+hL);});y+=hL+txtH;}
 if(nl&&nc)y+=26;
 if(nc){rotulo('🃏 CARTAS AVULSAS');sel.car.forEach((c,i)=>{const X=fC.x0+i*(fC.cw+gap);desenhaCarta(x,carI[i],X,y,fC.cw,hC,12);
   legenda(X+fC.cw/2,fC.cw,c.carta,[c.cod,c.estado,c.idioma].filter(Boolean).join(' · '),c.p,c.liga,y+hC);});y+=hC+txtH;}
 // rodapé
 x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,H-104,Wd,104);x.textAlign='center';x.textBaseline='middle';
 x.font=F(900,40);x.fillStyle='#facc15';x.fillText('🛒 tinyurl.com/maloritcg',Wd/2,H-60);
 x.font=F(400,22);x.fillStyle='rgba(255,255,255,.8)';x.fillText('Finalize pelo WhatsApp · frete calculado na hora',Wd/2,H-24);x.textBaseline='alphabetic';
 return new Promise(res=>cv.toBlob(b=>res(new File([b],'ofertas-malori.jpg',{type:'image/jpeg'})),'image/jpeg',0.9));
};
O.verImagem=async(slot=0)=>{const f=await O.imagem(await O.selecao(slot));W.open(URL.createObjectURL(f));return 'ok';};

// ---------- WhatsApp ----------
const N=()=>W.__nucleo;
// seletor de arquivo do WhatsApp: só marca o input (mesmo esquema do leilão/Caça; normalmente já instalado por outra parte)
if(!W.__oc){W.__oc=W.HTMLInputElement.prototype.click;W.HTMLInputElement.prototype.click=function(){if(this.type==='file'&&this.id!=='malori-store'){this.setAttribute('data-claude','fi');if(!this.isConnected){this.style.display='none';document.body.appendChild(this);}return;}return W.__oc.call(this);};}
const capBox=()=>[...document.querySelectorAll('[contenteditable=true]')].filter(e=>!e.closest('footer')&&!e.closest('#side')&&e.offsetParent).pop();
const fecharEditor=async()=>{const x=[...document.querySelectorAll('[role=dialog] button')].find(b=>b.innerText.trim()==='Descartar');
 if(!x){[...document.querySelectorAll('[aria-label="Fechar"]')].filter(e=>e.offsetParent).pop()?.click();await sleep(800);[...document.querySelectorAll('[role=dialog] button')].find(b=>b.innerText.trim()==='Descartar')?.click();}else x.click();await sleep(800);};
const achaTodos=()=>[...document.querySelectorAll('button,[role=button],[role=option],[role=listitem]')].find(e=>e.offsetParent&&!e.closest('#main [role=row]')&&!e.closest('#pane-side')&&/Mencione todos os membros|Mencionar todos|Mention everyone/i.test(e.innerText||''));
// manda a foto com a legenda; todos=true tenta pôr @todos no começo da legenda. Devolve se a menção entrou.
O.enviarFoto=async(file,cap,tit,todos)=>{const nu=N();
 const plus=document.querySelector('footer [aria-label="Anexar"], footer button[title="Anexar"], footer [data-icon="plus-rounded"], footer [data-icon="plus"]');if(!plus)throw 'sem botão +';
 document.querySelectorAll('input[data-claude]').forEach(e=>e.removeAttribute('data-claude'));
 (plus.closest('button,[role=button]')||plus).click();
 const it=await wait(()=>{const a=[...document.querySelectorAll('*')].filter(e=>e.children.length<4&&/^Fotos e vídeos$/.test((e.innerText||'').trim()));return a[a.length-1];},5000);
 if(!it){document.body.click();throw 'menu sem Fotos e vídeos';}
 (it.closest('li,[role=button],[role=menuitem],button,div[tabindex]')||it).click();
 let mencao=false;
 try{const fi=await wait(()=>document.querySelector('input[data-claude]'),5000);if(!fi)throw 'sem input de foto';
  const dt=new DataTransfer();dt.items.add(file);fi.files=dt.files;fi.dispatchEvent(new Event('change',{bubbles:true}));
  const box=await wait(capBox,15000);if(!box)throw 'editor da foto não abriu';await sleep(900);box.focus();
  if(todos){document.execCommand('insertText',false,'@');const op=await wait(achaTodos,4000);
   if(op){click(op);await sleep(900);mencao=/@(all|todos|everyone)/i.test(capBox()?.innerText||'');}
   if(!mencao){for(let i=0;i<3&&(capBox()?.innerText||'').trim();i++){capBox().focus();document.execCommand('delete',false);await sleep(150);}}}
  const b2=capBox();b2.focus();const s=getSelection(),r=document.createRange();r.selectNodeContents(b2);r.collapse(false);s.removeAllRanges();s.addRange(r);
  const d2=new DataTransfer();d2.setData('text/plain',(mencao?' ':'')+cap);b2.dispatchEvent(new ClipboardEvent('paste',{clipboardData:d2,bubbles:true,cancelable:true}));await sleep(1200);
  if(!nrm(capBox()?.innerText||'').match(/ofertas? do dia/))throw 'legenda não entrou';
  if(!(typeof tit==='function'?tit():nu.noChat(tit)))throw 'chat mudou';
  const b=[...document.querySelectorAll('[aria-label^="Enviar"]')].filter(e=>e.offsetParent&&!e.closest('footer')).pop();if(!b)throw 'sem botão enviar (foto)';
  (b.closest('button,[role=button]')||b).click();await sleep(3000);
 }catch(e){await fecharEditor();throw e;}
 return mencao;};
// acha o título exato do grupo na lista (maiúscula/emoji não importam)
O.titulo=async()=>{const alvo=nrm(CFG.GRUPO);
 try{const c=U.__hidetag.chat(CFG.GRUPO),tt=String(c.formattedTitle||'').trim();if(tt){localStorage.malori_ofertas_titulo=tt;return tt;}}catch(e){} // v3.45: sem depender da lista na tela
 const acha=sel=>[...document.querySelectorAll(sel)].map(s=>s.getAttribute('title')||'').find(t=>nrm(t)===alvo);
 let t=acha('#pane-side span[title]');
 if(!t&&W.__ms&&W.__ms.setSearch){W.__ms.setSearch(CFG.GRUPO);t=await wait(()=>acha('#side span[title]'),8000);W.__ms.setSearch('');await sleep(600);}
 if(t)localStorage.malori_ofertas_titulo=t;return t||localStorage.malori_ofertas_titulo||null;};
const caixa=()=>document.querySelector('footer [contenteditable=true]');
// @todos: digita "@" e clica em "Mencione todos os membros do grupo" (igual ao leilão); se não aparecer, devolve false
const mencionarTodos=async()=>{const b=caixa();if(!b)return false;b.focus();document.execCommand('insertText',false,'@');
 const op=await wait(achaTodos,4000);if(!op)return false;click(op);await sleep(900);
 return /^@(all|todos|everyone)\b/i.test((caixa()?.innerText||'').trim())&&!achaTodos();};
O.postar=async todos=>{
 const nu=N();if(!nu)throw 'sem Núcleo';
 const sel=await O.selecao(O.slotAtual()),txt=await O.texto(0,sel);
 let foto=null;try{foto=await O.imagem(sel);}catch(e){ev('imagem não montou: '+e);}
 const tit=await O.titulo();if(!tit)throw 'não achei o grupo "'+CFG.GRUPO+'"';
 if(!await nu.abrir(tit,tit))throw 'não abri o grupo';
 await sleep(1200);
 const b=caixa();if(!b)throw 'sem caixa de texto';if(b.innerText.trim())throw 'caixa com rascunho';
 if(foto){
  try{const ht=todos&&U.__hidetag&&U.__hidetag.ok();const m=await O.enviarFoto(foto,txt,tit,todos&&!ht);
   if(ht){await sleep(1500);try{await U.__hidetag.enviar(tit,'👆 Saiu a oferta do dia! Confere aí 🔥\n\n🤖 _Mensagem automática da malori TCG_');return 'com foto + marcação oculta';}catch(e){ev('marcação oculta falhou: '+e);}}
   if(!todos||m)return 'com foto'+(todos?' e @todos':'');
   // a menção não entrou na legenda: manda um @todos curto logo depois
   await sleep(2000);
   if(await mencionarTodos()){const b2=caixa();b2.focus();const s=getSelection(),r=document.createRange();r.selectNodeContents(b2);r.collapse(false);s.removeAllRanges();s.addRange(r);
    const dt=new DataTransfer();dt.setData('text/plain',' 👆 Saiu a oferta do dia! Confere aí 🔥');b2.dispatchEvent(new ClipboardEvent('paste',{clipboardData:dt,bubbles:true,cancelable:true}));await sleep(900);
    const s2=document.querySelector('footer [aria-label="Enviar"]');if(s2){(s2.closest('button,[role=button]')||s2).click();await sleep(1500);return 'com foto + @todos em mensagem separada';}}
   await nu.limparCaixa(false);return 'com foto (sem @todos: o WhatsApp não ofereceu a menção)';
  }catch(e){ev('foto falhou ('+e+'), vou mandar só o texto');await sleep(1000);if(!nu.noChat(tit))await nu.abrir(tit,tit);
   const b3=caixa();if(b3&&b3.innerText.trim())await nu.limparCaixa(false);}
 }
 if(todos&&U.__hidetag&&U.__hidetag.ok()){try{await U.__hidetag.enviar(tit,txt);return 'só texto, com marcação oculta';}catch(e){ev('marcação oculta falhou: '+e);}}
 let como='só texto, sem @todos';
 if(todos){
  if(await mencionarTodos()){
   const b2=caixa();b2.focus();const sel=getSelection(),r=document.createRange();r.selectNodeContents(b2);r.collapse(false);sel.removeAllRanges();sel.addRange(r);
   const dt=new DataTransfer();dt.setData('text/plain',' '+txt);b2.dispatchEvent(new ClipboardEvent('paste',{clipboardData:dt,bubbles:true,cancelable:true}));await sleep(1200);
   if(!nu.noChat(tit))throw 'chat mudou';
   if(!nrm(b2.innerText).match(/ofertas? do dia/)){await nu.limparCaixa(false);throw 'colagem falhou depois do @todos';}
   const s=document.querySelector('footer [aria-label="Enviar"]');if(!s)throw 'sem botão enviar';(s.closest('button,[role=button]')||s).click();await sleep(1500);
   return 'com @todos';}
  await nu.limparCaixa(false);como='sem @todos (o WhatsApp não ofereceu a menção)';}
 await nu.colarEnviar(txt,{check:tit});
 return como;};

// ---------- agenda ----------
const hoje=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
O.plano=()=>{const l=jget(KEY,{}),k=hoje();l.dias=l.dias||{};
 if(!l.dias[k]){l.dias[k]={jit:CFG.HORARIOS.map(()=>Math.floor(Math.random()*(CFG.JITTER_MIN+1))),slots:{}};
  const ks=Object.keys(l.dias).sort();while(ks.length>7)delete l.dias[ks.shift()];jset(KEY,l);}
 const d=l.dias[k],b=new Date();
 return CFG.HORARIOS.map((h,i)=>({i,id:h.id,todos:h.todos,t:new Date(b.getFullYear(),b.getMonth(),b.getDate(),h.h,h.m+d.jit[i]).getTime(),st:d.slots[h.id]||{}}));};
// v1.3: resumo de hoje pro /status e a planilha de status
O.resumo=()=>{try{return O.plano().map(x=>`${x.id} ${x.st.ok?'✅ '+x.st.ok:x.st.pulado?'⏭️ '+x.st.pulado:x.st.erros?'⚠️ '+x.st.erros+' erro(s)':'⏳ '+new Date(x.t).toLocaleTimeString('pt-BR').slice(0,5)}`).join(' · ');}catch(e){return 'erro: '+e;}};
O.slotAtual=()=>{const p=O.plano(),agora=Date.now();let s=0;for(const x of p)if(agora>=x.t-30*60000)s=x.i;return s;};
const marca=(id,o)=>{const l=jget(KEY,{}),k=hoje();if(!l.dias||!l.dias[k])return;l.dias[k].slots[id]={...(l.dias[k].slots[id]||{}),...o};jset(KEY,l);};
const leilaoNoGrupo=()=>{try{const nu=N();if(!nu||!nu.leilaoRodando())return false;const g=W.__leilao&&W.__leilao.cfg&&W.__leilao.cfg().grupo;return nrm(g)===nrm(CFG.GRUPO);}catch(e){return false}};
O.tick=async()=>{const nu=N();if(!nu||O.rodando||!document.querySelector('#pane-side')||nu.pausado()||(nu.parado&&nu.parado('oferta')))return;
 const agora=Date.now();
 for(const s of O.plano()){
  if(s.st.ok||s.st.pulado||agora<s.t)continue;
  if(agora-s.t>CFG.ATRASO_MAX_MIN*60000){marca(s.id,{pulado:s.st.semOferta?'sem oferta aprovada':'atrasado'});ev('PULOU '+s.id+' (passou de 1h30 do horário)');continue;}
  if(leilaoNoGrupo()){marca(s.id,{pulado:'leilão'});ev('PULOU '+s.id+' (leilão rodando no grupo)');continue;}
  if(CFG.UNICA){ // sem linha aprovada: não ocupa a tela nem conta como erro; olha de novo a cada 5 min até passar 1h30
   if(agora-(O.olhou||0)<5*60000)continue;
   try{await O.doDia();if(s.st.semOferta)marca(s.id,{semOferta:false});}catch(e){if(e===O.SEM_OFERTA){O.olhou=agora;if(!s.st.semOferta){marca(s.id,{semOferta:true});ev(s.id+': '+e);}continue;}}}
  O.rodando=true;
  try{const r=await nu.com('oferta',2,()=>O.postar(s.todos),{esperar:true,timeout:10*60000});
   if(r===nu.OCUPADO){ev(s.id+': tela ocupada, tento de novo');return;}
   marca(s.id,{ok:new Date().toLocaleTimeString('pt-BR').slice(0,5),como:r});ev('POSTADO '+s.id+' ('+r+')');
  }catch(e){const n=(s.st.erros||0)+1;marca(s.id,{erros:n,erro:String(e)});ev('ERRO '+s.id+' tentativa '+n+': '+e);
   if(n>=3){marca(s.id,{pulado:'erro'});try{await nu.com('oferta',2,()=>nu.pv('🤖 Ofertas do grupo ('+s.id+') não saíram: '+e+'. Pulei esse horário.'),{esperar:true,timeout:5*60000});}catch(x){}}}
  finally{O.rodando=false;}
  return;}
};

// ---------- comandos no seu chat ----------
O.cmdTick=async()=>{const nu=N();if(!nu||O.rodando)return;
 const pv=nu.previaSelf(),cmd=pv.find(t=>/^\/oferta\b/i.test(t)),ult=localStorage.getItem('malori_ofertas_cmdult')||'';
 if(!cmd){if(ult)localStorage.removeItem('malori_ofertas_cmdult');return;}
 const sig=cmd+' @'+(pv.find(t=>/^\d{1,2}:\d{2}$/.test(t))||'');if(sig===ult)return;
 localStorage.setItem('malori_ofertas_cmdult',sig);ev('COMANDO '+cmd);O.rodando=true;
 try{const c=nrm(cmd);
  if(/agora|todos/.test(c)){const todos=/todos/.test(c);let r;
   try{r=await nu.com('oferta',2,()=>O.postar(todos),{esperar:true,timeout:10*60000});}catch(e){r='erro: '+e;}
   await nu.com('oferta',2,()=>nu.pv('🤖 Ofertas no grupo: '+(r===nu.OCUPADO?'tela ocupada, manda de novo daqui a pouco':r==='erro'?r:/^erro/.test(r)?r:'postado ('+r+')')),{esperar:true,timeout:5*60000});}
  else{let t,f=null;try{const sel=await O.selecao(O.slotAtual());t=await O.texto(0,sel);try{f=await O.imagem(sel);}catch(e){ev('prévia sem imagem: '+e);}}catch(e){t='(erro: '+e+')';}
   const p=O.plano().map(x=>`${x.id} ${new Date(x.t).toLocaleTimeString('pt-BR').slice(0,5)}${x.todos?' (@todos)':''}: ${x.st.ok?'✅ '+x.st.ok:x.st.pulado?'⏭️ '+x.st.pulado:'⏳'}`).join('\n');
   const cab='🤖 *Prévia das ofertas* (não foi pro grupo)\nHoje: '+p.split('\n').join(' · ')+'\nPra postar já: /oferta agora · com @todos: /oferta todos\n— — —\n\n';
   await nu.com('oferta',2,async()=>{let ok=false;
    if(f)try{if(await nu.abrirSelf()){await sleep(1000);await O.enviarFoto(f,cab+t,()=>nu.noSelf(),false);ok=true;}}catch(e){ev('prévia com foto falhou: '+e);}
    if(!ok)await nu.pv(cab+t);
    try{await nu.abrir((W.__ms&&W.__ms.GROUP)||nu.GRUPO,(W.__ms&&W.__ms.GCHK)||nu.GCHK);}catch(e){}},{esperar:true,timeout:5*60000});}
 }catch(e){ev('ERRO comando: '+e);}finally{O.rodando=false;}};

// ---------- liga ----------
(async()=>{
 if(!await wait(()=>W.__nucleo&&document.querySelector('#pane-side'),10*60000)){ev('sem Núcleo depois de 10 min: ofertas não ligaram');return;}
 ev('script carregado v'+O.v+' (dentro do script único)');
 await sleep(30000);
 setInterval(()=>{O.tick().catch(e=>ev('tick erro '+e));},60000);
 setInterval(()=>{O.cmdTick().catch(e=>ev('cmd erro '+e));},6000);
 O.tick().catch(e=>ev('tick erro '+e));
})();
})();
});


// ======== PARTE: Avisos da apostila (v0.1.0, 19/12/2026) ========
// Avisos da Apostila Revans (Krav Maga) pelo WhatsApp. A apostila grava cada aviso na planilha "Apostila Revans - Avisos WhatsApp"
// (aba Fila); esta parte lê a aba Pendentes a cada 1 min (com o login do Google do Chrome, a aba não é pública) e manda um por vez,
// 20 a 40 s entre eles, com a trava do Núcleo. Abre a conversa recarregando em /send?phone=. Registra enviado/erro no formulário de status.
// Para tudo se o WhatsApp pedir login (QR) ou mostrar bloqueio. Comandos no seu chat: /avisos · /avisos volta. Console: __avisos.status()
quandoPronto(()=>parte('Avisos da apostila',()=>{
const W=U;
if(W.__avisos)return;

// ===================== CONFIGURAÇÃO =====================
const CFG={
 // Os números vêm da apostila (WhatsApp salvo no cadastro do aluno). Se quiser travar numa lista, ponha aqui (só dígitos, com 55);
 // vazio = aceita qualquer número que a apostila mandar.
 TURMA:[],
 LIMITE_DIA:30,                 // máximo de avisos enviados por dia
 INTERVALO:[20,40],             // segundos sorteados entre um envio e outro
 CADA_MS:60*1000,               // olha a planilha a cada 1 min
 RODAPE:'\n\n🤖 _Mensagem automática da apostila Revans_',
 CSV:'https://docs.google.com/spreadsheets/d/1nKdIys8bCcpVRQrxB5mDYjRFc-Fnfc1VQFJdYEQcaa4/gviz/tq?tqx=out:csv&sheet=Pendentes',
 FORM:'https://docs.google.com/forms/d/e/1FAIpQLScEF6eczxIQTiN85b9vh0LUSdS77eB23ZOoGbscxv0TryJpzA/formResponse',
 ENTRY:'entry.611922',
 DONO_TRAVA:'apostila', PRIO:3, MAX_MIN:4,
};
// ========================================================

const A=W.__avisos={VER:'0.1.0',CFG};
const agora=()=>Date.now();
const sleep=x=>new Promise(r=>setTimeout(r,x));
const hora=t=>new Date(t).toLocaleString('pt-BR');
const hoje=()=>new Date().toLocaleDateString('pt-BR');
const jget=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}};
const jset=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const K={estado:'malori_apostila_estado',feitos:'malori_apostila_feitos',dia:'malori_apostila_dia',parado:'malori_apostila_parado',
 regs:'malori_apostila_registros',log:'malori_apostila_log',prox:'malori_apostila_proximo',cmd:'malori_apostila_cmdult'};
const log=m=>{const l=jget(K.log,[]).slice(-200);l.push(hora(agora())+' · '+m);jset(K.log,l);try{console.log('[avisos] '+m)}catch(e){}};
const dig=s=>String(s||'').replace(/\D/g,'');
const N=()=>W.__nucleo||null;

// ---------- registros (formulário de status), com fila para tentar de novo ----------
const mandarRegistros=()=>{const fila=jget(K.regs,[]);if(!fila.length||A.enviandoRegs)return;A.enviandoRegs=true;
 const r=fila[0];
 GM_xmlhttpRequest({method:'POST',url:CFG.FORM,anonymous:true,timeout:20000,
  headers:{'Content-Type':'application/x-www-form-urlencoded'},
  data:CFG.ENTRY+'='+encodeURIComponent(r),
  onload:x=>{A.enviandoRegs=false;if(x.status===200){jset(K.regs,jget(K.regs,[]).filter(v=>v!==r));setTimeout(mandarRegistros,1500);}else log('form http '+x.status);},
  onerror:()=>{A.enviandoRegs=false;log('form: rede');},ontimeout:()=>{A.enviandoRegs=false;log('form: timeout');}});};
const registrar=(id,st,info)=>{const linha=[id,st,String(info||'').replace(/[|\n]/g,' ').slice(0,300)].join('|');
 jset(K.regs,[...jget(K.regs,[]),linha]);log('registro '+linha);mandarRegistros();};

// ---------- controle ----------
const feitos=()=>jget(K.feitos,{});
const marcarFeito=(id,st)=>{const f=feitos();f[id]={st,ts:agora()};const ks=Object.keys(f);if(ks.length>800)ks.sort((a,b)=>f[a].ts-f[b].ts).slice(0,ks.length-800).forEach(k=>delete f[k]);jset(K.feitos,f);};
const contDia=()=>{const d=jget(K.dia,{});return d.dia===hoje()?d.n:0;};
const somaDia=()=>{jset(K.dia,{dia:hoje(),n:contDia()+1});};
A.parado=()=>jget(K.parado,null);
A.parar=(motivo)=>{if(A.parado())return;jset(K.parado,{motivo,ts:agora()});log('PAROU: '+motivo);registrar('SISTEMA','parado',motivo);
 A.avisarDono('🤖 ⛔ *Avisos da apostila parados.*\nMotivo: '+motivo+'\nPra religar, manda: /avisos volta');};
A.voltar=()=>{const t=!!A.parado();localStorage.removeItem(K.parado);log('VOLTOU');return t;};

// ---------- WhatsApp: login, bloqueio ----------
const txtPagina=()=>(document.body&&document.body.innerText||'').slice(0,4000);
A.precisaLogin=()=>!!document.querySelector('canvas[aria-label*="QR" i],canvas[aria-label*="scan" i],[data-ref] canvas')||
 /escaneie o c[oó]digo|scan the qr|use o whatsapp no seu celular|entrar com n[uú]mero de telefone|log in with phone number/i.test(txtPagina())&&!document.querySelector('#pane-side');
A.bloqueado=()=>/(banid|conta (foi |est[aá] )?(bloquead|suspens|restrit)|n[aã]o tem (autoriza|permiss)[aã]o para usar o whatsapp|not allowed to use whatsapp|temporarily banned|account (is|has been) (banned|restricted|suspended))/i.test(
 [...document.querySelectorAll('[role=dialog],[data-animate-modal-popup],div[data-testid*=popup]')].map(e=>e.innerText).join(' '));
const checarConta=()=>{if(A.precisaLogin()){A.parar('o WhatsApp Web pediu login (QR code)');return false;}
 if(A.bloqueado()){A.parar('o WhatsApp Web mostrou aviso de bloqueio/restrição');return false;}return true;};
A.avisarDono=async(txt)=>{const n=N();if(!n||A.precisaLogin())return false;
 try{const r=await n.com('nucleo',0,()=>n.pv(txt),{esperar:true,timeout:5*60000});return r===true;}catch(e){log('aviso PV falhou '+e);return false;}};

// ---------- planilha ----------
const csv=t=>{const rows=[];let row=[],f='',q=false;
 for(let i=0;i<t.length;i++){const c=t[i];
  if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++;}else q=false;}else f+=c;}
  else if(c==='"')q=true;else if(c===','){row.push(f);f='';}
  else if(c==='\n'||c==='\r'){if(c==='\r'&&t[i+1]==='\n')i++;row.push(f);rows.push(row);row=[];f='';}
  else f+=c;}
 if(f||row.length){row.push(f);rows.push(row);}return rows;};
const baixar=()=>new Promise((ok,ruim)=>GM_xmlhttpRequest({method:'GET',url:CFG.CSV+'&t='+agora(),timeout:30000,
 onload:r=>{try{
  if(r.status!==200)throw 'http '+r.status;
  if(/^\s*</.test(r.responseText))throw 'resposta não é CSV (login do Google? confira se o Chrome está logado na conta gabmaloristore)';
  const rows=csv(r.responseText),h=(rows[0]||[]).map(x=>x.trim().toLowerCase());
  const I=k=>h.indexOf(k);if(I('id')<0||I('zap')<0||I('texto')<0)throw 'cabeçalho inesperado: '+rows[0];
  ok(rows.slice(1).map(x=>({id:(x[I('id')]||'').trim(),nome:(x[I('nome')]||'').trim(),zap:dig(x[I('zap')]),texto:(x[I('texto')]||'').trim(),tipo:(x[I('tipo')]||'').trim()})).filter(x=>x.id));
 }catch(e){ruim(e);}},onerror:()=>ruim('rede'),ontimeout:()=>ruim('timeout')}));

// ---------- ciclo ----------
A.ultimo='';A.ultimoErro='';
A.motivo='ainda não olhou';
const why=m=>{A.motivo=m+' ('+new Date().toLocaleTimeString('pt-BR').slice(0,5)+')';};
A.tick=async()=>{if(A.rodando){if(agora()-(A.rodandoDesde||0)>3*60000){A.rodando=false;log('tick preso, destravei');}else return;}A.rodando=true;A.rodandoDesde=agora();
 try{
  mandarRegistros();
  {const es=jget(K.estado,null);if(es){why('envio em andamento: '+es.id);if(agora()-es.ts>6*60000)await A.continuar();return;}}
  if(A.parado())return why('parado');
  if(!document.querySelector('#pane-side'))return why('WhatsApp carregando');
  if(!checarConta())return why('conta: login ou bloqueio');
  const n=N();if(!n){A.ultimoErro='sem Núcleo';return why('sem Núcleo');}
  if(n.pausado())return why('scripts em /pausa');
  if(n.parado('avisos'))return why('desligado no menu (ou /pausa avisos)'); // v3.47: o que chegar fica na planilha e sai ao religar
  if(agora()<+(localStorage.getItem(K.prox)||0))return why('esperando o intervalo entre mensagens');
  let lista;try{lista=await Promise.race([baixar(),sleep(45000).then(()=>{throw 'planilha não respondeu em 45 s';})]);A.ultimoErro='';}catch(e){A.ultimoErro=String(e);log('planilha: '+e);return why('erro ao ler a planilha');}
  if(n.pausado()||n.parado('avisos'))return why('desligado no menu (ou /pausa avisos)'); // desligou enquanto lia a planilha
  A.vistos=lista.length;
  const f=feitos();
  const turma=new Set(CFG.TURMA.map(dig));
  const novos=lista.filter(it=>!f[it.id]);
  if(!novos.length)return why('planilha lida: '+lista.length+' pendente(s), nenhum novo'+(lista.length?' (já tentados: '+lista.map(x=>x.id.slice(-8)+'='+(f[x.id]||{}).st).join(', ')+')':''));
  for(const it of novos){
   let erro='';
   if(!/^\d{12,13}$/.test(it.zap))erro='número inválido ('+it.zap+')';
   else if(turma.size&&!turma.has(it.zap))erro='número fora da lista da turma';
   else if(!it.texto)erro='texto vazio';
   else if(it.texto.length>3500)erro='texto longo demais';
   if(erro){marcarFeito(it.id,'erro');registrar(it.id,'erro',erro);continue;}
   if(contDia()>=CFG.LIMITE_DIA){if(localStorage.getItem('malori_apostila_limav')!==hoje()){localStorage.setItem('malori_apostila_limav',hoje());log('limite do dia');A.avisarDono('🤖 Avisos da apostila: chegou no limite de '+CFG.LIMITE_DIA+' por hoje. O resto sai amanhã.');}return why('limite do dia');}
   // v3.28: jeito principal = módulos do WhatsApp (o mesmo pvNumero das cobranças do leilão): não mexe na tela nem recarrega
   const H=W.__hidetag;
   if(H&&H.pvNumero&&H.ok&&H.ok()){
    marcarFeito(it.id,'tentando');why('enviando para '+it.zap);
    try{await H.pvNumero(it.zap,it.texto+CFG.RODAPE);somaDia();marcarFeito(it.id,'enviado');registrar(it.id,'enviado',hora(agora()));log('ENVIADO '+it.id+' → '+it.zap+' (sem recarregar)');why('enviado para '+it.zap);}
    catch(x){marcarFeito(it.id,'erro');registrar(it.id,'erro','falhou ao enviar: '+x);log('ERRO '+it.id+': '+x);why('erro ao enviar: '+x);}
    const [ia,ib]=CFG.INTERVALO;localStorage.setItem(K.prox,String(agora()+(ia+Math.random()*(ib-ia))*1000));
    return;}
   // reserva: abrir pelo link (recarrega a página)
   if(n.leilaoRodando&&n.leilaoRodando())return why('leilão rodando (não recarrego no meio)');
   if(!n.pegar(CFG.DONO_TRAVA,CFG.PRIO,{maxMin:CFG.MAX_MIN}))return why('tela ocupada'+(n.trava?' por '+n.nome(n.trava.dono):''));
   // marca ANTES de abrir: se algo der errado daqui pra frente, vira erro e nunca é reenviado
   marcarFeito(it.id,'tentando');
   jset(K.estado,{fase:'abrindo',ts:agora(),id:it.id,zap:it.zap,nome:it.nome,texto:it.texto});
   log('abrindo conversa '+it.id+' → '+it.zap);why('abrindo conversa '+it.zap);
   await sleep(300);
   location.href='https://web.whatsapp.com/send?phone='+it.zap;  // recarrega e abre a conversa do número
   return;
  }
  why('planilha lida: só tinha erro de validação');
 }catch(e){log('tick erro '+e);why('erro: '+e);}finally{A.rodando=false;}};

// depois de recarregar em /send?phone=...: confere a conversa, envia e registra
A.continuar=async()=>{const e=jget(K.estado,null);if(!e)return;
 const fim=(st,info)=>{localStorage.removeItem(K.estado);marcarFeito(e.id,st);registrar(e.id,st,info);
  const [a,b]=CFG.INTERVALO;localStorage.setItem(K.prox,String(agora()+(a+Math.random()*(b-a))*1000));
  try{N()&&N().soltar(CFG.DONO_TRAVA);}catch(x){}};
 if(agora()-e.ts>5*60000){fim('erro','não terminou de abrir a conversa (página recarregada no meio?)');return;}
 if(!A.urlCerta){fim('erro','a página não abriu pelo link do número (recarregou por outro motivo); não enviei');return;}
 // pega a trava ANTES de o WhatsApp terminar de carregar (os outros scripts só mexem depois do #pane-side)
 const n=N();
 if(!n){fim('erro','sem Núcleo depois de recarregar');return;}
 if(!await n.esperar(CFG.DONO_TRAVA,CFG.PRIO,{maxMin:CFG.MAX_MIN,timeout:20000})){fim('erro','outro script pegou a tela antes; não enviei');return;}
 // espera carregar (ou pedir login)
 const t0=agora();while(agora()-t0<90000){if(document.querySelector('#pane-side')||A.precisaLogin())break;await sleep(500);}
 if(A.precisaLogin()){fim('erro','WhatsApp pediu login');A.parar('o WhatsApp Web pediu login (QR code)');return;}
 if(A.bloqueado()){fim('erro','aviso de bloqueio');A.parar('o WhatsApp Web mostrou aviso de bloqueio/restrição');return;}
 // a conversa do número abre sozinha; se o número não tem WhatsApp aparece um aviso
 let res=null;const t1=agora();
 while(agora()-t1<45000){
  const dlg=[...document.querySelectorAll('[role=dialog],[data-animate-modal-popup]')].map(x=>x.innerText).join(' ');
  if(/inv[aá]lid|n[aã]o est[aá] no whatsapp|isn.t on whatsapp|invalid/i.test(dlg)){res='semzap';break;}
  if(document.querySelector('#main footer [contenteditable=true]')){res='aberta';break;}
  await sleep(500);}
 if(res==='semzap'){try{const b=[...document.querySelectorAll('[role=dialog] button')].pop();b&&b.click();}catch(x){}
  fim('erro','número sem WhatsApp ou inválido');return;}
 if(res!=='aberta'){fim('erro','a conversa não abriu em 45 s');return;}
 try{
  await sleep(1500);
  // guarda o nome da conversa que abriu pelo número; o colarEnviar confere que ainda é ela na hora de enviar
  const cab=(document.querySelector('#main header')?.innerText||'').replace(/^\s*\p{L}\s*\n+(?=\s*\S)/u,'').split('\n')[0].trim();
  if(!cab)throw 'sem cabeçalho da conversa';
  const texto=e.texto+CFG.RODAPE;
  await n.colarEnviar(texto,{check:cab,limparRobo:true});
  // confere se a mensagem saiu (última mensagem minha com o começo do texto)
  await sleep(2500);
  const ini=e.texto.slice(0,25);
  const saiu=[...document.querySelectorAll('#main [role=row]')].slice(-3).some(r=>r.innerText.includes(ini));
  somaDia();
  fim('enviado',hora(agora())+(saiu?'':' (não consegui conferir na tela)'));
  log('ENVIADO '+e.id+' → '+e.zap);
 }catch(x){fim('erro','falhou ao enviar: '+x);}};

// ---------- /avisos no seu chat ----------
A.textoStatus=()=>{const p=A.parado(),e=jget(K.estado,null),prox=+(localStorage.getItem(K.prox)||0);
 return ['🤖 *Avisos da apostila* v'+A.VER,
  p?'⛔ Parado desde '+hora(p.ts)+': '+p.motivo+'\nPra religar: /avisos volta':N()&&N().parado('avisos')?'⏸️ Desligado no menu. Pra religar: /avisos volta':'▶️ Rodando (olha a planilha a cada 1 min)',
  'Enviados hoje: '+contDia()+' de '+CFG.LIMITE_DIA,
  'Último ciclo: '+A.motivo,
  (jget(K.log,[]).slice(-3).length?'Log:\n'+jget(K.log,[]).slice(-3).join('\n'):''),
  CFG.TURMA.length?'Números na lista: '+CFG.TURMA.length:'Números: os da apostila',
  e?'Enviando agora: '+e.id:'',
  prox>agora()?'Próximo envio liberado às '+new Date(prox).toLocaleTimeString('pt-BR'):'',
  A.ultimoErro?'⚠️ Último erro ao ler a planilha: '+A.ultimoErro:'',
  jget(K.regs,[]).length?'⏳ '+jget(K.regs,[]).length+' registro(s) esperando ir pro formulário':''].filter(Boolean).join('\n');};
A.cmdTick=async()=>{const n=N();if(!n||!n.previaSelf||A.cmdRodando)return;
 const pv=n.previaSelf(),cmd=pv.find(t=>/^\/avisos\b/i.test(t));const ult=localStorage.getItem(K.cmd)||'';
 if(!cmd){if(ult)localStorage.removeItem(K.cmd);return;}
 const sig=cmd+' @'+(pv.find(t=>/^\d{1,2}:\d{2}$/.test(t))||'');if(sig===ult)return;localStorage.setItem(K.cmd,sig);
 A.cmdRodando=true;
 try{let resp;if(/^\/avisos\s+volta/i.test(cmd))resp=[A.voltar(),n.voltarParte('avisos','comando')].some(Boolean)?'🤖 ▶️ Avisos da apostila religados.':'🤖 Os avisos já estavam rodando.';
  else resp=A.textoStatus();
  await n.com('nucleo',0,()=>n.pv(resp),{esperar:true,timeout:5*60000});}
 catch(e){log('cmd erro '+e);}finally{A.cmdRodando=false;}};

A.status=()=>({ver:A.VER,parado:A.parado(),hoje:contDia(),estado:jget(K.estado,null),registrosPendentes:jget(K.regs,[]).length,ultimoErro:A.ultimoErro,log:jget(K.log,[]).slice(-10)});

// ---------- liga ----------
(async()=>{
 A.urlCerta=(()=>{const e=jget(K.estado,null);if(!e)return false;let u=location.href;try{const nv=performance.getEntriesByType('navigation')[0];if(nv&&nv.name)u=nv.name;}catch(x){}/* a URL original da carga (o WhatsApp troca a barra de endereço depois) */try{return new URL(u).searchParams.get('phone')===e.zap||new URL(location.href).searchParams.get('phone')===e.zap;}catch(x){return false;}})();
 if(jget(K.estado,null))await A.continuar().catch(x=>{log('continuar erro '+x);try{const e=jget(K.estado,null);if(e){localStorage.removeItem(K.estado);marcarFeito(e.id,'erro');registrar(e.id,'erro','falha inesperada: '+x);}}catch(y){}try{N()&&N().soltar(CFG.DONO_TRAVA);}catch(y){}});
 setInterval(()=>{A.tick();},CFG.CADA_MS);
 setInterval(()=>{A.cmdTick().catch(()=>{});},6000);
 setInterval(()=>{if(!A.parado()&&document.querySelector('#app'))checarConta();},30000);
 setTimeout(()=>A.tick(),15000);
 log('avisos v'+A.VER+' carregado');
})();
}));

// ======== PARTE: Pedido do site (v1.0, 21/12/2026) ========
// O cliente fecha o carrinho no site e manda "Olá! Pedido na malori TCG: ..." no privado. Esta parte só LÊ essa mensagem (não responde nada)
// e põe na fila da planilha: "Pedido;id|conversa|telefone|perfil|data|nome|entrega|pagamento|frete|cupom|total|cpf|cep|endereço|itens".
// O Apps Script (v2.4) cria a reserva na aba Reservas e a mesa de Separação puxa de lá. Só pedidos que chegarem depois da instalação.
parte('Pedido do site',()=>{
if(U.__pedidoSite)return;const PS=U.__pedidoSite={v:'1.0',lidos:0,erro:''};
const jg=(k,d)=>{try{return JSON.parse(localStorage[k]||'null')||d;}catch(e){return d;}},js=(k,v)=>{localStorage[k]=JSON.stringify(v);};
if(!localStorage.malori_ped_desde)localStorage.malori_ped_desde=String(Date.now());
const NOMES='https://raw.githubusercontent.com/gabmaloristore-ops/malori-whatsapp/main/nomes-site.json';
const limpo=v=>String(v||'').replace(/[|¦\n\r]+/g,' ').replace(/\s+/g,' ').trim();
const num=s=>{const m=String(s||'').match(/([\d.]+,\d{2}|\d+)/);return m?Number(m[1].replace(/\./g,'').replace(',','.')):0;};
PS.ler=t=>{t=String(t||'').replace(/\r/g,'').replace(/\*/g,'').replace(/\u00a0/g,' ');
 if(!/^\s*(ol[aá]!?\s*)?pedido na malori tcg\s*:/i.test(t))return null;
 const topo=t.split(/\n\s*🛍️?\s*Enviar junto|\n\s*Produtos:/)[0],it=[];
 for(const l of topo.split('\n')){const m=l.match(/^\s*(?:•|-)?\s*(\d+)x\s+(.+?)\s+—\s+R\$\s*([\d.]+,\d{2})/);if(m)it.push({q:+m[1],n:m[2].trim(),tot:num(m[3])});}
 if(!it.length)return null;
 const c=re=>{const m=t.match(re);return m?m[1].trim():'';};
 return {itens:it,entrega:c(/^\s*Entrega:\s*(.+)$/mi),pag:c(/^\s*Pagamento:\s*(.+)$/mi),nome:c(/^\s*Nome:\s*(.+)$/mi),frete:/^\s*Frete:.*R\$/mi.test(t)?num(c(/^\s*Frete:.*?R\$\s*([\d.,]+)/mi)):0,
  cupom:c(/^\s*Cupom\s+(\S+)/mi),total:num(c(/^\s*TOTAL:\s*R\$\s*([\d.,]+)/mi)),cpf:c(/^\s*CPF:\s*(.+)$/mi),cep:c(/^\s*CEP:\s*(.+)$/mi),
  end:[c(/^\s*Endere[cç]o:\s*(.+)$/mi),c(/^\s*Bairro:\s*(.+)$/mi).replace(/\s+—\s+[A-Z]{2}$/,'')].filter(Boolean).join(', ')};};
let nomes=null,nomesTs=0;
const pegaNomes=()=>new Promise(r=>{if(nomes&&Date.now()-nomesTs<6*36e5)return r(nomes);
 GM_xmlhttpRequest({method:'GET',url:NOMES+'?t='+Date.now(),timeout:15000,onload:x=>{try{if(x.status===200){nomes=JSON.parse(x.responseText);nomesTs=Date.now();}}catch(e){}r(nomes||{});},onerror:()=>r(nomes||{}),ontimeout:()=>r(nomes||{})});});
PS.linha=(id,titulo,tel,push,t,p,mapa)=>'Pedido;'+[id,titulo,tel?'+'+tel:'',push,new Date(t).toLocaleDateString('pt-BR',{timeZone:'America/Sao_Paulo'}),p.nome,p.entrega,p.pag,p.frete||'',p.cupom,p.total||'',p.cpf,p.cep,p.end].map(limpo).join('|')
 +'|'+p.itens.map(x=>[x.q,x.n,mapa[x.n]||'',x.tot].map(limpo).join('~')).join('¦');
let ocup=false;
PS.tick=async()=>{if(ocup)return;ocup=true;try{
 let C=null;try{C=U.require&&U.require('WAWebCollections');}catch(e){}if(!C||!C.Chat)return;
 const desde=Math.max(Number(localStorage.malori_ped_desde)||Date.now(),Date.now()-3*864e5),vistos=jg('malori_ped_vistos',{});
 for(const ch of C.Chat.getModelsArray()){if(!ch.id||ch.id.server==='g.us'||ch.id.server==='newsletter'||ch.id.server==='broadcast'||!ch.msgs)continue;
  for(const m of ch.msgs.getModelsArray()){if(!m.id||m.id.fromMe||m.type!=='chat'||m.t*1000<desde)continue;
   const id=String(m.id.id||m.id._serialized||'').slice(-12);if(!id||vistos[id])continue;const p=PS.ler(m.body);if(!p)continue;
   const c=ch.contact||{},pn=c.phoneNumber,tel=String((pn&&(pn.user||String(pn._serialized||pn).replace(/@.*/,'')))||(ch.id.server==='c.us'?ch.id.user:'')||'').replace(/\D/g,'');
   const l=PS.linha(id,ch.formattedTitle||c.name||'',tel,c.pushname||c.notifyName||'',m.t*1000,p,await pegaNomes());
   const f=jg('malori_leilao_fila',[]);f.push({ts:Date.now()+f.length,txt:l});js('malori_leilao_fila',f);
   vistos[id]=Date.now();const ks=Object.keys(vistos);if(ks.length>400)delete vistos[ks[0]];js('malori_ped_vistos',vistos);PS.lidos++;PS.ultimo=l.slice(0,120);}}
 }catch(e){PS.erro=String(e);}finally{ocup=false;}};
setInterval(PS.tick,20000);
});
// ======== PARTE: Pix e site (v1.0, 26/12/2026) ========
// /pix, /site ou /pix site escrito POR VOCÊ dentro de uma conversa (privado ou grupo, do celular ou do PC): manda ali a chave Pix e/ou o link.
// Só mensagem sua, de até 10 min atrás, uma vez cada. Vai pelos módulos do WhatsApp, sem mexer na tela, então não espera a vez nem a pausa.
// Não leva o aviso de mensagem automática: quem está mandando é você.
parte('Pix e site',()=>{
if(U.__pixSite)return;const P=U.__pixSite={v:'1.0',enviados:0,erro:''},KV='malori_pixsite_vistos',JANELA=10*60000;
P.PIX='💳 A chave *Pix (CNPJ)* da malori TCG vai na mensagem de baixo, sozinha, pra copiar fácil 👇\n\nAssim que pagar, me manda o comprovante 🙏';
P.SITE='🛒 Site da malori TCG: https://tinyurl.com/maloritcg\n\nLá tem tudo que está disponível: lacrados, cartas avulsas e acessórios. É só montar o carrinho e finalizar pelo WhatsApp 😉';
P.BAT='⚔️ Bora uma batalha Pokémon? Nós dois abrimos este mesmo link, cada um no seu celular, e montamos o time na hora:';
P.linkBat=()=>'https://gabmaloristore-ops.github.io/malori-whatsapp/batalha/?'+Date.now().toString(36)+'#livre='+[...crypto.getRandomValues(new Uint8Array(6))].map(n=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[n%32]).join('');
P.TEXTOS=[P.PIX,P.SITE,P.BAT];
P.NOME={pix:'a chave Pix',site:'o link do site',pixsite:'o link do site e a chave Pix',batalha:'um link de batalha aberto'};
// o comando tem que ser a mensagem inteira: "/pix", "/site", "/pix site", "/site pix"
P.ler=t=>{if(/^\s*\/\s?link\s?batalha\s*$/i.test(String(t||'')))return 'batalha';const m=String(t||'').trim().toLowerCase().match(/^\/\s?(pix|site|pix\s*(?:e\s+)?site|site\s*(?:e\s+)?pix)$/);return !m?null:m[1]==='pix'||m[1]==='site'?m[1]:'pixsite';};
P.chave=()=>(U.__auto&&U.__auto.PIX_KEY)||'';
P.msgs=tipo=>tipo==='batalha'?(l=>[P.BAT+'\n\n'+l+'\n\n🔑 Sala *'+l.split('=').pop()+'*'])(P.linkBat()):[...(tipo!=='pix'?[P.SITE]:[]),...(tipo!=='site'?[P.PIX,P.chave()]:[])];
P.mandar=async(chat,tipo)=>{const H=U.__hidetag;if(!H||!H.ok())throw 'o WhatsApp Web não deixou mandar agora';if(tipo!=='site'&&tipo!=='batalha'&&!P.chave())throw 'a chave Pix ainda não carregou';
 for(const t of P.msgs(tipo)){const r=await H.mandar(chat,t);if(!r||r.messageSendResult!=='OK')throw 'o WhatsApp não confirmou o envio';}
 P.enviados++;return true;};
const evento=t=>{const n=U.__nucleo;if(n&&n.ev)n.ev(t);};
let ocup=false;
P.tick=async()=>{if(ocup)return;const H=U.__hidetag,n=U.__nucleo;if(!H||!H.ok()||!n||!P.chave())return;ocup=true;
 try{const C=U.require('WAWebCollections'),de=Date.now()-JANELA,novos=[];
  let vistos={};try{vistos=JSON.parse(localStorage[KV]||'{}')||{};}catch(e){}
  for(const ch of C.Chat.getModelsArray()){if(!ch.id||!ch.msgs||(ch.t||0)*1000<de||/@(newsletter|broadcast)$/.test(ch.id._serialized||''))continue;
   for(const m of ch.msgs.getModelsArray()){if(!m.id||!m.id.fromMe||m.type!=='chat'||m.t*1000<de)continue;const tipo=P.ler(m.body);if(!tipo)continue;
    const id=String(m.id.id||m.id._serialized||'');if(id&&!vistos[id])novos.push({ch,tipo,id,t:m.t});}}
  if(!novos.length)return;
  // marca antes de mandar: se algo falhar no meio, avisa você em vez de repetir a chave pro cliente
  for(const k in vistos)if(Date.now()-vistos[k]>864e5)delete vistos[k];
  for(const x of novos)vistos[x.id]=Date.now();localStorage[KV]=JSON.stringify(vistos);
  const eu=n.selfChat&&n.selfChat(),meu=eu&&eu.id?eu.id._serialized:'';
  for(const x of novos.sort((a,b)=>a.t-b.t)){const nome=String(x.ch.formattedTitle||x.ch.name||'a conversa').trim();
   try{await P.mandar(x.ch,x.tipo);evento('PIX/SITE '+x.tipo+' enviado');if(x.ch.id._serialized!==meu)await n.pvMod('🤖 Mandei '+P.NOME[x.tipo]+' em *'+nome+'*, como você pediu.');}
   catch(e){P.erro=String(e&&e.message||e);evento('PIX/SITE falhou: '+P.erro);await n.pvMod('🤖 ⚠️ Não consegui mandar '+P.NOME[x.tipo]+' em *'+nome+'* ('+P.erro+'). Confere a conversa e manda o comando de novo.');}}
 }catch(e){P.erro=String(e);}finally{ocup=false;}};
setInterval(P.tick,3000);
});
// ======== PARTE: Lembretes do grupo (v1.0, 30/12/2026) ========
// De vez em quando manda no MALORI TCG um lembrete curto, alternando: a Pokédex da Caça (o que dá pra fazer com quem foi capturado) e o link do site.
// Padrão: 1 a cada 3 dias, em horário sorteado entre 11h e 18h (longe da oferta das 19h). Vai pelos módulos do WhatsApp: não mexe na tela e não marca ninguém.
// Não sai com leilão rodando, Pokémon no grupo, tudo pausado ou /pausa lembrete. PC desligado na hora: sorteia outro horário, nunca solta atrasado.
// Batalha entre jogadores ainda não existe: quando existir, trocar a frase da batalha nos textos.
parte('Lembretes do grupo',()=>{
if(U.__lembrete)return;const GRUPO='MALORI TCG',K='malori_lembretes',DE=11,ATE=18,ATRASO=60*60000,ADIA=30*60000,MAX=14,INICIO=new Date(2027,0,2,DE).getTime(); // começa no dia 2: no dia 1 a Caça é zerada e já tem o aviso dela
const AUTO='🤖 _Mensagem automática da malori TCG_';
const T={dex:[
 '🌿 *Quer jogar com a gente? É só escrever!*\n\nQuando um Pokémon aparecer aqui, escreve o *nome dele* no grupo. Quem acerta, captura.\n🌱 Ainda não tem nenhum? Manda */comecar* aqui e ganha o primeiro, de graça.\n🎁 E tem mais um pra quem coloca a Pokédex na tela do celular: */explica comecar*\n\n❓ */explica* mostra como tudo funciona.',
 '🌿 *Apareceu um Pokémon no grupo? Captura, que ele é seu!*\n\nEle fica salvo na sua Pokédex (*/dex*). Cada captura dá doces 🍬, que servem pra evoluir com */evoluir*.\n🌱 Ainda não tem nenhum? Manda */comecar* e ganha o primeiro, de graça.\n🔁 Os repetidos você troca com */trocar*.\n\n⚔️ Com 3 Pokémon diferentes, você já pode mandar */batalhar*.\n\n❓ */explica* mostra como tudo funciona.'],
site:[
 '🛒 *Já deu uma olhada no site da malori TCG?*\n\nLá fica tudo que está disponível: lacrados, cartas avulsas e acessórios.\nÉ só montar o carrinho e finalizar pelo WhatsApp 😉\n\nhttps://tinyurl.com/maloritcg',
 '🃏 *Procurando alguma carta?*\n\nAs cartas avulsas da loja estão no site, com preço e estado de cada uma. Também tem lacrados e acessórios.\n\nhttps://tinyurl.com/maloritcg\n\nFicou com dúvida? Chama no privado 😉']};
const jget=()=>{try{return JSON.parse(localStorage[K]||'{}')||{};}catch(e){return {};}},jset=o=>{localStorage[K]=JSON.stringify(o);};
const L=U.__lembrete={v:'1.0',MAX,NOME:{dex:'📘 Pokédex da Caça',site:'🛒 Site da loja'},TEXTOS:[...T.dex,...T.site],erro:''};
const N=()=>U.__nucleo,ev=t=>{const n=N();if(n&&n.ev)n.ev('LEMBRETE '+t);};
// horário sorteado, "dias" dias depois de "base"
const sorteia=(base,dias)=>{const d=new Date(base);d.setHours(DE,0,0,0);d.setDate(d.getDate()+dias);return d.getTime()+Math.floor(Math.random()*(ATE-DE)*3600000);};
const amanha=()=>sorteia(Date.now(),1);
L.estado=()=>{const o={cada:3,qual:'dex',vez:{},...jget()};o.cada=Math.max(1,Math.min(MAX,Math.round(+o.cada)||3));if(!T[o.qual])o.qual='dex';if(!o.prox){o.prox=Date.now()<INICIO?sorteia(INICIO,0):amanha();jset(o);}return o;};
L.texto=k=>{const c=U.__caca,x=T[k][((L.estado().vez||{})[k]||0)%T[k].length];return (c&&c.loja&&!c.loja().comeco?x.replace(/\n[🌱🎁][^\n]*/gu,''):x)+'\n\n'+AUTO;};
L.quando=t=>{const d=new Date(t),h=new Date(),a=new Date();a.setDate(a.getDate()+1);return (d.toDateString()===h.toDateString()?'hoje':d.toDateString()===a.toDateString()?'amanhã':d.toLocaleDateString('pt-BR',{weekday:'long',day:'2-digit',month:'2-digit'}))+', por volta das '+d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});};
L.resumo=()=>{const n=N(),o=L.estado();return (n&&n.parado('lembrete')?' · desligado':' · próximo: '+L.quando(o.prox))+(L.erro?' ⚠️ '+L.erro:'');};
L.cada=x=>{const o=L.estado();o.cada=Math.max(1,Math.min(MAX,x));if(o.ult)o.prox=Math.max(sorteia(o.ult,o.cada),amanha());jset(o);return o;};
// por que não dá pra mandar agora ('' = pode)
L.impede=()=>{const n=N(),H=U.__hidetag,c=U.__caca;if(!n||!H||!H.ok())return 'o WhatsApp Web ainda não está pronto';if(n.pausa())return 'está tudo pausado';if(n.leilaoRodando())return 'tem leilão rodando no grupo';if(c&&c.on)return 'tem Pokémon no grupo agora';return '';};
let ocup=false;
L.manda=async k=>{if(ocup)throw 'já tem um lembrete saindo';const x=L.impede();if(x)throw x;ocup=true;
 try{const H=U.__hidetag,r=await H.mandar(H.chat(GRUPO),L.texto(k));if(!r||r.messageSendResult!=='OK')throw 'o WhatsApp não confirmou o envio';
  const o=L.estado();o.vez={...o.vez,[k]:((o.vez||{})[k]||0)+1};o.ult=Date.now();o.ultQual=k;o.qual=k==='dex'?'site':'dex';o.prox=sorteia(o.ult,o.cada);o.erros=0;jset(o);L.erro='';ev(k+' mandado; próximo '+new Date(o.prox).toLocaleString('pt-BR'));return true;}
 finally{ocup=false;}};
L.tick=async()=>{const n=N();if(ocup||!n)return;const t=Date.now(),o=L.estado();if(t<o.prox)return;
 if(t-o.prox>ATRASO||new Date(t).getHours()>=ATE){o.prox=amanha();o.erros=0;jset(o);return;}
 if(n.parado('lembrete')||n.pausado()||L.impede())return;
 const adia=()=>{const a=L.estado();a.prox=t+ADIA;jset(a);};
 // o robô acabou de falar no grupo: espera meia hora pra não juntar duas mensagens
 let ult=null;try{const ms=U.__hidetag.chat(GRUPO).msgs.getModelsArray();ult=ms[ms.length-1];}catch(e){}
 if(ult&&ult.id&&ult.id.fromMe&&t-ult.t*1000<ADIA)return adia();
 // Caça desligada: não chama ninguém pra jogar
 const k=o.qual==='dex'&&n.parado('caca')?'site':o.qual;
 try{await L.manda(k);await n.pvMod('🤖 Mandei o lembrete no MALORI TCG: '+L.NOME[k]+'. Próximo: '+L.quando(L.estado().prox)+'. Pra mudar ou desligar: menu 🎴 > Lembretes do grupo.');}
 catch(e){L.erro=String(e&&e.message||e);ev('falhou: '+L.erro);const a=L.estado();a.erros=(a.erros||0)+1;
  if(a.erros<3){a.prox=t+10*60000;jset(a);}else{a.erros=0;a.prox=amanha();jset(a);await n.pvMod('🤖 ⚠️ O lembrete do grupo não saiu ('+L.erro+'). Tento de novo amanhã.');}}};
setInterval(()=>{L.tick().catch(()=>{});},60000);
});

// ======== PARTE: Guarda do grupo (v1.0, 28/12/2026) ========
// Vigia o MALORI TCG e avisa SÓ o Gabriel, no chat dele. Sozinho só recusa o pedido de entrada de quem está nos banidos (v3.89); não remove ninguém, não apaga nada e não escreve no grupo: só os comandos /rocket e /jenny, escritos por ele ou por quem ele liberou com /adm.
//   1) alguém da aba "Lista de alerta" pede pra entrar, entra ou já está no grupo (relato concreto e só suspeita vêm separados no aviso);
//   2) alguém sem permissão anuncia lacrado (1 aviso por pessoa por dia). Quem pode: adm do grupo, aba "Permissão lacrado" com "Sim", ou /lacrado ok.
// Comandos no seu chat: /lacrado ok 1234 · /lacrado tira 1234 · /lacrado lista (1234 = final do número)
//   /rocket (quem da lista está no grupo) · /rocket 1234 5678 (remove). Escrito no grupo, respondendo a pessoa, manda também uma despedida lá.
//   /jenny (respondendo o anúncio) ou /jenny 1234 = aviso no grupo sobre lacrado sem permissão · /jenny fora = remove, igual ao /rocket
// Os números vêm da planilha na hora: nunca escrever nome ou telefone de ninguém aqui (este arquivo é público).
// Foto de lacrado sem nada escrito não dá pra reconhecer. Console: __guarda.estado() · __guarda.anuncio('texto')
parte('Guarda do grupo',()=>{
if(U.__guarda)return;
const G=U.__guarda={v:'1.0',erro:''},GRUPO='MALORI TCG',KEY='malori_guarda',KPERM='malori_guarda_perm',KADM='malori_guarda_adm',KBAN='malori_guarda_banidos',KMOT='malori_guarda_motivos',GID_BAN='777603',GID_LISTA='777600',GID_PERM='777601';
const DIA=864e5,VALE=30*60000,sem=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const jget=(k,d)=>{try{return JSON.parse(localStorage[k]||'null')||d;}catch(e){return d;}},jset=(k,v)=>{localStorage[k]=JSON.stringify(v);};
G.estado=()=>jget(KEY,{});
// mesma pessoa com ou sem o 55 e com ou sem o 9: DDD + 8 últimos dígitos. Número de fora do Brasil fica inteiro.
G.chave=t=>{let d=String(t||'').replace(/\D/g,'');if(d.length===10||d.length===11)d='55'+d;return /^55\d{10,11}$/.test(d)?d.slice(2,4)+d.slice(-8):d;};
G.fone=t=>{const d=String(t||'').replace(/\D/g,''),m=d.match(/^55(\d\d)(\d{4,5})(\d{4})$/);return m?`(${m[1]}) ${m[2]}-${m[3]}`:'+'+d;};
// ================= é anúncio de lacrado? =================
const PROD=/\b(lacrad[oa]s?|selad[oa]s?|boosters?|booster ?box|box(es)?|etbs?|elite trainer|treinador avancado|upcs?|ultra premium|bundles?|blisters?|triple ?packs?|quadri? ?packs?|triplos?|quadruplos?|latas?|tins?|mini ?tins?|displays?|decks?)\b/;
const NAO_LINHA=/\b(vazi[oa]s?|acrilic[oa]s?|arcrilic[oa]s?|slabs?|graduad[oa]s?|psa|cgc|bgs|tag ?10|sleeves?|toploaders?|deck ?box(es)?|playmats?|sem (os )?boosters?)\b/;
const NAO_TUDO=/\b(leil(ao|oes)|lives?|ao vivo|sorteio|rifa|a[r]?crilic[oa]s?)\b|chat\.whatsapp\.com/;
const VENDA=/r\$ ?\d|\b\d+([.,]\d+)? ?(reais|conto|cada)\b|\b(vendo|vende-?se|vendendo|a venda|pra venda|para venda|disponive(l|is)|pronta entrega|pre-?venda|unidades?|cham[ae] (no )?(pv|privado|inbox|direct)|valor|preco|frete|interessad[oa]s?)\b|\d ?\$/;
const PEDE=/\b(compro|procuro|busco|procurando|quero comprar|alguem (tem|vende|vendendo|sabe|teria|consegui[ur]?[a-z]*)|quem (tem|vende|vendeu)|quanto (ta|esta|custa|vale|e|ficou)|vale a pena|comprei|paguei)\b/;
G.anuncio=t=>{t=sem(t).replace(/[*_~]/g,'').trim();if(!t||/^\//.test(t)||NAO_TUDO.test(t))return false;
 if(!t.split('\n').some(l=>PROD.test(l)&&!NAO_LINHA.test(l)))return false;
 if(PEDE.test(t)&&!/\b(vendo|vende-?se|vendendo)\b/.test(t))return false;
 return VENDA.test(t);};
// ================= WhatsApp (só leitura) =================
const col=()=>typeof U.require==='function'?U.require('WAWebCollections'):null;
const grupo=()=>{const C=col();return C&&C.Chat?C.Chat.getModelsArray().find(c=>/@g\.us$/.test((c.id&&c.id._serialized)||'')&&String(c.formattedTitle||c.name||'').trim().toUpperCase()===GRUPO):null;};
const quem=id=>{const C=col();let c=null;try{c=id&&C.Contact.get(id);}catch(e){}const pn=c&&c.phoneNumber;
 const tel=String((pn&&(pn.user||String(pn._serialized||pn).split('@')[0]))||(id&&id.server==='c.us'&&id.user)||'').replace(/\D/g,'');
 return {tel,k:tel?G.chave(tel):'',nome:String((c&&(c.name||c.pushname||c.notifyName||c.verifiedName))||'').replace(/[*_~\n]/g,'').trim()||'Sem nome'};};
const membros=g=>{const P=g&&g.groupMetadata&&g.groupMetadata.participants;return P&&P.getModelsArray?P.getModelsArray().map(p=>({...quem(p.id),p,adm:!!(p.isAdmin||p.isSuperAdmin)})).filter(p=>p.k):[];};
// ================= planilha =================
const abas={};
const aba=async(gid,hdr,forca)=>{const m=abas[gid];if(m&&Date.now()-m.ts<(forca?120000:VALE))return m.rows;
 const L=U.__leilao;if(!L||!L.lerAba)throw 'a parte do leilão não carregou';const rows=await L.lerAba(gid),hi=rows.findIndex(hdr);if(hi<0)throw 'a planilha voltou incompleta';
 const h=rows[hi].map(x=>sem(x).trim()),out=rows.slice(hi+1).map(r=>n=>String(r[h.findIndex(x=>x.startsWith(n))]||'').trim());abas[gid]={ts:Date.now(),rows:out};return out;};
G.lista=async forca=>{const o={};for(const r of await aba(GID_LISTA,r=>r.some(x=>sem(x).startsWith('digitos'))&&r.some(x=>sem(x).startsWith('forca')),forca)){
  const d=r('digitos').replace(/\D/g,''),f=sem(r('forca'));if(d.length<8||/retirad/.test(f))continue;o[G.chave(d)]={nome:r('nome'),motivo:r('motivo'),concreto:/concret/.test(f),fontes:Math.max(1,parseInt(r('fontes'))||1),onde:r('onde'),data:r('ultima consulta')};}
 if(!Object.keys(o).length)throw 'a lista de alerta voltou vazia';return o;};
// o que ele mandou por comando vale mais que a aba
G.perm=async forca=>{const o={};for(const r of await aba(GID_PERM,r=>r.some(x=>sem(x).startsWith('telefone'))&&r.some(x=>sem(x).startsWith('pode')),forca)){const d=r('telefone').replace(/\D/g,'');if(d.length>=8)o[G.chave(d)]={nome:r('nome'),ok:/^sim\b/.test(sem(r('pode'))),de:'planilha'};}
 const c=jget(KPERM,{});for(const k in c)o[k]={nome:c[k].nome,ok:!!c[k].ok,de:'comando'};return o;};
// ================= avisos =================
const hm=t=>new Date(t).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}),corta=(t,n)=>{t=String(t||'').replace(/[*_~]/g,'').replace(/\s+/g,' ').trim();return t.length>n?t.slice(0,n-1)+'…':t;};
// a regra dele: caso contado em detalhe, ou suspeita vinda de 2 lugares ou mais (coluna Fontes) = fora; suspeita de 1 lugar = pode ficar, sem vender
const onde=l=>l.onde?['Onde: '+corta(l.onde,300)+(l.data?` (última vez: ${l.data})`:'')]:[];
G.fora=l=>!!l.concreto||l.fontes>=2;
G.txtAlerta=its=>['🤖 🚨 *Lista de alerta no MALORI TCG*',...its.map(x=>{const f=G.fora(x.l),fim=x.tel.slice(-4),quer=x.como==='pediu',
  faz=f?(quer?'*não deixa entrar*':'*tira do grupo*')+(x.l.concreto?(quer?' (só se provar que resolveu)':' (volta se provar que resolveu)'):''):(quer?'*pode entrar*':'*pode ficar*')+', mas só vende se mostrar referência',
  cmd=quer?'':f?`Pra tirar e apagar os anúncios: /rocket ${fim}`:`Se quiser tirar mesmo assim: /rocket ${fim}`;
  return ['',`${{pediu:'✋',entrou:'🚪',esta:'👥'}[x.como]} *${x.nome}* ${G.fone(x.tel)} *${{pediu:'pediu pra entrar',entrou:'entrou no grupo',esta:'está no grupo'}[x.como]}*.${x.ja?` É quem eu te avisei às ${hm(x.ja)}.`:''}`,`👉 Pela sua regra: ${faz}.`,
   'Por quê: '+(x.l.concreto?'🔴 tem um caso contado em detalhe contra esse número.':f?`🟡 é suspeita, mas veio de ${x.l.fontes} lugares diferentes.`:'🟡 é só suspeita, e de um lugar só.'),
   ...onde(x.l),'O que falaram: '+(corta(x.l.motivo,260)||'não disseram o motivo.'),...(cmd?[cmd]:[])].join('\n');}),'','_Não fiz nada no grupo, a decisão é sua._'].join('\n');
G.txtLacrado=its=>['🤖 📦 *Lacrado sem permissão no MALORI TCG*',...its.map(x=>['',`👤 ${x.nome} ${G.fone(x.tel)} · ${hm(x.t)}`,`💬 "${corta(x.txt,200)}"`,`Se você liberou: /lacrado ok ${x.tel.slice(-4)}`,`Pra apagar e advertir no grupo: /jenny ${x.tel.slice(-4)} · pra remover: /jenny fora ${x.tel.slice(-4)}`].join('\n')),'','_Não fiz nada no grupo. Da mesma pessoa, só aviso de novo amanhã._'].join('\n');
const idDe=m=>String((m.id&&(m.id.id||m.id._serialized))||''),textoDe=m=>m.type==='chat'?m.body:/^(image|video|document|album)$/.test(m.type)?m.caption:'';
const hoje=t=>new Date(t).toDateString();
let ocup=false;
G.tick=async()=>{const n=U.__nucleo,H=U.__hidetag;if(ocup||!n||!H||!H.ok()||n.captura||n.pausado())return;ocup=true;
 try{const g=grupo();if(!g||!g.msgs)return;const s=G.estado(),agora=Date.now();
  if(!s.ini||n.parado('guarda')){s.ini=agora;s.ped=agora;jset(KEY,s);if(n.parado('guarda'))return;} // religou: o que passou enquanto estava desligado não volta
  if(!G.puxou){G.puxou=true;if(s.ult)await puxa(g,Math.max(s.ini,s.ult,agora-DIA)).catch(()=>{});}
  const ms=g.msgs.getModelsArray(),ps=membros(g);
  // --- 1) lista de alerta ---
  s.av=s.av||{};s.ps=s.ps||[];
  const novos=s.ps.length?ps.filter(p=>!s.ps.includes(p.k)):[];
  // pedido espera 2 min: se a pessoa entrar nesse tempo, sai só o aviso de que entrou
  s.pa=s.pa||{};for(const k in s.pa)if(agora-s.pa[k]>DIA)delete s.pa[k];
  const peds=ms.filter(m=>m.type==='gp2'&&m.subtype==='membership_approval_request'&&m.t*1000>(s.ped||s.ini)&&agora-m.t*1000>=2*60000).sort((a,b)=>a.t-b.t);
  // banido pedindo pra entrar: recusa (v3.89). De volta no grupo: só avisa. Vem antes da lista de alerta pra não depender dela
  const bans=await G.banidos(),ehBan=k=>!!(k&&bans[k]&&bans[k].ban);s.vr=s.vr||{};s.avb=s.avb||{};delete s.vb;for(const k in s.vr)if(agora-s.vr[k].ts>2*DIA)delete s.vr[k];
  if(Object.keys(bans).some(ehBan)){const ped=new Map(),dentro=k=>ps.some(p=>p.k===k);
   for(const m of ms.filter(m=>m.type==='gp2'&&m.subtype==='membership_approval_request'&&m.t*1000>Math.max(s.ini,agora-DIA))){const q=quem(m.author),v=s.vr[q.k];if(ehBan(q.k)&&!dentro(q.k)&&(!v||m.t*1000>v.ts||(!v.ok&&v.n<3&&agora-v.ts>10*60000)))ped.set(q.k,{...q,id:m.author});}
   // pedidos que já estavam esperando (ex.: antes do /ban)
   for(const w of await pendentes(g)){const q=quem(w),v=s.vr[q.k];if(ehBan(q.k)&&!dentro(q.k)&&!ped.has(q.k)&&(!v||(agora-v.ts>10*60000&&(v.ok||v.n<3))))ped.set(q.k,{...q,id:w});}
   for(const x of [...ped.values()].slice(0,10)){let e='',r='';const v=s.vr[x.k];try{r=await G.recusar(g,x.id);}catch(er){e=String(er&&er.message||er);}
    s.vr[x.k]={ts:Date.now(),ok:!e,n:e?((v&&!v.ok&&v.n)||0)+1:0};jset(KEY,s);if(r==='sumiu')continue; // outro adm já resolveu
    n.ev('GUARDA: banido '+(e?'não recusado: '+e:'recusado'));if(!e||s.vr[x.k].n===1||s.vr[x.k].n===3)await n.pvMod(G.txtBanido([{...x,como:e?'pediu':'recusei',erro:e,b:bans[x.k]}]));}}
  {const bn=ps.filter(p=>ehBan(p.k)&&!s.avb[p.k]).slice(0,8).map(p=>({...p,como:'voltou',b:bans[p.k]}));
   if(ps.length>=(s.ps.length||0)/2)for(const k in s.avb)if(!ps.some(p=>p.k===k)||!ehBan(k))delete s.avb[k];
   if(bn.length){if(!await n.pvMod(G.txtBanido(bn)))throw 'não consegui te avisar do banido';for(const x of bn)s.avb[x.k]=agora;n.ev('GUARDA: avisei banido '+bn.length);}
   jset(KEY,s);}
  const lista=await G.lista(novos.length>0||peds.length>0),its=[],av={...s.av};
  for(const m of peds){const q=quem(m.author);if(q.k&&lista[q.k]&&!(ehBan(q.k)&&s.vr[q.k]&&s.vr[q.k].ok)&&!ps.some(p=>p.k===q.k)&&!its.some(x=>x.k===q.k))its.push({...q,como:'pediu',l:lista[q.k]});}
  for(const p of ps){const l=lista[p.k],f=l&&(l.concreto?'c':'s');if(l&&s.av[p.k]!==f){its.push({...p,como:novos.some(x=>x.k===p.k)?'entrou':'esta',l,ja:s.pa[p.k]||0});av[p.k]=f;}}
  // lista de membros pela metade (WhatsApp carregando) não conta como saída
  if(ps.length>=(s.ps.length||0)/2)for(const k in av)if(!ps.some(p=>p.k===k))delete av[k];
  if(!its.length||await n.pvMod(G.txtAlerta(its.slice(0,8)))){for(const x of its.slice(8))delete av[x.k];
   for(const x of its.slice(0,8))if(x.como==='pediu')s.pa[x.k]=agora;else delete s.pa[x.k];
   s.av=av;if(peds.length)s.ped=Math.max(...peds.map(m=>m.t*1000));if(ps.length>=(s.ps.length||0)/2)s.ps=ps.map(p=>p.k);jset(KEY,s);if(its.length)n.ev('GUARDA: avisei '+its.length+' da lista de alerta');}
  // --- 2) lacrado sem permissão ---
  s.vi=s.vi||{};s.dia=s.dia||{};for(const k in s.vi)if(agora-s.vi[k]>2*DIA)delete s.vi[k];for(const k in s.dia)if(s.dia[k]!==hoje(agora))delete s.dia[k];
  const de=Math.max(s.ini,agora-DIA),cand=ms.filter(m=>m.id&&!m.id.fromMe&&m.t*1000>de&&!s.vi[idDe(m)]&&G.anuncio(textoDe(m))).sort((a,b)=>a.t-b.t);
  if(cand.length){const perm=await G.perm(true),lac=[];
   for(const m of cand){const q=quem(m.author||m.id.participant);s.vi[idDe(m)]=agora;if(!q.k||(perm[q.k]&&perm[q.k].ok)||ps.some(p=>p.k===q.k&&p.adm)||s.dia[q.k]===hoje(m.t*1000)||lac.some(x=>x.k===q.k))continue;lac.push({...q,t:m.t*1000,txt:textoDe(m)});}
   for(const x of lac)s.dia[x.k]=hoje(x.t);
   if(!lac.length||await n.pvMod(G.txtLacrado(lac.slice(0,8)))){jset(KEY,s);if(lac.length)n.ev('GUARDA: avisei lacrado de '+lac.length);}}
  const s2=G.estado();s2.ult=agora;jset(KEY,s2);G.erro='';G.falhaDesde=0;G.ultimo=agora;
 }catch(e){G.erro=String(e&&e.message||e);G.falhaDesde=G.falhaDesde||Date.now();
  // meia hora sem conseguir conferir: avisa uma vez por dia
  const s=G.estado();if(Date.now()-G.falhaDesde>VALE&&s.falhou!==hoje(Date.now())&&await n.pvMod('🤖 ⚠️ Não estou conseguindo conferir a lista de alerta e os lacrados do grupo ('+G.erro+'). Continuo tentando.')){s.falhou=hoje(Date.now());jset(KEY,s);}
 }finally{ocup=false;}};
// ================= /lacrado no seu chat =================
G.cmd=async t=>{const m=sem(t).trim().match(/^\/lacrados?(?:\s+(ok|libera|liberar|tira|tirar|lista)\b)?\s*(.*)$/);if(!m)return null;
 const AJ='🤖 📦 Quem pode postar lacrado no grupo:\n/lacrado ok 1234 · libera (final do número)\n/lacrado tira 1234 · tira a permissão\n/lacrado lista · mostra quem pode';
 if(m[1]==='lista'){const p=await G.perm(true),ok=Object.entries(p).filter(([,x])=>x.ok);return '🤖 📦 *Podem postar lacrado no MALORI TCG*\n'+(ok.length?ok.map(([k,x])=>`• ${x.nome||'Sem nome'} (final ${k.slice(-4)})`).join('\n'):'Ninguém liberado ainda.')+'\n\nOs adms do grupo também podem.';}
 const d=m[2].replace(/\D/g,'');if(!m[1]||d.length<4)return AJ;const ok=/^(ok|lib)/.test(m[1]);
 const p=await G.perm(true).catch(()=>({})),todos=new Map(membros(grupo()).map(x=>[x.k,x.nome]));for(const k in p)if(!todos.has(k))todos.set(k,p[k].nome);
 const ks=[...todos.keys()].filter(k=>d.length>=10?k===G.chave(d):k.endsWith(d));
 if(!ks.length)return `🤖 Não achei ninguém no grupo com o final ${d}. Confere o número e manda de novo.`;
 if(ks.length>1)return `🤖 Tem ${ks.length} pessoas com esse final: ${ks.map(k=>todos.get(k)+' ('+k+')').join(', ')}. Manda de novo com o DDD e o número inteiro.`;
 const c=jget(KPERM,{});c[ks[0]]={nome:todos.get(ks[0]),ok,ts:Date.now()};jset(KPERM,c);
 return ok?`🤖 ✅ *${todos.get(ks[0])}* pode postar lacrado no MALORI TCG. Não aviso mais dessa pessoa.\nPra tirar: /lacrado tira ${ks[0].slice(-4)}`:`🤖 ✅ *${todos.get(ks[0])}* não pode mais postar lacrado. Se postar, eu te aviso.`;};
// ================= apagar pra todos (v3.79) =================
const autor=m=>quem(m.author||m.id.participant).k,vivo=m=>!!m&&m.type!=='revoked',LIMITE=2*DIA;
G.venda=t=>{t=sem(t).replace(/[*_~]/g,'').trim();return !!t&&!/^\//.test(t)&&VENDA.test(t)&&(!PEDE.test(t)||/\b(vendo|vende-?se|vendendo)\b/.test(t));};
// o WhatsApp Web abre só com as últimas mensagens: puxa as anteriores (não marca como lida nem abre a conversa)
const puxa=async(g,desde)=>{const M=U.require('WAWebChatLoadMessages');if(!M||!M.loadEarlierMsgs)return;
 // a lista do WhatsApp é viva (cresce sozinha): guardar o tamanho antes de pedir mais
 for(let i=0,vazias=0;i<30&&vazias<3;i++){const l=g.msgs.getModelsArray(),n0=l.length;if(n0&&Math.min(...l.map(m=>m.t*1000))<=desde)return;let x;await Promise.race([M.loadEarlierMsgs({chat:g}).catch(()=>{}),new Promise(r=>{x=setTimeout(r,8000);})]);clearTimeout(x);
  if(g.msgs.getModelsArray().length>n0)vazias=0;else{vazias++;await new Promise(r=>setTimeout(r,G.passo||500));}}};
// a mensagem com as fotos dela: o álbum inteiro e as fotos sem texto mandadas em até 2 min
const comFotos=(ms,base)=>{const s=new Set(base),pai=m=>m.parentMsgKey&&String(m.parentMsgKey.id||'');
 for(const b of base){const alb=b.type==='album'?idDe(b):pai(b);for(const m of ms)if((alb&&(idDe(m)===alb||pai(m)===alb))||(/^(image|video|album)$/.test(m.type)&&!textoDe(m)&&Math.abs(m.t-b.t)<=120))s.add(m);}
 return [...s];};
// k = pessoa; cit = mensagem respondida; todas=true pega todo anúncio dela das últimas 48 h, senão só a respondida ou o último de lacrado
const alvosApagar=(g,k,cit,todas)=>{const ms=g.msgs.getModelsArray().filter(m=>m.id&&!m.id.fromMe&&vivo(m)&&/^(chat|image|video|album|document)$/.test(m.type)&&Date.now()-m.t*1000<LIMITE&&autor(m)===k).sort((a,b)=>b.t-a.t);
 const c=cit&&ms.find(m=>idDe(m)===idDe(cit)),base=todas?ms.filter(m=>m===c||G.anuncio(textoDe(m))||G.venda(textoDe(m))):[c||ms.find(m=>G.anuncio(textoDe(m)))].filter(Boolean);
 return comFotos(ms,base).slice(0,40);};
G.apagar=async(g,l)=>{const A=U.require('WAWebChatSendMessages'),Cp=U.require('WAWebMsgActionCapability');if(!l.length)return 0;if(!A||typeof A.sendRevokeMsgs!=='function')throw 'esse WhatsApp Web não tem a função de apagar';
 const pode=l.filter(m=>!Cp||!Cp.canAdminRevokeMsg||Cp.canAdminRevokeMsg(m));
 // fotos primeiro, a capa do álbum por último (só se ela não sumir junto)
 for(const parte of [pode.filter(m=>m.type!=='album'),pode.filter(m=>m.type==='album')]){const v=parte.filter(vivo);if(!v.length)continue;let t;await Promise.race([A.sendRevokeMsgs(g,{type:'message',list:v},true),new Promise(r=>{t=setTimeout(r,30000);})]).finally(()=>clearTimeout(t));}
 const some=m=>!vivo(m)||!g.msgs.getModelsArray().includes(m);for(let i=0;i<10&&!l.every(some);i++)await new Promise(r=>setTimeout(r,G.passo||500));
 return l.filter(some).length;};
// conferência sem apagar nada: __guarda.previa('1234') diz o que o /rocket apagaria
G.previa=async(fim,todas=true)=>{const g=grupo();await puxa(g,Date.now()-LIMITE);return membros(g).filter(p=>p.k.endsWith(fim)).map(p=>({nome:p.nome,msgs:alvosApagar(g,p.k,null,todas).map(m=>new Date(m.t*1000).toLocaleString('pt-BR')+' '+m.type+' '+corta(textoDe(m),60))}));};
const nMsg=n=>n===1?'1 mensagem':n+' mensagens';
// ================= /rocket (v3.77): apaga os anúncios e remove do grupo =================
// despedida só quando ele manda dentro do grupo; não diz o motivo nem acusa ninguém
G.TCHAU={rocket:[n=>`🚀 *Equipe Rocket decolando de novoooooo!* ✨\n\n${n} virou estrelinha no céu. ⭐`,n=>`🎈 O balão da Equipe Rocket furou!\n\n${n} foi junto. 💥👋`,n=>`😼 *Miau, é isso aí!*\n\n${n} decolou com a Equipe Rocket. 🚀`,n=>`⚡ Pikachu usou *Choque do Trovão*!\n\n${n} saiu voando com a Equipe Rocket. 🚀⭐`],
 jenny:[n=>`👮‍♀️ *Policial Jenny encerrou a ocorrência!*\n\n${n} saiu do grupo com a escolta do Growlithe. 🐕🚨`,n=>`🚨 *Licença de lacrado vencida!*\n\n${n} foi dar uma volta na viatura da Policial Jenny. 👮‍♀️👋`]};
G.MULTA=[(n,ap)=>`🚨 *Policial Jenny na área!* 👮‍♀️\n\n${n}, ${ap?'seu anúncio foi apreendido: lacrado sem licença':'esse lacrado tá sem licença'}. 📦\nAqui no grupo, lacrado só com autorização: chama o Gabriel no privado antes de postar.\n\n_A primeira multa é de graça. Na próxima, vem o Growlithe._ 🐕`,(n,ap)=>`👮‍♀️ *Parado aí, ${n}!* 🚨\n\nA Policial Jenny pediu a licença desse lacrado e não achou${ap?', então o anúncio foi apreendido':''}. 📦\nPra vender lacrado aqui, combina antes com o Gabriel no privado.\n\n_Dessa vez foi só advertência._ 😉`];
// final de 4 números (vários separados por espaço ou vírgula) ou números inteiros separados por vírgula. Número inteiro nunca vira "final".
G.alvos=(txt,todos)=>{const t=String(txt||'').trim(),ts=t.split(/[\s,;]+/).filter(Boolean),finais=ts.length&&ts.every(x=>/^\d{4}$/.test(x)),out=[],erros=[];
 for(const x of finais?ts:t.split(/[,;]+/).map(y=>y.trim()).filter(Boolean)){const d=x.replace(/\D/g,'');if(!finais&&d.length<10){erros.push(`Não entendi "${corta(x,30)}". Manda os 4 últimos números ou o número inteiro com DDD.`);continue;}
  const hs=todos.filter(p=>finais?p.k.endsWith(d):p.k===G.chave(d));
  if(!hs.length)erros.push(`Ninguém no grupo com ${finais?'final':'o número'} ${d}.`);else if(hs.length>1)erros.push(`Tem ${hs.length} pessoas com final ${d}: ${hs.map(p=>p.nome+' '+G.fone(p.tel)).join(', ')}. Manda o número inteiro.`);else if(!out.some(p=>p.k===hs[0].k))out.push(hs[0]);}
 return {out,erros};};
G.rocket=async(txt,ids,noGrupo,cit,res={})=>{const n=U.__nucleo,H=U.__hidetag,g=grupo();if(!g)throw 'não achei o grupo';const ps=membros(g),arg=String(txt||'').trim().replace(/^\/(rocket|vaza|jenny)\b/i,'').replace(/@\d+/g,'').replace(/\bfora\b/i,'').trim(),tema=/^\s*\/jenny/i.test(txt)?'jenny':'rocket',fora=tema==='rocket'||/\bfora\b/i.test(txt);
 let {out,erros}=G.alvos(ids.length?'':arg,ps);res.erros=erros;res.foi=[];for(const id of ids){const q=quem(id),p=ps.find(x=>x.k&&x.k===q.k);if(!p)erros.push(`${q.nome} não está mais no grupo.`);else if(!out.includes(p))out.push(p);}
 if(!out.length&&!erros.length&&tema==='jenny')return '🤖 👮‍♀️ *Policial Jenny às ordens*\n\nNo grupo: responde o anúncio com /jenny: eu apago e mando a advertência. /jenny fora apaga os anúncios dela (48 h) e remove, com despedida.\nAqui: /jenny 1234 (final do número) apaga o último anúncio de lacrado dela e adverte *no grupo*. /jenny fora 1234 apaga os anúncios e remove calado.';
 if(!out.length&&!erros.length){const l=await G.lista(true).catch(()=>null),na=l?ps.filter(p=>l[p.k]&&!p.adm):[];
  return '🤖 🚀 *Equipe Rocket às ordens*\n\n'+(!l?'Não consegui ler a lista de alerta agora.':na.length?'Da lista de alerta, estão no grupo:\n'+na.map(p=>`${G.fora(l[p.k])?'🔴 pela regra sai':'🟡 pode ficar, sem vender'}: ${p.nome} · /rocket ${p.tel.slice(-4)}`).join('\n'):'Ninguém da lista de alerta está no grupo. 🎉')+'\n\nAqui: /rocket 1234 apaga os anúncios dela (48 h) e remove calado (dá pra pôr vários finais).\nNo grupo: responde a mensagem da pessoa com /rocket e ela sai com despedida.';}
 const eu=n.meusIds?n.meusIds():new Set(),foi=[];let apg=0,sobrou=0;
 for(const p of out.filter(p=>p.adm||eu.has(p.tel)))erros.push(`${p.nome} é adm, nem a Equipe Rocket nem a Jenny mexem com chefe.`);
 out=out.filter(p=>!p.adm&&!eu.has(p.tel));if(out.length>5){erros.push('No máximo 5 por vez. Não fiz nada.');out=[];}
 if(!fora)return G.multar(g,out,erros,cit);
 if(out.length){const A=U.require('WAWebModifyParticipantsGroupAction'),P=g.groupMetadata.participants;if(!P.iAmAdmin||!P.iAmAdmin())throw 'você não aparece como adm do grupo';if(!A||typeof A.removeParticipants!=='function')throw 'esse WhatsApp Web não tem a função de remover';
  try{await puxa(g,Date.now()-LIMITE);const l=[...new Set(out.flatMap(p=>alvosApagar(g,p.k,cit,true)))];apg=await G.apagar(g,l);sobrou=l.length-apg;}catch(e){erros.push('Não consegui apagar as mensagens ('+(e&&e.message||e)+').');}
  let t;try{await Promise.race([A.removeParticipants(g,out.map(p=>p.p)),new Promise(r=>{t=setTimeout(r,30000);})]);}catch(e){erros.push('O WhatsApp recusou ('+(e&&e.message||e)+').');}finally{clearTimeout(t);}
  // só conta quem saiu mesmo
  for(let i=0;i<20&&membros(g).some(x=>out.some(p=>p.k===x.k));i++)await new Promise(r=>setTimeout(r,G.passo||500));
  const fica=membros(g);for(const p of out)if(fica.some(x=>x.k===p.k))erros.push(`${p.nome} ainda está no grupo. Confere e remove pelo celular.`);else foi.push(p);}
 res.foi=foi;if(foi.length){G.banir(foi,res.por);n.ev('ROCKET: removi '+foi.length);{const a=G.adms();let mudou=false;for(const p of foi)if(a[p.k]){delete a[p.k];mudou=true;}if(mudou)jset(KADM,a);}if(noGrupo){const ns=foi.map(p=>TUDO.pNome(p.nome,'Alguém')),nm=ns.length>1?ns.slice(0,-1).join(', ')+' e '+ns[ns.length-1]:ns[0];
   try{await H.mandar(g,(ns.length>1?G.TCHAU[tema][0](nm).replace('virou estrelinha','viraram estrelinhas').replace('saiu do grupo','saíram do grupo'):sorteia(G.TCHAU[tema])(nm)));}catch(e){erros.push('A despedida não saiu no grupo.');}}}
 return (tema==='jenny'?'🤖 👮‍♀️ ':'🤖 🚀 ')+[...foi.map(p=>`*${p.nome}* ${G.fone(p.tel)} ${tema==='jenny'?'saiu':'decolou'} do MALORI TCG.`),...(apg?[`🗑️ Apaguei ${nMsg(apg)}.`]:[]),...(sobrou?[`⚠️ ${nMsg(sobrou)} não consegui apagar. Confere no grupo.`]:[]),...(foi.length&&!res.por?[`📝 Anotei nos banidos. Por que saiu? Responde esta mensagem com o motivo, ou manda /motivo ${foi.map(p=>p.k.slice(-4)).join(' ')} e o texto.`]:[]),...erros.map(e=>'⚠️ '+e)].join('\n');};
const sorteia=l=>l[Math.floor(Math.random()*l.length)];
// apaga o anúncio que ele respondeu (ou o último de lacrado da pessoa nas últimas 48 h) e adverte no grupo, marcando a pessoa. Não remove ninguém.
G.multar=async(g,out,erros,cit)=>{let apg=0;const n=U.__nucleo,foi=[],perm=await G.perm(true).catch(()=>({}));
 for(const p of out){if(perm[p.k]&&perm[p.k].ok){erros.push(`${p.nome} tem permissão pra postar lacrado, então não mandei advertência. Pra tirar: /lacrado tira ${p.tel.slice(-4)}`);continue;}
  await puxa(g,Date.now()-LIMITE);const l=alvosApagar(g,p.k,cit,false),q=l[0];
  if(!q){erros.push(`Não achei anúncio de lacrado de ${p.nome} nas últimas 48 h. No grupo, responde a mensagem com /jenny.`);continue;}
  let ap=0;try{ap=await G.apagar(g,l);}catch(e){}if(ap<l.length)erros.push(`${nMsg(l.length-ap)} de ${p.nome} não consegui apagar. Confere no grupo.`);apg+=ap;
  try{const x=await U.__hidetag.mandar(g,sorteia(G.MULTA)(TUDO.pNome(p.nome,'Treinador'),ap===l.length),ap?{mentionedJidList:[p.p.id]}:{quotedMsg:q});if(!x||x.messageSendResult!=='OK')throw 'o WhatsApp não confirmou';foi.push(p);}catch(e){erros.push(`A advertência de ${p.nome} não saiu (${e&&e.message||e}).`);}}
 if(foi.length)n.ev('JENNY: adverti '+foi.length);
 return '🤖 👮‍♀️ '+[...foi.map(p=>`Advertência pra *${p.nome}* ${G.fone(p.tel)} mandada no MALORI TCG. Se insistir: /jenny fora ${p.tel.slice(-4)}`),...(apg?[`🗑️ Apaguei ${nMsg(apg)}.`]:[]),...erros.map(e=>'⚠️ '+e)].join('\n');};
// quem ele respondeu ou marcou na mensagem do /rocket dentro do grupo
const alvoMsg=(g,m)=>{let w=m.quotedParticipant;if(m.quotedStanzaID){const q=g.msgs.getModelsArray().find(x=>idDe(x)===String(m.quotedStanzaID));if(q&&q.id.fromMe)w=null;else if(q&&(q.author||q.id.participant))w=q.author||q.id.participant;}
 return w?[w]:(m.mentionedJidList||[]).slice();};
const rocketsNoGrupo=()=>{const g=grupo();if(!g||!g.msgs)return [];const de=Date.now()-10*60000,ad=G.adms(),tem=Object.keys(ad).length>0,ms=g.msgs.getModelsArray(),out=[];
 for(const m of ms){if(!m.id||m.type!=='chat'||m.t*1000<de)continue;const txt=String(m.body||'').replace(/\s+/g,' ').trim();let por=null;
  if(m.id.fromMe){if(!/^\/(rocket|vaza|jenny|adms?)\b/i.test(txt))continue;}
  else{if(!tem||!/^\/(rocket|vaza|jenny|lacrados?)\b/i.test(txt))continue;por=autor(m);
   if(!por||!ad[por]||m.t*1000<ad[por].ts)continue;} // o que a pessoa escreveu antes de ser liberada não vale
  out.push({id:idDe(m),txt,ids:alvoMsg(g,m),cit:m.quotedStanzaID?ms.find(x=>!x.id.fromMe&&idDe(x)===String(m.quotedStanzaID)):null,g:true,por,msg:m});}
 return out;};
// ================= /adm (v3.86): outras pessoas usando os comandos no grupo =================
// fica só neste navegador (KADM): {pessoa:{nome,cmds,ts,dia,n}}. Quem é liberado não vê a lista de alerta nem telefone de ninguém, e não libera outras pessoas.
G.adms=()=>jget(KADM,{});G.MAXDIA=10;
const ACMD=G.ACMD=['rocket','jenny','lacrado'];
// grava os comandos de uma pessoa (vazio = sai da lista). Usado pelo /adm e pelas chavinhas do menu
G.admPoe=(k,nome,cmds)=>{const a=G.adms(),l=ACMD.filter(x=>cmds.includes(x));if(l.length)a[k]={...(a[k]||{}),nome,cmds:l,av:((a[k]||{}).av||[]).filter(x=>l.includes(x)),ts:(a[k]||{}).ts||Date.now()};else delete a[k];jset(KADM,a);return l;};
G.pessoas=()=>{const n=U.__nucleo,eu=n&&n.meusIds?[...n.meusIds()].map(G.chave):[];return membros(grupo()).filter(p=>!eu.includes(p.k)).map(p=>({k:p.k,nome:p.nome,tel:p.tel}));};
// v3.87: aviso no privado de quem foi liberado. av = comandos que a pessoa já sabe que tem
G.txtAdm=(nome,cmds)=>{const q=x=>cmds.includes(x);return ['🤖 _Mensagem automática da malori TCG_','',`Oi, ${TUDO.pNome(nome,'tudo bem')}! 🎖️ O Gabriel liberou você pra ajudar a cuidar do grupo *MALORI TCG*.`,'','*O que você pode fazer:*',
 ...(q('rocket')?['🚀 */rocket* · apaga os anúncios da pessoa das últimas 48 h e remove ela do grupo']:[]),
 ...(q('jenny')?['👮‍♀️ */jenny* · apaga o anúncio de lacrado sem permissão e manda uma advertência no grupo'+(q('rocket')?' (*/jenny fora* também remove)':'')]:[]),
 ...(q('lacrado')?['📦 */lacrado ok* · libera a pessoa pra postar lacrado (*/lacrado tira* desfaz)']:[]),
 '','*Como usar:* no grupo, responde a mensagem da pessoa com o comando. Aqui no privado não funciona.','',
 '*Bom saber:*',...(q('rocket')?['• O /rocket vale na hora, sem pedir confirmação',`• Dá pra remover até ${G.MAXDIA} pessoas por dia`,'• Depois de remover, eu te pergunto aqui o motivo, e você responde escrevendo']:[]),'• Não funciona com os adms do grupo','• O Gabriel recebe um aviso de tudo que você fizer','• Se não acontecer nada em 1 minuto, chama o Gabriel'].join('\n');};
// manda o aviso se tiver comando que a pessoa ainda não sabe (ou sempre, com forca). Devolve a frase pro Gabriel, ou '' se não precisou
G.admAvisa=async(k,forca)=>{const x=G.adms()[k];if(!x||(!forca&&x.cmds.every(c=>(x.av||[]).includes(c))))return '';const cmds=x.cmds.slice();
 try{const p=G.pessoas().find(y=>y.k===k);if(!p)throw 'a pessoa não está no grupo';await U.__hidetag.pvNumero('+'+p.tel,G.txtAdm(x.nome,cmds));
  const a=G.adms();if(a[k]){a[k].av=cmds.filter(c=>a[k].cmds.includes(c));jset(KADM,a);}return `📩 Mandei no privado de *${x.nome}* o que pode fazer com ${lcmd(cmds)}.`;}
 catch(e){return `⚠️ Não consegui avisar *${x.nome}* no privado (${e&&e.message||e}). Pra tentar de novo: /adm avisa ${k.slice(-4)}`;}};
// menu: espera uns segundos pra juntar várias chavinhas num aviso só, e conta no seu chat
const tAv={};G.admAvisaJa=(k,ms,forca)=>{clearTimeout(tAv[k]);return new Promise(r=>{tAv[k]=setTimeout(async()=>{const t=await G.admAvisa(k,forca);if(t)await U.__nucleo.pvMod('🤖 '+t);r(t);},ms);});};
const lcmd=l=>l.map(x=>'/'+x).join(', ').replace(/, ([^,]*)$/,' e $1');
G.adm=async(t,ids)=>{const AJ='🤖 🎖️ Quem mais pode usar os comandos no grupo:\n/adm ok nome · libera o /rocket (nome ou final do número)\n/adm ok nome jenny · libera mais um (rocket, jenny, lacrado ou tudo)\n/adm tira nome · tira tudo\n/adm tira nome jenny · tira só esse\n/adm avisa nome · manda de novo no privado o que pode fazer\n/adm lista · mostra quem pode\nNo grupo também dá: responde a mensagem da pessoa com /adm ok. E tem as chavinhas no menu 🎴.';
 const m=sem(t).trim().match(/^\/adms?(?:\s+(ok|libera|liberar|tira|tirar|lista|avisa|avisar)\b)?\s*(.*)$/),a=G.adms(),g=grupo();if(!m)return null;if(!g)throw 'não achei o grupo';const ps=membros(g);
 if(m[1]==='lista'){const l=Object.entries(a);return '🤖 🎖️ *Podem usar comandos no MALORI TCG*\n'+(l.length?l.map(([k,x])=>`• ${x.nome} (final ${k.slice(-4)}): ${lcmd(x.cmds)}${ps.some(p=>p.k===k)?'':' · não está no grupo'}`).join('\n'):'Só você, por enquanto.');}
 const avisa=/^avisa/.test(m[1]||''),tira=avisa||/^tira/.test(m[1]||''),resto=ids.length?m[2].replace(/@\d+/g,' '):m[2],pal=resto.split(/[\s,]+/).filter(x=>x&&!/^[\d()+-]+$/.test(x)),nm=ids.length?'':pal.filter(x=>!ACMD.includes(x.replace(/^\//,''))&&x!=='tudo').join(' '),d=ids.length?'':resto.replace(/\D/g,'');
 if(!m[1]||(!ids.length&&!nm&&d.length!==4&&d.length<10))return AJ;
 const todos=new Map(ps.map(p=>[p.k,p.nome]));if(tira)for(const k in a)todos.set(k,todos.get(k)||a[k].nome);
 const alvo=ids.map(i=>quem(i).k),ks=[...todos.keys()].filter(k=>ids.length?alvo.includes(k):(!tira||a[k])&&(!nm||sem(todos.get(k)).includes(nm))&&(!d||(d.length===4?k.endsWith(d):k===G.chave(d))));
 if(!ks.length)return tira?'🤖 Essa pessoa não está liberada. /adm lista mostra quem está.':'🤖 Não achei essa pessoa no grupo. Confere o nome ou o número e manda de novo, ou responde a mensagem dela com /adm ok.';
 if(ks.length>1)return `🤖 Tem ${ks.length} pessoas: ${ks.slice(0,8).map(k=>todos.get(k)+' ('+k+')').join(', ')}${ks.length>8?'…':''}. Manda uma por vez, com o DDD e o número inteiro.`;
 const k=ks[0],nome=todos.get(k),eu=U.__nucleo.meusIds?[...U.__nucleo.meusIds()].map(G.chave):[];if(eu.includes(k))return '🤖 Esse é você, já pode tudo.';
 const ped=pal.includes('tudo')?ACMD:ACMD.filter(x=>pal.some(y=>y.replace(/^\//,'')===x));
 if(tira){if(!a[k])return `🤖 *${nome}* não está na lista de liberados.`;if(avisa)return '🤖 '+await G.admAvisa(k,true);const fica=ped.length?a[k].cmds.filter(x=>!ped.includes(x)):[];G.admPoe(k,nome,fica);
  return fica.length?`🤖 ✅ *${nome}* agora só pode usar ${lcmd(fica)}.`:`🤖 ✅ *${nome}* não pode mais usar comandos no grupo.`;}
 const ja=a[k]?a[k].cmds:[],cmds=G.admPoe(k,nome,ped.length?[...ja,...ped]:ja.length?ja:['rocket']);
 const av=await G.admAvisa(k);
 return `🤖 ✅ *${nome}* (final ${k.slice(-4)}) pode usar ${lcmd(cmds)} no MALORI TCG.\n${av||'📩 A pessoa já tinha sido avisada no privado.'}\n\n${cmds.includes('rocket')?`Remove até ${G.MAXDIA} por dia e nunca adm. `:''}Tudo que ela fizer eu te conto aqui.\nPra tirar: /adm tira ${k.slice(-4)}`;};
// comando de quem ele liberou: responde no grupo só o que a pessoa precisa saber (sem telefone) e conta tudo no chat dele
G.porAdm=async m=>{const a=G.adms()[m.por];if(!a)return null;const c=/^\/l/i.test(m.txt)?'lacrado':/^\/jenny/i.test(m.txt)?'jenny':'rocket',rem=c==='rocket'||(c==='jenny'&&/\bfora\b/i.test(m.txt));
 const fala=async t=>{try{await U.__hidetag.mandar(grupo(),'🤖 '+t,{quotedMsg:m.msg});}catch(e){}};
 const falta=rem&&!a.cmds.includes('rocket')?'rocket':a.cmds.includes(c)||(rem&&c==='jenny')?'':c;
 if(falta){await fala(`O /${falta}${rem&&c==='jenny'?' (e o /jenny fora, que também remove)':''} não está liberado pra você.`);return null;}
 const ks=[...new Set(m.ids.map(i=>quem(i).k).filter(Boolean))];if(!ks.length){await fala(`Responde a mensagem da pessoa com /${c}${c==='lacrado'?' ok ou /lacrado tira':''}.`);return null;}
 if(ks.some(k=>G.adms()[k])){await fala('Essa pessoa também cuida do grupo. Fala com o Gabriel.');return null;}
 const dia=hoje(Date.now()),usou=a.dia===dia?a.n||0:0,topo=`🤖 🎖️ *${a.nome}* usou ${c==='jenny'&&rem?'/jenny fora':'/'+c} no MALORI TCG:\n`;
 if(rem&&usou+ks.length>G.MAXDIA){await fala(`Passou do limite de ${G.MAXDIA} remoções por dia. Fala com o Gabriel.`);return topo+`Não fiz nada: passou do limite de ${G.MAXDIA} remoções por dia.`;}
 try{
  if(c==='lacrado'){const v=(sem(m.txt).match(/^\/lacrados?\s+(ok|libera|liberar|tira|tirar)\b/)||[])[1];if(!v){await fala('Responde a mensagem da pessoa com /lacrado ok ou /lacrado tira.');return null;}
   if(ks.length>1){await fala('Uma pessoa por vez.');return null;}const q=quem(m.ids[0]),r=await G.cmd(`/lacrado ${v} ${q.tel}`),foi=/✅/.test(r);
   await fala(foi?`✅ ${q.nome} ${/^t/.test(v)?'não pode mais':'pode'} postar lacrado aqui.`:'Não achei essa pessoa no grupo.');return topo+r.replace(/^🤖 /,'');}
  const res={por:{k:m.por,nome:a.nome}},r=await G.rocket(m.txt,m.ids,true,m.cit,res);let ped='';
  if(res.foi.length){const x=G.adms();if(x[m.por]){x[m.por].dia=dia;x[m.por].n=usou+res.foi.length;jset(KADM,x);}}
  if(res.erros.length)await fala(res.erros.map(e=>e.replace(/\s*(Pra tirar:|No grupo, responde).*$/,'').replace(/\s*(\(\d\d\) \d{4,5}-\d{4}|\+\d{8,})/g,'')).join('\n'));
  if(res.foi.length)ped='\n'+await G.pedeMotivo(m.por,a.nome,res.foi);
  return topo+r.replace(/^🤖 /,'')+ped;
 }catch(e){await fala('Não consegui agora. Já avisei o Gabriel.');return topo+'⚠️ Não consegui ('+(e&&e.message||e)+').';}};
// ================= banidos e motivo (v3.88) =================
// KBAN (navegador) manda; a aba Banidos (fórmula sobre as linhas "Banido;" de Dados do script) é a cópia que se lê e a reserva se o navegador for limpo
const limpaB=(t,n)=>corta(String(t||'').replace(/[|]/g,'/'),n||300)||'-',quando=t=>`${new Date(t).toLocaleDateString('pt-BR')} ${hm(t)}`;
G.banLocal=()=>jget(KBAN,{});
const banPlanilha=k=>{const x=G.banLocal()[k],L=U.__leilao;if(x&&L&&L.filaPlanilha)L.filaPlanilha('Banido;'+[G.fone(x.tel),limpaB(x.nome,60),quando(x.ts),limpaB(x.por,60),limpaB(x.motivo),x.ban?(x.dir?'Banido sem ter entrado':'Banido'):'Liberado'].join('|'));};
G.banir=(foi,por)=>{const b=G.banLocal();for(const p of foi)b[p.k]={nome:p.nome,tel:p.tel,ts:Date.now(),por:por?por.nome:'Gabriel',motivo:(b[p.k]&&b[p.k].motivo)||'',ban:true};jset(KBAN,b);for(const p of foi)banPlanilha(p.k);};
G.banidos=async()=>{let o={};try{for(const r of await aba(GID_BAN,r=>r.some(x=>sem(x).startsWith('telefone'))&&r.some(x=>sem(x).startsWith('situacao')))){const d=r('telefone').replace(/\D/g,'');
   if(d.length>=8)o[G.chave(d)]={nome:r('nome'),tel:/^\d{10,11}$/.test(d)&&!/^\+/.test(r('telefone'))?'55'+d:d,quando:r('quando'),por:r('quem'),motivo:r('motivo').replace(/^-$/,''),ban:/^ban/.test(sem(r('situacao'))),dir:/sem ter/.test(sem(r('situacao')))};}}catch(e){G.erroBan=String(e&&e.message||e);}
 const l=G.banLocal();for(const k in l)o[k]={...l[k],quando:quando(l[k].ts)};return o;};
G.txtBanido=its=>['🤖 🚫 *Pessoa banida no MALORI TCG*',...its.map(x=>{const f=x.k.slice(-4),na=x.b.nome&&x.b.nome!==x.nome&&x.b.nome!=='Sem nome'?` (na época: ${x.b.nome})`:'';return ['',`${x.como==='voltou'?'🚪':'✋'} *${x.nome}* ${G.fone(x.tel)} *${x.como==='recusei'?'pediu pra entrar e eu recusei':x.como==='pediu'?'pediu pra entrar e eu não consegui recusar':x.b.dir?'entrou no grupo':'está no grupo de novo'}*.`,
  `${x.b.dir?'Você baniu antes de entrar, em '+x.b.quando:`Saiu em ${x.b.quando}, por ${x.b.por}`}${na}.`,'Motivo: '+(x.b.motivo||'não anotado'),...(x.erro?[`⚠️ ${corta(x.erro,120)}. Recusa pelo celular, em Pedidos de entrada do grupo.`]:[]),`${x.como==='voltou'?`Pra tirar: /rocket ${f} · `:''}Pra liberar: /desban ${f}`].join('\n');}),...(its.some(x=>x.como==='voltou')?['','_Não tirei do grupo, a decisão é sua._']:[])].join('\n');
// ---- recusar pedido de entrada (v3.89) ----
const modulo=async nome=>{const le=()=>{try{return U.require(nome);}catch(e){return null;}};let m=le();if(m)return m;
 try{let B=U.require('Bootloader');if(B&&!B.loadModules)B=B.default;let t;await Promise.race([new Promise(ok=>B.loadModules([nome],ok,'malori')),new Promise(r=>{t=setTimeout(r,20000);})]).finally(()=>clearTimeout(t));}catch(e){}return le();};
const pendentes=async g=>{try{const M=U.require('WAWebApiMembershipApprovalRequestStore');if(!M||!M.getMembershipApprovalRequests)return [];let t;const l=await Promise.race([M.getMembershipApprovalRequests(g.id),new Promise(r=>{t=setTimeout(()=>r([]),10000);})]).finally(()=>clearTimeout(t));
  const W=U.require('WAWebWidFactory');return (l||[]).map(x=>x&&x.id).filter(Boolean).map(i=>typeof i==='string'?W.createWid(i):i);}catch(e){return [];}};
// 'ok' = recusado · 'sumiu' = o pedido não existe mais
G.recusar=async(g,wid)=>{const P=g.groupMetadata.participants;if(!P.iAmAdmin||!P.iAmAdmin())throw 'você não aparece como adm do grupo';
 const R=await modulo('WASmaxGroupsMembershipRequestsActionRPC'),J=await modulo('WAWebWidToJid');if(!R||typeof R.sendMembershipRequestsActionRPC!=='function'||!J)throw 'esse WhatsApp Web não tem a função de recusar pedido';
 let t;const r=await Promise.race([R.sendMembershipRequestsActionRPC({iqTo:J.widToGroupJid(g.id),rejectArgs:{participantArgs:[{participantJid:J.widToUserJid(wid)}]}}),new Promise((_,no)=>{t=setTimeout(()=>no('o WhatsApp não respondeu'),30000);})]).finally(()=>clearTimeout(t));
 if(!r||r.name!=='MembershipRequestsActionResponseSuccess')throw 'o WhatsApp não aceitou a recusa';
 const v=r.value&&r.value.membershipRequestsActionReject,p=v&&v.participant&&v.participant[0],x=p&&p.membershipRequestsActionRejectParticipantMixins,er=x&&x.value&&x.value.error;
 if(+er===404)return 'sumiu';if(er)throw 'o WhatsApp recusou o comando (erro '+er+')';return 'ok';};
G.anota=(ks,mot)=>{const b=G.banLocal();for(const k of ks)if(b[k])b[k].motivo=corta(mot,300);jset(KBAN,b);for(const k of ks)banPlanilha(k);};
// quem do final: o banido mais recente com esse final
const porFinal=(b,f)=>Object.keys(b).filter(k=>k.endsWith(f)).sort((x,y)=>(b[y].ts||0)-(b[x].ts||0))[0];
// número no começo do texto: brasileiro (com ou sem 55, 9, parênteses e traço) ou de fora, com +
G.numero=t=>{let m=String(t).match(/^(?:\+?55[\s-]*)?\(?(\d{2})\)?[\s-]*(9?[\s.]?\d{4})[\s.-]*(\d{4})(?!\d)/);if(m)return {tel:'55'+m[1]+(m[2]+m[3]).replace(/\D/g,''),resto:t.slice(m[0].length)};
 m=String(t).match(/^\+(\d[\d\s().-]{6,18}\d)(?!\d)/);const d=m?m[1].replace(/\D/g,''):'';return d.length>=8&&d.length<=15&&!d.startsWith('55')?{tel:d,resto:t.slice(m[0].length)}:null;};
// cartão de contato que ele respondeu no próprio chat
const cartao=id=>{try{const ms=U.__nucleo.selfChat().msgs.getModelsArray(),m=ms.find(x=>idDe(x)===id),q=m&&m.quotedStanzaID&&(ms.find(x=>idDe(x)===String(m.quotedStanzaID))||m.quotedMsg);if(!q)return null;
 const v=q.type==='vcard'?[q.body]:(q.vcardList||[]).map(x=>x.vcard);return v.map(x=>{const w=String(x||''),t=w.match(/waid=(\d+)/);return t?{tel:t[1],nome:corta((w.match(/^FN[^:]*:(.+)$/m)||[])[1],60)}:null;}).filter(Boolean);}catch(e){return null;}};
G.ban=async(arg,id)=>{const b=await G.banidos(),AJ='🤖 🚫 Pra banir quem nunca entrou no grupo: /ban 11 91234-5678 motivo (número inteiro, com DDD; de fora do Brasil, com + e o código do país). Ou responde aqui um cartão de contato com /ban motivo.\nPra quem já está no grupo: /rocket 1234.';
 let al=[],mot=arg;const n=G.numero(arg);if(n){al=[{tel:n.tel,nome:''}];mot=n.resto;}else{al=cartao(id)||[];if(!al.length)return AJ;}
 mot=mot.replace(/^[\s,;:.\-–·]+/,'').trim();const ps=membros(grupo()),l=G.banLocal(),eu=[...U.__nucleo.meusIds()].map(G.chave),out=[];
 for(const x of al){const k=G.chave(x.tel);if(eu.includes(k)){out.push('⚠️ Esse número é o seu.');continue;}
  const p=ps.find(y=>y.k===k);if(p){out.push(`⚠️ *${p.nome}* ${G.fone(p.tel)} está no grupo agora, então não anotei. ${p.adm?'É adm, o /rocket não tira.':`Pra tirar e banir: /rocket ${k.slice(-4)}`}`);continue;}
  const v=b[k],ja=!!(v&&v.ban);let nome=x.nome||(v&&v.nome)||'';if(!nome||nome==='Sem nome')try{nome=quem(U.require('WAWebWidFactory').createWid(x.tel+'@c.us')).nome;}catch(e){}
  // já saiu do grupo antes: continua como banido comum, com a data de quando saiu
  if(ja&&!l[k])traz(b,k,l);if(ja){if(mot)l[k].motivo=corta(mot,300);}else l[k]={nome:nome||'Sem nome',tel:x.tel,ts:Date.now(),por:'Gabriel',motivo:mot?corta(mot,300):'',ban:true,dir:true};
  jset(KBAN,l);banPlanilha(k);out.push(ja?`🚫 *${l[k].nome}* ${G.fone(x.tel)} já estava nos banidos.${mot?' Troquei o motivo.':''}`:`🚫 *${l[k].nome}* ${G.fone(x.tel)} entrou nos banidos${mot?'':', sem motivo. Pra anotar: /motivo '+k.slice(-4)+' e o texto'}. Se pedir pra entrar, eu recuso sozinho e te conto aqui.\nPra desfazer: /desban ${k.slice(-4)}`);}
 return '🤖 '+out.join('\n');};
// o que só está na planilha vem pro navegador antes de mexer
const traz=(b,k,l)=>{const x=b[k],q=String(x.quando||'').match(/(\d+)\/(\d+)\/(\d+)(?:\D+(\d+):(\d+))?/);l[k]={nome:x.nome,tel:x.tel,ts:q?+new Date(+q[3],q[2]-1,+q[1],+(q[4]||12),+(q[5]||0)):Date.now(),por:x.por,motivo:x.motivo,ban:x.ban,...(x.dir?{dir:true}:{})};};
G.cmdBan=async(t,id)=>{if(/^\/ban\b/i.test(String(t).trim()))return G.ban(String(t).trim().replace(/^\/ban\s*/i,''),id);const b=await G.banidos(),c=sem(t).trim();
 const garante=k=>{const l=G.banLocal();if(!l[k]){traz(b,k,l);jset(KBAN,l);}};
 if(/^\/banidos?\b/.test(c)){const l=Object.keys(b).filter(k=>b[k].ban).sort((x,y)=>(b[y].ts||0)-(b[x].ts||0));
  return `🤖 🚫 *Banidos do MALORI TCG* (${l.length})\n`+(l.length?l.slice(0,30).map(k=>`• *${b[k].nome}* (final ${k.slice(-4)}) · ${b[k].quando} · por ${b[k].por}\n   ${b[k].motivo||'sem motivo anotado'}`).join('\n')+(l.length>30?'\nO resto está na aba Banidos da planilha.':''):'Ninguém ainda.')+'\n\nPra banir quem nunca entrou: /ban número motivo · pra liberar: /desban 1234 · anotar o motivo: /motivo 1234 texto';}
 const m=String(t).trim().match(/^\/(\S+)\s*([\s\S]*)$/),arg=(m&&m[2]||'').trim();
 if(/^\/motivo\b/.test(c)){let r=arg;const ks=[];for(let x;(x=r.match(/^(\d{4})(?=[\s,]|$)[\s,]*/));){const k=porFinal(b,x[1]);if(!k)break;if(!ks.includes(k))ks.push(k);r=r.slice(x[0].length);}
  if(!ks.length||!r)return '🤖 📝 Manda assim: /motivo 1234 texto (final do número de quem saiu). /banidos mostra a lista.';ks.forEach(garante);G.anota(ks,r);return `🤖 📝 Anotado: *${ks.map(k=>b[k].nome).join(', ')}* saiu porque: ${corta(r,300)}`;}
 const d=arg.replace(/\D/g,''),at=Object.keys(b).filter(k=>b[k].ban),ks=!arg?[]:d.length===4?at.filter(k=>k.endsWith(d)):d.length>=10?at.filter(k=>k===G.chave(d)):at.filter(k=>sem(b[k].nome).includes(sem(arg)));
 if(!ks.length)return '🤖 Não achei essa pessoa nos banidos. Manda /desban com o nome ou o final do número. /banidos mostra a lista.';
 if(ks.length>1)return `🤖 Tem ${ks.length} banidos assim: ${ks.slice(0,8).map(k=>b[k].nome+' ('+k+')').join(', ')}. Manda com o DDD e o número inteiro.`;
 garante(ks[0]);const l=G.banLocal();l[ks[0]].ban=false;jset(KBAN,l);banPlanilha(ks[0]);return `🤖 ✅ *${b[ks[0]].nome}* saiu dos banidos e pode entrar de novo. Não mandei nada pra essa pessoa.`;};
// ---- pergunta no privado de quem removeu: [{por,porNome,porTel,al:[{k,nome}],ts}] ----
const nomesDe=al=>al.map(x=>`*${x.nome}* (final ${x.k.slice(-4)})`).join(', ').replace(/, ([^,]*)$/,' e $1'),AUTO='🤖 _Mensagem automática da malori TCG_\n\n',VENCE=DIA/2,resp={};
const pergunta=al=>`📝 Você removeu ${nomesDe(al)} do MALORI TCG. Por que?\n\nResponde aqui escrevendo o que aconteceu, pode ser curto. Eu anoto na lista de banidos e passo pro Gabriel.`;
G.pedeMotivo=async(por,porNome,foi)=>{const al=foi.map(p=>({k:p.k,nome:p.nome}));
 try{const p=G.pessoas().find(y=>y.k===por);if(!p)throw 'não achei o número';await U.__hidetag.pvNumero('+'+p.tel,AUTO+pergunta(al));
  jset(KMOT,[...jget(KMOT,[]),{por,porNome,porTel:p.tel,al,ts:Date.now()}]);return `📝 Anotei nos banidos e perguntei o motivo no privado de *${porNome}*. Te conto quando responder.`;}
 catch(e){return `📝 Anotei nos banidos, mas não consegui perguntar o motivo (${e&&e.message||e}). Pra anotar: /motivo ${al.map(x=>x.k.slice(-4)).join(' ')} e o texto.`;}};
const pvDe=k=>{const C=col();return C&&C.Chat?C.Chat.getModelsArray().find(c=>c.id&&!/@(g\.us|newsletter|broadcast)$/.test(c.id._serialized||'')&&quem(c.id).k===k):null;};
// título da conversa de quem está respondendo o motivo (ou respondeu há menos de 10 min)
G.espera=title=>{try{const ks=new Set(jget(KMOT,[]).map(x=>x.por));for(const k in resp)if(Date.now()-resp[k]<10*60000)ks.add(k);if(!ks.size)return false;const t=String(title||'').trim();return [...ks].some(k=>{const c=pvDe(k);return !!c&&String(c.formattedTitle||'').trim()===t;});}catch(e){return false;}};
let ocupM=false;
G.motTick=async()=>{const n=U.__nucleo,H=U.__hidetag;if(ocupM||!n||!H||!H.ok()||n.captura)return;ocupM=true;
 try{// a) você respondendo a mensagem do /rocket no seu próprio chat
  const eu=n.selfChat&&n.selfChat();if(eu&&eu.msgs){const ms=eu.msgs.getModelsArray(),K='malori_guarda_cmds',de=Date.now()-DIA*.8;
   for(const m of ms.filter(m=>m.id&&m.id.fromMe&&m.type==='chat'&&m.quotedStanzaID&&m.t*1000>=de)){const vi=jget(K,{}),i=idDe(m),txt=String(m.body||'').trim();if(vi[i]||!txt||/^[/🤖]/u.test(txt))continue;
    const q=ms.find(x=>idDe(x)===String(m.quotedStanzaID)),f=String((q&&q.body)||(m.quotedMsg&&m.quotedMsg.body)||'').match(/\/motivo ((?:\d{4} )+)e o texto/);if(!f)continue;
    vi[i]=Date.now();jset(K,vi);await n.pvMod(await G.cmdBan(`/motivo ${f[1]}${txt}`));}}
  // b) quem ele liberou respondendo no privado
  const pend=jget(KMOT,[]),tira=x=>jset(KMOT,jget(KMOT,[]).filter(y=>!(y.por===x.por&&y.ts===x.ts)));
  for(const x of pend.filter(x=>Date.now()-x.ts>VENCE)){tira(x);await n.pvMod(`🤖 📝 *${x.porNome}* não respondeu por que removeu ${nomesDe(x.al)}. Se souber: /motivo ${x.al.map(y=>y.k.slice(-4)).join(' ')} e o texto.`);}
  for(const por of new Set(pend.map(x=>x.por))){const meus=jget(KMOT,[]).filter(x=>x.por===por).sort((a,b)=>b.ts-a.ts);if(!meus.length)continue;const ch=pvDe(por);if(!ch||!ch.msgs)continue;
   const todas=ch.msgs.getModelsArray(),usadas=jget('malori_guarda_cmds',{}),ms=todas.filter(m=>m.id&&!m.id.fromMe&&!usadas[idDe(m)]&&(m.t+1)*1000>=meus[meus.length-1].ts&&/^(chat|image|video|document|ptt|audio|sticker)$/.test(m.type)).sort((a,b)=>a.t-b.t);
   if(!ms.length||Date.now()-ms[ms.length-1].t*1000<(G.quieto??20000))continue; // espera a pessoa terminar de escrever
   let x=meus[0];for(const m of ms){const q=m.quotedStanzaID&&todas.find(y=>idDe(y)===String(m.quotedStanzaID)),f=q&&String(q.body||'').match(/final (\d{4})/),y=f&&meus.find(z=>z.al.some(w=>w.k.endsWith(f[1])));if(y)x=y;}
   const txt=ms.map(m=>String(textoDe(m)||'').trim()).filter(t=>t&&!/^\//.test(t)).join(' ');
   if(!txt){if(!x.leu&&ms.some(m=>m.type!=='chat')){jset(KMOT,jget(KMOT,[]).map(y=>y.por===por&&y.ts===x.ts?{...y,leu:true}:y));await H.pvNumero('+'+x.porTel,AUTO+'Eu só consigo ler mensagem escrita 😅 Me conta o motivo por texto?').catch(()=>{});}continue;}
   {const vi=jget('malori_guarda_cmds',{});for(const m of ms)vi[idDe(m)]=Date.now();jset('malori_guarda_cmds',vi);} // cada mensagem vale pra uma remoção só
   tira(x);resp[por]=Date.now();G.anota(x.al.map(y=>y.k),txt);
   // sobrou outra remoção sem motivo: pergunta de novo, uma por vez
   const outra=meus.filter(y=>y!==x)[0];if(outra)jset(KMOT,jget(KMOT,[]).map(y=>y.por===por&&y.ts===outra.ts?{...y,ts:Date.now()}:y));
   await H.pvNumero('+'+x.porTel,AUTO+'Anotado, valeu! 🙏'+(outra?'\n\n'+pergunta(outra.al):'')).catch(()=>{});
   await n.pvMod(`🤖 📝 *${x.porNome}* contou por que removeu ${nomesDe(x.al)}:\n"${corta(txt,300)}"\n\nPra trocar o motivo: /motivo ${x.al.map(y=>y.k.slice(-4)).join(' ')} e o texto · pra liberar: /desban ${x.al[0].k.slice(-4)}`);}
 }catch(e){G.erroMot=String(e&&e.message||e);}finally{ocupM=false;}};
let ocupC=false;
G.cmdTick=async()=>{const n=U.__nucleo,H=U.__hidetag;if(ocupC||!n||!n.selfMsgs||!H||!H.ok()||n.captura)return;ocupC=true;
 try{const K='malori_guarda_cmds',vi=jget(K,{});for(const m of [...n.selfMsgs(10),...rocketsNoGrupo()]){if(vi[m.id]||!/^\/(lacrados?|rocket|vaza|jenny|adms?|ban|banidos?|desban(?:ir)?|motivo)\b/i.test(m.txt))continue;
   vi[m.id]=Date.now();for(const k in vi)if(Date.now()-vi[k]>DIA)delete vi[k];jset(K,vi);let r;try{r=m.por?await G.porAdm(m):/^\/(ban|desban|motivo)/i.test(m.txt)?await G.cmdBan(m.txt,m.id):/^\/adm/i.test(m.txt)?await G.adm(m.txt,m.ids||[]):/^\/l/i.test(m.txt)?await G.cmd(m.txt):await G.rocket(m.txt,m.ids||[],!!m.g,m.cit);}catch(e){r='🤖 ⚠️ Não consegui agora ('+(e&&e.message||e)+'). Manda de novo daqui a pouco.';}if(r)await n.pvMod(r);}
 }catch(e){G.erro=String(e);}finally{ocupC=false;}};
if(!U.__guardaNoAuto){setTimeout(()=>{setInterval(G.tick,30000);G.tick();},45000);setInterval(G.cmdTick,5000);setInterval(G.motTick,10000);}
});
// ======== PARTE: Menu na tela (v2.0, 22/12/2026) ========
// Botão 🎴 no WhatsApp Web (dá pra arrastar) com: chavinhas de liga/desliga, pausar tudo, divulgação do dia, ofertas, cobrança, live,
// ficha do cliente da conversa aberta e cadastro. Passar o mouse mostra o comando que faz a mesma coisa pelo chat.
// As chavinhas são as mesmas pausas do /pausa e /volta. Tudo que manda mensagem pede confirmação. A trava do leilão fica fora daqui de propósito.
// Bolinha vermelha no botão = alguma coisa falhou hoje e você ainda não viu.
// Fica dentro de um shadow DOM: o resto do script (que procura botões e janelas na página) não enxerga o painel.
quandoPronto(()=>parte('Menu na tela',()=>{
const W=U,D=document,KPOS='malori_menu_pos',KVIU='malori_menu_viu';if(W.__menu)return;
const M=W.__menu={v:'2.0',aberto:false,tela:'inicio'};
const ITENS=[
 ['Grupo da loja',[['oferta','Oferta do dia no grupo','1x por dia, às 19h, da aba Oferta do dia. Junto vai a divulgação do leilão no grupo.'],['boasvindas','Boas-vindas','Mensagem pra quem entra no grupo.'],['lembrete','Lembretes do grupo','De vez em quando: link do site e como funciona a Pokédex.'],['guarda','Avisos de moderação','Recusa o pedido de entrada de banidos e avisa só você: banido, gente da lista de alerta e lacrado sem permissão.']]],
 ['Parceiros',[['divulga','Divulgação nos parceiros','Posts do dia nos grupos parceiros.']]],
 ['Clientes no privado',[['pix','Pix e envio automático','Responde quem pede a chave ou o envio.'],['avaliacao','Pedido de avaliação','Quando os Correios entregam. Desligado, quem receber nesse tempo não ganha a mensagem.']]],
 ['Jogos e consultas',[['caca','Caça Pokémon','Pokémon que aparece no grupo.'],...(KD_LIGADO?[['kdpkm','Quem é esse Pokémon','O jogo do /kdpkm.']]:[]),['liga','/liga nos grupos','Preço da Liga pra quem pedir.']]],
 ['Krav Maga',[['avisos','Avisos da apostila','Mensagens pros alunos. Desligado, elas esperam e saem quando você religar.']]]];
const N=()=>W.__nucleo,L=()=>W.__leilao,O=()=>W.__ofertas,sleep=x=>new Promise(r=>setTimeout(r,x));
const jg=(k,d)=>{try{const v=JSON.parse(localStorage[k]||'null');return v==null?d:v;}catch(e){return d;}};
const hm=t=>new Date(t).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}),rs=v=>'R$ '+Number(v||0).toFixed(2).replace('.',','),so=t=>String(t||'').replace(/\D/g,'');
const semBot=t=>String(t||'').replace(/^\s*🤖\s*/,'').replace(/\*/g,'').trim(),erroTxt=e=>semBot(e&&e.message||e);
const el=(tag,css,txt)=>{const e=D.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;return e;};
const host=el('div','position:fixed;left:0;top:0;width:0;height:0;z-index:2147483000');host.id='malori-menu';
const R=host.attachShadow({mode:'open'});M.raiz=R;
let mexeu=0,ate=0;for(const t of ['pointerdown','pointermove','keydown','wheel'])W.addEventListener(t,e=>{if(e.isTrusted)mexeu=Date.now();},{capture:true,passive:true}); // v3.50: tem que vir antes do que barra as teclas do menu
// o que se digita, cola ou clica no menu não chega nos atalhos do WhatsApp
for(const t of ['keydown','keyup','keypress','paste','copy','cut','beforeinput','input','focusin','click','mousedown','mouseup','pointerdown','pointerup','wheel'])host.addEventListener(t,e=>e.stopPropagation());
for(const t of ['keydown','keyup','keypress','paste','copy','cut'])W.addEventListener(t,e=>{if(!e.composedPath().includes(host))return;e.stopImmediatePropagation();if(t==='keydown'&&e.key==='Escape')M.tela==='inicio'?M.abrir(false):atras();},true);
const FONTE='font-family:Segoe UI,Helvetica,Arial,sans-serif;',CINZA='#2a3942',VERDE='#00a884',VERM='#f15c6d';
const BTN=FONTE+'border:0;border-radius:8px;padding:8px 10px;font-size:13px;cursor:pointer;color:#e9edef;background:'+CINZA+';flex:1 1 auto;white-space:nowrap;';
const CARD='background:#202c33;border-radius:8px;padding:9px 10px;font-size:13px;line-height:1.45;margin-bottom:8px;overflow-wrap:anywhere;',FRACO='font-size:12px;color:#8696a0;line-height:1.35;';
const bola=el('button',FONTE+'position:fixed;width:44px;height:44px;border-radius:50%;border:2px solid '+VERDE+';background:#111b21;color:#fff;font-size:20px;line-height:1;padding:0;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.4);touch-action:none;');
const icone=el('span','','🎴'),ponto=el('span','position:absolute;top:-3px;right:-3px;width:13px;height:13px;border-radius:50%;background:'+VERM+';border:2px solid #111b21;display:none');bola.append(icone,ponto);
bola.setAttribute('aria-label','Menu do script malori');
const caixa=el('div',FONTE+'position:fixed;width:340px;box-sizing:border-box;max-height:calc(100vh - 24px);overflow-y:auto;background:#111b21;color:#e9edef;border:1px solid '+CINZA+';border-radius:12px;box-shadow:0 8px 28px rgba(0,0,0,.5);padding:14px;display:none;font-size:14px;color-scheme:dark;');
const balao=el('div',FONTE+'position:fixed;display:none;max-width:300px;background:#e9edef;color:#111b21;border-radius:6px;padding:5px 8px;font-size:12px;line-height:1.3;pointer-events:none;box-shadow:0 2px 8px rgba(0,0,0,.4);white-space:pre-line');
R.append(bola,caixa,balao);
// ---- balão com o comando ----
const mostraCmd=e=>{const a=e.target&&e.target.closest?e.target.closest('[data-cmd]'):null;if(!a||!a.dataset.cmd){balao.style.display='none';return;}
 balao.textContent='Pelo chat: '+a.dataset.cmd;balao.style.display='block';const r=a.getBoundingClientRect(),b=balao.getBoundingClientRect();
 balao.style.left=Math.max(6,Math.min(innerWidth-b.width-6,r.left))+'px';balao.style.top=(r.top-b.height-6>4?r.top-b.height-6:r.bottom+6)+'px';};
R.addEventListener('mouseover',mostraCmd);R.addEventListener('focusin',mostraCmd);caixa.addEventListener('mouseleave',()=>{balao.style.display='none';});caixa.addEventListener('scroll',()=>{balao.style.display='none';});
// ---- posição do botão (guardada); sempre dentro da janela ----
let pos=jg(KPOS,null);if(!pos||!isFinite(pos.x)||!isFinite(pos.y))pos={x:10,y:Math.round(innerHeight*0.55)};
const lugar=()=>{const x=Math.max(4,Math.min(innerWidth-48,pos.x)),y=Math.max(4,Math.min(innerHeight-48,pos.y));bola.style.left=x+'px';bola.style.top=y+'px';
 if(!M.aberto)return;const h=caixa.offsetHeight,dir=x+52+340<innerWidth;caixa.style.left=(dir?x+52:Math.max(4,x-348))+'px';caixa.style.top=Math.max(12,Math.min(innerHeight-h-12,y-h/2))+'px';};
let ar=null;
bola.addEventListener('pointerdown',e=>{ar={x:e.clientX,y:e.clientY,px:parseFloat(bola.style.left),py:parseFloat(bola.style.top),andou:false};try{bola.setPointerCapture(e.pointerId);}catch(x){}});
bola.addEventListener('pointermove',e=>{if(!ar)return;const dx=e.clientX-ar.x,dy=e.clientY-ar.y;if(!ar.andou&&Math.hypot(dx,dy)<6)return;ar.andou=true;pos={x:ar.px+dx,y:ar.py+dy};lugar();});
const largou=()=>{if(ar&&ar.andou){M.arrastou=Date.now();try{localStorage[KPOS]=JSON.stringify(pos);}catch(e){}}ar=null;};
bola.addEventListener('pointerup',largou);bola.addEventListener('pointercancel',largou);
bola.addEventListener('click',()=>{if(Date.now()-(M.arrastou||0)<300)return;M.abrir(!M.aberto);});
// ---- peças ----
const botao=(txt,fn,o={})=>{const b=el('button',BTN+(o.css||''),txt);if(o.cor==='verde')b.style.cssText+=';background:'+VERDE+';color:#0b141a;font-weight:600';if(o.cor==='verm')b.style.color=VERM;if(o.cmd)b.dataset.cmd=o.cmd;b.onclick=fn;return b;};
const linha=(...bs)=>{const d=el('div','display:flex;flex-wrap:wrap;gap:6px;margin:6px 0');d.append(...bs.filter(Boolean));return d;};
const titulo=t=>el('div','font-size:12px;color:'+VERDE+';margin:10px 0 2px',t);
const bloco=(t,css)=>el('div',CARD+'white-space:pre-line;'+(css||''),t);
const topo=el('div','display:flex;align-items:center;gap:6px;margin-bottom:8px'),volta=el('button',FONTE+'border:0;background:none;color:#aebac1;font-size:18px;cursor:pointer;padding:4px 8px 4px 0','←'),nomeTela=el('strong','font-size:15px;flex:1;min-width:0'),fecha=el('button',FONTE+'border:0;background:none;color:#aebac1;font-size:18px;cursor:pointer;padding:4px 8px','✕');
volta.setAttribute('aria-label','Voltar');const atras=()=>M.ir(M.tela==='escolhe'?'grupos':M.tela==='grupos'?'divulga':'inicio');volta.onclick=atras;fecha.setAttribute('aria-label','Fechar menu');fecha.onclick=()=>M.abrir(false);topo.append(volta,nomeTela,fecha);
const aviso=el('div',CARD+'display:none;white-space:pre-line;border-left:3px solid '+VERDE);aviso.setAttribute('role','status');
const ini=el('div'),corpo=el('div');caixa.append(topo,aviso,ini,corpo);
const diz=(t,tipo)=>{aviso.textContent=t||'';aviso.style.display=t?'block':'none';aviso.style.borderLeftColor=tipo==='erro'?VERM:tipo==='espera'?'#ffb02e':VERDE;if(t)caixa.scrollTop=0;lugar();};
// v3.50: menu aberto = você está usando a tela. O script termina o que já estava fazendo e não começa nada novo.
// Solta ao fechar no ✕ (clicando fora, 1 min depois) ou com 5 min sem mexer no mouse nem no teclado. O que você manda pelo próprio menu passa. Leilão rodando não espera.
M.segura=()=>{const t=Date.now();if(M.aberto?t-mexeu>5*60000:t>ate)return false;if(M.fazendo&&!M.solto)return false;const n=N();return !(n&&n.leilaoRodando());};
// quem está com a tela agora ('' = ninguém)
M.naTela=()=>{const n=N(),l=L(),t=n&&n.trava;if(M.fazendo&&!M.solto)return 'o que você pediu ('+M.fazendo.toLowerCase()+')';if(!t)return '';
 const s=(Date.now()-t.desde)/1000;return ((t.dono==='leilao'&&l&&l.agora)||n.nome(t.dono))+(s<60?'':', há '+Math.floor(s/60)+' min');};
const espera=el('div','font-size:12px;line-height:1.4;white-space:pre-line;margin:-2px 0 8px;padding:6px 8px;border-radius:8px;background:#202c33');topo.after(espera);
// ---- faz uma ação por vez, com a tela livre. quieto=true: a resposta do script aparece só aqui, não vai pro seu chat ----
M.faz=async(txt,fn,o={})=>{
 if(M.fazendo){diz('Ainda estou terminando: '+M.fazendo,'espera');return null;}
 const n=N(),l=L();if(!n||!l||!l.mn){diz('O script ainda está carregando. Tenta de novo em alguns segundos.','erro');return null;}
 M.fazendo=txt;M.solto=!!o.solto;diz('⏳ '+txt+'…','espera');
 try{
  if(!o.solto){
   if(n.pausado())throw 'está tudo pausado. Clica em "Voltar a rodar" no começo do menu e tenta de novo';
   if(n.parado('leilao'))throw 'a parte do leilão está parada (/volta leilao) e é ela que faz isso';
   const ocupada=()=>l.running||l.tickDesde||n.trava||l.busyOthers()||(O()&&O().rodando),t0=Date.now();
   while(ocupada()){if(Date.now()-t0>120000)throw 'a tela está ocupada'+(n.trava?' com '+n.nome(n.trava.dono):'')+' faz 2 minutos. Tenta daqui a pouco';if(Date.now()-t0>1500)diz('⏳ '+txt+'… esperando a tela ficar livre','espera');await sleep(300);}
  }
  const cap=o.solto?{txts:[]}:(n.captura={txts:[],so:!!o.quieto});
  let r;try{r=await fn();}finally{if(n.captura===cap)n.captura=null;}
  const falas=cap.txts.map(semBot).filter(Boolean),t=o.fala===false?'':(typeof o.fala==='function'?o.fala(r,falas):typeof r==='string'&&o.usaR?r:falas.join('\n\n'));
  diz(t,/^(❌|⚠️|erro)|não consegui|não achei/i.test(t)?'erro':'');return {r,falas};
 }catch(e){diz('⚠️ '+erroTxt(e),'erro');return null;}
 finally{M.fazendo=null;M.pinta();}};
// roda um comando do chat por dentro, sem escrever no seu chat
const comando=(cmd,quem)=>N().injeta(cmd,quem);
// pergunta antes de mandar qualquer coisa
const confirma=(onde,txt,rotulo,fn,previa)=>{onde.querySelectorAll('[data-confirma]').forEach(x=>x.remove());const c=el('div',CARD+'border:1px solid '+VERDE+';margin-top:8px');c.dataset.confirma='1';c.append(el('div','font-weight:600;white-space:pre-line',txt));
 if(previa)c.append(el('div','white-space:pre-wrap;font-size:12px;max-height:220px;overflow-y:auto;background:#111b21;border-radius:6px;padding:8px;margin-top:6px',previa));
 const sim=botao(rotulo,()=>{c.remove();fn();},{cor:'verde'});c.append(linha(sim,botao('Não',()=>{c.remove();lugar();})));onde.append(c);lugar();c.scrollIntoView({block:'nearest'});return c;};
// ================= INÍCIO =================
const agora=el('div',CARD+'white-space:pre-line'),pausas=el('div','display:flex;gap:6px;margin-bottom:4px');
const bVolta=botao('▶️ Voltar a rodar',()=>{const n=N();if(n)n.voltar('menu');diz('');M.pinta();},{cor:'verde',cmd:'/volta'});
const bPausa=[[30,'⏸️ 30 min','30min'],[60,'⏸️ 1 hora','1h'],[180,'⏸️ 3 horas','3h']].map(([m,t,c])=>botao(t,()=>{const n=N();if(n)n.pausar(m,'menu');M.pinta();},{cmd:'/pausa '+c}));
pausas.append(...bPausa,bVolta);
const grade=el('div','display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-top:10px');
for(const [id,ic,t,c] of [['venda','🛒','Lançar venda',''],['pix','💳','Mandar Pix ou site','/pix · /site · /pix site (escreve na própria conversa)'],['cliente','👤','Cliente','/guardado fulano · /frete fulano'],['cadastro','📝','Cadastrar',''],['divulga','📣','Divulgação','/divulga ok · /parceiros'],['oferta','🔥','Ofertas','/oferta'],['cobranca','💰','Cobrança','/cobranca · /cobrar'],['live','🔴','Live','/live hoje 20h'],['pokemon','🌿','Pokémon no grupo','/spawnpkm malori · /cacainfo'],['lembrete','💡','Lembretes do grupo','/pausa lembrete · /volta lembrete'],['adms','🎖️','Quem pode usar comandos','/adm ok nome · /adm tira nome · /adm lista']]){
 const b=el('button',BTN+'display:flex;flex-direction:column;align-items:center;gap:3px;padding:9px 4px');b.append(el('span','font-size:18px;line-height:1.1',ic),el('span','font-size:12px',t));b.dataset.ir=id;if(id==='venda'||id==='pix'||id==='pokemon'||id==='lembrete'||id==='adms')b.style.gridColumn='1/-1';if(c)b.dataset.cmd=c;b.onclick=()=>M.ir(id);grade.append(b);}
ini.append(agora,pausas,el('div',FRACO,'Pausar tudo: o que estiver no meio termina, nada novo começa.'),grade);
// os avisos da apostila também param sozinhos (WhatsApp pedindo login ou bloqueio)
const parou=id=>{const n=N();return !!n&&(n.parado(id)||(id==='avisos'&&!!W.__avisos&&!!W.__avisos.parado()));};
const chaves={};
for(const [grupo,its] of ITENS){ini.append(titulo(grupo));
 for(const [id,nome,exp] of its){
  const l=el('button',FONTE+'display:flex;align-items:center;gap:10px;width:100%;border:0;background:none;color:inherit;text-align:left;padding:7px 0;cursor:pointer');l.setAttribute('role','switch');l.setAttribute('aria-label',nome);l.dataset.parte=id;
  const t=el('span','flex:1;min-width:0'),e=el('span','display:block;'+FRACO,exp);t.append(el('span','display:block;font-size:14px',nome),e);
  const tr=el('span','position:relative;flex:none;width:38px;height:22px;border-radius:11px;transition:background .15s'),p=el('span','position:absolute;top:3px;width:16px;height:16px;border-radius:50%;background:#fff;transition:left .15s');tr.append(p);l.append(t,tr);
  l.onclick=()=>{const n=N();if(!n)return;if(parou(id)){n.voltarParte(id,'menu');if(id==='avisos'&&W.__avisos&&W.__avisos.parado())W.__avisos.voltar();}else n.pararParte(id,null,'menu');M.pinta();};
  chaves[id]={l,tr,p,e,exp};ini.append(l);}}
const txSt=el('div','display:none;white-space:pre-wrap;overflow-wrap:anywhere;font-size:12px;line-height:1.45;background:#202c33;border-radius:8px;padding:10px;margin-top:8px;user-select:text');
const verSt=botao('Ver status completo',()=>{const ab=txSt.style.display==='none';txSt.style.display=ab?'block':'none';verSt.textContent=ab?'Esconder status':'Ver status completo';M.pinta();lugar();},{cmd:'/status'});
ini.append(linha(verSt,botao('Todos os comandos',()=>M.ir('comandos'),{cmd:'/cmd'})),txSt);
// ================= o que falhou hoje (bolinha) =================
M.falhas=()=>{const f=[],l=L(),o=O();try{if(l&&l.mn)for(const x of l.mn.div())if(x.st==='falhou')f.push('divulgação: '+x.g);}catch(e){}
 try{if(o&&o.plano)for(const s of o.plano())if(s.st.pulado==='erro')f.push('oferta da '+s.id);}catch(e){}
 if(localStorage.malori_leilao_form_erro&&l&&l.mn&&l.mn.filaN())f.push('envio pra planilha');
 for(const k in TUDO.partes)if(TUDO.partes[k]!=='ok')f.push('parte '+k+' não carregou');return f;};
const assina=f=>new Date().toDateString()+'|'+f.slice().sort().join('|');
// ================= TELAS =================
const TELAS={};
const carregando=t=>{corpo.replaceChildren(el('div',FRACO+'padding:8px 0',t||'Carregando…'));lugar();};
// só desenha se a pessoa ainda está nessa tela e nesse pedido
const pedido=()=>{const id=M.pedido=(M.pedido||0)+1;return ()=>M.pedido===id;};
TELAS.divulga=['Divulgação de hoje',()=>{const l=L().mn,its=l.div(),EST={feito:['✅','postado'],liberado:['⏰','sai às'],previa:['⏳','esperando liberar'],falhou:['❌','falhou'],tirado:['➖','tirado hoje']};
 M.divSig=JSON.stringify(its);const c=el('div'),n=s=>its.filter(x=>x.st===s).length;
 c.append(bloco((its.length?`✅ ${n('feito')} de ${its.length} postados`+(n('falhou')?` · ❌ ${n('falhou')} falharam`:'')+(n('previa')?`\n⏳ ${n('previa')} esperando (liberam sozinhos 30 min depois da prévia)`:''):'Nada planejado pra hoje ainda.')+(N().parado('divulga')?'\n⏸️ A divulgação está desligada no menu.':'')));
 const fim=()=>M.ir('divulga',true);
 if(n('previa'))c.append(linha(botao('Liberar todos',async()=>{await M.faz('Liberando',async()=>l.divOkTudo(),{usaR:true});fim();},{cor:'verde',cmd:'/divulga ok'})));
 {const ng=l.parceiros().filter(x=>!x.nome).length;c.append(linha(botao(ng?`Grupos: ${ng} não encontrado${ng>1?'s':''}`:'Grupos: todos encontrados',()=>M.ir('grupos'),{cor:ng?'verm':'',cmd:'/parceiros'})));}
 for(const x of its){const d=el('div',CARD),nm=el('div','display:flex;justify-content:space-between;gap:8px');nm.append(el('strong','min-width:0',x.g),el('span','flex:none;color:#aebac1',x.ico+' '+x.tema));
  d.append(nm,el('div',FRACO+(x.st==='falhou'?'color:'+VERM:''),EST[x.st][0]+' '+EST[x.st][1]+(x.st==='feito'||x.st==='liberado'?' '+x.hora:x.st==='previa'?' · '+x.hora:'')+(x.motivo?': '+x.motivo:'')+(x.erros&&x.st!=='falhou'?` · ${x.erros} tentativa${x.erros>1?'s':''} sem sucesso`:'')));
  const ag=()=>{let p;try{if(N().parado('divulga'))throw 'A divulgação está desligada. Liga no começo do menu primeiro.';p=l.divPreve(x.g);}catch(e){return diz('⚠️ '+erroTxt(e),'erro');}
   confirma(d,`Postar ${p.nome} em ${x.g} agora?`+(p.avisos.length?'\n⚠️ '+p.avisos.join('; ')+'.':''),'Postar agora',async()=>{await M.faz('Postando em '+x.g,()=>l.divJa(x.g,p.tema),{usaR:true});fim();},p.texto);};
  const nc=x.g.replace(/[^\p{L}\p{N} ]/gu,'').trim().toLowerCase(),tira=()=>M.faz('Tirando',async()=>l.divTira(x.g),{usaR:true}).then(fim),ok=()=>M.faz('Liberando',async()=>l.divOk(x.g),{usaR:true}).then(fim);
  if(x.st==='previa')d.append(linha(botao('Liberar',ok,{cor:'verde',cmd:`/divulga ${nc} ok`}),botao('Postar agora',ag),botao('Tirar',tira,{cmd:`/divulga ${nc} cancelar`})));
  if(x.st==='liberado')d.append(linha(botao('Postar agora',ag),botao('Tirar',tira,{cmd:`/divulga ${nc} cancelar`})));
  if(x.st==='falhou')d.append(linha(botao('Tentar de novo agora',ag,{cor:'verde'}),botao('Escolher o grupo',()=>{M.alvo=x.g.replace(/ \((2º post|extra [^)]*)\)$/,'');M.ir('escolhe');})));
  if(x.st==='tirado')d.append(linha(botao('Pôr de volta',ok,{cmd:`/divulga ${nc} ok`})));
  c.append(d);}
 const fora=l.divSemPost();if(fora.length&&its.length)c.append(el('div',FRACO+'margin:4px 0 8px','Sem post hoje (dia ou horário do grupo): '+fora.join(', ')+'.'));
 const div=cmd=>()=>comando(cmd,()=>L().divCmdTick());
 c.append(titulo('Todos de uma vez'),linha(
  botao('Postar os que faltam',()=>confirma(c,'Postar em todos os parceiros que ainda não receberam hoje, 1 por minuto?','Postar em todos',()=>M.faz('Montando a fila',div('/divulga tudo agora')).then(fim)),{cmd:'/divulga tudo agora'}),
  botao('Refazer plano',()=>M.faz('Refazendo',div('/divulga refazer'),{quieto:true}).then(fim),{cmd:'/divulga refazer'}),
  botao('Cancelar hoje',()=>confirma(c,'Cancelar o resto da divulgação de hoje?','Cancelar',()=>M.faz('Cancelando',div('/divulga cancelar'),{quieto:true}).then(fim)),{cor:'verm',cmd:'/divulga cancelar'})));
 corpo.replaceChildren(c);}];
TELAS.grupos=['Grupos parceiros',()=>{const c=el('div'),ps=L().mn.parceiros().sort((a,b)=>!!a.nome-!!b.nome);
 c.append(el('div',FRACO+'margin-bottom:8px','Cada parceiro fica ligado ao grupo dele. Se o dono trocar o nome, eu continuo achando. Se aparecer ❌, escolhe o grupo uma vez.'));
 for(const p of ps){const d=el('div',CARD);d.append(el('strong','',(p.nome?'✅ ':'❌ ')+p.t),el('div',FRACO+(p.nome?'':'color:'+VERM),p.nome?'Grupo: '+p.nome+(p.antes?' (antes: '+p.antes+')':''):'Não encontrei esse grupo no seu WhatsApp'),linha(botao(p.nome?'Trocar grupo':'Escolher o grupo',()=>{M.alvo=p.t;M.ir('escolhe');},p.nome?{}:{cor:'verde'})));c.append(d);}
 corpo.replaceChildren(c);}];
TELAS.escolhe=['Escolher o grupo',()=>{const l=L().mn,t=M.alvo,gs=l.grupos(t),c=el('div'),ls=el('div'),[w,q]=entrada('Procurar pelo nome','text');c.append(bloco(`Qual é o grupo de "${t}" hoje?`),w,ls);
 const lista=()=>{const v=q.value.trim(),a=(v?gs.filter(g=>l.acha(g.nome,v)):gs).slice(0,40);ls.replaceChildren();if(!a.length)ls.append(el('div',FRACO,'Nenhum grupo com esse nome. Se você saiu dele, precisa entrar de novo.'));
  for(const g of a){const b=botao(g.nome+(g.de?' · já é de '+g.de:''),()=>confirma(d,`Ligar "${t}" ao grupo "${g.nome}"? A divulgação dele passa a sair aí.`,'É esse',async()=>{const r=await M.faz('Salvando',async()=>l.ligaGrupo(t,g.id),{solto:true,usaR:true});if(r)M.ir('grupos',true);}),{css:'width:100%;text-align:left;white-space:normal;overflow-wrap:anywhere;'}),d=el('div','margin-bottom:6px');b.disabled=!!g.de;if(g.de)b.style.opacity='.5';d.append(b);ls.append(d);}lugar();};
 q.addEventListener('input',lista);corpo.replaceChildren(c);lista();}];
TELAS.oferta=['Ofertas do grupo',()=>{const o=O();if(!o||!o.plano){corpo.replaceChildren(bloco('As ofertas não carregaram.'));return;}const c=el('div');
 c.append(bloco('Hoje:\n'+o.plano().map(x=>`${x.st.ok?'✅':x.st.pulado?'⏭️':x.st.erros?'⚠️':'⏳'} ${x.id}: ${x.st.ok?'postada '+x.st.ok:x.st.pulado?'pulada ('+x.st.pulado+')':hm(x.t)}${x.todos?' · com @todos':''}`).join('\n')+(N().parado('oferta')?'\n⏸️ As ofertas estão desligadas no menu.':'')));
 const area=el('div'),manda=todos=>()=>{if(N().parado('oferta'))return diz('⚠️ As ofertas estão desligadas. Liga no começo do menu primeiro.','erro');confirma(area,'Postar as ofertas no grupo da loja agora'+(todos?', marcando todo mundo':'')+'?','Postar agora',()=>M.faz('Postando as ofertas',()=>comando(todos?'/oferta todos':'/oferta agora',()=>O().cmdTick())).then(r=>{if(r&&M.tela==='oferta')M.ir('oferta',true);}));};
 c.append(linha(botao('Ver prévia',async()=>{const vale=pedido();const r=await M.faz('Montando a prévia',async()=>{const s=await o.selecao(o.slotAtual()),t=await o.texto(0,s);let f=null;try{f=await o.imagem(s);}catch(e){}return {t,f};},{solto:true,fala:false});if(!r||!vale())return;
   if(M.url)URL.revokeObjectURL(M.url);area.replaceChildren();if(r.r.f){const i=el('img','width:100%;border-radius:8px;display:block;margin-bottom:6px');i.alt='Imagem das ofertas';i.src=M.url=URL.createObjectURL(r.r.f);i.onload=lugar;area.append(i);}
   area.append(el('div',CARD+'white-space:pre-wrap;font-size:12px',semBot(r.r.t)));lugar();},{cor:'verde',cmd:'/oferta'}),
  botao('Postar',manda(false),{cmd:'/oferta agora'}),botao('Postar com @todos',manda(true),{cmd:'/oferta todos'})),area);corpo.replaceChildren(c);}];
// cobrança: usada na tela Cobrança e na ficha do cliente
const cobra=(onde,quem)=>async()=>{const l=L().mn;const r=await M.faz('Montando a mensagem',()=>l.cobPrevia(quem),{quieto:true,fala:(x,f)=>x?'':f.join('\n')||'Não consegui montar a cobrança.'});if(!r||!r.r)return;
 confirma(onde,`Mandar essa cobrança pra ${quem}? A chave Pix vai junto, em outra mensagem.`,'Mandar cobrança',()=>M.faz('Mandando pra '+quem,()=>l.cobManda(quem,r.r.ts)),r.r.texto);};
TELAS.cobranca=['Leilões em aberto',async()=>{const vale=pedido();carregando('Lendo a aba Leilões…');let ls;try{ls=await L().mn.cobAbertos();}catch(e){if(vale())corpo.replaceChildren(bloco('⚠️ Não consegui ler a planilha: '+erroTxt(e)));return;}if(!vale())return;
 const c=el('div');c.append(bloco(ls.length?`${ls.length} pessoa${ls.length>1?'s':''} devendo · ${rs(ls.reduce((s,x)=>s+x.total,0))}`:'Ninguém devendo na aba Leilões. ✅'));
 for(const x of ls){const d=el('div',CARD),nm=el('div','display:flex;justify-content:space-between;gap:8px');nm.append(el('strong','min-width:0',x.quem),el('strong','flex:none',rs(x.total)));d.append(nm,el('div',FRACO,x.cartas.join(' · ')),linha(botao('Ver cobrança',cobra(d,x.quem),{cmd:'/cobrar '+x.quem.replace(/^~\s*/,'')})));c.append(d);}
 corpo.replaceChildren(c);lugar();}];
const CAMPO=FONTE+'width:100%;box-sizing:border-box;border:1px solid #3b4a54;border-radius:8px;background:#202c33;color:#e9edef;font-size:14px;padding:8px;margin-top:2px;outline-color:'+VERDE+';';
const entrada=(rot,tipo,css)=>{const w=el('label','display:block;font-size:12px;color:#aebac1;margin-bottom:8px;min-width:0;'+(css||''),rot),i=el(tipo==='area'?'textarea':'input',CAMPO);if(tipo&&tipo!=='area')i.type=tipo;if(tipo==='area')i.rows=3;i.autocomplete='off';w.append(i);return [w,i];};
TELAS.live=['Live',()=>{const c=el('div'),lv=L().live();const d0=new Date(),iso=d0.getFullYear()+'-'+String(d0.getMonth()+1).padStart(2,'0')+'-'+String(d0.getDate()).padStart(2,'0');
 c.append(bloco(lv?'🔴 Live marcada: '+new Date(lv.ts).toLocaleDateString('pt-BR',{weekday:'long',day:'2-digit',month:'2-digit'})+' às '+hm(lv.ts):'Nenhuma live marcada.'));
 const [w1,dia]=entrada('Dia','date','flex:1'),[w2,h]=entrada('Hora','time','flex:1');dia.value=iso;dia.min=iso;h.value='20:00';const l=el('div','display:flex;gap:8px');l.append(w1,w2);
 const roda=(txt,cmd)=>M.faz(txt,()=>comando(cmd,()=>L().liveCmdTick()),{quieto:true}).then(()=>{if(M.tela==='live')M.ir('live',true);});
 c.append(l,linha(botao(lv?'Trocar pra esse horário':'Marcar live',()=>{const a=dia.value.split('-'),t=h.value.split(':');if(a.length!==3||t.length<2)return diz('⚠️ Escolhe o dia e a hora.','erro');roda('Marcando',`/live ${a[2]}/${a[1]}/${a[0]} ${+t[0]}h${t[1]}`);},{cor:'verde',cmd:'/live hoje 20h · /live 05/12 19h30'}),lv?botao('Desmarcar',()=>roda('Desmarcando','/live cancela'),{cor:'verm',cmd:'/live cancela'}):null),el('div',FRACO,'A divulgação da live sai nos parceiros de 1 a 2 horas antes.'));
 corpo.replaceChildren(c);}];
// v3.60: spawn de Pokémon no grupo da loja
TELAS.pokemon=['Pokémon no MALORI TCG',()=>{const k=W.__caca;if(!k||!k.loja){corpo.replaceChildren(bloco('A Caça Pokémon não carregou.'));return;}
 const c=el('div'),o=k.loja(),de=k.LOJA.DE,at=k.LOJA.ATE,muda=x=>{k.lojaMuda(x);diz('');M.ir('pokemon',true);},hoje=new Date().toDateString(),d=new Date(o.prox);
 const desl=N().parado('caca');if(desl)c.append(bloco('⏸️ A Caça Pokémon está desligada, então nada aparece em nenhum grupo.'),linha(botao('Ligar a Caça Pokémon',()=>{N().voltarParte('caca','menu');M.ir('pokemon',true);},{cor:'verde'})));
 const chave=(nome,exp,on,fn,id)=>{const l=el('button',FONTE+'display:flex;align-items:center;gap:10px;width:100%;border:0;background:none;color:inherit;text-align:left;padding:7px 0;cursor:pointer'),t=el('span','flex:1;min-width:0'),tr=el('span','position:relative;flex:none;width:38px;height:22px;border-radius:11px;background:'+(on?VERDE:'#54656f'));
  l.setAttribute('role','switch');l.setAttribute('aria-label',nome);l.setAttribute('aria-checked',String(on));l.dataset.spawn=id;t.append(el('span','display:block;font-size:14px',nome),el('span','display:block;'+FRACO,exp));tr.append(el('span','position:absolute;top:3px;width:16px;height:16px;border-radius:50%;background:#fff;left:'+(on?'19px':'3px')));l.append(t,tr);l.onclick=fn;return l;};
 c.append(chave('Meu spawn','Você solta na hora.',o.meu,()=>muda({meu:!o.meu}),'meu'));
 if(o.meu)c.append(chave('Meu spawn conta','Captura vale na Pokédex e no ranking.',o.conta,()=>muda({conta:!o.conta}),'conta'));
 if(o.meu)c.append(linha(botao('Soltar um agora',()=>confirma(c,'Soltar um Pokémon no MALORI TCG agora?','Soltar',()=>{const e=k.lojaSolta();if(e)return diz('⚠️ '+e,'erro');M.abrir(false);}),{cmd:'/spawnpkm malori · /spawnpkm malori pikachu shiny'})));
 c.append(chave('Automático',`Aparece sozinho, das ${de}h às ${at}h, com o PC ligado. Conta na Pokédex.`,o.auto,()=>muda({auto:!o.auto}),'auto'));
 const q=el('div','display:flex;align-items:center;gap:8px;margin:6px 0'),b=(t,x,r)=>{const e=botao(t,()=>muda({dia:o.dia+x}),{css:'flex:none;width:40px;font-size:16px'});e.setAttribute('aria-label',r);e.disabled=x<0?o.dia<=1:o.dia>=k.LOJA.MAX;if(e.disabled)e.style.opacity='.4';return e;};
 const nq=el('strong','min-width:26px;text-align:center;font-size:16px',String(o.dia));nq.dataset.dia='1';q.append(el('span','flex:1;font-size:14px','Quantos por dia'),b('−',-1,'Menos um por dia'),nq,b('+',1,'Mais um por dia'));c.append(q);
 if(o.auto)c.append(el('div',FRACO,`Hoje: ${o.hist.length} de ${o.dia}`+(desl?'':` · próximo ${d.toDateString()===hoje?'hoje':'amanhã'} por volta das ${hm(o.prox)}`)));
 if(o.auto){c.append(chave('Extra por movimento','Quando várias pessoas conversam ou jogam, aparece mais um de surpresa, a qualquer hora. Divulgação, link e as suas mensagens não contam.',o.mov,()=>muda({mov:!o.mov}),'mov'));
  if(o.mov){const l=el('div','display:flex;align-items:center;gap:8px;margin:6px 0'),bm=(t,x,r)=>{const e=botao(t,()=>muda({movdia:o.movdia+x}),{css:'flex:none;width:40px;font-size:16px'});e.setAttribute('aria-label',r);e.disabled=x<0?o.movdia<=1:o.movdia>=6;if(e.disabled)e.style.opacity='.4';return e;},nm=el('strong','min-width:26px;text-align:center;font-size:16px',String(o.movdia)),mv=k.movimento();nm.dataset.movdia='1';l.append(el('span','flex:1;font-size:14px','Máximo de extras por dia'),bm('−',-1,'Menos um extra por dia'),nm,bm('+',1,'Mais um extra por dia'));
   c.append(l,el('div',FRACO,`Hoje: ${mv.hist.length} de ${o.movdia}`+(mv.hist.length>=o.movdia?'':mv.sai?' · tem um chegando':` · movimento agora: ${mv.pts} de ${mv.meta}, com ${mv.gente} ${mv.gente===1?'pessoa':'pessoas'}`)));}}
 c.append(chave('Avisar o próximo',o.auto?'Quando captura ou foge, diz a faixa de horário do próximo.':'Quando captura ou foge, diz a faixa de horário do próximo. Só funciona com o Automático ligado.',o.aviso,()=>muda({aviso:!o.aviso}),'aviso'));
 if(o.aviso){const fx=k.FAIXAS,i=fx.indexOf(o.faixa),l=el('div','display:flex;align-items:center;gap:8px;margin:6px 0'),bf=(t,x,r)=>{const e=botao(t,()=>muda({faixa:fx[i+x]}),{css:'flex:none;width:40px;font-size:16px'});e.setAttribute('aria-label',r);e.disabled=!fx[i+x];if(e.disabled)e.style.opacity='.4';return e;},nf=el('strong','min-width:52px;text-align:center;font-size:16px',o.faixa+' min');nf.dataset.faixa='1';
  l.append(el('span','flex:1;font-size:14px','Tamanho da faixa'),bf('−',-1,'Faixa menor'),nf,bf('+',1,'Faixa maior'));c.append(l);}
 // v4.09: gerações liberadas
 {const l=el('div','display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:6px 0');k.GENS.forEach(([nome],i)=>{const g=i+1,on=o.gens.includes(g),e=botao(`${g}ª ${nome}`,()=>muda({gens:on?o.gens.filter(x=>x!==g):[...o.gens,g]}),{css:'font-size:13px;padding:6px 4px'+(on?'':';opacity:.45')});e.setAttribute('aria-pressed',String(on));e.dataset.gen=String(g);if(on&&o.gens.length===1)e.disabled=true;l.append(e);});
  c.append(el('div','font-size:14px;margin-top:8px','Gerações liberadas'),el('div',FRACO,`${k.liberados().length} Pokémon podem aparecer. Vale nos dois grupos, também pra evolução e prêmio. Ninguém perde o que já tem.`),l);}
 // v4.12: Pokédex online
 if(k.dexo){const st=k.dexo.status(),h=t=>new Date(t).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}),tx=st.ok?`No ar, atualizada às ${h(st.ok)}. O /dex manda o link de cada um.`+(st.erro?` Última tentativa falhou (${st.erro}), tento de novo sozinho.`:''):st.erro==='regras'?'O Firebase ainda não aceitou. Cola as regras lá, toca em Publicar e depois em Ligar.':st.erro?`Não consegui (${st.erro}). Tenta Ligar de novo.`:'Desligada. Copia as regras, cola no Firebase (aba Regras), publica e toca em Ligar.';
  c.append(el('div','font-size:14px;margin-top:8px','Pokédex online'),el('div',FRACO,tx),linha(botao('Copiar regras',async()=>{const r=k.dexo.regras();let ok=false;try{await navigator.clipboard.writeText(r);ok=true;}catch(e){}if(ok)return diz('Regras copiadas. Cola no Firebase no lugar das que estão lá e publica.');const a=el('textarea','width:100%;height:120px;font-size:12px');a.value=r;a.readOnly=true;c.append(a);a.select();diz('Copia o texto que apareceu no fim desta tela.');}),st.ok?botao('Abrir',()=>W.open(k.dexo.url,'_blank')):null,botao(st.ok?'Atualizar agora':'Ligar',async()=>{diz('Mandando pro Firebase…');const s=await k.dexo.manda();M.ir('pokemon');diz(s.ok&&!s.erro?'✅ Pokédex online no ar.':s.erro==='regras'?'⚠️ O Firebase não aceitou. Confere se colou as regras e publicou.':'⚠️ Não consegui: '+s.erro,s.ok&&!s.erro?undefined:'erro');},{cor:st.ok?undefined:'verde'})));}
 // v4.17: torneio
 if(k.torneio&&o.batalha){const T=k.torneio,t=T.ver(),tc=el('div',CARD+'margin-top:8px'),faz=(f,ok)=>async()=>{diz('Um instante…','espera');try{await f();M.ir('pokemon',true);diz(ok);}catch(e){diz('⚠️ '+erroTxt(e),'erro');}};tc.dataset.torneio='1';tc.append(el('div','font-weight:600;margin-bottom:4px','🏆 Torneio'));
  if(!t||t.st==='fim'){const [w,qd]=entrada('Quando começa (ex.: sábado, 15h)','text');qd.dataset.tor='qd';tc.append(el('div',FRACO,(t?'O último já acabou. ':'')+'8 vagas, prêmio pra 1º, 2º e 3º. As pessoas entram com /torneio.'),chave('Formato suíço',o.suico?'Ninguém é eliminado: 3 rodadas e final entre os 2 primeiros. Desligado, é mata-mata.':'Desligado: é mata-mata, quem perde sai. Ligado, todo mundo joga 3 rodadas.',o.suico,()=>muda({suico:!o.suico}),'suico'),w,linha(botao('Abrir e avisar o grupo',()=>{const q=qd.value.trim();confirma(tc,'Mandar esse aviso no MALORI TCG e abrir as inscrições?','Abrir',faz(()=>T.abre(q,true),'✅ Inscrições abertas e aviso mandado.'),T.texto(q));},{cor:'verde'}),botao('Abrir sem avisar',faz(()=>T.abre(qd.value.trim(),false),'✅ Inscrições abertas.'))));}
  else if(t.st==='insc'){tc.append(el('div',FRACO,`Inscrições abertas: ${t.p.length} de ${t.vagas}${t.qd?' · '+t.qd:''}`),el('div','font-size:14px;margin:4px 0',t.p.join(', ')||'Ninguém ainda.'));const b=botao('Sortear e começar',()=>confirma(tc,`Fechar as inscrições com ${t.p.length} pessoas, sortear e mandar a chave no MALORI TCG?`,'Sortear',faz(()=>T.comeca(),'✅ Sorteado, a chave saiu no grupo.')),{cor:'verde'});if(t.p.length<t.min){b.disabled=true;b.style.opacity='.45';tc.append(el('div',FRACO,`Pra começar precisa de pelo menos ${t.min}.`));}tc.append(linha(b,botao('Cancelar torneio',()=>confirma(tc,'Cancelar o torneio? O grupo não é avisado.','Cancelar',faz(()=>T.cancela(),'Torneio cancelado.')),{cor:'verm'})));}
  else{tc.append(el('div',FRACO,'Rolando. A luta sai quando um dos dois manda /torneio no grupo. Se alguém não aparecer, dá a vitória pro outro aqui.'));for(const l of t.lutas)tc.append(el('div','font-size:14px;margin-top:6px',`${l.f}: ${l.nx} x ${l.ny}`),linha(...[[l.x,l.nx],[l.y,l.ny]].map(([i,n])=>botao(l.y<0&&i<0?'Não jogou':l.y<0?'Dar o ponto':`${n} vence`,()=>confirma(tc,l.y<0?i<0?`${l.nx} fica sem o ponto desta rodada?`:`Dar o ponto pra ${l.nx}?`:`Dar a vitória pra ${n} e avisar no MALORI TCG?`,l.y<0?'Confirmar':'Dar a vitória',faz(()=>T.wo(l.k,i),'✅ Anotado e avisado.'))))));tc.append(linha(botao('Cancelar torneio',()=>confirma(tc,'Cancelar o torneio no meio? Ninguém ganha prêmio e o grupo não é avisado.','Cancelar',faz(()=>T.cancela(),'Torneio cancelado.')),{cor:'verm'})));}
  c.append(tc);}
 // v4.26: lendário da semana
 if(k.raid){const Z=k.raid,x=Z.ver(),rc=el('div',CARD+'margin-top:8px'),faz=(f,ok)=>async()=>{diz('Um instante…','espera');try{await f();M.ir('pokemon',true);diz(ok);}catch(e){diz('⚠️ '+erroTxt(e),'erro');}};rc.dataset.raid='1';rc.append(el('div','font-weight:600;margin-bottom:4px','🟣 Lendário da semana'));
  rc.append(chave('Aparecer toda semana',o.raid?`Toda semana: ${Z.DIAS[o.rdia]}, às ${o.rhora}h, no MALORI TCG, com o PC ligado.`:'Desligado. Você ainda pode soltar um na mão.',o.raid,()=>muda({raid:!o.raid}),'raid'));
  const aj=(rot,val,menos,mais,id)=>{const l=el('div','display:flex;align-items:center;gap:8px;margin:6px 0'),b=(t,v,r)=>{const e=botao(t,()=>muda(v||{}),{css:'flex:none;width:40px;font-size:16px'});e.setAttribute('aria-label',rot+': '+r);e.disabled=!v;if(!v)e.style.opacity='.4';return e;},n=el('strong','min-width:62px;text-align:center;font-size:15px',val);n.dataset[id]='1';l.append(el('span','flex:1;font-size:14px',rot),b('−',menos,'menos'),n,b('+',mais,'mais'));return l;};
  if(o.raid)rc.append(aj('Dia',Z.DIAS[o.rdia],{rdia:o.rdia-1},{rdia:o.rdia+1},'rdia'),aj('Hora',o.rhora+'h',o.rhora>9&&{rhora:o.rhora-1},o.rhora<22&&{rhora:o.rhora+1},'rhora'));
  rc.append(aj('Chance de cada um capturar',o.rch+'%',o.rch>10&&{rch:o.rch-5},o.rch<60&&{rch:o.rch+5},'rch'),el('div',FRACO,`Quem tira mais vida tem até ${Z.cfg.MAIS}% a mais. Se ninguém conseguir, sorteio um dos que lutaram. A força se ajusta sozinha: se ele cai, o próximo vem mais forte; se foge, vem mais fraco.`));
  if(x)rc.append(el('div','font-size:14px;margin:6px 0',`${x.nome} está no grupo: começa às ${Z.hora(x.ini)} e foge às ${Z.hora(x.ate)}. Entraram ${x.p.length}${x.p.length?': '+x.p.join(', '):''}.`),linha(botao('Abrir',()=>W.open(x.link,'_blank')),botao('Cancelar',()=>confirma(rc,'Cancelar essa luta? Ninguém captura e o grupo não é avisado.','Cancelar luta',faz(()=>Z.cancela(),'Cancelado.')),{cor:'verm'})));
  else rc.append(linha(botao('Soltar um agora',()=>confirma(rc,`Mandar um lendário sorteado no MALORI TCG agora? A luta começa em ${Z.cfg.SALA} minutos e dura até ${Z.cfg.LUTA}.`,'Soltar',()=>{M.abrir(false);Z.solta().then(n=>'🟣 '+n+' apareceu no MALORI TCG. A luta começa em '+Z.cfg.SALA+' minutos.',e=>'⚠️ O lendário não saiu: '+erroTxt(e)).then(t=>N().pvMod('🤖 '+t));}),{cor:'verde'})));c.append(rc);}
 // v3.91: quanto tempo ele fica antes de fugir
 const tp=(rot,campo)=>{const l=el('div','display:flex;align-items:center;gap:8px;margin:6px 0'),v=o[campo],bt=(t,x,r)=>{const e=botao(t,()=>muda({[campo]:v+x}),{css:'flex:none;width:40px;font-size:16px'});e.setAttribute('aria-label',r);e.disabled=v+x<1||v+x>k.FICA;if(e.disabled)e.style.opacity='.4';return e;},n=el('strong','min-width:52px;text-align:center;font-size:16px',v+' min');n.dataset[campo]='1';l.append(el('span','flex:1;font-size:14px',rot),bt('−',-1,rot+': menos'),n,bt('+',1,rot+': mais'));return l;};
 c.append(el('div','font-size:14px;margin-top:8px','Tempo até fugir'),el('div',FRACO,o.fmin===o.fmax?`Sempre ${o.fmin} min, nos dois grupos.`:`Sorteado entre ${o.fmin} e ${o.fmax} min, nos dois grupos. Vale pro próximo.`),tp('Mínimo','fmin'),tp('Máximo','fmax'));
 c.append(chave('Sorteio entre quem acerta junto','Se o primeiro acerta nos 30 segundos iniciais, quem acertar até 5 segundos depois concorre com ele. Desligado, leva o primeiro. Você concorre igual a todo mundo, menos quando escolhe o Pokémon pelo nome.',o.sorteio,()=>muda({sorteio:!o.sorteio}),'sorteio'));
 c.append(chave('Dica no meio do tempo','Só sai se alguém tentou e errou. Vale nos dois grupos.',o.dica,()=>muda({dica:!o.dica}),'dica'));
 c.append(chave('Pokémon por compra','No MALORI TCG: quem compra e paga ganha um. O grupo só vê quem ganhou e qual. Comum e 2 doces; a partir de R$ 100 incomum e 5, R$ 300 raro e 10, R$ 1.000 lendário e 20.',o.compra,()=>muda({compra:!o.compra}),'compra'),chave('Campeão da semana','Pódio no MALORI TCG na segunda e um raro pro 1º. Soma os dois grupos. Você não entra.',o.campeao,()=>muda({campeao:!o.campeao}),'campeao'));
 c.append(chave('Batalha e ginásio',o.batalha?'Ligado pra todo mundo: /batalhar respondendo alguém, /ginasio e /topbatalha. O resultado vale no grupo ou no privado da loja.':'Desligado pra todo mundo. Só você consegue mandar /batalhar, pra testar com alguém.',o.batalha,()=>muda({batalha:!o.batalha}),'batalha'));
 if(o.batalha){const l=el('div','display:flex;align-items:center;gap:8px;margin:6px 0'),l2=el('div','display:flex;align-items:center;gap:8px;margin:6px 0'),n2=el('strong','min-width:26px;text-align:center;font-size:16px',String(o.bdia)),bs=(t,x,r,c='simul',mx=5)=>{const e=botao(t,()=>muda({[c]:o[c]+x}),{css:'flex:none;width:40px;font-size:16px'});e.setAttribute('aria-label',r);e.disabled=o[c]+x<1||o[c]+x>mx;if(e.disabled)e.style.opacity='.4';return e;},n=el('strong','min-width:26px;text-align:center;font-size:16px',String(o.simul));n.dataset.simul='1';
  l.append(el('span','flex:1;font-size:14px','Batalhas ao mesmo tempo no grupo'),bs('−',-1,'Menos uma batalha por vez'),n,bs('+',1,'Mais uma batalha por vez'));n2.dataset.bdia='1';l2.append(el('span','flex:1;font-size:14px','Desafios por pessoa por dia'),bs('−',-1,'Menos um desafio por dia','bdia',10),n2,bs('+',1,'Mais um desafio por dia','bdia',10));c.append(l,l2,el('div',FRACO,'Conta quem chamou, não quem foi chamado. Cada pessoa fica em um desafio por vez. Você não tem limite.'));}
 const vp=el('div');c.append(linha(botao('Ver prévia do pódio',async()=>{vp.replaceChildren(bloco('Montando a arte…'));lugar();try{const p=await k.previaPodio(),i=el('img','display:block;width:100%;border-radius:8px;margin:6px 0');i.alt='Prévia do pódio';i.onload=()=>{URL.revokeObjectURL(i.src);lugar();};i.src=URL.createObjectURL(p.img);vp.replaceChildren(i,el('div',FRACO,'Só prévia, nada foi mandado.'+(p.foto?'':' Não achei a foto de perfil: a pessoa não tem, deixou privada ou o WhatsApp não liberou.')));}catch(e){vp.replaceChildren(bloco('⚠️ '+erroTxt(e)));}lugar();})),vp);
 // v3.66: dar um Pokémon pra alguém
 const pr=el('div',CARD+'margin-top:8px'),[w1,quem]=entrada('Pra quem (nome ou 4 últimos números)','text'),[w2,pk]=entrada('Pokémon (vazio = sorteia; pode pôr shiny)','text');quem.dataset.dar='quem';pk.dataset.dar='pk';
 let vale=false;const cv=chave('Conta pro ranking','Soma os pontos da raridade.',false,()=>{vale=!vale;cv.setAttribute('aria-checked',String(vale));const tr=cv.lastChild;tr.style.background=vale?VERDE:'#54656f';tr.firstChild.style.left=vale?'19px':'3px';pr.querySelectorAll('[data-confirma]').forEach(x=>x.remove());},'vale');
 pr.append(el('div','font-weight:600;margin-bottom:6px','🎁 Dar um Pokémon'),w1,w2,cv,linha(botao('Dar',()=>{let p;try{p=k.prepararPresente({quem:quem.value.trim(),pk:pk.value,conta:vale});}catch(e){return diz('⚠️ '+String(e),'erro');}
  confirma(pr,`Dar ${p.oque} pra ${p.nome}?\nO aviso sai no ${p.grupo}${p.conta?' e conta pro ranking':', sem contar pro ranking'}.`,'Dar',()=>{M.abrir(false);p.vai().catch(e=>'⚠️ '+String(e)).then(r=>N().pvMod('🤖 '+r));});},{cor:'verde',cmd:'/darpkm charizard pra ricardo'})));c.append(pr);
 // v4.28: doce do dia e Pokémon de começo
 {const q=k.checkin(),dc=el('div',CARD+'margin-top:8px'),vz=el('div','white-space:pre-wrap;font-size:13px;margin-top:6px');dc.dataset.checkin='1';vz.hidden=true;const b=botao('Ver quem pegou',()=>{vz.hidden=!vz.hidden;vz.textContent=k.checkin().txt.replace(/\*/g,'');b.firstChild.textContent=vz.hidden?'Ver quem pegou':'Fechar';lugar();});dc.append(el('div','font-weight:600','🍬 Doce do dia'),el('div',FRACO,q.n?`Hoje ${q.n} ${q.n===1?'pessoa pegou':'pessoas pegaram'}.`:'Ninguém pegou hoje ainda.'),linha(b),vz);c.append(dc);}
 c.append(chave('Pokémon de começo',o.comeco?'Cada pessoa escolhe um: Pidgey, Caterpie, Weedle ou Mankey (/comecar ou na página). Quem põe a Pokédex na tela do celular escolhe também um inicial de Kanto.':'Desligado. Liga sozinho quando você começar do zero.',o.comeco,()=>muda({comeco:!o.comeco}),'comeco'));
 c.append(chave('Ovos',o.ovo?'À venda na lojinha da Pokédex, com doces.':'Fora da lojinha, do /cmd e do /explica. Quem já tem ovo ainda pode chocar.',o.ovo,()=>muda({ovo:!o.ovo}),'ovo'));
 c.append(chave('Vitrine do dia',o.vit?'4 Pokémon por dia à venda na lojinha da Pokédex, com doces.':'Escondida da lojinha e do /explica. Não muda o Pokémon por compra.',o.vit,()=>muda({vit:!o.vit}),'vit'));
 // v3.91: começar do zero
 const zc=el('div',CARD+'margin-top:8px'),rz=k.resumoZerar(),ja=k.zerado(),avisa=()=>N().leilaoRodando()?Promise.reject('Tem leilão rodando no grupo. Manda o aviso depois.'):k.avisaInicio();zc.dataset.zerar='1';
 zc.append(el('div','font-weight:600;margin-bottom:4px','🧹 Começar do zero'),el('div',FRACO,`Zera Pokédex, doces, nomes e ranking de todo mundo, nos dois grupos. Hoje: ${rz.n} Pokémon de ${rz.j} ${rz.j===1?'pessoa':'pessoas'}.`));
 zc.append(linha(botao('Zerar e avisar o grupo',()=>confirma(zc,'Zerar tudo e mandar esse aviso no MALORI TCG?','Zerar e avisar',async()=>{let n;try{n=k.zerarTudo();}catch(e){return diz('⚠️ '+erroTxt(e),'erro');}M.ir('pokemon',true);diz('Zerado. Mandando o aviso…','espera');
   try{await avisa();diz(`✅ Zerado (${n} Pokémon na cópia) e aviso mandado no MALORI TCG.`);}catch(e){diz('⚠️ Zerado, mas o aviso não saiu: '+erroTxt(e)+' Usa "Só o aviso".','erro');}},k.textoInicio(true)),{cor:'verm'}),
  botao('Só zerar',()=>confirma(zc,'Zerar tudo sem avisar ninguém?','Só zerar',()=>{try{const n=k.zerarTudo();M.ir('pokemon',true);diz(`✅ Zerado. ${n} Pokémon na cópia.`);}catch(e){diz('⚠️ '+erroTxt(e),'erro');}}),{cmd:'/resetdex todos'}),
  botao('Só o aviso',()=>confirma(zc,'Mandar esse aviso no MALORI TCG?','Mandar',()=>avisa().then(()=>diz('✅ Aviso mandado no MALORI TCG.'),e=>diz('⚠️ '+erroTxt(e),'erro')),k.textoInicio()))));
 if(ja)zc.append(linha(botao('Desfazer o zerar',()=>confirma(zc,`Trazer de volta ${ja.n} Pokémon zerados em ${new Date(ja.ts).toLocaleString('pt-BR').slice(0,17)}? O que capturaram depois continua. A planilha não volta sozinha.`,'Desfazer',()=>{try{const n=k.desfazZerar();M.ir('pokemon',true);diz(`✅ ${n} Pokémon de volta.`);}catch(e){diz('⚠️ '+erroTxt(e),'erro');}}))));
 c.append(zc);
 corpo.replaceChildren(c);}];
// v3.94: lembretes do grupo
TELAS.lembrete=['Lembretes do grupo',()=>{const l=W.__lembrete;if(!l){corpo.replaceChildren(bloco('Os lembretes não carregaram.'));return;}
 const c=el('div'),o=l.estado(),off=N().parado('lembrete');
 if(off)c.append(bloco('⏸️ Os lembretes estão desligados.'),linha(botao('Ligar',()=>{N().voltarParte('lembrete','menu');M.ir('lembrete',true);},{cor:'verde'})));
 else c.append(bloco(`Próximo: ${l.NOME[o.qual]}\n${l.quando(o.prox)}`+(o.ult?`\nÚltimo: ${l.NOME[o.ultQual]}, ${new Date(o.ult).toLocaleString('pt-BR').slice(0,17)}`:'')));
 const q=el('div','display:flex;align-items:center;gap:8px;margin:6px 0'),b=(t,x,r)=>{const e=botao(t,()=>{l.cada(o.cada+x);diz('');M.ir('lembrete',true);},{css:'flex:none;width:40px;font-size:16px'});e.setAttribute('aria-label',r);e.disabled=o.cada+x<1||o.cada+x>l.MAX;if(e.disabled)e.style.opacity='.4';return e;},n=el('strong','min-width:52px;text-align:center;font-size:16px',o.cada+(o.cada===1?' dia':' dias'));n.dataset.cada='1';
 q.append(el('span','flex:1;font-size:14px','Um a cada'),b('−',-1,'Mais seguido'),n,b('+',1,'Mais espaçado'));c.append(q,el('div',FRACO+'margin-bottom:8px','Alterna os dois assuntos, em horário sorteado entre 11h e 18h. Não sai com leilão rodando nem com Pokémon na tela. Sem marcar ninguém.'));
 for(const k of ['dex','site']){const d=el('div',CARD),t=l.texto(k);d.dataset.lembrete=k;d.append(el('div','font-weight:600;margin-bottom:4px',l.NOME[k]),el('div','white-space:pre-wrap;font-size:12px',t));
  d.append(linha(botao('Mandar agora',()=>confirma(d,'Mandar esse lembrete no MALORI TCG agora?','Mandar',async()=>{diz('Mandando…','espera');try{await l.manda(k);M.ir('lembrete',true);diz('✅ Mandado no MALORI TCG.');}catch(e){diz('⚠️ '+erroTxt(e),'erro');}}))));c.append(d);}
 corpo.replaceChildren(c);}];
// v3.86: quem mais pode usar /rocket, /jenny e /lacrado no grupo, uma chavinha por comando
TELAS.adms=['Quem pode usar comandos',()=>{const G=W.__guarda;if(!G||!G.pessoas){corpo.replaceChildren(bloco('A moderação do grupo não carregou.'));return;}
 const EXP={rocket:'Apaga os anúncios da pessoa e remove do grupo.',jenny:'Apaga o anúncio de lacrado e adverte. Remover (/jenny fora) só com o /rocket ligado.',lacrado:'Libera ou tira quem pode postar lacrado.'},c=el('div'),a=G.adms(),ps=G.pessoas(),nome=k=>(ps.find(p=>p.k===k)||a[k]||{}).nome||'Sem nome';
 c.append(el('div',FRACO+'margin-bottom:8px',`No MALORI TCG, a pessoa responde a mensagem de alguém com o comando. Nunca remove adm, no máximo ${G.MAXDIA} por dia, e você recebe no seu chat tudo que ela fizer.`));
 for(const k of Object.keys(a)){const d=el('div',CARD);d.dataset.adm=k;d.append(el('strong','',nome(k)),el('div',FRACO,'final '+k.slice(-4)+(ps.length&&!ps.some(p=>p.k===k)?' · não está no grupo':'')));
  for(const x of G.ACMD){const on=a[k].cmds.includes(x),l=el('button',FONTE+'display:flex;align-items:center;gap:10px;width:100%;border:0;background:none;color:inherit;text-align:left;padding:7px 0;cursor:pointer'),t=el('span','flex:1;min-width:0'),tr=el('span','position:relative;flex:none;width:38px;height:22px;border-radius:11px;background:'+(on?VERDE:'#54656f'));
   l.setAttribute('role','switch');l.setAttribute('aria-label',nome(k)+': /'+x);l.setAttribute('aria-checked',String(on));l.dataset.cmdAdm=x;t.append(el('span','display:block;font-size:14px','/'+x),el('span','display:block;'+FRACO,EXP[x]));tr.append(el('span','position:absolute;top:3px;width:16px;height:16px;border-radius:50%;background:#fff;left:'+(on?'19px':'3px')));l.append(t,tr);
   // desligar o último não tira a pessoa da tela sem querer: pra isso tem o botão
   l.onclick=()=>{const v=(G.adms()[k]||{cmds:[]}).cmds,n=on?v.filter(y=>y!==x):[...v,x];if(!n.length)return diz('É o único comando dessa pessoa. Pra tirar, usa "Tirar da lista".','erro');G.admPoe(k,nome(k),n);diz(on?'':'Vou avisar '+nome(k)+' no privado em alguns segundos.');M.ir('adms',true);G.admAvisaJa(k,8000);};d.append(l);}
  d.append(linha(botao('Avisar no privado',()=>confirma(d,`Mandar pra ${nome(k)} no privado o que pode fazer?`,'Mandar',async()=>{diz('Mandando…','espera');const t=await G.admAvisaJa(k,0,true);diz(t.replace(/\*/g,''),/^⚠️/.test(t)?'erro':'');}),{cmd:'/adm avisa nome'}),botao('Tirar da lista',()=>{G.admPoe(k,'',[]);diz('Pronto, não pode mais usar comandos.');M.ir('adms',true);},{cor:'verm'})));c.append(d);}
 if(!Object.keys(a).length)c.append(bloco('Só você, por enquanto.'));
 const ls=el('div'),[w,q]=entrada('Liberar alguém (nome ou final do número)','text'),limpa=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');q.dataset.adm='busca';c.append(w,ls);
 const lista=()=>{const v=limpa(q.value.trim());ls.replaceChildren();if(v.length>=2){const its=ps.filter(p=>!a[p.k]&&(limpa(p.nome).includes(v)||(/^\d{4,}$/.test(v)&&p.k.endsWith(v)))).slice(0,12);if(!its.length)ls.append(el('div',FRACO,'Não achei no grupo.'));
   for(const p of its){const d=el('div','margin-bottom:6px');d.append(botao(`${p.nome} · final ${p.k.slice(-4)}`,()=>confirma(d,`Liberar o /rocket pra ${p.nome} (final ${p.k.slice(-4)})? Essa pessoa vai poder remover gente do MALORI TCG e recebe no privado um aviso com o que pode fazer.`,'Liberar',()=>{G.admPoe(p.k,p.nome,['rocket']);M.ir('adms',true);diz(p.nome+' já pode usar o /rocket. Mandando o aviso no privado…','espera');G.admAvisaJa(p.k,0).then(t=>{if(t)diz(t.replace(/\*/g,''),/^⚠️/.test(t)?'erro':'');});}),{css:'width:100%;text-align:left;white-space:normal;overflow-wrap:anywhere;'}));ls.append(d);}}lugar();};
 q.addEventListener('input',lista);corpo.replaceChildren(c);}];
TELAS.comandos=['Comandos do chat',()=>{corpo.replaceChildren(el('div','white-space:pre-wrap;overflow-wrap:anywhere;font-size:12px;line-height:1.5;user-select:text',N().textoCmds().replace(/[*_]/g,'').replace(/^🤖 Comandos dos scripts\s*/,'')));}];
// ================= CLIENTE =================
// quem está na conversa aberta: {id, titulo, tel, nome} ou null (grupo, seu chat, nada aberto)
M.conversa=()=>{try{const n=N(),c=n&&n.ativo();if(!c||!c.id||/@(g\.us|newsletter|broadcast)$/.test(c.id._serialized||''))return null;const s=n.selfChat();if(s&&s.id._serialized===c.id._serialized)return null;
 const k=c.contact||{},tel=n.telDe(c)||n.telTopo();
 const salvo=(k.isAddressBookContact||k.isMyContact)&&k.name?String(k.name).trim():'';return {id:c.id._serialized,titulo:String(c.formattedTitle||'').trim(),tel,salvo,nome:salvo||String(k.pushname||k.notifyName||k.verifiedName||'').trim(),chat:c};}catch(e){return null;}};
const fone=t=>{let d=so(t);if(d.startsWith('55')&&d.length>=12)d=d.slice(2);return d.length>=10&&d.length<=11?`(${d.slice(0,2)}) ${d.slice(2,-4)}-${d.slice(-4)}`:t?'+'+so(t):'';};
TELAS.cliente=['Cliente',async()=>{const vale=pedido(),cv=M.conversa();M.cvId=cv?cv.id:'';
 if(!cv){corpo.replaceChildren(bloco('Abre a conversa de um cliente no WhatsApp que a ficha dele aparece aqui.'),linha(botao('Cadastrar cliente',()=>{M.novo={};M.ir('cadastro');})));return;}
 carregando('Procurando '+(cv.titulo||'o cliente')+' na planilha…');const l=L().mn;let cs;try{cs=await l.clientes();}catch(e){if(vale())corpo.replaceChildren(bloco('⚠️ Não consegui ler a planilha: '+erroTxt(e)));return;}if(!vale())return;
 let ach=cv.tel?l.achaTel(cs,cv.tel):[];if(!ach.length)ach=l.achaNome(cs,cv.titulo).filter(x=>!so(x.zap));const cl=ach[0],c=el('div');
 if(!cl){const mandou=Object.entries(jg('malori_menu_cad',{})).find(([,x])=>cv.tel&&W.__auto&&x.k===W.__auto.key(cv.tel));
  c.append(bloco(`${cv.titulo||fone(cv.tel)}${cv.tel&&cv.titulo!==fone(cv.tel)?'\n'+fone(cv.tel):''}\n\n`+(mandou?'⏳ Cadastro mandado às '+hm(mandou[1].ts)+'. Aparece aqui quando entrar na planilha.':'Não está na aba Clientes.')));
  if(!mandou)c.append(linha(botao('Cadastrar esse cliente',()=>{M.novo={conversa:cv};M.ir('cadastro');},{cor:'verde'})));corpo.replaceChildren(c);lugar();return;}
 const fal=l.falta(cl),cab=el('div',CARD);cab.append(el('strong','font-size:15px',cl.apelido),el('div',FRACO,[cl.nome,fone(cl.zap)].filter(Boolean).join(' · ')||'sem telefone na planilha'),el('div',FRACO,fal.length?'⚠️ Falta no cadastro: '+fal.join(', '):'✅ Cadastro completo'+(cl.cid?' · '+cl.cid:'')));
 if(fal.length)cab.append(linha(botao('Completar cadastro',()=>{M.novo={velho:cl,conversa:cv};M.ir('cadastro');})));
 // v4.12: já é cliente, mas a conversa ainda aparece só com o número
 if(cv&&!cv.salvo&&cv.tel)cab.append(linha(botao('Salvar nos contatos',async()=>{const r=await M.faz('Salvando o contato',async()=>{const x=await W.__hidetag.salvarContato(cv.tel,cl.apelido);return x==='salvo'?'✅ '+cl.apelido+' salvo nos contatos do WhatsApp.':'Contato: '+x+'.';},{solto:true,usaR:true});if(r&&vale())M.ir('cliente');})));
 const gu=el('div',CARD+'white-space:pre-line','🛍️ Vendo o que está guardado…'),co=el('div',CARD+'white-space:pre-line','💰 Vendo os leilões…'),area=el('div');
 const nz=!so(cl.zap);
 c.append(cab,linha(botao('🛒 Lançar venda',()=>{if(!M.vd||M.vd.cli!==cl.apelido)M.vd={...VD0(),cli:cl.apelido};M.ir('venda');},{cor:'verde'})),gu,co,linha(botao('Cotar frete',async()=>{const r=await M.faz('Cotando o frete',()=>l.fretePrevia(cl),{quieto:true,fala:false});if(r&&vale())confirma(area,r.r.resumo+`\n\nMandar pra ${cl.apelido}?`,'Mandar pro cliente',()=>M.faz('Mandando pra '+cl.apelido,()=>l.freteManda(cl,r.r.ts)),r.r.texto);},{cmd:'/frete '+cl.apelido}),
  botao('Mandar o que está guardado',async()=>{const r=await M.faz('Montando a lista',()=>l.guardPrevia(cl),{solto:true,fala:false});if(r&&vale())confirma(area,nz?'Sem WhatsApp na planilha: completa o cadastro pra poder mandar.':`Mandar essa lista pra ${cl.apelido}?`,'Mandar pro cliente',()=>M.faz('Mandando pra '+cl.apelido,()=>l.guardManda(cl,r.r),{usaR:true}),r.r.txt);},{cmd:'/guardado '+cl.apelido}),
  botao('Pedir avaliação',()=>confirma(area,nz?'Sem WhatsApp na planilha: completa o cadastro pra poder mandar.':`Pedir avaliação pra ${cl.apelido}?`,'Mandar pro cliente',()=>M.faz('Mandando pra '+cl.apelido,()=>l.avalManda(cl),{usaR:true}),l.avalPrevia(cl)),{cmd:'/avaliar '+cl.apelido})),
  area,el('div',FRACO,'Etiqueta, pelo chat: /etiqueta '+cl.apelido));corpo.replaceChildren(c);lugar();
 const veGu=()=>{gu.textContent='🛍️ Vendo o que está guardado…';l.guardado(cl).then(g=>{gu.textContent=g.itens.length?'🛍️ Guardado:\n'+g.itens.map(x=>'• '+x).join('\n')+(g.total>0?'\nTotal: '+rs(g.total):'')+(g.falta>0.004?'\n❗ Falta pagar: '+rs(g.falta):g.total>0?'\n✅ Tudo pago':'')+(g.reservado>0?'\nReservado, falta pagar: '+rs(g.reservado):''):'🛍️ Nada guardado.';},e=>{gu.replaceChildren(el('div','','⚠️ Não consegui ler o que está guardado: '+erroTxt(e)),linha(botao('Tentar de novo',veGu)));}).then(()=>{if(vale())lugar();});};veGu();
 l.cobAbertos().then(ls=>{const nn=t=>N().norm(t).replace(/~/g,'').trim(),m=ls.filter(x=>nn(x.quem)===nn(cl.apelido));if(!m.length){co.textContent='💰 Nenhum leilão em aberto.';return;}co.replaceChildren(el('div','',`💰 Leilões em aberto: ${rs(m[0].total)}\n`+m[0].cartas.map(x=>'• '+x).join('\n')),linha(botao('Ver cobrança',cobra(co,m[0].quem),{cmd:'/cobrar '+cl.apelido})));},e=>{co.textContent='⚠️ Não consegui ler os leilões: '+erroTxt(e);}).then(()=>{if(vale())lugar();});}];
// ================= PIX E SITE =================
// vale pra conversa aberta, inclusive grupo
M.aberta=()=>{try{const c=N().ativo();if(!c||!c.id||/@(newsletter|broadcast)$/.test(c.id._serialized||''))return null;return {id:c.id._serialized,titulo:String(c.formattedTitle||c.name||'').trim(),grupo:/@g\.us$/.test(c.id._serialized||''),chat:c};}catch(e){return null;}};
TELAS.pix=['Mandar Pix ou site',()=>{const p=W.__pixSite,a=M.aberta(),c=el('div');M.pxId=a?a.id:'';
 if(!p)c.append(bloco('Essa parte não carregou.'));
 else if(!a)c.append(bloco('Abre a conversa ou o grupo no WhatsApp que os botões aparecem aqui.'));
 else{const onde=(a.grupo?'no grupo ':'pra ')+(a.titulo||'essa conversa'),b=(t,tipo,cmd)=>botao(t,()=>confirma(c,`Mandar ${p.NOME[tipo]} ${onde}?`,'Mandar',()=>M.faz('Mandando '+onde,()=>p.mandar(a.chat,tipo),{solto:true,fala:r=>r?`✅ Mandei ${p.NOME[tipo]} ${onde}.`:''}),p.msgs(tipo).join('\n\n')),{cmd});
  c.append(bloco((a.grupo?'👥 ':'👤 ')+(a.titulo||'Conversa aberta')),linha(b('Chave Pix','pix','/pix'),b('Site','site','/site'),b('Os dois','pixsite','/pix site')));}
 c.append(el('div',FRACO,'No celular: escreve /pix, /site ou /pix site dentro da conversa.'));corpo.replaceChildren(c);lugar();}];
// ================= CADASTRO =================
TELAS.cadastro=['Cadastrar cliente',()=>{const l=L().mn,nv=M.novo||{conversa:M.conversa()};M.novo=null;const cv=nv.conversa||null,ve=nv.velho||null,c=el('div'),I={},W_={},ab=M.conversa(),avisa=el('div');
 const cad=M.cad={velho:!!ve,id:cv?cv.id:ab?ab.id:'',mexeu:false,avisa};c.addEventListener('input',()=>{cad.mexeu=true;});
 if(ve)nomeTela.textContent='Completar cadastro';
 c.append(bloco(ve?`${ve.apelido}: preenche só o que falta. O que já está na planilha não muda.`:cv?'Dados da conversa com '+(cv.titulo||fone(cv.tel))+'. Confere antes de salvar.':'Cliente novo. Abre a conversa dele no WhatsApp que eu puxo o nome e o telefone.'+(()=>{try{const n=N(),h=n.header().split('\n')[0];return h&&!n.ativo()?'\n⚠️ Vi "'+h.slice(0,40)+'" aberto, mas não reconheci. Me manda um print disso.':'';}catch(e){return '';}})()),avisa);
 if(cv&&!cv.tel&&!ve)c.append(bloco('⚠️ O WhatsApp não mostrou o telefone dessa conversa. Preenche ele na mão.'));
 const [wc,cola]=entrada('Cola aqui a mensagem com os dados que eu preencho','area');
 const preenche=(texto,vazio)=>{const {g,avisos}=l.lerDados(texto),m={nome:g.nome,cpf:g.cpf,cep:g.cep,rua:g.rua,num:g.num,compl:g.compl,bairro:g.bairro,cid:g.cid,uf:g.uf,zap:g.zap&&!ve?fone(g.zap):''};let n=0;for(const k in m)if(m[k]&&I[k]&&!I[k].disabled){I[k].value=m[k];n++;cad.mexeu=true;}
  if(!n)return diz(vazio,'erro');diz(`Preenchi ${n} campo${n>1?'s':''}. Confere antes de salvar.`+(avisos.length?'\n⚠️ '+avisos.join('; '):''));sugere();if(g.cep)buscaCep();};
 c.append(wc,linha(botao('Preencher com o texto',()=>preenche(cola.value,'Não achei nome, CPF, CEP nem endereço nesse texto.')),
  cv&&cv.chat&&cv.chat.msgs?botao('Ler da conversa',()=>{const RX=W.__auto&&W.__auto.RX_DADOS,ms=cv.chat.msgs.getModelsArray().filter(m=>m.id&&!m.id.fromMe&&m.type==='chat'&&m.body&&m.t*1000>Date.now()-30*864e5).slice(-40),i=ms.map(m=>!!(RX&&RX.test(m.body))).lastIndexOf(true);
   if(i<0)return diz('Não achei mensagem com dados nessa conversa. Rola a conversa pra cima pra carregar as antigas ou cola o texto.','erro');const base=ms[i].t;cola.value=ms.filter(m=>Math.abs(m.t-base)<=600).map(m=>m.body).join('\n');preenche(cola.value,'Achei uma mensagem, mas não entendi os dados. Confere o texto.');}):null));
 const add=(k,rot,css,tipo)=>{const [w,i]=entrada(rot,tipo||'text',css);I[k]=i;W_[k]=w;i.dataset.campo=k;return w;},lado=(...ws)=>{const d=el('div','display:flex;gap:8px');d.append(...ws);return d;};
 if(!ve)c.append(add('apelido','Como salvar (nome + 4 últimos números)'));
 c.append(add('zap','WhatsApp com DDD'),add('nome','Nome completo'),lado(add('cpf','CPF','flex:1'),add('cep','CEP','flex:1')),add('rua','Rua'),lado(add('num','Número','flex:1'),add('compl','Complemento','flex:2')),add('bairro','Bairro'),lado(add('cid','Cidade','flex:3'),add('uf','Estado','flex:1')));
 if(!ve)c.append(add('obs','Observação (opcional)'));I.uf.maxLength=2;
 let mexeu=false;const sugere=()=>{if(I.apelido&&!mexeu)I.apelido.value=(cv&&cv.salvo)||l.apelido(I.nome.value||(cv&&cv.nome),I.zap.value)||'';};
 if(cv&&cv.tel)I.zap.value=fone(cv.tel);
 if(ve){const trava=(k,v)=>{if(!String(v||'').trim())return;I[k].value=v;I[k].disabled=true;I[k].style.opacity='.55';};trava('zap',fone(ve.zap));trava('nome',ve.nome);trava('cpf',ve.cpf);
  if(ve.end&&ve.cid&&ve.cep){trava('cep',ve.cep);trava('rua',ve.end);trava('cid',ve.cid);for(const k of ['num','compl','bairro','uf'])W_[k].style.display='none';}else{trava('cep',ve.cep);if(ve.end||ve.cid)c.append(el('div',FRACO+'margin-bottom:8px',`Na planilha já tem: ${[ve.end,ve.cid].filter(Boolean).join(' · ')}. Preenche o endereço inteiro que eu ponho só a parte que está vazia.`));}}
 else{I.apelido.addEventListener('input',()=>{mexeu=true;});I.nome.addEventListener('input',sugere);I.zap.addEventListener('input',sugere);sugere();}
 let ultCep='';const buscaCep=async()=>{const d=so(I.cep.value);if(d.length!==8||d===ultCep||I.rua.disabled)return;ultCep=d;const v=await l.cep(d);if(so(I.cep.value)!==d)return;if(v&&v.erro)return diz('⚠️ Esse CEP não existe nos Correios.','erro');if(!v)return;for(const k of ['rua','bairro','cid','uf'])if(v[k]&&!I[k].value.trim())I[k].value=v[k];};
 I.cep.addEventListener('input',buscaCep);
 let ag=null;if(!ve){const w=el('label','display:flex;align-items:center;gap:8px;font-size:13px;margin:4px 0 8px;cursor:pointer');ag=el('input','width:16px;height:16px;accent-color:'+VERDE);ag.type='checkbox';ag.checked=!(cv&&cv.salvo);w.append(ag,el('span','','Salvar também nos contatos do WhatsApp'));c.append(w);}
 const salva=botao(ve?'Salvar o que falta':'Cadastrar',async()=>{const f={agenda:!!(ag&&ag.checked),telChat:cv?cv.tel:''};for(const k in I)if(!I[k].disabled)f[k]=I[k].value;salva.disabled=true;
  const r=await M.faz('Conferindo e salvando',()=>l.cadastrar(f,ve),{solto:true,usaR:true});if(!r){salva.disabled=false;return;}M.cad=null;corpo.replaceChildren(linha(botao('Ver a ficha',()=>M.ir('cliente')),botao('Cadastrar outro',()=>{M.novo={};M.ir('cadastro');})));lugar();},{cor:'verde',css:'width:100%;padding:11px'});
 c.append(salva);corpo.replaceChildren(c);
 if(cv&&cv.tel&&!ve)Promise.resolve(l.clientes()).then(cs=>{const cl=l.achaTel(cs,cv.tel)[0];if(cl&&M.cad===cad&&!cad.mexeu)avisa.replaceChildren(bloco('✅ '+cl.apelido+' já é cliente, não precisa cadastrar de novo.'),linha(botao('Ver a ficha',()=>M.ir('cliente')),l.falta(cl).length?botao('Completar cadastro',()=>{M.novo={velho:cl,conversa:cv};M.ir('cadastro');}):null));}).catch(()=>{});}];
// ================= VENDA (v3.56) =================
// Não manda nada pro cliente. A venda vai pra planilha pela fila e quem lança e cria o card é a mesa de Separação.
const VD0=()=>({cli:'',canal:'grupo zap',pago:false,ent:'separar',fr:'',fc:'',its:[]});
const vNum=t=>{const s=String(t).trim().replace(/[R$\s]/g,'').replace(/\.(?=\d{3}(\D|$))/g,'').replace(',','.');if(s===''||!isFinite(s)||+s<0)return null;return Math.round(+s*100)/100;};
TELAS.venda=['Lançar venda',async()=>{const vale=pedido(),l=L().mn,v=M.vd=M.vd||VD0(),cv=M.conversa();carregando('Lendo clientes e estoque…');
 let cs,es;try{[cs,es]=await Promise.all([l.clientes(),l.estoque()]);}catch(e){if(vale())corpo.replaceChildren(bloco('⚠️ Não consegui ler a planilha: '+erroTxt(e)),linha(botao('Tentar de novo',()=>M.ir('venda'))));return;}if(!vale())return;
 if(!v.cli&&cv){let a=cv.tel?l.achaTel(cs,cv.tel):[];if(!a.length)a=l.achaNome(cs,cv.titulo).filter(x=>!so(x.zap));if(a[0])v.cli=a[0].apelido;}
 const c=el('div'),cx=el('div'),ls=el('div'),its=el('div'),som=el('div',CARD+'white-space:pre-line'),area=el('div');
 const pintaCli=()=>{cx.replaceChildren();if(v.cli){const d=el('div',CARD+'display:flex;align-items:center;gap:8px'),t=botao('Trocar',()=>{v.cli='';pintaCli();},{css:'flex:none'});d.append(el('strong','flex:1;min-width:0','👤 '+v.cli),t);cx.append(d);lugar();return;}
  const [w,q]=entrada('Cliente (nome na aba Clientes)','text'),r=el('div','margin-bottom:8px');q.dataset.campo='cli';
  const lista=()=>{r.replaceChildren();const k=q.value.trim();if(k.length<2)return;const a=L().sfAchar(cs,k).slice(0,8);
   for(const x of a)r.append(botao(x.apelido+(x.nome&&x.nome!==x.apelido?' ('+x.nome+')':''),()=>{v.cli=x.apelido;pintaCli();},{css:'display:block;width:100%;text-align:left;white-space:normal;margin-bottom:4px'}));
   if(!a.length)r.append(el('div',FRACO,'Não está na aba Clientes. Cadastra primeiro; a venda dele pode ser lançada quando o cadastro aparecer (uns 5 minutos).'),linha(botao('Cadastrar cliente',()=>{M.novo=null;M.ir('cadastro');})));lugar();};
  q.addEventListener('input',lista);cx.append(w,r);lugar();};
 const [wb,b]=entrada('O que vendeu (nome ou código)','text');b.dataset.campo='item';
 const det=x=>x.t==='l'?'Lacrado':[x.cod.replace(/[()]/g,''),x.estado,x.idioma].filter(Boolean).join(' · ');
 const acha=()=>{ls.replaceChildren();if(b.value.trim().length<2)return lugar();const a=l.achaItem(es,b.value);if(!a.length)ls.append(el('div',FRACO+'margin-bottom:8px','Nada em estoque com esse nome.'));
  for(const x of a){const bt=el('button',BTN+'display:block;width:100%;text-align:left;white-space:normal;margin-bottom:4px');bt.append(el('span','display:block',x.n),el('span','display:block;'+FRACO,`${det(x)} · ${x.est} em estoque · ${x.p?rs(x.p):'sem preço'}`));
   bt.onclick=()=>{const ja=v.its.find(y=>y.t===x.t&&y.n===x.n&&y.cod===x.cod&&y.estado===x.estado&&y.idioma===x.idioma);if(ja)ja.q=Math.min(ja.q+1,x.est);else v.its.push({...x,q:1,pr:x.p||null});b.value='';acha();pintaIts();};ls.append(bt);}lugar();};
 b.addEventListener('input',acha);
 const soma=()=>{let t=0,lu=0,pj=0;for(const x of v.its){const p=x.pr||0;t+=p*x.q;lu+=(p-x.cu)*x.q;const ruim=x.pr!==null&&x.pr<x.cu-.004;if(ruim)pj++;x.nota.textContent=[x.pr===null?'⚠️ Falta o preço':ruim?'⚠️ Prejuízo de '+rs((x.cu-x.pr)*Math.max(1,x.q)):'',x.q>x.est?'⚠️ Só tem '+x.est+' em estoque':''].filter(Boolean).join(' · ');}
  const f=vNum(v.fr)||0,g=vNum(v.fc)||0;som.textContent=v.its.length?`Total: ${rs(t+f)}\nLucro: ${lu+f-g<0?'-':''}${rs(Math.abs(lu+f-g))}`:'Escolhe o que vendeu.';return {t:t+f,pj};};
 const pintaIts=()=>{its.replaceChildren();v.its.forEach((x,i)=>{const d=el('div',CARD),[wq,q]=entrada('Qtd','number','flex:1;margin:6px 0 0'),[wp,p]=entrada('Preço de cada','text','flex:2;margin:6px 0 0'),lw=el('div','display:flex;gap:8px;align-items:flex-end');q.min=1;q.max=x.est;q.value=x.q;p.inputMode='decimal';p.value=x.pr===null?'':x.pr.toFixed(2).replace('.',',');q.dataset.campo='q'+i;p.dataset.campo='p'+i;
   q.addEventListener('input',()=>{x.q=Math.floor(+q.value)||0;soma();});p.addEventListener('input',()=>{x.pr=vNum(p.value);soma();});lw.append(wq,wp,botao('Tirar',()=>{v.its.splice(i,1);pintaIts();},{css:'flex:none',cor:'verm'}));
   x.nota=el('div','font-size:12px;color:'+VERM);d.append(el('strong','',x.n),el('div',FRACO,det(x)+' · custo '+rs(x.cu)+(x.liga?' · Liga '+rs(x.liga):'')),lw,x.nota);its.append(d);});soma();lugar();};
 const esc=(rot,k,ops)=>{const d=linha(),p=()=>[...d.children].forEach((b,i)=>{const on=v[k]===ops[i][0];b.setAttribute('aria-pressed',String(on));b.style.background=on?VERDE:CINZA;b.style.color=on?'#0b141a':'#e9edef';});for(const [val,t] of ops)d.append(botao(t,()=>{v[k]=val;p();}));p();c.append(titulo(rot),d);};
 c.append(cx,wb,ls,its);esc('Canal','canal',[['grupo zap','Grupo'],['site','Site'],['direto','Direto']]);esc('Pagamento','pago',[[false,'Falta pagar'],[true,'Já pagou']]);esc('Entrega','ent',[['separar','Separar'],['sacolinha','Sacolinha']]);
 {const lf=el('div','display:flex;gap:8px;margin-top:8px');for(const [k,t] of [['fr','Frete cobrado'],['fc','Frete que paguei']]){const [w,i]=entrada(t,'text','flex:1');i.inputMode='decimal';i.value=v[k];i.dataset.campo=k;i.addEventListener('input',()=>{v[k]=i.value;soma();});lf.append(w);}c.append(lf);}
 c.append(som,botao('Lançar venda',()=>{const s=soma();if(!v.cli)return diz('⚠️ Falta escolher o cliente.','erro');if(!v.its.length)return diz('⚠️ Falta escolher o que vendeu.','erro');
  for(const [k,t] of [['fr','frete cobrado'],['fc','frete que você pagou']])if(String(v[k]).trim()&&vNum(v[k])===null)return diz('⚠️ Confere o '+t+'.','erro');
  confirma(area,`Lançar ${rs(s.t)} pra ${v.cli}?`+(s.pj?`\n⚠️ ${s.pj} ite${s.pj>1?'ns dão':'m dá'} prejuízo.`:''),s.pj?'Lançar mesmo assim':'Lançar',async()=>{const r=await M.faz('Lançando',async()=>l.vender({...v,fr:vNum(v.fr),fc:vNum(v.fc)}),{solto:true,usaR:true});if(!r)return;M.vd=null;if(M.tela!=='venda')return;corpo.replaceChildren(linha(botao('Lançar outra',()=>M.ir('venda'))));lugar();},
   v.its.map(x=>`${x.q}x ${x.n}${x.cod?' '+x.cod:''} · ${x.pr===null?'sem preço':rs(x.pr)}`).join('\n'));},{cor:'verde',css:'width:100%;padding:11px'}),area,linha(botao('Limpar',()=>{M.vd=null;M.ir('venda');})),el('div',FRACO,'Não manda mensagem pro cliente. TikTok não precisa lançar aqui: a rotina já faz.'));
 corpo.replaceChildren(c);pintaCli();pintaIts();}];
// ================= navegação e atualização =================
M.ir=(t,fica)=>{if(!L()||!L().mn||!N()){if(t!=='inicio')return diz('O script ainda está carregando. Tenta de novo em alguns segundos.','erro');}
 const rol=caixa.scrollTop;M.tela=t;pedido();balao.style.display='none';if(!fica)diz('');volta.style.display=t==='inicio'?'none':'';ini.style.display=t==='inicio'?'':'none';corpo.replaceChildren();nomeTela.textContent=t==='inicio'?'malori TCG · v'+TUDO.versao:TELAS[t][0];
 if(t!=='inicio')try{Promise.resolve(TELAS[t][1]()).catch(e=>diz('⚠️ '+erroTxt(e),'erro'));}catch(e){diz('⚠️ '+erroTxt(e),'erro');}
 M.pinta();lugar();caixa.scrollTop=fica?rol:0;};
M.pinta=()=>{const n=N(),p=n&&n.pausa(),ps=n?n.pausas():{},des=Object.keys(chaves).filter(parou),fl=M.falhas();
 bola.style.borderColor=!n||p?VERM:des.length?'#ffb02e':VERDE;icone.textContent=p?'⏸️':'🎴';
 if(M.aberto&&fl.length)try{localStorage[KVIU]=assina(fl);}catch(e){}
 ponto.style.display=fl.length&&localStorage[KVIU]!==assina(fl)?'block':'none';bola.title='Menu do script malori'+(fl.length?'\nFalhou hoje: '+fl.join(', '):'');
 if(!M.aberto)return;
 {const sg=M.segura()&&!p,q=M.naTela();espera.style.display=n?'block':'none';espera.style.color=q?'#ffb02e':'#8696a0';
  const tx=q?'🔒 Na tela agora: '+q+(sg?'\n✋ Depois disso, o script espera você fechar o menu.':''):'🔓 Tela livre'+(p?' (tudo pausado)':sg?'. O script espera você fechar o menu.':'');if(espera.textContent!==tx)espera.textContent=tx;}
 if(M.tela==='cliente'&&!M.fazendo&&!corpo.querySelector('[data-confirma]')){const cv=M.conversa();if((cv?cv.id:'')!==M.cvId)return M.ir('cliente');}
 if(M.tela==='pix'&&!M.fazendo){const a=M.aberta();if((a?a.id:'')!==M.pxId)return M.ir('pix');} // trocou de conversa: some a confirmação da anterior
 // v3.49: abriu a conversa depois do cadastro: puxa os dados. Se já tinha coisa digitada, só oferece o botão
 if(M.tela==='cadastro'&&M.cad&&!M.cad.velho&&!M.fazendo){const cv=M.conversa(),k=M.cad;if(cv&&cv.id!==k.id){if(!k.mexeu){M.novo={conversa:cv};return M.ir('cadastro',true);}
  k.id=cv.id;k.avisa.replaceChildren(linha(botao('Trocar para '+(cv.titulo||fone(cv.tel)),()=>{M.novo={conversa:cv};M.ir('cadastro');})),el('div',FRACO+'margin-bottom:8px','Apaga o que está preenchido aqui.'));}}
 if(M.tela==='divulga'&&!M.fazendo&&!corpo.querySelector('[data-confirma]')&&JSON.stringify(L().mn.div())!==M.divSig)return M.ir('divulga',true);
 if(M.tela!=='inicio')return;
 for(const d in chaves){const c=chaves[d],on=!parou(d);c.l.setAttribute('aria-checked',String(on));c.l.dataset.cmd=(on?'/pausa ':'/volta ')+d;c.tr.style.background=on?VERDE:'#54656f';c.p.style.left=on?'19px':'3px';c.e.textContent=ps[d]&&ps[d].ate?'Desligado até '+hm(ps[d].ate):!on&&!ps[d]?'Parou sozinho: '+W.__avisos.parado().motivo:c.exp;c.l.disabled=!n;}
 bVolta.style.display=p?'':'none';for(const b of bPausa)b.style.display=p?'none':'';
 if(!n){agora.textContent='⏳ O script ainda está carregando.';return;}
 n.livre();const ls=[p?'⏸️ Tudo pausado até '+hm(p.ate):'▶️ Rodando'+(des.length?' ('+des.length+(des.length>1?' partes desligadas)':' parte desligada)'):'')];
 for(const d of ['leilao','sorteio','spoiler'])if(ps[d])ls.push('⏸️ '+n.nome(d)+' parado (/volta '+d+')');
 if(ps.leilao)ls.push('Com o leilão parado, a divulgação e o /liga também param.');
 if(fl.length)ls.push('❌ Falhou hoje: '+fl.join(', '));
 agora.textContent=ls.join('\n');
 if(txSt.style.display!=='none'&&!(R.getSelection&&String(R.getSelection()||''))){let s;try{s=n.textoStatus().replace(/\*/g,'').replace(/\n+Todos os comandos:.*$/,'');}catch(e){s='Erro ao ler o status: '+e;}if(txSt.textContent!==s)txSt.textContent=s;}};
M.abrir=(v,fora)=>{if(v)mexeu=Date.now();ate=!v&&fora&&M.aberto?Date.now()+60000:0;M.aberto=!!v;caixa.style.display=v?'block':'none';balao.style.display='none';M.pinta();lugar();};
// clicar fora fecha (só clique de verdade; os do robô não). Na ficha e no cadastro fica aberto, pra você poder mexer na conversa
D.addEventListener('pointerdown',e=>{if(M.aberto&&e.isTrusted&&!M.fazendo&&M.tela!=='cliente'&&M.tela!=='cadastro'&&M.tela!=='venda'&&M.tela!=='pix'&&!e.composedPath().includes(host))M.abrir(false,true);},true);
W.addEventListener('resize',lugar);M.ir('inicio');
const poe=()=>{if(D.body&&!host.isConnected&&D.querySelector('#pane-side')){D.body.appendChild(host);lugar();}};
poe();setInterval(()=>{try{poe();if(host.isConnected)M.pinta();}catch(e){}},2000);
}));
// ======== PARTE: Atualização (v1.0, 05/12/2026) ========
// O Tampermonkey baixa a versão nova do GitHub sozinho (@updateURL). Esta parte:
//  - a cada 30 min lê a versão publicada no GitHub; se for mais nova que a que está rodando, recarrega o WhatsApp quando a tela
//    estiver livre (sem trava do Núcleo, sem leilão), a cada 30 min até 4 vezes por versão (o Tampermonkey pode ainda não ter instalado);
//  - quando a página abre numa versão nova, avisa no seu chat "(você)".
//  - /versao no seu chat: mostra a versão rodando e a publicada.
quandoPronto(()=>parte('Atualização',()=>{
const W=U,RAW='https://raw.githubusercontent.com/gabmaloristore-ops/malori-whatsapp/main/malori-whatsapp-codigo.js',K='malori_atualiza';
// v2.90: a versão "rodando" vem do próprio cabeçalho (@version) que o carregador 4.0 leu; o número fixo abaixo é só reserva.
// (10/12: a v2.89 subiu o @version mas esqueceu este número → achava que estava velha e recarregava sem parar.)
let AQUI='4.32';{const cc=(U.__maloriCarregador||{}).codigo;if(cc&&cc!=='?')AQUI=cc;}
const sleep=x=>new Promise(r=>setTimeout(r,x));
const jg=()=>{try{return JSON.parse(localStorage[K]||'{}')}catch(e){return {}}},js=o=>{try{localStorage[K]=JSON.stringify(o)}catch(e){}};
const num=v=>String(v||'0').split('.').map(x=>parseInt(x)||0),maior=(a,b)=>{const x=num(a),y=num(b);for(let i=0;i<Math.max(x.length,y.length);i++){if((x[i]||0)!==(y[i]||0))return (x[i]||0)>(y[i]||0);}return false;};
const remota=()=>new Promise((res,rej)=>GM_xmlhttpRequest({method:'GET',url:RAW+'?t='+Date.now(),headers:{Range:'bytes=0-600'},timeout:30000,
 onload:r=>{const m=String(r.responseText||'').match(/@version\s+(\S+)/);(r.status===200||r.status===206)&&m?res(m[1]):rej('http '+r.status);},onerror:()=>rej('rede'),ontimeout:()=>rej('timeout')}));
const pv=async m=>{for(let i=0;i<120&&!(W.__nucleo&&W.__nucleo.pv&&document.querySelector('#pane-side'));i++)await sleep(5000);const nu=W.__nucleo;if(!nu)return;
 try{await nu.com('atualiza',4,()=>nu.pv(m),{esperar:true,timeout:10*60000});}catch(e){}};
const A=W.__atualiza={v:AQUI,ultima:null};
// avisa quando abriu numa versão nova
(async()=>{const o=jg();if(o.rodando&&o.rodando!==AQUI){await sleep(60000);await pv('🤖 Script atualizado: v'+o.rodando+' → v'+AQUI+' (atualização automática).');}o.rodando=AQUI;js(o);})();
// v2.56: só segura a recarga perto do leilão (45 min antes de abrir até fechar). Antes segurava desde o spoiler (o dia todo).
// v3.14: tira o aviso "Quer atualizar o site?" antes de recarregar
const recarregar=()=>{try{W.onbeforeunload=null;window.onbeforeunload=null;const f=e=>{e.stopImmediatePropagation();try{delete e.returnValue;}catch(x){}};W.addEventListener('beforeunload',f,true);window.addEventListener('beforeunload',f,true);}catch(e){}location.reload();};
const leilaoCritico=()=>{try{const L=W.__leilao;if(!L||!L.cfg||!L.status)return false;const c=L.cfg(),s=L.status();
 if(!s||!(s.postagem&&s.postagem.comecou)||s.cancelado||(s.fechamento&&s.fechamento.ok))return false;
 const ini=new Date(c.inicio).getTime(),fim=new Date(c.fim).getTime(),t=Date.now();return t>=ini-45*60000&&t<=fim+6*3600000;}catch(e){return false;}};
A.leilaoCritico=leilaoCritico;
let esperando=false;
const checar=async()=>{let r;try{r=await remota();}catch(e){A.erro=String(e);return 'não consegui ver o GitHub ('+e+')';}
 A.ultima={v:r,ts:Date.now()};if(!maior(r,AQUI))return 'já estou na mais nova (v'+AQUI+')';
 // v2.57: se recarregou e o Tampermonkey ainda não tinha instalado, tenta de novo a cada 30 min, até 4 vezes por versão
 // v2.71: as 4 recargas contam pela versão que está RODANDO (antes zerava a cada versão nova no GitHub e recarregava sem parar); depois avisa no PV 1x
 const o=jg(),tt=o.tentou&&(o.tentou.de||o.tentou.v)===(o.tentou.de?AQUI:r)?o.tentou:null,hm=t=>new Date(t).toLocaleTimeString('pt-BR').slice(0,5);
 if(tt&&(tt.n||1)>=4){if(o.avisou!==AQUI&&W.__nucleo&&W.__nucleo.pv){o.avisou=AQUI;js(o);W.__nucleo.pv('⚠️ O Tampermonkey não está instalando as atualizações do script (rodando v'+AQUI+', GitHub tem v'+r+'). No PC: abre o link do script no GitHub e clica em Atualizar. Parei de recarregar até lá.').catch(()=>{});}return 'v'+r+' publicada, mas o Tampermonkey não instalou depois de 4 recargas (última às '+hm(tt.ts)+'). Com você no PC: /atualizar';}
 if(tt&&Date.now()-tt.ts<10*60000)return 'v'+r+' publicada; esperando o Tampermonkey instalar (recarreguei às '+hm(tt.ts)+', tento de novo às '+hm(tt.ts+10*60000)+')';
 if(!esperando){esperando=true;(async()=>{while(true){const nu=W.__nucleo;if(!nu||(!nu.trava&&!(W.__caca&&W.__caca.on)&&!leilaoCritico()&&!nu.pausado())){const x=jg(),n0=x.tentou&&x.tentou.de===AQUI?(x.tentou.n||1):0;x.tentou={v:r,de:AQUI,ts:Date.now(),n:n0+1};js(x);await sleep(2000);recarregar();return;}await sleep(30000);}})();}
 return 'v'+r+' publicada; recarrego quando a tela ficar livre'+(leilaoCritico()?' (leilão perto de abrir/rodando: espero ele fechar)':'');};
A.checar=checar;
// /versao no seu chat
let ult='';
const cmd=async()=>{const nu=W.__nucleo;if(!nu||!nu.previaSelf)return;const p=nu.previaSelf(),c=p.find(t=>/^\/(versao|atualizar?)\b/i.test(t));if(!c){ult='';return;}
 const sig=c+'@'+(p.find(t=>/^\d{1,2}:\d{2}$/.test(t))||'');if(sig===ult)return;ult=sig;
 // v2.55: /atualizar abre a tela do Tampermonkey com a versão do GitHub (você clica em Atualizar e recarrega)
 // v2.80: com o carregador (@require), recarregar já traz o código novo → /atualiza recarrega na hora (espera só a tela ficar livre)
 if(/^\/atualiza/i.test(c)){let r='?';try{r=await remota();}catch(e){}
  await pv('🤖 Rodando v'+AQUI+(r!=='?'?' · GitHub v'+r:'')+'. '+(r!=='?'&&!maior(r,AQUI)?'Já está na mais nova, mas recarrego mesmo assim.':'Recarregando pra pegar a versão nova…')+' Depois manda /versao pra conferir.');
  const o=jg();delete o.tentou;delete o.avisou;js(o);
  for(let i=0;i<120;i++){const nu=W.__nucleo;if(!nu||(!nu.trava&&!(W.__caca&&W.__caca.on)&&!leilaoCritico()))break;await sleep(5000);}
  await sleep(1500);recarregar();return;}
 const r=await checar();await pv('🤖 Rodando v'+AQUI+' · '+r);};
setTimeout(()=>{checar().catch(()=>{});setInterval(()=>checar().catch(()=>{}),5*60000);},60000);
setInterval(()=>cmd().catch(()=>{}),8000);
}));
// ======== PARTE: Caça Pokémon (v0.7) ========
parte('Caça Pokémon',()=>{
// Usa a mesma lista de Pokémon do jogo /kdpkm (localStorage.malori_kdpkm_lista, baixada pelo script "Status na planilha").
// As capturas vão para a mesma fila de envio (localStorage.malori_kdpkm_fila) com o Pokémon no formato
// "CAÇA · Nome · raridade · sim/não(shiny)". Reset da Pokédex manda "ZERADEX|0|CAÇA · <jogador ou todos> · - · -". Na planilha "malori - Jogo Quem é esse Pokémon" elas aparecem na aba Caça
// e ficam FORA do ranking do /kdpkm.
// v0.7 (30/11): tempo de fuga sorteado entre 60 e 180 s a cada aparição, sem dizer o tempo no grupo.
// v0.6 (30/11): usa o script Núcleo. Só aparece quando pega a tela (jogos têm a menor prioridade; espera até 90 s e, se não der,
//       tenta de novo em 10 min — antes tomava a tela à força). Só abre o grupo ou o chat "Você" com a tela livre. Respeita a /pausa.
// v0.5 (26/11): comando do dono mandado pelo celular — acha o chat "Você" mesmo se o título vier "Gabriel Malanzuk (você)" ou "Mensagens para mim".
// v0.4: comando do dono funciona mesmo se o chat "Você" não estava visível ao carregar; nome do Pokémon aceita erro de digitação.
// v0.3: comandos do dono no chat "Você" (/spawnpkm [nome] [shiny] [raridade], /resetdex, /cacainfo); tempo de fuga só começa quando a foto aparece no grupo.
(function(){
const W=typeof unsafeWindow!=='undefined'?unsafeWindow:window;
if(W.__cacaBoot)return;W.__cacaBoot=true;

// ================== CONFIG ==================
const CFG={
  GRUPO:'Trubby x Malori 🧬',  // nome EXATO do grupo
  CMD_DEX:'/dex',              // mostra a Pokédex de quem mandou
  CMD_TOP:'/topcaca',CMD_TOP2:KD_LIGADO?'/topcaca':'/rankpkm',          // ranking da semana (segunda 00h a domingo 23h59)
  DONO:'Gabriel Malanzuk',     // seu chat "(você)" (Mensagens para mim): os comandos do dono vão lá e ninguém vê
  CMD_FORCAR:'/spawnpkm',      // dono: força uma aparição. Ex.: /spawnpkm · /spawnpkm charizard shiny · /spawnpkm lendario
  CMD_RESETDEX:'/resetdex',    // dono: /resetdex todos · /resetdex bruna (apaga a Pokédex de alguém)
  CMD_DAR:'/darpkm',CMD_IV:'/ivpkm',CMD_TIRA:'/tirarnome',CMD_MUDA:'/mudariv',CMD_DOCE:'/dardoce',CMD_FOTO:'/testefoto',CMD_ANA:'/analise',CMD_CHK:'/checkin',   // dono: dar um Pokémon · ver os IVs escondidos
  CMD_INFO:'/cacainfo',        // dono: próxima aparição, contador de mensagens, capturas
  HORAS_MIN:2, HORAS_MAX:5,    // aparição por horário: sorteia entre 2 e 5 h depois da última (24 h por dia, madrugada inclusa)
  MSGS:30,                     // aparição por movimento: depois de 30 mensagens no grupo...
  MIN_ENTRE:40,                // ...mas nunca menos de 40 min depois da última aparição
  MAX_DIA:12,                  // no máximo 12 aparições em 24 h
  AUTO_TRUBBY:false,           // v3.67: true volta a aparição automática (horário e movimento) no Trubby x Malori
  FUGA_MIN:120, FUGA_MAX:240,  // v0.7: segundos até o Pokémon fugir, sorteado a cada aparição (o grupo não vê o tempo). v3.91: é só o padrão, muda no menu
  AVISO_LENDARIO:30,           // segundos de aviso antes de um lendário aparecer
  SHINY:200,                   // 1 chance em 200 de vir shiny
  SEM_REPETIR:25,              // não repete os últimos N Pokémon
  PESO:{comum:55,incomum:29,raro:14,lendario:2},   // chance de cada raridade (%)
  PTS:{comum:1,incomum:2,raro:4,lendario:10},      // pontos por captura
  MULT_SHINY:3,                // shiny vale 3x
  SORTEIO_SEG:30, SORTEIO_JUNTO:5, // v3.93: se o primeiro acerta nesses 30 s, quem acertar até 5 s depois dele também concorre (chave no menu). Vale igual pro dono
  ADIA_MIN:10,                 // v0.6: tela ocupada/pausa na hora de aparecer → tenta de novo em 10 min
};
const NOME_RAR={comum:'Comum',incomum:'Incomum',raro:'Raro',lendario:'Lendário'};
const ICO_RAR={comum:'⚪',incomum:'🟢',raro:'🔵',lendario:'🟣'};
const RESERVA=[{n:94,nome:'Gengar',aceita:['gengar'],tipos:['Fantasma','Venenoso'],de:'Haunter',para:'',especial:''}];
// ============================================

const S=x=>new Promise(r=>setTimeout(r,x));
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const norm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[‎‏‪-‮]/g,'');
const limpa=s=>(s||'').replace(/[^\p{L}\p{N} ]/gu,'').replace(/\s+/g,' ').trim();
const header=()=>(document.querySelector('#main header')?.innerText||'').replace(/^\s*\p{L}\s*\n+(?=\s*\S)/u,'');
const noGrupo=()=>{const h=limpa(header().split('\n')[0]);return !!h&&h===limpa(CFG.GRUPO);};
const click=el=>{const r=el.getBoundingClientRect();const o={bubbles:true,cancelable:true,view:W,clientX:r.x+r.width/2,clientY:r.y+r.height/2,button:0};['pointerdown','mousedown','pointerup','mouseup','click'].forEach(t=>el.dispatchEvent(new (t.startsWith('pointer')?PointerEvent:MouseEvent)(t,{...o,pointerId:1,isPrimary:true})));};
const wait=async(fn,t=10000)=>{const s=Date.now();while(Date.now()-s<t){const v=fn();if(v)return v;await S(300);}return null};
const setSearch=v=>{const inp=document.querySelector('#side input');if(!inp)return;const set=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;set.call(inp,v);inp.dispatchEvent(new Event('input',{bubbles:true}));};
// v0.6: com o Núcleo, abre pelo abrir compartilhado
const abrir=async()=>{if(noGrupo())return true;
 if(W.__nucleo){await W.__nucleo.abrir(CFG.GRUPO);return noGrupo();}
 for(let i=0;i<3;i++){if(noGrupo())return true;
  let s=[...document.querySelectorAll('#pane-side span[title]')].find(x=>x.title===CFG.GRUPO);
  if(!s){setSearch(CFG.GRUPO);s=await wait(()=>[...document.querySelectorAll('#side span[title]')].find(x=>x.title===CFG.GRUPO),8000);}
  if(s){click(s.closest('[role=gridcell],[role=listitem],[role=row]')||s);await wait(noGrupo,6000);}
  setSearch('');await S(800);if(noGrupo())return true;await S(1500);}
 return noGrupo();};

// ---------- v0.6: trava do Núcleo (sem o Núcleo, volta pro window.__ms.busy antigo) ----------
const NU=()=>W.__nucleo;
const livre=()=>NU()?NU().livrePara('caca'):!W.__ms?.busy;
const pegar=()=>{const N=NU();if(N)return N.pegar('caca');const m=W.__ms||(W.__ms={});if(m.busy)return false;m.busy=true;return true;};
const soltar=()=>{const N=NU();if(N)N.soltar('caca');else if(W.__ms)W.__ms.busy=false;};
const comTrava=async fn=>{if(!pegar())return false;try{await fn();}finally{soltar();}return true;};

// ---------- armazenamento ----------
const LOG='malori_caca_log',CAP='malori_caca_capturas',EST='malori_caca_estado',DONE='malori_caca_done',REC='malori_caca_recentes',
      LISTA='malori_kdpkm_lista',FILA='malori_kdpkm_fila';
const jget=k=>{try{return JSON.parse(localStorage[k]||'null')}catch(e){return null}};
const jset=(k,v)=>{try{localStorage[k]=JSON.stringify(v)}catch(e){}};
const ev=m=>{const l=jget(LOG)||{};l.eventos=(l.eventos||[]).slice(-80);l.eventos.push(new Date().toLocaleString('pt-BR')+' · '+m);jset(LOG,l);};
const done=new Set(jget(DONE)||[]);
const marcar=id=>{done.add(id);jset(DONE,[...done].slice(-400));};
const lista=()=>{const l=jget(LISTA);return (l&&Array.isArray(l.itens)&&l.itens.length)?l.itens:RESERVA;};
// estado: proximo (hora da próxima aparição por horário), ultima, msgs (contador de movimento), vistas (ids contados), hist (horários das aparições), adiado (v0.6)
const est=()=>{const e=jget(EST)||{};e.msgs=e.msgs||0;e.vistas=e.vistas||[];e.hist=(e.hist||[]).filter(t=>Date.now()-t<86400000);return e;};
const salvarEst=e=>{e.vistas=e.vistas.slice(-300);jset(EST,e);};
const sortearHora=()=>Date.now()+(CFG.HORAS_MIN+Math.random()*(CFG.HORAS_MAX-CFG.HORAS_MIN))*3600000;

// ---------- raridade e sorteio ----------
const rar=pk=>{const e=norm(pk.especial);
 if(/lendar|mitic/.test(e))return 'lendario';
 if(/bebe/.test(e))return 'incomum';
 if(!pk.de&&pk.para)return 'comum';     // primeira forma de uma linha evolutiva
 if(pk.de&&pk.para)return 'incomum';    // forma do meio
 if(pk.de&&!pk.para)return 'raro';      // forma final
 return 'incomum';};                     // sem evolução
// f (opcional, só pelo dono): {pk} Pokémon escolhido, {r} raridade escolhida, {shiny:true}
// v4.09: gerações liberadas no menu. Quem já tem Pokémon de outra geração continua com ele
const GENS=[['Kanto',151],['Johto',251],['Hoenn',386],['Sinnoh',493],['Unova',649],['Kalos',721],['Alola',809],['Galar',905],['Paldea',1025]],gen=n=>GENS.findIndex(g=>n<=g[1])+1||9;
const liberados=()=>{const g=loja().gens,l=lista().filter(p=>g.includes(gen(p.n)));return l.length?l:lista();};
const sortear=(f={})=>{const L=liberados(),rec=jget(REC)||[];
 if(f.pk)return {pk:f.pk,r:rar(f.pk),shiny:f.shiny||Math.random()<1/CFG.SHINY};
 let r=Math.random()*100,alvo='comum';for(const [k,p] of Object.entries(CFG.PESO)){if(r<p){alvo=k;break;}r-=p;}
 if(f.r)alvo=f.r;
 let pool=L.filter(p=>rar(p)===alvo&&!rec.includes(p.n));if(!pool.length)pool=L.filter(p=>rar(p)===alvo);if(!pool.length)pool=L.filter(p=>!rec.includes(p.n));if(!pool.length)pool=L;
 const pk=rnd(pool);jset(REC,[...rec,pk.n].slice(-CFG.SEM_REPETIR));
 return {pk,r:rar(pk),shiny:f.shiny||Math.random()<1/CFG.SHINY};};

// ---------- ler e mandar mensagens ----------
const rowTime=p=>{const m=p.match(/\[(\d{2}):(\d{2}), (\d{2})\/(\d{2})\/(\d{4})\]/);return m?new Date(`${m[5]}-${m[4]}-${m[3]}T${m[1]}:${m[2]}:00-03:00`).getTime():null};
const msgs=()=>[...document.querySelectorAll('#main [role=row]')].map(r=>{
 const id=r.querySelector('[data-id]')?.getAttribute('data-id')||'';
 const p=r.querySelector('[data-pre-plain-text]')?.getAttribute('data-pre-plain-text')||'';
 const autor=(p.match(/\]\s*(.*?):\s*$/)||[])[1]?.trim()||'?';
 const txt=[...r.querySelectorAll('span.selectable-text')].map(s=>s.innerText).join(' ').trim();
 // mensagem minha: o WhatsApp tirou a classe .message-out; agora só as minhas têm o "Você:" e o ícone de status (Enviada/Entregue/Lida)
 const meu=!!r.querySelector('.message-out')||[...r.querySelectorAll('[aria-label]')].some(e=>/^\s*(Você:|Enviada|Entregue|Lida|Pendente)\s*$/.test(e.getAttribute('aria-label')));
 return {id,autor,txt,t:rowTime(p),meu};}).filter(x=>x.id&&x.txt);
const novas=desde=>msgs().filter(m=>!done.has(m.id)&&(m.t===null||m.t>=desde-60000));
const limparRascunho=async()=>{for(let i=0;i<6;i++){const b=document.querySelector('footer [contenteditable=true]');if(!b||!b.innerText.trim())return true;
  if(!b.innerText.includes('🤖'))return false;
  b.focus();const sel=getSelection();const r=document.createRange();r.selectNodeContents(b);sel.removeAllRanges();sel.addRange(r);
  b.dispatchEvent(new InputEvent('beforeinput',{inputType:'deleteContentBackward',bubbles:true,cancelable:true}));await S(700);}
 return !document.querySelector('footer [contenteditable=true]')?.innerText.trim();};
const send1=async txt=>{
 if(!noGrupo())throw 'grupo errado';
 if(W.__nucleo){await W.__nucleo.colarEnviar(txt,{check:CFG.GRUPO,limparRobo:true});return;} // v0.6: envio compartilhado
 const box=document.querySelector('footer [contenteditable=true]');if(!box)throw 'sem caixa de texto';
 if(box.innerText.trim()&&!await limparRascunho())throw 'caixa com rascunho';
 box.focus();const dt=new DataTransfer();dt.setData('text/plain',txt);
 box.dispatchEvent(new ClipboardEvent('paste',{clipboardData:dt,bubbles:true,cancelable:true}));await S(800);
 const b=document.querySelector('footer [aria-label="Enviar"]');if(!b)throw 'sem botao enviar';
 (b.closest('button,[role=button]')||b).click();await S(1500);};
const send=async txt=>{let err;for(let t=0;t<3;t++){try{await send1(txt);return;}catch(e){err=e;ev('envio falhou ('+e+'), tentativa '+(t+1));
  if(document.querySelector('[role=dialog]')||[...document.querySelectorAll('[contenteditable=true]')].some(e=>!e.closest('footer')&&!e.closest('#side')&&e.offsetParent))await fecharEditor();
  await abrir();await S(1000);}}throw err;};

// ---------- imagem ----------
if(!W.__oc){W.__oc=W.HTMLInputElement.prototype.click;W.HTMLInputElement.prototype.click=function(){if(this.type==='file'&&this.id!=='malori-store'){this.setAttribute('data-claude','fi');if(!this.isConnected){this.style.display='none';document.body.appendChild(this);}return;}return W.__oc.call(this);}}
const arte={};
const baixar=url=>new Promise((res,rej)=>GM_xmlhttpRequest({method:'GET',url,responseType:'blob',timeout:20000,
 onload:r=>r.status===200?res(r.response):rej('http '+r.status),onerror:()=>rej('rede'),ontimeout:()=>rej('timeout')}));
const pegarArte=async(num,shiny)=>{const k=num+(shiny?'s':'');if(!arte[k]){const b=await baixar(`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${shiny?'shiny/':''}${num}.png`);arte[k]=await createImageBitmap(b);}return arte[k];};
const FUNDO={comum:['#f4fff0','#8fd16a','#2e7d32'],incomum:['#effff6','#4fd18b','#00695c'],raro:['#eef6ff','#5aa9ff','#1a3f9e'],lendario:['#fbf0ff','#b36bff','#3d1470']};
const montar=async(sp,revelar,titulo)=>{
 const {pk,r,shiny}=sp;const img=await pegarArte(pk.n,revelar&&shiny),T=900,c=document.createElement('canvas');c.width=c.height=T;const x=c.getContext('2d');
 const f=FUNDO[r]||FUNDO.comum;const g=x.createRadialGradient(T/2,T/2,60,T/2,T/2,T*0.72);g.addColorStop(0,f[0]);g.addColorStop(0.45,f[1]);g.addColorStop(1,f[2]);
 x.fillStyle=g;x.fillRect(0,0,T,T);
 // grama embaixo
 x.fillStyle='rgba(20,90,30,0.35)';x.beginPath();x.ellipse(T/2,770,330,60,0,0,Math.PI*2);x.fill();
 const L=580,o=document.createElement('canvas');o.width=o.height=L;const ox=o.getContext('2d');ox.drawImage(img,0,0,L,L);
 if(!revelar){ox.globalCompositeOperation='source-in';ox.fillStyle='#141414';ox.fillRect(0,0,L,L);}
 x.drawImage(o,(T-L)/2,190);
 const tx=(t,y,size)=>{x.font=`900 ${size}px Arial Black, Arial, sans-serif`;x.textAlign='center';x.lineJoin='round';x.lineWidth=size/5;x.strokeStyle='#123a1a';x.strokeText(t,T/2,y);x.fillStyle='#ffd400';x.fillText(t,T/2,y);};
 if(revelar){tx(titulo||'CAPTURADO!',95,70);tx((shiny?'✨ ':'')+pk.nome.toUpperCase()+(shiny?' ✨':''),860,64);}
 else{tx('UM POKÉMON SELVAGEM',85,50);tx('APARECEU!',150,58);x.font='600 28px Arial, sans-serif';x.textAlign='center';x.fillStyle='#ffffff';x.fillText('malori TCG',T/2,870);}
 const blob=await new Promise(res=>c.toBlob(res,'image/jpeg',0.9));
 return new File([blob],(revelar?'capturado':'selvagem')+'.jpg',{type:'image/jpeg'});};
const fecharEditor=async()=>{const x=[...document.querySelectorAll('[role=dialog] button')].find(b=>b.innerText.trim()==='Descartar');
 if(!x){[...document.querySelectorAll('[aria-label="Fechar"]')].filter(e=>e.offsetParent).pop()?.click();await S(800);[...document.querySelectorAll('[role=dialog] button')].find(b=>b.innerText.trim()==='Descartar')?.click();}else x.click();await S(800);};
const itemFotos=()=>[...document.querySelectorAll('*')].filter(e=>e.children.length<4&&/^Fotos e vídeos$/.test(e.innerText?.trim())).pop();
const sendFoto1=async(file,cap)=>{
 if(!noGrupo())throw 'grupo errado';
 if(!await limparRascunho())throw 'caixa com rascunho';
 document.querySelectorAll('input[data-claude]').forEach(e=>e.removeAttribute('data-claude'));
 const plus=document.querySelector('footer [aria-label="Anexar"], footer button[title="Anexar"], footer [data-icon="plus-rounded"], footer [data-icon="plus"]');if(!plus)throw 'sem botao +';
 if(!itemFotos()?.offsetParent)(plus.closest('button,[role=button]')||plus).click(); // v3.61: se o menu ficou aberto da foto anterior, clicar no + fecharia
 try{
  const it=await wait(itemFotos,5000);if(!it)throw 'menu sem Fotos e vídeos';
  (it.closest('li,[role=button],[role=menuitem],button,div[tabindex]')||it).click();
  const fi=await wait(()=>document.querySelector('input[data-claude]'),5000);if(!fi)throw 'sem input de foto';
  const dt=new DataTransfer();dt.items.add(file);fi.files=dt.files;fi.dispatchEvent(new Event('change',{bubbles:true}));
  const box=await wait(()=>[...document.querySelectorAll('[contenteditable=true]')].filter(e=>!e.closest('footer')&&!e.closest('#side')&&e.offsetParent).pop(),12000);if(!box)throw 'editor nao abriu';
  await S(800);box.focus();const d2=new DataTransfer();d2.setData('text/plain',cap);box.dispatchEvent(new ClipboardEvent('paste',{clipboardData:d2,bubbles:true,cancelable:true}));await S(800);
  if(!noGrupo())throw 'grupo errado';
  const b=[...document.querySelectorAll('[aria-label^="Enviar"]')].filter(e=>e.offsetParent&&!e.closest('footer')).pop();if(!b)throw 'sem botao enviar';
  (b.closest('button,[role=button]')||b).click();await S(3000);
 }catch(e){document.body.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));await fecharEditor();throw e;}};
// v4.21: foto sem abrir a tela. Liga quando o /testefoto dá certo; 3 falhas seguidas desligam
const KF='malori_foto_direta',DIR=()=>!!(jget(KF)||{}).on&&dados()&&!!W.__hidetag.foto;
const direta=async(g,file,cap)=>{const o=jget(KF)||{};try{await W.__hidetag.foto(NU().chatPor(g),file,cap);if(o.f){o.f=0;jset(KF,o);}}catch(e){o.f=(o.f||0)+1;if(o.f>=3)o.on=false;jset(KF,o);ev('foto sem tela falhou ('+e+')'+(o.on?'':': voltei a mandar pela tela, /testefoto liga de novo'));throw e;}};
const testeFoto=async a=>{const f=norm(a||'').trim();if(/^(nao|off|desliga)/.test(f)){jset(KF,{on:false});return '🤖 Pronto, as fotos voltaram a sair pela tela.';}
 if(!dados())return '🤖 O WhatsApp Web ainda não está pronto. Tenta de novo em 1 minuto.';
 try{const pk=lista().find(p=>p.n===25)||lista()[0],m=await W.__hidetag.foto(NU().selfChat(),await montar({pk,r:'comum',shiny:false},true,'TESTE!'),CAB+'📷 Foto mandada sem abrir a tela.');
  for(let i=0;i<60&&!(m.ack>=1);i++)await S(1000);if(!(m.ack>=1))return '🤖 A foto entrou na conversa mas não terminou de enviar em 1 minuto. Deixei como estava, pela tela.';
  jset(KF,{on:true,ts:Date.now()});return '🤖 ✅ Funcionou! As fotos da Caça agora saem sem abrir a tela. Se a foto aí em cima veio errada, manda /testefoto não.';}
 catch(e){ev('/testefoto: '+e);return '🤖 ❌ Não deu: '+e+'. Continua pela tela, como antes.';}};
// v3.61: até 3 tentativas. Todo erro do sendFoto1 é antes de clicar em Enviar, então repetir não duplica a foto
const FFOTO='malori_caca_foto_erro';
const sendFoto=async(file,cap)=>{let err;for(let t=1;t<=3;t++){try{await sendFoto1(file,cap);return;}catch(e){err=e;ev('foto falhou ('+e+'), tentativa '+t+' de 3');jset(FFOTO,{ts:Date.now(),erro:String(e),t});}
  if(t<3){await S(1500);await abrir();}}throw err;};

// ---------- acerto (mesma regra do /kdpkm) ----------
const lev=(a,b)=>{const d=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t;}}return d[b.length];};
// v3.66: primeiro procura nomes exatos (o mais comprido vence: "porygon 2" é Porygon2, não Porygon). O que é nome de outro Pokémon não conta como erro de digitação.
let nomesDe=null,nomesSet=new Set();
const nomesPk=()=>{const l=localStorage[LISTA]||'';if(nomesDe!==l){nomesDe=l;nomesSet=new Set(lista().flatMap(p=>p.aceita||[]));}return nomesSet;};
const acertou=(txt,pk)=>{const tk=norm(txt).split(/[^a-z0-9]+/).filter(Boolean).map(t=>t.replace(/([a-z])\1{2,}/g,'$1')),nomes=nomesPk(),meus=pk.aceita||[],usado=[];
 for(let i=0;i<tk.length;i++)for(let k=Math.min(3,tk.length-i);k>=1;k--){const t=tk.slice(i,i+k).join('');if(!nomes.has(t)&&!meus.includes(t))continue;if(meus.includes(t))return true;for(let j=0;j<k;j++)usado[i+j]=true;i+=k-1;break;}
 const cand=[];for(let i=0;i<tk.length;i++)for(let k=1;k<=3&&i+k<=tk.length&&!usado[i+k-1];k++)cand.push(tk.slice(i,i+k).join(''));
 return meus.some(a=>a&&a.length>=6&&cand.some(t=>Math.abs(t.length-a.length)<=1&&lev(t,a)<=1));};

// v3.67: alguém tentou? Mensagem curta com o nome de um Pokémon, mesmo escrito meio errado
const tentou=txt=>{const tk=norm(txt).split(/[^a-z0-9]+/).filter(Boolean).map(t=>t.replace(/([a-z])\1{2,}/g,'$1'));if(!tk.length||tk.length>6)return false;const nomes=nomesPk(),cand=[];
 for(let i=0;i<tk.length;i++)for(let k=1;k<=3&&i+k<=tk.length;k++)cand.push(tk.slice(i,i+k).join(''));
 if(cand.some(t=>nomes.has(t)))return true;const longos=cand.filter(t=>t.length>=5);for(const a of nomes)if(a.length>=6&&longos.some(t=>Math.abs(t.length-a.length)<=2&&lev(t,a)<=(a.length>=8?2:1)))return true;return false;};

// ---------- respostas pelos dados do WhatsApp (sem depender do que está desenhado na tela) ----------
// nome igual ao que a tela mostra (é a chave da Pokédex): salvo na agenda > número formatado > perfil
const nomeDe=m=>{const C=W.require('WAWebCollections');if(m.id.fromMe)return localStorage.malori_caca_eu||'Gabriel';
 // se a mensagem também está na tela, vale o nome de lá
 const k=String(m.id.id||''),d=k&&msgs().find(x=>x.id===k||x.id.includes(k));if(d&&d.autor!=='?')return d.autor;
 const c=m.senderObj||(m.author&&C.Contact.get(m.author))||{};if((c.isAddressBookContact||c.isMyContact)&&c.name)return String(c.name).trim();
 const pn=c.phoneNumber,tel=String((pn&&(pn.user||String(pn._serialized||pn).replace(/@.*/,'')))||(m.author&&m.author.server==='c.us'?m.author.user:'')||'').replace(/\D/g,'');
 if(tel){const ja=capturas().find(x=>/^\+/.test(x.a)&&x.a.replace(/\D/g,'')===tel);if(ja)return ja.a;const b=tel.match(/^55(\d{2})(\d{4,5})(\d{4})$/);return b?`+55 ${b[1]} ${b[2]}-${b[3]}`:'+'+tel;}
 return String(c.pushname||m.notifyName||c.name||'').trim()||'Alguém';};
// v3.66: a pessoa é reconhecida pelo contato (número ou código do WhatsApp), então a Pokédex não se perde quando o nome dela muda na agenda
const soNum=x=>String(x||'').replace(/@.*/,'').replace(/\D/g,'');
const idsDe=(c,wid)=>{const o=[];if(c&&c.phoneNumber)o.push(soNum(c.phoneNumber.user||c.phoneNumber._serialized||c.phoneNumber));for(const w of [wid,c&&c.id])if(w&&w.user)o.push((w.server==='lid'?'l':'')+soNum(w.user));return [...new Set(o.filter(x=>x.length>5))];};
const apelido=c=>String((c&&(c.pushname||c.notifyName))||'').trim();
// devolve o jogador e junta as capturas antigas dele que estavam com outro nome
const jogador=(nome,c,wid)=>unir(nome,idsDe(c,wid),apelido(c));
const unir=(nome,ids,ap)=>{if(ids.length&&nome!=='Alguém'){const l=capturas();let mud=false;
  for(const x of l){const u=x.u||[],tem=u.some(i=>ids.includes(i))||(!u.length&&(x.a===nome||(/^\+/.test(x.a)&&ids.includes(soNum(x.a)))));if(!tem)continue;
   if(x.a!==nome||ids.some(i=>!u.includes(i))||(ap&&x.ap!==ap)){x.a=nome;x.u=[...new Set([...u,...ids])];if(ap)x.ap=ap;mud=true;}}
  for(const x of l)if(x.ou&&x.oa!==nome&&x.ou.some(i=>ids.includes(i))){x.oa=nome;mud=true;}
  for(const x of l)for(const z of x.d||[])if(z.a!==nome&&(z.u||[]).some(i=>ids.includes(i))){z.a=nome;mud=true;}
  for(const x of l)for(const p of x.pg||[])if(p.a!==nome&&(p.u||[]).some(i=>ids.includes(i))){p.a=nome;mud=true;}
  if(mud)jset(CAP,l);
  for(const k of ['malori_caca_itens','malori_caca_ovos','malori_caca_vitrine_comprou','malori_caca_dia','malori_caca_plateia','malori_caca_comeco','malori_caca_torneio','malori_caca_doces_batalha','malori_caca_batalhas','malori_caca_ginasio','malori_caca_lendario','malori_caca_medalhas']){const z=jget(k);if(!z)continue;let m=false;for(const x of Array.isArray(z)?z.flatMap(x=>x.x?[x.x,x.y]:[x]):Object.values(z.p||{}))if(x.a!==nome&&(x.u||[]).some(i=>ids.includes(i))){x.a=nome;m=true;}if(m)jset(k,z);}}
 return {nome,ids,ap};};
const quemMandou=m=>{if(m.id.fromMe)return {nome:nomeDe(m),ids:[],ap:''};const C=W.require('WAWebCollections');return jogador(nomeDe(m),m.senderObj||(m.author&&C.Contact.get(m.author))||{},m.author);};
// nome que aparece nas mensagens: quem não está na agenda sai com o nome do perfil (antes saía "Alguém")
const nomeVer=(a,reserva)=>{if(!/^\+/.test(String(a)))return pNome(a,reserva);let ap=(capturas().find(x=>x.a===a&&x.ap)||{}).ap;
 if(!ap)try{const d=soNum(a);ap=apelido(W.require('WAWebCollections').Contact.getModelsArray().find(c=>idsDe(c).includes(d)&&apelido(c)));}catch(e){}
 return pNome(ap,'Final '+soNum(a).slice(-4));};
// mensagens de texto de gente que chegaram depois da aparição, na ordem. null = não deu pra ler por aqui
const depoisDados=(ini,antes)=>{const ch=NU()&&NU().chatPor&&NU().chatPor(CFG.GRUPO);if(!ch||!ch.msgs)return null;
 const ms=ch.msgs.getModelsArray().filter(m=>m&&m.id).map((m,i)=>({m,i})).sort((a,b)=>a.m.t-b.m.t||a.i-b.i).map(x=>x.m);
 let k=-1;ms.forEach((m,i)=>{if(m.id.fromMe&&(antes?!antes.has(String(m.id.id)):m.t*1000>=ini-60000)&&/SELVAGEM APARECEU/.test(String(m.caption||m.body||'')))k=i;});if(k<0)return null;
 return ms.slice(k+1).filter(m=>m.type==='chat'&&!String(m.body||'').includes('🤖')&&!/^\s*\//.test(String(m.body||'')));}; // v3.90: comando não é palpite
// v3.92: todo mundo que acertou, um por pessoa, na ordem. seg = segundos entre a aparição chegar no grupo e a resposta ser vista (pelo relógio daqui, sem depender do da pessoa). null = não deu pra ler por aqui
const acertosDados=(pk,ini,antes,vistos,desde)=>{try{const ms=depoisDados(ini,antes);if(!ms)return null;const l=[];
 for(const m of ms){const id=String(m.id.id||'');if(!vistos[id])vistos[id]=Date.now();if(!acertou(String(m.body||''),pk))continue;const j=quemMandou(m);if(l.some(x=>x.j.nome===j.nome||j.ids.some(i=>x.j.ids.includes(i))))continue;l.push({j,dono:!!m.id.fromMe,seg:Math.max(0,Math.round((vistos[id]-desde)/1000)),visto:vistos[id],t:m.t,id});}
 return l;}catch(e){if(!C.erroDados){C.erroDados=String(e);ev('não li as respostas pelos dados ('+e+'), sigo pela tela');}return null;}};
// peso no sorteio: d = segundos depois do primeiro. O primeiro tem 8, quem veio 5 s depois tem 3
const pesoSorteio=x=>Math.max(1,CFG.SORTEIO_JUNTO+3-x.d);
const sortearAcerto=l=>{const t=l.reduce((s,x)=>s+pesoSorteio(x),0);let n=Math.random()*t;for(const x of l){n-=pesoSorteio(x);if(n<0)return x;}return l[0];};
// quem leva, ou null pra continuar esperando. jan = segundos em que vale o sorteio (0 = desligado). acabou = o tempo do Pokémon terminou
// v4.31: o dono concorre igual a todo mundo (decisão dele). sabe = ele escolheu o Pokémon pelo nome, então só leva se ninguém mais acertar
const quemLeva=(l,jan,desde,acabou,sabe)=>{if(!l||!l.length)return null;const p=l[0],sorteia=jan>0&&p.seg<=jan;
 if(!(sabe&&p.dono)&&!sorteia)return {x:p,lista:[]};
 if(!acabou&&Date.now()<p.visto+(CFG.SORTEIO_JUNTO+2)*1000)return null; // 2 s de folga pra mensagem que demora a chegar
 const c=l.map(x=>({...x,d:Math.max(0,x.t-p.t)})).filter(x=>!(sabe&&x.dono)&&x.d<=CFG.SORTEIO_JUNTO).map(x=>({...x,seg:p.seg+x.d}));
 if(!c.length)return {x:p,lista:[]};
 return c.length>1&&sorteia?{x:sortearAcerto(c),lista:c}:{x:c[0],lista:[]};};

// ---------- coleção e ranking ----------
const capturas=()=>jget(CAP)||[];
// v3.66: IVs (0 a 31) de cada Pokémon: HP, Ataque, Defesa, Ataque Especial, Defesa Especial, Velocidade. Por enquanto escondidos: só saem no /ivpkm do seu chat. Lendário tem 3 no máximo.
const novoIV=r=>{const v=Array.from({length:6},()=>Math.floor(Math.random()*32));if(r==='lendario')[0,1,2,3,4,5].sort(()=>Math.random()-.5).slice(0,3).forEach(i=>{v[i]=31;});return v;};
{const l=capturas();if(l.some(x=>!x.iv)){for(const x of l)if(!x.iv)x.iv=novoIV(x.r);jset(CAP,l);}} // os já capturados ganham os deles uma vez
const ivPct=v=>Math.round(v.reduce((a,b)=>a+b,0)/186*100);
// guarda na Pokédex e na fila da planilha (os IVs vão no fim da linha, que a aba Caça não mostra)
const guardar=(j,pk,r,shiny,p,presente,ex={})=>{const iv=ex.iv||novoIV(r),l=capturas(),x={a:j.nome,n:pk.n,nome:pk.nome,r,s:!!shiny,p,ts:Date.now(),iv};if(j.ids&&j.ids.length)x.u=j.ids;if(j.ap)x.ap=j.ap;if(presente)x.g=true;if(ex.ev){x.ev=true;x.dc=ex.dc||0;}if(ex.tl)x.tl=true;l.push(x);jset(CAP,l);
 const f=jget(FILA)||[];f.push({autor:j.nome,pts:p,pk:`CAÇA · ${pk.nome} · ${NOME_RAR[r]} · ${shiny?'sim':'não'} · iv ${iv.join('-')}${presente?' presente':''}${ex.ev?' evolução':''}`,ts:Date.now()});jset(FILA,f);return x;};
// v3.68: fora = gasto numa evolução (a espécie continua registrada na Pokédex). oa/ou = quem capturou, quando já foi trocado: os pontos ficam com quem capturou
// v3.92: evolução, troca e nome também vão pra planilha, pra dar pra refazer tudo se o navegador perder os dados. ZERADEX na frente: as abas Ranking e Caça deixam de fora
const anotar=(...p)=>{const f=jget(FILA)||[];f.push({autor:'ZERADEX',pts:0,pk:['CAÇA','cópia',...p].join(' · '),ts:Date.now()});jset(FILA,f);};
const doJogador=a=>capturas().filter(c=>c.a===a&&!c.fora);
// v3.95: d = quem já teve e trocou. A Pokédex guarda tudo que passou pela pessoa; doJogador é só o que está com ela agora. Troca de antes da v3.95 só tem o oa
const jaTeve=c=>c.d||(c.oa?[{a:c.oa,u:c.ou||[]}]:[]);
const daDex=a=>capturas().filter(c=>c.a===a||jaTeve(c).some(z=>z.a===a));
const especies=a=>new Set(daDex(a).map(c=>c.n));
const dono0=c=>c.oa||c.a;
const inicioSemana=()=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d.getTime();};
const CAB='🤖 _Mensagem automática da malori TCG_\n\n';
const textoDex=(a,a_)=>{const c=doJogador(a);const total=liberados().length;
 if(!especies(a).size)return CAB+`📘 *${nomeVer(a,'Treinador')}*, sua Pokédex ainda está vazia.\n`+(loja().comeco?'🌱 Manda */comecar* e escolhe o seu primeiro, de graça!':'Quando um Pokémon aparecer no grupo, manda o nome dele pra capturar!');
 const esp=especies(a).size,sh=c.filter(x=>x.s),le=new Set(c.filter(x=>x.r==='lendario').map(x=>x.n)).size;
 const meus=capturas().filter(x=>dono0(x)===a),gn=meus.filter(x=>x.g).length,cp=meus.filter(x=>!x.g&&!x.ev).length,pts=meus.reduce((s,x)=>s+x.p,0),ev_=podeEvoluir(a),ult=c.slice(-5).reverse().map(x=>(x.s?'✨':'')+x.nome).join(', '),nks=c.filter(x=>x.nk).slice(-8).map(x=>`${x.nk} (${x.s?'✨':''}${x.nome})`).join(', ');
 return CAB+`📘 *POKÉDEX DE ${nomeVer(a,'Treinador').toUpperCase()}*\n\n`+
  `🔢 ${esp}/${total} espécies (${(esp/total*100).toFixed(1).replace('.',',')}%)\n`+
  `🎯 ${cp} ${cp===1?'captura':'capturas'}${gn?` · 🎁 ${gn} de presente`:''} · ${pts} pts no total\n🍬 ${doces(a)} ${doces(a)===1?'doce':'doces'}\n`+`🎒 Com ${a_?'a pessoa':'você'} agora: ${c.length} Pokémon${a_?'':' (manda */meuspkm*)'}\n`+(nks?`🏷️ ${nks}\n`:'')+
  `🟣 ${le} ${le===1?'lendário':'lendários'} · ✨ ${sh.length} shiny${sh.length?' ('+[...new Set(sh.map(x=>x.nome))].join(', ')+')':''}\n\n`+
  (ev_.length?`♻️ Dá pra evoluir: ${ev_.slice(0,5).map(p=>p.nome).join(', ')} (manda */evoluir ${ev_[0].nome.toLowerCase()}*)\n`:'')+(ult?`🕘 Últimos: ${ult}\n`:'')+`\nManda *${CFG.CMD_DEX} completo* pra ver a Pokédex inteira 📋`+dexLink(a);};
// v2.16: /dex completo → todas as espécies capturadas, na ordem da Pokédex (com quantas vezes e shiny)
const textoDexCompleto=a=>{const c=daDex(a),nm=nomeVer(a,'Treinador');
 if(!c.length)return CAB+`📘 *${nm}*, sua Pokédex ainda está vazia.`;
 const tem=new Set(doJogador(a).map(x=>x.n)),por={};for(const x of c){const e=por[x.n]||(por[x.n]={n:x.n,nome:x.nome,s:0});if(x.s)e.s++;}
 const l=Object.values(por).sort((x,y)=>x.n-y.n),ls=l.map(e=>`${String(e.n).padStart(4,'0')} ${e.nome}${e.s?' ✨':''}${tem.has(e.n)?'':' ▫️'}`);
 return CAB+`📘 *POKÉDEX COMPLETA DE ${nm.toUpperCase()}*\n${ls.length}/${liberados().length} espécies\n${l.some(e=>!tem.has(e.n))?'_▫️ já teve, mas evoluiu ou trocou_\n':''}\n`+ls.join('\n');};
// v3.95: /meuspkm → só o que está com a pessoa agora
const textoMeus=(a,a_)=>{const c=doJogador(a),nm=nomeVer(a,'Treinador');
 if(!c.length)return CAB+`🎒 *${nm}* ainda não tem nenhum Pokémon.`+(loja().comeco&&!a_?'\n🌱 Manda */comecar* e escolhe o seu primeiro, de graça!':'');
 const por={};for(const x of c){const e=por[x.n]||(por[x.n]={n:x.n,nome:x.nome,q:0,s:0,k:[]});e.q++;if(x.s)e.s++;if(x.nk)e.k.push(x.nk);}
 const ev_=podeEvoluir(a),ls=Object.values(por).sort((x,y)=>x.n-y.n).map(e=>`• ${e.nome}${e.q>1?` ×${e.q}`:''}${e.s?` ✨${e.s>1?e.s:''}`:''}${e.k.length?` · 🏷️ ${e.k.join(', ')}`:''}`);
 return CAB+`🎒 *POKÉMON DE ${nm.toUpperCase()}*\n${c.length} com ${a_?'a pessoa':'você'} agora · 🍬 ${doces(a)} ${doces(a)===1?'doce':'doces'}\n\n`+ls.join('\n')+(ev_.length?`\n\n♻️ Dá pra evoluir: ${ev_.slice(0,5).map(p=>p.nome).join(', ')}`:'')+(a_?'':`\n\nEvoluir e trocar mudam esta lista. A *${CFG.CMD_DEX}* guarda tudo que você já teve.`);};
// v3.66: presente não entra no ranking (v3.67: só se foi dado "valendo")
// empate: quem chegou primeiro nos pontos
// v3.92: o dono joga, mas não entra no ranking nem no pódio
const ehDono=a=>a===(localStorage.malori_caca_eu||'Gabriel');
const rankSemana=(ini=inicioSemana(),fim=Infinity)=>{const r={};
 for(const c of capturas().filter(x=>!ehDono(dono0(x))).filter(x=>x.ts>=ini&&x.ts<fim&&!x.ev&&(!x.g||x.p>0))){const k=dono0(c),x=r[k]||(r[k]={pts:0,cap:0,sh:0,ult:0});x.pts+=c.p;x.cap++;x.ult=Math.max(x.ult,c.ts);if(c.s)x.sh++;}
 return Object.entries(r).sort((a,b)=>b[1].pts-a[1].pts||a[1].ult-b[1].ult);};
const textoTop=()=>{const top=rankSemana().slice(0,10);
 if(!top.length&&capturas().some(c=>c.ts>=inicioSemana()&&!c.ev&&!c.g))return CAB+'🏆 Só o dono do grupo capturou nesta semana, e ele não entra no ranking. O primeiro lugar tá livre!';
 if(!top.length)return CAB+'🏆 Ninguém capturou nada nesta semana ainda. O próximo Pokémon selvagem pode ser seu!';
 const med=['🥇','🥈','🥉'];
 return CAB+'🏆 *RANKING DA CAÇA · SEMANA*\n_(zera toda segunda às 00h)_\n\n'+top.map(([n,x],i)=>`${med[i]||(i+1)+'.'} ${nomeVer(n)} · *${x.pts} ${x.pts===1?'pt':'pts'}* (${x.cap} ${x.cap===1?'captura':'capturas'}${x.sh?' · ✨'+x.sh:''})`).join('\n');};

// ---------- v3.60: MALORI TCG (grupo da loja), controlado pelo menu ----------
// meu = aceita /spawnpkm malori · auto = aparece sozinho, até "dia" vezes por dia, em horários sorteados dentro da janela.
// conta = o seu spawn também vale na Pokédex e no ranking · dica = pista no meio do tempo se alguém tentou e ninguém acertou (vale nos dois grupos). O automático não usa o contador de mensagens nem mexe no horário do Trubby x Malori.
const LOJA='MALORI TCG',TRUBBY=CFG.GRUPO,KL='malori_caca_loja',LJ={DE:8,ATE:23,MAX:10,MIN_ENTRE:40,ATRASO:30};
const FICA=15; // v3.91: máximo de minutos que o Pokémon pode ficar no grupo (fmin e fmax, no menu; vale nos dois grupos)
const horaDia=(h,mais=0)=>{const d=new Date();d.setDate(d.getDate()+mais);d.setHours(h,0,0,0);return d.getTime();};
const loja=()=>{const o={meu:true,conta:true,dica:true,compra:true,campeao:true,sorteio:true,batalha:false,simul:1,bdia:3,comeco:false,ovo:true,vit:true,suico:true,raid:false,rdia:0,rhora:20,rch:25,gens:[],aviso:true,mov:true,movdia:3,faixa:30,fmin:CFG.FUGA_MIN/60,fmax:CFG.FUGA_MAX/60,auto:false,dia:3,prox:0,ult:0,...(jget(KL)||{})};o.hist=(o.hist||[]).filter(t=>t>=horaDia(0));o.gens=[...new Set(o.gens||[])].filter(g=>g>=1&&g<=9).sort((a,b)=>a-b);if(!o.gens.length)o.gens=[1,2,3,4,5,6,7,8,9];o.fmin=Math.max(1,Math.min(FICA,Math.round(+o.fmin)||2));o.fmax=Math.max(o.fmin,Math.min(FICA,Math.round(+o.fmax)||4));return o;};
// divide o que falta do dia pelos que faltam e sorteia dentro do primeiro pedaço
const lojaHora=o=>{const falta=o.dia-o.hist.length,ini=Math.max(Date.now(),horaDia(LJ.DE),(o.ult||0)+LJ.MIN_ENTRE*60000),fim=horaDia(LJ.ATE);
 if(falta>0&&ini<fim)return ini+Math.random()*(fim-ini)/falta;
 return horaDia(LJ.DE,1)+Math.random()*(LJ.ATE-LJ.DE)*3600000/o.dia;};
// v3.70: faixa de horário avisada no grupo: começa no múltiplo do intervalo (16h32 com 30 min = 16h30 a 17h; com 5 = 16h30 a 16h35)
const FAIXAS=[5,10,15,20,30,60];
const faixaDe=(t,min)=>{const d=new Date(t);d.setMinutes(Math.floor(d.getMinutes()/min)*min,0,0);return [d.getTime(),d.getTime()+min*60000];};
const h_=t=>{const d=new Date(t),m=d.getMinutes();return d.getHours()+'h'+(m?String(m).padStart(2,'0'):'');};
// marca a aparição que acabou de sair e já define a próxima, pra o aviso e o horário de verdade serem o mesmo. auto = foi a automática
const lojaFecha=auto=>{const o=loja();o.ult=Date.now();if(auto){o.hist.push(o.ult);o.prox=o.auto?lojaHora(o):0;}
 else if(o.auto&&o.prox<o.ult+LJ.MIN_ENTRE*60000)o.prox=o.ult+LJ.MIN_ENTRE*60000;
 if(o.auto&&o.prox>=horaDia(LJ.ATE)&&o.prox<horaDia(LJ.DE,1))o.prox=lojaHora(o);
 if(o.auto&&o.aviso&&o.prox)o.prox=Math.min(o.prox,faixaDe(o.prox,o.faixa)[1]-120000); // folga de 2 min pra aparecer ainda dentro da faixa
 jset(KL,o);return o;};
const textoProximo=o=>{if(!o||!o.auto||!o.aviso||!o.prox)return '';const [a,b]=faixaDe(o.prox,o.faixa);return `\n\n⏰ O próximo aparece ${new Date(a).toDateString()===new Date().toDateString()?'':'amanhã, '}*entre ${h_(a)} e ${h_(b)}*.`;};
const lojaMuda=x=>{const a=loja(),o={...a,...x};o.dia=Math.max(1,Math.min(LJ.MAX,Math.round(+o.dia)||1));o.simul=Math.max(1,Math.min(5,Math.round(+o.simul)||1));o.bdia=Math.max(1,Math.min(10,Math.round(+o.bdia)||3));o.rdia=((Math.round(+o.rdia)||0)+7)%7;o.rhora=Math.max(9,Math.min(22,Math.round(+o.rhora)||20));o.rch=Math.max(10,Math.min(60,Math.round(+o.rch)||25));o.movdia=Math.max(1,Math.min(6,Math.round(+o.movdia)||3));if(!FAIXAS.includes(+o.faixa))o.faixa=30;if('fmin' in x&&o.fmax<o.fmin)o.fmax=o.fmin;if('fmax' in x&&o.fmin>o.fmax)o.fmin=o.fmax;
 // mudar só a quantidade não mexe no horário de hoje já avisado, se ele ainda couber
 const vale=!('auto' in x)&&a.auto&&a.prox>Date.now()&&a.prox<horaDia(LJ.ATE)&&o.hist.length<o.dia;if('auto' in x||('dia' in x&&!vale))o.prox=o.auto?lojaHora(o):0;jset(KL,o);ev('MALORI TCG: meu '+(o.meu?'ligado':'desligado')+(o.conta?'':' (sem contar)')+' · dica '+(o.dica?'ligada':'desligada')+' · automático '+(o.auto?'ligado, '+o.dia+' por dia, próximo '+new Date(o.prox).toLocaleString('pt-BR'):'desligado'));return o;};
const temLeilao=()=>{try{const l=W.__leilao;return !!l&&!l.log().cancelado&&l.bloqueiaCaca();}catch(e){return false;}};
// v4.22: extra por movimento. Cada pessoa vale 1 ponto a cada PASSO min (e no máximo TETO), nos últimos JANELA min; precisa de PESSOAS diferentes. A meta é sorteada, então ninguém sabe quando vem.
// zero = daqui pra frente é que conta (muda quando sai um extra) · sai = hora sorteada pra aparecer
const KMV='malori_caca_movimento',MV={JANELA:90,PASSO:2,TETO:8,PESSOAS:4,DE:25,ATE:40,MAIS:8,ESPERA:6};
const metaMov=n=>Math.round(MV.DE+Math.random()*(MV.ATE-MV.DE))+n*MV.MAIS;
const movEst=()=>{const o={zero:0,meta:0,sai:0,...(jget(KMV)||{})},n=(o.hist||[]).length;o.hist=(o.hist||[]).filter(t=>t>=horaDia(0));if(!o.meta||o.hist.length<n){o.meta=metaMov(o.hist.length);jset(KMV,o);}return o;};
const contaMov=m=>{if(!m||!m.id||m.id.fromMe||m.isForwarded)return false;if(['sticker','ptt'].includes(m.type))return true;if(m.type!=='chat')return false;const t=String(m.body||'').trim(),G=W.__guarda;if(!t||t.includes('🤖')||/https?:\/\/|www\.|chat\.whatsapp|wa\.me/i.test(t))return false;return !(G&&(G.anuncio&&G.anuncio(t)||G.venda&&G.venda(t)));};
const movimento=()=>{const o=movEst(),q={};let ch=null;try{ch=dados()&&NU().chatPor(LOJA);}catch(e){}if(!ch||!ch.msgs)return {pts:0,gente:0,...o};const de=Math.max(o.zero,Date.now()-MV.JANELA*60000);
 for(const m of ch.msgs.getModelsArray().filter(m=>m.t*1000>de&&contaMov(m)).sort((a,b)=>a.t-b.t)){const k=String((m.author&&m.author.user)||(m.senderObj&&m.senderObj.id&&m.senderObj.id.user)||'?'),x=q[k]||(q[k]={u:0,n:0});if(m.t*1000-x.u<MV.PASSO*60000)continue;x.u=m.t*1000;x.n=Math.min(MV.TETO,x.n+1);}
 const l=Object.values(q);return {pts:l.reduce((a,x)=>a+x.n,0),gente:l.length,...o};};
// só com o automático ligado, longe do anterior e sem atrapalhar o horário já avisado do próximo
let movUlt=0;
const movNaHora=()=>{const o=loja(),t=Date.now();if(!o.auto||!o.mov||t-movUlt<15000)return false;movUlt=t;const m=movEst();
 if(m.hist.length>=o.movdia||t-(o.ult||0)<LJ.MIN_ENTRE*60000||(o.prox>t&&o.prox-t<(LJ.MIN_ENTRE+o.fmax+3)*60000)||t>=o.prox||temLeilao())return false;
 if(!m.sai){const x=movimento();if(x.pts<m.meta||x.gente<MV.PESSOAS)return false;m.sai=t+Math.random()*MV.ESPERA*60000;jset(KMV,m);ev('grupo animado ('+x.pts+' pontos, '+x.gente+' pessoas): vai aparecer um extra');return false;}
 if(t<m.sai)return false;if(t-m.sai>LJ.ATRASO*60000){m.sai=0;jset(KMV,m);return false;}return true;};
const movFecha=saiu=>{const m=movEst();m.sai=saiu?0:Date.now()+CFG.ADIA_MIN*60000;if(saiu){m.hist.push(Date.now());m.zero=Date.now();m.meta=metaMov(m.hist.length);}jset(KMV,m);};
// está na hora? (PC desligado ou pausa na hora: sorteia outro horário em vez de soltar atrasado)
const lojaNaHora=()=>{const o=loja(),t=Date.now();if(!o.auto)return false;
 if(!o.prox||t-o.prox>LJ.ATRASO*60000||(t>=o.prox&&(o.hist.length>=o.dia||t<horaDia(LJ.DE)||t>=horaDia(LJ.ATE)))){o.prox=lojaHora(o);jset(KL,o);return false;}
 if(t<o.prox)return false;
 if(temLeilao()){o.prox=t+LJ.ATRASO*60000;jset(KL,o);return false;}
 return true;};

// ---------- v3.71: registro das aparições ----------
// vai na mesma fila da planilha. Começa com ZERADEX de propósito: as fórmulas das abas Ranking e Caça já deixam essas linhas de fora, e "registro" não é jogador, então não zera ninguém.
const registrar=({grupo,como,sp,pegou,quantos,seg})=>{const f=jget(FILA)||[];f.push({autor:'ZERADEX',pts:0,pk:['CAÇA','registro',grupo===LOJA?LOJA:'Trubby',como,sp.pk.nome,NOME_RAR[sp.r]+(sp.shiny?' shiny':''),pegou?'capturado':'fugiu',quantos,seg].join(' · '),ts:Date.now()});jset(FILA,f);};
// quantas pessoas diferentes tentaram: pelos dados do WhatsApp; se não der, pelo que apareceu na tela
const tentaram=(ini,antes,naTela)=>{let l=null;try{l=depoisDados(ini,antes);}catch(e){}return l?new Set(l.filter(m=>tentou(String(m.body||''))).map(m=>m.id.fromMe?'eu':String((m.author&&m.author.user)||m.id.id))).size:naTela.size;};

// ---------- a aparição ----------
const C=W.__caca={on:false,v:'1.1',CFG,sortear,montar,rar,est,textoDex,textoDexCompleto,textoMeus,dexDe:(q,j,m)=>dexDe(q,j,m),textoTop,acertou,loja,movimento:()=>movimento(),lojinha:{itensDe:j=>itensDe(j),ovoDe:j=>ovoDe(j),aquece:j=>aquece(j),da:(j,q)=>darDoces(j,q)},dexo:{ler:()=>lerDex(),assina:(k,t)=>assina(k,t),manda:()=>dexManda(true),regras:()=>dexRegras(),status:()=>dexStatus(),url:'https://gabmaloristore-ops.github.io/malori-whatsapp/dex/'},prepararPresente:x=>prepararPresente(x),lojaMuda,GENS,liberados,LOJA:LJ,FAIXAS,FICA,sorteio:{quemLeva,sortearAcerto},textoProximo,lojaFecha,nomeFeio:n=>nomeFeio(n),
 // botão do menu: o mesmo que /spawnpkm malori. Devolve o motivo se não der
 lojaSolta:()=>{if(!loja().meu)return 'O seu spawn está desligado.';if(C.on||W.__kdpkm?.on)return 'Já tem um jogo rodando no grupo. Tenta daqui a pouco.';if(NU()&&NU().parado('caca'))return 'A Caça Pokémon está desligada no menu.';if(NU()&&NU().pausa())return 'Está tudo pausado.';ev('dono pediu spawn pelo menu');cacar('dono',{teste:LOJA});return '';}};
const podeSemTela=()=>DIR()&&!NU().parado('caca')&&!NU().pausa();
const ocupado=()=>C.on||W.__kdpkm?.on||!livre();
const KSO='malori_caca_solto'; // aparição em andamento: se a página recarregar no meio, o tick fecha
const cacar=async(motivo,f)=>{
 C.on=true;
 // v2.70: /spawnpkm malori → esta aparição roda no MALORI TCG, a pedido do dono (v3.66: conta, a não ser que a chave esteja desligada ou o comando termine em "teste")
 // v3.60: f.loja → automático do MALORI TCG: conta captura, mas o horário fica no estado da loja
 const TESTE=!!(f&&f.teste),AUTOL=!!(f&&f.loja),EXTRA=!!(f&&f.extra),VALE=!TESTE||(loja().conta&&!f.semContar),G0=CFG.GRUPO;let postou=false,fechado=false;
 // v0.6: espera a tela (até 90 s) pelo Núcleo; se não der, adia (antes tomava a tela à força)
 let pegou=false;
 let semTela=podeSemTela(); // v4.21: com a foto direta, a aparição inteira roda sem usar a tela
 if(semTela)pegou=true;
 else if(NU())pegou=await NU().esperar('caca',4,{timeout:90000});
 else{const ms=W.__ms;for(let i=0;i<90&&(ms?.busy||W.__kdpkm?.on);i++)await S(1000);if(ms)ms.busy=true;pegou=true;}
 if(!pegou&&(TESTE||AUTOL)){if(EXTRA)movFecha(false);else if(AUTOL){const o=loja();o.prox=Date.now()+CFG.ADIA_MIN*60000;jset(KL,o);}C.on=false;ev('não apareceu no MALORI TCG ('+motivo+'): tela ocupada ou scripts pausados');return;}
 if(!pegou){const e=est();e.adiado=Date.now()+CFG.ADIA_MIN*60000;salvarEst(e);C.on=false;
  ev('não apareceu ('+motivo+'): tela ocupada ou scripts pausados; tento de novo em '+CFG.ADIA_MIN+' min');return;}
 let sp=null,vencedor=null;
 if(TESTE||AUTOL)CFG.GRUPO=f.teste||LOJA;
 try{
  sp=sortear(f||{});const {pk,r,shiny}=sp;
  ev('APARECEU ('+motivo+') · '+pk.nome+' · '+r+(shiny?' · SHINY':'')+' (lista: '+lista().length+')');
  let foto=!!pk.n;
  if(foto)try{await pegarArte(pk.n,false);if(shiny)await pegarArte(pk.n,true).catch(()=>{});}catch(e){foto=false;ev('nao baixou a imagem: '+e);}
  const mandaT=async t=>{if(!semTela)return send(t);const x=await W.__hidetag.mandar(NU().chatPor(CFG.GRUPO),W.__hidetag.fim(t));if(!x||x.messageSendResult!=='OK')throw 'mensagem não confirmada';};
  if(semTela?!NU().chatPor(CFG.GRUPO):!await abrir())throw 'nao abriu o grupo';
  if(r==='lendario'){
   await mandaT(CAB+`⚠️ *ALGO GRANDE ESTÁ SE APROXIMANDO...*\nO chão está tremendo 🌋 Em ${CFG.AVISO_LENDARIO}s aparece um Pokémon *LENDÁRIO*. Fiquem de olho!`);
   await S(CFG.AVISO_LENDARIO*1000);if(!semTela)await abrir();
  }
  if(!semTela||noGrupo())for(const m of msgs())marcar(m.id); // o que foi dito antes da aparição não vale
  const ini=Date.now();
  const JAN=loja().sorteio&&dados()?CFG.SORTEIO_SEG:0,vistos={};let sorteados=[];
  const cap=CAB+(EXTRA?'🔥 O movimento do grupo atraiu mais um!\n\n':'')+`🌿 *UM POKÉMON SELVAGEM APARECEU!*\n${ICO_RAR[r]} Raridade: *${NOME_RAR[r]}*`+(shiny?'\n✨✨ *E ELE ESTÁ BRILHANDO! É SHINY!* ✨✨':'')+
   `\n\nPra capturar, é só *escrever o nome dele* aqui no grupo!`+(JAN?`\n🎲 Nos primeiros ${JAN} segundos, quem acertar até ${CFG.SORTEIO_JUNTO}s depois do primeiro também concorre.`:'')+`\n⏳ Corre, ele pode fugir a qualquer momento!`;
  let saiu=false;
  const antes=new Set(msgs().map(m=>m.id)),antesD=(()=>{try{return new Set(NU().chatPor(CFG.GRUPO).msgs.getModelsArray().map(m=>String(m.id.id)));}catch(e){return null;}})();
  // v0.8: a imagem colorida da captura já começa a ser montada agora (antes só depois do acerto, e demorava)
  const revelaP=foto?montar(sp,true).catch(e=>{ev('imagem da captura falhou: '+e);return null;}):null;
  if(foto&&semTela)try{await direta(CFG.GRUPO,await montar(sp,false),cap);saiu=true;}catch(e){if(await NU().esperar('caca',4,{timeout:60000})){semTela=false;if(!await abrir())throw 'nao abriu o grupo';}}
  if(foto&&!saiu&&!semTela)try{await sendFoto(await montar(sp,false),cap);saiu=true;}catch(e){ev('foto falhou ('+e+'), mandei so texto');await abrir();}
  if(!saiu){const L=norm(pk.nome).replace(/[^a-z]/g,'');
   await mandaT(cap+`\n\n🔎 Pista: ${(pk.tipos||[]).length?'tipo '+pk.tipos.join('/')+', ':''}começa com "${L[0].toUpperCase()}" e tem ${L.length} letras.`);}
  postou=true;jset(KSO,{g:CFG.GRUPO,auto:AUTOL&&!EXTRA,extra:EXTRA,ts:Date.now()});
  // o tempo de fuga só começa quando a mensagem aparece de verdade no grupo (foto pode demorar pra subir)
  const t0=Date.now();
  const chegou=()=>[...document.querySelectorAll('#main [role=row]')].some(r=>{const id=r.querySelector('[data-id]')?.getAttribute('data-id');
   return id&&!antes.has(id)&&/SELVAGEM APARECEU/.test(r.innerText)&&![...r.querySelectorAll('[aria-label]')].some(e=>/pendente/i.test(e.getAttribute('aria-label')));});
  // v0.8: espera no máximo 30 s (antes 180 s) e NÃO descarta mais os palpites: vale tudo que aparece DEPOIS da mensagem da aparição
  while(!semTela&&!chegou()&&Date.now()-t0<30000){await S(1000);if(!noGrupo())await abrir();}
  ev('mensagem no grupo depois de '+Math.round((Date.now()-t0)/1000)+'s'+(semTela||chegou()?'':' (não confirmei o envio, sigo assim mesmo)'));
  const desde=Date.now(),leva=acabou=>{const l=acertosDados(pk,ini,antesD,vistos,desde),q=quemLeva(l,JAN,desde,acabou,motivo==='dono'&&!!(f&&f.pk));if(!q)return null;sorteados=q.lista;if(!msgs().some(x=>x.id===q.x.id||(q.x.id&&x.id.includes(q.x.id))))ev('resposta certa lida pelos dados: não estava desenhada na tela');
    ev('acertaram: '+l.map(x=>x.j.nome+' ('+x.seg+'s)').join(', ')+(q.lista.length?' · sorteio':''));return q.x.j;};
  const fg=loja(),fuga=CFG.FUGA_TESTE||Math.round((fg.fmin+Math.random()*(fg.fmax-fg.fmin))*60);ev('tempo de fuga desta aparição: '+fuga+'s');
  const fim=Date.now()+fuga*1000;
  // só valem as mensagens que estão DEPOIS da aparição na conversa (a ordem da tela é a ordem em que chegaram)
  const depois=()=>{const rows=[...document.querySelectorAll('#main [role=row]')];let i=-1;rows.forEach((x,j)=>{if(/SELVAGEM APARECEU/.test(x.innerText)&&!antes.has(x.querySelector('[data-id]')?.getAttribute('data-id')))i=j;});
   return i<0?null:new Set(rows.slice(i+1).map(x=>x.querySelector('[data-id]')?.getAttribute('data-id')).filter(Boolean));};
  const ler=()=>{const ok=depois();for(const m of novas(ini)){if(ok&&!ok.has(m.id))continue;marcar(m.id);if(m.txt.includes('🤖')||/^\s*\//.test(m.txt))continue;chuta.push(m.txt);if(tentou(m.txt)||acertou(m.txt,pk))chutou.add(m.autor);if(acertou(m.txt,pk)){vencedor={nome:m.autor==='?'?'Alguém':m.autor,ids:[]};if(m.meu&&m.autor!=='?')localStorage.malori_caca_eu=m.autor;return;}}};
  // v3.67: se dá pra ler pelos dados, solta a tela enquanto espera (são até 4 min) e pega de novo só pra anunciar
  const lendo=()=>{try{return dados()&&!!depoisDados(ini,antesD);}catch(e){return false;}};
  if(semTela||lendo()){C.esperando=true;if(!semTela)soltar();}
  const chuta=[],chutou=new Set();let tela=!C.esperando;
  // v3.66: ninguém acertou até a metade: uma pista, respondendo a própria aparição (se já saiu sem foto, a pista já foi). v3.67: só se alguém tentou
  let falta=saiu&&loja().dica,meio=Date.now()+fuga*500;
  while(Date.now()<fim&&!vencedor){await S(1000);vencedor=leva(false);if(vencedor)break;
   if(falta&&Date.now()>=meio&&!(acertosDados(pk,ini,antesD,vistos,desde)||[]).length){falta=false;let tent=chuta.some(tentou);try{tent=tent||(depoisDados(ini,antesD)||[]).some(m=>tentou(String(m.body||'')));}catch(e){}if(!tent){ev('sem dica: ninguém tentou até a metade');continue;}try{const H=W.__hidetag,ch=dados()&&NU().chatPor(CFG.GRUPO),L=norm(pk.nome).replace(/[^a-z]/g,'');
     if(ch)await H.responder(ch.id._serialized,x=>x.id.fromMe&&!(antesD&&antesD.has(String(x.id.id)))&&/SELVAGEM APARECEU/.test(String(x.caption||x.body||'')),CAB+`💡 *Dica:* ${(pk.tipos||[]).length?'é do tipo '+pk.tipos.join('/')+', ':''}começa com "${L[0].toUpperCase()}" e tem ${L.length} letras. Ele ainda tá aqui!`);}catch(e){ev('dica não saiu: '+e);}continue;}
   if(!noGrupo()){if(tela)await abrir();continue;}if(!lendo())ler();}
  if(!vencedor){await S(3000);vencedor=leva(true);if(!vencedor&&noGrupo()&&!lendo())ler();}
  try{registrar({grupo:CFG.GRUPO,como:!VALE?'teste':TESTE||motivo==='dono'||motivo==='forçado'?'manual':EXTRA?'movimento':'automático',sp,pegou:!!vencedor,quantos:tentaram(ini,antesD,chutou),seg:Math.round((Date.now()-t0)/1000)});}catch(e){ev('aparição não registrada: '+e);}
  const dir=DIR();if(dir)C.esperando=false;
  if(!tela&&!dir){tela=await NU().esperar('caca',4,{timeout:90000});C.esperando=false;if(!tela)ev('tela ocupada na hora de anunciar: vai só em texto');}
  if(tela)await abrir();
  let fechou=false;if(TESTE||AUTOL){lojaFecha(AUTOL&&!EXTRA);if(EXTRA)movFecha(true);fechado=true;fechou=true;}
  const proximo=fechou?textoProximo(loja()):'';
  const anuncia=async t=>{if(tela)return send(t);const x=await W.__hidetag.mandar(NU().chatPor(CFG.GRUPO),W.__hidetag.fim(t));if(!x||x.messageSendResult!=='OK')throw 'anúncio não confirmado';};
  if(vencedor){
   const p=CFG.PTS[r]*(shiny?CFG.MULT_SHINY:1);
   const eu=vencedor.nome,novo=!especies(eu).has(pk.n);
   const pri=VALE&&!capturas().some(c=>dono0(c)===eu&&!c.g&&!c.ev&&diaSP(c.ts)===diaSP());if(VALE){guardar(vencedor,pk,r,shiny,p);aquece(vencedor);if(pri){darDoces(vencedor,DIA.PRI);anotar('1ª do dia',eu,pk.nome,'doces '+DIA.PRI);}}
   const esp=especies(eu).size,dc=doces(eu),rk=rankSemana(),pos=rk.findIndex(x=>x[0]===eu)+1;
   const txt=CAB+`🎉 *${nomeVer(eu)} CAPTUROU ${shiny?'UM ✨'+pk.nome.toUpperCase()+' SHINY✨':'o '+pk.nome.toUpperCase()}!*\n`+
    (sorteados.length?`🎲 No sorteio: ${sorteados.slice(0,8).map(x=>`${nomeVer(x.j.nome)} (${x.seg}s)`).join(', ')}${sorteados.length>8?` e mais ${sorteados.length-8}`:''}\n`:'')+
    (VALE?`${ICO_RAR[r]} ${NOME_RAR[r]} · +${p} ${p===1?'pt':'pts'}`+(novo?'\n🆕 Novo na Pokédex!':'')+
    `\n📘 Pokédex: ${esp}/${liberados().length}`+(pos?`\n🏅 ${pos}º no ranking da semana (${rk[pos-1][1].pts} ${rk[pos-1][1].pts===1?'pt':'pts'})`:'')+`\n🍬 ${dc} ${dc===1?'doce':'doces'}`+(pri?` (${DIA.PRI} a mais pela primeira do dia)`:'')+(evolucoes(pk).length&&dc>=custoEv(pk)?`: já dá pra */evoluir ${pk.nome.toLowerCase()}*`:podeNome(pk)&&dc>=NOMEAR?`: já dá pra dar um nome, */nomear ${pk.nome.toLowerCase()} Fulano*`:'')+`\n\n${VALE&&loja().comeco&&capturas().filter(c=>dono0(c)===eu&&!c.g&&!c.ev).length===1?(x=>x?x+'\n\n':'')([comecoDe(vencedor)&1?'':'🌱 Primeira captura! Manda */comecar* e escolhe mais um, de graça.',kantoTxt(vencedor)].filter(Boolean).join('\n\n')):''}Manda *${CFG.CMD_DEX}* pra ver sua coleção e *${CFG.CMD_TOP2}* pro ranking 🏆`:
    `${ICO_RAR[r]} ${NOME_RAR[r]}\n_(rodada de teste: não conta na Pokédex)_`)+proximo;
   let ok=false;
   const rev=revelaP&&await revelaP;
   if(rev&&dir)try{await direta(CFG.GRUPO,rev,txt);ok=true;}catch(e){}
   if(rev&&tela&&!ok)try{await sendFoto(rev,txt);ok=true;}catch(e){ev('imagem da captura falhou: '+e);await abrir();}
   if(!ok)await anuncia(txt);
   ev('CAPTURADO por '+eu+' · '+pk.nome+' +'+p);
  }else{
   await anuncia(CAB+`💨 O Pokémon selvagem *fugiu*! Ninguém conseguiu capturar.\nFica de olho na próxima aparição 👀`+(loja().comeco&&VALE?'\n🌱 Ainda não tem nenhum? Manda */comecar* e ganha o primeiro.':'')+proximo);
   ev('FUGIU · '+pk.nome);
  }
 }catch(e){ev('ERRO caça: '+e);}
 finally{C.esperando=false;jset(KSO,null);fimC=Date.now();nC=sp?sp.pk.n:0;
  if(TESTE){CFG.GRUPO=G0;if(postou&&!fechado)lojaFecha(false);soltar();C.on=false;ev('teste no '+f.teste+' terminou');return;}
  if(AUTOL){if(!semTela||noGrupo())for(const m of msgs())marcar(m.id);CFG.GRUPO=G0;if(postou&&!fechado){lojaFecha(!EXTRA);if(EXTRA)movFecha(true);}const o=loja();if(!postou&&EXTRA)movFecha(false);else if(!postou){o.prox=o.auto?Date.now()+LJ.ATRASO*60000:0;jset(KL,o);}soltar();C.on=false;ev('MALORI TCG: '+(postou?'apareceu':'não consegui postar')+' ('+o.hist.length+' de '+o.dia+' hoje)'+(o.prox?' · próximo '+new Date(o.prox).toLocaleString('pt-BR'):''));return;}
  const e=est();e.ultima=Date.now();e.msgs=0;e.proximo=sortearHora();e.hist.push(Date.now());delete e.adiado;
  if(!semTela||noGrupo())for(const m of msgs()){marcar(m.id);if(!e.vistas.includes(m.id))e.vistas.push(m.id);}
  salvarEst(e);soltar();C.on=false;
  if(CFG.AUTO_TRUBBY)ev('próxima por horário: '+new Date(e.proximo).toLocaleString('pt-BR'));
 }
};

// ---------- v3.66: dar um Pokémon ----------
const dados=()=>{const H=W.__hidetag;return !!(NU()&&NU().chatPor&&H&&H.ok&&H.ok());}; // dá pra ler e responder pelos dados do WhatsApp?
const nomeContato=(c,wid)=>nomeDe({id:{fromMe:false,id:''},senderObj:c,author:wid});
// acha a pessoa pelo pedaço do nome (ou 4 últimos números), entre quem já jogou e quem está nos dois grupos
const achaJogador=q=>{const k=limpa(norm(q)),C=W.require('WAWebCollections'),L=[],eus=new Set(NU().meusIds?NU().meusIds():[]);if(!k)throw 'Faltou dizer pra quem é.';
 const poe=(j,grupo,nomes)=>{const ja=L.find(x=>x.nome===j.nome||x.ids.some(i=>j.ids.includes(i)));if(ja){ja.nomes.push(...nomes);if(!ja.grupo)ja.grupo=grupo;ja.ids=[...new Set([...ja.ids,...j.ids])];if(!ja.ap)ja.ap=j.ap;}else L.push({...j,grupo,nomes});};
 for(const g of [LOJA,TRUBBY]){const ch=NU().chatPor(g),P=ch&&ch.groupMetadata&&ch.groupMetadata.participants;for(const p of P&&P.getModelsArray?P.getModelsArray():[]){const c=C.Contact.get(p.id)||{};if(c.isMe||eus.has(soNum(p.id.user))||idsDe(c,p.id).some(i=>eus.has(i)))continue;
   poe({nome:nomeContato(c,p.id),ids:idsDe(c,p.id),ap:apelido(c)},g,[c.name,c.pushname,c.notifyName]);}}
 for(const x of capturas())poe({nome:x.a,ids:x.u||(/^\+/.test(x.a)?[soNum(x.a)]:[]),ap:x.ap||''},'',[x.ap]);
 const nm=j=>[j.nome,...j.nomes].filter(Boolean).map(x=>limpa(norm(x))),fins=j=>j.ids.filter(i=>i[0]!=='l');
 let a=L.filter(j=>limpa(norm(j.nome))===k);if(!a.length)a=L.filter(j=>nm(j).some(n=>n.includes(k))||(/^\d{4,}$/.test(k)&&fins(j).some(i=>i.endsWith(k))));
 if(!a.length)throw 'Não achei "'+q+'" entre quem está nos grupos.';if(a.length>1)throw 'Achei mais de um: '+a.slice(0,8).map(j=>j.nome).join(', ')+(a.length>8?'...':'')+'. Escreve um pedaço maior do nome.';return a[0];};
// v3.83: Pokédex de outra pessoa, pro dono. q = pedaço do nome ou final do número, com "completo" no fim pra listar todos. j = pessoa já achada (marcada no grupo)
const dexDe=(q,j,meus)=>{q=norm(q).trim();const m=q.match(/^(.*?)\s*\b(completo|completa|tudo|todos)$/),tudo=!!m;if(m)q=m[1];q=q.replace(/^(do|da|de)\s+/,'').trim();
 const l=capturas(),k=limpa(q);let a='';
 if(!j){if(!k)return meus?'De quem? Ex.: /meuspkm ricardo':'De quem? Ex.: /dex ricardo · /dex ricardo completo';
  const js=[...new Set(l.map(x=>x.a))],nms=n=>[n,...l.filter(x=>x.a===n&&x.ap).map(x=>x.ap)].map(x=>limpa(norm(x))),fim=n=>/^\d{4,}$/.test(k)&&[n,...l.filter(x=>x.a===n).flatMap(x=>(x.u||[]).filter(i=>i[0]!=='l'))].some(i=>soNum(i).endsWith(k));
  let ns=js.filter(n=>limpa(norm(n))===k);if(!ns.length)ns=js.filter(n=>nms(n).some(x=>x.includes(k))||fim(n));
  if(ns.length>1)return 'Achei mais de um: '+ns.slice(0,8).join(', ')+(ns.length>8?'...':'')+'. Escreve um pedaço maior do nome.';
  if(ns.length)a=ns[0];else try{j=achaJogador(q);}catch(e){return String(e&&e.message||e);}}
 if(!a){const c=l.find(x=>x.a===j.nome||(x.u||[]).some(i=>j.ids.includes(i)));if(!c)return `📘 *${/^\+/.test(j.nome)?pNome(j.ap,'Final '+soNum(j.nome).slice(-4)):pNome(j.nome,'Essa pessoa')}* ainda não tem nenhum Pokémon.`;a=c.a;}
 return meus?textoMeus(a,true):tudo?textoDexCompleto(a):textoDex(a,true).replace(/ \(manda \*\/evoluir [^)]*\)/,'').replace(`*${CFG.CMD_DEX} completo*`,`*${CFG.CMD_DEX} ${q||'nome'} completo*`);};
// "charizard shiny", "raro", "" (sorteia). O shiny do presente só vem se pedir
const lePk=arg=>{const f={},resto=[];for(const a of arg){if(a==='valendo')f.conta=true;else if(a==='shiny'||a==='brilhante')f.shiny=true;else if(/^(max|maximo|maxima)$/.test(a))f.iv=[31,31,31,31,31,31];else if(RARS[a])f.r=RARS[a];else if(!/^(um|uma|o|a|iv|ivs)$/.test(a))resto.push(a);}
 if(resto.length){f.pk=achaPk(resto.join(' '));if(!f.pk)throw 'Não achei o Pokémon "'+resto.join(' ')+'" na lista.';}return f;};
// confere tudo antes; devolve o resumo e a função que entrega
const prepararPresente=({quem,j,pk,grupo,conta})=>{if(!dados())throw 'O WhatsApp Web ainda não está pronto. Tenta de novo em 1 minuto.';const f=lePk(norm(pk).trim().split(/\s+/).filter(Boolean));if(conta)f.conta=true;const al=j||achaJogador(quem),g=grupo||al.grupo||LOJA;
 return {nome:al.nome,grupo:g,oque:(f.pk?f.pk.nome:f.r?'um '+NOME_RAR[f.r].toLowerCase()+' sorteado':'um sorteado')+(f.shiny?' ✨shiny':'')+(f.iv?' com IV máximo':''),conta:!!f.conta,vai:()=>presentear(unir(al.nome,al.ids,al.ap),f,g)};};
const presentear=async(j,f,grupo)=>{if(C.on)throw 'Tem um Pokémon solto agora. Tenta de novo quando a caçada acabar.';
 C.on=true;let tela=false;const G0=CFG.GRUPO;
 try{const dir=podeSemTela();tela=!dir&&await NU().esperar('caca',4,{timeout:90000});if(!tela&&!dir)throw 'Não entreguei: a tela ficou ocupada ou está tudo pausado. Tenta de novo daqui a pouco.';
  const s=sortear(f),pk=s.pk,r=s.r,shiny=!!f.shiny,novo=!especies(j.nome).has(pk.n),mo=f.motivo||{};
  const p=f.conta?CFG.PTS[r]*(shiny?CFG.MULT_SHINY:1):0;guardar(j,pk,r,shiny,p,true,{iv:f.iv});darDoces(j,mo.doces);ev('PRESENTE · '+pk.nome+(shiny?' shiny':'')+' pra '+j.nome);
  const esp=especies(j.nome).size,txt=CAB+(mo.antes||'')+`🎁 *${nomeVer(j.nome)} GANHOU ${shiny?'UM ✨'+pk.nome.toUpperCase()+' SHINY✨':'UM '+pk.nome.toUpperCase()}!*\n${mo.linha===''?'':(mo.linha||'Presente da malori TCG 💚')+'\n'}${ICO_RAR[r]} ${NOME_RAR[r]}`+(p?` · +${p} ${p===1?'pt':'pts'} no ranking`:'')+(mo.doces?`\n🍬 Mais ${mo.doces} doces`:'')+(novo?'\n🆕 Novo na Pokédex!':'')+`\n📘 Pokédex: ${esp}/${liberados().length}\n\nManda *${CFG.CMD_DEX}* pra ver sua coleção`+(mo.fim||'');
  CFG.GRUPO=grupo;let como='com foto';
  try{const img=mo.montar?await mo.montar({pk,r,shiny}):await montar({pk,r,shiny},true,mo.titulo||'PRESENTE!');if(dir)await direta(grupo,img,txt);else{if(!await abrir())throw 'nao abriu o grupo';await sendFoto(img,txt);}}
  catch(e){ev('foto do presente falhou: '+e);como='sem foto';const ch=NU().chatPor(grupo);
   try{const x=await W.__hidetag.mandar(ch,W.__hidetag.fim(txt));if(!x||x.messageSendResult!=='OK')throw 'não confirmado';}catch(e2){return `⚠️ ${pk.nome} guardado na Pokédex de ${j.nome}, mas o aviso não saiu no ${grupo}.`;}}
  return `🎁 ${pk.nome}${shiny?' ✨shiny':''} entregue pra ${j.nome} no ${grupo} (${como}${f.iv?', IVs no máximo':''}${p?`, +${p} no ranking`:''}).`;
 }finally{CFG.GRUPO=G0;if(tela)soltar();C.on=false;}};
// v3.97: doces ganhos em batalha e ginásio, somados por pessoa: [{a,u,q}]
const KD_='malori_caca_doces_batalha',docesBat=a=>(jget(KD_)||[]).reduce((s,x)=>s+(x.a===a?x.q:0),0);
const darDoces=(j,q)=>{if(!q)return;const l=jget(KD_)||[],x=l.find(x=>x.a===j.nome||(x.u||[]).some(i=>(j.ids||[]).includes(i)));if(x)x.q+=q;else l.push({a:j.nome,u:j.ids||[],q});jset(KD_,l);};
// ---------- v4.16: lojinha de doces (compra pela página da Pokédex) ----------
// Item é comprado uma vez e fica pra sempre; a fruta é de todos. Ovo: um por dia e um de cada vez. Qualquer ovo choca um Pokémon na primeira forma, sem lendário: a raridade do ovo só muda a força (decisão do dono)
// Ovo: {a,u,r:0 a 2,ini,ate,ok:quando chocou}. Nem ovo nem item dão ponto no ranking. A força nunca é citada em mensagem com número
const KIT='malori_caca_itens',KOV='malori_caca_ovos',LOJINHA={it:{erva:8,lente:10,faixa:12,espinho:12,garra:14,sino:14,sobras:15,cinto:16},ovo:[4,12,30],h:[12,24,48],tira:3,tp:{q:18,h:24}},IT_NOME={faixa:'Faixa',sobras:'Sobras',lente:'Lente',erva:'Erva',sino:'Sino',cinto:'Cinto',garra:'Garra',espinho:'Espinho'},OVO_NOME=['comum','incomum','raro','de tipo'],OVO_MAX=[1,2,4,2],OVO_SHINY=[180,160,120,160]; // caça: CFG.SHINY
// ordem dos itens no link da batalha (um bit cada): só acrescentar no fim, a página usa a mesma
const IT_BIT=['faixa','sobras','lente','erva','sino','cinto','garra','espinho'],TIPO_TXT=['Normal','Lutador','Voador','Venenoso','Terrestre','Pedra','Inseto','Fantasma','Aço','Fogo','Água','Planta','Elétrico','Psíquico','Gelo','Dragão','Sombrio','Fada'];
// quem pode nascer: primeira forma entre as gerações liberadas, sem lendário
const filhotes=()=>{const L=liberados(),filho=new Set(L.flatMap(p=>evolucoes(p).map(e=>e.n)));return L.filter(p=>rar(p)!=='lendario'&&!filho.has(p.n));},doTipo=(p,i)=>(p.tipos||[]).some(t=>norm(t)===norm(TIPO_TXT[i]));
// vitrine: 4 Pokémon por dia, iguais pra todo mundo. Um por pessoa por dia
const KVT='malori_caca_vitrine',KVC='malori_caca_vitrine_comprou',VIT={comum:8,incomum:20,raro:45};
const vitrine=()=>{const d=diaSP(),o=jget(KVT),L=liberados();if(o&&o.d===d&&o.l.every(n=>L.some(p=>p.n===n)))return o.l.map(n=>L.find(p=>p.n===n));const ant=(o&&o.l)||[],l=[];for(const r of ['comum','comum','incomum','raro']){const c=L.filter(p=>rar(p)===r&&!l.includes(p)),b=c.filter(p=>!ant.includes(p.n)),p=rnd(b.length?b:c);if(p)l.push(p);}if(l.length)jset(KVT,{d,l:l.map(p=>p.n)});return l;};
// v4.27: doce do dia (pedido pela página) e doce da plateia. KDI: [{a,u,d:dia do último,s:dias seguidos (1 a 7),pl:dia do último doce da plateia}]
const KDI='malori_caca_dia',KPT='malori_caca_plateia',DIA={Q:1,CADA:7,MAIS:3,PRI:2},PLAT={Q:1,MIN:3,ESPERA:20000,VALE:15*60000};
const diaDe=j=>dele(KDI,j)[0]||{d:0,s:0,pl:0},diaPoe=(j,m)=>jset(KDI,[...(jget(KDI)||[]).filter(x=>!dele(KDI,j).some(y=>y.a===x.a)),{...diaDe(j),...m,a:j.nome,u:j.ids||[]}]);
// t = hora em que a pessoa tocou: se o PC estava desligado, vale o dia do toque
const pegaDia=(eu,t)=>{const d=diaSP(Math.min(+t||0,Date.now())),x=diaDe(eu);if(d<=x.d)return [0,'O doce de hoje você já pegou. Amanhã tem mais!'];const s=x.d===d-1?x.s%DIA.CADA+1:1,q=DIA.Q+(s===DIA.CADA?DIA.MAIS:0);diaPoe(eu,{d,s,h:[...(x.h||(x.d?[x.d]:[])),d].slice(-500)});darDoces(eu,q);return [1,s===DIA.CADA?`${q} doces! Você veio ${DIA.CADA} dias seguidos.`:`Mais ${q} doce! Volta amanhã.`];};
// v4.32: Pioneiro de Kanto (regra do dono, em teste: pode ficar mais fácil, nunca mais difícil). KMD: [{a,u,m:'pio1',t}]
const KMD='malori_caca_medalhas',PIO={N:40,D:43,DE:Math.floor(Date.UTC(2027,0,1,12)/864e5),ATE:Math.floor(Date.UTC(2027,1,26,12)/864e5)},temPio=j=>dele(KMD,j).some(x=>x.m==='pio1');
const pioDe=j=>[[...especies(j.nome)].filter(n=>n<=GENS[0][1]&&rar(lista().find(p=>p.n===n)||{})!=='lendario').length,(diaDe(j).h||[]).filter(d=>d>=PIO.DE&&d<=PIO.ATE).length];
let pioVez=0;const pioTick=async()=>{const h=new Date().getHours();if(Date.now()-pioVez<60000||diaSP()>PIO.ATE||h<8||h>=23||C.on||respondendo||!dados()||NU().pausado()||NU().parado('caca')||NU().leilaoRodando())return;pioVez=Date.now();
 for(const x of jget(KDI)||[]){const j=jog(x);if((x.h||[]).length<PIO.D||temPio(j))continue;const [e,d]=pioDe(j);if(e<PIO.N||d<PIO.D)continue;jset(KMD,[...(jget(KMD)||[]),{a:j.nome,u:j.ids||[],m:'pio1',t:Date.now()}]);ev('MEDALHA · Pioneiro de Kanto · '+j.nome);anotar('medalha',j.nome,'Pioneiro de Kanto');
  await naoGrupo(LOJA,`🏅 *${nomeVer(j.nome).toUpperCase()} GANHOU A MEDALHA PIONEIRO DE KANTO!*\n\n${e} Pokémon diferentes e ${d} dias de doce do dia. Essa medalha só existe nesta geração e fica na Pokédex pra sempre. 👏`);return;}};
C.pio={de:n=>pioDe({nome:n,ids:[]}),tick:()=>{pioVez=0;return pioTick();},cfg:PIO};
// v4.28: quem pegou o doce do dia (/checkin e menu; só o dono vê). h = dias em que pegou
const checkin=()=>{const h=diaSP(),l=(jget(KDI)||[]).filter(x=>x.d).sort((a,b)=>b.s-a.s||a.a.localeCompare(b.a,'pt')),dt=d=>new Date(d*864e5+12*36e5).toLocaleDateString('pt-BR').slice(0,5),mes=x=>(x.h||[x.d]).filter(d=>d>h-30).length,g=n=>l.filter(x=>n?x.d===h-1:x.d===h),hj=g(0),on=g(1),fora=l.filter(x=>x.d<h-1&&x.d>h-15).sort((a,b)=>b.d-a.d);
 if(!l.length)return '📅 Ninguém pegou o doce do dia ainda.'+(dexStatus().ok?'':' A Pokédex online está desligada.');const li=x=>`• ${nomeVer(x.a)}: ${x.s===1?'1º dia':x.s+' dias seguidos'}, ${mes(x)} nos últimos 30`;
 return `📅 *DOCE DO DIA, ${dt(h)}*\n\n✅ *Pegaram hoje (${hj.length})*\n${hj.map(li).join('\n')||'Ninguém ainda.'}`+(on.length?`\n\n⏳ *Pegaram ontem e hoje ainda não (${on.length})*\n${on.map(li).join('\n')}`:'')+(fora.length?`\n\n💤 *Pararam*\n${fora.slice(0,20).map(x=>`• ${nomeVer(x.a)}: último em ${dt(x.d)}`).join('\n')}`:'');};
C.checkin=()=>({txt:checkin(),n:(jget(KDI)||[]).filter(x=>x.d===diaSP()).length});
// v4.28: Pokémon de começo. livre = qualquer um escolhe 1 (/comecar ou página); ini = inicial de Kanto, pra quem abre a Pokédex pelo ícone na tela do celular. KCO: [{a,u,c:'livre'|'ini',n,t}]
const KCO='malori_caca_comeco',COMECO={livre:[16,10,13,56],ini:[1,4,7]};
const comecoDe=j=>dele(KCO,j).reduce((s,x)=>s|(x.c==='ini'?2:1),0),comecoPks=c=>liberados().filter(p=>COMECO[c].includes(p.n)).sort((a,b)=>COMECO[c].indexOf(a.n)-COMECO[c].indexOf(b.n));
const comecar=(eu,n,c)=>{if(!loja().comeco)return [0,'O Pokémon de começo não está aberto agora.'];const pk=comecoPks(c).find(p=>p.n===n);if(!pk)return [0,'Escolhe um destes: '+comecoPks(c).map(p=>p.nome).join(', ')+'.'];const ja=dele(KCO,eu).find(x=>x.c===c);if(ja)return [0,`Você já escolheu o seu: ${(lista().find(p=>p.n===ja.n)||{}).nome||'outro'}. É um por pessoa.`];
 jset(KCO,[...(jget(KCO)||[]),{a:eu.nome,u:eu.ids||[],c,n:pk.n,t:Date.now()}]);guardar(eu,pk,rar(pk),false,0,true);anotar('começo',eu.nome,pk.nome,c);ev('COMEÇO · '+eu.nome+' · '+pk.nome);return [pk.n,`${pk.nome} agora é seu! Boa aventura.`];};
const comecoAcha=t=>{const k=norm(t).replace(/[^a-z]/g,'').replace(/^(eu)?(quero|queria|escolho|prefiro|podeser|vaiser|voude)?(o|a|um|uma)?(?=pid|cat|wee|man)/,''),l=comecoPks('livre');return k&&(l.find(p=>norm(p.nome)===k)||l.find(p=>k.length>4&&!/^mand/.test(k)&&lev(k,norm(p.nome))<=2))||null;};
// v4.29: /pidgey, /caterpie, /weedle e /mankey valem como /comecar e o nome. No MALORI TCG vale até só o nome, sem a barra, se a pessoa ainda não escolheu e a mensagem não pode ser palpite de uma caçada (fimC e nC: quando acabou a última e qual era)
let fimC=Date.now(),nC=0;const linkZap=t=>'https://wa.me/5511952977978?text='+encodeURIComponent(t),iniNomes=()=>comecoPks('ini').map(p=>p.nome).join(', ').replace(/, ([^,]*)$/,' ou $1');
const atalho=(t,m,g)=>{const k=loja().comeco&&t.length<12&&comecoPks('livre').find(p=>norm(p.nome)===t.replace(/^\//,''));if(!k)return t;if(t[0]!=='/'){if(!m||g!==LOJA||C.on||m.id.fromMe||m.t*1000<fimC+(nC===k.n?18e5:2e4))return t;const eu=quemMandou(m);if(eu.nome==='Alguém'||comecoDe(eu)&1)return t;}return '/comecar '+norm(k.nome);};
const kantoTxt=eu=>dexStatus().ok&&comecoPks('ini').length&&!(comecoDe(eu)&2)?`🎁 *Tem mais um de graça:* coloca a sua Pokédex na tela do celular e escolhe ${iniNomes()}. Toca aqui e envia:\n${linkZap('/entrar dex')}`:'';
const comecarGrupo=(eu,arg)=>{const nm=nomeVer(eu.nome,'Treinador'),pk=comecoAcha(arg),k=()=>{const x=kantoTxt(eu);return x?'\n\n'+x:'';};
 if(comecoDe(eu)&1){const x=dele(KCO,eu).find(x=>x.c==='livre');return `*${nm}*, você já escolheu o seu: *${(lista().find(p=>p.n===x.n)||{}).nome}*. É um por pessoa.`+k();}
 if(!pk)return `🌱 *${nm}, escolhe o seu primeiro Pokémon. É de graça!*\n\nManda aqui só um destes:\n${comecoPks('livre').map(p=>'/'+norm(p.nome)).join('\n')}`;
 const [ok,t]=comecar(eu,pk.n,'livre');return ok?`🌱 *${nm}, ${pk.nome} agora é seu!*`+k():t;};
const comecarCmd=(eu,arg)=>{if(!loja().comeco)return '🌱 O Pokémon de começo não está aberto agora.';const l=comecoPks('livre'),pk=comecoAcha(arg),ja=comecoDe(eu)&1;
 if(!ja&&!pk)return `🌱 *${nomeVer(eu.nome,'Treinador')}, escolhe o seu primeiro Pokémon!*\n\n${l.map(p=>'• '+p.nome).join('\n')}\n\nÉ de graça, um por pessoa. Responde só com o nome dele.`;
 const [ok,t]=ja?[0,'']:comecar(eu,pk.n,'livre');if(!ja&&!ok)return t;const x=dele(KCO,eu).find(x=>x.c==='livre'),nm=(lista().find(p=>p.n===x.n)||{}).nome,lk=dexStatus().ok?(dexEntrar(eu,'').match(/https:\S+/)||[''])[0]:'',ki=comecoPks('ini').length&&!(comecoDe(eu)&2)?comecoPks('ini').map(p=>p.nome).join(', ').replace(/, ([^,]*)$/,' ou $1'):'',ps=[];
 if(lk)ps.push(`Abre a sua Pokédex:\n${lk}`);if(lk&&ki)ps.push(`Na página, toca em *Colocar na tela do celular* e depois abre pelo ícone. Lá você ganha mais um: ${ki}.`);ps.push('No grupo, manda o nome certo quando um Pokémon aparecer.');
 return (ja?`Você já escolheu o seu: *${nm}*. É um por pessoa.`:`🌱 *${nomeVer(eu.nome,'Treinador')}, ${nm} agora é seu!*`)+'\n\n*Agora faz assim:*\n'+ps.map((x,i)=>`${i+1}. ${x}`).join('\n')+(lk?'\n\n🔒 O link é só seu: quem tiver ele mexe nos seus Pokémon.':'');};
// quem assistiu manda os pontos no fim da luta; com o resultado confirmado, o maior leva. Aqui só guarda ou recusa
const platPede=(eu,x,id)=>{const b=batalhas().find(b=>b.id===String(x.x)),p=Math.min(99,Math.floor(+x.n)||0);if(!b||b.c||b.fim&&Date.now()-b.fim>PLAT.VALE)return 'Essa batalha não vale mais doce.';if(mesmaPessoa(jog(b.x),eu)||b.y&&mesmaPessoa(jog(b.y),eu))return 'O doce da plateia é só pra quem assistiu.';if(p<PLAT.MIN)return `Precisa de ${PLAT.MIN} pontos ou mais.`;if(b.pl)return `${nomeVer(b.pl)} já levou o doce da plateia.`;
 const l=jget(KPT)||[];if(l.some(z=>z.b===b.id&&mesmaPessoa(jog(z),eu)))return 'Seus pontos já foram.';jset(KPT,[...l,{b:b.id,a:eu.nome,u:eu.ids||[],r:id,p,t:Date.now()}].slice(-60));return '';};
const platTick=()=>{const l=jget(KPT)||[];if(!l.length||!dados())return;const A=Date.now(),fora=new Set(),R=[];for(const id of new Set(l.map(x=>x.b))){const g=l.filter(x=>x.b===id).sort((a,b)=>b.p-a.p||a.t-b.t),bs=batalhas(),b=bs.find(b=>b.id===id),t0=Math.min(...g.map(x=>x.t));
  if(!b||b.c||!b.fim&&A-t0>PLAT.VALE){for(const x of g)R.push([x.r,0,'O resultado da luta não chegou, então não teve doce.',A]);fora.add(id);continue;}if(!b.fim||A-Math.max(b.fim,t0)<PLAT.ESPERA)continue;
  const v=g[0],j=jog(v),ja=diaDe(j).pl===diaSP();b.pl=v.a;salvaBat(bs);if(!ja){diaPoe(j,{pl:diaSP()});darDoces(j,PLAT.Q);anotar('plateia',v.a,'1º na plateia',id,'doces '+PLAT.Q);ev('PLATEIA · '+v.a+' · +'+PLAT.Q);}
  for(const x of g)R.push([x.r,x===v&&!ja?1:0,x!==v?`${nomeVer(v.a)} ficou em 1º, com ${v.p} pontos.`:ja?'Você ficou em 1º! O doce da plateia de hoje você já tinha ganhado.':'Você ficou em 1º e ganhou 1 doce!',A]);fora.add(id);}
 if(fora.size){jset(KPT,l.filter(x=>!fora.has(x.b)));jset(DEXO.KO,[...(jget(DEXO.KO)||[]),...R].slice(-40));dexManda(true).catch(()=>{});}};
const comprouHoje=j=>dele(KVC,j).some(x=>x.d===diaSP());
const comprarPk=(eu,n)=>{if(!loja().vit)return [0,'A vitrine ainda não abriu.'];const pk=vitrine().find(p=>p.n===n);if(!pk)return [0,'Esse Pokémon não está mais na vitrine.'];if(comprouHoje(eu))return [0,'É um Pokémon por dia. Amanhã a vitrine muda.'];const q=VIT[rar(pk)],f=semDoce(eu,q);if(f)return [0,f];const novo=!especies(eu.nome).has(pk.n);
 darDoces(eu,-q);jset(KVC,[...(jget(KVC)||[]).filter(x=>x.d===diaSP()),{a:eu.nome,u:eu.ids||[],d:diaSP()}]);guardar(eu,pk,rar(pk),false,0,true);anotar('vitrine',eu.nome,pk.nome,q+' doces');ev('VITRINE · '+eu.nome+' · '+pk.nome+' · '+q+' doces');return [pk.n,`${pk.nome} agora é seu!${novo?' Novo na sua Pokédex.':''}`];};
const dele=(k,j)=>(jget(k)||[]).filter(x=>x.a===j.nome||(x.u||[]).some(i=>(j.ids||[]).includes(i)));
const itensDe=j=>[...new Set(dele(KIT,j).map(x=>x.i))],ovoDe=j=>dele(KOV,j).find(x=>!x.ok),ovoHoje=j=>dele(KOV,j).some(x=>diaSP(x.ini)===diaSP());
const itLink=j=>{const v=itensDe(j).reduce((s,i)=>s|(IT_BIT.includes(i)?1<<IT_BIT.indexOf(i):0),0);return 'J'+B64_[v>>6]+B64_[v&63];};
const salvaOvo=(o,x)=>jset(KOV,(jget(KOV)||[]).map(y=>y.ini===o.ini&&y.a===o.a?{...y,...x}:y));
// captura, batalha vencida e ginásio vencido adiantam o ovo
const aquece=j=>{try{const o=ovoDe(j);if(o&&o.ate>Date.now())salvaOvo(o,{ate:o.ate-LOJINHA.tira*36e5});}catch(e){ev('ovo: '+e);}};
const semDoce=(j,q)=>{const d=doces(j.nome);return d<q?`Custa ${nDoces(q)} e você tem ${d}.`:'';};
const comprarItem=(eu,i)=>{const q=Object.hasOwn(LOJINHA.it,i)?LOJINHA.it[i]:0;if(!q)return [0,'Não achei esse item.'];if(itensDe(eu).includes(i))return [0,'Você já tem esse item.'];const f=semDoce(eu,q);if(f)return [0,f];
 jset(KIT,[...(jget(KIT)||[]),{a:eu.nome,u:eu.ids||[],i,ts:Date.now()}]);darDoces(eu,-q);anotar('item',eu.nome,IT_NOME[i],q+' doces');return [1,`${IT_NOME[i]} é sua pra sempre! Escolhe ela na montagem do time, na próxima batalha.`.replace('Sobras é sua','As Sobras são suas').replace('Escolhe ela','Já dá pra escolher')];};
const comprarOvo=(eu,r,tp)=>{if(!loja().ovo)return [0,'Os ovos ainda não abriram.'];const q=r===3?LOJINHA.tp.q:LOJINHA.ovo[r];if(!q)return [0,'Não achei esse ovo.'];if(r===3&&!(TIPO_TXT[tp]&&filhotes().some(p=>doTipo(p,tp))))return [0,'Não tem ovo desse tipo agora.'];if(ovoDe(eu))return [0,'Você já tem um ovo chocando. Espera ele abrir.'];if(ovoHoje(eu))return [0,'É um ovo por dia. Amanhã dá pra comprar outro.'];const f=semDoce(eu,q);if(f)return [0,f];
 const t=Date.now();jset(KOV,[...(jget(KOV)||[]).filter(x=>!x.ok||x.ok>t-3*864e5),{a:eu.nome,u:eu.ids||[],r,...(r===3?{t:tp}:{}),ini:t,ate:t+(r===3?LOJINHA.tp.h:LOJINHA.h[r])*36e5}]);darDoces(eu,-q);anotar('ovo',eu.nome,OVO_NOME[r]+(r===3?' '+TIPO_TXT[tp]:''),q+' doces');return [1,'O ovo é seu! Agora é esperar ele chocar.'];};
let nasceu=null; // último que nasceu, pra foto do /ovo
const ivForte=q=>{const iv=novoIV('comum');[0,1,2,3,4,5].sort(()=>Math.random()-.5).slice(0,q).forEach(i=>{iv[i]=31;});return iv;};
// /ovo: quanto falta, ou choca se já deu o tempo
const ovoCmd=eu=>{nasceu=null;const o=ovoDe(eu),nm=nomeVer(eu.nome),d=dexStatus().ok?' na aba *Loja* da Pokédex (*/explica loja*)':'';if(!o&&!loja().ovo)return `🥚 *${nm}*, os ovos ainda não abriram. Eu aviso no grupo quando chegarem.`;if(!o)return `🥚 *${nm}*, você não tem ovo chocando.${d?` Dá pra comprar com doces${d}.`:''}`;const nome=o.r===3?`do tipo ${TIPO_TXT[o.t]}`:OVO_NOME[o.r];
 if(o.ate>Date.now()){const m=Math.ceil((o.ate-Date.now())/6e4),h=Math.floor(m/60);return `🥚 *${nm}*, falta *${h?`${h} h${m%60?` ${m%60} min`:''}`:`${m} min`}* pro seu ovo ${nome} chocar.\nCada captura ou vitória adianta ${LOJINHA.tira} horas.`;}
 const novos=especies(eu.nome),[n]=chocar(eu),x=nasceu;if(!n||!x)return 'Não consegui agora. Tenta de novo.';return `🐣 *O ovo de ${nm} chocou: nasceu ${x.shiny?'✨':''}${x.pk.nome.toUpperCase()}${x.shiny?' SHINY✨':''}!*\n${ICO_RAR[x.r]} ${NOME_RAR[x.r]}${novos.has(n)?'':'\n🆕 Novo na Pokédex!'}\n📘 Pokédex: ${especies(eu.nome).size}/${liberados().length}`;};
const chocar=eu=>{const o=ovoDe(eu);if(!o)return [0,'Você não tem nenhum ovo.'];if(o.ate>Date.now())return [0,'O ovo ainda não está pronto.'];
 const T_=filhotes(),B_=o.r===3?T_.filter(p=>doTipo(p,o.t)):T_,base=B_.length?B_:T_,tem=especies(eu.nome),falta=base.filter(p=>!tem.has(p.n)),pk=rnd(falta.length&&Math.random()<.5?falta:base);if(!pk)return [0,'Não consegui agora. Tenta de novo.'];
 const iv=ivForte(OVO_MAX[o.r]),shiny=Math.random()<1/OVO_SHINY[o.r],novo=!tem.has(pk.n);salvaOvo(o,{ok:Date.now()});guardar(eu,pk,rar(pk),shiny,0,true,{iv});ev('OVO · '+eu.nome+' · '+pk.nome+(shiny?' shiny':''));nasceu={pk,r:rar(pk),shiny};
 return [pk.n,`Nasceu ${pk.nome}${shiny?' SHINY ✨':''}!${novo?' Novo na sua Pokédex.':''}`];};
// ---------- v3.68: evoluir ----------
const evolucoes=(pk,todas)=>pk?String(pk.para||'').split('/').map(x=>x.trim()).filter(Boolean).map(n=>lista().find(p=>p.nome===n)).filter(p=>p&&(todas||loja().gens.includes(gen(p.n)))):[];
// v3.72: doces por captura (v3.73: pela raridade; presente, troca e evolução não dão). Ficam com quem capturou, mesmo se trocar o Pokémon. dc = doces gastos naquela evolução
const GANHA={comum:1,incomum:2,raro:3,lendario:5},DOCE_TXT='Captura dá 1 (comum), 2 (incomum), 3 (raro) ou 5 (lendário).',CUSTO=C.custo={comum:6,incomum:15,raro:25,lendario:25},custoEv=pk=>CUSTO[rar(pk)];
// pg = doces gastos pra dar nome, com quem pagou (o Pokémon pode ter vindo de troca)
const doces=a=>docesBat(a)+capturas().reduce((s,x)=>s+(dono0(x)===a?(x.ev?-(x.dc||0):x.g?0:GANHA[x.r]||1):0)-(x.pg||[]).reduce((t,p)=>t+(p.a===a?p.q:0),0),0);
const podeEvoluir=a=>{const d=doces(a),q=new Set(doJogador(a).map(x=>x.n));return lista().filter(p=>q.has(p.n)&&evolucoes(p).length&&custoEv(p)<=d);};
// Nidoran♂ e Nidoran♀ têm o mesmo nome sem o símbolo: aceita ♂/♀, macho/fêmea; só "nidoran" vale o que a pessoa tem
const nido=k=>{const m=norm(k).replace(/[\s\ufe0f]/g,'').match(/^nidoran(♂|♀|macho|femea|m|f)$/);return m?lista().find(p=>p.n===(/^[♂m]/.test(m[1])?32:29)):null;},
 nidoDe=(pk,a,t)=>pk&&pk.n===29&&a&&!/♀|femea/.test(t)&&!doJogador(a).some(x=>x.n===29)&&doJogador(a).some(x=>x.n===32)?lista().find(p=>p.n===32):pk;
const pkExato=k=>{const nd=nido(k);if(nd)return nd;k=norm(k).replace(/[^a-z0-9]/g,'');return k?lista().find(p=>(p.aceita||[]).includes(k)):null;};
const nDoces=n=>n+(n===1?' doce':' doces');
let evoluiu=null; // última evolução feita, pra foto
const evoluir=(eu,arg,dir)=>{evoluiu=null;const querS=/(^|\s)(shiny|brilhante)(?=\s|$)/.test(arg),tk=arg.split(/\s+/).filter(x=>x&&!/^(shiny|brilhante)$/.test(x)),d=doces(eu.nome);
 if(!tk.length){const l=podeEvoluir(eu.nome);return `🍬 *${nomeVer(eu.nome)}*, você tem *${nDoces(d)}*. `+(l.length?`Dá pra evoluir: ${l.slice(0,10).map(p=>p.nome).join(', ')}.\nManda */evoluir ${l[0].nome.toLowerCase()}*.`:`${DOCE_TXT}\nEvoluir custa ${CUSTO.comum} (comum), ${CUSTO.incomum} (incomum) ou ${CUSTO.lendario} (lendário).`);}
 let pk=dir?dir.pk:null,resto='';for(let k=tk.length;k>=1&&!pk;k--){pk=pkExato(tk.slice(0,k).join(''));if(pk)resto=tk.slice(k).join('');}
 if(!pk)pk=achaPk(tk.join(''));if(!dir)pk=nidoDe(pk,eu.nome,arg);if(!pk)return `Não achei o Pokémon "${arg}". Confere o nome?`;
 const ev_=evolucoes(pk);if(!ev_.length){const x=evolucoes(pk,true)[0];return x?`*${pk.nome}* evolui pra uma geração que ainda não foi liberada (${gen(x.n)}ª, ${GENS[gen(x.n)-1][0]}).`:`*${pk.nome}* não tem evolução.`;}
 const tem=doJogador(eu.nome).filter(x=>x.n===pk.n&&(!querS||x.s)),custo=custoEv(pk);if(!tem.length)return `*${nomeVer(eu.nome)}*, você não tem ${pk.nome}${querS?' ✨shiny':''}.`;
 if(d<custo)return `🍬 *${nomeVer(eu.nome)}*, evoluir ${pk.nome} custa ${nDoces(custo)} e você tem ${d}.\n${DOCE_TXT}`;
 let novo=dir&&dir.novo?ev_.find(p=>p.n===dir.novo):rnd(ev_);if(!novo)return 'Essa evolução não está liberada.';if(resto){novo=ev_.find(p=>(p.aceita||[]).some(a=>a.startsWith(resto)));if(!novo)return `*${pk.nome}* evolui pra ${ev_.map(p=>p.nome).join(', ')}. Escolhe um desses, ou manda só */evoluir ${pk.nome.toLowerCase()}* que eu sorteio.`;}
 // vai o que não é shiny (a não ser que escreva "shiny" ou só tenha ele), com o melhor IV. A evolução herda o shiny e o IV, com +3 em cada atributo (v3.74)
 const u=tem.sort((a,b)=>(a.s?1:0)-(b.s?1:0)||ivPct(b.iv)-ivPct(a.iv))[0],l=capturas(),x=l.find(y=>y.ts===u.ts&&y.n===u.n&&y.a===u.a&&!!y.s===!!u.s&&!y.fora);if(!x)return 'Não consegui agora. Tenta de novo.';x.fora=true;jset(CAP,l);
 const shiny=!!u.s,r=rar(novo),inedito=!especies(eu.nome).has(novo.n);guardar(eu,novo,r,shiny,0,false,{ev:true,iv:u.iv.map(v=>Math.min(31,v+3)),dc:custo});anotar('evolução',eu.nome,pk.nome,novo.nome+(shiny?' shiny':''),custo+' doces');ev('EVOLUÇÃO · '+eu.nome+' · '+pk.nome+' > '+novo.nome+' · '+custo+' doces');evoluiu={pk:novo,r,shiny};
 return `♻️ *${nomeVer(eu.nome)} evoluiu ${pk.nome} em ${shiny?'✨':''}${novo.nome.toUpperCase()}${shiny?' SHINY✨':''}!*\n${ICO_RAR[r]} ${NOME_RAR[r]}`+(inedito?'\n🆕 Novo na Pokédex!':'')+`\n📘 Pokédex: ${especies(eu.nome).size}/${liberados().length}\n🍬 Gastou ${custo}, sobrou ${doces(eu.nome)}`;};

// ---------- v3.73: dar nome ----------
const NOMEAR=10,podeNome=pk=>['raro','lendario'].includes(rar(pk))&&!evolucoes(pk).length;
const FEIO=['caralh','porra','bucet','foder','fodas','fodid','fudid','merda','viado','viadinh','piroca','cuzao','cuzin','arrombad','boquete','punhet','xoxota','xereca','estupr','hitler','traveco','retardad','otario','otaria','vagabund','pedofil','vagina','bosta','cacete','babaca','fuck','bitch','nigg'],FEIO1=['cu','pau','puta','puto','putas','pinto','rola','corno','corna','penis','nazi','nazista','shit','fdp','pqp','vsf','vtnc','tnc','krl','crl','sexo','gay','bicha','sapatao','cocaina','maconha'];
const nomeFeio=n=>{const k=norm(n).replace(/[0134578]/g,c=>({0:'o',1:'i',3:'e',4:'a',5:'s',7:'t',8:'b'})[c]);let tk=k.split(/[^a-z]+/).filter(Boolean);if(tk.length>1&&tk.every(t=>t.length<3))tk.push(tk.join('')); // "p o r r a"
 return tk.some(t=>[t,t.replace(/(.)\1{2,}/g,'$1$1'),t.replace(/(.)\1+/g,'$1')].some(v=>FEIO1.includes(v)||FEIO.some(f=>v.includes(f))));};
const USO_NOME=`🏷️ Manda */nomear charizard Foguinho*. Custa ${NOMEAR} doces e vale pra raro ou lendário que já está na última forma.`;
const nomear=(eu,bruto)=>{const tk=String(bruto||'').trim().split(/\s+/).slice(1),d=doces(eu.nome);let pk=null,resto=[];for(let k=Math.min(3,tk.length);k>=1&&!pk;k--){pk=pkExato(tk.slice(0,k).join(''));if(pk)resto=tk.slice(k);}
 if(!tk.length)return USO_NOME+`\nVocê tem ${nDoces(d)}.`;if(!pk)return `Não achei o Pokémon "${limpa(tk[0]).slice(0,20)}". Confere o nome?\n\n`+USO_NOME;
 const querS=/^(shiny|brilhante)$/i.test(resto[0]||'')&&resto.length>1;if(querS)resto=resto.slice(1);
 if(evolucoes(pk).length)return `*${pk.nome}* ainda evolui. Nome é só pra quem já está na última forma.`;if(!podeNome(pk))return `Nome é só pra raro ou lendário, e *${pk.nome}* é ${NOME_RAR[rar(pk)].toLowerCase()}.`;
 const tem=doJogador(eu.nome).filter(x=>x.n===pk.n&&(!querS||x.s));if(!tem.length)return `*${nomeVer(eu.nome)}*, você não tem ${pk.nome}${querS?' ✨shiny':''}.`;
 const n=resto.join(' ').replace(/[^\p{L}\p{N}' -]/gu,'').replace(/\s+/g,' ').trim();if(!n)return `Faltou o nome. Ex.: */nomear ${pk.nome.toLowerCase()} Foguinho*`;
 if(n.length<2||n.length>15)return 'O nome precisa ter de 2 a 15 letras.';if(nomeFeio(n))return 'Esse nome não rola aqui 😅 Escolhe outro. Não gastei seus doces.';
 if(tem.some(x=>x.nk===n))return `Seu ${pk.nome} já se chama *${n}*. Não gastei seus doces.`;
 if(d<NOMEAR)return `🍬 *${nomeVer(eu.nome)}*, dar um nome custa ${NOMEAR} doces e você tem ${d}.\n${DOCE_TXT}`;
 // vai um que ainda não tem nome; entre eles, o que não é shiny (a não ser que escreva "shiny") e com o melhor IV
 const u=tem.sort((a,b)=>(a.nk?1:0)-(b.nk?1:0)||(a.s?1:0)-(b.s?1:0)||ivPct(b.iv)-ivPct(a.iv))[0],l=capturas(),x=l.find(y=>y.ts===u.ts&&y.n===u.n&&y.a===u.a&&!!y.s===!!u.s&&!y.fora);if(!x)return 'Não consegui agora. Tenta de novo.';
 const era=x.nk;x.nk=n;(x.pg=x.pg||[]).push({a:eu.nome,u:eu.ids||[],q:NOMEAR});jset(CAP,l);anotar('nome',eu.nome,pk.nome+(x.s?' shiny':''),n,NOMEAR+' doces','iv '+x.iv.join('-'));ev('NOME · '+eu.nome+' · '+pk.nome+' = '+n);
 return `🏷️ *${nomeVer(eu.nome)}* deu um nome pro ${x.s?'✨':''}${pk.nome}: *${n}*!${era?`\nAntes era ${era}.`:''}\n🍬 Gastou ${NOMEAR}, sobrou ${doces(eu.nome)}`;};
const tirarNome=q=>{const k=limpa(norm(q)),l=capturas(),a=l.filter(x=>x.nk&&!x.fora),t=k?a.filter(x=>limpa(norm(x.nk))===k):[];if(!t.length)return a.length?'Não achei esse nome. Os que existem: '+a.map(x=>`${x.nk} (${x.nome}, ${x.a})`).join(', ')+'.\nManda /tirarnome e o nome.':'Nenhum Pokémon tem nome ainda.';
 for(const x of t){anotar('nome apagado',x.a,x.nome,x.nk);delete x.nk;}jset(CAP,l);ev('NOME apagado: '+q);return 'Nome apagado: '+t.map(x=>`${x.nome} de ${x.a}`).join(', ')+'. Os doces não voltam.';};

// ---------- v3.68: trocar ----------
const KT='malori_caca_trocas',MIN_TROCA=30,MAX_TROCA=5,mesmaPessoa=(a,b)=>a.nome===b.nome||(a.ids||[]).some(i=>(b.ids||[]).includes(i));
const trocas=()=>(jget(KT)||[]).filter(o=>o.ate>Date.now());
const lePkTroca=(t,a)=>{const tk=t.split(/\s+/).filter(Boolean),shiny=tk.some(x=>x==='shiny'||x==='brilhante'),q=tk.filter(x=>!/^(shiny|brilhante|um|uma|o|a|meu|minha|seu|sua)$/.test(x)).join(' '),pk=nidoDe(pkExato(q)||achaPk(q),a,t);return pk?{n:pk.n,nome:pk.nome,shiny}:null;};
const nomeItem=i=>(i.shiny?'✨':'')+i.nome+(i.shiny?' shiny':'');
// qual exemplar vai: o comum antes do shiny. Shiny só se escrever "shiny"
const exemplar=(nome,i)=>{const l=doJogador(nome).filter(x=>x.n===i.n).sort((a,b)=>(a.nk?1:0)-(b.nk?1:0)||(a.tl?1:0)-(b.tl?1:0)||ivPct(a.iv)-ivPct(b.iv)),x=l.find(x=>!!x.s===!!i.shiny);return x?{x}:{erro:!l.length?'não tem '+nomeItem(i):i.shiny?`tem ${i.nome}, mas não é shiny`:`só tem ${i.nome} ✨shiny (pra trocar, escreve "${i.nome.toLowerCase()} shiny")`};};
const passa=(l,x,pra)=>{const y=l.find(y=>y.ts===x.ts&&y.n===x.n&&y.a===x.a&&!!y.s===!!x.s&&!y.fora);if(!y)throw 'esse Pokémon não está mais lá';y.d=[...jaTeve(y).filter(z=>z.a!==y.a),{a:y.a,u:y.u||[]}];if(!y.oa){y.oa=y.a;y.ou=y.u||[];}y.a=pra.nome;y.u=pra.ids||[];if(pra.ap)y.ap=pra.ap;else delete y.ap;return y;};
const USO_TROCA='🔁 Pra trocar, responde a mensagem da pessoa com */trocar caterpie por pikachu* (o que você dá *por* o que você quer).\nSem responder ninguém, a proposta fica aberta pra quem tiver.';
const trocar=(eu,arg,alvo,g)=>{const p=arg.split(/\s+por\s+/);if(p.length!==2||!p[0].trim()||!p[1].trim())return USO_TROCA;const da=lePkTroca(p[0],eu.nome),quer=lePkTroca(p[1],alvo&&alvo.nome);
 if(!da||!quer)return `Não achei o Pokémon "${(da?p[1]:p[0]).trim()}". Confere o nome?`;if(alvo&&mesmaPessoa(alvo,eu))return 'Não dá pra trocar com você mesmo 😅';
 const a=exemplar(eu.nome,da);if(a.erro)return `*${nomeVer(eu.nome)}*, você ${a.erro}.`;if(alvo){const b=exemplar(alvo.nome,quer);if(b.erro)return `*${nomeVer(alvo.nome)}* ${b.erro}.`;}
 // v3.96: a troca nova só substitui outra igual (mesma pessoa, mesmo Pokémon). As outras continuam valendo
 const igual=o=>mesmaPessoa(o.de,eu)&&o.g===g&&(o.pra?!!alvo&&mesmaPessoa(o.pra,alvo):!alvo)&&nomeItem(o.da)===nomeItem(da)&&nomeItem(o.quer)===nomeItem(quer),ficam=trocas().filter(o=>!igual(o));
 if(ficam.filter(o=>mesmaPessoa(o.de,eu)).length>=MAX_TROCA)return `*${nomeVer(eu.nome)}*, você já tem ${MAX_TROCA} trocas abertas. Manda */recuso* pra cancelar a última ou espera vencer.`;
 jset(KT,[...ficam,{id:Date.now()+'-'+Math.random().toString(36).slice(2,7),de:eu,pra:alvo||null,da,quer,g,ate:Date.now()+MIN_TROCA*60000}]);ev('TROCA proposta · '+eu.nome+' · '+da.nome+' por '+quer.nome+(alvo?' · '+alvo.nome:' · aberta'));
 return `🔁 *TROCA NA MESA*\n*${nomeVer(eu.nome)}* dá *${nomeItem(da)}* e quer *${nomeItem(quer)}*.\n\n`+(alvo?`*${nomeVer(alvo.nome)}*, manda */aceito* pra fechar ou */recuso*.`:'Quem tiver e topar, manda */aceito*.')+`\n_Vale por ${MIN_TROCA} minutos._`;};
const chaveTroca=o=>o.id||[o.de.nome,o.da.nome,o.quer.nome,o.ate].join('|');
const responderTroca=(eu,sim,arg,g,id)=>{const vale=trocas().filter(o=>o.g===g&&(!id||chaveTroca(o)===id)),meus=vale.filter(o=>o.pra&&mesmaPessoa(o.pra,eu)),abertas=vale.filter(o=>!o.pra&&!mesmaPessoa(o.de,eu)),chave=o=>o.id||[o.de.nome,o.da.nome,o.quer.nome,o.ate].join('|'),tira=o=>jset(KT,trocas().filter(x=>chave(x)!==chave(o)));
 const bate=l=>arg?l.filter(o=>[o.de.nome,nomeVer(o.de.nome),nomeItem(o.da),nomeItem(o.quer),o.pra?o.pra.nome:''].some(n=>limpa(norm(n)).includes(limpa(arg)))):l;
 // mais de uma esperando a pessoa: ela diz qual
 const qual=l=>l.length<2?'':`*${nomeVer(eu.nome)}*, tem ${l.length} trocas esperando você:\n`+l.map(o=>`• ${nomeVer(o.de.nome)} dá *${nomeItem(o.da)}* e quer *${nomeItem(o.quer)}*`).join('\n')+`\n\nDiz qual, assim: */${sim?'aceito':'recuso'} ${l[l.length-1].da.nome.toLowerCase()}*`,dv=qual(bate(meus));if(dv)return dv;
 if(!sim){const o=bate(meus).pop()||bate(vale.filter(o=>mesmaPessoa(o.de,eu))).pop();if(!o)return '';tira(o);return `❌ Troca de ${nomeItem(o.da)} por ${nomeItem(o.quer)} cancelada.`;}
 const o=bate(meus).pop()||bate(abertas).filter(o=>exemplar(eu.nome,o.quer).x).pop();if(!o)return abertas.length?`*${nomeVer(eu.nome)}*, você não tem o que estão pedindo na troca aberta.`:'Não tem troca esperando você agora.';
 const a=exemplar(o.de.nome,o.da),b=exemplar(eu.nome,o.quer);if(a.erro||b.erro){if(a.erro)tira(o);return a.erro?`*${nomeVer(o.de.nome)}* ${a.erro}. Troca cancelada.`:`*${nomeVer(eu.nome)}*, você ${b.erro}.`;}
 const nA=!especies(eu.nome).has(o.da.n),nB=!especies(o.de.nome).has(o.quer.n),l=capturas(),x=passa(l,a.x,eu),y=passa(l,b.x,o.de);jset(CAP,l);tira(o);
 const f=jget(FILA)||[];for(const z of [x,y])f.push({autor:z.a,pts:0,pk:`CAÇA · ${z.nome} · ${NOME_RAR[z.r]} · ${z.s?'sim':'não'} · iv ${z.iv.join('-')} troca`,ts:Date.now()});jset(FILA,f);anotar('troca',o.de.nome,nomeItem(o.da)+' iv '+x.iv.join('-'),eu.nome,nomeItem(o.quer)+' iv '+y.iv.join('-'));ev('TROCA fechada · '+o.de.nome+' '+o.da.nome+' x '+eu.nome+' '+o.quer.nome);
 return `🤝 *TROCA FECHADA!*\n*${nomeVer(eu.nome)}* recebeu *${nomeItem(o.da)}*${nA?' 🆕':''}\n*${nomeVer(o.de.nome)}* recebeu *${nomeItem(o.quer)}*${nB?' 🆕':''}`;};
// v3.71: freio. Cada pessoa tem 5 respostas em 10 min por grupo; na 6ª sai um aviso e depois fica quieto.
// Fechar ou recusar uma troca que está valendo passa sempre. Você não tem limite.
const FREIO=C.freio={N:5,MIN:10},usos={};
const freio=async(m,ch,g,t)=>{if(m.id.fromMe)return false;const eu=quemMandou(m),c=soCmd(t),A=Date.now();
 if(/^\/(aceit|recus)/.test(c)&&trocas().some(o=>o.g===g&&(mesmaPessoa(o.de,eu)?c.startsWith('/recus'):o.pra?mesmaPessoa(o.pra,eu):c.startsWith('/aceit')&&!!exemplar(eu.nome,o.quer).x)))return false;
 const k=g+'|'+(RM.test(t)?'cmd|':'')+String((m.author&&m.author.user)||eu.nome),u=(usos[k]||[]).filter(x=>A-x.ts<FREIO.MIN*60000);usos[k]=u;
 if(u.length<FREIO.N){u.push({ts:A});return false;}
 if(!u.some(x=>x.aviso)){u[u.length-1].aviso=true;await W.__hidetag.responder(ch.id._serialized,x=>String(x.id.id)===String(m.id.id),CAB+`⏳ *${nomeVer(eu.nome)}*, vai com calma 😅 Espera uns minutinhos e manda de novo.`);}
 ev(g+': '+c+' ignorado, muitos comandos seguidos de '+eu.nome);return true;};
const RG=/^\/(trocar|aceito|aceitar|recuso|recusar|evoluir|nomear)(\s|$)/;
// v3.90: manda a evolução com a foto do Pokémon novo. false = não saiu (todo erro do sendFoto é antes de enviar), aí vai o texto
const fotoEvolucao=async(sp,txt,g,tit='EVOLUIU!')=>{if(C.on)return false;C.on=true;let tela=false;const G0=CFG.GRUPO;
 if(podeSemTela())try{await direta(g,await montar(sp,true,tit),txt);C.on=false;return true;}catch(e){}
 try{tela=await NU().esperar('caca',4,{timeout:60000});if(!tela)throw 'tela ocupada';const img=await montar(sp,true,tit);CFG.GRUPO=g;if(!await abrir())throw 'nao abriu o grupo';await sendFoto(img,txt);return true;}
 catch(e){ev('foto da evolução falhou, vai em texto: '+e);return false;}finally{CFG.GRUPO=G0;if(tela)soltar();C.on=false;}};
const quemMarcou=(m,ch,uso)=>{const C_=W.require('WAWebCollections'),marc=(m.mentionedJidList||[]).filter(Boolean),q=m.quotedStanzaID&&ch.msgs.getModelsArray().find(x=>String(x.id&&x.id.id)===String(m.quotedStanzaID)),eus=new Set(NU().meusIds?NU().meusIds():[]);let w=marc[0],alvo=null;
 if(marc.length>1)return {erro:'Marca só uma pessoa.'};
 if(!w&&m.quotedStanzaID){const corpo=String((q&&(q.body||q.caption))||(m.quotedMsg&&(m.quotedMsg.body||m.quotedMsg.caption))||'');if(corpo.includes('🤖'))return {erro:'Responde a mensagem da *pessoa*, não a minha 😉\n\n'+uso};w=m.quotedParticipant||(q&&q.author);}
 if(w){const k=C_.Contact.get(w)||{};alvo=k.isMe||eus.has(soNum(w.user))||(q&&q.id.fromMe&&!marc.length)?{nome:localStorage.malori_caca_eu||'Gabriel',ids:[],ap:''}:jogador(nomeContato(k,w),k,w);}
 return alvo&&alvo.nome==='Alguém'?{erro:'Não consegui ver quem é a pessoa. Tenta marcando com @.'}:{alvo};};

// ---------- v3.97: batalha pelo grupo ----------
// O link leva os Pokémon que cada um tem agora (até 18, um de cada espécie, os mais raros primeiro) e a força de cada um. A luta roda na página, entre os dois celulares.
// No fim, um dos dois manda /resultado CODIGO. O código tem uma conta no fim, então não dá pra digitar errado, e cada batalha só vale uma vez. A força (IV) nunca é citada em mensagem.
const BAT={URL:'https://gabmaloristore-ops.github.io/malori-whatsapp/batalha/',MIN:60,MAX:18,ENTRA:10,LUTA:25,GANHA:2,PERDE:1,DIA:2,GIN:1},KB='malori_caca_batalhas',KG='malori_caca_ginasio';
const RB=/^\/(lendario|ovo|batalhar|batalha|bora|torneio|resultado|ginasio|topbatalha|entrar|cancelar|comecar|treino)(\s|$)/;
const B64_='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',B32_='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const GINS=['Pedra','Inseto','Água','Elétrico','Veneno','Lutador','Fogo','Dragão']; // mesma ordem da página
const batalhas=()=>jget(KB)||[],jog=x=>({nome:x.a,ids:x.u||[]}),diaSP=(t=Date.now())=>Math.floor((t-3*3600000)/86400000);
const salvaBat=l=>jset(KB,l.filter(b=>b.ts>Date.now()-60*86400000&&(b.fim||b.ate>Date.now()-864e5)));
const codNovo=ja=>{let c;do c=Array.from({length:5},()=>B32_[Math.floor(Math.random()*32)]).join('');while(ja(c));return c;};
const conta_=t=>{let h=0x811c9dc5;for(const c of 'malori'+t){h^=c.charCodeAt(0);h=Math.imul(h,0x01000193)>>>0;}h^=h>>>15;h=Math.imul(h,0x2c1b3c6d)>>>0;h^=h>>>12;return h>>>0;};
const b32_=(n,q)=>{let r='';for(let i=0;i<q;i++){r=B32_[n%32]+r;n=Math.floor(n/32);}return r;};
// um de cada espécie, o de mais força
const timeDe=nome=>{const por={},shi=new Set(doJogador(nome).filter(x=>x.s).map(x=>x.n));for(const x of doJogador(nome)){const y=por[x.n];if(x.n>0&&x.n<=1025&&(!y||ivPct(x.iv)>ivPct(y.iv)))por[x.n]=shi.has(x.n)?{...x,s:true}:x;}const O={lendario:0,raro:1,incomum:2,comum:3};return Object.values(por).sort((a,b)=>O[a.r]-O[b.r]||ivPct(b.iv)-ivPct(a.iv));};
const codPk=x=>{let n=BigInt(x.n);for(const v of x.iv)n=n*32n+BigInt(v);n=n*2n+(x.s?1n:0n);let r='';for(let i=0;i<7;i++){r=B64_[Number(n%64n)]+r;n/=64n;}return r;};
const nomeLink=n=>String(n).replace(/[^\p{L}\p{N} ]/gu,'').trim().slice(0,12).trim()||'Treinador';
const chaveBat=()=>[...crypto.getRandomValues(new Uint8Array(12))].map(n=>B32_[n%32]).join('');
const linkBat=(t,id,js,fim='0')=>BAT.URL+'?'+Date.now().toString(36)+'#'+t+'='+id+'.'+js.map(([n,time,its])=>encodeURIComponent(n)+'.'+time.slice(0,BAT.MAX).map(codPk).join('')+(its||'')).join('.')+'.'+fim;
const USO_BAT='⚔️ Pra desafiar alguém, responde a mensagem da pessoa com */batalhar*. Pra chamar o grupo todo, manda */batalhar* sozinho.';
const faltaTime=(j,n)=>`*${nomeVer(j.nome)}* precisa de pelo menos 3 Pokémon diferentes pra batalhar e tem ${n}.\n`+(loja().comeco&&!(comecoDe(j)&1)?'🌱 Manda */comecar* no privado da loja e ganha o primeiro.':'🌿 Captura mais no grupo. Enquanto isso, dá pra jogar com sorteados: */treino* no privado da loja.');
const lerCod=t=>{const c=String(t||'').toUpperCase().replace(/^\s*\/RESULTADO/,'').replace(/[^A-Z0-9]/g,'').slice(0,14);if(c.length!==14||c.slice(10)!==b32_(conta_(c.slice(0,10))%1048576,4))return null;let n=0;for(const x of c.slice(5,10))n=n*32+B32_.indexOf(x);return {id:c.slice(0,5),g:n%2,des:n>>1&1,pe:n>>2&3,n:n>>4&63,dest:n>>10&2047,kos:n>>21&3};};
const vitorias=n=>n+(n===1?' vitória':' vitórias');
const rankBat=(ini=inicioSemana())=>{const r={};for(const b of batalhas())if(b.fim&&b.fim>=ini&&b.x.a!==b.y.a)for(const [k,z] of [[0,b.x],[1,b.y]]){if(ehDono(z.a))continue;const e=r[z.a]||(r[z.a]={v:0,d:0,ult:0});if(b.g_===k){e.v++;e.ult=b.fim;}else e.d++;}return Object.entries(r).sort((a,b)=>b[1].v-a[1].v||a[1].d-b[1].d||a[1].ult-b[1].ult);};
const textoRankBat=()=>{const l=rankBat().filter(x=>x[1].v).slice(0,10);return l.length?'⚔️ *RANKING DE BATALHA · SEMANA*\n_(zera toda segunda às 00h)_\n\n'+l.map(([n,x],i)=>`${['🥇','🥈','🥉'][i]||(i+1)+'.'} ${nomeVer(n)} · *${vitorias(x.v)}* e ${x.d} ${x.d===1?'derrota':'derrotas'}`).join('\n'):'⚔️ Ninguém venceu batalha nesta semana ainda.\n'+USO_BAT;};
// quem não pode começar agora (já em desafio, limite do dia, vaga ocupada). '' = pode. alvo pode ser null (desafio aberto)
const trava=(eu,alvo,g)=>{const l=batalhas(),A=Date.now(),par=b=>!!alvo&&!b.c&&[jog(b.x),jog(b.y)].some(j=>mesmaPessoa(j,eu))&&[jog(b.x),jog(b.y)].some(j=>mesmaPessoa(j,alvo));
// v4.08: trava. Conta como rolando: 10 min pra entrarem, 25 min se os dois entraram; acaba antes com o /resultado ou o /cancelar
 const rola=l.filter(b=>!b.fim&&!b.c&&b.g===g&&!par(b)&&A-b.ts<(b.x.e&&b.y.e?BAT.LUTA:BAT.ENTRA)*60000),nb=b=>`*${nomeVer(b.x.a)}* x *${nomeVer(b.y.a)}* (sala ${b.id})`,falta=b=>Math.max(1,Math.ceil(((b.x.e&&b.y.e?BAT.LUTA:BAT.ENTRA)*60000-(A-b.ts))/60000)),min=n=>n===1?'1 minuto':n+' minutos';
 if(!ehDono(eu.nome)){for(const j of [eu,alvo].filter(Boolean)){const b=rola.find(b=>[b.x,b.y].some(z=>mesmaPessoa(jog(z),j)));if(b)return j===eu?`Você já está em um desafio: ${nb(b)}. Termina ele, ou manda */cancelar* se ainda não começou.`:`*${nomeVer(alvo.nome)}* já está em outro desafio: ${nb(b)}. Tenta de novo quando acabar.`;}
  const N=loja().bdia,hj=l.filter(b=>!b.c&&diaSP(b.ts)===diaSP()&&mesmaPessoa(jog(b.x),eu)).length;if(hj>=N)return `Você já começou ${N===1?'o seu desafio':`os seus ${N} desafios`} de hoje. Amanhã tem mais! Se alguém te chamar, você ainda pode batalhar 😉`;
  if(rola.length>=loja().simul){const m=Math.min(...rola.map(falta));return `⏳ Já tem batalha rolando: ${rola.map(nb).join(' e ')}. Pra não misturar, é ${loja().simul===1?'uma':loja().simul} por vez.\nDesafia de novo quando sair o resultado, ou em até ${min(m)}. Enquanto isso dá pra assistir pelo link deles 👀`;}}
 return '';};
const desafiar=(eu,alvo,g)=>{if(!alvo)return USO_BAT;if(mesmaPessoa(alvo,eu))return 'Não dá pra batalhar com você mesmo 😅';const te=timeDe(eu.nome),ta=timeDe(alvo.nome);if(te.length<3)return faltaTime(eu,te.length);if(ta.length<3)return faltaTime(alvo,ta.length);
 const l=batalhas(),A=Date.now(),par=b=>!b.c&&[jog(b.x),jog(b.y)].some(j=>mesmaPessoa(j,eu))&&[jog(b.x),jog(b.y)].some(j=>mesmaPessoa(j,alvo));
 // já tem uma aberta entre os dois: não solta outro link igual (nem no meio da luta deles)
 if(l.some(b=>!b.fim&&b.ate>A&&b.g===g&&par(b)&&(A-b.ts<5*60000||b.x.e&&b.y.e&&A-b.ts<BAT.LUTA*60000)))return `Vocês dois já têm um desafio aberto. É só abrir o link que mandei agora há pouco 👆`;
 {const t=trava(eu,alvo,g);if(t)return t;}
 let n1=nomeLink(nomeVer(eu.nome)),n2=nomeLink(nomeVer(alvo.nome));if(n1===n2)n2=n2.slice(0,10)+' 2';
 const id=codNovo(c=>l.some(b=>b.id===c)||!!(jget(KG)||{p:{}}).p[c]),link=linkBat('b',id,[[n1,te,itLink(eu)],[n2,ta,itLink(alvo)]],'1');salvaBat([...l.filter(b=>b.fim||!par(b)),{id,ts:A,ate:A+BAT.MIN*60000,g,k:chaveBat(),l:link,x:{a:eu.nome,u:eu.ids||[]},y:{a:alvo.nome,u:alvo.ids||[]}}]);ev('BATALHA · '+eu.nome+' x '+alvo.nome+' · '+id);
 return `⚔️ *${nomeVer(eu.nome).toUpperCase()} DESAFIOU ${nomeVer(alvo.nome).toUpperCase()}!*\n1. Os dois abrem o link e tocam em *Vou batalhar*.\n2. Na primeira vez, envia a mensagem pronta e abre o link que chega no privado.\nO resultado sai aqui sozinho ✅ Pra assistir, usa o mesmo link 👀\n\n${link}\n\n🔑 Sala *${id}* · _vale por 1 hora_`;};
// v4.16: desafio aberto pro grupo todo: /batalhar sem responder ninguém; o primeiro /bora (ou outro /batalhar sozinho) entra
const KAB='malori_caca_aberta',ABRE=15,abertas=()=>(jget(KAB)||[]).filter(x=>x.ts>Date.now()-ABRE*60000);
const outraAberta=(eu,g)=>abertas().find(x=>x.g===g&&!mesmaPessoa(jog(x),eu));
const batalhaAberta=(eu,g,bora)=>{const te=timeDe(eu.nome);if(te.length<3)return faltaTime(eu,te.length);let o=outraAberta(eu,g);const meu=abertas().find(x=>x.g===g&&mesmaPessoa(jog(x),eu)),tira=z=>jset(KAB,abertas().filter(x=>!(x.g===z.g&&x.a===z.a)));
 if(o){const t=trava(jog(o),null,g);if(!t||t.startsWith('⏳')){const r=t||desafiar(jog(o),eu,g);if(/#b=/.test(r)){tira(o);if(meu)tira(meu);}return r;}tira(o);o=null;}
 if(meu)return `Você já está chamando 👀 Falta alguém mandar */bora*. Pra desistir, */cancelar*.`;
 if(bora)return 'Ninguém está esperando adversário agora. Manda */batalhar* que eu chamo o grupo.';
 const t=trava(eu,null,g);if(t)return t;jset(KAB,[...abertas(),{g,a:eu.nome,u:eu.ids||[],ts:Date.now()}]);ev('BATALHA aberta · '+eu.nome);
 return `⚔️ *${nomeVer(eu.nome).toUpperCase()} QUER BATALHAR!* Quem encara?\nO primeiro que mandar */bora* entra na luta. Precisa ter 3 Pokémon diferentes.\n\n_Vale por ${ABRE} minutos_`;};
// ---------- v4.17: torneio ----------
// {st:'insc'|'jogo'|'fim',ts,qd:quando (texto),p:[{a,u,t:[6 nº escolhidos],f:time congelado no sorteio}],j:[{f:'q'|'s'|'t'|'f',x,y,v:quem venceu (posição em p),nx:[luta,lado],lz:[luta,lado] de quem perde}]}
// v4.32, fm:'s' (suíço): j ganha {f:'r',r:rodada,x,y,v} e a final {f:'f'}. b:1 = quem sobrou enfrenta o treinador (y null, id = código da luta, v = -1 se perdeu). 3º lugar sai da classificação
// Cada luta sai quando um dos dois manda /torneio no grupo. Quem não aparece perde pelo botão do menu (só o dono). Escolhe 3 dos 6 por luta; a final é 6 contra 6
const KTO='malori_caca_torneio',TOR={VAGAS:8,MIN:4,N:6,PREMIO:[['raro',15,'raro nascido forte'],['raro',10],['incomum',5]]},FASE={r:'RODADA',q:'QUARTAS DE FINAL',s:'SEMIFINAL',t:'DISPUTA DE 3º LUGAR',f:'FINAL'},torneio=()=>{const t=jget(KTO);return t&&t.p?t:null;};
const torI=(t,j)=>t.p.findIndex(x=>mesmaPessoa(jog(x),j)),torN=(t,i)=>i==null?'(a definir)':nomeVer(t.p[i].a);
const torTime=x=>{if(x.f)return x.f;const l=timeDe(x.a),e=(x.t||[]).map(n=>l.find(y=>y.n===n)).filter(Boolean);return [...e,...l.filter(y=>!e.includes(y))].slice(0,TOR.N);};
const torPremio=()=>['🥇','🥈','🥉'].map((m,i)=>`${m} ${i+1}º: 1 Pokémon ${TOR.PREMIO[i][2]||NOME_RAR[TOR.PREMIO[i][0]].toLowerCase()} e ${TOR.PREMIO[i][1]} doces`).join('\n');
const torPode=(t,i)=>t.j.findIndex(m=>m.v==null&&m.x!=null&&m.y!=null&&(m.x===i||m.y===i));
// suíço: ROD rodadas; TREI = [líder fixo, nível] do treinador, igual pra todo mundo (o líder também está fixo na página da batalha)
const SUI={ROD:3,NV:12},torLuz=m=>m.f==='r'?FASE.r+' '+m.r:FASE[m.f],torBye=(t,i)=>t.j.findIndex(m=>m.b&&m.v==null&&m.x===i);
// classificação: pontos; empate = média de pontos dos adversários (o treinador não conta); empate só entre dois = confronto direto; depois, a ordem do sorteio
const torOrdem=t=>{const L=t.p.map((_,i)=>({i,p:0,a:[]}));for(const m of t.j)if(m.f==='r'&&m.v!=null){if(m.v>=0)L[m.v].p++;if(!m.b){L[m.x].a.push(m.y);L[m.y].a.push(m.x);}}
 for(const x of L)x.m=x.a.length?x.a.reduce((s,k)=>s+L[k].p,0)/x.a.length:0;const q=(a,b)=>b.p-a.p||(Math.abs(b.m-a.m)>1e-9?b.m-a.m:0);L.sort((a,b)=>q(a,b)||a.i-b.i);
 for(let k=0;k+1<L.length;k++){const [a,b]=[L[k],L[k+1]];if(q(a,b)||k&&!q(L[k-1],a)||L[k+2]&&!q(b,L[k+2]))continue;if(t.j.some(m=>m.f==='r'&&!m.b&&m.v===b.i&&(m.x===a.i||m.y===a.i))){L[k]=b;L[k+1]=a;}}return L;};
// pares da rodada: pontuação parecida, sem repetir adversário, e ninguém sobra duas vezes. Com até 8 pessoas dá pra testar todas as combinações
const torRodada=(t,n)=>{const O=torOrdem(t),pt=new Map(O.map(x=>[x.i,x.p])),ja=new Set(t.j.filter(m=>m.f==='r'&&!m.b).flatMap(m=>[m.x+','+m.y,m.y+','+m.x])),so=new Set(t.j.filter(m=>m.b).map(m=>m.x)),ids=O.map(x=>x.i);let bom=null;
 const vai=(l,c,pr)=>{if(bom&&c>=bom.c)return;if(!l.length){bom={c,pr};return;}const [a,...z]=l;for(const b of z)vai(z.filter(k=>k!==b),c+(ja.has(a+','+b)?1000:0)+(pt.get(a)-pt.get(b))**2,[...pr,[a,b]]);};
 if(ids.length%2)ids.forEach((i,k)=>vai(ids.filter(x=>x!==i),(so.has(i)?5000:0)+(ids.length-1-k)*.1+(pt.get(i)-pt.get(ids.at(-1)))*3,[[i,null]]));else vai(ids,0,[]);
 return bom.pr.map(([x,y])=>y==null?{f:'r',r:n,x,y:null,b:1,v:null}:{f:'r',r:n,x,y,v:null});};
const torLinha=(t,m)=>m.b?(m.v==null?`${torN(t,m.x)} x 🤖 Treinador`:`${m.v>=0?'✅ ':''}${torN(t,m.x)} x 🤖 Treinador${m.v<0?' ✅':''}`):m.v!=null?`${m.v===m.x?'✅ ':''}${torN(t,m.x)} x ${torN(t,m.y)}${m.v===m.y?' ✅':''}`:`${torN(t,m.x)} x ${torN(t,m.y)}`;
const torTabela=t=>torOrdem(t).map((x,k)=>`${k+1}º ${torN(t,x.i)}: ${x.p} ${x.p===1?'ponto':'pontos'}`).join('\n');
const torSui=t=>{const n=Math.max(...t.j.map(m=>m.r||0)),f=t.j.find(m=>m.f==='f'),ro=t.j.filter(m=>m.r===n),L=[];if(f)L.push(`*FINAL*\n${torLinha(t,f)}`);else L.push(`*RODADA ${n} de ${SUI.ROD}*\n${ro.map(m=>torLinha(t,m)).join('\n')}`);if(t.j.some(m=>m.v!=null))L.push(`*CLASSIFICAÇÃO*\n${torTabela(t)}`);return L.join('\n\n');};
// a luta com o treinador é o ginásio com nível fixo. Vai no privado, porque quem tiver o link joga no lugar da pessoa
const torTreina=(t,k)=>{const m=t.j[k],X=t.p[m.x];if(!m.id){m.id=codNovo(c=>batalhas().some(b=>b.id===c)||!!(jget(KG)||{p:{}}).p[c]||t.j.some(z=>z.id===c));m.t=Date.now();jset(KTO,t);}
 return `🏆 *RODADA ${m.r}*\n*${nomeVer(X.a)}*, o número de pessoas é ímpar e nesta rodada você enfrenta o treinador do computador. Ele tem a mesma força pra todo mundo.\n\nVencendo, você ganha o ponto. *Vale uma luta só*, então abre com a internet boa e sem pressa.\n\n${linkBat('g',m.id,[[nomeLink(nomeVer(X.a)),torTime(X),itLink(jog(X))+'TN'+B64_[SUI.NV]]])}\n\n_O resultado sai sozinho no grupo. O link é só seu._`;};
const torTrei=id=>{const t=torneio(),k=t&&t.j?t.j.findIndex(m=>m.b&&m.id===id):-1;return k<0?null:{t,k,m:t.j[k]};};
const torTreiRes=c=>{const z=torTrei(c.id);if(!z)return null;if(z.m.v!=null||z.t.st!=='jogo')return {ja:true,aqui:'Esse resultado já foi anotado 👍'};const n=torN(z.t,z.m.x),tx=torAvanca(z.k,c.g?-1:z.m.x);ev('TORNEIO treinador · '+n+(c.g?' perdeu':' venceu'));return {g:LOJA,aqui:'Resultado anotado! Já saiu no grupo 👍',grupo:`🤖 *${n.toUpperCase()}* ${c.g?'perdeu pro treinador':'venceu o treinador e ganhou o ponto'}!${tx?'\n\n'+tx:''}`};};
const torChave=t=>t.fm==='s'?torSui(t):['q','s','t','f'].map(f=>{const l=t.j.filter(m=>m.f===f);return l.length?`*${FASE[f]}*\n`+l.map(m=>m.x==null&&m.y==null?'A definir':m.so?`${torN(t,m.v)} passou direto`:m.v!=null?`${m.v===m.x?'✅ ':''}${torN(t,m.x)} x ${torN(t,m.y)}${m.v===m.y?' ✅':''}`:`${torN(t,m.x)} x ${torN(t,m.y)}`).join('\n'):'';}).filter(Boolean).join('\n\n');
const torTexto=()=>{const t=torneio();return `🏆 *TORNEIO POKÉMON*\n\n${torChave(t)}`+(t.st==='jogo'?'\n\nÉ a sua vez? Combina com o adversário e manda */torneio* que eu solto a luta.':'');};
const torEntra=(eu,ns)=>{const t=torneio();if(!t||t.st!=='insc')return [0,'As inscrições não estão abertas.'];const l=timeDe(eu.nome),i=torI(t,eu);if(l.length<TOR.N)return [0,`Pro torneio precisa de ${TOR.N} Pokémon diferentes, e você tem ${l.length}.`];
 if(ns&&(ns.length!==TOR.N||new Set(ns).size!==TOR.N||!ns.every(n=>l.some(y=>y.n===n))))return [0,`Escolhe ${TOR.N} Pokémon que estão com você.`];if(i<0&&t.p.length>=TOR.VAGAS)return [0,'As vagas já acabaram.'];
 const tm=ns||l.slice(0,TOR.N).map(y=>y.n);if(i<0)t.p.push({a:eu.nome,u:eu.ids||[],t:tm});else t.p[i].t=tm;jset(KTO,t);if(i<0)ev('TORNEIO · entrou '+eu.nome);return [1,i<0?`Você está no torneio! Já são ${t.p.length} de ${TOR.VAGAS}.`:'Time salvo.'];};
const torSai=eu=>{const t=torneio(),i=t?torI(t,eu):-1;if(i<0)return [0,'Você não está inscrito.'];if(t.st!=='insc')return [0,'O torneio já começou.'];t.p.splice(i,1);jset(KTO,t);ev('TORNEIO · saiu '+eu.nome);return [1,'Você saiu do torneio.'];};
const torCmd=(eu,g,txt)=>{const t=torneio();if(!t||t.st==='fim'&&Date.now()-t.fim>3*864e5)return '🏆 Não tem torneio aberto agora. Quando abrir, eu aviso aqui no grupo.';if(t.st==='fim')return torTexto();const nm=nomeVer(eu.nome);
 if(/^\/torneio\s+(sair|sai|desistir|cancelar)\s*$/.test(txt.trim()))return `*${nm}*: ${torSai(eu)[1]}`;
 if(t.st==='insc'){const ja=torI(t,eu)>=0;if(!ja){const [ok,m]=torEntra(eu);if(!ok)return `*${nm}*: ${m}`;}const v=torneio(),x=v.p[torI(v,eu)];
  return `🏆 *${nm}* ${ja?'já está':'entrou'} no torneio! (${v.p.length} de ${TOR.VAGAS})${v.qd?`\n🗓️ Começa ${v.qd}`:''}\n\nTime: ${torTime(x).map(y=>y.nome).join(', ')}\n\n${dexStatus().ok?'Dá pra trocar o time na página do */dex*, em Torneio, até o sorteio. ':''}Pra sair, */torneio sair*.`;}
 const i=torI(t,eu);if(i<0)return torTexto();const kb=torBye(t,i);if(kb>=0)return g?'🤖 Nesta rodada você enfrenta o treinador do computador. O link é no privado: toca aqui e envia a mensagem que já vem pronta:\n'+linkZap('/torneio'):torTreina(t,kb);const k=torPode(t,i);if(k<0)return torTexto();if(!g)return 'A luta do torneio sai no grupo: manda */torneio* lá quando os dois estiverem prontos.';return torLuta(t,k,eu,g);};
const torLuta=(t,k,eu,g)=>{const m=t.j[k],X=t.p[m.x],Y=t.p[m.y],l=batalhas(),A=Date.now(),rola=l.filter(b=>!b.fim&&!b.c&&b.ate>A&&b.g===g),ja=rola.find(b=>b.tor===k&&b.tt===t.ts);
 if(ja)return `Essa luta já está aberta (sala ${ja.id}). É só entrar 👇\n\n${ja.l}`;
 const viva=rola.filter(b=>A-b.ts<(b.x.e&&b.y.e?BAT.LUTA:BAT.ENTRA)*60000),oc=viva.find(b=>[b.x,b.y].some(z=>[X,Y].some(p=>mesmaPessoa(jog(z),jog(p)))));
 if(oc)return `⏳ *${nomeVer(oc.x.a)}* x *${nomeVer(oc.y.a)}* ainda está aberta. Quando acabar, manda */torneio* de novo.`;if(viva.length>=loja().simul)return `⏳ Já tem batalha rolando: ${viva.map(b=>`*${nomeVer(b.x.a)}* x *${nomeVer(b.y.a)}*`).join(' e ')}. Manda */torneio* de novo quando sair o resultado.`;
 let n1=nomeLink(nomeVer(X.a)),n2=nomeLink(nomeVer(Y.a));if(n1===n2)n2=n2.slice(0,10)+' 2';const fl=m.f==='f'?'T6':'T',id=codNovo(c=>l.some(b=>b.id===c)||!!(jget(KG)||{p:{}}).p[c]),link=linkBat('b',id,[[n1,torTime(X),itLink(jog(X))+fl],[n2,torTime(Y),itLink(jog(Y))+fl]],'1');
 salvaBat([...l,{id,ts:A,ate:A+BAT.MIN*60000,g,k:chaveBat(),l:link,tor:k,tt:t.ts,x:{a:X.a,u:X.u||[]},y:{a:Y.a,u:Y.u||[]}}]);ev('TORNEIO luta · '+X.a+' x '+Y.a+' · '+id);
 return `🏆 *${torLuz(m)}*\n⚔️ *${nomeVer(X.a).toUpperCase()} x ${nomeVer(Y.a).toUpperCase()}*\n\nOs dois abrem o link e tocam em *Vou batalhar*. ${m.f==='f'?'A final é com os *6 Pokémon* de cada um!':'Cada um vê o time do outro e escolhe 3 dos seus 6.'} Quem quiser assistir e torcer usa o mesmo link 👀\n\n${link}\n\n🔑 Sala *${id}* · _vale por 1 hora_`;};
const torDa=(t,i,pos)=>{const x=t.p[i],j=jog(x),[r0,q]=TOR.PREMIO[pos],tem=especies(x.a);let L=[];for(const r of [r0,'raro','incomum','comum']){L=liberados().filter(p=>rar(p)===r);if(L.length)break;}const f=L.filter(p=>!tem.has(p.n)),pk=rnd(f.length?f:L);if(!pk)return '';
 guardar(j,pk,rar(pk),false,0,true,pos?{}:{iv:ivForte(4)});darDoces(j,q);anotar('torneio',x.a,(pos+1)+'º lugar',pk.nome,q+' doces');ev('TORNEIO · '+(pos+1)+'º '+x.a+' · '+pk.nome+' e '+q+' doces');return `${['🥇','🥈','🥉'][pos]} *${nomeVer(x.a)}*: ${ICO_RAR[rar(pk)]} ${pk.nome} e ${q} doces`;};
// pódios de cada torneio: [{ts,l:[{a,u,g:ganhou o lendário aqui}]}]. 3 seguidos = lendário (regra do dono). Ficar fora do pódio ou não jogar zera; depois do prêmio, começa de novo
const KTH='malori_caca_torneio_podios',SEGUIDOS=3;
const podios=j=>{let n=0;for(const h of (jget(KTH)||[]).slice().reverse()){const x=h.l.find(z=>mesmaPessoa(jog(z),j));if(!x||x.g)break;n++;}return n;};
const daLendario=(j,menos)=>{const tem=especies(j.nome),L=liberados().filter(p=>rar(p)==='lendario'&&p.n!==menos),f=L.filter(p=>!tem.has(p.n)),pk=rnd(f.length?f:L);if(pk)guardar(j,pk,'lendario',false,0,true,{tl:true});return pk;};
const tor3=(t,f)=>torOrdem(t).find(x=>x.i!==f.x&&x.i!==f.y).i;
const torPodio=t=>{const f=t.j.find(z=>z.f==='f'),ter=t.fm==='s'?{v:tor3(t,f)}:t.j.find(z=>z.f==='t'),l=[f.v,f.v===f.x?f.y:f.x,ter.v].map(i=>({a:t.p[i].a,u:t.p[i].u||[]}));jset(KTH,[...(jget(KTH)||[]),{ts:t.ts,l}].slice(-60));const tx=[];
 for(const x of l){const j=jog(x),n=podios(j);if(n<SEGUIDOS){if(n>1)tx.push(`🔥 *${nomeVer(x.a)}*: ${n} pódios seguidos. Com ${SEGUIDOS}, ganha um lendário!`);continue;}const pk=daLendario(j);if(!pk)continue;jset(KTH,(jget(KTH)||[]).map((h,i,H)=>i===H.length-1?{...h,l:h.l.map(z=>z.a===x.a?{...z,g:true}:z)}:h));anotar('torneio',x.a,SEGUIDOS+' pódios seguidos',pk.nome);ev('TORNEIO · lendário por pódios · '+x.a+' · '+pk.nome);
  tx.push(`🌟 *${nomeVer(x.a).toUpperCase()} FEZ ${SEGUIDOS} PÓDIOS SEGUIDOS E GANHOU UM LENDÁRIO: ${pk.nome.toUpperCase()}!* 🟣${dexStatus().ok?'\nNão era o que queria? Na página da Pokédex dá pra arriscar outro.':''}`);}return tx.join('\n');};
// arriscar o lendário ganho no torneio: metade das vezes vem outro lendário, metade um raro. O antigo continua registrado na Pokédex
const arriscar=(eu,n)=>{const l=capturas(),x=l.find(c=>c.a===eu.nome&&c.n===n&&c.tl&&!c.fora);if(!x)return [0,'Só dá pra arriscar lendário ganho em torneio.'];const de=x.nome;x.fora=true;jset(CAP,l);const novo=eu.nome;let pk=null;if(Math.random()<.5)pk=daLendario(eu,n);const leg=!!pk;
 if(!pk){const tem=especies(novo),R_=liberados().filter(p=>rar(p)==='raro'),f=R_.filter(p=>!tem.has(p.n));pk=rnd(f.length?f:R_);if(!pk){x.fora=false;jset(CAP,l);return [0,'Não consegui agora. Tenta de novo.'];}guardar(eu,pk,'raro',false,0,true);}
 anotar('arriscou',eu.nome,de,pk.nome);ev('ARRISCOU · '+eu.nome+' · '+de+' > '+pk.nome);return [pk.n,leg?`Deu certo! Veio outro lendário: ${pk.nome}.`:`Dessa vez veio um raro: ${pk.nome}.`];};
// guarda quem venceu e devolve o que dizer no grupo
const torAvanca=(k,i)=>{const t=torneio(),m=t&&t.st==='jogo'&&t.j[k];if(!m||m.v!=null||(m.x!==i&&m.y!==i&&!(m.b&&i===-1)))return '';
 if(t.fm==='s'){m.v=i;const falta=()=>t.j.filter(z=>z.v==null),lista_=()=>`*Ainda falta jogar*\n${falta().map(z=>torLinha(t,z)).join('\n')}`,como='\nUm dos dois manda */torneio* aqui pra abrir a luta.';
  if(m.f==='f'){t.st='fim';t.fim=Date.now();jset(KTO,t);const pe=m.x===i?m.y:m.x,te=tor3(t,m),pr=`${torDa(t,i,0)}\n${torDa(t,pe,1)}\n${torDa(t,te,2)}`,pd=torPodio(t);return `👑 *${nomeVer(t.p[i].a).toUpperCase()} VENCEU O TORNEIO!*\n\n${pr}${pd?'\n\n'+pd:''}\n\nFim de torneio. Valeu, galera! 🎉`;}
  if(falta().length){jset(KTO,t);return lista_()+(falta().some(z=>!z.b)?como:torAvisaB(t));}
  if(m.r<SUI.ROD){t.j.push(...torRodada(t,m.r+1));jset(KTO,t);return `🏆 *ACABOU A RODADA ${m.r}!*\n\n${torSui(t)}\n${como}`+torAvisaB(t);}
  const O=torOrdem(t);t.j.push({f:'f',x:O[0].i,y:O[1].i,v:null});jset(KTO,t);return `🏆 *ACABARAM AS ${SUI.ROD} RODADAS!*\n\n*CLASSIFICAÇÃO*\n${torTabela(t)}\n\n👑 A final é *${torN(t,O[0].i)} x ${torN(t,O[1].i)}*, 6 contra 6!${como}`;}
 const pe=m.x===i?m.y:m.x;m.v=i;for(const [z,q] of [[m.nx,i],[m.lz,pe]])if(z)t.j[z[0]][z[1]]=q;
 const fim=t.j.every(z=>z.v!=null);if(fim){t.st='fim';t.fim=Date.now();}jset(KTO,t);let tx='';
 if(m.f==='f')tx=`👑 *${nomeVer(t.p[i].a).toUpperCase()} VENCEU O TORNEIO!*\n\n${torDa(t,i,0)}\n${torDa(t,pe,1)}`;else if(m.f==='t')tx=torDa(t,i,2);else tx=`🏆 *${torN(t,i)}* vai pra ${m.f==='q'?'semifinal':'final'}!`;
 if(!fim){const pr=t.j.filter(z=>z.v==null&&z.x!=null&&z.y!=null);if(pr.length)tx+=`\n\n*Faltam jogar*\n${pr.map(z=>`${torN(t,z.x)} x ${torN(t,z.y)}${z.f==='f'?' (final)':z.f==='t'?' (3º lugar)':''}`).join('\n')}\nUm dos dois manda */torneio* pra abrir a luta.`;}else{const pd=torPodio(t);tx+=(pd?'\n\n'+pd:'')+'\n\nFim de torneio. Valeu, galera! 🎉';}return tx;};
const torAvisaB=t=>{const m=t.j.find(z=>z.b&&z.v==null);return m?`\n\n🤖 *${torN(t,m.x)}* enfrenta o treinador nesta rodada. O link é no privado:\n${linkZap('/torneio')}`:'';};
const torMonta=ps=>{const n=ps.length,S8=n>4,j=S8?[['q',4,'x',0],['q',4,'y',0],['q',5,'x',0],['q',5,'y',0],['s',6,'x',7,'x'],['s',6,'y',7,'y'],['f'],['t']]:[['s',2,'x',3,'x'],['s',2,'y',3,'y'],['f'],['t']];
 const J=j.map(([f,a,b,c,d])=>({f,x:null,y:null,v:null,...(a!=null?{nx:[a,b]}:{}),...(d?{lz:[c,d]}:{})})),q=S8?4:2;for(let i=0;i<n;i++)J[i<q?i:(S8?[0,2,1,3]:[0,1])[i-q]][i<q?'x':'y']=i;
 for(let i=0;S8&&i<q;i++)if(J[i].y==null){J[i].v=J[i].x;J[i].so=true;J[J[i].nx[0]][J[i].nx[1]]=J[i].x;}return J;};
const torFmt=s=>s?`⚔️ Ninguém é eliminado: são ${SUI.ROD} rodadas pra todo mundo, contra quem tem pontuação parecida. Os 2 primeiros fazem a final.\n🎯 Em cada luta você vê o time do outro e escolhe 3 dos seus 6. A final é 6 contra 6.`:'⚔️ Mata-mata: em cada luta você vê o time do outro e escolhe 3 dos seus 6. A final é 6 contra 6.';
const torAbreTx=qd=>`🏆 *TORNEIO POKÉMON: INSCRIÇÕES ABERTAS!*\n${qd?`🗓️ Começa ${qd}\n`:''}\nManda */torneio* pra entrar. São ${TOR.VAGAS} vagas e precisa de ${TOR.N} Pokémon diferentes.\n\n${torFmt(loja().suico)}\n\n*Prêmios*\n${torPremio()}\n🌟 ${SEGUIDOS} pódios seguidos: 1 lendário`;
C.torneio={ver:()=>{const t=torneio();return t&&{st:t.st,qd:t.qd,fm:t.fm||'m',vagas:TOR.VAGAS,min:TOR.MIN,p:t.p.map(x=>nomeVer(x.a)),lutas:t.j?t.j.map((m,k)=>({k,f:torLuz(m),m})).filter(z=>z.m.v==null&&z.m.x!=null&&(z.m.y!=null||z.m.b)).map(z=>({k:z.k,f:z.f,x:z.m.x,y:z.m.b?-1:z.m.y,nx:torN(t,z.m.x),ny:z.m.b?'Treinador':torN(t,z.m.y)})):[]};},texto:torAbreTx,chave:()=>torTexto(),
 abre:async(qd,avisa)=>{const t=torneio();if(t&&t.st!=='fim')throw 'Já tem um torneio aberto.';if(!loja().batalha)throw 'Liga primeiro a chave Batalha e ginásio.';if(avisa)await naoGrupo(LOJA,torAbreTx(qd).trim());jset(KTO,{st:'insc',ts:Date.now(),qd,fm:loja().suico?'s':'m',p:[]});ev('TORNEIO aberto');},
 comeca:async()=>{const t=torneio();if(!t||t.st!=='insc')throw 'As inscrições não estão abertas.';const ps=t.p.map(x=>({...x,f:torTime(x).map(y=>({n:y.n,nome:y.nome,s:!!y.s,iv:y.iv}))})),fora=ps.filter(x=>x.f.length<TOR.N),p=ps.filter(x=>x.f.length===TOR.N);if(p.length<TOR.MIN)throw `Precisa de pelo menos ${TOR.MIN} pessoas com ${TOR.N} Pokémon. Agora são ${p.length}.`;
  for(let i=p.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[p[i],p[k]]=[p[k],p[i]];}const n={...t,st:'jogo',p,j:t.fm==='s'?[]:torMonta(p),ini:Date.now()};if(t.fm==='s')n.j=torRodada(n,1);jset(KTO,n);ev('TORNEIO sorteado · '+p.length+' pessoas');
  await naoGrupo(LOJA,'🎲 *SAIU O SORTEIO!*\n\n'+torTexto()+(n.fm==='s'?torAvisaB(n):'')+(fora.length?`\n\nFicou de fora, sem ${TOR.N} Pokémon diferentes: ${fora.map(x=>nomeVer(x.a)).join(', ')}.`:''));return p.length;},
 wo:async(k,i)=>{const t=torneio(),b=t&&t.j[k]&&t.j[k].b,n=t&&torN(t,b?t.j[k].x:i),tx=torAvanca(k,i);if(!tx)throw 'Essa luta já foi decidida.';jset(KB,batalhas().map(b=>b.tor===k&&b.tt===t.ts&&!b.fim?{...b,c:Date.now()}:b));await naoGrupo(LOJA,(b?i<0?`🏳️ *${n}* não enfrentou o treinador e ficou sem o ponto.`:`🤖 *${n}* ganhou o ponto da luta com o treinador.`:`🏳️ *${n}* venceu porque o adversário não apareceu.`)+`\n\n${tx}`);},
 cancela:()=>{jset(KTO,null);ev('TORNEIO cancelado');}};
// ---------- v4.26: lendário da semana ----------
// Um lendário, uma vida só dividida por todos. Cada um luta na página (#r=) e deixa o que já tirou em /b/malori-raid-CODIGO; aqui só vale linha assinada com a chave da entrada.
// Vida = Q x (0,9 + 0,55 por pessoa que bateu, contando pelo menos 3), igual à página. Q (em dezenas) foi medido em simulação: o dano que um time misto de 6 costuma tirar de cada lendário.
// {id,ts,ini,ate,n,nome,q,p:[{a,u,k,d}],st:'on'|'fim',tx:aviso que falta mandar,z:resultado pra página}
const KRD='malori_caca_lendario',KRH='malori_caca_lendario_hist',KRN='malori_caca_lendario_nivel',RL=/^\/(lendario|entrar\s+(o\s+|no\s+)?lendario)(\s|$)/,RD_={SALA:10,LUTA:40,MAX:40,MAIS:15,GANHA:3,PERDE:1,ATRASO:90,Q:Object.fromEntries('144:62,145:42,146:56,150:41,151:70,243:51,244:77,245:68,249:55,250:47,251:76,377:66,378:69,379:59,380:56,381:50,382:39,383:46,384:49,385:57,386:56,480:65,481:50,482:52,483:43,484:30,485:84,486:38,487:49,488:75,489:63,490:53,491:53,492:70,493:42,494:63,638:53,639:54,640:83,641:49,642:52,643:39,644:47,645:52,646:45,647:54,648:55,649:45,716:39,717:54,718:74,719:60,720:59,721:54,772:69,773:59,785:64,786:39,787:53,788:51,789:179,790:110,791:48,792:45,800:58,801:45,802:44,807:58,808:108,809:63,888:46,889:47,890:50,891:72,892:57,893:75,894:110,895:62,896:61,897:57,898:111,905:43,1001:91,1002:83,1003:92,1004:50,1007:48,1008:48,1014:64,1015:71,1016:70,1017:94,1024:68,1025:54'.split(',').map(x=>x.split(':').map(Number)))};
const DIAS_=['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
// a força se ajusta sozinha: caiu, o próximo vem 35% mais forte; fugiu, vem mais fraco na medida do que faltou
const raidNivel=(win,f)=>jset(KRN,Math.round(Math.max(.4,Math.min(8,(jget(KRN)||1)*(win?1.35:Math.max(.6,Math.min(.9,f)))))*100)/100);
const raidEst=()=>jget(KRD),raid=()=>{const x=raidEst();return x&&x.st==='on'&&Date.now()<x.ate?x:null;};
const raidVida=(q,n)=>Math.round(q*(.9+.55*Math.max(3,n)));
const raidLink=x=>BAT.URL+'?'+x.ts.toString(36)+'#r='+[x.id,x.n,Math.floor(x.ini/1000).toString(36),Math.floor(x.ate/1000).toString(36),x.q].join('.');
const raidHora=t=>new Date(t).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}).replace(':','h');
const raidDado=eu=>timeDe(eu.nome).slice(0,BAT.MAX).map(codPk).join('')+itLink(eu);
// entra na luta (ou devolve o lugar que já tinha): [ok, erro ou {i,k,d}]
const raidEntra=(eu,id)=>{const x=raid();if(!x||id&&id!==x.id)return [0,'Essa luta já acabou. Fica de olho no grupo pro próximo lendário!'];const n=timeDe(eu.nome).length;if(n<3)return [0,`Você precisa de pelo menos 3 Pokémon diferentes pra lutar e tem ${n}. Bora caçar!`];
 let i=x.p.findIndex(z=>mesmaPessoa(jog(z),eu));if(i<0){if(x.p.length>=RD_.MAX)return [0,'Já tem gente demais nessa luta.'];i=x.p.push({a:eu.nome,u:eu.ids||[],k:chaveBat(),d:0})-1;jset(KRD,x);ev('LENDÁRIO · entrou '+eu.nome);}return [1,{i,k:x.p[i].k,d:raidDado(eu)}];};
const raidCmd=(eu,g)=>{const x=raid(),o=loja();if(!x)return `🟣 Nenhum lendário no grupo agora.`+(o.raid?` O próximo aparece ${DIAS_[o.rdia]}, às ${o.rhora}h.`:'');
 if(g){const lt=x.p.filter(z=>z.d>0),t=lt.reduce((a,z)=>a+z.d,0),f=Math.max(1,Math.round((1-t/raidVida(x.q,lt.length))*100));return `🟣 *${x.nome.toUpperCase()}* está no grupo! ${Date.now()<x.ini?`A luta começa às ${raidHora(x.ini)}.`:`Falta ${f}% da vida, e foge às ${raidHora(x.ate)}.`}\n👥 ${x.p.length} ${x.p.length===1?'pessoa entrou':'pessoas entraram'}\n\n${raidLink(x)}`;}
 const [ok,e]=raidEntra(eu);if(!ok)return e;return `🟣 *${nomeVer(eu.nome)}*, esta é a sua entrada contra *${x.nome}*, já com os seus Pokémon.\n\n${raidLink(x)}.${e.i}.${e.k}.${encodeURIComponent(nomeLink(nomeVer(eu.nome)))}.${e.d}${dexPar(eu)}\n\n${Date.now()<x.ini?`Escolhe o time e deixa a página aberta: começa às ${raidHora(x.ini)}.`:`Vai logo: ele foge às ${raidHora(x.ate)}!`}\n\n${SO_SEU}`;};
// resposta pra página: cifrada, porque o que o script publica é público
const pgRaid=async(eu,x,k)=>{const [ok,e]=raidEntra(eu,String(x.x));if(!ok)return [0,e];const t=e.i+'.'+e.k+'.'+e.d;let r='';for(let j=0;j<t.length;j+=32){const h=await assina(k,'raid|'+x.r+'|'+j/32);r+=[...t.slice(j,j+32)].map((c,q)=>(c.charCodeAt(0)^parseInt(h.slice(q*2,q*2+2),16)).toString(16).padStart(2,'0')).join('');}return [1,r];};
const raidReq=(id,method,data)=>new Promise((ok,rej)=>GM_xmlhttpRequest({method,url:'https://malori-batalha-default-rtdb.firebaseio.com/b/malori-raid-'+id+'.json',data:data?JSON.stringify(data):undefined,timeout:15000,onload:r=>{if(r.status!==200)return rej('http '+r.status);try{ok(JSON.parse(r.responseText));}catch(e){rej(e);}},onerror:()=>rej('rede'),ontimeout:()=>rej('demorou')}));
const raidTexto=x=>`🟣 *LENDÁRIO DA SEMANA: ${x.nome.toUpperCase()}!*\n\nEle é forte demais pra um só, então é *todo mundo junto contra ele*. Cada um luta do seu celular, com até 6 dos seus Pokémon, e a vida dele cai pra todos.\n\n⏰ A luta começa às *${raidHora(x.ini)}* e ele foge às *${raidHora(x.ate)}*\n🎯 Se cair, *todos que lutaram têm chance de capturar*. Quem tira mais vida tem um pouco mais\n🎒 Precisa ter 3 Pokémon diferentes\n\nEntra e já escolhe o time 👇\n${raidLink(x)}`;
const raidSolta=async n=>{if(raid())throw 'Já tem um lendário no grupo.';if(C.on)throw 'Tem um Pokémon solto agora. Tenta de novo quando a caçada acabar.';if(!dados())throw 'O WhatsApp Web ainda não está pronto.';if(temLeilao()||NU().leilaoRodando())throw 'Tem leilão rodando no grupo.';
 const v=raidEst();if(v&&v.st==='on')throw 'Ainda estou fechando o anterior. Tenta em 1 minuto.';const L=liberados().filter(p=>rar(p)==='lendario'&&RD_.Q[p.n]),h=jget(KRH)||[],f=L.filter(p=>!h.slice(-Math.min(6,L.length-1)).includes(p.n)),pk=n?L.find(p=>p.n===n):rnd(f.length?f:L);if(!pk)throw 'Não tem lendário nas gerações liberadas.';
 const A=Date.now(),ini=Math.ceil((A+RD_.SALA*60000)/60000)*60000,x={id:codNovo(()=>false),ts:A,ini,ate:ini+RD_.LUTA*60000,n:pk.n,nome:pk.nome,q:Math.round(RD_.Q[pk.n]*10*(jget(KRN)||1)),p:[],st:'on'};jset(KRD,x);
 try{if(!await fotoEvolucao({pk,r:'lendario',shiny:false},CAB+raidTexto(x),LOJA,'APARECEU!'))await naoGrupo(LOJA,raidTexto(x));}catch(e){jset(KRD,null);throw e;}
 jset(KRH,[...h,pk.n].slice(-20));anotar('lendario da semana','apareceu',pk.nome);ev('LENDÁRIO no grupo · '+pk.nome);return pk.nome;};
// caiu (win) ou fugiu: guarda tudo antes de avisar. O aviso fica em x.tx até sair
const raidFecha=(x,win)=>{const lt=x.p.map((z,i)=>({...z,i})).filter(z=>z.d>0).sort((a,b)=>b.d-a.d),V=raidVida(x.q,lt.length),tot=lt.reduce((a,z)=>a+z.d,0),ch=loja().rch,pk=lista().find(p=>p.n===x.n),pc=z=>Math.max(1,Math.round(z.d/Math.max(tot,1)*100))+'%';let c=[],tx='';
 if(win){c=lt.filter(z=>Math.random()*100<ch+RD_.MAIS*z.d/lt[0].d);if(!c.length){const o=lt.filter(z=>!ehDono(z.a));c=[rnd(o.length?o:lt)];}for(const z of c)guardar(jog(z),pk,'lendario',false,0,true);const fora=lt.filter(z=>!c.includes(z));for(const z of fora)darDoces(jog(z),RD_.GANHA);for(const z of lt)aquece(jog(z));
  const nm=c.map(z=>`*${nomeVer(z.a)}*`),j=nm.length>1?nm.slice(0,-1).join(', ')+' e '+nm.at(-1):nm[0];
  tx=`🎉 *${x.nome.toUpperCase()} FOI DERROTADO!*\n👥 ${lt.length} ${lt.length===1?'treinador lutou':'treinadores lutaram juntos'}\n\n🟣 ${j} ${c.length>1?'capturaram':'capturou'} o ${x.nome}!\n\n💥 *Quem mais tirou vida*\n${lt.slice(0,3).map((z,i)=>`${['🥇','🥈','🥉'][i]} ${nomeVer(z.a)}: ${pc(z)}`).join('\n')}`+(fora.length?`\n\n🍬 Quem não conseguiu ganhou ${nDoces(RD_.GANHA)}.`:'');}
 else if(lt.length){for(const z of lt)darDoces(jog(z),RD_.PERDE);const f=Math.max(1,Math.round((1-tot/V)*100));tx=`💨 *${x.nome.toUpperCase()} FUGIU!* Faltava ${f}% da vida.\n👥 ${lt.length} ${lt.length===1?'treinador lutou':'treinadores lutaram'}, e cada um ganhou ${nDoces(RD_.PERDE)}. Com mais gente dá pra derrubar!`;}
 if(lt.length)raidNivel(win,tot/V);jset(KRD,{...x,st:'fim',fim:Date.now(),v:!!win,c:c.map(z=>z.i),tx,z:{v:win?1:0,c:c.map(z=>z.i),dc:win?RD_.GANHA:lt.length?RD_.PERDE:0},pub:0});anotar('lendario da semana',win?'derrotado':'fugiu',x.nome,lt.length+' lutaram',c.map(z=>z.a).join(', ')||'-');for(const z of c)anotar('lendario da semana',z.a,'capturou',x.nome);ev('LENDÁRIO · '+x.nome+(win?' caiu, capturou: '+c.map(z=>z.a).join(', '):' fugiu')+' · '+lt.length+' lutaram');};
let raidIndo=false,raidErro=0;
const raidTick=async()=>{const n=NU();if(raidIndo||!dados()||n.pausa()||n.parado('caca')||Date.now()<raidErro)return;raidIndo=true;try{let x=raidEst();
 if(x&&x.st==='on'){const o=await raidReq(x.id,'GET').catch(e=>{raidErro=Date.now()+15000;if(Date.now()<x.ate+10*60000)throw e;return null;})||{};x=raidEst();if(!x||x.st!=='on')return;let caiu=0,mud=0;
  for(let i=0;i<x.p.length;i++){let y;try{y=JSON.parse(o['s'+i]);}catch(e){continue;}if(!y||!(y.d>=0))continue;if(await assina(x.p[i].k,y.d+'|'+(y.v?1:0))!==y.h)continue;const d=Math.min(x.q*8,Math.round(+y.d));if(d>x.p[i].d){x.p[i].d=d;mud=1;}if(y.v)caiu=1;}
  {const y=raidEst();if(!y||y.id!==x.id||y.st!=='on')return;for(let i=x.p.length;i<y.p.length;i++)x.p.push(y.p[i]);if(mud)jset(KRD,x);} // alguém entrou enquanto eu lia
  const lt=x.p.filter(z=>z.d>0),t=lt.reduce((a,z)=>a+z.d,0),V=raidVida(x.q,lt.length);if(lt.length&&(t>=V||caiu&&t>=V*.8))raidFecha(x,true);else if(Date.now()>x.ate+45000)raidFecha(x,false);else return;x=raidEst();}
 if(x&&x.st==='fim'){if(!x.pub){await raidReq(x.id,'PATCH',{z:JSON.stringify(x.z)});jset(KRD,{...raidEst(),pub:1});}
  if(x.tx&&!respondendo&&!C.on&&!n.leilaoRodando()){if(Date.now()-x.fim>3*3600000){jset(KRD,{...raidEst(),tx:''});return;}respondendo=true;try{const pk=lista().find(p=>p.n===x.n);if(!(x.v&&await fotoEvolucao({pk,r:'lendario',shiny:false},CAB+x.tx,LOJA,'CAPTURADO!')))await naoGrupo(LOJA,x.tx);jset(KRD,{...raidEst(),tx:''});}finally{respondendo=false;}}
  // a página precisa de um tempo pra ver o resultado; depois limpa o recado
  if(!x.lim&&Date.now()-x.fim>6*3600000){await raidReq(x.id,'DELETE').catch(()=>{});jset(KRD,{...raidEst(),lim:1});}}
 // hora marcada: uma vez no dia, com até 90 min de atraso (PC desligado, leilão, pausa)
 const o=loja(),d=new Date(),h=horaDia(o.rhora);if(o.raid&&d.getDay()===o.rdia&&Date.now()>=h&&Date.now()<h+RD_.ATRASO*60000&&o.rult!==diaSP()&&!C.on&&!respondendo&&!n.pausado()&&!temLeilao()&&!n.leilaoRodando()&&!raid()){respondendo=true;try{await raidSolta();lojaMuda({rult:diaSP()});}catch(e){raidErro=Date.now()+60000;throw e;}finally{respondendo=false;}}
 }catch(e){ev('lendário: '+e);}finally{raidIndo=false;}};
C.raid={ver:()=>{const x=raid();return x&&{nome:x.nome,ini:x.ini,ate:x.ate,p:x.p.map(z=>nomeVer(z.a)),link:raidLink(x)};},DIAS:DIAS_,hora:raidHora,solta:n=>raidSolta(n).then(r=>{lojaMuda({rult:diaSP()});return r;}),cancela:()=>{jset(KRD,null);ev('LENDÁRIO cancelado');},tick:()=>raidTick(),cfg:RD_};
// v4.01: a entrada de cada um, só no privado e só pra quem é um dos dois (o contato é conferido pelo WhatsApp)
const entrada=(eu,txt,g)=>{const id=(String(txt||'').toUpperCase().match(/^\s*\/ENTRAR\s+([A-Z0-9]{5})(?![A-Z0-9])/)||[])[1],l=batalhas(),b=id&&l.find(b=>b.id===id);
 if(g)return 'A entrada é no privado: abre o link do desafio, toca em *Vou batalhar* e envia a mensagem pra loja 😉';if(!id)return 'Faltou o código. Abre o link do desafio no grupo e toca em *Vou batalhar*.';
 if(!b||!b.k)return 'Não achei esse desafio. O link vale por 1 hora.';if(b.c)return 'Esse desafio foi cancelado. Manda */batalhar* no grupo pra começar outro.';if(b.fim)return 'Essa batalha já acabou. Manda */batalhar* no grupo pra começar outra.';if(b.ate<Date.now())return 'Esse desafio já venceu. Manda */batalhar* de novo no grupo.';
 const i=mesmaPessoa(jog(b.x),eu)?0:mesmaPessoa(jog(b.y),eu)?1:-1,o=i?b.x:b.y;if(i<0){ev('BATALHA · '+eu.nome+' tentou entrar em '+b.x.a+' x '+b.y.a);return `Esse desafio é entre *${nomeVer(b.x.a)}* e *${nomeVer(b.y.a)}*. Pra assistir, abre o link do grupo e toca em *Só vou assistir* 👀`;}
 b[i?'y':'x'].e=Date.now();salvaBat(l);return `⚔️ *${nomeVer(eu.nome)}*, esta é a sua entrada contra *${nomeVer(o.a)}*. \n\n${b.l.replace(/1$/,'e'+i+b.k)}${dexPar(eu)}\n\n${dexPar(eu)?SO_SEU:'🔒 O link é só seu, então não repassa.'}`;};
// v4.03: cancelar um desafio aberto. Depois que os dois entraram só o dono cancela (senão quem está perdendo cancelaria)
const cancelar=(eu,m,ch,g)=>{const l=batalhas(),dono=!!m.id.fromMe,cod=(String(m.body||'').toUpperCase().match(/^\s*\/CANCELAR\s+([A-Z0-9]{5})\s*$/)||[])[1],de=(b,j)=>[b.x,b.y].some(z=>mesmaPessoa(jog(z),j)),ab=l.filter(b=>!b.fim&&!b.c&&b.ate>Date.now()-180*60000).reverse();let c=ab.filter(b=>de(b,eu));const ma=abertas().find(x=>mesmaPessoa(jog(x),eu));if(ma&&!cod&&!c.length&&!m.quotedStanzaID){jset(KAB,abertas().filter(x=>!mesmaPessoa(jog(x),eu)));return {g:ma.g,aqui:'Cancelado.',grupo:`🚫 *${nomeVer(eu.nome)}* não está mais esperando adversário.`};}
 if(dono){if(cod)c=ab.filter(b=>b.id===cod);else if(g&&(m.quotedStanzaID||(m.mentionedJidList||[]).length)){const {alvo,erro}=quemMarcou(m,ch,'');if(erro)return {aqui:erro};c=ab.filter(b=>de(b,alvo));}else if(!c.length)c=ab;}
 if(!c.length)return {aqui:dono?'Não tem desafio aberto pra cancelar.':'Você não tem desafio aberto.'};
 if(dono&&c.length>1&&!c.every(b=>de(b,eu)))return {aqui:'Tem mais de um aberto. Manda /cancelar e o código:\n'+c.map(b=>`${b.id} · ${nomeVer(b.x.a)} x ${nomeVer(b.y.a)}`).join('\n')};
 const b=c[0];if(!dono&&b.k&&b.x.e&&b.y.e)return {aqui:'Os dois já entraram na batalha. Pra parar, usa o botão *Desistir* na página.'};
 b.c=Date.now();salvaBat(l);ev('BATALHA cancelada · '+b.x.a+' x '+b.y.a+' · por '+eu.nome);return {g:b.g,aqui:`Cancelado: ${nomeVer(b.x.a)} x ${nomeVer(b.y.a)}.`,grupo:`🚫 O desafio *${nomeVer(b.x.a)}* x *${nomeVer(b.y.a)}* foi cancelado.`};};
// devolve {grupo: texto pro grupo da batalha, aqui: resposta pra quem mandou}
const resultado=(eu,txt)=>{const c=lerCod(txt);if(!c)return {aqui:'Esse código não confere. Copia de novo do fim da batalha, ou toca no botão verde *Mandar o resultado*.'};
 const tz=torTrei(c.id);if(tz)return mesmaPessoa(jog(tz.t.p[tz.m.x]),eu)?torTreiRes(c):{aqui:'Esse código é da luta de outra pessoa.'};const G=jget(KG)||{p:{}},pg=G.p[c.id];if(pg)return resGin(eu,c,G,pg);
 const l=batalhas(),b=l.find(b=>b.id===c.id);if(!b)return {aqui:'Não achei essa luta. O link pode ser antigo: pede outro com */batalhar* no grupo ou */ginasio* no privado da loja.'};
 if(![b.x,b.y].some(z=>mesmaPessoa(jog(z),eu)))return {aqui:'Quem manda o resultado é um dos dois que batalharam 😉'};
 if(b.fim){if(b.g_!==c.g&&!b.div){b.div=true;salvaBat(l);avisaDono(`⚠️ Batalha ${b.x.a} x ${b.y.a}: chegaram dois resultados diferentes. Valeu o primeiro (${b.g_?b.y.a:b.x.a} venceu).`);}return {ja:true,aqui:'Esse resultado já tinha chegado e já saiu no grupo 👍'};}
 if(b.c)return {aqui:'Esse desafio foi cancelado, então o resultado não vale.'};
 if(b.k&&!(b.x.e&&b.y.e))return {aqui:`Esse resultado não vale: *${nomeVer((b.x.e?b.y:b.x).a)}* não pegou a entrada da batalha.`};
 if(b.ate<Date.now()-180*60000)return {aqui:'Esse desafio já venceu. Manda */batalhar* de novo pra valer.'};
 const v=c.g?b.y:b.x,p=c.g?b.x:b.y,hoje=diaSP(),dia=l.filter(z=>z.fim&&diaSP(z.fim)===hoje),de=(z,a)=>[z.x,z.y].some(k=>mesmaPessoa(jog(k),jog(a))),par=dia.some(z=>de(z,v)&&de(z,p)),dv=par||dia.filter(z=>de(z,v)).length>=BAT.DIA?0:BAT.GANHA,dp=par||dia.filter(z=>de(z,p)).length>=BAT.DIA?0:BAT.PERDE;
 b.fim=Date.now();b.g_=c.g;b.dv=dv;b.dp=dp;salvaBat(l);darDoces(jog(v),dv);darDoces(jog(p),dp);aquece(jog(v));anotar('batalha',v.a,'venceu',p.a,'doces '+dv+' e '+dp);ev('BATALHA fim · '+v.a+' venceu '+p.a);
 const rk=rankBat(),pos=rk.findIndex(x=>x[0]===v.a),pk=lista().find(x=>x.n===c.dest),dc=[dv&&`${nomeVer(v.a)} +${dv}`,dp&&`${nomeVer(p.a)} +${dp}`].filter(Boolean);
 const tt=torneio(),tx_=b.tor!=null&&tt&&tt.ts===b.tt?torAvanca(b.tor,torI(tt,jog(v))):'';
 return {g:b.g,aqui:'Resultado anotado! Já saiu no grupo 👍',grupo:`⚔️ *${nomeVer(v.a).toUpperCase()} VENCEU ${nomeVer(p.a).toUpperCase()}!*\n`+(c.des?`${nomeVer(p.a)} desistiu no meio.`:`${pk?`⭐ Destaque: ${pk.nome}${c.kos?` (${c.kos} ${c.kos===1?'nocaute':'nocautes'})`:''}\n`:''}💪 Terminou com ${c.pe}${b.tor!=null&&c.pe===3?' ou mais':''} de pé`)+(dc.length?`\n🍬 ${dc.join(' · ')}`:'')+(pos>=0?`\n🏆 ${pos+1}º na semana, com ${vitorias(rk[pos][1].v)} (*/topbatalha*)`:'')+(tx_?'\n\n'+tx_:'')};};
// v4.24: revanche (amistosa): só avisa no grupo. Os dois celulares mandam o mesmo código, então o segundo é ignorado. rv = [[quem venceu, hora, código]]
const REV={MAX:10,HORAS:3,JUNTO:45};
const revanche=(id,cod)=>{const c=lerCod(cod),l=batalhas(),b=c&&c.id===id&&l.find(b=>b.id===id);if(!b||!b.fim||b.c||b.tor!=null||Date.now()-b.fim>REV.HORAS*3600000)return null;const a=b.rv||(b.rv=[]);if(a.length>=REV.MAX||a.some(x=>x[2]===cod)||a.length&&Date.now()-a.at(-1)[1]<REV.JUNTO*1000)return null;
 a.push([c.g,Date.now(),cod]);salvaBat(l);const v=c.g?b.y:b.x,p=c.g?b.x:b.y,q=i=>(b.g_===i?1:0)+a.filter(x=>x[0]===i).length,pk=lista().find(x=>x.n===c.dest);ev('REVANCHE · '+v.a+' venceu '+p.a);
 return {g:b.g,grupo:`🔁 *${nomeVer(v.a).toUpperCase()} VENCEU A REVANCHE CONTRA ${nomeVer(p.a).toUpperCase()}!*\n`+(c.des?`${nomeVer(p.a)} desistiu no meio.`:`${pk?`⭐ Destaque: ${pk.nome}${c.kos?` (${c.kos} ${c.kos===1?'nocaute':'nocautes'})`:''}\n`:''}💪 Terminou com ${c.pe} de pé`)+`\n📊 Placar entre os dois: ${nomeVer(b.x.a)} ${q(0)} x ${q(1)} ${nomeVer(b.y.a)}\n_Amistosa: não vale doce nem ranking._`};};
// ---------- v4.25: análise das batalhas, só no chat do dono ----------
// A página manda a luta inteira; fica só neste navegador. l = [{c,ts,x,y,w,des,n,cl,t,it,rs,ev}] (x e y = quem jogou; w = 0 ou 1)
const KLU='malori_caca_lutas';
const guardaLuta=(b,a)=>{const l=jget(KLU)||[],c=lerCod(a&&a.c);if(!c||c.id!==b.id||l.some(z=>z.c===a.c)||!Array.isArray(a.ev)||!Array.isArray(a.t)||a.t.length!==2)return;const n=v=>Math.max(0,Math.min(9999,Math.round(+v)||0)),tx=v=>String(v).replace(/[*_~`\n]/g,'').slice(0,24);
 l.push({c:a.c,ts:Date.now(),x:b.x.a,y:b.y.a,w:c.g,des:c.des,n:c.n,cl:tx(a.cl||''),rev:l.some(z=>z.c.slice(0,5)===c.id),t:a.t.map(q=>(Array.isArray(q)?q:[]).slice(0,6).map(m=>[n(m[0]),n(m[1]),n(m[2])])),it:[0,1].map(i=>tx((a.it||[])[i]||'')),rs:[0,1].map(i=>{const q=(a.rs||[])[i];return q&&Array.isArray(q[1])?[n(q[0]),q[1].slice(0,3).map(n)]:null;}),
  ev:a.ev.slice(0,200).filter(Array.isArray).map(e=>[n(e[0]),e[1]?1:0,tx(e[2]),n(e[3]),...(e[2]==='g'?[tx(e[4]),n(e[5]),n(e[6]),typeof e[7]==='number'?e[7]:tx(e[7]),e[8]?1:0]:e[4]?[tx(e[4])]:[])])});jset(KLU,l.slice(-40));ev('luta guardada pra análise: '+b.x.a+' x '+b.y.a);};
const pkN=n=>(lista().find(p=>p.n===n)||{}).nome||'#'+n;
// tudo do lado do jogador i: dano de cada um, nocautes, golpes perdidos e a hora em que a luta virou
const contas=(l,i)=>{const o=1-i,dn=[{},{}],ko=[{},{}],q=[],viv=[l.t[0].length,l.t[1].length],per=[0,1].map(()=>({x:0,p:0,z:0,f:0,s:0,n:0,c:0}));let ult=null,maior=null,vira=null;
 for(const e of l.ev){const [t,j,tp,id]=e;if(tp==='g'){ult=e;const p=per[j],ef=e[7];dn[j][id]=(dn[j][id]||0)+e[6];if(ef==='x')p.x++;else if(ef==='p')p.p++;else if(ef!=='-'){p.n++;if(ef<1)p.f++;if(ef>1)p.s++;if(e[8])p.c++;}if(j===o&&e[6]&&(!maior||e[6]>maior[6]))maior=e;}
  else if(tp==='z')per[j].z++;else if(tp==='k'){const a=ult&&ult[0]===t&&ult[1]!==j&&ult[5]===id&&ult[6]?ult:null,an=viv[l.w]-viv[1-l.w];viv[j]--;if(a)ko[1-j][a[3]]=(ko[1-j][a[3]]||0)+1;const de=viv[l.w]-viv[1-l.w],x={t,j,id,a,viv:viv.slice()};q.push(x);if(an<=0&&de>0)vira=x;else if(de<=0)vira=null;}}
 return {dn,ko,q,per,maior,vira};};
const maxDe=o=>Object.entries(o).sort((a,b)=>b[1]-a[1])[0];
const vezes=(n,s,p)=>n+' '+(n===1?s:p);
const analisa=(l,i,eu)=>{const o=1-i,c=contas(l,i),P=c.per[i],R=c.per[o],meu=nomeVer(i?l.y:l.x),dele=nomeVer(i?l.x:l.y),q=eu?'Você':meu,seu=eu?'seu':'de '+meu,venci=l.w===i,vida=k=>l.t[k].filter(m=>m[1]>0);
 const time=k=>l.t[k].map(m=>`• ${pkN(m[0])}: ${c.dn[k][m[0]]||0} de dano${c.ko[k][m[0]]?`, ${vezes(c.ko[k][m[0]],'nocaute','nocautes')}`:''}${m[1]?` (sobrou com ${m[1]}% da vida)`:''}`).join('\n'),it=k=>l.it[k]&&LOJINHA.it[l.it[k]]?` · ${l.it[k][0].toUpperCase()+l.it[k].slice(1)}`:'';
 const kos=c.q.map(x=>`T${x.t}: ${x.j===o?'✅':'❌'} ${pkN(x.id)} de ${x.j===i?meu:dele} caiu`+(x.a?`, ${pkN(x.a[3])} usou ${x.a[4]}${x.a[7]>1?' (super efetivo)':''}${x.a[8]?' com crítico':''}`:' (veneno, queimadura, clima ou o próprio golpe)')+` · ${x.viv[i]} x ${x.viv[o]}`);
 const d=[],rs=l.rs[i],am=maxDe(c.dn[o]),boas=rs&&rs[1].filter(n=>n!==rs[0]).map(pkN);
 if(am&&+am[1])d.push(`Quem mais ${eu?'te machucou':'machucou '+meu} foi ${pkN(+am[0])}, com ${am[1]} de dano.`+(rs&&rs[0]===+am[0]&&boas.length?` Contra ele, dos que ${eu?'você tem':meu+' tem'}, vão melhor: ${boas.join(', ')}.`:''));
 if(P.f>=2)d.push(`${vezes(P.f,'golpe pouco efetivo','golpes pouco efetivos')} ou sem efeito, de ${P.n}. Trocar de Pokémon ali costuma valer mais que insistir.`);
 if(P.x)d.push(`${vezes(P.x,'golpe errou','golpes erraram')} (do outro lado: ${R.x}).`);if(P.z)d.push(`${vezes(P.z,'vez perdida','vezes perdidas')} por sono ou paralisia.`);if(R.c>P.c)d.push(`Azar: ${R.c} crítico${R.c>1?'s':''} contra ${P.c} ${eu?'seu':'de '+meu}${P.c===1?'':'s'}.`.replace('Meus','meus'));else if(P.c>R.c)d.push(`Sorte nos críticos: ${P.c} a ${R.c}.`);
 const inut=l.t[i].filter(m=>!c.dn[i][m[0]]&&l.ev.some(e=>e[2]==='t'&&e[1]===i&&e[3]===m[0])).map(m=>pkN(m[0]));if(inut.length)d.push(`${inut.join(' e ')} não ${inut.length>1?'causaram':'causou'} dano nenhum.`);
 return `📊 *${meu} x ${dele}*${l.rev?' (revanche)':''}\n${venci?'🏆':'💥'} ${q} ${venci?'venceu':'perdeu'} em ${l.n} turnos${l.des?', por desistência':` · ${vida(i).length} x ${vida(o).length} de pé`}${l.cl?' · clima: '+l.cl:''}\n\n*${eu?'Seu time':meu}*${it(i)}\n${time(i)}\n\n*${dele}*${it(o)}\n${time(o)}`+(kos.length?`\n\n*Nocautes* (✅ a favor)\n${kos.join('\n')}`:'')
  +(c.vira?`\n\n🔄 *Onde virou:* turno ${c.vira.t}, quando ${pkN(c.vira.id)} de ${c.vira.j===i?meu:dele} caiu. Dali em diante ${venci?'a vantagem foi '+(eu?'sua':'de '+meu):'a vantagem foi de '+dele} até o fim.`:'')
  +(c.maior?`\n💢 *Maior pancada levada:* ${c.maior[4]} de ${pkN(c.maior[3])} em ${pkN(c.maior[5])}, ${c.maior[6]} de dano${c.maior[7]>1?', super efetivo':''}${c.maior[8]?', crítico':''}.`:'')+(d.length?`\n\n💡 *O que dá pra tirar*\n${d.map(x=>'• '+x).join('\n')}`:'');};
const analise=a=>{const L=(jget(KLU)||[]).slice().reverse(),k=limpa(norm(a||'')).trim(),n=/^\d$/.test(k)?+k:0;let l=L.filter(z=>ehDono(z.x)||ehDono(z.y)),eu=true,lado=z=>ehDono(z.x)?0:1;
 if(k&&!n){const tem=z=>limpa(norm(z)).includes(k);eu=false;l=L.filter(z=>tem(z.x)||tem(z.y));lado=z=>tem(z.x)?0:1;}
 if(!l.length)return `Ainda não tenho luta ${eu?'sua':'dessa pessoa'} guardada. Guardo as batalhas do grupo e as revanches a partir da versão 4.25.`;if(n<2)return analisa(l[0],lado(l[0]),eu);
 l=l.slice(0,n);const s={},g={};let v=0;const li=l.map(z=>{const i=lado(z),c=contas(z,i),ok=z.w===i;v+=ok;for(const m of z.t[i]){const x=s[m[0]]||(s[m[0]]={d:0,k:0,n:0});x.d+=c.dn[i][m[0]]||0;x.k+=c.ko[i][m[0]]||0;x.n++;}for(const m of z.t[1-i]){const x=g[m[0]]||(g[m[0]]={d:0,k:0});x.d+=c.dn[1-i][m[0]]||0;x.k+=c.ko[1-i][m[0]]||0;}
  return `${ok?'🏆':'💥'} ${ok?'Venceu':'Perdeu de'} ${nomeVer(i?z.x:z.y)}${z.rev?' (revanche)':''} em ${z.n} turnos${c.vira?`, virou no ${c.vira.t}, com ${pkN(c.vira.id)} caindo`:''}`;}),or=o=>Object.entries(o).sort((a,b)=>b[1].k-a[1].k||b[1].d-a[1].d);
 const me=or(s),ri=or(g);return `📊 *${l.length===1?'Sua última batalha':`Suas últimas ${l.length} batalhas`}:* ${v} ${v===1?'vitória':'vitórias'} e ${l.length-v} ${l.length-v===1?'derrota':'derrotas'}\n\n${li.join('\n')}\n\n*Seus Pokémon*\n${me.slice(0,6).map(([p,x])=>`• ${pkN(+p)}: ${vezes(x.k,'nocaute','nocautes')} e ${x.d} de dano em ${vezes(x.n,'luta','lutas')}`).join('\n')}\n\n*Quem mais te deu trabalho*\n${ri.filter(z=>z[1].d).slice(0,3).map(([p,x])=>`• ${pkN(+p)}: ${vezes(x.k,'nocaute','nocautes')} e ${x.d} de dano`).join('\n')}\n\nManda */analise* pra ver a última em detalhe.`;};
// v4.28: treino contra o computador. /treino [facil|normal|dificil] [meus|sorteados]; sem nada, a pessoa escolhe na página. Com menos de 3 Pokémon, só dá pra jogar com sorteados
const linkTreino=(eu,t)=>{const te=timeDe(eu.nome),nv=/\bfacil\b/.test(t)?'f':/\bnormal\b/.test(t)?'n':/\bdificil\b/.test(t)?'d':'',s=/\b(sorte\w*|aleatori\w*|random\w*)\b/.test(t)?'s':'';
 return `🤖 *TREINO CONTRA O COMPUTADOR*\n*${nomeVer(eu.nome,'Treinador')}*, abre o link e escolhe: ${te.length<3?'com menos de 3 Pokémon diferentes, você joga com sorteados':'os seus Pokémon ou sorteados'}, no fácil, normal ou difícil.\n\n${BAT.URL}?${Date.now().toString(36)}#t=${encodeURIComponent(nomeLink(nomeVer(eu.nome,'Treinador'))).replace(/\./g,'')}.${te.slice(0,BAT.MAX).map(codPk).join('')}${itLink(eu)}.${nv}${s}0\n\n_É só treino: não dá doce nem conta no ranking._`;};
// v4.28: o nível é de cada pessoa e sobe 1 a cada vitória (p.w). Vai no link depois dos itens (N + letra); a força de cada nível está na página
const GIN_MAX=20,ginNivel=p=>Math.min(GIN_MAX,1+(p.w||0));
const linkGin=eu=>{const te=timeDe(eu.nome);if(te.length<3)return faltaTime(eu,te.length);const G=jget(KG)||{p:{}};let id=Object.keys(G.p).find(k=>mesmaPessoa(jog(G.p[k]),eu));if(!id){id=codNovo(c=>!!G.p[c]||batalhas().some(b=>b.id===c));G.p[id]={a:eu.nome,u:eu.ids||[],d:0,i:[]};}G.p[id].t=Date.now();jset(KG,G);
 const nv=ginNivel(G.p[id]);return `🏟️ *GINÁSIO DE HOJE: ${GINS[diaSP()%8].toUpperCase()}* · nível ${nv}\n*${nomeVer(eu.nome)}*, ${G.p[id].d>=diaSP()?'você já venceu o de hoje 🏅 O doce é um por dia, mas dá pra lutar de novo.':`este link é só seu e já vem com os seus Pokémon. Vencendo, você ganha ${nDoces(BAT.GIN)}${nv<GIN_MAX?' e o próximo líder vem um nível mais forte':''}.`}\n\n${linkBat('g',id,[[nomeLink(nomeVer(eu.nome)),te,itLink(eu)+'N'+B64_[nv]]])}${dexPar(eu)}\n\n_${dexStatus().ok?'Amanhã tem outro líder. Dá pra abrir direto na sua Pokédex, sem me mandar mensagem.':'Amanhã tem outro líder: é só mandar */ginasio* de novo.'}_`;};
// v4.29: ginásio pedido pela página da Pokédex. O link leva a força dos Pokémon e a resposta é pública: vai cifrado com a chave da pessoa
const pgGin=async(eu,x,k)=>{if(!loja().batalha)return [0,'O ginásio não está aberto agora.'];const t=linkGin(eu),z=(t.match(/#(g=[^\s&]+)/)||[])[1];if(!z)return [0,t.replace(/\s*\n+\s*/g,' ')];let r='';for(let j=0;j<z.length;j+=32){const h=await assina(k,'gin|'+x.r+'|'+j/32);r+=[...z.slice(j,j+32)].map((c,q)=>(c.charCodeAt(0)^parseInt(h.slice(q*2,q*2+2),16)).toString(16).padStart(2,'0')).join('');}return [1,r];};
const resGin=(eu,c,G,p)=>{if(!mesmaPessoa(jog(p),eu))return {aqui:'Esse código é do ginásio de outra pessoa. Manda */ginasio* pra pegar o seu link.'};const h=diaSP(),d=c.n===h%64?h:c.n===(h-1)%64&&new Date().getHours()<12?h-1:0;if(!d)return {aqui:'Esse código é de outro dia. Vence o líder de hoje e manda o novo 😉'};
 if(p.d>=d)return {ja:true,aqui:'O ginásio de hoje já está anotado 👍 Amanhã tem outro líder!'};const nv=ginNivel(p);p.d=d;const sobe=p.ul!==h;if(sobe){p.w=(p.w||0)+1;p.ul=h;}p.i=[...new Set([...(p.i||[]),d%8])];jset(KG,G);darDoces(eu,BAT.GIN);aquece(eu);anotar('ginasio',eu.nome,GINS[d%8],'doces '+BAT.GIN);ev('GINÁSIO · '+eu.nome+' · '+GINS[d%8]);
 return {aqui:`🏅 *${nomeVer(eu.nome)}* venceu o ginásio de *${GINS[d%8]}*, no nível ${nv}!\n🍬 +${BAT.GIN}, agora com ${nDoces(doces(eu.nome))} · Insígnias: ${p.i.length} de 8${p.i.length===8?' 👑':''}\n💪 ${ginNivel(p)>nv?`Amanhã o líder vem no nível ${ginNivel(p)}`:sobe?'Você está no nível máximo':'O nível sobe uma vez por dia, e o de hoje já subiu'}`};};
const naoGrupo=async(g,t)=>{const x=await W.__hidetag.mandar(NU().chatPor(g),W.__hidetag.fim(CAB+t));if(!x||x.messageSendResult!=='OK')throw 'resultado não confirmado no grupo';};
// g = grupo onde escreveram, ou '' no privado. Devolve a resposta ('' = nada a dizer)
const batalhaCmd=async(m,ch,g,t,eu)=>{const c=soCmd(t);if(RED.test(t))return dexEntrar(eu,g);if(RL.test(t))return raidCmd(eu,g);if(c==='/ovo')return ovoCmd(eu);
 if(c==='/treino'){if(!g)return linkTreino(eu,t);if(ehDono(eu.nome)){await sendSelf('🤖 '+linkTreino(eu,t));return '';}return '🤖 O treino é no privado, porque o link leva os seus Pokémon. Toca aqui e envia a mensagem que já vem pronta:\nhttps://wa.me/5511952977978?text=%2Ftreino';}
 if(c==='/comecar'){if(!g||!loja().comeco){const q=comecoDe(eu),r=comecarCmd(eu,t.replace(/^\S+\s*/,''));if(comecoDe(eu)!==q&&dexStatus().ok)await dexManda(true).catch(()=>{});return r;}const q=comecoDe(eu),r=comecarGrupo(eu,t.replace(/^\S+\s*/,''));if(comecoDe(eu)!==q&&dexStatus().ok)dexManda(true).catch(()=>{});return r;}
 if(c==='/resultado'){const r=resultado(eu,m.body);if(r.grupo){if(r.g===g)return r.grupo;await naoGrupo(r.g,r.grupo);return r.aqui;}return g&&r.ja?'':r.aqui;}
 if(c==='/cancelar'){const r=cancelar(eu,m,ch,g);if(!r.grupo||r.g===g)return r.grupo||r.aqui;await naoGrupo(r.g,r.grupo);return r.aqui;}
 if(c==='/torneio'&&!g)return torCmd(eu,'',norm(m.body));if(c==='/entrar')return entrada(eu,m.body,g);if(c==='/topbatalha')return textoRankBat();if(c==='/ginasio'){if(!g)return linkGin(eu);if(ehDono(eu.nome)){await sendSelf('🤖 '+linkGin(eu));return '';}return (dexStatus().ok?'🏟️ O ginásio abre na sua Pokédex ou no privado da loja. No privado, toca aqui':'🏟️ O ginásio é no privado da loja. Toca aqui')+' e envia a mensagem que já vem pronta:\nhttps://wa.me/5511952977978?text=%2Fginasio';}if(!g)return 'O desafio é no grupo: '+USO_BAT.replace('⚔️ Pra','pra');
 if(c==='/torneio'){const t=torneio(),i=t&&t.st==='jogo'?torI(t,eu):-1;if(i>=0&&torBye(t,i)>=0&&ehDono(eu.nome)){await sendSelf('🤖 '+torCmd(eu,'',norm(m.body)));return '';}return torCmd(eu,g,norm(m.body));}if(c==='/bora')return batalhaAberta(eu,g,true);const {alvo,erro}=quemMarcou(m,ch,USO_BAT);return erro||(alvo?desafiar(eu,alvo,g):batalhaAberta(eu,g));};
// desligada no menu: só você começa (pra testar). Resultado de batalha que já saiu vale sempre
const batPode=(m,t)=>RB.test(t)&&(loja().batalha||RL.test(t)&&(!!raid()||loja().raid)||RED.test(t)||/^\/(ovo|comecar|treino)(\s|$)/.test(t)||m.id.fromMe||(/^\/resultado/.test(t)&&!!lerCod(m.body)&&batalhas().some(b=>b.id===lerCod(m.body).id))||(/^\/entrar\s/.test(t)&&batalhas().some(b=>b.id===t.slice(7).trim().slice(0,5).toUpperCase()))||(/^\/cancelar(\s|$)/.test(t)&&batalhas().some(b=>!b.fim&&!b.c&&b.ate>Date.now())));
// privado da loja: /resultado e /ginasio de quem mandou nos últimos 10 min
const SO_GRUPO=/^\/(dex|meuspkm|rankpkm|topcaca|evoluir|nomear|trocar|aceito|aceitar|recuso|recusar|batalhar|batalha|bora|cmd|comandos)(\s|$)/;
const lerPV=async(vistos,de)=>{const C_=W.require('WAWebCollections'),self=NU().selfChat(),deC=loja().comeco?Math.min(de,Date.now()-6*36e5):de;let conv=0;
 // só o nome (ou sem a barra) vale quando eu acabei de perguntar qual ele quer
 const pvTxt=m=>{const t=atalho(norm(m.body).trim());return !t.startsWith('/')&&conv&&m.t>=conv&&(/^comecar(\s|$)/.test(t)||t.length<30&&comecoAcha(t))?'/comecar '+t.replace(/^comecar\s*/,''):t;};
 for(const ch of C_.Chat.getModelsArray()){if(!ch||!ch.id||!ch.msgs||ch===self||!/^(c\.us|lid)$/.test(ch.id.server||'')||(ch.t&&ch.t*1000<deC))continue;const ult=ch.msgs.getModelsArray().slice(-30);conv=loja().comeco&&(ult.find(x=>x&&x.id&&x.id.fromMe&&/escolhe o seu primeiro Pokémon/.test(x.body||''))||{}).t||0;
  const m=ult.find(m=>m&&m.id&&!m.id.fromMe&&m.type==='chat'&&m.t*1000>=(/^\/comecar(\s|$)/.test(pvTxt(m))?deC:de)&&!vistos.includes(String(m.id.id))&&(RX.test(pvTxt(m))||SO_GRUPO.test(pvTxt(m))||/^\/(lendario|resultado|ginasio|topbatalha|entrar|cancelar|torneio|ovo|comecar|treino)(\s|$)/.test(pvTxt(m))&&batPode(m,pvTxt(m))));if(!m)continue;
  vistos.push(String(m.id.id));jset(KC,vistos.slice(-600));const t=pvTxt(m),k=C_.Contact.get(ch.id)||m.senderObj||{},eu=jogador(nomeContato(k,ch.id),k,ch.id),u=usos['pv|'+eu.nome]=(usos['pv|'+eu.nome]||[]).filter(x=>Date.now()-x<FREIO.MIN*60000);if(u.length>=FREIO.N*2){ev('privado: '+soCmd(t)+' ignorado, muitos seguidos de '+eu.nome);return true;}u.push(Date.now());
  const r=eu.nome==='Alguém'?'Não consegui ver quem você é. Manda no grupo, por favor.':RX.test(t)?textoExplica(t.replace(/^\S+\s*/,'')):SO_GRUPO.test(t)?`O *${soCmd(t)}* funciona no grupo da malori TCG. Manda lá 😉\nAqui no privado você pode usar */entrar dex*, */ginasio*, */treino*${loja().ovo?', */ovo*':''} e */explica*.`:await batalhaCmd(m,ch,'',t,eu);if(r){const x=await W.__hidetag.mandar(ch,W.__hidetag.fim(CAB+r),{quotedMsg:m});if(!x||x.messageSendResult!=='OK')throw 'resposta no privado não confirmada';}ev('privado: '+soCmd(t)+' respondido pra '+eu.nome);return true;}
 return false;};
// v4.08: resultado que a página deixou no Firebase. Vem com a chave da entrada (k), que só os dois jogadores têm. Aqui: {r:código,k:chave}
const RES='https://malori-batalha-default-rtdb.firebaseio.com/b/malori-resultado.json',KR='malori_caca_res_vistos';
const fbRes=(method,data)=>new Promise((ok,rej)=>GM_xmlhttpRequest({method,url:RES,data:data?JSON.stringify(data):undefined,timeout:15000,onload:r=>{if(r.status!==200)return rej('http '+r.status);try{ok(JSON.parse(r.responseText));}catch(e){rej(e);}},onerror:()=>rej('rede'),ontimeout:()=>rej('demorou')}));
// pedido de permissão do Tampermonkey esperando (ou negado): avisa o dono, uma vez a cada 12 h
let resRuim=0;const faltaPerm=()=>{const K='malori_caca_res_aviso';if(Date.now()-(jget(K)||0)<12*36e5)return;jset(K,Date.now());avisaDono('Não estou conseguindo ler o resultado automático das batalhas. No computador, procura uma aba do Tampermonkey pedindo acesso a *firebaseio.com* e clica em *Sempre permitir*. Se não tiver aba nenhuma, manda /atualiza aqui que ela aparece de novo. Até lá, o resultado entra pelo botão de mandar à mão.');};
let lendoRes=0;const lerRes=async()=>{const n=NU();if(lendoRes||respondendo||(C.on&&!C.esperando)||!dados()||n.pausa()||n.parado('caca')||n.leilaoRodando())return; // só lê e manda texto pelos módulos, não usa a tela: o menu aberto não atrapalha
 const A=Date.now(),G=jget(KG)||{p:{}},l=batalhas();if(!l.some(b=>!b.c&&(b.fim?b.k&&A-b.fim<REV.HORAS*3600000:b.ate>A-180*60000))&&!Object.values(G.p).some(p=>p.t>A-7*864e5&&p.d<diaSP())&&!((torneio()||{}).j||[]).some(m=>m.b&&m.id&&m.v==null))return;
 lendoRes=1;let o;const tp=setTimeout(faltaPerm,25000);try{o=await fbRes('GET');resRuim=0;}catch(e){ev('resultado automático: '+e);if(++resRuim>=4)faltaPerm();return;}finally{clearTimeout(tp);lendoRes=0;}
 const vistos=jget(KR)||[],novos=Object.keys(o||{}).filter(k=>!vistos.includes(k)).sort();if(!o||respondendo)return;
 respondendo=true;try{for(const k of novos.slice(0,20)){vistos.push(k);jset(KR,vistos.slice(-200));let x;try{x=JSON.parse(o[k]);}catch(e){continue;}if(x&&x.an){const ca=lerCod(x.an.c),b=ca&&batalhas().find(b=>b.id===ca.id);if(b&&b.k&&b.k===x.k)try{guardaLuta(b,x.an);}catch(e){ev('ERRO luta: '+e);}continue;}if(x&&x.rv){const cr=lerCod(x.rv),b=cr&&batalhas().find(b=>b.id===cr.id);if(!b||!b.k||b.k!==x.k)continue;const res=revanche(cr.id,String(x.rv));if(res){await naoGrupo(res.g,res.grupo);ev('revanche no grupo: '+b.id);}continue;}const c=x&&lerCod(x.r);if(!c)continue;
   const tr_=torTreiRes(c);if(tr_){if(tr_.grupo)await naoGrupo(tr_.g,tr_.grupo);continue;}const pg=G.p[c.id];if(pg){resGin(jog(pg),c,G,pg);continue;}
   const b=batalhas().find(b=>b.id===c.id);if(!b||!b.k||b.k!==x.k)continue;const res=resultado(jog(b.x),'/resultado '+x.r);if(res.grupo){await naoGrupo(res.g,res.grupo);ev('resultado automático: '+b.id);}}
  if(Object.keys(o).length)await fbRes('PATCH',Object.fromEntries(Object.keys(o).map(k=>[k,null]))).catch(()=>{});
 }catch(e){ev('ERRO resultado automático: '+e);}finally{respondendo=false;}};
// ---------- v4.12: Pokédex online ----------
// Escreve em /dex com PATCH {pub:{t,d},k:chave.hora}. As regras do Firebase só aceitam se k começa com a chave deste navegador e é diferente da última; k não pode ser lida por ninguém.
const DEXO={URL:'https://gabmaloristore-ops.github.io/malori-whatsapp/dex/',FB:'https://malori-batalha-default-rtdb.firebaseio.com/dex.json',KC:'malori_dex_chave',KI:'malori_dex_ids',KS:'malori_dex_status',KO:'malori_dex_respostas',KV:'malori_dex_vistos',ACAO:'https://malori-batalha-default-rtdb.firebaseio.com/b/malori-dex.json'};
const sorteiaTxt=n=>{const L='ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789',v=crypto.getRandomValues(new Uint8Array(n));return [...v].map(x=>L[x%L.length]).join('');};
const dexChave=()=>{let k=jget(DEXO.KC);if(!k){k=sorteiaTxt(28);jset(DEXO.KC,k);}return k;};
const dexRegras=()=>JSON.stringify({rules:{b:{$s:{'.read':'$s.length > 4 && $s.length < 60','.write':'$s.length > 4 && $s.length < 60','.validate':'newData.hasChildren()',$m:{'.validate':'newData.isString() && newData.val().length < 20000'}}},
 dex:{'.write':`newData.child('k').isString() && newData.child('k').val().beginsWith('${dexChave()}.') && newData.child('k').val() !== data.child('k').val()`,pub:{'.read':true,d:{'.validate':'newData.isString() && newData.val().length < 2000000'}}}}},null,2);
// código de cada pessoa no link: sorteado, porque um feito do telefone daria pra descobrir o número
const dexIds=l=>{const I=jget(DEXO.KI)||{},m=new Map();let mud=false;for(const {a,u} of l){let id=Object.keys(I).find(k=>I[k].u.some(x=>u.includes(x)))||Object.keys(I).find(k=>I[k].a===a&&(!I[k].u.length||!u.length));if(!id){id=sorteiaTxt(7);I[id]={a,u:[]};mud=true;}const uu=[...new Set([...I[id].u,...u])];if(I[id].a!==a||uu.length!==I[id].u.length){I[id]={...I[id],a,u:uu};mud=true;}m.set(a,id);}if(mud)jset(DEXO.KI,I);return m;};
const dexNome=a=>{const n=nomeVer(a,'Treinador');return /^Final \d/.test(n)?'Treinador':String(n).slice(0,24);};
const dexDados=()=>{const G=new Map(),de=a=>{if(!G.has(a))G.set(a,{a,u:[],m:[],v:new Set(),q:0,h:0});return G.get(a);};
 for(const c of capturas()){const x=de(c.a);if(c.u&&!x.u.length)x.u=c.u;if(c.fora)x.v.add(c.n);else x.m.push([c.n,c.s?1:0,...(c.nk?[c.nk]:[])]);for(const z of jaTeve(c))if(z.a!==c.a){const y=de(z.a);y.v.add(c.n);if(z.u&&!y.u.length)y.u=z.u;}const o=de(dono0(c));o.q+=c.p;if(!c.g&&!c.ev)o.h++;}
 G.delete('Alguém');const GI=jget(KG)||{p:{}},ids=dexIds([...G.values()]),p={};for(const x of G.values()){const t=new Set(x.m.map(y=>y[0]));p[ids.get(x.a)]={n:dexNome(x.a),m:x.m,v:[...x.v].filter(n=>!t.has(n)),c:doces(x.a),q:x.q,h:x.h};const j={nome:x.a,ids:x.u},it=itensDe(j),o=ovoDe(j),y=p[ids.get(x.a)];if(it.length)y.i=it;if(o)y.e=[o.r,o.ini,o.ate,...(o.r===3?[o.t]:[])];if(ovoHoje(j))y.y=diaSP();if(comprouHoje(j))y.w=diaSP();const dz=diaDe(j);if(dz.d>=diaSP()-1)y.di=[dz.d,dz.s];const co=comecoDe(j);if(co)y.co=co;const tl=capturas().filter(c=>c.a===x.a&&c.tl&&!c.fora).map(c=>c.n);if(tl.length)y.tl=tl;const pd=podios(j);if(pd)y.pd=pd;if(temPio(j))y.pi=1;else if(diaSP()<=PIO.ATE&&loja().gens.includes(1))y.pi=pioDe(j);const gi=Object.values(GI.p).find(z=>mesmaPessoa(jog(z),j));if(gi)y.gi=[gi.d||0,ginNivel(gi)];}
 const F_=filhotes();return {txt:JSON.stringify({w:(x=>x?[x.id,x.n,Math.floor(x.ini/1000),Math.floor(x.ate/1000),x.q]:undefined)(raid()),g:loja().gens,gn:loja().batalha?[BAT.GIN,GINS]:undefined,br:loja().compra?1:undefined,pi:[PIO.N,PIO.D,PIO.ATE],dc:[DIA.Q,DIA.CADA,DIA.MAIS],cm:loja().comeco?['livre','ini'].map(c=>comecoPks(c).map(p=>p.n)):undefined,e:[CUSTO.comum,CUSTO.incomum,CUSTO.raro,CUSTO.lendario],q:trocas().filter(o=>o.g===LOJA&&ids.get(o.de.nome)).map(o=>[chaveTroca(o),ids.get(o.de.nome),o.pra?ids.get(o.pra.nome)||'?':'',o.da.n,o.da.shiny?1:0,o.quer.n,o.quer.shiny?1:0,o.ate]),l:{...LOJINHA,ovo:loja().ovo?LOJINHA.ovo:[],tp:loja().ovo?{...LOJINHA.tp,t:TIPO_TXT.map((_,i)=>i).filter(i=>F_.some(p=>doTipo(p,i)))}:undefined,v:(loja().vit?vitrine():[]).map(p=>[p.n,VIT[rar(p)]])},z:(()=>{const t=torneio();if(!t||t.st==='fim'&&Date.now()-t.fim>3*864e5)return undefined;return {s:t.st,q:t.qd||'',v:TOR.VAGAS,r:TOR.PREMIO.map(([a,b,c])=>[c||NOME_RAR[a].toLowerCase(),b]),i:t.p.map(x=>[ids.get(x.a)||'',torTime(x).map(y=>[y.n,y.s?1:0])]),fm:t.fm||'m',cl:t.fm==='s'&&t.j?torOrdem(t).map(x=>[x.i,x.p]):undefined,j:(t.j||[]).map(m=>[m.f==='r'?'r'+m.r:m.f,m.x,m.y,m.v,m.b?2:m.so?1:0])};})(),p,o:Object.fromEntries((jget(DEXO.KO)||[]).filter(x=>Date.now()-x[3]<15*60000).map(x=>[x[0],[x[1],x[2]]])),r:rankSemana().filter(([a])=>ids.has(a)).slice(0,30).map(([a,x])=>[ids.get(a),x.pts,x.cap])}),ids};};
const dexStatus=()=>jget(DEXO.KS)||{};
let dexIndo=false,dexUlt='',dexVez=0;
const dexManda=async(ja)=>{const n=NU();if(ja)for(let i=0;dexIndo&&i<50;i++)await S(400);if(dexIndo||(!ja&&(!jget(DEXO.KC)||n.pausa()||n.parado('caca')||Date.now()<dexVez)))return dexStatus();const d=dexDados(),st=dexStatus();
 if(!ja&&d.txt===dexUlt)return st;dexIndo=true;const t=Date.now();
 try{const cod=await new Promise((ok,rej)=>GM_xmlhttpRequest({method:'PATCH',url:DEXO.FB,data:JSON.stringify({pub:{t,d:d.txt},k:dexChave()+'.'+t}),timeout:20000,onload:r=>ok(r.status),onerror:()=>rej('rede'),ontimeout:()=>rej('demorou')}));
  if(cod!==200)throw cod===401||cod===403?'regras':'http '+cod;dexUlt=d.txt;dexVez=t+45000;jset(DEXO.KS,{ok:t});if(!st.ok)ev('Pokédex online no ar');
 }catch(e){dexVez=t+(e==='regras'?10:3)*60000;jset(DEXO.KS,{ok:e==='regras'?0:st.ok||0,erro:String(e),ts:t});ev('Pokédex online: '+e);}finally{dexIndo=false;}return dexStatus();};
// link da pessoa, só quando a página está no ar
const dexLink=a=>{try{if(!dexStatus().ok)return '';const x=capturas().find(c=>c.a===a);if(!x)return '';const id=dexIds([{a,u:x.u||[]}]).get(a);return `\n\n📱 Com os desenhos: ${DEXO.URL}#p=${id}`;}catch(e){return '';}};
// v4.14: link particular, que deixa a pessoa evoluir e dar nome pela página
const RED=/^\/entrar\s+(a\s+|na\s+)?(pokedex|dex)\s*$/;
// código e chave da pessoa na página, pra ir junto nos links do privado: da próxima vez ela entra direto. '' = Pokédex online desligada
const dexPar=eu=>{try{if(!dexStatus().ok)return '';const x=capturas().find(c=>c.a===eu.nome);if(!x)return '';const id=dexIds([{a:eu.nome,u:x.u||eu.ids||[]}]).get(eu.nome),I=jget(DEXO.KI)||{};if(!I[id].k){I[id].k=sorteiaTxt(20);jset(DEXO.KI,I);}return '&d='+id+'.'+I[id].k;}catch(e){return '';}},SO_SEU='🔒 O link é só seu: quem tiver ele mexe nos seus Pokémon. Neste celular, da próxima vez você entra direto, sem me mandar mensagem.';
const dexEntrar=(eu,g)=>{if(!dexStatus().ok)return 'A Pokédex online ainda não está ligada.';if(g)return '📱 Pra usar a página, me chama no privado:\nhttps://wa.me/5511952977978?text=%2Fentrar%20dex';const x=capturas().find(c=>c.a===eu.nome);if(!x)return loja().comeco&&!(comecoDe(eu)&1)?comecarCmd(eu,''):'Você ainda não tem nenhum Pokémon. Captura um no grupo e me manda de novo 😉';
 const id=dexIds([{a:eu.nome,u:x.u||eu.ids||[]}]).get(eu.nome),I=jget(DEXO.KI)||{};if(!I[id].k){I[id].k=sorteiaTxt(20);jset(DEXO.KI,I);}
 return `📱 *${nomeVer(eu.nome,'Treinador')}*, este é o link da sua Pokédex. Por ele dá pra evoluir, trocar e usar a lojinha:\n${DEXO.URL}#p=${id}&k=${I[id].k}${loja().comeco&&comecoPks('ini').length&&!(comecoDe(eu)&2)?`\n\n🎁 Toca em *Colocar na tela do celular* e abre pelo ícone novo: você escolhe ${iniNomes()}, de graça.`:''}\n\n🔒 É só seu: quem tiver ele mexe nos seus Pokémon.`;};
const assina=async(k,t)=>{const e=new TextEncoder(),c=await crypto.subtle.importKey('raw',e.encode(k),{name:'HMAC',hash:'SHA-256'},false,['sign']),b=new Uint8Array(await crypto.subtle.sign('HMAC',c,e.encode(t)));return [...b].map(x=>x.toString(16).padStart(2,'0')).join('');};
const reqDex=(method,data)=>new Promise((ok,rej)=>GM_xmlhttpRequest({method,url:DEXO.ACAO,data:data?JSON.stringify(data):undefined,timeout:15000,onload:r=>{if(r.status!==200)return rej('http '+r.status);try{ok(JSON.parse(r.responseText));}catch(e){rej(e);}},onerror:()=>rej('rede'),ontimeout:()=>rej('demorou')}));
// troca e entrada pedidas pela página. A troca aparece no grupo como se fosse escrita lá; a entrada volta cifrada, porque a resposta é pública
const pgTroca=async(eu,x,I)=>{if(NU().leilaoRodando())return [0,'Tem leilão no grupo agora. Pede de novo quando acabar.'];const [da,quer]=[x.n,x.v].map(n=>lista().find(p=>p.n===+n)),[pra,sa,sq]=String(x.x||'').split(',');if(!da||!quer)return [0,'Não achei esse Pokémon.'];const u=usos['pg|'+eu.nome]=(usos['pg|'+eu.nome]||[]).filter(t=>Date.now()-t<FREIO.MIN*60000);if(u.length>=FREIO.N)return [0,'Muitos pedidos seguidos. Espera uns minutos.'];
 const q=pra?Object.hasOwn(I,pra)&&I[pra]:null;if(pra&&!q)return [0,'Não achei essa pessoa.'];const n_=(p,s)=>p.nome.toLowerCase()+(s==='1'?' shiny':''),t=trocar(eu,n_(da,sa)+' por '+n_(quer,sq),q?{nome:q.a,ids:q.u||[],ap:''}:null,LOJA);if(!t.startsWith('🔁'))return [0,t];u.push(Date.now());await naoGrupo(LOJA,t);return [1,'Pedido mandado no grupo! Vale por '+MIN_TROCA+' minutos.'];};
const pgResp=async(eu,sim,id)=>{if(NU().leilaoRodando())return [0,'Tem leilão no grupo agora. Tenta de novo quando acabar.'];const o=trocas().find(o=>o.g===LOJA&&chaveTroca(o)===id&&(o.pra?mesmaPessoa(o.pra,eu):sim&&!mesmaPessoa(o.de,eu))||o.g===LOJA&&chaveTroca(o)===id&&!sim&&mesmaPessoa(o.de,eu));if(!o)return [0,'Essa troca não está mais valendo.'];const t=responderTroca(eu,sim,'',LOJA,id);if(!/^[🤝❌]/u.test(t))return [0,t||'Não consegui agora.'];await naoGrupo(LOJA,t);return [1,sim?'Troca fechada!':'Troca cancelada.'];};
const pgEntra=async(eu,x,k)=>{const t=entrada(eu,'/entrar '+String(x.x).slice(0,5),''),m=t.match(/\.e([01])([A-Z0-9]{12})(&|\s|$)/);if(!m)return [0,t];const h=await assina(k,'entra|'+x.r);return [1,m[1]+[...m[2]].map((c,i)=>(c.charCodeAt(0)^parseInt(h.slice(i*2,i*2+2),16)).toString(16).padStart(2,'0')).join('')];};
// pedido: {i:pessoa,a:'evo'|'nome'|'item'(x)|'dia'|'com'|'ini'(n = Pokémon de começo)|'plat'(n = pontos, x = sala)|'ovo'(n = 0 a 3, x = tipo)|'pk'(da vitrine)|'troca'(n = dá, v = quer, x = pessoa,shiny,shiny)|'sim'|'nao'(x = troca)|'entra'(x = sala)|'raid'(x = lendário da semana)|'gin'(ginásio do dia)|'risco'(lendário de torneio)|'choca'|'tor'(x = 6 números ou 'sair'),n:nº,v:nº da evolução,x:apelido,t:hora,r:número único,h:assinatura de i|a|n|v|x|t|r}. Vale por 12 h e uma vez só
let lendoDex=false,dexErroEm=0;const lerDex=async()=>{const n=NU();if(lendoDex||respondendo||(C.on&&!C.esperando)||!dexStatus().ok||!dados()||n.pausa()||n.parado('caca')||Date.now()<dexErroEm)return;lendoDex=true;
 try{let o;try{o=await reqDex('GET');}catch(e){dexErroEm=Date.now()+60000;return;}const ks=Object.keys(o||{}).sort().slice(0,30);if(!ks.length||respondendo||(C.on&&!C.esperando))return;
  respondendo=true;try{const V=jget(DEXO.KV)||[],R=(jget(DEXO.KO)||[]).filter(x=>Date.now()-x[3]<15*60000),I=jget(DEXO.KI)||{},ja=new Set();let fez=false;
   for(const q of ks){let x;try{x=JSON.parse(o[q]);}catch(e){continue;}if(!x||typeof x!=='object')continue;const p=I[String(x.i)],id=String(x.r||'');if(!p||!p.k||!/^\w{8,24}$/.test(id)||V.includes(id)||!(Math.abs(Date.now()-x.t)<12*36e5))continue;
    if(await assina(p.k,[x.i,x.a,x.n,x.v||'',x.x||'',x.t,x.r].join('|'))!==x.h)continue;V.push(id);jset(DEXO.KV,V.slice(-300));fez=true;
    if(['evo','nome','troca'].includes(x.a)){const kx=[x.i,x.a,x.n,x.v||'',x.x||''].join('|');if(ja.has(kx)){R.push([id,0,'Esse pedido já tinha chegado, então contei uma vez só.',Date.now()]);jset(DEXO.KO,R.slice(-40));continue;}ja.add(kx);}
    const eu={nome:p.a,ids:p.u||[],ap:''},pk=lista().find(y=>y.n===+x.n);let ok=0,t='Não achei esse Pokémon.';if(x.a==='plat'){t=platPede(eu,x,id);if(!t)continue;}else if(['troca','sim','nao','entra','raid','gin'].includes(x.a))try{[ok,t]=x.a==='gin'?await pgGin(eu,x,p.k):x.a==='troca'?await pgTroca(eu,x,I):x.a==='entra'?await pgEntra(eu,x,p.k):x.a==='raid'?await pgRaid(eu,x,p.k):await pgResp(eu,x.a==='sim',String(x.x));}catch(e){t='Não consegui agora. Tenta de novo.';ev('ERRO dex '+x.a+': '+e);}else if(['item','ovo','choca','tor','pk','risco','dia','com','ini'].includes(x.a))try{[ok,t]=x.a==='com'?comecar(eu,+x.n,'livre'):x.a==='ini'?comecar(eu,+x.n,'ini'):x.a==='dia'?pegaDia(eu,x.t):x.a==='item'?comprarItem(eu,String(x.x)):x.a==='ovo'?comprarOvo(eu,+x.n,+x.x):x.a==='pk'?comprarPk(eu,+x.n):x.a==='risco'?arriscar(eu,+x.n):x.a==='choca'?chocar(eu):x.x==='sair'?torSai(eu):torEntra(eu,String(x.x).split(',').map(Number));}catch(e){t='Não consegui agora. Tenta de novo.';ev('ERRO dex '+x.a+': '+e);}else if(pk)try{if(x.a==='evo'){evoluiu=null;t=evoluir(eu,pk.nome,{pk,novo:+x.v||0});ok=evoluiu?evoluiu.pk.n:0;evoluiu=null;}else if(x.a==='nome'){const nm=String(x.x||'').slice(0,30);t=nomear(eu,'/nomear '+pk.nome+' '+nm);ok=/deu um nome/.test(t)?pk.n:0;}else t='Não conheço esse pedido.';}catch(e){t='Não consegui agora. Tenta de novo.';ev('ERRO dex '+x.a+': '+e);}
    R.push([id,ok,String(t).replace(/[*_]/g,'').slice(0,x.a==='gin'?900:x.a==='raid'?700:240),Date.now()]);jset(DEXO.KO,R.slice(-40));ev('PÁGINA · '+p.a+' · '+x.a+' '+(x.a==='item'?x.x:pk?pk.nome:x.n)+(ok?'':' · recusado'));}
   await reqDex('PATCH',Object.fromEntries(ks.map(k=>[k,null]))).catch(()=>{});if(fez)await dexManda(true);
  }finally{respondendo=false;}
 }finally{lendoDex=false;}};
const jogoCmd=async(m,ch,g,t)=>{const eu=quemMandou(m),c=soCmd(t),arg=t.replace(/^\S+\s*/,'').replace(/@\S+/g,' ').replace(/\s+/g,' ').trim();let r;
 if(eu.nome==='Alguém')r='Não consegui ver quem você é. Tenta de novo daqui a pouco.';
 else if(c==='/evoluir'){r=evoluir(eu,arg);if(evoluiu&&await fotoEvolucao(evoluiu,CAB+r,g))return;}
 else if(c==='/ovo'){r=ovoCmd(eu);if(nasceu&&await fotoEvolucao(nasceu,CAB+r,g,'NASCEU!'))return;}
 else if(c==='/nomear')r=nomear(eu,m.body);
 else if(c==='/trocar'){const {alvo,erro}=quemMarcou(m,ch,USO_TROCA);r=erro||trocar(eu,arg,alvo,g);}
 else if(RB.test(t))r=await batalhaCmd(m,ch,g,t,eu);
 else if(c==='/aceito'&&!trocas().some(o=>o.g===g)&&batalhas().some(b=>!b.fim&&!b.c&&b.ate>Date.now()&&b.g===g&&mesmaPessoa(jog(b.y),eu)))r='⚔️ Não precisa aceitar: é só abrir o link do desafio e tocar no seu nome.';
 else if(c==='/aceito'&&!trocas().some(o=>o.g===g)&&(loja().batalha||m.id.fromMe)&&outraAberta(eu,g))r=batalhaAberta(eu,g,true);
 else r=responderTroca(eu,c.startsWith('/aceit'),arg,g);
 if(r)await W.__hidetag.responder(ch.id._serialized,x=>String(x.id.id)===String(m.id.id),CAB+r);};

// ---------- v3.68: Pokémon por compra (v3.92: no MALORI TCG) e campeão da semana (v3.71: no MALORI TCG), das 9h às 21h ----------
const PREMIO={GRUPO:LOJA,CAMPEAO:LOJA,DE:9,ATE:21,FAIXAS:[[1000,'lendario',20],[300,'raro',10],[100,'incomum',5],[0,'comum',2]],MAX:4},KP='malori_caca_compras',KW='malori_caca_campeao';
const avisaDono=t=>NU().pvMod('🤖 '+t).catch(()=>{});
// participante do grupo com esse número (compara DDD + 8 últimos, por causa do 9 na frente)
const noGrupoPor=(zap,g)=>{const k=x=>{const d=soNum(x).replace(/^55(?=\d{10,11}$)/,'');return d.length>=10?d.slice(0,2)+d.slice(-8):'';},z=k(zap),ch=NU().chatPor(g),P=ch&&ch.groupMetadata&&ch.groupMetadata.participants,C_=W.require('WAWebCollections');if(!z)return null;
 for(const p of P&&P.getModelsArray?P.getModelsArray():[]){const c=C_.Contact.get(p.id)||{};if(idsDe(c,p.id).some(i=>i[0]!=='l'&&k(i)===z))return jogador(nomeContato(c,p.id),c,p.id);}return null;};
// v3.69: foto de perfil da pessoa, pelos dados do WhatsApp. null = sem foto ou foto privada
const semLimite=(p,ms)=>Promise.race([Promise.resolve(p),S(ms).then(()=>{throw 'demorou';})]);
const fotoPerfil=async j=>{const q=n=>{try{return W.require(n);}catch(e){return null;}},C_=q('WAWebCollections'),WF=q('WAWebWidFactory'),B=q('WAWebContactProfilePicThumbBridge'),wids=[],poe=w=>{if(w&&w._serialized&&!wids.some(x=>x._serialized===w._serialized))wids.push(w);};
 let ids=j.ids||[];if(!ids.length&&j.nome===(localStorage.malori_caca_eu||'Gabriel'))ids=[...(NU().meusIds?NU().meusIds():[])];
 for(const c of C_.Contact.getModelsArray())if(idsDe(c,c.id).some(i=>ids.includes(i)))poe(c.id);
 for(const i of ids)try{poe(WF.createWid(i[0]==='l'?i.slice(1)+'@lid':i+'@c.us'));}catch(e){}
 const urls=[],mais=x=>{if(x)for(const k of ['eurl','imgFull','img','previewEurl'])if(typeof x[k]==='string'&&/^(https|blob|data):/.test(x[k])&&!urls.includes(x[k]))urls.push(x[k]);};
 for(const w of wids){const T=C_.ProfilePicThumb;try{if(T&&T.get)mais(T.get(w));}catch(e){}
  if(!urls.length)try{if(T&&T.find)mais(await semLimite(T.find(w),10000));}catch(e){}
  if(!urls.length)try{if(B&&B.requestProfilePicFromServer)mais(await semLimite(B.requestProfilePicFromServer(w),10000));}catch(e){}
  if(urls.length)break;}
 for(const u of urls)for(const f of [()=>/^https/.test(u)?baixar(u):Promise.reject('local'),()=>fetch(u).then(r=>r.ok?r.blob():Promise.reject('http '+r.status))])try{return await createImageBitmap(await semLimite(f(),20000));}catch(e){ev('foto de perfil: '+e);}
 return null;};
// arte do pódio: foto de perfil no meio, coroa, nome e o Pokémon do prêmio no canto
const montarCampeao=async({pk,r,shiny},j,foto,periodo)=>{const T=900,c=document.createElement('canvas');c.width=c.height=T;const x=c.getContext('2d'),cx=T/2,cy=440,R=215,g=x.createRadialGradient(cx,cy,60,cx,cy,T*0.75);g.addColorStop(0,'#fff6cf');g.addColorStop(0.45,'#f2b632');g.addColorStop(1,'#7a3d00');x.fillStyle=g;x.fillRect(0,0,T,T);
 x.save();x.translate(cx,cy);x.fillStyle='rgba(255,255,255,0.16)';for(let i=0;i<16;i++){x.rotate(Math.PI/8);x.beginPath();x.moveTo(0,0);x.lineTo(-55,-800);x.lineTo(55,-800);x.fill();}x.restore();
 const tx=(t,px,y,size,larg)=>{x.font=`900 ${size}px Arial Black, Arial, sans-serif`;const m=x.measureText(t).width;if(m>larg)x.font=`900 ${Math.floor(size*larg/m)}px Arial Black, Arial, sans-serif`;x.textAlign='center';x.lineJoin='round';x.lineWidth=size/5;x.strokeStyle='#4a2300';x.strokeText(t,px,y);x.fillStyle='#fff';x.fillText(t,px,y);};
 x.fillStyle='#fff';x.beginPath();x.arc(cx,cy,R+16,0,7);x.fill();x.fillStyle='#ffd400';x.beginPath();x.arc(cx,cy,R+10,0,7);x.fill();
 x.save();x.beginPath();x.arc(cx,cy,R,0,7);x.clip();if(foto){const l=Math.min(foto.width,foto.height);x.imageSmoothingQuality='high';x.drawImage(foto,(foto.width-l)/2,(foto.height-l)/2,l,l,cx-R,cy-R,2*R,2*R);}else{x.fillStyle='#1a3f9e';x.fillRect(cx-R,cy-R,2*R,2*R);x.textBaseline='middle';tx(nomeVer(j.nome).slice(0,1).toUpperCase(),cx,cy+12,230,300);x.textBaseline='alphabetic';}x.restore();
 // coroa
 x.save();x.translate(cx,cy-R-2);x.beginPath();x.moveTo(-95,14);x.lineTo(-112,-74);x.lineTo(-52,-32);x.lineTo(0,-100);x.lineTo(52,-32);x.lineTo(112,-74);x.lineTo(95,14);x.closePath();x.fillStyle='#ffd400';x.strokeStyle='#4a2300';x.lineWidth=9;x.lineJoin='round';x.stroke();x.fill();x.restore();
 tx('CAMPEÃO DA SEMANA',cx,82,62,820);
 try{x.drawImage(await pegarArte(pk.n,shiny),T-345,T-385,325,325);}catch(e){ev('pódio sem o Pokémon: '+e);}
 tx(nomeVer(j.nome).toUpperCase(),330,765,92,540);x.font='700 34px Arial, sans-serif';x.fillStyle='#fff';x.strokeStyle='#4a2300';x.lineWidth=7;const l1=periodo+' · malori TCG';x.strokeText(l1,330,825);x.fillText(l1,330,825);
 const blob=await new Promise(res=>c.toBlob(res,'image/jpeg',0.92));return new File([blob],'campeao.jpg',{type:'image/jpeg'});};
const dtCurta=t=>new Date(t).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'}),semanaPassada=()=>{const fim=inicioSemana(),x=new Date(fim);x.setDate(x.getDate()-7);return [x.getTime(),fim];};
// quem ficou em 1º: captura guardada; se ainda não tem o contato, procura pelo nome nos grupos
const campeaoDe=rk=>{const nome=rk[0][0],c=capturas().filter(c=>dono0(c)===nome).pop()||{},j={nome,ids:(c.oa?c.ou:c.u)||[],ap:c.oa?'':c.ap||''};if(!j.ids.length)try{const a=achaJogador(nome);if(a.nome===nome||a.ids.includes(soNum(nome)))return {...j,ids:a.ids,ap:j.ap||a.ap};}catch(e){}return j;};
// prévia pro menu: não manda nem guarda nada
C.previaPodio=async()=>{if(!dados())throw 'O WhatsApp Web ainda não está pronto.';let [ini,fim]=semanaPassada(),rk=rankSemana(ini,fim);if(!rk.length){ini=fim;fim=Date.now();rk=rankSemana(ini);}if(!rk.length)throw 'Ninguém capturou nada ainda.';
 const j=campeaoDe(rk),foto=await fotoPerfil(j),pk=rnd(liberados().filter(p=>rar(p)==='raro'))||liberados()[0];return {nome:j.nome,foto:!!foto,img:await montarCampeao({pk,r:'raro',shiny:false},j,foto,dtCurta(ini)+' a '+dtCurta(fim-1))};};
let ultCompra=0,ultCampeao=0;
const comprasTick=async()=>{if(!loja().compra||Date.now()-ultCompra<10*60000||!W.__leilao||!W.__leilao.cacaCompras)return;ultCompra=Date.now();
 const l=await W.__leilao.cacaCompras();if(!l.length)return;let o=jget(KP);
 if(!o||!o.ini){o={ini:Date.now(),v:{},p:{}};for(const x of l)o.v[x.k]=1;jset(KP,o);ev('Pokémon por compra ligado: '+l.length+' compras antigas ficam de fora');return;} // o que já estava pago não ganha
 const dia0=new Date(o.ini).setHours(0,0,0,0),novos=l.filter(x=>!o.v[x.k]&&x.ts>=dia0&&x.ts<Date.now()+864e5),prontos=novos.filter(x=>o.p[x.k]===x.total); // espera o total parar de mudar entre duas leituras
 o.p={};for(const x of novos)o.p[x.k]=x.total;jset(KP,o);if(!prontos.length)return;
 if(prontos.length>PREMIO.MAX){for(const x of prontos)o.v[x.k]=1;jset(KP,o);await avisaDono(`⚠️ Pokémon por compra: apareceram ${prontos.length} compras pagas de uma vez, então não dei nenhum sozinho. Se quiser dar: /darpkm raro pra fulano`);return;}
 const pago=(k,v)=>{const q=jget(KP);if(v)q.v[k]=1;else delete q.v[k];jset(KP,q);}; // marca antes: se a página recarregar no meio, não dá duas vezes
 for(const x of prontos){const j=noGrupoPor(await W.__leilao.cacaZap(x.cli),PREMIO.GRUPO);pago(x.k,true);if(j){const [,r,doces]=PREMIO.FAIXAS.find(f=>x.total>=f[0]);let res;
   try{res=await presentear(j,{r,motivo:{titulo:'GANHOU!',linha:'',doces}},PREMIO.GRUPO);}catch(e){pago(x.k,false);throw e;}await avisaDono('🛒 Compra de '+x.cli+': '+res);} // tela ocupada: o presentear recusa antes de entregar e a próxima leitura tenta de novo
  else ev('compra de '+x.cli+': não está no '+PREMIO.GRUPO+', sem Pokémon');}};
// segunda (ou terça, se o PC ficou desligado): pódio da semana que acabou
const campeaoTick=async()=>{const d=new Date().getDay();if(!loja().campeao||(d!==1&&d!==2)||Date.now()-ultCampeao<10*60000)return;const [ini,fim]=semanaPassada(),sem=String(ini);if(localStorage[KW]===sem)return;ultCampeao=Date.now();
 const rk=rankSemana(ini,fim);if(!rk.length){localStorage[KW]=sem;return;}
 const j=campeaoDe(rk),per=dtCurta(ini)+' a '+dtCurta(fim-1);let foto=null;try{foto=await fotoPerfil(j);}catch(e){ev('foto de perfil: '+e);}
 localStorage[KW]=sem;let res;try{res=await presentear(j,{r:'raro',motivo:{montar:sp=>montarCampeao(sp,j,foto,per),linha:'Prêmio do campeão da semana 🏆',antes:`🏆 *CAMPEÃO DA SEMANA* (${per})\n\n`+rk.slice(0,3).map(([n,v],i)=>`${['🥇','🥈','🥉'][i]} ${nomeVer(n)} · *${v.pts} ${v.pts===1?'pt':'pts'}*`).join('\n')+'\n\n',fim:'\n\nO ranking zerou e a semana nova já começou 🔥'}},PREMIO.CAMPEAO);}catch(e){delete localStorage[KW];throw e;}
 await avisaDono('🏆 Campeão da semana: '+res+(foto?'':' Sem foto de perfil: a pessoa não tem ou deixou privada.'));};
let premiando=false;
setInterval(async()=>{const n=NU(),h=new Date().getHours();if(premiando||C.on||!dados()||n.pausado()||n.parado('caca')||n.leilaoRodando()||h<PREMIO.DE||h>=PREMIO.ATE||!document.querySelector('#pane-side'))return;premiando=true;
 try{await campeaoTick();if(!C.on)await comprasTick();}catch(e){ev('prêmio: '+e);}finally{premiando=false;}},30000);

const NIV=['HP','Atq','Def','AtqE','DefE','Vel'];
// acha os Pokémon do pedido: {c, tit, pkm, q} ou {erro}
const acharIV=q=>{let c=capturas().filter(x=>!x.fora),tit='MELHORES IVs',pkm='';
 // v3.76: o Pokémon (ou o nome que deram a ele) pode vir antes ou depois da pessoa. Pessoa com nome igual ao pedido inteiro vem primeiro
 const tk=norm(q||'').split(/\s+/).filter(x=>x&&!/^(do|da|de|o|a)$/.test(x));q=tk.join(' ');
 if(q&&!c.some(x=>[x.a,x.ap].some(n=>n&&limpa(norm(n))===limpa(q)))){let f=null,rest=[];
  for(let k=tk.length;k>=1&&!f;k--)for(const [t,r] of [[tk.slice(0,k),tk.slice(k)],[tk.slice(-k),tk.slice(0,-k)]]){const p=pkExato(t.join('')),j=limpa(t.join(' ')),ap=c.filter(x=>x.nk&&limpa(norm(x.nk))===j);if(p||ap.length){f=ap.length?ap:c.filter(x=>x.n===p.n);pkm=p?p.nome:ap[0].nk;rest=r;break;}}
  if(f){if(!f.length)return {erro:'Ninguém tem '+pkm+' agora.'};c=f;q=rest.join(' ');tit='IVs DE '+pkm.toUpperCase();}}
 if(q){const k=limpa(norm(q)),ns=[...new Set(c.filter(x=>[x.a,x.ap].some(n=>n&&limpa(norm(n)).includes(k))).map(x=>x.a))];
  if(!ns.length)return {erro:pkm?'Ninguém com "'+q+'" tem '+pkm+'.':'Não achei "'+q+'": nem Pokémon, nem jogador com captura.'};if(ns.length>1)return {erro:'Achei mais de um: '+ns.join(', ')+'. Escreve um pedaço maior do nome.'};c=c.filter(x=>x.a===ns[0]);tit='IVs DE '+(pkm?pkm.toUpperCase()+' · ':'')+ns[0].toUpperCase();}
 return {c,tit,pkm,q};};
const textoIV=q0=>{const {c,tit,q,erro}=acharIV(q0);if(erro)return erro;
 if(!c.length)return 'Ninguém capturou nada ainda.';const l=c.slice().sort((a,b)=>ivPct(b.iv)-ivPct(a.iv)),n=q?40:15;
 return `🧬 *${tit}* _(só você vê)_\n${NIV.join(' / ')}\n\n`+l.slice(0,n).map(x=>`${x.s?'✨':''}${x.nk?x.nk+' ('+x.nome+')':x.nome} · *${ivPct(x.iv)}%* · ${x.iv.join('/')}${q?'':' · '+x.a}`).join('\n')+(l.length>n?`\n... e mais ${l.length-n}`:'');};

// v4.00: /mudariv charizard ricardo max | 80% | 31/31/31/20/20/31. Com repetidos, muda o mais forte (é ele que vai pra batalha)
const USO_MUDA='Ex.: /mudariv charizard ricardo max · /mudariv charizard ricardo 80% · /mudariv charizard ricardo 31/31/31/20/20/31 (ordem: '+NIV.join(', ')+'). Pra um seu: /mudariv charizard meu max';
const mudarIV=txt=>{const m=String(txt).trim().match(/^(.*?)\s+(?:iv\s+|pra\s+|para\s+)*(max|maximo|\d{1,3}\s*%|\d{1,2}(?:\s*[\/,-]\s*\d{1,2}){5})$/);if(!m)return USO_MUDA;let iv;
 if(/^max/.test(m[2]))iv=Array(6).fill(31);else if(/%$/.test(m[2])){const n=parseInt(m[2]);if(n>100)return 'O máximo é 100%.';const s=Math.round(n*1.86);iv=Array.from({length:6},(_,i)=>Math.floor(s/6)+(i<s%6?1:0));}
 else{iv=m[2].split(/[\/,-]/).map(Number);if(iv.some(v=>v>31))return 'Cada IV vai de 0 a 31. '+USO_MUDA;}
 const a=acharIV(m[1].replace(/(^|\s)(meu|minha|mim|eu)(?=\s|$)/g,'$1'+norm(localStorage.malori_caca_eu||'Gabriel')));if(a.erro)return a.erro;if(!a.pkm)return 'Faltou dizer qual Pokémon. '+USO_MUDA;
 const donos=[...new Set(a.c.map(x=>x.a))];if(donos.length>1)return 'Mais de uma pessoa tem '+a.pkm+': '+donos.join(', ')+'. Põe o nome de quem é, depois do Pokémon.';if(!a.c.length)return 'Ninguém tem '+a.pkm+' agora.';
 const l=capturas(),x0=a.c.slice().sort((p,q)=>ivPct(q.iv)-ivPct(p.iv))[0],x=l.find(c=>!c.fora&&c.a===x0.a&&c.n===x0.n&&c.ts===x0.ts&&c.iv.join()===x0.iv.join());if(!x)return 'Não achei esse Pokémon. Tenta de novo.';
 const antes=x.iv;x.iv=iv;jset(CAP,l);anotar('iv mudado',x.a,x.nome,'iv '+iv.join('-'));ev('IV mudado · '+x.a+' · '+x.nome+' · '+antes.join('/')+' > '+iv.join('/'));
 return `🧬 ${x.s?'✨':''}${x.nk?x.nk+' ('+x.nome+')':x.nome} de ${x.a}: *${ivPct(antes)}%* → *${ivPct(iv)}%* (${iv.join('/')})`+(a.c.length>1?`\nTem ${a.c.length} iguais, mudei o mais forte.`:'')+`\nAntes era ${antes.join('/')}. Vale nos próximos links de batalha.`;};

// ---------- v3.91: começar do zero ----------
// apaga as capturas (Pokédex, doces, nomes, IVs e ranking saem todos delas) e as trocas abertas. Guarda uma cópia pra desfazer. Não mexe em horário, menu nem compras já premiadas
const KZ='malori_caca_antes_zerar',copias=()=>jget(KZ)||[];
const RESTO=[KDI,KVC,KCO,KMD,KTH,KTO,KRH,KRN,KLU];
const zerar=alvo=>{const l=capturas(),fica=alvo==='todos'?[]:l.filter(c=>c.a!==alvo).map(c=>(c.pg||[]).some(z=>z.a===alvo)?{...c,pg:c.pg.filter(z=>z.a!==alvo)}:c).map(c=>jaTeve(c).some(z=>z.a===alvo)?{...c,d:jaTeve(c).filter(z=>z.a!==alvo)}:c),sai=alvo==='todos'?l:l.filter(c=>c.a===alvo);
 if(sai.length)localStorage[KZ]=JSON.stringify([...copias(),{ts:Date.now(),alvo,cap:sai,dz:(jget(KD_)||[]).filter(x=>alvo==='todos'||x.a===alvo),gz:alvo==='todos'?jget(KG):null,bz:alvo==='todos'?batalhas():null,iz:(jget(KIT)||[]).filter(x=>alvo==='todos'||x.a===alvo),oz:(jget(KOV)||[]).filter(x=>alvo==='todos'||x.a===alvo),cz:alvo==='todos'?loja().comeco:undefined,ov:alvo==='todos'?loja().ovo:undefined,vt:alvo==='todos'?loja().vit:undefined,rz:Object.fromEntries(RESTO.map(k=>[k,jget(k)]).filter(([,v])=>v!=null).map(([k,v])=>[k,alvo==='todos'?v:[KDI,KVC,KCO,KMD].includes(k)?v.filter(x=>x.a===alvo):null]).filter(([,v])=>v!=null))}].slice(-3)); // guarda as 3 últimas. Sem try: se a cópia não couber, não zera
 jset(CAP,fica);for(const k of [KIT,KOV,KVC,KDI,KPT,KCO,KMD])jset(k,alvo==='todos'?[]:(jget(k)||[]).filter(x=>x.a!==alvo));if(alvo==='todos'){jset(KLU,[]);jset(KTH,[]);jset(KTO,null);jset(KRD,null);jset(KRH,[]);jset(KRN,null);jset(KAB,[]);jset(KT,[]);jset(KL,{...(jget(KL)||{}),comeco:true,ovo:false,vit:false});jset(KB,[]);jset(KD_,[]);jset(KG,{p:{}});}else jset(KD_,(jget(KD_)||[]).filter(x=>x.a!==alvo));
 const f=jget(FILA)||[];f.push({autor:'ZERADEX',pts:0,pk:`CAÇA · ${alvo} · - · -`,ts:Date.now()});jset(FILA,f);ev('ZEROU '+alvo+' · '+sai.length+' capturas guardadas na cópia');return sai.length;};
C.zerado=()=>{const o=copias().pop();return o?{ts:o.ts,alvo:o.alvo,n:o.cap.length}:null;};
C.resumoZerar=()=>{const l=capturas();return {n:l.length,j:new Set(l.map(c=>c.a)).size};};
C.zerarTudo=()=>{if(C.on)throw 'Tem um Pokémon solto agora. Espera a caçada acabar.';return zerar('todos');};
// volta o que foi zerado e mantém o que capturaram depois
C.desfazZerar=()=>{if(C.on)throw 'Tem um Pokémon solto agora. Espera a caçada acabar.';const q=copias(),o=q.pop();if(!o)throw 'Não tem cópia guardada.';jset(CAP,[...o.cap,...capturas()].sort((a,b)=>a.ts-b.ts));for(const x of o.dz||[])darDoces({nome:x.a,ids:x.u},x.q);jset(KIT,[...(o.iz||[]),...(jget(KIT)||[])]);jset(KOV,[...(o.oz||[]),...(jget(KOV)||[])]);if(o.gz)jset(KG,{p:{...o.gz.p,...(jget(KG)||{}).p}});if(o.bz)jset(KB,[...o.bz,...batalhas()]);for(const [k,v] of Object.entries(o.rz||{})){const z=jget(k);jset(k,Array.isArray(v)?[...v.filter(x=>k!==KDI||!(z||[]).some(y=>y.a===x.a)),...(z||[])]:z||v);}if(o.cz!==undefined)jset(KL,{...(jget(KL)||{}),comeco:o.cz,ovo:o.ov!==false,vit:o.vt!==false});jset(KZ,q);ev('DESFEZ o zerar · '+o.cap.length+' capturas de volta');return o.cap.length;};
C.textoInicio=ja=>{const o=loja();if(ja===true)o.comeco=true;const ou=l=>l.map(p=>p.nome).join(', ').replace(/, ([^,]*)$/,' ou $1'),li=o.comeco?comecoPks('livre'):[],ki=o.comeco&&dexStatus().ok?comecoPks('ini'):[],p=[];
 if(li.length)p.push(`Ganha o seu primeiro Pokémon: manda aqui no grupo ${li.map(p=>'*/'+norm(p.nome)+'*').join(', ').replace(/, ([^,]*)$/,' ou $1')}.`);
 if(li.length&&ki.length)p.push(`Quer mais um? Coloca a Pokédex na tela do celular e escolhe ${ou(ki)}. Toca aqui e envia:\n${linkZap('/entrar dex')}`);
 p.push(`Quando um Pokémon aparecer aqui, é só *escrever o nome dele* no grupo pra capturar. Vale pra todo mundo, mesmo sem ter pego os de graça.`+(o.auto?` É todo dia, das ${LJ.DE}h às ${LJ.ATE}h.`:''));
 if(o.batalha)p.push('Com 3 Pokémon diferentes, você já pode mandar */batalhar*.');
 return CAB+`🎮 *A CAÇA POKÉMON COMEÇOU PRA VALER!*\n\nZeramos tudo, então todo mundo sai do mesmo ponto.`+(o.gens.length<9?` Por enquanto só tem Pokémon de ${o.gens.map(g=>GENS[g-1][0]).join(', ').replace(/, ([^,]*)$/,' e $1')}.`:'')+
 `\n\n*Faz assim:*\n\n`+p.map((x,i)=>`*${i+1}.* ${x}`).join('\n\n')+`\n\n🍬 Cada captura dá pontos e doces. Com os doces você evolui os seus Pokémon.\n`+(o.campeao?`🏆 Toda segunda, o campeão da semana ganha um Pokémon raro.\n`:'')+`\n❓ Ficou com dúvida? Manda */explica* aqui. Boa caçada!`;};
C.avisaInicio=async()=>{const ch=dados()&&NU().chatPor(LOJA);if(!ch)throw 'O WhatsApp Web ainda não está pronto.';const x=await W.__hidetag.mandar(ch,W.__hidetag.fim(C.textoInicio()));if(!x||x.messageSendResult!=='OK')throw 'o WhatsApp não confirmou o envio';ev('aviso de temporada nova no '+LOJA);return true;};

// ---------- comandos do dono (no chat "Você", ninguém vê) ----------
const ehSelfRow=r=>{if(W.__nucleo)return W.__nucleo.ehSelfRow(r);const t=r.querySelector('span[title]')?.getAttribute('title')||'';const nt=norm(t).trim();
 // v0.5: o título pode vir "Gabriel Malanzuk", "Gabriel Malanzuk (você)", "Mensagens para mim" ou "Você"
 if(/^(mensagens para mim|message yourself|voce|voce \(voce\))$/.test(nt))return true;
 return (t===CFG.DONO||t.startsWith(CFG.DONO+' '))&&(/\(voc[eê]\)/i.test(t)||/\(voc[eê]\)/i.test(r.innerText));};
const noSelf=()=>{if(W.__nucleo)return W.__nucleo.noSelf();const h=header();return (/\(voc[eê]\)/i.test(h)&&h.includes(CFG.DONO))||/^mensagens para mim/im.test(h);};
const abrirSelf=async()=>{if(W.__nucleo)return W.__nucleo.abrirSelf();
 for(let i=0;i<2;i++){if(noSelf())return true;
  let row=[...document.querySelectorAll('#pane-side [role=row]')].find(ehSelfRow);
  if(!row){setSearch(CFG.DONO);row=await wait(()=>[...document.querySelectorAll('#side [role=row]')].find(ehSelfRow),8000);}
  if(row){click(row.querySelector('[role=gridcell]')||row);await wait(noSelf,6000);}
  setSearch('');await S(800);if(noSelf())return true;}
 return noSelf();};
const sendSelf=async txt=>{if(dados()&&NU().selfChat()){if(!await NU().pvMod(txt))throw 'não consegui responder no seu chat';return;} // v3.66: sem mexer na tela
 if(!noSelf())throw 'nao esta no chat Voce';
 if(W.__nucleo){await W.__nucleo.colarEnviar(txt,{self:true});return;}
 const box=document.querySelector('footer [contenteditable=true]');if(!box)throw 'sem caixa';if(box.innerText.trim())throw 'caixa com rascunho';
 box.focus();const dt=new DataTransfer();dt.setData('text/plain',txt);box.dispatchEvent(new ClipboardEvent('paste',{clipboardData:dt,bubbles:true,cancelable:true}));await S(800);
 const b=document.querySelector('footer [aria-label="Enviar"]');if(!b)throw 'sem botao enviar';(b.closest('button,[role=button]')||b).click();await S(1500);};
const achaPk=q=>{const nd=nido(q);if(nd)return nd;const L=lista(),k=norm(q).replace(/[^a-z0-9]/g,'');if(!k)return null;
 const nk=p=>norm(p.nome).replace(/[^a-z0-9]/g,'');
 const exato=L.find(p=>(p.aceita||[]).includes(k)||nk(p)===k)||L.find(p=>nk(p).startsWith(k));if(exato)return exato;
 // erro de digitação: o nome mais parecido (até 2 letras diferentes)
 let best=null,bd=3;for(const p of L){const d=lev(k,nk(p));if(d<bd){bd=d;best=p;}}return best;};
const RARS={comum:'comum',incomum:'incomum',raro:'raro',lendario:'lendario',lendaria:'lendario',mitico:'lendario'};
const admin=async m=>{const t=norm(m.txt).trim();const arg=t.split(/\s+/).slice(1);
 if(t.startsWith(CFG.CMD_TIRA)){await sendSelf('🤖 '+tirarNome(arg.join(' ')));return;}
 if(t.startsWith(CFG.CMD_CHK)){await sendSelf('🤖 '+checkin());return;}
 if(t.startsWith(CFG.CMD_ANA)){await sendSelf('🤖 '+analise(arg.join(' ')));return;}
 if(t.startsWith(CFG.CMD_FOTO)){await sendSelf(await testeFoto(arg.join(' ')));return;}
 if(t.startsWith(CFG.CMD_MUDA)){await sendSelf('🤖 '+mudarIV(arg.join(' ')));return;}
 if(t.startsWith(CFG.CMD_IV)){await sendSelf('🤖 '+textoIV(arg.join(' ')));return;}
 if(t.startsWith(CFG.CMD_DAR)){const val=arg.includes('valendo'),p=arg.filter(a=>a!=='valendo').join(' ').match(/^(.*?)\s*\b(?:pra|pro|para|p)\s+(?:(?:o|a)\s+)?(.+)$/);
  let r;if(!p)r='Me diz pra quem é. Ex.: /darpkm charizard pra ricardo · /darpkm pikachu shiny pra ana · /darpkm pra ricardo (sorteia). Com "valendo" no fim, conta pro ranking.';
  else try{r=await prepararPresente({pk:p[1],quem:p[2],conta:val}).vai();}catch(e){r=String(e);}
  await sendSelf('🤖 '+r);return;}
 if(t.startsWith(CFG.CMD_FORCAR)){
  const f={};const resto=[];
  for(const a of arg){if(a==='shiny'||a==='brilhante')f.shiny=true;else if(RARS[a])f.r=RARS[a];else if(a==='malori')f.teste=LOJA;else if(a==='teste')f.semContar=true;else resto.push(a);} // v2.70: 'malori' = teste no MALORI TCG
  if(m.grupo===LOJA)f.teste=LOJA; // v3.66: escrito por você dentro do próprio MALORI TCG
  if(f.teste&&!loja().meu){await sendSelf('🤖 O seu spawn no MALORI TCG está desligado no menu (🎴 > Pokémon no grupo).');return;}
  if(resto.length){f.pk=achaPk(resto.join(' '));if(!f.pk){await sendSelf('🤖 Não achei o Pokémon "'+resto.join(' ')+'" na lista.');return;}}
  if(C.on||W.__kdpkm?.on){await sendSelf('🤖 Já tem um jogo rodando no grupo. Manda de novo daqui a pouco.');return;}
  await sendSelf('🤖 Soltando no '+(f.teste?LOJA+(loja().conta&&!f.semContar?'':' (teste, não conta pontos)'):'grupo')+': '+(f.pk?f.pk.nome:(f.r?'um '+NOME_RAR[f.r]:'um aleatório'))+(f.shiny?' ✨shiny':''));
  ev('dono pediu spawn: '+m.txt);cacar('dono',f);return;}
 if(t.startsWith(CFG.CMD_RESETDEX)){
  const q=arg.join(' ');const caps=capturas();
  if(!q){await sendSelf('🤖 Use: /resetdex todos  ou  /resetdex <nome>');return;}
  let alvo;
  if(q==='todos'||q==='tudo')alvo='todos';
  else{const nomes=[...new Set(caps.map(c=>c.a))].filter(n=>norm(n).includes(q));
   if(!nomes.length){await sendSelf('🤖 Ninguém com "'+q+'" na Pokédex. Jogadores: '+([...new Set(caps.map(c=>c.a))].join(', ')||'nenhum'));return;}
   if(nomes.length>1){await sendSelf('🤖 Achei mais de um: '+nomes.join(', ')+'. Escreve um pedaço maior do nome.');return;}
   alvo=nomes[0];}
  if(C.on){await sendSelf('🤖 Tem um Pokémon solto agora. Manda de novo quando a caçada acabar.');return;}
  try{zerar(alvo);}catch(e){await sendSelf('⚠️ Não zerei nada: o navegador está sem espaço pra guardar a cópia. Me avisa que eu resolvo.');return;}await sendSelf('🤖 Pokédex zerada: '+(alvo==='todos'?'de todo mundo':alvo)+'. (A planilha também desconsidera as capturas antigas.) Guardei uma cópia: dá pra desfazer no menu 🎴 > Pokémon no grupo.');return;}
 if(t.startsWith(CFG.CMD_INFO)){const e=est(),caps=capturas();
  await sendSelf(`🤖 *Caça Pokémon v${C.v}*\nTrubby x Malori: `+(CFG.AUTO_TRUBBY?`próxima por horário ${new Date(e.proximo).toLocaleString('pt-BR')}`:'automático desligado (só /spawnpkm)')+(e.adiado>Date.now()?`\nAdiada (tela ocupada/pausa) até ${new Date(e.adiado).toLocaleTimeString('pt-BR').slice(0,5)}`:'')+`\nMensagens no grupo desde a última: ${e.msgs}/${CFG.MSGS}\nAparições nas últimas 24 h: ${e.hist.length}/${CFG.MAX_DIA}\nCapturas guardadas: ${caps.length} (${new Set(caps.map(c=>c.a)).size} jogadores)`+(x=>x?`\nÚltima falha de foto: ${new Date(x.ts).toLocaleString('pt-BR')} (${x.erro}, tentativa ${x.t} de 3)`:'')(jget(FFOTO))+(o=>`\nMALORI TCG: seu spawn ${o.meu?'ligado'+(o.conta?'':' (sem contar)'):'desligado'} · dica no meio ${o.dica?'ligada':'desligada'} · automático `+(o.auto?`ligado (${o.hist.length} de ${o.dia} hoje, próximo ${new Date(o.prox).toLocaleString('pt-BR')})`:'desligado'))(loja()));return;}
};
const CMDS_DONO=[CFG.CMD_FORCAR,CFG.CMD_RESETDEX,CFG.CMD_INFO,CFG.CMD_DAR,CFG.CMD_IV,CFG.CMD_TIRA,CFG.CMD_MUDA,CFG.CMD_DOCE,CFG.CMD_DOCE+'s',CFG.CMD_FOTO,CFG.CMD_ANA,CFG.CMD_CHK];
const ehCmdDono=t=>CMDS_DONO.some(c=>t.startsWith(c));
let prevSelf='';
// executa os comandos do dono que estão no chat "Você" aberto. Devolve true se começou uma aparição (aí a tela fica com ela).
const rodarCmds=async lista_=>{for(const m of lista_){try{await admin(m);}catch(x){ev('ERRO comando do dono: '+x);}if(C.on)return true;}return false;};

// ---------- vigia ----------
const boot=Date.now();let prevSig='';
for(const m of msgs())marcar(m.id);
{const e=est();
 // sem horário marcado, ou PC ficou desligado por mais de 1 h depois do horário: sorteia um novo
 if(!e.proximo||Date.now()-e.proximo>3600000)e.proximo=sortearHora();
 if(!e.ultima)e.ultima=Date.now();
 salvarEst(e);}
const naoLidas=row=>{const b=[...row.querySelectorAll('span[aria-label]')].find(s=>/n[aã]o lida/i.test(s.getAttribute('aria-label')));return b?(parseInt(b.innerText)||1):0;};
const tick=async()=>{
 {const s=!C.on&&jget(KSO);if(s&&dados()&&!NU().pausa()){jset(KSO,null);if(s.g===LOJA){lojaFecha(s.auto);if(s.extra)movFecha(true);}ev('aparição interrompida: a página recarregou no meio');if(Date.now()-s.ts<3*36e5)await naoGrupo(s.g,'💨 O Pokémon selvagem *fugiu*: o computador da loja reiniciou no meio da caçada.'+(s.g===LOJA?textoProximo(loja()):'')).catch(()=>{});return;}}
 if(!C.on&&!W.__kdpkm?.on&&podeSemTela()){if(lojaNaHora()){cacar('automático da loja',{loja:true});return;}if(movNaHora()){cacar('movimento no grupo',{loja:true,extra:true});return;}}
 if(ocupado()||!document.querySelector('#pane-side'))return; // v0.6: ocupado inclui tela em uso, alguém mais importante esperando e /pausa
 // chat "Você": comandos do dono
 if(dados()&&NU().selfChat()){/* v3.66: comandos lidos em lerCmds */}
 else if(noSelf()){
  const cmds=novas(boot).filter(m=>{marcar(m.id);return ehCmdDono(norm(m.txt).trim());});
  if(cmds.length){
   const ok=await comTrava(async()=>{if(await rodarCmds(cmds))return;for(const y of msgs())marcar(y.id);await abrir();});
   if(!ok)for(const m of cmds)done.delete(m.id); // tela ocupada: tenta de novo no próximo tick
   return;}
 }else{const sr=[...document.querySelectorAll('#pane-side [role=row]')].find(ehSelfRow);
  if(sr){const pv=norm(sr.innerText),sig=pv.slice(-80);if(sig!==prevSelf){
   if(CMDS_DONO.some(c=>pv.includes(c))){
    // abre o chat "Você", executa o que for novo e volta pro grupo (comando antigo, de antes de carregar, é ignorado)
    const ok=await comTrava(async()=>{
     if(await abrirSelf()){await S(1500);
      const cmds=novas(boot).filter(m=>{marcar(m.id);return ehCmdDono(norm(m.txt).trim());});
      if(await rodarCmds(cmds))return;
      for(const y of msgs())marcar(y.id);}
     else ev('comando do dono na prévia, mas não consegui abrir o chat Você');
     await abrir();});
    if(ok)prevSelf=sig; // tela ocupada: tenta de novo no próximo tick
    return;}
   prevSelf=sig;}}
  else if(!C.avisouSelf){C.avisouSelf=true;ev('chat Você não encontrado na lista (comandos pelo celular só funcionam se ele aparecer)');}}
 const e=est();
 if(noGrupo()){
  // conta o movimento do grupo (mensagens de gente, não do robô)
  for(const m of msgs()){if(e.vistas.includes(m.id))continue;e.vistas.push(m.id);
   if(!m.txt.includes('🤖')&&(m.t===null||m.t>=(e.ultima||boot)-60000))e.msgs++;}
  salvarEst(e);
  // comandos (reserva: com os dados do WhatsApp quem lê é o lerCmds)
  if(!dados())for(const m of novas(boot)){
   marcar(m.id);const t=norm(m.txt).trim();const quem=m.autor==='?'?'Alguém':m.autor;
   if(t.startsWith(CFG.CMD_FORCAR)){if(!m.meu){ev('spawn forçado ignorado (nao foi o dono): '+m.autor);continue;}cacar('forçado');return;}
   if(t.startsWith(CFG.CMD_DEX)||t.startsWith(CFG.CMD_TOP)||t.startsWith(CFG.CMD_TOP2)){const dex=t.startsWith(CFG.CMD_DEX);
    const completo=dex&&/\b(completo|completa|tudo|todos)\b/.test(t);
    const ok=await comTrava(async()=>{try{await send(dex?(completo?textoDexCompleto(quem):textoDex(quem)):textoTop());ev(dex?'DEX de '+quem:'TOP enviado');}catch(x){ev('ERRO '+(dex?'dex':'top')+': '+x);}for(const y of msgs())marcar(y.id);});
    if(!ok)done.delete(m.id); // tela ocupada: responde no próximo tick
    return;}
  }
 }
 // hora de aparecer? (v0.6: se adiou por tela ocupada/pausa, espera o adiamento)
 const agora=Date.now();
 if(lojaNaHora()){cacar('automático da loja',{loja:true});return;}
 if(movNaHora()){cacar('movimento no grupo',{loja:true,extra:true});return;}
 if(CFG.AUTO_TRUBBY&&agora>=(e.adiado||0)){
  if(e.hist.length<CFG.MAX_DIA){
   if(agora>=e.proximo){cacar('horário');return;}
   if(e.msgs>=CFG.MSGS&&agora-(e.ultima||0)>=CFG.MIN_ENTRE*60000){cacar('movimento ('+e.msgs+' msgs)');return;}
  }else if(agora>=e.proximo){e.proximo=sortearHora();salvarEst(e);ev('limite diário atingido, adiei');}
 }
 if(noGrupo())return;
 // grupo fechado: comando na prévia, ou muitas mensagens não lidas → abre o grupo pra ler/contar (só com a tela livre)
 const row=[...document.querySelectorAll('#pane-side [role=row]')].find(r=>r.querySelector('span[title]')?.getAttribute('title')===CFG.GRUPO);
 if(!row)return;
 const prev=norm(row.innerText);const sig=prev.slice(-80)+'|'+naoLidas(row);
 if(sig===prevSig)return;prevSig=sig;
 if((!dados()&&[CFG.CMD_DEX,CFG.CMD_TOP,CFG.CMD_TOP2,CFG.CMD_FORCAR].some(c=>prev.includes(c)))||(CFG.AUTO_TRUBBY&&e.msgs+naoLidas(row)>=CFG.MSGS&&agora-(e.ultima||0)>=CFG.MIN_ENTRE*60000&&e.hist.length<CFG.MAX_DIA)){
  if(!await comTrava(abrir))prevSig='';}
};
// v3.66: comandos lidos pelos dados do WhatsApp nos dois grupos e no seu chat, sem mexer na tela. Vale o que chegou nos últimos 10 min, então o que
// foi mandado durante uma caçada é respondido quando ela acaba. Respeita a pausa e a chave da Caça; no MALORI TCG não responde com leilão rodando;
// o mesmo pedido repetido em menos de 1 min é ignorado.
const KC='malori_caca_cmd_loja',RC=/^\/(rankpkm|topcaca|meuspkm|dex(\s+(completo|completa|tudo|todos))?)$/,RD=/^\/(dex|meuspkm)\s+\S/;let respondendo=false;const ultCmd={};
// v4.04: /cmd no MALORI TCG, pra qualquer um. Aqui só entra comando que todo mundo pode usar; os do dono e de adm ficam só na lista do seu chat (N.textoCmds)
const RM=/^\/(cmd|comandos)(\s|$)/;
// v4.13: /explica assunto. Os números saem da configuração, pra explicação não ficar velha. Aqui não se fala de IV (decisão do dono)
const RX=/^\/(explica|explicar|explicacao)(\s|$)/;
const EXPLICA=()=>{const o=loja(),P=CFG.PTS,G=GANHA,on=dexStatus().ok,T=CFG.CMD_TOP2,L=[],nm=c=>comecoPks(c).map(p=>p.nome).join(', ').replace(/, ([^,]*)$/,' ou $1'),ki=on&&comecoPks('ini').length;const add=(k,ic,tit,pal,txt)=>L.push({k,ic,tit,pal:[k,...pal],txt:txt.filter(x=>x!=null).join('\n')});
 if(o.comeco)add('comecar','🌱','COMO COMEÇAR',['comeco','comecando','inicial','iniciais','inicio','iniciar','primeiro','aventura','novo','ajuda','regras','bulbasaur','charmander','squirtle'],[`1. Manda no grupo ${comecoPks('livre').map(p=>'*/'+norm(p.nome)+'*').join(', ').replace(/, ([^,]*)$/,' ou $1')}. É de graça, um por pessoa.`,ki?`2. Quer mais um? Manda */entrar dex* no privado da loja e abre o link. Toca em *Colocar na tela do celular*, abre pelo ícone e escolhe ${nm('ini')}.`:null,`${ki?3:2}. Quando um Pokémon aparecer, é só escrever o nome dele no grupo. Vale mesmo sem ter pego os de graça.`,'',o.batalha?'Com 3 Pokémon diferentes, você já pode batalhar.':null,'Esses Pokémon são presente, então não dão ponto nem doce.']);
 add('captura','🌿','COMO CAPTURAR',['capturar','capturo','caca','cacar','spawn','pegar','pego','pokemon','pkm','aparecer','jogo','jogar','horario','horarios','hora','horas','fugir','fuga','sorteio','dica'],['Quando um Pokémon aparecer no grupo, é só escrever o *nome dele*. Se demorar, ele foge.','',o.auto?`⏰ Eles aparecem todo dia, das ${LJ.DE}h às ${LJ.ATE}h.`+(o.mov?' Com o grupo animado, vem mais, a qualquer hora.':''):null,o.sorteio?`🎲 Acertou até ${CFG.SORTEIO_JUNTO} segundos depois do primeiro? Você também concorre, mas ele tem mais chance.`:'O primeiro que acertar leva.',o.dica?'💡 Se tentarem e ninguém acertar, sai uma dica.':null,'🎁 Quem captura ganha pontos e doces.']);
 add('dex','📘','POKÉDEX',['pokedex','meuspkm','colecao','lista','site','pagina','link'],['Guarda *tudo que você já teve*, mesmo o que evoluiu ou foi trocado.','','• */dex* mostra o resumo','• */dex completo* mostra a lista inteira','• */meuspkm* mostra os que estão com você agora',on?`\n📱 Na página dá pra ver os desenhos, evoluir, trocar e usar a lojinha. Manda */entrar dex* no privado da loja e abre o link.`:null]);
 if(on)add('app','📲','POKÉDEX NA TELA DO CELULAR',['aplicativo','instalar','instalo','baixar','icone','tela','celular','iphone','android'],['1. Manda */entrar dex* no privado da loja e abre o link que chegar.','2. Na página, toca em *Colocar na tela do celular* ou em *Instalar*.','3. Segue os passos que aparecem e abre pelo ícone novo.','',o.comeco&&ki?`🎁 Quem abre pelo ícone ganha um inicial de Kanto: ${nm('ini')}.`:null,'No iPhone, se o app pedir o seu link, copia a mensagem da loja e cola lá.']);
 add('doces','🍬','DOCES',['doce','bala','ganhar','checkin','check','diario','diaria','sequencia','gratis'],[`• Captura: ${G.comum} (comum), ${G.incomum} (incomum), ${G.raro} (raro) ou ${G.lendario} (lendário)`,`• Primeira captura do dia: mais ${DIA.PRI}`,on?`• Doce do dia: abre a página da Pokédex e toca em *Pegar*. É ${DIA.Q} por dia, e mais ${DIA.MAIS} a cada ${DIA.CADA} dias seguidos`:null,o.batalha?`• Batalha: ${BAT.GANHA} pra quem vence e ${BAT.PERDE} pra quem perde`:null,o.batalha?`• Ginásio vencido: ${BAT.GIN} por dia`:null,'',`Servem pra */evoluir*, */nomear*${on?' e comprar na lojinha (*/explica loja*)':''}. O seu total aparece no */dex*.`]);
 add('evoluir','♻️','EVOLUIR',['evoluo','evolucao','evolui','evolucoes'],['Manda */evoluir caterpie* no grupo. Ele gasta doces e vira a próxima forma.','',`🍬 Custa ${CUSTO.comum} doces se ele é comum e ${CUSTO.incomum} se é incomum.`+(liberados().some(p=>rar(p)==='lendario'&&evolucoes(p).length)?` Lendário custa ${CUSTO.lendario}.`:''),'🔀 Tem mais de uma evolução? Escolhe assim: */evoluir eevee vaporeon*. Sem escolher, é sorteada.','✨ O shiny continua shiny.','','Manda só */evoluir* pra ver quais já dá.']);
 add('troca','🔁','TROCAS',['trocar','troco','trocas','aceito','aceitar','recuso','recusar'],['Responde uma mensagem da pessoa com */trocar caterpie por pikachu*.','Primeiro vai o que você *dá*, depois o que você *quer*.','','A pessoa responde */aceito* ou */recuso*.','Sem responder ninguém, a troca fica aberta pra quem tiver.',`Ela vale por ${MIN_TROCA} minutos.`]);
 if(on){add('loja','🛍️','LOJINHA DE DOCES',['lojinha','vitrine','comprar'],['Fica na página da Pokédex, na aba *Loja*. Pra usar, manda */entrar dex* no privado da loja e abre o link.','',o.ovo?`🥚 Ovos a partir de ${Math.min(...LOJINHA.ovo)} doces (*/explica ovo*)`:null,o.batalha?`🎒 Itens de batalha a partir de ${Math.min(...Object.values(LOJINHA.it))} doces (*/explica itens*)`:null,!o.vit?null:`🏪 Vitrine: 4 Pokémon novos por dia, e você pode comprar um. Comum ${VIT.comum}, incomum ${VIT.incomum} e raro ${VIT.raro} doces.`]);
  if(o.ovo)add('ovo','🥚','OVOS',['ovos','chocar','choca'],[...LOJINHA.ovo.map((q,i)=>`• ${OVO_NOME[i][0].toUpperCase()+OVO_NOME[i].slice(1)}: ${q} doces, ${LOJINHA.h[i]} horas`),`• De tipo: ${LOJINHA.tp.q} doces, ${LOJINHA.tp.h} horas. Você escolhe o tipo`,'','Quanto mais raro o ovo, mais forte ele nasce e maior a chance de shiny ✨',`Cada captura${o.batalha?' ou vitória':''} adianta ${LOJINHA.tira} horas. É um ovo por dia.`,'Compra na lojinha. Depois manda */ovo* pra ver quanto falta e pra chocar.']);
  if(o.batalha)add('itens','🎒','ITENS DE BATALHA',['item','erva','sino','cinto','garra','espinho','faixa','sobras','lente','fruta'],['A fruta é de todos. Os outros você compra uma vez na lojinha e são seus pra sempre:','',Object.entries(LOJINHA.it).map(([k,q])=>`${IT_NOME[k]} (${q} doces)`).join(', ')+'.','','A página mostra o que cada um faz. Você escolhe um na hora de montar o time.']);}
 add('nomear','🏷️','DAR NOME',['nome','apelido','nomes'],[`Manda */nomear charizard Foguinho* no grupo. Custa ${NOMEAR} doces.`,'💪 Nome mostra poder: só dá nome quem juntou doces e tem Pokémon forte.','','Vale pra raro ou lendário que já está na última forma. Dá pra mudar depois, pagando de novo.']);
 add('raridade','💎','RARIDADES E PONTOS',['raro','rara','comum','incomum','lendario','pontos','ponto','pontuacao','raridades'],[`⚪ *Comum*: ${P.comum} pt. Primeira forma`,`🟢 *Incomum*: ${P.incomum} pts. Forma do meio, bebê ou quem não evolui`,`🔵 *Raro*: ${P.raro} pts. Última forma`,`🟣 *Lendário*: ${P.lendario} pts. Lendários e míticos`,'','✨ Shiny vale o triplo dos pontos.']);
 add('shiny','✨','SHINY',['brilhante','cor'],['É um Pokémon com a cor diferente, bem mais difícil de aparecer. Pode sair em qualquer captura.','Continua shiny quando evolui.']);
 add('ranking','🏆','RANKING',['rank','rankpkm','topcaca','campeao','semana','podio','premio'],[`Manda *${T}* no grupo pra ver quem fez mais pontos na semana.`,'Só captura dá ponto. Troca, evolução e presente não dão.','Zera toda segunda, à meia-noite.',o.campeao?'👑 Na segunda sai o pódio, e o campeão ganha um Pokémon raro.':null]);
 if(o.gens.length<9)add('geracoes','🗺️','GERAÇÕES',['medalha','medalhas','pioneiro','insignia de kanto','geracao','gen','gens','kanto','regiao'],[`Agora só aparecem Pokémon de *${o.gens.map(g=>GENS[g-1][0]).join(', ')}* (${liberados().length}).`,'As outras gerações vão abrindo com o tempo.',o.gens.join()==='1'&&on?'\n🏅 *Pioneiro de Kanto*: medalha pra quem juntar 40 Pokémon diferentes, sem contar lendário, e pegar o doce do dia em 43 dias, até 26/02. A sua Pokédex mostra quanto falta.':null]);
 if(o.raid||raid())add('lendario','🟣','LENDÁRIO DA SEMANA',['raid','lendarios','chefe','boss','semanal','junto'],[o.raid?`Aparece toda semana, ${DIAS_[o.rdia]} às ${o.rhora}h. Eu mando o link no grupo.`:null,'','1. Abre o link e escolhe até 6 dos seus Pokémon. Precisa ter 3 diferentes.','2. Cada pessoa luta uma vez, do seu celular. A vida dele é uma só pra todos.','',`Se ele cair, quem lutou tem chance de capturar. Quem não conseguir ganha ${nDoces(RD_.GANHA)}. Se ele fugir, quem lutou ganha ${nDoces(RD_.PERDE)}.`,'*/lendario* mostra como está a luta.']);
 if(o.batalha){add('batalha','⚔️','BATALHA',['batalhar','batalhas','bora','lutar','luta','desafio','desafiar','pvp','entrar','cancelar','resultado','plateia','assistir','revanche'],['Precisa ter 3 Pokémon diferentes.','','1. Responde a pessoa com */batalhar*. Sem responder ninguém, chama o grupo, e o primeiro */bora* entra.','2. Os dois abrem o link e tocam em *Vou batalhar*.','3. Na primeira vez, envia a mensagem pronta e abre o link que chega no privado.','4. Cada um escolhe 3 Pokémon. O resultado sai sozinho no grupo.','',`🍬 Vale doce nas ${BAT.DIA} primeiras do dia, uma vez com cada pessoa. Você pode começar até ${o.bdia} por dia.`,`👀 O link também serve pra assistir. O 1º da plateia, com ${PLAT.MIN} pontos ou mais, ganha ${nDoces(PLAT.Q)} por dia.`]);
  add('ginasio','🏟️','GINÁSIO',['ginasios','lider','gym','nivel','niveis','insignia','insignias'],['Todo dia tem um líder diferente. '+(on?'Abre na sua Pokédex, ou manda */ginasio* no privado da loja.':'Manda */ginasio* no privado da loja e abre o seu link.'),'Precisa ter 3 Pokémon diferentes.','',`🍬 Vencendo, você ganha ${nDoces(BAT.GIN)} por dia.`,`💪 Você começa no nível 1 e sobe no máximo um por dia, até o ${GIN_MAX}.`,'Perdeu? Dá pra tentar de novo no mesmo dia.']);}
 add('treino','🤖','TREINO',['treinar','computador','pve','solo','bot'],['Manda */treino* no privado da loja e abre o link. É uma batalha contra o computador.','Dá pra jogar com os seus Pokémon ou com sorteados, no fácil, normal ou difícil.','','Não dá doce nem conta no ranking, e você joga quantas vezes quiser.']);
 if(o.batalha)add('torneio','🏆','TORNEIO',['torneios','campeonato','chave','mata'],[`São ${TOR.VAGAS} vagas${o.suico?'':', em mata-mata'}. Quando abrir, eu aviso no grupo.`,o.suico?`Ninguém é eliminado: são ${SUI.ROD} rodadas pra todo mundo, valendo 1 ponto cada, e os 2 primeiros fazem a final. No empate, fica na frente quem pegou adversários mais fortes.`:null,o.suico?'Se o número for ímpar, quem sobra na rodada enfrenta um treinador do computador e só pontua se vencer.':null,'',`1. Manda */torneio* pra entrar. Precisa ter ${TOR.N} Pokémon diferentes.`,'2. Na sua vez, combina com o adversário e manda */torneio* de novo. Quem não aparece perde.','3. Em cada luta você escolhe 3 dos seus 6. A final é 6 contra 6.','',torPremio(),`🌟 ${SEGUIDOS} pódios seguidos: 1 lendário.`]);
 return L;};
// "pokemon" e "jogar" cabem em tudo: só valem se não sobrou outra palavra ("/explica pokemon inicial" caía em captura)
const textoExplica=q=>{const L=EXPLICA(),p0=norm(q).split(/[^a-z0-9]+/).filter(x=>x&&!/^(o|a|os|as|eu|um|uma|de|do|da|dos|das|pra|para|por|no|na|em|e|que|qual|quais|quanto|quando|como|funciona|funcionam|faz|fazer|faco|sobre|eh|cmd|comando|comandos|dar|ver|meu|minha|nao|consigo)$/.test(x)),p1=p0.filter(x=>!/^(pokemon|pokemons|pkm|poke|jogo|jogar|ganhar|ganho|ganha)$/.test(x)),lis=()=>L.map(x=>`${x.ic} /explica ${x.k}`).join('\n');
 if(!p0.length)return `📚 *O QUE VOCÊ QUER SABER?*\n\n${lis()}\n\nEscreve um deles. Por exemplo: */explica doces*`;
 const n=(x,p)=>Math.max(...p.map(w=>norm(x.k)===w?4:x.pal.some(y=>norm(y)===w)?3:w.length>3&&x.pal.some(y=>norm(y).startsWith(w)||w.startsWith(norm(y))&&y.length>3)?2:0)),acha=p=>p.length?L.map(x=>[n(x,p),x]).sort((a,b)=>b[0]-a[0])[0]:[0],a=acha(p1),m=a[0]?a:acha(p0);
 return m[0]?`${m[1].ic} *${m[1].tit}*\n\n${m[1].txt}`:`Não achei esse assunto. Tenta um destes:\n\n${lis()}`;};
const cmdsGrupo=()=>['🤖 *Comandos que você pode usar*','','🌿 *Pokémon*',
 ...(loja().comeco?['• /comecar · ganha o seu primeiro, de graça']:[]),
 '• /dex · a sua Pokédex (/dex completo mostra tudo)',
 '• /meuspkm · os que estão com você agora',
 `• ${CFG.CMD_TOP2} · ranking da semana`,
 '• /evoluir caterpie · evolui gastando doces',
 `• /nomear charizard Foguinho · dá um nome (apelido) por ${NOMEAR} doces`,
 '• /trocar caterpie por pikachu · respondendo a pessoa',
 '• /aceito · /recuso · responde uma troca',
 ...(dexStatus().ok?[...(loja().ovo?['• /ovo · quanto falta pro seu ovo chocar']:[]),'• /entrar dex · o link da sua página, com a loja de doces e o app (no privado)']:[]),
 ...(loja().batalha?['','⚔️ *Batalha*',
 '• /batalhar · respondendo a pessoa; sozinho, chama o grupo',
 '• /bora · entra na batalha de quem chamou',
 '• /cancelar · desiste do seu desafio',
 '• /ginasio · o líder do dia (no privado)',
 '• /treino · contra o computador (no privado)',
 '• /topbatalha · ranking de batalha da semana',
 '• /torneio · entra no torneio ou abre a sua luta (/torneio sair desiste)']:['• /treino · batalha contra o computador (no privado)']),
 ...(loja().raid||raid()?['• /lendario · como está o lendário da semana']:[]),
 ...(NU().parado('liga')?[]:['','🃏 *Cartas*','• /liga Charizard ex 125/197 pt · menor preço na Liga Pokémon']),
 '','📚 *Ajuda*','• /explica dex · ensina um assunto (/explica mostra todos)','','Pra achar um: /cmd e o assunto (ex.: /cmd troca)'].join('\n');
const soCmd=t=>t.split(/\s/)[0];
let vezPV=false;const varrePV=async(vistos,de)=>{let q=0;respondendo=true;try{while(q<5&&await lerPV(vistos,de))q++;}catch(e){ev('ERRO comando no privado: '+e);}finally{respondendo=false;}return q;};
const lerCmds=async()=>{const n=NU();if(respondendo||(C.on&&!C.esperando)||!dados()||n.pausado()||n.parado('caca'))return;
 const vistos=jget(KC)||[],de=Math.max(boot-180000,Date.now()-600000);vezPV=!vezPV;if(vezPV&&await varrePV(vistos,de))return;
 for(const g of [null,LOJA,TRUBBY]){if(g===LOJA&&n.leilaoRodando())continue;const ch=g?n.chatPor(g):n.selfChat();if(!ch||!ch.msgs)continue;
  const m=ch.msgs.getModelsArray().find(m=>{if(!m.id||m.type!=='chat')return false;const id=String(m.id.id),t=atalho(norm(m.body).trim(),m,g);
   // v3.98: o /resultado do seu chat vale até 3 h depois, mesmo se o script recarregou no meio (cada batalha só conta uma vez)
   if(m.t*1000<(!g&&m.id.fromMe&&/^\/resultado\s/.test(t)?Date.now()-180*60000:de))return false;if(!g&&m.id.fromMe&&(RB.test(t)||RX.test(t)))return !vistos.includes(id);
   if(!(g&&(RC.test(t)||RG.test(t)||(g===LOJA&&RM.test(t))||RX.test(t)||batPode(m,t)||(m.id.fromMe&&RD.test(t))))&&!(m.id.fromMe&&(g?[CFG.CMD_FORCAR,CFG.CMD_DAR,CFG.CMD_DOCE,CFG.CMD_DOCE+'s']:CMDS_DONO).includes(soCmd(t))))return false;if(C.on&&soCmd(t)==='/evoluir')return false;return !vistos.includes(id)&&!done.has(id)&&![...done].some(d=>d.includes(id));});
  if(!m)continue;respondendo=true;try{vistos.push(String(m.id.id));jset(KC,vistos.slice(-600)); // marca antes: se falhar, não repete
   const t=atalho(norm(m.body).trim(),m,g);if(g&&(RG.test(t)||RB.test(t)||RC.test(t)||RM.test(t)||RX.test(t))&&await freio(m,ch,g,t))return;
   if(RX.test(t)){const r=textoExplica(t.replace(/^\S+\s*/,''));if(!g){await sendSelf('🤖 '+r);return;}const k=g+'|'+t;if(Date.now()-(ultCmd[k]||0)<60000)return;ultCmd[k]=Date.now();await W.__hidetag.responder(ch.id._serialized,x=>String(x.id.id)===String(m.id.id),CAB+r);ev(g+': /explica respondido');return;}
   if(g===LOJA&&RM.test(t)){const k=g+'|'+t;if(Date.now()-(ultCmd[k]||0)<60000)return;ultCmd[k]=Date.now();
    await W.__hidetag.responder(ch.id._serialized,x=>String(x.id.id)===String(m.id.id),CAB+n.textoCmdsDe(m.body.trim().replace(/^\S+\s*/,''),cmdsGrupo(),true).replace(/^🤖 /,''));ev(g+': /cmd respondido');return;}
   if(g&&(RG.test(t)||RB.test(t))){await jogoCmd(m,ch,g,t);ev(g+': '+soCmd(t)+' respondido');return;}
   if(g&&!RC.test(t)&&RD.test(t)){const w=(m.mentionedJidList||[]).filter(Boolean)[0],c=w&&(W.require('WAWebCollections').Contact.get(w)||{}),x=dexDe(t.replace(/^\S+\s+/,'').replace(/@\S+/g,' '),w?jogador(nomeContato(c,w),c,w):null,soCmd(t)==='/meuspkm').replace(/\n\nManda [^\n]*📋$/,''); // v3.83: no grupo sai sem o convite pro completo, que só o dono pode pedir
    if(/^(Achei|Não achei|De quem|Faltou)/.test(x))await sendSelf('🤖 /dex: '+x);else await W.__hidetag.responder(ch.id._serialized,y=>String(y.id.id)===String(m.id.id),x.startsWith(CAB)?x:CAB+x);ev(g+': dex de outra pessoa respondida');return;}
   if(!g&&RB.test(t)){const r=await batalhaCmd(m,ch,'',t,quemMandou(m));if(r)await sendSelf('🤖 '+r);ev('seu chat: '+soCmd(t)+' respondido');return;}
   if(!RC.test(t)){ev('comando do dono: '+t+(g?' ('+g+')':''));if(t.startsWith(CFG.CMD_DOCE))await darDoceCmd(m,ch,g,t);else if(g&&soCmd(t)===CFG.CMD_DAR)await darNoGrupo(m,ch,g,t);else await admin({txt:m.body,grupo:g});return;}
   const quem=quemMandou(m).nome,k=g+'|'+(/^\/(dex|meus)/.test(t)?t+'|'+quem+'|'+doJogador(quem).map(x=>x.n).join():KD_LIGADO?t:'rank');if(Date.now()-(ultCmd[k]||0)<60000)return;ultCmd[k]=Date.now();
   const K=W.__kdpkm,semCab=x=>String(x).replace(/^🤖 _Mensagem automática da malori TCG_\s*/,'');
   const txt=t==='/meuspkm'?textoMeus(quem):t.startsWith('/dex')?(t==='/dex'?textoDex(quem):textoDexCompleto(quem)):t==='/topcaca'||!K?textoTop():CAB+semCab(K.textoRank())+'\n\n'+semCab(textoTop());
   await W.__hidetag.responder(ch.id._serialized,x=>String(x.id.id)===String(m.id.id),txt);ev(g+': '+t+' respondido');
  }catch(e){ev('ERRO comando '+(g||'seu chat')+': '+e);}finally{respondendo=false;}return;}
 if(!vezPV)await varrePV(vistos,de);};
// v4.02: doces dados pelo dono. A resposta vem no seu chat; o aviso sai no grupo da pessoa
const darDoceCmd=async(m,ch,g,t)=>{let r;try{const calado=/(^|\s)calado(\s|$)/.test(t),x=t.replace(/^\S+\s*/,'').replace(/@\S+/g,' ').replace(/(^|\s)(calado|doces?)(?=\s|$)/g,' ').replace(/\s+/g,' ').trim(),n=x.match(/(^|\s)([+-]?\d{1,3})(?=\s|$)/),q=n?+n[2]:0;
  if(!q)throw 'Quantos doces? Ex.: /dardoce 5 pra ricardo · no grupo, responde a pessoa com /dardoce 5';
  const nome=x.replace(n[0],' ').replace(/(^|\s)(pra|pro|para|p|do|da|de)(?=\s|$)/g,' ').replace(/\s+/g,' ').trim(),C_=W.require('WAWebCollections'),marc=(m.mentionedJidList||[]).filter(Boolean);if(marc.length>1)throw 'Um de cada vez: marca só uma pessoa.';
  let w=g?marc[0]||null:null,j;if(g&&!w&&!nome&&m.quotedStanzaID){const y=ch.msgs.getModelsArray().find(z=>String(z.id&&z.id.id)===String(m.quotedStanzaID));if(y&&y.id.fromMe)throw 'Você respondeu uma mensagem sua. Responde a mensagem de quem vai ganhar.';w=m.quotedParticipant||(y&&y.author);}
  if(w){const c=C_.Contact.get(w)||{};j=jogador(nomeContato(c,w),c,w);if(j.nome==='Alguém')throw 'Não consegui ver quem é a pessoa. Manda no seu chat: /dardoce 5 pra fulano.';}
  else if(/^(mim|eu|meu)$/.test(nome))j={nome:localStorage.malori_caca_eu||'Gabriel',ids:[],ap:''};
  else if(!nome)throw 'Pra quem? Ex.: /dardoce 5 pra ricardo · no grupo, responde a pessoa com /dardoce 5';
  else{const a=achaJogador(nome);j={...unir(a.nome,a.ids,a.ap),grupo:a.grupo};}
  const tem=doces(j.nome),v=q<0?-Math.min(tem,-q):q;if(!v)throw j.nome+' não tem doce pra tirar.';darDoces(j,v);anotar('doces do dono',j.nome,(v>0?'+':'')+v);ev('DOCES · '+j.nome+' · '+(v>0?'+':'')+v);const agora=doces(j.nome),G=g||j.grupo||LOJA;
  r=`🍬 ${j.nome}: ${v>0?'+':''}${v}, agora com ${nDoces(agora)}.`;
  if(v>0&&!calado)try{await naoGrupo(G,`🍬 *${nomeVer(j.nome)}* ganhou ${nDoces(v)}!\nPresente da malori TCG 💚 Agora tem ${nDoces(agora)} pra evoluir (*/evoluir*).`);r+=` Avisei no ${G}.`;}catch(e){r+=` ⚠️ O aviso não saiu no ${G}.`;}
 }catch(e){r='⚠️ '+String(e);}
 await sendSelf('🤖 '+r);};
// /darpkm escrito por você no grupo: vale pra quem você marcou, pra quem mandou a mensagem que você respondeu, ou "pra fulano"
const darNoGrupo=async(m,ch,g,t)=>{let r;try{const C_=W.require('WAWebCollections'),marc=(m.mentionedJidList||[]).filter(Boolean);if(marc.length>1)throw 'Um de cada vez: marca só uma pessoa.';
  let w=marc[0]||null;if(!w&&m.quotedStanzaID){const q=ch.msgs.getModelsArray().find(x=>String(x.id&&x.id.id)===String(m.quotedStanzaID));if(q&&q.id.fromMe)throw 'Você respondeu uma mensagem sua. Responde a mensagem de quem vai ganhar.';w=m.quotedParticipant||(q&&q.author);}
  const val=/(^|\s)valendo(\s|$)/.test(t),semMarca=t.replace(/^\S+\s*/,'').replace(/@\S+/g,' ').replace(/(^|\s)valendo(?=\s|$)/g,' ').replace(/\s+/g,' ').trim(),p=semMarca.match(/^(.*?)\s*\b(?:pra|pro|para|p)\b\s*(?:(?:o|a)\s+)?(.*)$/),pk=p?p[1]:semMarca;
  let j=null;if(w){const c=C_.Contact.get(w)||{};j=jogador(nomeContato(c,w),c,w);if(j.nome==='Alguém')throw 'Não consegui ver quem é a pessoa. Manda no seu chat: /darpkm pikachu pra fulano.';}
  else if(!p||!p[2])throw 'Pra quem? Responde a mensagem da pessoa com /darpkm pikachu, marca ela, ou escreve /darpkm pikachu pra fulano.';
  r=await prepararPresente({pk,j,quem:p&&p[2],grupo:g,conta:val}).vai();}catch(e){r='⚠️ '+String(e);}
 await sendSelf('🤖 '+r);};
setInterval(()=>lerCmds().catch(e=>ev('lerCmds '+e)),4000);setInterval(()=>dexManda().catch(e=>ev('dexManda '+e)),20000);setInterval(()=>lerDex().catch(e=>ev('lerDex '+e)),6000);setInterval(()=>raidTick(),6000);setInterval(()=>pioTick().catch(e=>ev('ERRO medalha: '+e)),20000);setInterval(()=>{try{platTick();}catch(e){ev('ERRO plateia: '+e);}},6000);setInterval(()=>lerRes().catch(e=>ev('lerRes '+e)),15000);
C.timer=setInterval(()=>tick().catch(x=>ev('tick erro '+x)),4000);
ev('script carregado (v0.7 · lista com '+lista().length+' Pokémon'+(CFG.AUTO_TRUBBY?' · próxima por horário: '+new Date(est().proximo).toLocaleString('pt-BR'):'')+(W.__nucleo?' · com Núcleo':' · SEM Núcleo')+')');
})();
});
// ======== PARTE: Quem é esse Pokémon (v1.4) ========
if(KD_LIGADO)parte('Quem é esse Pokémon',()=>{
// Lista de Pokémon: planilha "malori - Jogo Quem é esse Pokémon" (aba Pokemons). O script "Status na planilha"
// baixa a lista e guarda em localStorage.malori_kdpkm_lista. As vitórias vão para a fila
// localStorage.malori_kdpkm_fila, que o mesmo script envia para o formulário de vitórias (aba Ranking da planilha).
// v0.6: cada rodada sorteia: começa com a silhueta (vale bônus antes da 1ª dica) ou direto nas dicas. Quem acerta ganha a imagem colorida.
// v1.2: o WhatsApp tirou a classe .message-out; "mensagem minha" (para o /resetpkm) agora é detectada pelo "Você:" / ícone de status.
// v1.3: textos do jogo num tom mais solto.
// v1.4 (30/11): usa o script Núcleo: só joga quando pega a tela (prioridade dos jogos é a menor; espera até 90 s e, se não der,
//       não começa — antes ele tomava a tela à força). Só abre o grupo pela prévia com a tela livre. Respeita a /pausa.
(function(){
const W=typeof unsafeWindow!=='undefined'?unsafeWindow:window; // janela real da página (onde ficam os outros scripts)
if(W.__kdpkmBoot)return;W.__kdpkmBoot=true;

// ================== CONFIG ==================
const CFG={
  GRUPO:'Trubby x Malori 🧬',   // nome EXATO do grupo (como aparece na lista de conversas)
  CMD:'/kdpkm',          // inicia o jogo
  CMD_RANK:'/rankpkm',   // mostra o ranking
  CMD_RESET:'/resetpkm', // zera o ranking (só vale se for mandado do seu próprio WhatsApp)
  INTERVALO:20,          // segundos entre uma dica e outra
  FIM:30,                // segundos de espera depois da última dica antes de encerrar
  SEM_REPETIR:30,        // não repete os últimos N Pokémon sorteados
  FOTO:true,             // false = nunca usa imagem
  CHANCE_FOTO:0.5,       // chance de a rodada começar com a silhueta (0.5 = metade das vezes)
  BONUS_FOTO:3,          // pontos a mais para quem acertar só pela silhueta, antes da 1ª dica (5 + 3 = 8 pts)
};
// Reserva, caso a lista da planilha ainda não tenha sido baixada
const RESERVA=[{n:94,nome:'Gengar',aceita:['gengar'],cor:'roxo',altura:'1,5',peso:'40,5',habitat:'cavernas',geracao:1,regiao:'Kanto',tipos:['Fantasma','Venenoso'],de:'Haunter',para:'',especial:'',extras:['Dizem que, quando a temperatura de um cômodo cai do nada, é porque eu estou por perto 🥶','Adoro me esconder na sombra das pessoas 👤','Eu evoluo por troca 🔄','Tenho olhos vermelhos e um sorrisão enorme 😁','Tenho Mega e Gigantamax']}];
// ============================================

const S=x=>new Promise(r=>setTimeout(r,x));
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const norm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[‎‏‪-‮]/g,'');
const limpa=s=>(s||'').replace(/[^\p{L}\p{N} ]/gu,'').replace(/\s+/g,' ').trim();
const header=()=>(document.querySelector('#main header')?.innerText||'').replace(/^\s*\p{L}\s*\n+(?=\s*\S)/u,'');
const noGrupo=()=>{const h=limpa(header().split('\n')[0]);return !!h&&h===limpa(CFG.GRUPO);};
const click=el=>{const r=el.getBoundingClientRect();const o={bubbles:true,cancelable:true,view:W,clientX:r.x+r.width/2,clientY:r.y+r.height/2,button:0};['pointerdown','mousedown','pointerup','mouseup','click'].forEach(t=>el.dispatchEvent(new (t.startsWith('pointer')?PointerEvent:MouseEvent)(t,{...o,pointerId:1,isPrimary:true})));};
const wait=async(fn,t=10000)=>{const s=Date.now();while(Date.now()-s<t){const v=fn();if(v)return v;await S(300);}return null};
const setSearch=v=>{const inp=document.querySelector('#side input');if(!inp)return;const set=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;set.call(inp,v);inp.dispatchEvent(new Event('input',{bubbles:true}));};
// v1.4: com o Núcleo, abre pelo abrir compartilhado
const abrir=async()=>{if(noGrupo())return true;
 if(W.__nucleo){await W.__nucleo.abrir(CFG.GRUPO);return noGrupo();}
 for(let i=0;i<3;i++){if(noGrupo())return true;
  let s=[...document.querySelectorAll('#pane-side span[title]')].find(x=>x.title===CFG.GRUPO);
  if(!s){setSearch(CFG.GRUPO);s=await wait(()=>[...document.querySelectorAll('#side span[title]')].find(x=>x.title===CFG.GRUPO),8000);}
  if(s){click(s.closest('[role=gridcell],[role=listitem],[role=row]')||s);await wait(noGrupo,6000);}
  setSearch('');await S(800);if(noGrupo())return true;await S(1500);}
 return noGrupo();};

// ---------- v1.4: trava do Núcleo (sem o Núcleo, volta pro window.__ms.busy antigo) ----------
const NU=()=>W.__nucleo;
const livre=()=>NU()?NU().livrePara('kdpkm'):!W.__ms?.busy;
const pegar=()=>{const N=NU();if(N)return N.pegar('kdpkm');const m=W.__ms||(W.__ms={});if(m.busy)return false;m.busy=true;return true;};
const soltar=()=>{const N=NU();if(N)N.soltar('kdpkm');else if(W.__ms)W.__ms.busy=false;};
const comTrava=async fn=>{if(!pegar())return false;try{await fn();}finally{soltar();}return true;};

// ---------- armazenamento ----------
const LOG='malori_kdpkm_log',RANK='malori_kdpkm_rank',DONE='malori_kdpkm_done',LISTA='malori_kdpkm_lista',FILA='malori_kdpkm_fila',REC='malori_kdpkm_recentes';
const jget=k=>{try{return JSON.parse(localStorage[k]||'null')}catch(e){return null}};
const jset=(k,v)=>{try{localStorage[k]=JSON.stringify(v)}catch(e){}};
const ev=m=>{const l=jget(LOG)||{};l.eventos=(l.eventos||[]).slice(-80);l.eventos.push(new Date().toLocaleString('pt-BR')+' · '+m);jset(LOG,l);};
const done=new Set(jget(DONE)||[]);
const marcar=id=>{done.add(id);jset(DONE,[...done].slice(-300));};
const lista=()=>{const l=jget(LISTA);return (l&&Array.isArray(l.itens)&&l.itens.length)?l.itens:RESERVA;};
const sortear=()=>{const L=lista();const rec=jget(REC)||[];let pool=L.filter(p=>!rec.includes(p.n));if(!pool.length)pool=L;
 const pk=rnd(pool);jset(REC,[...rec,pk.n].slice(-CFG.SEM_REPETIR));return pk;};

// ---------- dicas sorteadas (1 por nível, da mais difícil para a mais fácil) ----------
const letras=nome=>norm(nome).replace(/[^a-z]/g,'');
const embaralha=nome=>{const a=letras(nome).toUpperCase().split('');for(let k=0;k<20;k++){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}if(a.join('')!==letras(nome).toUpperCase())break;}return a.join(' ');};
// forca: mostra a 1ª letra e ~65% das outras, o resto vira _
const forca=nome=>{const ch=[...nome.toUpperCase()];const idx=ch.map((c,i)=>/\p{L}/u.test(c)?i:-1).filter(i=>i>=0);
 const ver=new Set([idx[0]]);const outros=idx.slice(1).sort(()=>Math.random()-.5);const alvo=Math.max(1,Math.round(idx.length*0.65));
 for(const i of outros){if(ver.size>=alvo)break;ver.add(i);}
 if(ver.size>=idx.length&&idx.length>2)ver.delete(outros[0]);
 return ch.map((c,i)=>!/\p{L}/u.test(c)?(c===' '?'  ':c):(ver.has(i)?c:'_')).join(' ');};
const montarDicas=pk=>{
 const L=letras(pk.nome),T=pk.tipos||[],ex=[...(pk.extras||[])].sort(()=>Math.random()-.5);
 const dez=Math.floor((pk.n-1)/10)*10;
 const N=[
  [ // 1 · difícil
   pk.cor&&`Minha cor principal é ${pk.cor} 🎨`,
   // altura e peso sempre juntos na mesma dica (só um deles sozinho fica difícil demais)
   pk.altura&&pk.peso?`Eu meço ${pk.altura} m e peso ${pk.peso} kg 📏⚖️`:(pk.altura?`Eu meço ${pk.altura} m 📏`:(pk.peso&&`Eu peso ${pk.peso} kg ⚖️`)),
   pk.habitat&&`Costumo viver em ${pk.habitat} 🏞️`,
   pk.especial&&`Sou um Pokémon ${pk.especial} ✨`,
  ],
  [ // 2
   pk.geracao&&`Apareci pela primeira vez na ${pk.geracao}ª geração 🕹️`,
   pk.regiao&&`Sou da região de ${pk.regiao} 🗺️`,
   T.length>1?`Um dos meus tipos é ${rnd(T)} 🔮`:(T.length?'Eu tenho um tipo só 🔮':null),
   `Meu nome tem ${L.length} letras 🔤`,
  ],
  [ // 3
   T.length&&(T.length>1?`Meus tipos são ${T.join(' e ')} 🔮`:`Sou do tipo ${T[0]} 🔮`),
   pk.para?`Eu evoluo para ${pk.para} 🔄`:(pk.de?'Sou a última forma da minha linha evolutiva 🔄':'Eu não tenho evolução 🚫'),
  ],
  [ // 4
   pk.de?`Eu evoluo do ${pk.de} 🔄`:(pk.para?'Sou a primeira forma da minha linha evolutiva 🥚':`Meu nome termina com "${L.slice(-1).toUpperCase()}" 🔚`),
   `Meu nome começa com "${L[0].toUpperCase()}" e tem ${L.length} letras 🔤`,
   L.length>=4&&`Meu nome embaralhado: *${embaralha(pk.nome)}* 🔀`,
  ],
  [ // 5 · MUITO fácil: nome quase todo à mostra (forca)
   `Meu nome: *${forca(pk.nome)}* 🎯`,
  ],
 ].map(n=>n.filter(Boolean));
 // dicas escritas à mão entram nos níveis 1 a 3 (no lugar de uma automática)
 for(let i=0;i<3&&ex.length;i++)if(Math.random()<0.6)N[i]=[ex.shift()];
 const usadas=new Set();
 let jaLetras=false;
 return N.map(op=>{let livres=op.filter(d=>!usadas.has(d));if(jaLetras){const s=livres.filter(d=>!/ letras /.test(d));if(s.length)livres=s;}
  const d=rnd(livres.length?livres:op);usadas.add(d);if(/ letras /.test(d))jaLetras=true;return d;});
};

// ---------- ler e mandar mensagens ----------
const rowTime=p=>{const m=p.match(/\[(\d{2}):(\d{2}), (\d{2})\/(\d{2})\/(\d{4})\]/);return m?new Date(`${m[5]}-${m[4]}-${m[3]}T${m[1]}:${m[2]}:00-03:00`).getTime():null};
const msgs=()=>[...document.querySelectorAll('#main [role=row]')].map(r=>{
 const id=r.querySelector('[data-id]')?.getAttribute('data-id')||'';
 const p=r.querySelector('[data-pre-plain-text]')?.getAttribute('data-pre-plain-text')||'';
 const autor=(p.match(/\]\s*(.*?):\s*$/)||[])[1]?.trim()||'?';
 const txt=[...r.querySelectorAll('span.selectable-text')].map(s=>s.innerText).join(' ').trim();
 // mensagem minha: o WhatsApp tirou a classe .message-out; agora só as minhas têm o "Você:" e o ícone de status (Enviada/Entregue/Lida)
 const meu=!!r.querySelector('.message-out')||[...r.querySelectorAll('[aria-label]')].some(e=>/^\s*(Você:|Enviada|Entregue|Lida|Pendente)\s*$/.test(e.getAttribute('aria-label')));
 return {id,autor,txt,t:rowTime(p),meu};}).filter(x=>x.id&&x.txt);
const novas=desde=>msgs().filter(m=>!done.has(m.id)&&(m.t===null||m.t>=desde-60000));
// apaga rascunho que sobrou do próprio jogo (só se tiver 🤖, nunca apaga texto digitado por você)
const limparRascunho=async()=>{for(let i=0;i<6;i++){const b=document.querySelector('footer [contenteditable=true]');if(!b||!b.innerText.trim())return true;
  if(!b.innerText.includes('🤖'))return false;
  b.focus();const sel=getSelection();const r=document.createRange();r.selectNodeContents(b);sel.removeAllRanges();sel.addRange(r);
  b.dispatchEvent(new InputEvent('beforeinput',{inputType:'deleteContentBackward',bubbles:true,cancelable:true}));await S(700);}
 return !document.querySelector('footer [contenteditable=true]')?.innerText.trim();};
const send1=async txt=>{
 if(!noGrupo())throw 'grupo errado';
 if(W.__nucleo){await W.__nucleo.colarEnviar(txt,{check:CFG.GRUPO,limparRobo:true});return;} // v1.4: envio compartilhado
 const box=document.querySelector('footer [contenteditable=true]');if(!box)throw 'sem caixa de texto';
 if(box.innerText.trim()&&!await limparRascunho())throw 'caixa com rascunho';
 box.focus();const dt=new DataTransfer();dt.setData('text/plain',txt);
 box.dispatchEvent(new ClipboardEvent('paste',{clipboardData:dt,bubbles:true,cancelable:true}));await S(800);
 const b=document.querySelector('footer [aria-label="Enviar"]');if(!b)throw 'sem botao enviar';
 (b.closest('button,[role=button]')||b).click();await S(1500);};
// tenta até 3 vezes (fecha editor de foto aberto, reabre o grupo, limpa rascunho do jogo)
const send=async txt=>{let err;for(let t=0;t<3;t++){try{await send1(txt);return;}catch(e){err=e;ev('envio falhou ('+e+'), tentativa '+(t+1));
  if(document.querySelector('[role=dialog]')||[...document.querySelectorAll('[contenteditable=true]')].some(e=>!e.closest('footer')&&!e.closest('#side')&&e.offsetParent))await fecharEditor();
  await abrir();await S(1000);}}throw err;};

// ---------- foto: baixar arte oficial, montar imagem e enviar ----------
// o seletor de arquivo do WhatsApp não abre a janela do Windows: só marca o input (o script principal faz o mesmo)
if(!W.__oc){W.__oc=W.HTMLInputElement.prototype.click;W.HTMLInputElement.prototype.click=function(){if(this.type==='file'&&this.id!=='malori-store'){this.setAttribute('data-claude','fi');if(!this.isConnected){this.style.display='none';document.body.appendChild(this);}return;}return W.__oc.call(this);}}
const arte={};
const baixar=url=>new Promise((res,rej)=>GM_xmlhttpRequest({method:'GET',url,responseType:'blob',timeout:20000,
 onload:r=>r.status===200?res(r.response):rej('http '+r.status),onerror:()=>rej('rede'),ontimeout:()=>rej('timeout')}));
const pegarArte=async num=>{if(!arte[num]){const b=await baixar(`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${num}.png`);arte[num]=await createImageBitmap(b);}return arte[num];};
const montar=async(pk,revelar)=>{
 const img=await pegarArte(pk.n),T=900,c=document.createElement('canvas');c.width=c.height=T;const x=c.getContext('2d');
 const g=x.createRadialGradient(T/2,T/2,60,T/2,T/2,T*0.72);g.addColorStop(0,'#fff7c2');g.addColorStop(0.45,'#ffd84a');g.addColorStop(1,'#2f6fd1');
 x.fillStyle=g;x.fillRect(0,0,T,T);
 x.save();x.translate(T/2,T/2);x.fillStyle='rgba(255,255,255,0.18)';for(let i=0;i<16;i++){x.rotate(Math.PI/8);x.beginPath();x.moveTo(0,0);x.lineTo(T,-70);x.lineTo(T,70);x.closePath();x.fill();}x.restore();
 const L=600,o=document.createElement('canvas');o.width=o.height=L;const ox=o.getContext('2d');ox.drawImage(img,0,0,L,L);
 if(!revelar){ox.globalCompositeOperation='source-in';ox.fillStyle='#141414';ox.fillRect(0,0,L,L);}
 x.drawImage(o,(T-L)/2,170);
 const tx=(t,y,size)=>{x.font=`900 ${size}px Arial Black, Arial, sans-serif`;x.textAlign='center';x.lineJoin='round';x.lineWidth=size/5;x.strokeStyle='#1d3f8f';x.strokeText(t,T/2,y);x.fillStyle='#ffd400';x.fillText(t,T/2,y);};
 tx('QUEM É ESSE POKÉMON?',105,62);
 if(revelar)tx('É O '+pk.nome.toUpperCase()+'!',850,74);
 else{x.font='600 28px Arial, sans-serif';x.textAlign='center';x.fillStyle='#ffffff';x.fillText('malori TCG',T/2,870);}
 const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',0.9));
 return new File([blob],(revelar?'revelacao':'silhueta')+'.jpg',{type:'image/jpeg'});};
const fecharEditor=async()=>{const x=[...document.querySelectorAll('[role=dialog] button')].find(b=>b.innerText.trim()==='Descartar');
 if(!x){[...document.querySelectorAll('[aria-label="Fechar"]')].filter(e=>e.offsetParent).pop()?.click();await S(800);[...document.querySelectorAll('[role=dialog] button')].find(b=>b.innerText.trim()==='Descartar')?.click();}else x.click();await S(800);};
const sendFoto=async(file,cap)=>{
 if(!noGrupo())throw 'grupo errado';
 if(!await limparRascunho())throw 'caixa com rascunho';
 document.querySelectorAll('input[data-claude]').forEach(e=>e.removeAttribute('data-claude'));
 const plus=document.querySelector('footer [aria-label="Anexar"], footer button[title="Anexar"], footer [data-icon="plus-rounded"], footer [data-icon="plus"]');if(!plus)throw 'sem botao +';
 (plus.closest('button,[role=button]')||plus).click();
 try{
  const it=await wait(()=>{const a=[...document.querySelectorAll('*')].filter(e=>e.children.length<4&&/^Fotos e vídeos$/.test(e.innerText?.trim()));return a[a.length-1]},5000);if(!it)throw 'menu sem Fotos e vídeos';
  (it.closest('li,[role=button],[role=menuitem],button,div[tabindex]')||it).click();
  const fi=await wait(()=>document.querySelector('input[data-claude]'),5000);if(!fi)throw 'sem input de foto';
  const dt=new DataTransfer();dt.items.add(file);fi.files=dt.files;fi.dispatchEvent(new Event('change',{bubbles:true}));
  const box=await wait(()=>[...document.querySelectorAll('[contenteditable=true]')].filter(e=>!e.closest('footer')&&!e.closest('#side')&&e.offsetParent).pop(),12000);if(!box)throw 'editor nao abriu';
  await S(800);box.focus();const d2=new DataTransfer();d2.setData('text/plain',cap);box.dispatchEvent(new ClipboardEvent('paste',{clipboardData:d2,bubbles:true,cancelable:true}));await S(800);
  if(!noGrupo())throw 'grupo errado';
  const b=[...document.querySelectorAll('[aria-label^="Enviar"]')].filter(e=>e.offsetParent&&!e.closest('footer')).pop();if(!b)throw 'sem botao enviar';
  (b.closest('button,[role=button]')||b).click();await S(3000);
 }catch(e){document.body.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));await fecharEditor();throw e;}};
// manda com foto; se a foto falhar, manda só o texto (o jogo não para)
const enviar=async(txt,pk,revelar)=>{
 if(CFG.FOTO&&pk.n){try{await sendFoto(await montar(pk,revelar),txt);return;}catch(e){ev('foto falhou ('+e+'), mandei so texto');await abrir();}}
 await send(txt);};

// ---------- acerto (aceita 1 letra errada em nomes com 6+ letras; nomes de 2 palavras juntos ou separados) ----------
const lev=(a,b)=>{const d=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t;}}return d[b.length];};
const acertou=(txt,pk)=>{const tk=norm(txt).split(/[^a-z0-9]+/).filter(Boolean);const cand=[];
 for(let i=0;i<tk.length;i++)for(let k=1;k<=3&&i+k<=tk.length;k++)cand.push(tk.slice(i,i+k).join(''));
 return (pk.aceita||[]).some(a=>a&&(cand.includes(a)||(a.length>=6&&cand.some(t=>Math.abs(t.length-a.length)<=1&&lev(t,a)<=1))));};

// ---------- ranking ----------
const somar=(autor,pts)=>{const r=jget(RANK)||{};const x=r[autor]||{pts:0,vit:0};x.pts+=pts;x.vit+=1;r[autor]=x;jset(RANK,r);return x;};
const textoRank=()=>{const r=Object.entries(jget(RANK)||{}).sort((a,b)=>b[1].pts-a[1].pts).slice(0,10);
 if(!r.length)return '🤖 _Mensagem automática da malori TCG_\n\n🏆 Ranking ainda vazio. Manda *'+CFG.CMD+'* pra começar 🎮';
 const med=['🥇','🥈','🥉'];
 return '🤖 _Mensagem automática da malori TCG_\n\n🏆 *RANKING · QUEM É ESSE POKÉMON?*\n\n'+r.map(([n,x],i)=>`${med[i]||(i+1)+'.'} ${pNome(n)} · *${x.pts} pts* (${x.vit} ${x.vit===1?'vitória':'vitórias'})`).join('\n');};

// ---------- o jogo ----------
const G=W.__kdpkm={on:false,v:'1.4',CFG,lista,montarDicas,montar,textoRank};
const jogar=async quem=>{
 G.on=true;
 // v1.4: espera a tela (até 90 s) pelo Núcleo; se não der, não joga (antes tomava a tela à força)
 let pegou=false;
 if(NU())pegou=await NU().esperar('kdpkm',4,{timeout:90000});
 else{const ms=W.__ms;for(let i=0;i<90&&(ms?.busy||W.__caca?.on);i++)await S(1000);if(ms)ms.busy=true;pegou=true;}
 if(!pegou){G.on=false;ev('jogo pedido por '+quem+' não começou: tela ocupada ou scripts pausados');return;}
 const ini=Date.now();
 let pk=null,vencedor=null,anunciado=false;
 try{
  pk=sortear();const dicas=montarDicas(pk),n=dicas.length;
  // sorteio do modo: começa com a silhueta (e espera antes da 1ª dica) ou vai direto para as dicas
  let comFoto=CFG.FOTO&&!!pk.n&&Math.random()<CFG.CHANCE_FOTO;
  ev('JOGO iniciado por '+quem+' · '+pk.nome+' · '+(comFoto?'com foto':'sem foto')+' (lista: '+lista().length+')');
  if(CFG.FOTO&&pk.n)try{await pegarArte(pk.n);}catch(e){comFoto=false;ev('nao baixou a imagem: '+e);}
  if(!await abrir())throw 'nao abriu o grupo';
  // fica lendo os palpites por "seg" segundos; quem acertar leva "pts"
  let lidos=0,ultimo='';
  const ler=pts=>{for(const m of novas(ini)){
     marcar(m.id);
     if(m.txt.includes('🤖'))continue;
     lidos++;ultimo=m.autor+': '+m.txt.slice(0,30);
     if(acertou(m.txt,pk)){vencedor={autor:m.autor,pts};return;}
    }};
  const esperar=async(seg,pts)=>{const fim=Date.now()+seg*1000;
   while(Date.now()<fim&&!vencedor){
    await S(1500);
    if(!noGrupo()){await abrir();continue;}
    ler(pts);
   }
   // tolerância: palpite que chegou colado no fim do tempo ainda vale os pontos dessa fase
   if(!vencedor){await S(3000);if(noGrupo())ler(pts);}
  };
  if(comFoto){
   const bonus=n+CFG.BONUS_FOTO;
   try{
    await sendFoto(await montar(pk,false),`🤖 _Mensagem automática da malori TCG_\n\n🎮 *QUEM É ESSE POKÉMON?*\n${pNome(quem)} chamou o jogo! Primeiro só a sombra 👀\n🔥 Acertou agora = *${bonus} pts*\nEm ${CFG.INTERVALO}s começam as dicas (a 1ª vale ${n} pts, a última 1 pt)\nManda o nome aqui no grupo!`);
    await esperar(CFG.INTERVALO,bonus);
   }catch(e){comFoto=false;ev('foto falhou ('+e+'), segui sem foto');await abrir();}
  }
  if(!comFoto)await send(`🤖 _Mensagem automática da malori TCG_\n\n🎮 *QUEM É ESSE POKÉMON?*\n${pNome(quem)} chamou o jogo! 🔥\nVão sair ${n} dicas, uma a cada ${CFG.INTERVALO}s.\nManda o nome aqui no grupo, quem acertar primeiro leva!\n⭐ Na 1ª dica = ${n} pts · na última = 1 pt`);
  for(let i=0;i<n&&!vencedor;i++){
   const pts=n-i;
   await abrir();
   await send(`🤖 🔎 *Dica ${i+1}/${n}* (vale ${pts} ${pts===1?'pt':'pts'})\n${dicas[i]}`);
   await esperar(i<n-1?CFG.INTERVALO:CFG.FIM,pts);
  }
  await abrir();
  if(vencedor){
   const x=somar(vencedor.autor,vencedor.pts);
   const fila=jget(FILA)||[];fila.push({autor:vencedor.autor,pts:vencedor.pts,pk:pk.nome,ts:Date.now()});jset(FILA,fila);
   // 1º o texto do acerto (garantido), depois a imagem colorida separada (se falhar, tudo bem)
   await send(`🤖 _Mensagem automática da malori TCG_\n\n🎉 *${pNome(vencedor.autor)} ACERTOU!* Era o *${pk.nome}*!\n+${vencedor.pts} ${vencedor.pts===1?'pt':'pts'} · total: ${x.pts} pts\nManda *${CFG.CMD_RANK}* pra ver o ranking 🏆`);
   anunciado=true;ev('VENCEDOR '+vencedor.autor+' +'+vencedor.pts);
   if(CFG.FOTO&&pk.n)try{await abrir();await sendFoto(await montar(pk,true),`🤖 ✨ É o *${pk.nome}*!`);}catch(e){ev('imagem da revelacao falhou: '+e);}
  }else{
   // sem vencedor: NÃO revela o nome (nem a imagem)
   await send(`🤖 _Mensagem automática da malori TCG_\n\n⏰ Acabou o tempo e ninguém acertou!\nO Pokémon fica em segredo 🤫 Bora de novo? Manda *${CFG.CMD}*`);
   ev('SEM VENCEDOR · '+pk.nome+' · '+lidos+' palpites lidos'+(ultimo?' (ultimo: '+ultimo+')':''));
  }
 }catch(e){ev('ERRO jogo: '+e);
  // se alguém acertou e o anúncio não saiu, tenta de novo só com texto
  if(vencedor&&!anunciado&&pk)try{await abrir();await send(`🤖 _Mensagem automática da malori TCG_\n\n🎉 *${pNome(vencedor.autor)} ACERTOU!* Era o *${pk.nome}*! (+${vencedor.pts} ${vencedor.pts===1?'pt':'pts'})`);ev('anuncio reenviado');}catch(e2){ev('ERRO anuncio: '+e2);}
 }
 finally{for(const m of msgs())marcar(m.id);soltar();G.on=false;}
};

// ---------- vigia do comando ----------
const boot=Date.now();let prevSig='';
for(const m of msgs())marcar(m.id); // o que já está na tela ao carregar não dispara o jogo
const tick=async()=>{
 if(G.on||W.__caca?.on||!document.querySelector('#pane-side'))return;
 if(!livre())return; // v1.4: outro script na tela, alguém mais importante esperando, ou /pausa
 if(noGrupo()){
  for(const m of novas(boot)){
   marcar(m.id);const t=norm(m.txt).trim();
   if(t.startsWith(CFG.CMD_RESET)){
    if(!m.meu){ev('RESET ignorado (nao foi o dono): '+m.autor);continue;}
    const ok=await comTrava(async()=>{
     jset(RANK,{});const fila=jget(FILA)||[];fila.push({autor:'RESET',pts:0,pk:'-',ts:Date.now()});jset(FILA,fila);
     try{await send('🤖 _Mensagem automática da malori TCG_\n\n🔄 *Ranking zerado!* Tá valendo do zero, manda *'+CFG.CMD+'* pra jogar 🎮');ev('RANK zerado');}catch(e){ev('ERRO reset: '+e);}
     for(const x of msgs())marcar(x.id);});
    if(!ok)done.delete(m.id); // tela ocupada: tenta de novo no próximo tick
    return;}
   if(t.startsWith(CFG.CMD_RANK)){
    const ok=await comTrava(async()=>{try{await send(textoRank());ev('RANK enviado');}catch(e){ev('ERRO rank: '+e);}for(const x of msgs())marcar(x.id);});
    if(!ok)done.delete(m.id);
    return;}
   if(t.startsWith(CFG.CMD)){jogar(m.autor==='?'?'Alguém':m.autor);return;}
  }
  return;
 }
 // grupo fechado: olha a prévia na lista de conversas
 const row=[...document.querySelectorAll('#pane-side [role=row]')].find(r=>r.querySelector('span[title]')?.getAttribute('title')===CFG.GRUPO);
 if(!row)return;
 const prev=norm(row.innerText);const sig=prev.slice(-80);
 if(sig===prevSig)return;prevSig=sig;
 if(prev.includes(CFG.CMD)||prev.includes(CFG.CMD_RANK)||prev.includes(CFG.CMD_RESET)){ // o próximo tick lê e age
  if(!await comTrava(abrir))prevSig=''; // v1.4: só abre o grupo com a tela livre
 }
};
G.timer=setInterval(()=>tick().catch(e=>ev('tick erro '+e)),3000);
ev('script carregado (v1.4 · lista com '+lista().length+' Pokémon · foto '+(CFG.FOTO?'ligada':'desligada')+(W.__nucleo?' · com Núcleo':' · SEM Núcleo')+')');
})();
});
});
};
__corpo();
