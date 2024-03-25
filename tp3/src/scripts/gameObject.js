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
   get width() {
    return this.image.width;
  }
  get height() {
    return this.image.height;
  }
}