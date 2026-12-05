# JavaScript: do Zero ao Jogo

Em três sessões vais construir um jogo teu, de raiz. Não precisas de saber nada de programação: vamos aprender tudo pelo caminho.




## O que vais fazer

O jogo pode ser personalizado à tua maneira, mas não vai fugir muito desta estrutura:

<p align="center"><img src="../img/guides/diagram-game.svg" alt="Sessão 1: o que o jogo vai ter e o que vais aprender" width="500"></p>


Para chegarmos ao nosso objetivo final temos apenas três sessões, em cada uma vais:

> **COMANDAR   >   COMPLICAR   >   COMPLETAR**




## Como trabalhar

1. Abre o [editor](../editor/index.html). O código do ponto de partida já lá está.
2. Depois de cada alteração, carrega em **▶ Correr** (ou `Ctrl` + `R`). O jogo recomeça com o teu código.
3. Se algo correr mal, aparece uma barra **vermelha** por baixo do jogo com a mensagem e a linha onde está o problema. Para ver o que o teu código escreve com `console.log`, abre a **Consola**, a barra por baixo do código.
4. O código fica guardado neste browser. Carrega em **Guardar** para o guardares também no teu computador: no Chrome e no Edge, escolhes uma pasta uma vez e, a partir daí, o editor também guarda sozinho lá de 10 em 10 minutos. Na próxima sessão podes estar noutro computador: no fim de cada sessão, põe o teu `game.js` no **Google Drive** ou no **Classroom**, e na sessão seguinte descarrega-o e abre-o no editor com **Abrir**.


## Editores alternativos

### 1. StackBlitz

Um editor que corre todo no browser: não precisas de instalar nada. O código fica à esquerda e o jogo à direita.

