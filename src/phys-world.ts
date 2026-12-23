import type { Ball } from './ball.ts';
import {
  isColliding,
  resolveCollision,
  resolvePenetration,
} from './collision.ts';

export class PhysWorld {
  public readonly balls: Ball[];
  private player?: Ball;

  constructor(balls: Ball[], player?: Ball) {
    this.balls = balls;
    this.player = player;
  }

  addBody(ball: Ball) {
    this.balls.push(ball);
  }

  /**
   * Advances the entire physics simulation by one time step.
   * @param dt is the time elapsed between two simulation updates (in s)
   */
  step(dt: number) {
    // Update all objects
    for (const ball of this.balls) {
      ball.update(dt);
    }
    this.handleCollision();
  }

  /**
   * Draw the bodies in the physics engine
   * @param ctx The canvas render context
   */
  draw(ctx: CanvasRenderingContext2D) {
    // ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    for (const ball of this.balls) {
      ball.draw(ctx);
    }
  }

  private handleCollision() {
    for (let i = 0; i < this.balls.length; i++) {
      const ball = this.balls[i];
      for (let j = i + 1; j < this.balls.length; j++) {
        if (isColliding(ball, this.balls[j])) {
          resolvePenetration(ball, this.balls[j]);
          resolveCollision(ball, this.balls[j]);
        }
      }
    }
  }
}
