import gameObject from './gameObject.js'
import GreedyImgSrc from './assets/images/greedy.png';
export default class Greedy extends gameObject {

    #canvas;
    // à compléter
    greedy;
    lives;
    pts;
    constructor(canvas) {
       super(GreedyImgSrc,20,20,5,5);
       this.#canvas = canvas;
       this.lives=3;
       this.pts=0;
       // à compléter
    }
    ScoreCounter(){
        if(fruitCollision){
            this.pts+=100;
        }
    }
    LivesCounter(){
        if(hungryCollision){
            this.lives-=1;
        }
    }
 }
 
 