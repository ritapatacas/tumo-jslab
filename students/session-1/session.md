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

<div class="note">

O ecrã é uma grelha de **pixels**. A posição de cada coisa é um par `(x, y)`:

- `x` cresce para a **direita**
- `y` cresce para **baixo**

```js
Draw.square({ x: 40, y: 300, size: 24, color: "white" })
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

Dá ao player a tua [função](guide.md#a-tua-própria-função) `move(xSpeed, ySpeed)`: muda o `x` do player em `xSpeed` e o `y` em `ySpeed`.

Depois preenche as [teclas](guide.md#teclas): cada seta chama `player.move`, na sua direção, com a tua `speed`.

Muda o valor de `speed`. O que acontece?

<div class="note">

Escreve a função em `start()`, logo a seguir a criares o player.

Lá dentro, o novo `x` é o `x` de agora mais `xSpeed`. O mesmo para o `y` com `ySpeed`.

Para a esquerda ou para cima, usa um número **negativo**.

Em cada seta, chama a função, por exemplo para a direita:

```js
player.move(speed, 0)
```

</div>

</div>

### 4. Uma moeda

<div class="step" data-terms="variavel">

Cria uma [moeda](guide.md#desenhar): um círculo amarelo num sítio qualquer do ecrã, numa variável `coin`, ao lado de `player`.

<div class="note">

Declara `coin` no topo, ao lado de `player`, e cria-a em `start()`.

```js
Draw.circle({
  radius: 10,
  color: "yellow",
  position: "random"
})
```

`position: "random"` põe-na num sítio ao acaso.

</div>

</div>

### 5. Apanha a moeda

<div class="step" data-terms="se funcao">

Cria uma função `catchCoin()`: [**se**](guide.md#se) o player tocar na moeda, soma 1 [ponto](guide.md#pontos) e muda a moeda de sítio. Chama-a dentro do `run()` ([uma função para cada regra](guide.md#uma-função-para-cada-regra)).

<div class="note">

Dentro da função:

```js
if (player.isTouching(coin)) {
  // +1 point
  // move the coin
}
```

O `run()` corre 60 vezes por segundo, por isso o `if` é testado sempre. Para mudar a moeda de sítio, usa `getNewPosition()`.

</div>

</div>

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

<div class="term" data-term="se">

**Se** (`if`): o código entre `{ }` só corre se o que está entre `( )` for verdade.

</div>

</div>

<div class="next">

[← JavaScript: do Zero ao Jogo](../game.md)

[Extras →](extras.md)

</div>