1. **Abre o jogo no [StackBlitz](https://stackblitz.com/github/ritapatacas/tumo-jslab-start?startScript=dev&file=game.js)**. Espera um pouco: o jogo arranca sozinho, com o `game.js` aberto.
2. **Vê o jogo:** depois de cada alteração, **grava** (`Ctrl` + `S`) e o jogo recomeça.
3. **Guarda o teu jogo:** entra com a tua conta (podes usar a do GitHub) e carrega em **Fork**, em cima à esquerda. Fica uma cópia tua, que podes voltar a abrir noutro dia.

> Se ficar parado em "Cloning repo from GitHub", recarrega a página.


### 2. Codespaces

Este é um editor do **GitHub?** - um site onde se guarda código. Cada projeto é um **repositório**: uma pasta online, com o histórico de todas as alterações. 

O Codespaces liga-se ao teu repositório.

1. Abre o template no [GitHub](https://github.com/ritapatacas/tumo-jslab-start) e **cria o teu repositório** (só uma vez): carrega no botão verde **Use this template** → **Create a new repository**, dá-lhe o nome `melhor-jogo-de-sempre` e carrega em **Create repository**.
2. **Abre-o no Codespaces:** no teu repositório, carrega em **Code** → **Codespaces** → **Create codespace on main**. Espera um pouco: abre-se o VS Code, com o `game.js` aberto.
3. **Vê o jogo:** na lista de ficheiros, à esquerda, clica com o botão direito em `index.html` e escolhe **Show Preview**. O jogo abre num separador novo do browser. Depois de cada alteração, **grava** (`Ctrl` + `S`) e o jogo recomeça nesse separador.
4. **Guarda no GitHub:** carrega no ícone **Source Control** (o terceiro, à esquerda) e depois em **Commit**.


> Na próxima sessão, em qualquer computador, entra em <https://github.com/codespaces> e abre o codespace do teu repositório.

## O código de início

Já tens um jogo com um quadrado azul no meio do ecrã. O código vai por esta ordem. Variáveis, objetos e funções estão explicados com mais pormenor em [JavaScript](reference/documentation.md#javascript), na documentação.

> [!NOTE]
> Ignora a primeira linha do ficheiro, `/// <reference ...>`: só ajuda o editor a sugerir funções.

### Criar o jogo

<div class="pair" data-terms="funcao">

Cria o ecrã onde o jogo aparece.

```js
Game.createGame();
```

<div class="note">

`Game` é a **caixa de ferramentas** do jogo: é aqui que vais encontrar o que precisas para a lógica do jogo (pontos, começar, regras...). Para usar uma, escreve `Game.` e o nome.

`createGame()` cria o **ecrã** onde tudo aparece.

</div>

</div>

### 1. Variáveis

<div class="pair" data-terms="variavel">

Uma caixa, ainda vazia, onde vamos guardar o player.

```js
let player;
```

<div class="note">

Uma **caixa** para o player. Está vazia: o `start()` enche-a.

Para dar um valor a uma variável, usa `=`. O `let` só se escreve da primeira vez:

```js
let speed = 4;        // a box called speed, with 4 inside
speed = 8;            // now it has 8
```

Para **aumentar** ou **diminuir** o valor, usa o valor de agora:

```js
speed = speed + 1;    // one more: 9
speed = speed - 2;    // two less: 7
```

</div>

</div>

### 2. Objetos

<div class="pair" data-terms="objeto">

Cria o player: um quadrado azul, no meio do ecrã.

```js
Draw.square({
  position: "center",
  color: "blue"
})
```

<div class="note">

Um **quadrado** azul, no centro. É assim que se cria o `player`: cada linha entre `{ }` é um detalhe do objeto.

Um objeto guarda várias coisas lá dentro, as **propriedades**. Chegas a elas com um **ponto** (`.`):

```js
player.x            // the player's x
player.color = "red";
```

As propriedades são como **variáveis**: guardam um valor. E como uma variável pode guardar uma função, algumas propriedades **são funções**. Essas corres com `( )`:

```js
player.getNewPosition();
```

</div>

</div>

### 3. Funções

<div class="pair" data-terms="funcao objeto">

O `start()` cria as coisas do jogo, no início.

```js
let start = function () {
  player = Draw.square({
    position: "center",
    color: "blue"
  });
};
```

<div class="note">

**`start()`** cria as tuas coisas, no início.

**Declarar** uma função é escrevê-la e dar-lhe um nome. Ainda **não corre**: só dizes o que ela faz.

</div>

</div>

<div class="pair" data-terms="funcao">

O `run()` tem as regras do jogo e corre 60 vezes por segundo.

```js
let run = function () {
  // rules go here
};
```

<div class="note">

**`run()`** corre **60 vezes por segundo**. É aqui que ficam as regras. Está vazio.

</div>

</div>

### 4. Correr funções

<div class="pair" data-terms="funcao">

As teclas: enquanto uma seta está carregada, corre a sua função.

```js
Keyboard.onHold({
  left: function () {
  },
  right: function () {
  }
});
```

<div class="note">

Enquanto uma tecla está carregada, corre a sua função. Estão vazias: **a tua primeira missão** é pôr o quadrado a mexer.

</div>

</div>

<div class="pair" data-terms="funcao">

Põe o jogo a correr: o `start()` uma vez e o `run()` sem parar.

```js
Game.startGame(start);
Game.onUpdate(run);
```

<div class="note">

**Chamar** uma função é fazê-la **correr**. Sem estas duas linhas, **nada acontece**.

</div>

</div>


<div class="glossary">

### O que é...?

<div class="term" data-term="variavel">

**Variável**: uma caixa com um nome, onde guardas um valor. Pode guardar diferentes tipos de valor: números (`4`), texto (`"olá"`), funções, objetos e até `true` ou `false` (os **booleanos**!).

</div>

<div class="term" data-term="funcao">

**Função**: um bloco de código com um nome.

</div>

<div class="term" data-term="objeto">

**Objeto**: uma coisa do jogo (como o `player`). Tem campos que podes ler e mudar, como `x`, `y` e `color`. Ao criá-lo, dás-lhe os valores iniciais com **opções**, entre `{ }` e separadas por vírgulas: `color: "blue"`.

</div>

</div>


<div class="next right">

[Sessão 1 →](session-1/session.md)

</div>
