import { Ball } from './ball.ts';

export const isColliding = (ball1: Ball, ball2: Ball) => {
  return (
    ball1.radius + ball2.radius > ball2.position.sub(ball1.position).length()
  );
};

export const resolvePenetration = (ball1: Ball, ball2: Ball) => {
  // Distance is calculated from the ball's central points
  const direction = ball2.position.sub(ball1.position);
  const distance = direction.length();
  const depth = ball1.radius + ball2.radius - distance;
  const penetrationResolution = direction.unit().scale(depth / 2);
  ball1.position = ball1.position.add(penetrationResolution.scale(-1));
  ball2.position = ball2.position.add(penetrationResolution);
};

export const resolveCollision = (ball1: Ball, ball2: Ball) => {
  const direction = ball2.position.sub(ball1.position);
  // The collision normal, the x-axis of the two balls
  const normal = direction.unit();
  const relativeVelocity = ball1.velocity.sub(ball2.velocity);
  const separatingVelocity = -1 * relativeVelocity.dot(normal);
  // Separating velocity (vector) points in the same direction as the collision normal
  const separatingVelocityVector = normal.scale(separatingVelocity);
  ball1.velocity = ball1.velocity.add(separatingVelocityVector);
  ball2.velocity = ball2.velocity.add(separatingVelocityVector.scale(-1));
};
