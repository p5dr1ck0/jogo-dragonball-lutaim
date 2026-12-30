# Golpes e habilidades

O catálogo em `techniques.js` possui **193 nomes distintos**, distribuídos em **583 entradas de personagem/forma** para os 112 lutadores. Inclui técnicas especiais, habilidades e descrições de ataques físicos. Não é uma declaração de que cada variação de cada golpe de todos os episódios esteja catalogada.

## Uso no jogo

- A barra da arena mostra quatro técnicas por vez. O botão **GOLPES** passa para a página seguinte.
- **VER TODOS OS GOLPES**, abaixo da arena, abre a lista do personagem selecionado, com custo de ki e origem.
- **SOCO** / **J** executa soco; **CHUTE** / **H** executa chute. Os ataques físicos usam antecipação, pose de contato e recuperação. O alcance acompanha a extensão do desenho e cada golpe pode acertar uma única vez.
- Oponentes usam o mesmo catálogo que o jogador.
- Existem ataques de energia, discos, rajadas, espada, agarrões, teletransporte, imobilização, defesa, absorção, regeneração, clones e gigantificação.
- Custos, dano, alcance, duração e recarga são adaptações para esta arena. Algumas animações e habilidades são representações simplificadas.
- As técnicas têm preparação antes da liberação. Investidas e recuos percorrem a distância; avanços rápidos podem ser ativados pelo botão **AVANÇO** ou por **Shift**. Teletransportes continuam instantâneos por serem a própria técnica.

## Revisões de fidelidade

- Pan é a criança de **Super Hero**: socos, chute e voo; sem conceder a ela o Kamehameha da Pan de GT.
- Trunks criança recebe ataques de ki e combate corporal. A espada e a Espada da Esperança pertencem às formas correspondentes de Trunks do Futuro.
- Makankosappo de Gohan é reservado ao Beast no catálogo; Piccolo tem sua técnica própria e regeneração.
- Kamehameha ×10 é de Goku Super Saiyajin 4; Punho do Dragão tem origem de filme/GT indicada.
- Big Bang Kamehameha é reservado ao Gogeta Super Saiyajin 4. Stardust Breaker e Soul Punisher aparecem como nomes da mesma técnica, sem duas cópias.
- Cell Max é separado de Cell: não herda automaticamente Kamehameha, regeneração nem criação de Cell Juniors.
- Androide 16, 17, 18 e Super 17 têm listas diferentes.
- Mr. Satan, Videl e Chi-Chi não disparam ataques genéricos de energia.
- Formas do mangá, como Ultra Ego, têm sua origem identificada; o elenco já inclui essas formas, além de DB, Z, Super, GT e filmes.

## Referências consultadas

Fontes oficiais para conferir técnicas e cenas, sem importar nomes de golpes exclusivos de jogos indiscriminadamente:

- [Compêndio de Goku — treinamento](https://en.dragon-ball-official.com/news/01_140.html): Kamehameha e técnicas iniciais.
- [Compêndio de Goku — Piccolo](https://en.dragon-ball-official.com/news/01_480.html): imagens residuais, Kamehameha curvo, Super Kamehameha, Kamehameha pelos pés e Taiyoken.
- [Compêndio de Piccolo — Saiyajins](https://en.dragon-ball-official.com/news/01_1179.html): Makankosappo, regeneração, raios pelos olhos e pela boca.
- [Compêndio de Piccolo — torneio](https://en.dragon-ball-official.com/news/01_481.html): braços elásticos, gigantificação, Mafuba reverso e onda explosiva.
- [Compêndio de Tenshinhan](https://en.dragon-ball-official.com/news/01_144.html): Dodonpa, Taiyoken, Kikoho, quatro braços, quatro corpos e Mafuba.
- [Compêndio de Cell — primeira forma](https://en.dragon-ball-official.com/news/01_159.html): absorção, Kamehameha, Taiyoken e regeneração.
- [Compêndio de Cell Perfeito](https://en.dragon-ball-official.com/news/01_1258.html): barreira, Cell Juniors, teletransporte e autodestruição.
- [Compêndio de Dabura](https://en.dragon-ball-official.com/news/01_758.html): petrificação, fogo, armas materializadas e imagens residuais.
- [Comparação de golpes com as cenas originais](https://en.dragon-ball-official.com/news/01_3039.html): Goku, Vegeta, Trunks, Gohan, Gotenks, Kame, Boo, Piccolo, Kuririn, Tenshinhan, Freeza, Bills, Androide 18, Jiren, Goku Black e Hit.
- [Gogeta Super Saiyajin 4](https://en.dragon-ball-official.com/news/01_3311.html): Big Bang Kamehameha e clones em GT.
- [Super Hero e Makankosappo de Gohan Beast](https://en.dragon-ball-official.com/news/01_2445.html).
- [Pan criança em Super Hero](https://en.dragon-ball-official.com/news/01_1532.html): proporções infantis e chute mostrado no filme.

Nomes variam entre traduções e dublagens. Expressões como “combinação de socos”, “raio pela boca” e “golpe de cauda” descrevem ações vistas na obra; não são apresentadas como nomes oficiais de supergolpes.

## Verificação

`node verify-techniques.cjs` percorre e executa todas as 583 entradas, verifica custos, efeitos e restrições de forma. `node verify-art.cjs` verifica as artes, os golpes de espada de Trunks e o desbloqueio após cinco vitórias.

`node verify-motion.cjs` verifica aceleração/frenagem, independência da taxa de quadros, avanço e recarga, recuo contínuo, preparação/liberação/interrupção de técnicas, contato único de investidas e decolagem/pouso graduais.

`node verify-melee.cjs` verifica a escolha entre soco e chute, o momento do contato, ausência de acertos fora de alcance/atrás do lutador, interrupções e retorno à guarda. `verify-art.cjs` também confere as duas poses para cada um dos 112 personagens/formas.
