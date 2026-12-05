// Type definitions for tumo-jslab: they give editors (VS Code) autocompletion and hints.
// The library itself is plain JavaScript (see tumo-jslab.js).

/** A key name: "up", "down", "left", "right", "space", "enter", "shift", "esc", a letter like "a" or a digit like "1" (small or capital letters). */
type KeyName =
  | "up" | "down" | "left" | "right"
  | "space" | "enter" | "shift" | "esc"
  | (string & {});

/** Several keys at once: { left: function () {...}, right: function () {...} } */
type KeyHandlers = { [key in KeyName]?: () => void };

interface DrawOptions {
  /** Left edge. Default: centred. */
  x?: number;
  /** Top edge. Default: centred. */
  y?: number;
  /** Instead of x and y: "random" (anywhere in the game area) or "center". */
  position?: "random" | "center";
  /** Default 32. */
  width?: number;
  /** Default 32. */
  height?: number;
  /** "blue", "red", "yellow", "white", "dark" (the course colours) or any colour code like "#ff8800". Default "white". */
  color?: string;
  /** Hidden objects are not drawn and don't collide. Default true. */
  visible?: boolean;
  /** Pixels moved on every update. Default 0. */
  speedX?: number;
  /** Pixels moved on every update. Default 0. */
  speedY?: number;
  /** Mirrors the object left <-> right. Default false. */
  flipX?: boolean;
  /** Mirrors the object top <-> bottom. Default false. */
  flipY?: boolean;
  /** Bounces on the edges of the game area (use it with speedX / speedY). Default false. */
  bounce?: boolean;
  /** A name: helps you debug, and Game.getObjects("coin") finds all the objects with it. */
  name?: string;
}

interface SquareOptions extends Omit<DrawOptions, "width" | "height"> {
  /** Side length. Default 32. */
  size?: number;
}

interface CircleOptions extends Omit<DrawOptions, "width" | "height"> {
  /** Default 16. x, y is the top-left corner of the box around the circle. */
  radius?: number;
}

/** 32 x 32 by default. Give only width (or only height) and the other side follows the picture's proportion. */
type ImageOptions = DrawOptions;

interface TextOptions extends Omit<DrawOptions, "width" | "height"> {
  /** Font size. Default 20. */
  size?: number;
  font?: string;
  bold?: boolean;
  /** "center" and "right" use x as the centre / right edge. */
  align?: "left" | "center" | "right";
}

/** Anything created with Draw: square, rectangle, circle, triangle, image or text. */
interface DrawObject {
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
  image: string | HTMLImageElement | null;
  visible: boolean;
  speedX: number;
  speedY: number;
  /** What a colour object looks like. Collisions always use the rectangle around it. Text never collides. */
  shape: "rect" | "circle" | "triangle" | "text";
  /** true = drawn mirrored left <-> right (collisions don't change). */
  flipX: boolean;
  /** true = drawn mirrored top <-> bottom (collisions don't change). */
  flipY: boolean;
  /** The pictures of an animation (Draw.image with a list). Empty if there is no list. */
  frames: string[];
  /** true = bounces on the edges of the game area. */
  bounce: boolean;
  name: string;
  /** Only for Draw.text objects: label.text = "Level 2" */
  text: string;
  /** Only for Draw.text objects: font size. */
  size: number;
  /** true after remove() */
  readonly removed: boolean;
  /** Moves the object: xSpeed pixels right, ySpeed pixels down. */
  move(xSpeed: number, ySpeed: number): DrawObject;
  /** Jumps to a place. */
  setPosition(x: number, y: number): DrawObject;
  setColor(color: string): DrawObject;
  /** A picture (file name, web address or image element). null goes back to the colour. */
  setImage(image: string | HTMLImageElement | null): DrawObject;
  /** Changes the picture every ms milliseconds (500 = half a second), cycling through the list given to Draw.image(). Calling it again keeps the timing. */
  animate(ms: number): DrawObject;
  /** Stops the animation and keeps the picture that is showing. */
  stopAnimation(): DrawObject;
  /** Shows the object. With ms, it hides itself after ms milliseconds (1000 = 1 second): supercoin.show(3000). Calling it again starts the count from zero. */
  show(ms?: number): DrawObject;
  /** Hides the object (and cancels a show(ms) count). */
  hide(): DrawObject;
  /** Jumps to a random place in the game area. */
  getNewPosition(): DrawObject;
  /** With a name: the object with that name it is touching, or null. let coin = player.touching("coin"); */
  touching(name: string): DrawObject | null;
  /** With another object: true if they touch. player.touching(enemy) */
  touching(other: DrawObject): boolean;
  /** true or false: player.isTouching(enemy) or player.isTouching("coin") (anything with that name). */
  isTouching(what: DrawObject | string): boolean;
  /** The object with that name it is touching, or null: let coin = player.getTouching("coin"); */
  getTouching(name: string): DrawObject | null;
  /** Blinks for ms milliseconds (1000 = 1 second). It still touches things while blinking. */
  blink(ms: number): DrawObject;
  /** true while the object is blinking. */
  isBlinking(): boolean;
  /** Deletes the object from the game (Game.getObjects stops listing it). Also take it out of your own arrays. */
  remove(): DrawObject;
}

