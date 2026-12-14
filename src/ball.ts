import { Vector2 } from './vector2.ts';
import { friction, acceleration } from './constants.ts';

type Style = { color?: string; borderColor?: string; borderWidth?: number };

/**
 * The physic object in our engine is a Ball
 */
export class Ball {
  public radius: number;
  public style: Style;

  public position: Vector2;
  private _velocity: Vector2;
  public acceleration: Vector2;

  private minimapPos = new Vector2(1150, 600);

  constructor(position: Vector2, radius: number, style?: Style) {
    this.position = position;
    this.radius = radius;
    this.style = style;
    this.velocity = new Vector2(0, 0);
    this.acceleration = new Vector2(0, 0);
  }

  /**
   * Update acceleration, velocity and position of the ball in the physics world
   */
  update(deltaTime: number) {
    // Normalize the acceleration vector to limit diagonal movements from moving faster than horizontal and vertical movement
    this.acceleration = this.acceleration.unit().scale(acceleration);
    // Velocity is moved by acceleration as acceleration is velocity over time
    this.velocity = this.velocity.add(this.acceleration.scale(deltaTime));
    // We add a friction to make the ball stop, and not move in constant speed when stop being pressed
    this.velocity = this.velocity.scale(1 - friction);
    this.position = this.position.add(this.velocity.scale(deltaTime));
  }

  /**
   * Draw the ball on the canvas
   * @param ctx The rendering context of the canvas
   */
  draw(ctx: CanvasRenderingContext2D) {
    ctx.beginPath();
    ctx.arc(this.position.x, this.position.y, this.radius, 0, 2 * Math.PI);
    ctx.strokeStyle = this.style?.borderColor ?? 'black';
    ctx.lineWidth = this.style?.borderWidth ?? 1;
    ctx.stroke();
    ctx.fillStyle = this.style?.color ?? 'red';
    ctx.fill();
  }

  drawVectors(ctx: CanvasRenderingContext2D) {
    this.acceleration.unit().draw(ctx, this.minimapPos, 50, 'red');
    this.velocity.unit().draw(ctx, this.minimapPos, 50, 'blue');
    // Draw a mini-map to draw our vectors around it to represent movement (at the bottom right)
    ctx.beginPath();
    ctx.arc(this.minimapPos.x, this.minimapPos.y, 50, 0, Math.PI * 2);
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'red';
    ctx.stroke();
  }

  set velocity(velocity: Vector2) {
    if (velocity.length() < 0.01) {
      // To prevent it from moving indefinitely in small increments of speed
      this._velocity = new Vector2(0, 0);
      return;
    }
    this._velocity = velocity;
  }

  get velocity() {
    return this._velocity;
  }
}
