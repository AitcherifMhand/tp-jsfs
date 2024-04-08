import Greedy from "./greedy";
import Fruit from "./fruit";
import KeyManager from './keyManager.js';
import Hungry from './Hungry';
export default class Game {
   greedy;
   #canvas;
   keyManager;
   fruits=[];
   hungries = [];
   timer;
   gameOver;
   // à compléter

   constructor(canvas) {
      this.#canvas =canvas;
      this.keyManager = new KeyManager();
      this.greedy= new Greedy(this.#canvas);
      this.animation=null;
      this.context = canvas.getContext('2d');
      document.addEventListener('keydown', this.keyDownActionHandler.bind(this));
      document.addEventListener('keyup', this.keyUpActionHandler.bind(this));
      this.hungries.push(new Hungry(canvas));
      this.gameOver=false;
   }
   addFruit() {
      this.timer = setInterval(() => {
         const fruit = new Fruit(this.#canvas);
         this.fruits.push(fruit);
         setTimeout(() => {
             const index = this.fruits.indexOf(fruit);
             if (index !== -1) {
                 this.fruits.splice(index, 1);
             }
         }, 8000);
     }, 1000);
    }
    
    alea(n) {
      return Math.floor(Math.random() * n);
    }
    
    animate(){
   this.greedy.move(this.canvas);
    this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.greedy.draw(this.context);
    this.animation = requestAnimationFrame(this.update.bind(this));
    }
    startAndStop() {
      if (this.gameOver) {
        cancelAnimationFrame(this.animation);
        clearInterval(this.timer);
        this.fruits=[];
        this.gameOver = false;
        this.animation = null;
      } else {
        this.gameOver = true;
        this.addFruit();
        this.animate();
    }
  }
  update() {
   const context = this.#canvas.getContext('2d');
   context.clearRect(0, 0, this.#canvas.width, this.#canvas.height);
   
   
   if (this.keyManager.left) this.greedy.moveLeft();
   if (this.keyManager.right) this.greedy.moveRight();
   if (this.keyManager.up) this.greedy.moveUp();
   if (this.keyManager.down) this.greedy.moveDown();
   
   this.greedy.move(this.#canvas);
   this.greedy.stop();
   this.greedy.draw(context);

   this.fruits.forEach(fruit => fruit.draw(context));
      this.greedy.move(this.#canvas, this.keyManager);
      
      
      this.animation = requestAnimationFrame(this.update.bind(this));
      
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
   get canvas() {
      return this.#canvas;
   }
   
   draw() {
      const context = this.#canvas.getContext('2d');
      context.clearRect(0, 0, this.#canvas.width, this.#canvas.height);
      this.greedy.draw(context);
   }
}



