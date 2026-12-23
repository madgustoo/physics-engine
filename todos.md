### Todo (Next time)

- [ ] Fix delta time calculation, should be dt = (currentTime - lastTime) / 1000 to get time between frames in seconds
- [ ] Handle the UI in a separate UI class, send all UI calculation there
- [ ] Understand how max velocity is calculated from acceleration and
  friction: https://www.reddit.com/r/gamedev/comments/bdbery/how_to_pick_acceleration_and_friction_for_a_given/

### Todo

Momentum is mass times velocity (P = m*v), it's the amount of motion an object has and the change of momentum over time
is called impulse

The change of the balls velocity vectors will be proportional to their inverse mass, so the higher the value of the mass
is, the smaller the inverse mass, and the smaller the change of the velocity will be