import Greedy from "./greedy";
import Fruit from "./fruit";
import KeyManager from './keyManager.js';
export default class Game {
   greedy;
   #canvas;
   keyManager;
   fruits=[];
   // à compléter

   constructor(canvas) {
      this.#canvas = canvas;
      this.keyManager = new KeyManager();
      this.greedy= new Greedy(this.#canvas);
      this.animation=null;
    this.context = canvas.getContext('2d');
   }
   addFruit() {
      const x = this.alea(this.#canvas.width);
      const y = this.alea(this.#canvas.height);
      this.fruits.push(new Fruit(this.#canvas,x,y));
    }
    alea(n) {
      return Math.floor(Math.random() * n);
    }
    
   animate(){
      const duration = 8000; 
      const interval = 1000; 
      let elapsedTime = 0;
      const timerId = setInterval(() => {
  this.addFruit();
  this.fruits.forEach(fruit => fruit.draw(this.context));
  elapsedTime += interval;
  if (elapsedTime >= duration) {
    clearInterval(timerId);
    context.clearRect(0, 0, this.#canvas.width, this.#canvas.height); // Clear canvas after 8 seconds
  }
}, interval);
      this.greedy.move(this.#canvas);
      this.context.clearRect(0, 0, this.#canvas.width, this.#canvas.height);
      this.greedy.draw(this.context);
      this.fruits.forEach(ball => fruit.draw(this.context));
      this.animation = requestAnimationFrame(() => this.animate());
    }
    startAndStop() {
      if (this.animation) {
        this.animation = null;
      } else {
        this.animate();
    }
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
            
        case "ArrowUp":
        case "Up":
             this.keyManager.upPressed();
             break;
             
        case "ArrowDown":
        case "Down":
            this.keyManager.downPressed();
            break;
        default: return;
    }
    event.preventDefault();
   }
   
   keyUpActionHandler(event) {
    switch (event.key) {
       case "ArrowLeft":
       case "Left":
          this.keyManager.leftReleased();
          break;
       case "ArrowRight":
       case "Right":
          this.keyManager.rightReleased();
          break;
          
          
       case "ArrowUp":
       case "Up":
           this.keyManager.upReleased();
           break;
             
       case "ArrowDown":
       case "Down":
          this.keyManager.downReleased();
          break;
       default: return;
    }
    event.preventDefault();
   }
   /** donne accès au canvas correspondant à la zone de jeu */
   get #canvas() {
      return this.#canvas;
   }
}



