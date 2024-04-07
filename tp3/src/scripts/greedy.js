import gameObject from './gameObject.js';
import GreedyImgSrc from './assets/images/greedy.png';
 
export default class Greedy extends gameObject {

    #canvas;
    static GREEDY_WIDTH = 48;
    // à compléter
    greedy;
    lives;
    pts;
    constructor(canvas) {
       super(GreedyImgSrc,(canvas.width / 2),(canvas.height / 2),5,5);
       this.#canvas = canvas;
       this.lives=3;
       this.pts=0;
    }
    draw(context) {
        context.drawImage(this.image, this.x,this.y);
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
    
    handleMoveKeys(keyManager) {
       this.stopMoving();    // on réinitialise les déplacements
       if (keyManager.left)  // touche flèche gauche pressée ?
          this.moveLeft();
       if (keyManager.right) // touche flèche droite pressée ?
          this.moveRight();
       if(keyManager.up)
          this.moveUP();
       if(keyManager.down)
          this.moveDown();
    }

  }

 
 