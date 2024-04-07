import gameObject from './gameObject.js';
import HungryImgSrc from './assets/images/hungry.png';
 
export default class hungry extends gameObject {

    #canvas;
    static HUNGRY_WIDTH = 48;
    // à compléter
    hungry;
    lives;
    pts;
    constructor(canvas) {
       super(HungryImgSrc,(canvas.width / 2),(canvas.height / 2),5,5);
       this.#canvas = canvas;
       this.lives=3;
       this.pts=0;
    }
    draw(context) {
        context.drawImage(this.image, this.x,this.y);
      }
    move(canvas){
        const newX = this.x + this.deltaX;
        const newY = this.y + this.deltaY;
        if (newX >= 0 && newX + this.HUNGRY_WIDTH <= canvas.width) {
          this.x = newX;
        } else {
          this.deltaX *= -1;
        }
    
        if (newY >= 0 && newY + this.HUNGRY_WIDTH <= canvas.height) {
          this.y = newY;
        } else {
          this.deltaY *= -1;
        }
        
      }
      
      collision(other) {
            return this.x < other.x + other.width &&
               this.x + this.width > other.x &&
               this.y < other.y + other.height &&
               this.y + this.height > other.y;
      }
    }
    
