import gameObject from './gameObject.js';
import HeartImgSrc from './assets/images/heart.png';
export default class extralife extends gameObject {
  static Heart_WIDTH = 48;
  constructor(canvas) {
    super(HeartImgSrc,Math.random() * (canvas.width - extralife.Heart_WIDTH),Math.random() * (canvas.height -extralife.Heart_WIDTH),0,0);
     
  }
  collision(obstacle){
        return this.x < obstacle.x + obstacle.width &&
        this.x + this.width > obstacle.x &&
        this.y < obstacle.y + obstacle.height &&
        this.y + this.height > obstacle.y;
      
      }
}
  