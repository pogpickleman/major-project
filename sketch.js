// Project Title
// Your Name
// Date
//
// Extra for Experts:
// - describe what you did to take this project "above and beyond"

// game state variables
const MENU = "menu";
const RUNNING = "running";

let gameState = MENU;

// placeholder for width/height
let canvasWidth = 0;
let canvasHeight = 0;

// button containers
let buttonTypes = {};
let buttons = {};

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
  playButtonImg.resting = playButtonSheet.get(0, 32, 96, 32);
  playButtonImg.active = playButtonSheet.get(96, 32, 96, 32);

  
}

async function setup() {
  createCanvas(windowWidth, windowHeight);
  await loadAssets();

  buttonTypes = {
    playButton: {
      x: width/2,
      y: height/2,
      width: 96 * 2,
      height: 32 * 2,
      imgs: playButtonImg,
    },
  };

  buttons.play = new Button("playButton");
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
    this.button = buttonTypes[type];
  }

  drawButton() {
    imageMode(CENTER);
    let currentImg = this.button.imgs.resting;

    // switch img if clicked
    if (this.detectMouse() && mouseIsPressed) {
      currentImg = this.button.imgs.active;
    }

    // draw button img
    image(
      currentImg,
      this.button.x,
      this.button.y,
      this.button.width,
      this.button.height
    );

  }

  detectMouse() {
    // return t/f if mouse is on the button
    if (
      mouseX > this.button.x - this.button.width / 2 &&
      mouseX < this.button.x + this.button.width / 2 &&
      mouseY > this.button.y - this.button.height / 2 &&
      mouseY < this.button.y + this.button.height / 2
    ) {
      return true;
    }
    return false;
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

// main menu function
function mainMenu() {

  buttons.play.drawButton();

}

//
function mousePressed() {
  if (buttons.play.detectMouse()) {
  }
}


// update classes
function updateObjects() {

}

