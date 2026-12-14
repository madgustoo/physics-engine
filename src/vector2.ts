/**
 * An immutable vector class. Re-assigning is important to preserve the vector changes.
 */
export class Vector2 {
  public x: number;
  public y: number;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }

  add(other: Vector2): Vector2 {
    return new Vector2(this.x + other.x, this.y + other.y);
  }

  sub(other: Vector2): Vector2 {
    return new Vector2(this.x - other.x, this.y - other.y);
  }

  scale(scale: number): Vector2 {
    return new Vector2(this.x * scale, this.y * scale);
  }

  length(): number {
    return Math.sqrt(this.x ** 2 + this.y ** 2);
  }

  normal() {
    // The normal vector is the perpendicular vector, it's the current vector rotated by 90 degrees: (-y, x)
    return new Vector2(-this.y, this.x).unit();
  }

  unit() {
    // Calculate the unit vector (length == 1)
    if (this.length() === 0) {
      return new Vector2(0, 0);
    }
    return new Vector2(this.x / this.length(), this.y / this.length());
  }

  dot(other: Vector2): number {
    return this.x * other.x + this.y * other.y;
  }

  draw(
    ctx: CanvasRenderingContext2D,
    position: Vector2,
    n: number, // Just a multiplier to make the vector appear longer (visual only)
    color: string,
  ) {
    ctx.beginPath();
    ctx.moveTo(position.x, position.y);
    ctx.lineTo(position.x + this.x * n, position.y + this.y * n);
    ctx.strokeStyle = color;
    ctx.stroke();
  }
}
