// game state variables
const MENU = "menu";
const RUNNING = "running";

const TILE_SIZE = 40;

// map data
let mapData;


const idToTileType = {
  0: 'g',
  1: 'p',
  2: 'w',

};

let grassTiles;
let pathTiles;
let waterTiles;
let mapGroup;


const SPRITES = {
  buttons: {
    play: {
      resting: [0, 32, 96, 32],
      active: [96, 32, 96, 32],
    },

    squareOne: {
      resting: [0, 0, 48, 32],
      active: [48, 0, 48, 32],
    },
  },
};

let gameState = MENU;

// button containers
let buttonConfigs = {};

let buttons = {
  [MENU]: [],
  [RUNNING]: [],
};

// palette colour object
let palette = {
  babyBlue: "#bbe0f2",
  paleBlue: "#d1eaf6",
  iceBlue: "#e7f1f6",
  lavenderBlush: "#f9e7f7",
  pastelPink: "#ffdbed",
};

// assets
let font;
let playButtonImg = {};

// load assets
async function loadAssets() {

  mapData = await loadJSON("data/map.json");

  let playButtonSheet = await loadImage(
    "assets/imgs/spritesheets/UI Big Play Button.png"
  );

  let squareButtonSheet = await loadImage(
    "assets/imgs/spritesheets/Square Buttons 26x19.png"
  );

  buttonConfigs = {
    play: {
      x: width / 2,
      y: height / 2,
      scale: 2,
      position: "center",
      enabled: true,

      hitbox: {
        width: 70,
        height: 20,
        offsetX: 0,
        offsetY: 0,
      },

      imgs: {
        resting: getSprite(
          playButtonSheet,
          SPRITES.buttons.play.resting
        ),

        active: getSprite(
          playButtonSheet,
          SPRITES.buttons.play.active
        ),
      },

      onClick: () => {
        gameState = RUNNING;
      },
    },

    squareOne: {
      x: width / 2,
      y: height / 2,
      scale: 2,
      position: "center",
      enabled: true,

      imgs: {
        resting: getSprite(
          squareButtonSheet,
          SPRITES.buttons.squareOne.resting
        ),

        active: getSprite(
          squareButtonSheet,
          SPRITES.buttons.squareOne.active
        ),
      },

      onClick: () => {
        console.log("CLICKED");
      },
    },
  };

  buttons[MENU].push(new Button("play"));
}

// extract sprite from sheet
function getSprite(sheet, spriteData) {
  return sheet.get(...spriteData);
}

// setup
async function setup() {
  createCanvas(windowWidth, windowHeight);

  await loadAssets();

  // tile groups
  grassTiles = new Group();
  pathTiles = new Group();
  waterTiles = new Group();

  // map identifiers
  grassTiles.tile = "g";
  pathTiles.tile = "p";
  waterTiles.tile = "w";

  // tile sizes
  grassTiles.w = TILE_SIZE;
  grassTiles.h = TILE_SIZE;

  pathTiles.w = TILE_SIZE;
  pathTiles.h = TILE_SIZE;

  waterTiles.w = TILE_SIZE;
  waterTiles.h = TILE_SIZE;

  // tile appearance
  grassTiles.color = "green";
  pathTiles.color = "saddlebrown";
  waterTiles.color = "blue";

  // make tiles static
  grassTiles.collider = "static";
  pathTiles.collider = "static";
  waterTiles.collider = "static";

  let tileRows = mapData.tiles.map(row =>row.map(tile => idToTileType[tile]).join(""));

  // make map 
  mapGroup = new Tiles(
    tileRows,
    TILE_SIZE / 2,
    TILE_SIZE / 2,
    TILE_SIZE,
    TILE_SIZE
  );

  
}

// player class
class Player {}

// button class
class Button {
  constructor(type) {
    this.button = buttonConfigs[type];
    let img = this.button.imgs.resting;

    this.sprite = new Sprite(
      this.button.x,
      this.button.y,
      img.width,
      img.height,
      "none"
    );

    this.sprite.image = img;
    this.sprite.scale = this.button.scale ?? 1;
    this.sprite.rotationLock = true;

    this.button.hitbox ??= {
      width: img.width,
      height: img.height,
      offsetX: 0,
      offsetY: 0,
    };

    this.hovered = false;
    this.wasPressed = false;
    this.clickTimer = 0;
    this.clickDuration = 5;
    this.pendingClick = false;
  }

  draw() {
    if (!this.button.enabled) {
      return;
    }
    let hitbox = this.button.hitbox;
    let w = hitbox.width * this.sprite.scale;
    let h = hitbox.height * this.sprite.scale;

    let x = this.sprite.x + hitbox.offsetX * this.sprite.scale;
    let y = this.sprite.y + hitbox.offsetY * this.sprite.scale;

    this.hovered =
      mouseX >= x - w / 2 && mouseX <= x + w / 2 &&
      mouseY >= y - h / 2 && mouseY <= y + h / 2;

    let clicked = this.hovered && mouseIsPressed;

    if (clicked && !this.wasPressed && gameState === MENU) {
      this.clickTimer = this.clickDuration;
      this.pendingClick = true;
    }

    this.sprite.image =
      clicked || this.clickTimer > 0
        ? this.button.imgs.active
        : this.button.imgs.resting;

    if (!clicked && this.clickTimer > 0) {
      this.clickTimer--;
    }

    if (this.pendingClick && this.clickTimer <= 0) {
      this.pendingClick = false;
      this.button.onClick?.();
    }

    this.wasPressed = mouseIsPressed;
  }

  reposition() {
    if (this.button.position === "center") {
      this.sprite.x = width / 2;
      this.sprite.y = height / 2;
    }
  }
}



// tile class
class Tile {
  constructor(row, col, type) {
    this.row = row;
    this.col = col;
    this.type = type;
  }
}

// draw loop
function draw() {
  background("white");

  updateObjects();

  if (gameState === MENU) {
    mainMenu();
  }
  else if (gameState === RUNNING) {
  }
}
// main menu function
function mainMenu() {
  for (let button of buttons[MENU]) {
    button.draw();
  }
}

// update classes
function updateObjects() {
  for (let state in buttons) {
    for (let button of buttons[state]) {
      button.sprite.visible = state === gameState;
    }
  }
  for (let tile of grassTiles) {
    tile.visible = gameState === RUNNING;
  }

  for (let tile of pathTiles) {
    tile.visible = gameState === RUNNING;
  }

  for (let tile of waterTiles) {
    tile.visible = gameState === RUNNING;
  }
}

// resize canvas
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);

  for (let state in buttons) {
    for (let button of buttons[state]) {
      button.reposition();
    }
  }
}