# Documentação

Aqui tens tudo o que o jogo sabe fazer. Consulta quando precisares: não é para decorar.

Quase tudo está arrumado em três entidades: **Game**, **Draw** e **Keyboard**. O que crias com `Draw` são [objetos](objects.md), com as suas próprias variáveis e funções. Para usar uma coisa, escreve o nome da entidade, um ponto e o nome: `Game.startGame()`, `Draw.circle()`... Há também [outras funções](#mais-funções), que se usam sem nada à frente, e o que é da própria linguagem está em [JavaScript](#javascript).

**Nesta página:**

- [JavaScript](#javascript)
- [Game](#game)
- [Draw](#draw)
- [Objetos](#objetos)
- [Keyboard](#keyboard)
- [Mais funções](#mais-funções)
- [Atalhos do editor](#atalhos-do-editor)

## JavaScript

**A própria linguagem**: o que usas em todo o lado, com qualquer entidade.

<div class="step topic" data-title="Variáveis">

- *Variáveis*: caixas com um nome, onde guardas um valor: um número, um texto, `true`/`false`, um objeto ou até uma função. Crias com `let` e mudas o valor com `=`.

<div class="note">

Uma caixa com um nome, onde guardas um valor. Cria-se com `let`.

```js
let speed = 4;
```

- `let` cria a variável. Só se usa **uma vez**, na primeira
- o nome não leva espaços nem acentos: `speed`, `coinSpeed`
- `=` guarda o valor que está à direita

Para mudar o valor depois, já não escreves `let`:

```js
speed = 8;
speed = speed + 1;   // now 9
```

Uma variável pode guardar um número, um texto (com aspas), `true`/`false`, um objeto ou uma função.

</div>

</div>

<div class="step topic" data-title="Funções">

- *Funções*: blocos de código com um nome. Primeiro **declaras** (escreves o que fazem, ainda sem correr); depois **chamas** com `( )`, e aí correm.

<div class="note">

Um bloco de código com um nome. **Declarar** é escrevê-la; **chamar** é fazê-la correr, com `( )`.

```js
let catchCoin = function () {
  Game.score.add(1);
};

catchCoin();
```

- **declarar**: `let nome = function () { ... };`. O código entre `{ }` ainda **não corre**
- **chamar**: `nome();`. Agora corre

Uma função pode receber detalhes entre `( )`, separados por vírgulas:

```js
let jump = function (height) {
  player.y = player.y - height;
};

jump(40);
```

Às vezes dás a função a outra, sem a chamar, para ela a correr depois: `Game.onUpdate(run)`, sem `( )`.

</div>

</div>

<div class="step topic" data-title="Objetos">

- *Objetos*: coisas com variáveis e funções lá dentro, como o `player`. Chegas a elas com um ponto: `player.x`, `player.move(5, 0)`.

<div class="note">

Uma coisa com **variáveis** e **funções** lá dentro. Chegas a elas com um ponto.

```js
player.x = 100;
player.move(5, 0);
```

- `player.x`: a variável `x` do `player`
- `player.move(5, 0)`: a função `move` do `player`

As entidades também são objetos: `Game.score.add(1)` é a função `add` do objeto `score`, que está dentro de `Game`.

Quando crias uma coisa, dás-lhe opções num objeto entre `{ }`:

```js
player = Draw.square({ x: 50, y: 50, color: "blue" });
```

Tudo o que um objeto criado com `Draw` tem está em [Objetos](objects.md).

</div>

</div>

<div class="step topic" data-title="if">

- `if`: "se isto for verdade, faz aquilo". O código entre `{ }` só corre quando o que está entre `( )` dá `true`.

<div class="note">

"**Se** isto for verdade, faz aquilo." O código entre `{ }` só corre se o que está entre `( )` for `true`.

```js
if (player.isTouching(coin)) {
  Game.score.add(1);
}
```

Com `else`, fazes outra coisa quando **não** é verdade:

```js
if (Game.score.get() >= 10) {
  showMessage("YOU WIN!");
} else {
  coin.getNewPosition();
}
```

Para comparar:

- `a < b`: menor
- `a > b`: maior
- `a <= b`, `a >= b`: menor ou igual, maior ou igual
- `a === b`: igual (três `=`)
- `!`: "não", como em `!player.isBlinking()`
- `&&`: "e"; `||`: "ou"

</div>

</div>

<div class="step topic" data-title="console.log()">

- `console.log()`: escreve na Consola o que lhe deres. Serve para veres o valor de uma variável enquanto o jogo corre, e descobrir o que está mal.

<div class="note">

Escreve na **Consola**, por baixo do código. Bom para ver o que se passa no jogo.

```js
console.log(player.x);
```

Podes escrever texto, números, variáveis ou objetos inteiros:

```js
console.log("apanhei uma moeda");
console.log("pontos:", Game.score.get());
console.log(player);
```

Dentro do `run()`, escreve 60 vezes por segundo: põe-no dentro de um `if` para não encher a consola.

</div>

</div>

<div class="step topic" data-title="loop(vezes, função)">

- `loop(vezes, função)`: Repete uma função várias vezes seguidas, tudo de uma vez. Bom para criar muitas coisas iguais, como 5 moedas.

<div class="note">

Repete o que está dentro da função, `vezes` vezes, tudo de seguida. Em vez de escreveres a mesma linha 5 vezes, escreves-a uma vez:

```js
loop(5, function () {
  Draw.circle({ radius: 10, position: "random", color: "yellow", name: "coin" });
});
```

- `vezes`: quantas vezes repetir
- `função`: o que repetir, entre `function () {` e `}`

Isto cria 5 moedas, cada uma num sítio ao acaso. Como têm todas o mesmo `name`, depois encontras qualquer uma com `player.isTouching("coin")` ou todas com `Game.getObjects("coin")`.

Usa-se no `start()`, para criar as coisas uma vez. Dentro do `run()`, que corre 60 vezes por segundo, ias criar moedas sem parar.

A função recebe o número da **volta**: 0, 1, 2... Serve para pôr cada coisa num sítio diferente:

```js
loop(3, function (turn) {
  Draw.square({ x: 50 + turn * 60, y: 50 });
});
```

- volta 0: `x` = 50
- volta 1: `x` = 110
- volta 2: `x` = 170

Fica uma fila de 3 quadrados lado a lado.

</div>

</div>

<div class="step topic" data-title="luck()">

- `luck()`: `true` ou `false` ao acaso, como atirar uma moeda ao ar. Usa-se num `if`, para escolher entre duas coisas.

<div class="note">

`true` ou `false` ao acaso, como atirar uma moeda ao ar.

```js
if (luck()) {
  enemy.speedX = -enemy.speedX;
}
```

Dá `true` ou `false`, por isso usa-se dentro de um **`if`**.

Metade das vezes dá `true`, metade `false`. Bom para escolher entre duas coisas ao acaso: uma direção, uma cor, um sítio...

</div>

</div>

<div class="step topic group" data-title="Game, Draw, Objetos e Keyboard">

## Game

**O jogo em si**: o ecrã, começar e parar, as regras que correm 60 vezes por segundo, os pontos e as vidas.

Em [Game](game.md) encontras:

- o tamanho do ecrã e como criar, começar, parar e recomeçar o jogo
- o fundo (estrelas, céu, uma cor ou uma imagem)
- saber se duas coisas estão perto, e encontrar todas as coisas com o mesmo nome
- os [pontos](game.md#score), as [vidas](game.md#lives) e correr uma função [mais tarde](game.md#delay)

## Draw

**Tudo o que aparece no ecrã**: quadrados, círculos, triângulos, imagens e texto.

Em [Draw](draw.md) encontras:

- as formas que podes criar, e as [opções](draw.md#opções) que lhes dás (posição, cor, tamanho, velocidade...)
- como pôr uma imagem a mexer, com uma [animação](draw.md#animação)

## Objetos

**O que crias com `Draw`**: o player, as moedas, o inimigo... Cada um é um objeto, com as suas variáveis e funções.

Em [Objetos](objects.md) encontras:

- as [variáveis](objects.md#variáveis) que podes ler e mudar (posição, tamanho, cor, velocidade...)
- as [funções](objects.md#funções): mexer-se, saltar para outro sítio, tocar noutras coisas, mudar de cor, piscar, esconder-se...

## Keyboard

**As teclas**: o que acontece quando carregas, seguras ou largas uma tecla.

Em [Keyboard](keyboard.md) encontras:

- as três formas de reagir a uma tecla, e como saber se está carregada agora
- os [nomes das teclas](keyboard.md#nomes-das-teclas)

<div class="note">

**`Game`**: o jogo em si. Cria o ecrã, começa e pára o jogo, corre as regras 60 vezes por segundo, e guarda os pontos e as vidas.

```js
Game.createGame();
Game.startGame(start);
Game.onUpdate(run);
Game.score.add(1);
```

**`Draw`**: tudo o que aparece no ecrã. Cada função cria uma forma e devolve-a como um objeto.

```js
Draw.square({ color: "blue" });
Draw.circle({ position: "random" });
Draw.text("Olá!", { color: "white" });
```

**Objetos**: o que crias com `Draw`. Lês e mudas as suas variáveis, e chamas as suas funções, com um ponto.

```js
ship.x = 100;
ship.color = "red";
ship.isTouching(iceberg)
```

**`Keyboard`**: as teclas. Reage quando carregas, seguras ou largas uma tecla.

```js
Keyboard.onHold({ left: goLeft });
Keyboard.onDown({ enter: restart });
Keyboard.isPressed("space")
```

</div>

</div>

## Mais funções

Usam-se sozinhas, sem nada à frente.

<div class="step topic" data-title="randomNum(min, max)">

- `randomNum(min, max)`: Um número inteiro de `min` a `max` (**os dois incluídos**)

<div class="note">

```js
let x = randomNum(0, Game.width - coin.width);
```

- `min`: o menor número que pode sair
- `max`: o maior número que pode sair

Um dado: `randomNum(1, 6)`.

</div>

</div>

<div class="step topic" data-title="luck()">

- `luck()`: `true` ou `false` ao acaso, como atirar uma moeda ao ar. Usa-se num `if`, para escolher entre duas coisas.

<div class="note">

```js
if (luck()) {
  enemy.speedX = -enemy.speedX;
}
```

Dá `true` ou `false`, por isso usa-se dentro de um **`if`**.

Metade das vezes dá `true`, metade `false`. Bom para escolher entre duas coisas ao acaso: uma direção, uma cor, um sítio...

</div>

</div>

<div class="step topic" data-title="showMessage(texto)">

- `showMessage(texto)`: Mostra uma mensagem grande no meio do ecrã (`\n` = linha nova)

<div class="note">

```js
showMessage("GAME OVER\nCarrega em Enter");
```

- `texto`: as palavras, com aspas. `\n` muda de linha

Costuma ir com `Game.stopGame()`, num final. Fica no ecrã até chamares `hideMessage()` ou `Game.clear()`.

</div>

</div>

<div class="step topic" data-title="hideMessage()">

- `hideMessage()`: Esconde-a

<div class="note">

```js
hideMessage();
```

Põe-na no `start()`, para a mensagem desaparecer quando o jogo recomeça.

</div>

</div>

## Atalhos do editor

No editor online podes usar o teclado para fazer o mais comum. Em Mac, usa **Cmd** no lugar de **Ctrl**.

<div class="keys">

| Atalho | O que faz |
|---|---|
| `Ctrl` + `R` | Corre o jogo |
| `Ctrl` + `Enter` | Corre o jogo |
| `Ctrl` + `S` | Guarda o código (descarrega o `game.js`). Leva-o contigo para a próxima sessão |
| `Ctrl` + `J` | Abre ou fecha a consola |
| `Ctrl` + `O` | Abre um `game.js` que guardaste antes (neste ou noutro computador) |
| `Alt` + `Z` | Liga ou desliga a quebra de linha (também está no menu do botão direito) |

</div>

Os atalhos funcionam mesmo quando clicaste no jogo.

### A consola

Mostra o que escreves com `console.log(...)`, a branco. Os avisos aparecem a amarelo e os erros a vermelho. Arrasta a faixa por cima da barra "Consola" para a fazer maior ou mais pequena.

```js
console.log("olá");
console.log(Game);
```

<div class="next">

[← JavaScript: do Zero ao Jogo](../game.md)

[Game →](game.md)

</div>
