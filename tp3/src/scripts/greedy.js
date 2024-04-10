import gameObject from './gameObject.js';
import GreedyImgSrc from './assets/images/greedy.png';
import KeyManager from "./keyManager";
export default class Greedy extends gameObject {

    canvas;
    static GREEDY_WIDTH = 48;
    // à compléter
    greedy;
    lives;
    pts;
    deltaX;
    deltaY;
    constructor(canvas) {
       super(GreedyImgSrc,(canvas.width / 2),(canvas.height / 2));
       this.canvas = canvas;
       this.lives=3;
       this.pts=0;
       this.deltaX=5;
       this.deltaY=5;
    }
    draw(context) {
        super.draw(context);
      }
    ScoreCounter(){
            this.pts+=100;
    }
    LivesCounter(){        
            this.lives-=1;
    }
    newLifeCounter(){
      this.lives+=1;
    }
    moveLeft(){ 
      this.deltaX = -5; 
    }
    moveRight(){ 
      this.deltaX = 5;
     }
    moveUp(){ 
      this.deltaY = -5;
     }
    moveDown(){ 
      this.deltaY = this.deltaY = 5;
     }
  
    stop() {
    this.deltaX = 0;
    this.deltaY = 0;
  }
    move(canvas,KeyManager){
      this.x = Math.max(0, Math.min(canvas.width - this.width, this.x + this.deltaX));
      this.y = Math.max(0, Math.min(canvas.height - this.height, this.y + this.deltaY));
  
      this.stop();
        
      }
      collision(other) {
        return this.x < other.x + other.width &&
           this.x + this.width > other.x &&
           this.y < other.y + other.height &&
           this.y + this.height > other.y;
  }
    keyDownActionHandler(event) {
    switch (event.key) {
        case "ArrowLeft":
            this.deltaX = -5; 
            break;
        case "ArrowRight":
            this.deltaX = 5; 
            break;
        case "ArrowUp":
            this.deltaY = -5; 
            break;
        case "ArrowDown":
            this.deltaY = 5; 
            break;
    }
}
    handleMoveKeys(keyManager) {
       this.stop();    
       if (keyManager.left)  
          this.moveLeft();
       if (keyManager.right) 
          this.moveRight();
       if(keyManager.up)
          this.moveUp();
       if(keyManager.down)
          this.moveDown();
    }

  }

 
 