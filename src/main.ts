import { Ball } from './ball.ts';
import { Vector2 } from './vector2.ts';
import { acceleration } from './constants.ts';
import { PhysWorld } from './phys-world.ts';

const canvas: HTMLCanvasElement = document.getElementById('canvas');
const ctx: CanvasRenderingContext2D = canvas.getContext('2d');

const velocityText = document.querySelector<HTMLElement>('#velocity');
const accelerationText = document.querySelector<HTMLElement>('#acceleration');

let UP = false;
let DOWN = false;
let RIGHT = false;
let LEFT = false;

canvas.addEventListener('keydown', (e) => {
  switch (e.key) {
    case 'ArrowUp':
      UP = true;
      break;
    case 'ArrowDown':
      DOWN = true;
      break;
    case 'ArrowLeft':
      LEFT = true;
      break;
    case 'ArrowRight':
      RIGHT = true;
      break;
  }
});

canvas.addEventListener('keyup', (e) => {
  switch (e.key) {
    case 'ArrowUp':
      UP = false;
      break;
    case 'ArrowDown':
      DOWN = false;
      break;
    case 'ArrowLeft':
      LEFT = false;
      break;
    case 'ArrowRight':
      RIGHT = false;
      break;
  }
});

const move = (player: Ball) => {
  if (UP) {
    player.acceleration.y = -acceleration;
  }
  if (DOWN) {
    player.acceleration.y = acceleration;
  }
  if (LEFT) {
    player.acceleration.x = -acceleration;
  }
  if (RIGHT) {
    player.acceleration.x = acceleration;
  }

  // When stop being pressed, the acceleration component will be 0, but the velocity will keep going
  // Meaning the ball will move in constant speed, not stop
  if (!UP && !DOWN) {
    player.acceleration.y = 0;
  }
  if (!LEFT && !RIGHT) {
    player.acceleration.x = 0;
  }
};

const player = new Ball(new Vector2(100, 100), 24);
const other = new Ball(new Vector2(150, 150), 40);

// Our physics world where balls will be submitted to the world's physics rules
const world = new PhysWorld([player, other], player);

const mainLoop = () => {
  move(player);

  // Move physics simulation by one step
  world.step(1);

  // Move to render UI class?
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  world.draw(ctx);
  player.drawVectors(ctx);

  velocityText.innerText = player.velocity.length().toString();
  accelerationText.innerHTML = Math.round(
    player.acceleration.length(),
  ).toString();

  requestAnimationFrame(mainLoop);
};

requestAnimationFrame(mainLoop);