interface CreateGameOptions {
  /** Default: window width. */
  width?: number;
  /** Default: window height. */
  height?: number;
  /** Default "#000000" (black). */
  background?: string;
  /** Browser tab title. */
  title?: string;
}

declare const Game: {
  /** Starts the game (updates, keys, speeds and delays start working). With a function, calls it first: Game.startGame(start). */
  startGame(setup?: () => void): void;
  /** Size of the game screen. You can change them: Game.width = 800; */
  width: number;
  height: number;
  /** Moves an object to a random place on the screen. */
  randomPosition(obj: DrawObject): void;
  /** Runs the function 60 times per second while the game is running. */
  onUpdate(func: (deltaTime: number) => void): void;
  /** true if the two objects overlap (touching only an edge doesn't count). */
  checkCollision(a: DrawObject, b: DrawObject): boolean;
  /** Give a list as the second argument: you get the first object of the list that touches, or null. */
  checkCollision(a: DrawObject, list: DrawObject[]): DrawObject | null;
  /** true if a and b are closer than distance pixels (centre to centre, across and up/down). Default 80. */
  isObjectNear(a: DrawObject, b: DrawObject, distance?: number): boolean;
  /** true if the game is running (startGame was called and not stopGame). */
  isRunning(): boolean;
  /** A list with all the objects in the game. With a name, only the objects with that name: Game.getObjects("coin"). */
  getObjects(name?: string): DrawObject[];
  /** Background for any game size: "stars", "sky", a colour or a picture ("fundo.png"). It stays after Game.clear(). null takes it away. */
  createBackground(value: "stars" | "sky" | string | null): void;

  delay: {
    /** Runs the function after ms milliseconds of game time (1000 = 1 second). Returns an id. */
    add(ms: number, func: () => void): number;
    cancel(id: number): void;
  };

  /** Makes the game screen. Always call this first. */
  createGame(options?: CreateGameOptions): void;
  /** Pauses the game (the screen stays visible). */
  stopGame(): void;
  /** Removes everything to start over (your key and update functions stay). */
  clear(): void;

  score: {
    set(value: number): void;
    /** Adds to the score (no value adds 1). */
    add(value?: number): void;
    get(): number;
  };

  lives: {
    /** Never below 0. */
    set(value: number): void;
    get(): number;
  };

};

/** Creates everything you see. Objects are drawn automatically, in the order you create them. */
declare const Draw: {
  square(options?: SquareOptions): DrawObject;
  rectangle(options?: DrawOptions): DrawObject;
  circle(options?: CircleOptions): DrawObject;
  /** Points up. */
  triangle(options?: DrawOptions): DrawObject;
  /** A picture: a file name, a web address or an image element. */
  /** A picture, or a list of pictures for an animation: Draw.image(["img/1.png", "img/2.png"], { position: "center" }). */
  image(image: string | HTMLImageElement | string[], options?: ImageOptions): DrawObject;
  /** Text. Change it later with label.text = "...". */
  text(text: string | number, options?: TextOptions): DrawObject;
};

declare const Keyboard: {
  /** Runs again and again WHILE the key is held. Also accepts an object with several keys. */
  onHold(keys: KeyHandlers): void;
  onHold(key: KeyName, func: () => void): void;
  /** Runs ONCE when the key is pressed. */
  onDown(keys: KeyHandlers): void;
  onDown(key: KeyName, func: () => void): void;
  /** Runs ONCE when the key is released. */
  onUp(keys: KeyHandlers): void;
  onUp(key: KeyName, func: () => void): void;
  /** true if the key is held right now. */
  isPressed(key: KeyName): boolean;
};

/** Whole number from min to max, BOTH included. */
declare function randomNum(min: number, max: number): number;
/** Runs the function a number of times: loop(5, function () { ... }). It receives the turn: 0, 1, 2... */
declare function loop(times: number, func: (turn: number) => void): void;
/** Decimal number from min up to (not including) max. */
declare function random(min: number, max: number): number;
/** Big message in the middle of the screen: showMessage("GAME OVER"). "\n" = new line. */
declare function showMessage(text: string): void;
/** Hides the big message. */
declare function hideMessage(): void;

/** true or false at random, like flipping a coin: if (luck()) { ... } */
declare function luck(): boolean;
