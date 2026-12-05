# Guia da sessão 1

Este guia mostra só uma parte do que o jogo [sabe fazer](../reference/documentation.md): a parte de que precisas hoje. Os exemplos usam outras coisas (uma nave, uma estrela...). Lê-os, percebe-os e escreve a tua versão para o teu jogo.

**Nesta página:** [O jogo](#o-jogo) · [Variáveis](#variáveis) · [Desenhar](#desenhar) · [Mexer nas coisas](#mexer-nas-coisas) · [A tua própria função](#a-tua-própria-função) · [Teclas](#teclas) · [Se...](#se) · [Uma função para cada regra](#uma-função-para-cada-regra) · [Pontos](#pontos)

## O jogo

O jogo é criado uma vez, no início. Depois, o teu código tem duas funções:

- `start()` cria as tuas coisas: o player, as moedas...
- `run()` corre **60 vezes por segundo**: é aí que pões as regras do jogo.

No fim do ficheiro, `Game.startGame(start)` corre o teu `start()` e liga o jogo, e `Game.onUpdate(run)` põe o teu `run()` a correr.

Uma função também se guarda numa variável, como um número: `let start = function () { ... };`. Por isso as funções vêm **em cima** e as linhas que as usam vêm **no fim**: só podes usar uma variável depois de a criares.

Estão todas em `Game`: escreve `Game.` antes do nome, como em `Game.startGame()`.

<!-- include: ../reference/game.md#game | rows: width, height, createGame, startGame, onUpdate -->

## Variáveis

Uma **variável** é uma caixa com um nome, onde guardas um valor.

```js
let jump = 10;       // a box called jump, with 10 inside
jump = 20;           // now it has 20
```

Usa o nome em vez do número: assim, para mudar o valor, só mudas num sítio.

Para usar uma coisa em várias funções (como o player), cria a variável **fora** das funções, no topo do ficheiro, e dá-lhe o valor dentro de `start()`.

## Desenhar

`Draw` cria o que vês. Dentro de `{ }` dás as **opções**, separadas por vírgulas.

<!-- include: ../reference/draw.md#funções | rows: square, circle, x, position, color -->

```js
let ship = Draw.square({ x: 40, y: 300, size: 24, color: "white" });
let star = Draw.circle({ radius: 6, position: "random", color: "yellow" });
```

## Mexer nas coisas

Tudo o que crias com `Draw` tem propriedades e funções. Escreve o nome da variável, um ponto e a função.

<!-- include: ../reference/objects.md#objetos | rows: x, width, move, getNewPosition, isTouching -->

```js
ship.move(0, -5);        // 5 pixels up
star.getNewPosition();   // the star jumps somewhere else
```

## A tua própria função

Podes dar uma função **tua** a um objeto: escreve o nome da variável, um ponto, o nome da função e `= function`. Faz isto dentro de `start()`, logo a seguir a criares o objeto.

```js
ship.jump = function (height) {   // height: how many pixels to jump
  ship.y = ship.y - height;       // y grows downwards, so going up subtracts
};
```

- O que está entre `( )` são os **detalhes** que a função recebe de cada vez que a usas. Aqui, a altura do salto.
- Lá dentro, `ship.y = ship.y - height` lê-se: "o novo `y` é o `y` de agora menos `height`".
- Para ir para cima, o `y` **diminui**; para baixo, aumenta.

Depois usa-a como qualquer função:

```js
ship.jump(40);     // the ship goes 40 pixels up
```

## Teclas

Está em `Keyboard`. Em vez de uma tecla e uma função, podes dar-lhe várias teclas de uma vez:

<!-- include: ../reference/keyboard.md#funções | rows: onHold -->

```js
Keyboard.onHold({
  a: function () { ship.move(-jump, 0); },
  d: function () { ship.move(jump, 0); }
});
```

Cada tecla tem uma **função**: um bloco de código entre `{ }` que corre quando a tecla está carregada.

<!-- include: ../reference/keyboard.md#nomes-das-teclas -->

## Se...

`if` quer dizer **se**. O código entre `{ }` só corre se o que está entre `( )` for verdade.

```js
if (ship.isTouching(star)) {
  star.getNewPosition();
}
```

## Uma função para cada regra

Cada regra do jogo fica na **sua própria função**, com um nome que diz o que faz. O `run()` só as chama, uma a seguir à outra:

```js
let icebergCollision = function () {   // a rule: touching the iceberg ends the game
  if (ship.isTouching(iceberg)) {
    ship.gameOver();
  }
};

let run = function () {
  icebergCollision();                 // run() only calls the rules
};
```

O `run()` corre **60 vezes por segundo** (por causa do `Game.onUpdate(run)` no fim do ficheiro). Assim, só de ler o `run()` percebes tudo o que o jogo faz.

> [!IMPORTANT]
> Não te esqueças dos `()`: `icebergCollision()` **chama** a função, `icebergCollision` sozinho não faz nada.

## Pontos

Estão em `Game.score`: escreve `Game.score.` antes do nome.

<!-- include: ../reference/game.md#score | rows: set, add -->

Os pontos aparecem sozinhos no canto do ecrã.

<div class="next">

[← Sessão 1](session.md)

</div>
