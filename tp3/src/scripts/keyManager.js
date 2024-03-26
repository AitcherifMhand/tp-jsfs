/*
   A KeyManager can be used to store the pressed keys.
   It provides accessors for left, right, up and down keys.
   Methods leftPressed()/leftReleased() must be called when left key is pressed or releasee.
   Simular methods exist for right, up and down.
*/
export default class KeyManager {
   #left;
   #right;
   #up; 
   #down;

   constructor() {
      this.#left = false;
      this.#right = false;
      this.#up = false;
      this.#down = false;
   }
   /* accessor for left key, true when pressed  */
   get left() {
      return this.#left;
   }
   /* setter for left key */
   set left(value) {
      this.#left = value;
   }
   /* stores that left key is pressed */
   leftPressed() {
      this.#left = true;
   }
   /* stores that left key is no more pressed */
   leftReleased() {
      this.#left = false;
   }

   get right() {
      return this.#right;
   }
   set right(value) {
      this.#right = value;
   }
   rightPressed() {
      this.#right = true;
   }
   rightReleased() {
      this.#right = false;
   }
   
   get up() {
      return this.#up;
   }
   set up(value) {
      this.#up = value;
   }
   upPressed() {
      this.#up = true;
   }
   upReleased() {
      this.#up = false;
   }

   get down() {
      return this.#down;
   }
   set down(value) {
      this.#down = value;
   }
   downPressed() {
      this.#down = true;
   }
   downReleased() {
      this.#down = false;
   }

   oneKeyPressed() {
      return this.#left || this.#right || this.#up || this.#down;
   }
   noKeyPressed() {
      return ! this.oneKeyPressed();
   }
   bindKeyEvents() {
      window.addEventListener('keydown', (event) => this.keyDownHandler(event));
      window.addEventListener('keyup', (event) => this.keyUpHandler(event));
   }
   keyDownHandler(event) {
      switch(event.key) {
         case 'ArrowLeft':
            this.keyManager.leftPressed();
            break;
         case 'ArrowRight':
            this.keyManager.rightPressed();
            break;
         case 'ArrowUp':
            this.keyManager.upPressed();
            break;
         case 'ArrowDown':
            this.keyManager.downPressed();
            break;
         default:
            break;
      }
   }

   keyUpHandler(event) {
      switch(event.key) {
         case 'ArrowLeft':
            this.keyManager.leftReleased();
            break;
         case 'ArrowRight':
            this.keyManager.rightReleased();
            break;
         case 'ArrowUp':
            this.keyManager.upReleased();
            break;
         case 'ArrowDown':
            this.keyManager.downReleased();
            break;
         default:
            break;
      }
   }
}