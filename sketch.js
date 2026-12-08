// Project Title
// Your Name
// Date
//
// Extra for Experts:
// - describe what you did to take this project "above and beyond"

// game state variables
const MENU = "menu";
const RUNNING = "running";

const TILE_SIZE = 40;

const SPRITES = {
  playButtonResting: [0, 32, 96, 32], 
  playButtonActive: [96, 32, 96, 32],

  squareButtonOneResting: [0, 0, 48, 32], 
  squareButtonOneActive: [48, 0, 48, 32],
};

let gameState = MENU;

// placeholder for width/height
let canvasWidth = 0;
let canvasHeight = 0;

// button containers
let buttonConfigs = {};
let buttons = {
  [MENU]: [],
  [RUNNING]: [],

};

// pallete colour object
let pallete = {
  babyBlue: "#bbe0f2",
  paleBlue: "#d1eaf6",
  iceBlue: "#e7f1f6",
  lavenderBlush: "#f9e7f7",
  pastelPink: "#ffdbed",
};

let font;
let playButtonImg = {};

// load assets
async function loadAssets() {
  
  let playButtonSheet = await loadImage("assets/imgs/spritesheets/UI Big Play Button.png");
  let squareButtonSheet = await loadImage("assets/imgs/spritesheets/Square Buttons 26x19.png");

  buttonConfigs = {
    // different button configs
    play: {
      x: width / 2,
      y: height / 2,
      w: SPRITES.playButtonResting[2] * 2,
      h: SPRITES.playButtonActive[3] * 2,
      imgs: {
        resting: playButtonSheet.get(...SPRITES.playButtonResting),
        active: playButtonSheet.get(...SPRITES.playButtonActive),
      },
      onClick: () => {
        gameState = RUNNING;
      }
    },

    squareOne: {
      x: width / 2,
      y: height / 2,
      w: SPRITES.squareButtonOneResting[2] * 2,
      h: SPRITES.squareButtonOneActive[3] * 2,
      imgs: {
        resting: squareButtonSheet.get(...SPRITES.squareButtonOneResting),
        active: squareButtonSheet.get(...SPRITES.squareButtonOneActive),
      },
      onClick: () => {
        gameState = RUNNING;
      }
    },

  };
  buttons[MENU].push(new Button ("play"));
}

async function setup() {
  createCanvas(windowWidth, windowHeight);
  await loadAssets();


  worldMap = new Group();
  worldMap.tile = 'g';

  tilesGroup = new Tiles(
    [
      'gggggg',
      'gggggg',
      'gggggg',
      'gggggg',
      'gggggg',
      'gggggg',
      'gggggg',
      'gggggg',
      'gggggg',
      'gggggg'
    ],
    0, 0,
    TILE_SIZE, TILE_SIZE
  );
}

// player class
class Player {
  constructor() {
    this.pos = createVector(width / 2, height / 2);
    this.width = 100;
    this.height = 100;
    this.dim = createVector(this.width, this.height);
    this.facing;
  }
  move() {
  }
  draw () {
  }
}

// button class
class Button {
  constructor(type) {
    this.button = buttonConfigs[type];
  }

  draw() {
    imageMode(CENTER);

    // change img depending on mouse
    let currentImg = this.isHovered() && mouseIsPressed
      ? this.button.imgs.active 
      : this.button.imgs.resting;

    // draw button img
    image(
      currentImg,
      this.button.x,
      this.button.y,
      this.button.w,
      this.button.h
    );

  }

  isHovered() {
    // return t/f if mouse is on the button
    return (
      mouseX > this.button.x - this.button.w / 2 &&
      mouseX < this.button.x + this.button.w / 2 &&
      mouseY > this.button.y - this.button.h / 2 &&
      mouseY < this.button.y + this.button.h / 2
    );
  }

  // check for a click
  checkClick() {
    if (this.isHovered() && this.button.onClick) {
      this.button.onClick();
    }
  }

}

class Tile {
  constructor(row, col, type) {
    this.row = row;
    this.col = col;
  }
}

// draw loop
function draw() {
  background('white');

  // update all class functions
  updateObjects();

  // run menu functions
  if (gameState === MENU) {
    mainMenu();
  }
}

// execute a button's click function on click
function mouseReleased() {
  for (let button of buttons[gameState]) {
    button.checkClick();
  }
}

// main menu function
function mainMenu() {
  for (let button of buttons[gameState]) {
    button.draw();
  }
}

// update classes
function updateObjects() {
}

