class Vec2 {
  x: number;
  y: number;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }

  add(other: Vec2) {
    return new Vec2(this.x + other.x, this.y + other.y);
  }

  sub(other: Vec2) {
    return new Vec2(this.x - other.x, this.y - other.y);
  }

  scale(scalar: number) {
    return new Vec2(this.x * scalar, this.y * scalar);
  }
}

class PhysObject {
  position: Vec2;
  velocity: Vec2;
  rotation: number;
  angularVelocity: number;

  constructor(x, y) {
    this.position = new Vec2(x, y);
    this.velocity = new Vec2(0, 0);
    this.rotation = 0;
    this.angularVelocity = 0;
  }

  step(dt: number) {
    // Integrate position and rotation based on velocities and timestep
    this.rotation += this.angularVelocity * dt;
    this.position = this.position.add(this.velocity.scale(dt));
  }
}

class PhysWorld {
  objects: PhysObject[];
  gravity: Vec2;

  constructor() {
    this.objects = [];
    this.gravity = new Vec2(0, -9.81);
  }

  step(dt: number) {
    // Apply gravity to all objects
    for (const obj of this.objects) {
      obj.velocity = obj.velocity.add(this.gravity.scale(dt));
    }

    // Update all objects
    for (const obj of this.objects) {
      obj.step(dt);
    }
  }
}
