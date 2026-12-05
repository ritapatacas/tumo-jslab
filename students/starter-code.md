# O código de início

Já tens um jogo com um quadrado azul no meio do ecrã. Aqui está o código dele, partido nas suas três partes.

**Podes mudar o código destes blocos.** Por baixo de cada bloco tens uma **consola** e o **jogo**. Carrega em **▶** (ou `Ctrl` + `Enter` dentro do bloco) para correr o código, desde a primeira parte até essa, por ordem. Se escreveres `console.log(...)`, a mensagem aparece na consola com a cor e o número da parte de onde veio.

Variáveis, objetos e funções estão explicados com mais pormenor em [JavaScript](reference/documentation.md#javascript), na documentação.

<div class="panel">

### Conceitos

**Variável**: uma caixa com um nome, onde guardas um valor. Cria-se com `let` e muda-se com `=`.

```js
let speed = 4;
speed = 8;
```

**Função**: um bloco de código com um nome. Declarar é escrevê-la (ainda não corre); chamar é pô-la a correr, com `( )`.

```js
let start = function () { };
start();
```

**Objeto**: uma coisa do jogo, como o `player`. Lês e mudas as suas propriedades com um ponto.

```js
player.x
player.color = "red";
```

### Game, Draw e Keyboard

[**`Game`**](reference/game.md): a caixa de ferramentas do jogo. Cria o ecrã, começa o jogo e guarda os pontos e as vidas.

```js
Game.createGame();
Game.startGame(start);
Game.onUpdate(run);
```

[**`Draw`**](reference/draw.md): desenha coisas no ecrã e devolve-as como objetos. Também há `rectangle`, `triangle`, `image` e `text`.

```js
Draw.square({ color: "blue" });
Draw.circle({ position: "random" });
```

[**`Keyboard`**](reference/keyboard.md): o teclado. `onHold` corre **enquanto** a tecla está carregada; `onDown` só uma vez. Teclas: `left`, `right`, `up`, `down`, `space`...

```js
Keyboard.onHold({
  left: function () { }
});
```

</div>

> [!NOTE]
> No `game.js` há uma primeira linha, `/// <reference ...>`: ignora-a, só ajuda o editor a sugerir funções.

## 1. Criar o jogo e as variáveis

<div class="live" data-section="1" data-label="Variáveis">

```js
/*  =========================================================================
                              JS: DO ZERO AO JOGO!
    =========================================================================

     1. Muda alguma coisa e corre o jogo:
          no editor, carrega em ▶ Correr (ou Ctrl + R);
          no VS Code, grava (Ctrl + S) e vê o browser.
     2. Deu erro? Lê a mensagem vermelha: diz-te a linha.
     3. Estás preso? Abre o guia (botão Ajuda, em cima).

     Este ficheiro tem 3 partes:
       DECLARE VARIABLES   as caixas onde guardas as coisas
       DECLARE FUNCTIONS   o que o teu jogo faz (aqui ainda NÃO corre)
       CALL FUNCTIONS      põe tudo a correr

     Primeira missão: põe o quadrado azul a mexer com as setas!

    =====================================================================  */

Game.createGame();   // creates the game: the screen where everything shows up


/*  ------------------------  DECLARE VARIABLES  ------------------------  */

let player;   // our main object, created in start()
```

</div>

`Game` é a **caixa de ferramentas** do jogo: pontos, começar, regras... Para usar uma ferramenta, escreve `Game.` e o nome. `createGame()` cria o **ecrã** onde tudo aparece.

`let player;` é uma **caixa**, ainda vazia, onde vamos guardar o player. O `start()` é que a enche.

Para dar um valor a uma variável, usa `=`. O `let` só se escreve da primeira vez:

```js
let speed = 4;        // a box called speed, with 4 inside
speed = 8;            // now it has 8
speed = speed + 1;    // one more: 9
```

## 2. Declarar as funções

<div class="live" data-section="2" data-label="Funções">

```js
/*  ------------------------  DECLARE FUNCTIONS  ------------------------  */

// Declare: give a function a name and write what it does. It does NOT run yet.

let start = function () {   // puts the game at the beginning: creates the objects
  player = Draw.square({ position: "center", color: "blue" });   // creates the player: a blue square, in the centre

};

let run = function () {     // runs 60 times per second, while the game is on
  // check here what is happening: touched a coin? lost?

};
```

</div>

**Declarar** uma função é escrevê-la e dar-lhe um nome. Ainda **não corre**: só dizes o que ela faz.

- **`start()`** cria as tuas coisas, no início. `Draw.square({ ... })` cria um **objeto**: um quadrado azul, no centro. Cada detalhe entre `{ }` é uma **opção**.
- **`run()`** corre **60 vezes por segundo**. É aqui que ficam as regras. Está vazio.

Um objeto guarda **propriedades**, e chegas a elas com um **ponto**: `player.x`, `player.color = "red";`. Algumas propriedades são funções, e essas corres com `( )`: `player.move(5, 0);`.

## 3. Chamar as funções

<div class="live" data-section="3" data-label="Chamar">

```js
/*  -------------------------  CALL FUNCTIONS  --------------------------  */

// Call: make the functions run. Without these lines, nothing happens.

Keyboard.onHold({   // while a key is held down, runs its function
  left: function () {
    // make the player move with the arrow keys

  },
  right: function () {

  }
});

Game.startGame(start);   // starts the game: runs start() and turns the game on
Game.onUpdate(run);      // runs run() 60 times per second
```

</div>

**Chamar** uma função é fazê-la **correr**. Sem estas linhas, **nada acontece**.

`Keyboard.onHold` corre uma função enquanto uma tecla está carregada. Estão vazias: **a tua primeira missão** é pôr o quadrado a mexer. Clica no jogo, por baixo do bloco, para ele ouvir as setas.

<div class="next">

[← JavaScript: do Zero ao Jogo](game.md)

[Sessão 1 →](session-1/session.md)

</div>
