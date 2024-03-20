import Ball from './ball';
import Obstacle from './obstacle';

/* TYPE Animation */
export default class AnimationWithObstacle extends Animation {
    obstacle;
    constructor(obstacle,canvas){
        this.obstacle=obstacle;
        super(canvas);
    }
    animate(){
    const remainingBalls = this.balls.filter(ball => !ball.collisionWith(this.obstacle));
    this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    remainingBalls.forEach(ball => ball.draw(this.context));
    this.balls = remainingBalls;
    this.animation = requestAnimationFrame(() => this.animate());
    }

}