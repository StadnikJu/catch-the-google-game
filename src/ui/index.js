import { Controller } from "./controller.js";
import { View } from "./view.js";
import { GameProxy } from "../ui/game-proxy.js"; 

const view = new View();
const game = new GameProxy();

const controller = new Controller(view, game);

const intervalId = setInterval(()=> {
    if(game.initialized) {
        controller.init(); 
        clearInterval(intervalId); 
    }
}, 100)
