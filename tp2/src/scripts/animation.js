import Ball from './ball';

/* TYPE Animation */
export default class Animation {
  canvas;
  ball;
  animation;
  constructor(canvas){
    this.canvas = canvas;
    this.ball = new Ball(canvas.width / 2, canvas.height / 2);
    this.animation=null;
    this.context = canvas.getContext('2d');
  }
  animate(){
    this.ball.move(this.canvas);
    this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.ball.draw(this.context);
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
}
