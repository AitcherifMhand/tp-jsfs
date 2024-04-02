import Animation from './animation';
import Obstacle from './obstacle';
import KeyManager from './keyManager';
/* TYPE Animation */
export default class AnimationWithObstacle extends Animation {
    obstacle;
    constructor(obstacle,canvas){
        super(canvas);
        this.obstacle=obstacle;
        this.keyManager = new KeyManager();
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
        keyDownActionHandler(event) {
          switch (event.key) {
              case "ArrowLeft":
              case "Left":
                  this.keyManager.leftPressed();
                  break;
              case "ArrowRight":
              case "Right":
                  this.keyManager.rightPressed();
                  break;
              default:
                  return;
          }
          event.preventDefault();
      }
  } 
    
