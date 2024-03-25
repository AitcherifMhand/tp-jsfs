import Greedy from "./greedy";

export default class Game {
   greedy;
   #canvas;
   // à compléter

   constructor(canvas) {
      this.#canvas = canvas;
      this.greedy= new Greedy(this.#canvas);
      this.animation=null;
    this.context = canvas.getContext('2d');
   }
   animate(){
      this.greedy.move(this.canvas);
    this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.greedy.draw(this.context);
    this.animation = requestAnimationFrame(() => this.animate());

    }
    startAndStop() {
      if (this.animation) {
        cancelAnimationFrame(this.animation);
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



