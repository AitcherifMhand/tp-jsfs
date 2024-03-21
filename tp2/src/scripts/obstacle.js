import Ball from './ball';

/* TYPE Obstacle */
export default class Obstacle{
    height;
    width;
    x;
    y;
    canvas;
    constructor(x, y, width, height,canvas){
        this.x=x;
        this.y=y;
        this.width = width;
        this.height = height;
        this.canvas=canvas;
        this.image= new Image(); 
    }
    draw(context){
        context.drawImage(this.image, 300,20); 
        context.fillRect(40, 20, 10, 10);
    }
    #createImage(imageSource) {
        const newImg = new Image();
        newImg.src = imageSource;
        return newImg;
    }

}