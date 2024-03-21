import Animation from './animation';
import Obstacle from './obstacle';

/* TYPE Animation */
export default class AnimationWithObstacle extends Animation {
    obstacle;
    constructor(obstacle,canvas){
        super(canvas);
        this.obstacle=obstacle;
    }
    animate(){
        const remainingBalls = this.balls.filter(function(ball) {
            return !ball.collisionWith(this.obstacle);
          }, this); 
      
          this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
      
          remainingBalls.forEach(function(ball) {
            ball.draw(this.context);
          }, this); 
      
          this.balls = remainingBalls;
      
          this.animation = requestAnimationFrame(this.animate.bind(this));
        }
        
    }

