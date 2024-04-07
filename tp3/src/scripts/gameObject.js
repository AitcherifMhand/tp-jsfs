export default class gameObject{
    x;
    y;
    deltaX;
    deltaY;
    image;
   constructor(imageSrc,x,y) {
     this.image = this.#createImage(imageSrc);
     this.x=x;
     this.y=y;
   }
   #createImage(imageSource) {
    let newImg = new Image();
    newImg.src = imageSource;
    return newImg;
}
   draw(context) {
     context.drawImage(this.image, this.x,this.y);
   }
   get width() {
    return this.image.width;
  }
  get height() {
    return this.image.height;
  }
}