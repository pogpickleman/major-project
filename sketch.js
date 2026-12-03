// Project Title
// Your Name
// Date
//
// Extra for Experts:
// - describe what you did to take this project "above and beyond"

// game state variables
const MENU = "menu";
const RUNNING = "running";

const SPRITES = {
  playButtonRestingImg: [0, 32, 96, 32], 
  playButtonActiveImg: [96, 32, 96, 32],
};

let gameState = MENU;

// placeholder for width/height
let canvasWidth = 0;
let canvasHeight = 0;

// button containers
let buttonConfigs = {};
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

  buttonConfigs = {
    // different button configs
    play: {
      x: width / 2,
      y: height / 2,
      w: SPRITES.playButtonRestingImg[2] * 2,
      h: SPRITES.playButtonActiveImg[3] * 2,
      imgs: {
        resting: playButtonSheet.get(...SPRITES.playButtonRestingImg),
        active: playButtonSheet.get(...SPRITES.playButtonActiveImg),
      },
      onClick: () => {

      }
    }



  };


}






async function setup() {
  createCanvas(windowWidth, windowHeight);
  await loadAssets();

  buttons.play = new Button("play");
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
      this.button.w,
      this.button.h
    );

  }

  detectMouse() {
    // return t/f if mouse is on the button
    if (
      mouseX > this.button.x - this.button.w / 2 &&
      mouseX < this.button.x + this.button.w / 2 &&
      mouseY > this.button.y - this.button.h / 2 &&
      mouseY < this.button.y + this.button.h / 2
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
    buttons.play.button.onClick();

  }
}


// update classes
function updateObjects() {

}

