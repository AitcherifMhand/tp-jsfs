import gameObject from './gameObject.js';
import AnanasImgSrc from './assets/images/ananas.png';
import CitronImgSrc from './assets/images/citron.png';
import PommeImgSrc from './assets/images/pomme.png';

export default class Fruit extends gameObject {
  static FRUIT_WIDTH = 48;
  constructor(canvas) {
    const FRUIT_IMAGES = [AnanasImgSrc, CitronImgSrc,PommeImgSrc];
    const randomImageSrc = FRUIT_IMAGES[Math.floor(Math.random() * FRUIT_IMAGES.length)];
    super(randomImageSrc,Math.random() * (canvas.width - Fruit.FRUIT_WIDTH),Math.random() * (canvas.height -Fruit.FRUIT_WIDTH),0,0);
     
  }
      collisionWith(obstacle){
        const p1x = Math.max(this.x, obstacle.x);
        const p1y = Math.max(this.y, obstacle.y);
        const p2x = Math.min(
          this.x + Fruits.width,
          obstacle.x + obstacle.width
        );
        const p2y = Math.min(
          this.y + Fruits.height,
          obstacle.y + obstacle.height
        );
        return p1x < p2x && p1y < p2y
      
      }
    }
  