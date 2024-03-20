import Ball from './ball';

/* TYPE Animation */
export default class AnimationWithObstacle extends Animation {
    obstacle;
    constructor(obstacle,canvas){
        this.obstacle=obstacle;
        super(canvas);
    }
    animate(){
        
    }

}