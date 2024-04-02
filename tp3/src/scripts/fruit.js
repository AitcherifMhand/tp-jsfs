import gameObject from './gameObject.js';
import AnanasImgSrc from './assets/images/ananas.png';
import PommeImgSrc from './assets/images/pomme.png';
import CitronImgSrc from './assets/images/citron.png';
export default class fruit extends gameObject {$
    #canvas;
    static FRUIT_WIDTH = 48;
    fruit;
    ImgSrc;
    static array=[AnanasImgSrc,PommeImgSrc,CitronImgSrc];
    constructor(canvas,x,y) {
       super(array[Math.floor(Math.random() * textArray.length)],x,y,0,0);
       this.#canvas = canvas;
    }
    draw(context) {
        context.drawImage(this.image, this.x,this.y);
      }
}