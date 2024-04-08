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
        return this.x < obstacle.x + obstacle.width &&
        this.x + this.width > obstacle.x &&
        this.y < obstacle.y + obstacle.height &&
        this.y + this.height > obstacle.y;
      
      }
}
  