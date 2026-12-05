# Sessão 1 — Comandar

<div class="pair" data-default data-title="Hoje">

![Sessão 1: o que o jogo vai ter e o que vais aprender](../../img/guides/diagram_session-1.svg)

<div class="note">

No fim de hoje vais ter um jogo em que:

- [ ] **moves o player** com as setas
- [ ] **apanhas moedas**
- [ ] **sistema de pontos**

Vais também aprender:

- [ ] o que é uma **variável**
- [ ] o que é um **objeto**
- [ ] como **dar ordens** ao jogo (funções)
- [ ] como dizer "**se** isto acontecer, faz aquilo"

</div>

</div>

<div class="pair" data-title="Como trabalhar">

**Já percebeste como vais trabalhar?**

<div class="note">

Abre o [editor](../../editor/index.html), muda o código e carrega em **▶ Correr** (ou `Ctrl` + `R`).

Se algo correr mal, aparece uma barra **vermelha** por baixo do jogo com a mensagem e a linha.

O [guia](guide.md) tem tudo o que precisas hoje.

</div>

</div>

## Passos

### 1. Conhece o ecrã

<div class="step" data-terms="coordenadas">

O canto de cima à esquerda é `(0, 0)`. Para a direita, o `x` aumenta. Para **baixo**, o `y` aumenta.

