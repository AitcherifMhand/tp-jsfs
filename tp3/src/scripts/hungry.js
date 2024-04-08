import gameObject from './gameObject.js';
import HungryImgSrc from './assets/images/hungry.png';
 
export default class hungry extends gameObject {

    #canvas;
    static HUNGRY_WIDTH = 48;
    // à compléter
    hungry;
    target = null;
    fruits; 
    constructor(canvas) {
       super(HungryImgSrc,Math.random() * canvas.width,Math.random() * canvas.height);
       this.#canvas = canvas;
       this.fruits=0;
    }
    draw(context) {
        context.drawImage(this.image, this.x,this.y);
      }
    move(canvas){
      if (this.targetFruit) {
        this.x += this.deltaX;
        this.y += this.deltaY;
      }  
      }
      
      collision(other) {
            return this.x < other.x + other.width &&
               this.x + this.width > other.x &&
               this.y < other.y + other.height &&
               this.y + this.height > other.y;
      }
      lookFoTarget(fruit) {
        this.target = fruit;
        if (!fruit) {
          this.deltaX = 0;
          this.deltaY = 0;
        } else {
          const dx = fruit.x - this.x;
          const dy = fruit.y - this.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance !== 0) {
            this.deltaX = (dx / distance) * 2;
            this.deltaY = (dy / distance) * 2;
        } else {
            this.deltaX = 0;
            this.deltaY = 0;
        }
        }
      }
      FruitCpt() {
        this.fruits++;
        if (this.fruits >= 7) {
          this.fruits = 0;
          return true;
        }
        return false;
      }
      chooseTarget(fruits, greedy) {
        if (fruits.length === 0) {
          this.lookFoTarget(greedy); 
        } else {
          const sortedFruits = fruits.map(fruit => {
              const dx = fruit.x - this.x;
              const dy = fruit.y - this.y;
              return {
                  fruit,
                  distance: Math.sqrt(dx * dx + dy * dy)
              };
          }).sort((a, b) => a.distance - b.distance);
          
          this.lookFoTarget(sortedFruits[0].fruit);        
          
        }
      }
    }
    
