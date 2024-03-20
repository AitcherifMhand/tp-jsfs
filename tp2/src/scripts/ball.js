
// la source de l'image à utiliser pour la balle
import ballImgSrc from './assets/images/ball.png';

/* TYPE Ball */
export default class Ball {

	static BALL_WIDTH = 48;
   x;
   y;
   deltaX;
   deltaY;
   image;
  constructor(x, y, deltaX = 3, deltaY = -2) {
    // A COMPLETER...
    this.image = this.#createImage(ballImgSrc);
    this.x=x;
    this.y=y;
    this.deltaX=deltaX;
    this.deltaY=deltaY;
  }

  /* draw this ball, using the given drawing 2d context */
  draw(context) {
    context.drawImage(this.image, this.x,this.y);
    context.fillStyle = "rgb(200,200,255)";
  }
  move(canvas){
    const newX = this.x + this.deltaX;
    const newY = this.y + this.deltaY;
    if (newX >= 0 && newX + Ball.BALL_WIDTH <= canvas.width) {
      this.x = newX;
    } else {
      this.deltaX *= -1;
    }

    if (newY >= 0 && newY + Ball.BALL_WIDTH <= canvas.height) {
      this.y = newY;
    } else {
      this.deltaY *= -1;
    }
    
  }
  collisionWith(obstacle){
    const ballTopLeftX = this.x;
    const ballTopLeftY = this.y;
    const ballBottomRightX = this.x + Ball.BALL_WIDTH;
    const ballBottomRightY = this.y + Ball.BALL_WIDTH;
    const obstacleTopLeftX = obstacle.x;
    const obstacleTopLeftY = obstacle.y;
    const obstacleBottomRightX = obstacle.x + obstacle.width;
    const obstacleBottomRightY = obstacle.y + obstacle.height;
    const P1X = Math.max(ballTopLeftX, obstacleTopLeftX);
    const P1Y = Math.max(ballTopLeftY, obstacleTopLeftY);
    const P2X = Math.min(ballBottomRightX, obstacleBottomRightX);
    const P2Y = Math.min(ballBottomRightY, obstacleBottomRightY);
    return P1X < P2X && P1Y < P2Y;
  }

  /* crée l'objet Image à utiliser pour dessiner cette balle */
  #createImage(imageSource) {
	  const newImg = new Image();
  	newImg.src = imageSource;
  	return newImg;
  }
  get width() {
    return this.image.width;
  }
  get height() {
    return this.image.height;
  }

}
