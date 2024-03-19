import Ball from './ball';

/* TYPE Animation */
export default class Animation {
  canvas;
  balls= [];;
  animation;
  constructor(canvas){
    this.canvas = canvas;
    this.animation=null;
    this.context = canvas.getContext('2d');
  }
  addBall() {
    const x = this.alea(this.canvas.width);
    const y = this.alea(this.canvas.height);
    const deltaX = this.aleaRange(-5, 5);
    const deltaY = this.aleaRange(-5, 5);
    this.balls.push(new Ball(x, y, deltaX, deltaY));
  }
  animate(){
    this.balls.forEach(ball => {
      ball.move(this.canvas);
      ball.draw(this.context);
    });
    this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.balls.forEach(ball => ball.draw(this.context));
    this.animation = requestAnimationFrame(() => this.animate());
  }
  startAndStop() {
    // à définir
    if (this.animation) {
      cancelAnimationFrame(this.animation);
      this.animation = null;
    } else {
      this.animate();
  }
}
  alea(n) {
  return Math.floor(Math.random() * n);
}
  aleaRange(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
}
