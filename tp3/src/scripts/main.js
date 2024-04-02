
// importation de la classe Game.js
import Game from './game.js';
import KeyManager from './keyManager';

// mise en place de l'action des clics sur les boutons + les gestionnaires du clavier pour contrôler Greedy
const init = () => {
   const canvas = document.getElementById("playfield");
   const game = new Game(canvas);
   document.getElementById("stopAndStartGame").addEventListener("click", () => game.startAndStop());
   document.addEventListener('key',() => game.animate());
   window.addEventListener('keydown', game.keyDownActionHandler.bind(game));

}

window.addEventListener("load", init);

//
console.log('le bundle a été généré');