Muda a [cor e o tamanho](guide.md#desenhar) do player. Depois põe-no num canto, com `x` e `y`.

Experimenta outras zonas do jogo: em cima ao meio, em baixo à direita... Ou deixa o jogo escolher, com `position: "random"`: corre outra vez e o player aparece noutro sítio.

<div class="note">

O ecrã é uma grelha de **pixels**. A posição de cada coisa é um par `(x, y)`:

- `x` cresce para a **direita**
- `y` cresce para **baixo**

```js
Draw.square({ x: 40, y: 300, size: 24, color: "white" })
```

Em vez de `x` e `y`, podes usar `position`:

```js
Draw.square({ position: "random", color: "white" })   // anywhere in the game
Draw.square({ position: "center", color: "white" })   // in the middle
```

</div>

</div>

### 2. Uma variável para a velocidade

<div class="step" data-terms="variavel">

Cria uma [variável](guide.md#variáveis) `speed` com o número de pixels que o player anda de cada vez.

<div class="note">

Cria-a no **topo** do ficheiro, fora das funções. Depois usa o nome em vez do número: para mudar a velocidade, só mudas num sítio.

```js
let speed = 4;
```

</div>

</div>

### 3. Mexe o player

<div class="step" data-terms="funcao variavel">

Antes de escrever código, pensa (vamos fazê-lo juntos): o que tem de acontecer para o player se mexer? O que muda quando ele vai para a **direita**? E para a **esquerda**, para **cima** e para **baixo**?

Escreve uma [função](guide.md#a-tua-própria-função) para que o player saiba mover-se! `player.move()`

A função recebe `xSpeed` e `ySpeed`: muda o `x` do player em `xSpeed` e o `y` em `ySpeed`.

Depois preenche as [teclas](guide.md#teclas): cada seta chama `player.move`, na sua direção, com a tua `speed`.

Muda o valor de `speed`. O que acontece?

**Na documentação:** [funções](../reference/documentation.md#javascript) · [`x` e `y` dos objetos](../reference/objects.md#variáveis) · [`Keyboard.onHold`](../reference/keyboard.md#onhold-tecla-função-)

<div class="note">

Escreve a função em `start()`, logo a seguir a criares o player.

Lá dentro, o novo `x` é o `x` de agora mais `xSpeed`. O mesmo para o `y` com `ySpeed`.

Para a esquerda ou para cima, usa um número **negativo**.

Em cada seta, chama a função com quanto o player anda em `x` e em `y`:

```js
player.move(x, y)
```

</div>

</div>

### 4. Uma moeda

<div class="step" data-terms="objeto variavel">

Cria uma [moeda](guide.md#desenhar): um círculo amarelo num sítio qualquer do ecrã.

A moeda é um **objeto** do jogo, como o player. Cria-se com uma função do `Draw`, o `Draw.circle()`, e quando a crias passas-lhe algumas **propriedades** entre `{ }`: o tamanho, a cor, a posição... Guarda-a numa variável `coin`, ao lado de `player`, para depois lhe poderes mexer.

**Na documentação:** [`Draw.circle`](../reference/draw.md#circleopções) · [as opções do `Draw`](../reference/draw.md#opções) · [objetos](../reference/objects.md)

<div class="note">

Declara `coin` no topo, ao lado de `player`, e cria-a em `start()`.

Cada propriedade é um **nome**, dois pontos e o seu **valor**, separadas por vírgulas:

```js
Draw.circle({
  radius: 10,
  color: "yellow",
  position: "random"
})
```

`position: "random"` põe-na num sítio ao acaso.

Com o `Draw` também podes criar outras formas:

- `Draw.square()`: um quadrado
- `Draw.rectangle()`: um retângulo
- `Draw.circle()`: um círculo
- `Draw.triangle()`: um triângulo
- `Draw.image()`: uma imagem
- `Draw.text()`: um texto

Vê as opções de cada uma em [Draw](../reference/draw.md).

</div>

</div>

### 5. Apanha a moeda

<div class="step" data-terms="se funcao">

Um [**`if`**](guide.md#se) (**se**) faz sempre uma **pergunta de sim ou não**. Se a resposta for **sim** (`true`), corre o código entre `{ }`. Se for **não** (`false`), salta-o.

> O player está a tocar na moeda? **Sim** → soma um ponto. **Não** → não faz nada.

Cria uma função `catchCoin()`: [**se**](guide.md#se) o player tocar na moeda, soma 1 [ponto](guide.md#pontos) e muda a moeda de sítio. Chama-a dentro do `run()` ([uma função para cada regra](guide.md#uma-função-para-cada-regra)).

**Na documentação:** [`if`](../reference/documentation.md#javascript) · [`isTouching`](../reference/objects.md#istouchingenemy) · [`Game.score.add`](../reference/game.md#addn) · [`getNewPosition`](../reference/objects.md#getnewposition)

<div class="note">

Entre `( )` vai a pergunta, que responde `true` (sim) ou `false` (não). Entre `{ }` vai o que acontece quando a resposta é sim. Por exemplo, com um barco e um iceberg:

```js
if (ship.isTouching(iceberg)) {   // did the ship touch the iceberg?
  Game.stopGame();                // yes: the game stops
}
```

Agora faz o mesmo com o player e a moeda.

O `run()` corre 60 vezes por segundo, por isso a pergunta é feita sempre, 60 vezes por segundo. Para mudar a moeda de sítio, usa `getNewPosition()`.

</div>

</div>

## Os conceitos essenciais

### Variáveis

Uma **caixa com um nome**, onde podemos guardar o que quisermos: números, texto, objetos e até funções. Cria-se uma vez com `let`; depois muda-se com `=`.

```js
let temperature = 4;    // a box called temperature, with 4 inside
temperature = -2;       // now it has -2
```

### Objetos

Um objeto também fica guardado numa variável, e lá dentro pode guardar **inúmeras variáveis**, as suas **propriedades**. É como um **baú do Minecraft**: uma caixa só, cheia de coisas, cada uma no seu sítio.

```js
iceberg = Draw.triangle({ color: "white" });
iceberg.color = "lightblue";   // take one thing out of the chest and change it
```

### Funções

As funções também as guardamos em variáveis. Há dois momentos diferentes:

- **Declarar**: escrever o que a função faz e dar-lhe um nome. Ainda **não corre**: é como escrever uma receita.
- **Chamar**: pô-la a correr, com `( )`. É cozinhar a receita, e podes fazê-lo as vezes que quiseres.

```js
let hello = function () {    // declare
  console.log("Olá!");
};

hello();                      // call
```

### Condições (`if`)

Com um `if` controlamos a forma como o código corre: o que queremos que aconteça **depois** de algo ter acontecido. É sempre uma pergunta de **sim ou não**.

```js
if (ship.isTouching(iceberg)) {   // did the ship touch the iceberg?
  Game.stopGame();                // yes: the game stops
}
```

## Estás preso?

| Problema | Solução |
|---|---|
| Barra vermelha por baixo do jogo | Lê a mensagem. Diz-te a linha |
| As setas não fazem nada | Clica uma vez no jogo |
| O player sobe quando devia descer | Ir para **baixo** faz o `y` aumentar |
| A moeda não faz nada quando lhe tocas | Chamaste `catchCoin()` dentro do `run()`? |
| `speed is not defined` | Criaste a variável `speed` antes de a usar? |
| `Cannot access 'start' before initialization` | Usaste o `start` antes do `let start = function...`? As funções vêm em cima, o `Game.startGame(start)` no fim |

<div class="glossary">

### O que é...?

<div class="term" data-term="coordenadas">

**Coordenadas**: a posição de uma coisa no ecrã, `x` (para os lados) e `y` (para baixo). O canto de cima à esquerda é `(0, 0)`.

</div>

<div class="term" data-term="variavel">

**Variável**: uma caixa com um nome, onde guardas um valor. Pode guardar diferentes tipos de valor: números (`4`), texto (`"olá"`), funções, objetos e até `true` ou `false` (os **booleanos**!).

</div>

<div class="term" data-term="funcao">

**Função**: um bloco de código com um nome.

</div>

<div class="term" data-term="objeto">

**Objeto**: uma coisa do jogo, como o `player` ou a `coin`. Cria-se com uma função do `Draw` e tem **propriedades** (`x`, `y`, `color`...) que podes ler e mudar com um ponto: `coin.color`.

</div>

<div class="term" data-term="se">

**Se** (`if`): uma pergunta de **sim ou não**, entre `( )`. Se a resposta for sim (`true`), o código entre `{ }` corre; se for não (`false`), não corre.

</div>

</div>

<div class="next">

[← JavaScript: do Zero ao Jogo](../game.md)

[Extras →](extras.md)

</div>
