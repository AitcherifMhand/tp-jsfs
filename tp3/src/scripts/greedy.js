import gameObject from './gameObject.js';
import GreedyImgSrc from './assets/images/greedy.png';
 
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
        if(fruitCollision){
            this.pts+=100;
        }
    }
    LivesCounter(){
        if(hungryCollision){
            this.lives-=1;
        }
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
    move(canvas){
        const newX = this.x + this.deltaX;
        const newY = this.y + this.deltaY;
        if (newX >= 0 && newX + this.GREEDY_WIDTH <= canvas.width) {
          this.x = newX;
        } else {
          this.deltaX *= -1;
        }
    
        if (newY >= 0 && newY + this.GREEDY_WIDTH <= canvas.height) {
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
  
    handleMoveKeys(keyManager) {
       this.stop();    // on réinitialise les déplacements
       if (keyManager.left)  // touche flèche gauche pressée ?
          this.moveLeft();
       if (keyManager.right) // touche flèche droite pressée ?
          this.moveRight();
       if(keyManager.up)
          this.moveUp();
       if(keyManager.down)
          this.moveDown();
    }

  }

 
 