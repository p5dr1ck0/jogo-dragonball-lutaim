# 🐉 Dragonball Lutaim

Jogo de luta 2D para navegador, inspirado no universo de Dragon Ball. Escolha seu lutador, enfrente oponentes surpresa e conquiste vitórias para liberar novos personagens.

## Imagens do jogo

### Arena de combate

Luta entre Mr. Satan e Broly, com barras de vida, ki e botões de ação.

![Arena de combate com Mr. Satan e Broly](assets/print-combate.png)

### Seleção de personagens

Escolha seu lutador e veja quantas vitórias faltam para desbloquear os próximos personagens.

![Seleção de personagens e requisitos de desbloqueio por vitórias](assets/print-personagens.png)

## Como jogar

1. Abra o arquivo `index.html` no navegador ou use a extensão Live Server no VS Code.
2. Escolha um dos lutadores disponíveis.
3. Clique em **COMEÇAR LUTA**.
4. Combine ataques físicos, técnicas especiais e defesa para vencer. A cada **5 vitórias**, um novo lutador é liberado.

Não é necessário instalar dependências para jogar.

## Controles

| Tecla | Ação |
| --- | --- |
| A / D | Mover para a esquerda / direita |
| W | Pular / subir |
| S | Descer durante o voo |
| Shift | Avançar rapidamente |
| J | Soco |
| H | Chute |
| K | Golpe especial 1 |
| L | Defender |
| Espaço | Carregar ki |

A arena também oferece botões na tela para movimento, voo, avanço, defesa, ataques e técnicas especiais. Use **VER TODOS OS GOLPES** para consultar as técnicas do personagem e seus custos de ki.

## Recursos

- Combate contra oponentes controlados pelo jogo.
- Lutadores e transformações com técnicas próprias.
- Desbloqueio progressivo de personagens por vitórias.
- Seleção de 13 mapas.
- Perfis com progresso separado, salvo no navegador.
- Barras de vida, energia ki, efeitos visuais e opção de som.
- Modo de tela cheia e controles por botões na tela.

O progresso depende dos dados locais do navegador. Limpar esses dados pode apagar as conquistas. O botão **Reiniciar tudo** zera as vitórias e retorna ao primeiro personagem.

## Tecnologias

HTML, CSS e JavaScript, com Canvas para desenhar a arena e os lutadores, e armazenamento local do navegador para o progresso.

## Organização do projeto

- `index.html`: página principal e interface.
- `style.css`: aparência e layout.
- `game.js`: lógica principal das partidas.
- `fighters.js`, `warriors.js` e `guests.js`: personagens e oponentes.
- `techniques.js`, `powers.js` e `melee.js`: técnicas, poderes e combate corporal.
- `motion.js` e `arena.js`: movimento e arena.
- `maps.js`: cenários.
- `profiles.js`: perfis e progresso.
- `assets/`: imagens e dados das artes.
- [TECHNIQUES.md](TECHNIQUES.md): detalhes sobre golpes e habilidades.
- [ARTWORK.md](ARTWORK.md): documentação das artes.

## Publicação no GitHub Pages

No repositório, abra **Settings → Pages**, escolha **Deploy from a branch**, selecione **main** e **/ (root)** e clique em **Save**.

Após ativar e concluir a publicação, o endereço esperado é:

https://p5dr1ck0.github.io/jogo-dragonball-lutaim/

## Sobre o projeto

Protótipo de fã para diversão e aprendizado. Personagens, nomes e referências de Dragon Ball pertencem aos seus respectivos titulares. A ordem de força, os atributos e os efeitos das técnicas são adaptações para o jogo.

Projeto de [p5dr1ck0](https://github.com/p5dr1ck0).

