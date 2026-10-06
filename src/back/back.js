import { WebSocketServer } from "ws";
import { Game } from "../core/game.js";
import { ShogunNumberUtility } from "../core/shogun-number-utility.js";

const numberUtil = new ShogunNumberUtility();
const game = new Game (numberUtil);


// functions 
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;

    return `${String(minutes).padStart(2, "0")} : ${String(secs).padStart(2, "0")}`;
}

function createDTO() {
    const dto = {
        status: game.status,
        gridSize: game.gridSize,
        googlePosition: game.googlePosition,
        player1Position: game.player1Position,
        player2Position: game.player2Position,
        googleJumpInterval: game.googleJumpInterval,
        winPlayer: game.win,
        misses: game.misses,
        timeWin: formatTime(game.time)
    }
    return dto
}


// ws
const wss = new WebSocketServer({port: 8080});

wss.on("connection", (channel) => {
    game.subscribe(() => {
        channel .send(JSON.stringify(createDTO()));
    });

    channel.on("message", (message) => {
        const action = JSON.parse(message.toString());
        switch(action.type) {
            case "start": {
                game.start();
                break;
            }
            case "restart": {
                game.restart();
                break;
            }
            case "move-player": {
                const { playerNumber, moveDirection } = action.payload;
                game.movePlayer(playerNumber, moveDirection);
                break;
            }
            case "check-win": {
                const { playerNumber } = action.payload;
                game.checkWin(playerNumber);
                break;
            }
            case "cell-occupied": {
                const { position, ignorePlayer } = action.payload;
                game.isCellOccupied(position, ignorePlayer);
                break;
            }
            case "grid-size": {
                const { gridSize } = action.payload;
                game.gridSize = gridSize;
                break;
            }
            case "google-jump-interval": {
                const { value } = action.payload;
                game.googleJumpInterval = value;
                break;
            }
        }
    })

    channel .send(JSON.stringify(createDTO()));

})

console.log("WebSocket server is running on ws://localhost:8080");
