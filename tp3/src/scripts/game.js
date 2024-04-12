import Greedy from "./greedy";
import Fruit from "./fruit";
import KeyManager from './keyManager.js';
import Hungry from './hungry';
import Heart from "./extralife.js"
export default class Game {
   greedy;
   #canvas;
   keyManager;
   fruits=[];
   hungries = [];
   hearts=[];
   FruitTimer;
   HeartTimer;
   gameOver;

   constructor(canvas) {
      this.#canvas =canvas;
      this.keyManager = new KeyManager();
      this.greedy= new Greedy(this.#canvas);
      this.animation=null;
      this.context = this.#canvas.getContext('2d');
      document.addEventListener('keydown', this.keyDownActionHandler.bind(this));
      document.addEventListener('keyup', this.keyUpActionHandler.bind(this));
      this.hungries.push(new Hungry(canvas));
      this.gameOver=false;
   }
   addFruit() {
      this.FruitTimer = setInterval(() => {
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
    NewLife() {
        this.HeartTimer = setInterval(() => {
           const heart = new Heart(this.#canvas);
           this.hearts.push(heart);
           setTimeout(() => {
               const index = this.hearts.indexOf(heart);
               if (index !== -1) {
                   this.hearts.splice(index, 1);
               }
           }, 5000);
       }, 30000);
      }
      
    alea(n) {
      return Math.floor(Math.random() * n);
    }
    
    animate(){
        this.context.clearRect(0, 0, this.#canvas.width, this.#canvas.height);
        this.greedy.handleMoveKeys(this.keyManager);
        this.greedy.move(this.#canvas);
    this.greedy.draw(this.context);
    this.animation = window.requestAnimationFrame(this.update.bind(this));
    }
    startAndStop() {
      if (this.gameOver) {
        cancelAnimationFrame(this.animation);
        clearInterval(this.FruitTimer);
        clearInterval(this.HeartTimer);
        this.fruits=[];
        this.gameOver = false;
        this.animation = null;
      } else {
        this.gameOver = true;
        this.addFruit();
        this.NewLife();
        this.animate();
    }
  }
  update() {
    if(this.greedy.lives>=0){
   const context = this.#canvas.getContext('2d');
   context.clearRect(0, 0, this.#canvas.width, this.#canvas.height); 
   if (this.keyManager.left) this.greedy.moveLeft();
   if (this.keyManager.right) this.greedy.moveRight();
   if (this.keyManager.up) this.greedy.moveUp();
   if (this.keyManager.down) this.greedy.moveDown();  
   this.greedy.move(this.#canvas);
   this.greedy.stop();
   this.greedy.draw(context);
   this.hearts = this.hearts.filter(heart => {	
    if (this.greedy.collision(heart)) {
        this.greedy.newLifeCounter();
        this.displayLives();
        return false; 
    }
    return true;
});
   this.fruits = this.fruits.filter(fruit => {	
      if (this.greedy.collision(fruit)) {
          this.greedy.ScoreCounter();
          document.getElementById("score").textContent = this.greedy.pts.toString();
          return false; 
      }
      return true;
  });
  this.hungries.forEach((hungry, index) => {
       hungry.chooseTarget(this.fruits, this.greedy);
      hungry.move();
      hungry.draw(context);
      if (hungry.collision(this.greedy)) {
          this.greedy.LivesCounter();
          this.displayLives();
          
          if (this.lives <= 0) {
              this.gameOver=true;
              cancelAnimationFrame(this.animation)
          }    
          
          this.hungries.splice(index, 1);
          this.hungries.push(new Hungry(this.#canvas));
      }
      this.fruits = this.fruits.filter(fruit => {
          if (hungry.collision(fruit)) {
              if (hungry.fruitCpt()) {
                  this.hungries.push(new Hungry(this.#canvas));
              }
              return false;
          }
          return true;
      });            
  }); 
   this.fruits.forEach(fruit => fruit.draw(context));
   this.hearts.forEach(heart => heart.draw(context));
   this.greedy.move(this.#canvas, this.keyManager); 
   this.animation = requestAnimationFrame(this.update.bind(this));
}else{
    this.animation=window.cancelAnimationFrame(this.update.bind(this));
    window.alert("Game Over");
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
   get canvas() {
      return this.#canvas;
   }
   
   draw() {
      const context = this.#canvas.getContext('2d');
      context.clearRect(0, 0, this.#canvas.width, this.#canvas.height);
      this.greedy.draw(context);
   }
   displayLives() {
      const livesImages = document.querySelectorAll('#lifes img');
      livesImages.forEach((img, index) => {
         if (index < this.greedy.lives) {
            img.style.visibility = 'visible';
        } else {
            img.style.visibility = 'hidden';
        }
      });
 }
 
}



