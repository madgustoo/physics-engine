import { Ball } from './ball.ts';
import { Vector2 } from './vector2.ts';

const canvas: HTMLCanvasElement = document.getElementById('canvas');
const ctx: CanvasRenderingContext2D = canvas.getContext('2d');

const velocityText = document.querySelector<HTMLElement>('#velocity');
const accelerationText = document.querySelector<HTMLElement>('#acceleration');

let UP = false;
let DOWN = false;
let RIGHT = false;
let LEFT = false;

const balls: Ball[] = [];

const friction = 0.1;
const acceleration = 1;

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

const move = (ball: Ball) => {
  if (UP) {
    ball.acceleration.y = -acceleration;
  }
  if (DOWN) {
    ball.acceleration.y = acceleration;
  }
  if (LEFT) {
    ball.acceleration.x = -acceleration;
  }
  if (RIGHT) {
    ball.acceleration.x = acceleration;
  }

  // When stop being pressed, the acceleration component will be 0, but the velocity will keep going
  // Meaning the ball will move in constant speed, not stop
  if (!UP && !DOWN) {
    ball.acceleration.y = 0;
  }
  if (!LEFT && !RIGHT) {
    ball.acceleration.x = 0;
  }

  // Normalize the acceleration vector to limit diagonal movements from moving faster than horizontal and vertical movement
  ball.acceleration = ball.acceleration.normalize().scale(acceleration);

  // Update velocity
  // Velocity is moved by acceleration as acceleration is velocity over time
  // It's ramped up by 1 until it reaches max velocity
  // ball.velocity.x += ball.acceleration.x;
  // ball.velocity.y += ball.acceleration.y;
  ball.velocity = ball.velocity.add(ball.acceleration);

  // We add a friction to make the ball stop, and not move in constant speed when stop being pressed
  // ball.velocity.x *= 1 - friction;
  // ball.velocity.y *= 1 - friction;
  ball.velocity = ball.velocity.scale(1 - friction);

  // Update position, before this, we updated the balls position directly e.g. ball.x += 1
  // ball.position.x += ball.velocity.x;
  // ball.position.y += ball.velocity.y;
  ball.position = ball.position.add(ball.velocity);
};

const ball = new Ball(new Vector2(100, 100), 24);
const ball2 = new Ball(new Vector2(150, 150), 40);
const ball3 = new Ball(new Vector2(200, 200), 40);
ball.player = true;

balls.push(ball);
balls.push(ball2);
balls.push(ball3);

const mainLoop = () => {
  ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
  balls.forEach((ball, index) => {
    ball.draw(ctx);
    if (ball.player) {
      move(ball);
      velocityText.innerText = ball.velocity.length().toString();
      accelerationText.innerHTML = Math.round(
        ball.acceleration.length(),
      ).toString();
      for (let i = 0; i < balls.length; i++) {
        // Check every pair of balls once
        if (i === index) {
          // Don't compare to itself
          continue;
        }
        if (collisionDetection(ball, balls[i])) {
          penetrationResolution(ball, balls[i]);
          // collisionResolution(ball, balls[i]);
        }
      }
      ball.drawVectors(ctx);
    }
  });
  requestAnimationFrame(mainLoop);
};

requestAnimationFrame(mainLoop);

// TODO move all to physics engine class

const dot = (vector1: Vector2, vector2: Vector2) => {
  return vector1.x * vector2.x + vector1.y * vector2.y;
};

const collisionDetection = (ball1: Ball, ball2: Ball) => {
  return (
    ball1.radius + ball2.radius > ball2.position.sub(ball1.position).length()
  );
};

const penetrationResolution = (ball1: Ball, ball2: Ball) => {
  // Distance is calculated from the ball's central points
  const distance = ball2.position.sub(ball1.position);
  const depth = ball1.radius + ball2.radius - distance.length();
  const penetrationResolution = distance.normalize().scale(depth / 2);
  ball1.position = ball1.position.add(penetrationResolution.scale(-1));
  ball2.position = ball2.position.add(penetrationResolution);
};

const collisionResolution = (ball1: Ball, ball2: Ball) => {
  ball2.velocity = new Vector2(10, 0);
};
