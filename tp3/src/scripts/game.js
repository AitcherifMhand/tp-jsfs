import Greedy from "./greedy";
import KeyManager from './keyManager.js';
export default class Game {
   greedy;
   #canvas;
   keyManager;
   // à compléter

   constructor(canvas) {
      this.#canvas = canvas;
      this.keyManager = new KeyManager();
      this.greedy= new Greedy(this.#canvas);
      this.animation=null;
    this.context = canvas.getContext('2d');
   }

   animate(){
      const { left, right, up, down } = this.keyManager;
      if (left) {
         this.greedy.deltaX = -5;
      } else if (right) {
         this.greedy.deltaX = 5;
      } else {
         this.greedy.deltaX = 0;
      }
      if (up) {
         this.greedy.deltaY = -5;
      } else if (down) {
         this.greedy.deltaY = 5;
      } else {
         this.greedy.deltaY = 0;
      }

      this.greedy.move(this.#canvas);
      this.context.clearRect(0, 0, this.#canvas.width, this.#canvas.height);
      this.greedy.draw(this.context);
      this.animation = requestAnimationFrame(() => this.animate());
    }
    startAndStop() {
      if (this.animation) {
        this.animation = null;
      } else {
        this.animate();
    }
  }
   /** donne accès au canvas correspondant à la zone de jeu */
   get canvas() {
      return this.#canvas;
   }
}



