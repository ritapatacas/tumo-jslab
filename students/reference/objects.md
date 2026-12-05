# Objetos

Tudo o que crias com [`Draw`](draw.md) é um **objeto**: o player, as moedas, o inimigo... Cada objeto tem **variáveis** que podes ler e mudar, e **funções**. Aqui `player` é só um exemplo: usa o nome da **tua** variável.

**Nesta página:**

- [Variáveis](#variáveis)
- [Funções](#funções)

```js
player = {
  x,                      // coordenada horizontal
  y,                      // coordenada vertical
  width,                  // largura
  height,                 // altura
  color,                  // cor
  image,                  // imagem, ou null
  shape,                  // forma
  speedX,                 // quantos pixels anda de cada vez, para os lados
  speedY,                 // quantos pixels anda de cada vez, para cima ou para baixo
  visible,                // visível ou escondido
  flipX,                  // espelhado na horizontal
  flipY,                  // espelhado na vertical
  bounce,                 // ressalta nas bordas
  name,                   // nome
  text,                   // para objetos de texto
  size,                   // se o objeto for texto, o tamanho do texto
  removed,                // true depois de remove()

  move(),                 // move-o
  setPosition(),          // salta para um sítio
  getNewPosition(),       // salta para um sítio ao acaso
  isTouching(),           // true se está a tocar
  getTouching(),          // a coisa em que está a tocar
  setColor(),             // muda a cor
  setImage(),             // muda a imagem
  animate(),              // troca de imagem sozinho
  stopAnimation(),        // pára a animação
  show(),                 // mostra-o
  hide(),                 // esconde-o
  blink(),                // pisca
  isBlinking(),           // true enquanto pisca
  remove()                // apaga-o do jogo
}
```

A maioria das funções devolve o próprio objeto, por isso podes juntá-las: `player.setColor("red").show()`.

## Variáveis

As variáveis do objeto. Escreve o nome do objeto, um ponto e a variável: `player.x`. Para a ler, usa só o nome; para a mudar, usa `=`.

<div class="step topic" data-title="x, y">

- `x`, `y`: Coordenadas: horizontal (`x`) e vertical (`y`)

<div class="note">

```js
player.x = 100;
player.y = player.y + 5;   // 5 pixels down
```

- `x`: a coordenada horizontal. Quantos pixels há desde a borda **esquerda** do ecrã até ao objeto. Para a direita, aumenta
- `y`: a coordenada vertical. Quantos pixels há desde a borda **de cima** do ecrã até ao objeto. Para **baixo**, aumenta

O ponto que contam é o canto de cima à esquerda do objeto (num círculo, o da caixa à volta dele). O canto de cima à esquerda do ecrã é `(0, 0)`.

Não sair do ecrã pela esquerda:

```js
if (player.x < 0) {
  player.x = 0;
}
```

</div>

</div>

<div class="step topic" data-title="width, height">

- `width`, `height`: Tamanho

<div class="note">

```js
player.width = 64;
player.height = 64;
```

- `width`: a largura, em pixels
- `height`: a altura, em pixels

Úteis para saber onde fica o outro lado do objeto: a borda direita do player é `player.x + player.width`.

</div>

</div>

<div class="step topic" data-title="color">

- `color`: Cor

<div class="note">

```js
player.color = "red";
```

Podes usar as cores `"blue"`, `"red"`, `"yellow"`, `"white"`, `"dark"` ou um código de cor como `"#ff8800"`. Procura mais cores em [coolors.co](https://coolors.co).

O mesmo que `player.setColor("red")`. Num objeto com imagem, a cor não se vê.

</div>

</div>

<div class="step topic" data-title="image">

- `image`: A imagem, ou `null`

<div class="note">

```js
player.image = "img/sprites/pacman/3.png";
```

O nome do ficheiro da imagem que o objeto mostra, com aspas. Se não tiver imagem, é `null`.

- **trocar** de imagem: dá-lhe o nome de outro ficheiro
- **tirar** a imagem: `player.image = null`. O objeto volta a mostrar a sua cor
- **perguntar** qual é a imagem de agora, num `if`:

```js
if (player.image === "img/sprites/pacman/3.png") {
  player.image = "img/sprites/pacman/2.png";
}
```

Também funciona num quadrado ou num círculo: passa a mostrar a imagem. O mesmo que `player.setImage(...)`. Há imagens na pasta `img/sprites/`.

</div>

</div>

<div class="step topic" data-title="shape">

- `shape`: `"rect"`, `"circle"`, `"triangle"` ou `"text"`

<div class="note">

A forma do objeto: diz com que função de `Draw` foi criado. Os quadrados, os retângulos e as imagens são `"rect"`.

```js
if (thing.shape === "circle") {
  thing.setColor("yellow");
}
```

Tocar conta sempre com o retângulo à volta do objeto, qualquer que seja a forma.

</div>

</div>

<div class="step topic" data-title="speedX, speedY">

- `speedX`, `speedY`: Quantos pixels anda de cada vez

<div class="note">

```js
enemy.speedX = 3;
enemy.speedY = 2;
```

Com velocidade, o objeto anda **sozinho**, 60 vezes por segundo, sem precisares de o mexer no `run()`.

- `speedX`: para os lados. Negativo vai para a esquerda
- `speedY`: para cima ou para baixo. Negativo vai para cima

Virar ao contrário (por exemplo, ao bater numa parede):

```js
enemy.speedX = -enemy.speedX;
```

</div>

</div>

<div class="step topic" data-title="visible">

- `visible`: Visível ou escondido

<div class="note">

```js
supercoin.visible = false;
```

`true` vê-se, `false` está escondido. Escondido, não toca em nada.

O mesmo que `hide()` e `show()`. Para perguntar:

```js
if (supercoin.visible) {
  // it can be caught
}
```

</div>

</div>

<div class="step topic" data-title="flipX">

- `flipX`: Espelhado: esquerda ↔ direita

<div class="note">

```js
player.flipX = true;
```

Vira a imagem para o outro lado. Bom para o player olhar para onde anda:

```js
player.flipX = true;    // looks left
player.flipX = false;   // looks right
```

Só muda o desenho: tocar nas coisas continua igual.

</div>

</div>

<div class="step topic" data-title="flipY">

- `flipY`: Espelhado: cima ↔ baixo

<div class="note">

```js
spike.flipY = true;
```

Vira o objeto de pernas para o ar. Um triângulo passa a apontar para baixo.

</div>

</div>

<div class="step topic" data-title="bounce">

- `bounce`: Ressalta nas bordas

<div class="note">

```js
enemy.bounce = true;
```

Com `true`, o objeto ressalta quando chega a uma borda do ecrã. Só se nota se tiver velocidade (`speedX` ou `speedY`).

</div>

</div>

<div class="step topic" data-title="name">

- `name`: O nome (para encontrar erros e para `Game.getObjects`)

<div class="note">

```js
coin = Draw.circle({ radius: 10, name: "coin" });
```

Dá-se ao criar. Várias coisas podem ter o mesmo nome, e depois encontras todas de uma vez:

```js
if (player.isTouching("coin")) {
  let coin = player.getTouching("coin");
  coin.getNewPosition();
}
```

Também aparece nas mensagens de erro, para saberes de que objeto se trata.

</div>

</div>

<div class="step topic" data-title="text, size">

- `text`, `size`: Só para texto: as palavras e o tamanho das letras

<div class="note">

```js
label.text = "Nível 2";
label.size = 30;
```

Só existem nos objetos criados com `Draw.text`.

- `text`: as palavras, com aspas
- `size`: o tamanho das letras

Mostrar os pontos (`"" +` transforma o número em texto):

```js
label.text = "" + Game.score.get();
```

</div>

</div>

<div class="step topic" data-title="removed">

- `removed`: `true` depois de `remove()` (só se pode ler)

<div class="note">

```js
if (coin.removed) {
  // this coin is gone
}
```

Diz se o objeto já foi apagado com `remove()`. Não o podes mudar: um objeto apagado não volta.

</div>

</div>

## Funções

### `move(xSpeed, ySpeed)`

<div class="step">

Move-o `xSpeed` pixels para os lados e `ySpeed` para baixo.

```js
player.move(5, 0);
```

<div class="note">

- `xSpeed`: pixels para os lados. Positivo vai para a direita, negativo para a esquerda
- `ySpeed`: pixels para cima ou para baixo. Positivo vai para **baixo**, negativo para **cima**

```js
player.move(0, -5);    // 5 pixels up
player.move(-5, 5);    // left and down at the same time
```

Costuma ir dentro de uma tecla, no `Keyboard.onHold`, com uma variável `speed` em vez do número.

</div>

</div>

### `setPosition(x, y)`

<div class="step">

Salta para um sítio.

```js
player.setPosition(50, 300);
```

<div class="note">

- `x`: pixels a contar da esquerda
- `y`: pixels a contar de cima

O mesmo que mudar `x` e `y` ao mesmo tempo. Bom para pôr o player no início outra vez:

```js
player.setPosition(Game.width / 2, Game.height / 2);
```

</div>

</div>

### `getNewPosition()`

<div class="step">

Salta para um sítio qualquer do ecrã.

```js
coin.getNewPosition();
```

<div class="note">

Não recebe nada entre `( )`. O sítio novo fica sempre dentro do ecrã.

Ótimo para uma moeda depois de ser apanhada:

```js
if (player.isTouching(coin)) {
  Game.score.add(1);
  coin.getNewPosition();
}
```

</div>

</div>

### `isTouching(enemy)`

<div class="step">

`true` se está a tocar em `enemy`. Com um nome, `isTouching("coin")`, é `true` se está a tocar em qualquer coisa com esse `name`.

```js
if (player.isTouching(enemy)) {
  Game.stopGame();
}
```

<div class="note">

Dá `true` ou `false`, por isso usa-se dentro de um **`if`**.

Entre `( )` podes dar:

- um **objeto**: `player.isTouching(enemy)`
- um **nome**, com aspas: `player.isTouching("coin")`, para qualquer coisa criada com `name: "coin"`

Tocar conta sempre com o retângulo à volta do objeto (também nos círculos e nos triângulos). Objetos escondidos nunca tocam em nada.

</div>

</div>

### `getTouching("coin")`

<div class="step">

A coisa com esse `name` em que está a tocar, ou `null`.

```js
let coin = player.getTouching("coin");
```

<div class="note">

Útil quando há várias coisas com o mesmo nome e queres saber **qual** foi:

```js
if (player.isTouching("coin")) {
  let coin = player.getTouching("coin");
  coin.getNewPosition();
}
```

Se não estiver a tocar em nenhuma, dá `null`: por isso pergunta primeiro com `isTouching`.

</div>

</div>

### `setColor(cor)`

<div class="step">

Muda a cor.

```js
player.setColor("yellow");
```

<div class="note">

Podes usar as cores `"blue"`, `"red"`, `"yellow"`, `"white"`, `"dark"` ou até um código de uma cor como `"#ff8800"`. Procura mais cores em [coolors.co](https://coolors.co).

O mesmo que `player.color = "yellow"`. Numa imagem, a cor não se vê.

</div>

</div>

### `setImage(imagem)`

<div class="step">

Muda a imagem (`null` volta à cor).

```js
player.setImage("img/sprites/pacman/3.png");
```

<div class="note">

Dás o nome do ficheiro, com aspas, como em `Draw.image`.

```js
player.setImage(null);   // back to a coloured square
```

Para trocar de imagem sozinho, usa uma [animação](draw.md#animação).

</div>

</div>

### `animate(ms)`

<div class="step">

Troca de imagem a cada `ms` milissegundos, na lista que deste a `Draw.image`.

```js
player.animate(100);
```

<div class="note">

- `ms`: de quantos em quantos milissegundos muda de imagem (1000 = 1 segundo)

Só funciona se criaste a imagem com uma **lista** de ficheiros. Chamá-la várias vezes seguidas não reinicia o tempo, por isso podes pô-la dentro de `Keyboard.onHold`. Vê [Animação](draw.md#animação).

</div>

</div>

### `stopAnimation()`

<div class="step">

Para a animação e fica na imagem que está a aparecer.

```js
player.stopAnimation();
```

<div class="note">

Por exemplo, quando largas a seta:

```js
Keyboard.onUp({ left: function () { player.stopAnimation(); } });
```

</div>

</div>

### `show()`

<div class="step">

Mostra-o. Com tempo, `show(3000)` mostra-o durante 3 segundos e depois esconde-o sozinho.

```js
supercoin.show();
```

<div class="note">

- sem nada: fica visível até o esconderes com `hide()`
- com um tempo em milissegundos: esconde-se sozinho passado esse tempo

Uma moeda especial que só aparece durante uns segundos:

```js
supercoin.show(3000);
```

</div>

</div>

### `hide()`

<div class="step">

Esconde-o (e cancela o tempo do `show`).

```js
supercoin.hide();
```

<div class="note">

Escondido, não toca em nada, mas continua no jogo: volta com `show()`.

Para o apagar de vez, usa `remove()`.

</div>

</div>

### `blink(ms)`

<div class="step">

Pisca durante `ms` milissegundos (continua a tocar nas coisas).

```js
player.blink(1000);
```

<div class="note">

- `ms`: quanto tempo pisca, em milissegundos (1000 = 1 segundo)

Bom para mostrar que o player perdeu uma vida. Para saber se ainda está a piscar, usa `isBlinking()`.

</div>

</div>

### `isBlinking()`

<div class="step">

`true` enquanto está a piscar.

```js
if (player.isBlinking()) {
  // still blinking
}
```

<div class="note">

Dá `true` ou `false`, por isso usa-se dentro de um **`if`**.

Por exemplo, enquanto pisca, não perde outra vida:

```js
if (!player.isBlinking()) {
  if (player.isTouching(enemy)) {
    Game.lives.set(Game.lives.get() - 1);
    player.blink(1000);
  }
}
```

O `!` quer dizer "não": "se **não** está a piscar".

</div>

</div>

### `remove()`

<div class="step">

Apaga-o do jogo (`Game.getObjects` deixa de o dar).

```js
coin.remove();
```

<div class="note">

Depois de `remove()`, `removed` fica `true` e o objeto não volta.

Se só o queres esconder por um tempo, usa `hide()`.

</div>

</div>

<div class="next">

[← Draw](draw.md)

[Keyboard →](keyboard.md)

</div>
