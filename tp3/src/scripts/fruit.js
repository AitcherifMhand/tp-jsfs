import gameObject from './gameObject.js';
const FRUIT_IMAGES = [
  'assets/images/ananas64.png',
  'assets/images/citro64.png',
  'assets/images/pomme64.png'
];

export default class Fruit extends gameObject {
  constructor() {
      const randomImageSrc = FRUIT_IMAGES[Math.floor(Math.random() * FRUIT_IMAGES.length)];
      super(randomImageSrc,Math.random() * canvas.width,Math.random() * canvas.height,0,0);
     
  }

    draw(context) {
        context.drawImage(this.image, this.x,this.y);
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
  