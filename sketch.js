// game state variables
const MENU = "menu";
const RUNNING = "running";

const TILE_SIZE = 40;

// map data
let mapData;
let worldMap;


const idToTileType = {
  0: 'g',
  1: 'p',
  2: 'w',

};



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

  worldMap = new Group();

  worldMap.w = TILE_SIZE;
  worldMap.h = TILE_SIZE;

  mapGroup = new Tiles([

  ]);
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

// draw map
function drawMap() {
  // loop through rows
  for (let row = 0; row < mapData.tiles.length; row++) {
    // loop through cols
    for (let col = 0; col < mapData.tiles[row].length; col++) {


      // retrieve tile ID from JSON
      let tile = mapData.tiles[row][col];

      // choose tile colour
      if (tile === 0) {
        fill("green");
      }
      else if (tile === 1) {
        fill("saddlebrown");
      }
      else if (tile === 2) {
        fill("blue");
      }

      // calc tile position and draw
      rect(
        col * mapData.tileSize,
        row * mapData.tileSize,
        mapData.tileSize,
        mapData.tileSize
      );

      // draw grid outline
      noFill();
      stroke(0);
      rect(
        col * mapData.tileSize,
        row * mapData.tileSize,
        mapData.tileSize,
        mapData.tileSize
      );

      noStroke();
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
    drawMap();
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