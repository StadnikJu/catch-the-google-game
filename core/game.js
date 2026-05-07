import { GameStatuses } from "./settings/settings";
import { Position } from "./position-game";
import { Settings } from "./settings/game-settings";

export class Game {
    #status = GameStatuses.SETTINGS;
    #googlePosition = null;

    // player
    #players = {
        player1: null,
        player2: null
    };
    #numberUtility;

    constructor(somethingSimilarNumberUtility) {
        this.#numberUtility = somethingSimilarNumberUtility;
    }

    #settings = new Settings();

    start() {
        if (this.#status !== GameStatuses.SETTINGS) {
            throw new Error("Game must be in Settings before Start");
        }

        this.#status = GameStatuses.IN_PROGRESS; 
        
        this.#placePlayers();

        this.#makeGooglejump();

        setInterval(() => {
            this.#makeGooglejump()
        }, this.#settings.googleJumpInterval);
    }

    #makeGooglejump() {
        const newPosition = {
            x: this.#numberUtility.getRandomIntegerNumber(0, this.#settings.gridSize.columnsCount),
            y: this.#numberUtility.getRandomIntegerNumber(0, this.#settings.gridSize.rowsCount)
        } 

        if(newPosition.x === this.#googlePosition?.x && newPosition.y === this.#googlePosition?.y) {
            this.#makeGooglejump();
            return
        }

        this.#googlePosition = newPosition;
    }

    // player
    #getRandomPosition() {
        return new Position(
            this.#numberUtility.getRandomIntegerNumber(0, this.#settings.gridSize.columnsCount),
            this.#numberUtility.getRandomIntegerNumber(0, this.#settings.gridSize.rowsCount)
        )
    }

    // player
    #placePlayers() {
        const p1 = this.#getRandomPosition()
        const p2 = this.#getRandomPosition()

        while(p1.equals(p2)) {
            p2 = this.#getRandomPosition();
        }
        this.#players.player1 = p1;
        this.#players.player2 = p2;
    }

    get status() {
        return this.#status;
    }

    get googlePosition() {
        return this.#googlePosition;
    }

    get gridSize() {
        return this.#settings.gridSize;
    }

}
