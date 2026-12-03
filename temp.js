const MENU = "menu";
const RUNNING = "running";
let gameState = MENU;

let buttons = {};
let buttonConfigs = {};

// 1. Centralize asset paths, sprite coordinates, layout, and actions
async function initButtons() {
  const playSheet = await loadImage("assets/imgs/spritesheets/UI Big Play Button.png");

  buttonConfigs = {
    play: {
      x: width / 2,
      y: height / 2,
      scale: 2,
      w: 96,
      h: 32,
      imgs: {
        resting: playSheet.get(0, 32, 96, 32),
        active: playSheet.get(96, 32, 96, 32),
      },
      onClick: () => {
        gameState = RUNNING;
      }
    }
    // Add more buttons here easily!
  };

  // Automatically instantiate all configured buttons
  for (let key in buttonConfigs) {
    buttons[key] = new Button(buttonConfigs[key]);
  }
}

async function setup() {
  createCanvas(windowWidth, windowHeight);
  await initButtons();
}

// 2. Self-contained Button class
class Button {
  constructor(config) {
    this.x = config.x;
    this.y = config.y;
    this.w = config.w * (config.scale || 1);
    this.h = config.h * (config.scale || 1);
    this.imgs = config.imgs;
    this.onClick = config.onClick;
  }

  draw() {
    imageMode(CENTER);
    const isPressed = this.isHovered() && mouseIsPressed;
    const currentImg = isPressed ? this.imgs.active : this.imgs.resting;

    image(currentImg, this.x, this.y, this.w, this.h);
  }

  isHovered() {
    return (
      mouseX > this.x - this.w / 2 &&
      mouseX < this.x + this.w / 2 &&
      mouseY > this.y - this.h / 2 &&
      mouseY < this.y + this.h / 2
    );
  }

  handleClick() {
    if (this.isHovered() && this.onClick) {
      this.onClick();
    }
  }
}

function draw() {
  background("white");

  if (gameState === MENU) {
    buttons.play?.draw(); // Optional chaining prevents errors while async assets load
  }
}

// 3. Clean, unified click handler
function mousePressed() {
  if (gameState === MENU) {
    buttons.play?.handleClick();
  }
}
