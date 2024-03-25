export default class gameObject{
    x;
    y;
    deltaX;
    deltaY;
    image;
   constructor(imageSrc,x,y,deltaX,deltaY) {
     this.image = this.#createImage(imageSrc);
     this.x=x;
     this.y=y;
     this.deltaX=deltaX;
     this.deltaY=deltaY;
   }
   #createImage(imageSource) {
    const newImg = new Image();
    newImg.src = imageSource;
    return newImg;
}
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
}