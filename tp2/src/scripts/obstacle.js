import Ball from './ball';

/* TYPE Obstacle */
export default class Obstacle{
    canvas;
    height;
    width;
    x;
    y;
    constructor(x, y, width, height){
        this.x=x;
        this.y=y;
        this.width = width;
    this.height = height;
    }
    draw(){
        context.fillRect(this.canvas, this.x,this.y);
        context.fillRect(40, 200, 100, 100);
    }
}