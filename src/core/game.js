import { GameStatuses } from "../core/settings/settings.js";
import { Position } from "../core/position-game.js";
import { Settings } from "../core/settings/game-settings.js";

export class Game {
    #status = GameStatuses.SETTINGS;
    #numberUtility;
    #settings = new Settings();
    #positions = {
        google: null,
        player1: null,
        player2: null
    }
    #win;
    #misses = 0;
    #gameTimeInterval = null;
    #gameTime = null;
    #observes = [];
    #googleJumpInterval = null;

    subscribe (observerFunction) {
        this.#observes.push(observerFunction);
    }

    #notify () {
        this.#observes.forEach((o) => o())
    }

    constructor(somethingSimilarNumberUtility) {
        this.#numberUtility = somethingSimilarNumberUtility;
    }

    start() {
        if (this.#status !== GameStatuses.SETTINGS) {
            throw new Error("Game must be in Settings before Start");
        }

        this.#status = GameStatuses.IN_PROGRESS; 
        this.#placePlayerToGrid("player1");
        this.#placePlayerToGrid("player2");
        this.#makeGooglejump();

        this.#misses = 0;
        this.#gameTime = 0;

        this.#gameTimeInterval = setInterval(() => {
            this.#gameTime++;
            this.#notify();
        }, 1000);


        this.#googleJumpInterval = setInterval(() => {

            this.#misses++;

            if (this.#misses >= this.#settings.pointsToLose) {
                this.#status = GameStatuses.LOSE;

                clearInterval(this.#gameTimeInterval);
                clearInterval(this.#googleJumpInterval);

                this.#notify();
                return;
            }

            this.#makeGooglejump();
            this.#notify();
        }, this.#settings.googleJumpInterval);

        this.#notify();
    }

    #makeGooglejump() {
        if (this.#status !== GameStatuses.IN_PROGRESS) return;

        let newPosition;


        while (true) {
            newPosition = {
                x: this.#numberUtility.getRandomIntegerNumber(0, this.#settings.gridSize.columnsCount),
                y: this.#numberUtility.getRandomIntegerNumber(0, this.#settings.gridSize.rowsCount)
            };

            const collision = (
                (this.#positions.google &&
                    newPosition.x === this.#positions.google.x &&
                    newPosition.y === this.#positions.google.y) ||
                (this.#positions.player1 &&
                    newPosition.x === this.#positions.player1.x &&
                    newPosition.y === this.#positions.player1.y) ||
                (this.#positions.player2 &&
                    newPosition.x === this.#positions.player2.x &&
                    newPosition.y === this.#positions.player2.y)
            );

            if (!collision) break;
        }

        this.#positions.google = newPosition;
    }

    #placePlayerToGrid(player) {
        let newPosition;

        while (true) {
            newPosition = {
                x: this.#numberUtility.getRandomIntegerNumber(0, this.#settings.gridSize.columnsCount),
                y: this.#numberUtility.getRandomIntegerNumber(0, this.#settings.gridSize.rowsCount)
            };

            if (!this.isCellOccupied(newPosition)) {
                break;
            }
        }

        this.#positions[player] = newPosition;
    }

    get status() {
        return this.#status;
    }

    get googlePosition() {
        return this.#positions.google;
    }

    get player1Position() {
        return this.#positions.player1;
    }

    get player2Position() {
        return this.#positions.player2;
    }

    get gridSize() {
        return this.#settings.gridSize;
    }

    get time() {
        return this.#gameTime;
    }

    get win() {
        return this.#win
    }

    get misses() {
        return this.#misses;
    }

    set gridSize(value) {
        this.#settings.gridSize = value;
        this.#notify();
    }

    get googleJumpInterval() {
        return this.#settings.googleJumpInterval;
    }

    set googleJumpInterval(value) {
        if(typeof value !== "number") {
            throw new TypeError("Arguments must be numbers");
        }

        if(value <= 0) {
            throw new TypeError("Interval must be numbers");
        }

        this.#settings.googleJumpInterval = value;
        this.#notify();
    }

    movePlayer(playerNumber, moveDirection) {
        const position = this.#positions[playerNumber]
        const moves = {
            UP:    { x: 0, y: -1 },
            DOWN:  { x: 0, y: 1 },
            LEFT:  { x: -1, y: 0 },
            RIGHT: { x: 1, y: 0 }
        };

        const move = moves[moveDirection];

        const newPosition = {
            x: position.x + move.x,
            y: position.y + move.y
        };

        if(
            newPosition.x >= this.gridSize.columnsCount || 
            newPosition.x < 0 || 
            newPosition.y >= this.gridSize.rowsCount ||
            newPosition.y < 0

        ) {
            return;
        }

        if (this.isCellOccupied(newPosition, playerNumber)) {
            return; 
        }
    
        this.#positions[playerNumber] = newPosition;
        this.checkWin(playerNumber);

        this.#notify();
    }

    isCellOccupied(position, ignorePlayer) {
        for (const player in this.#positions) {
            if (player === ignorePlayer || player === "google") continue;

            const p = this.#positions[player];

            if (p && p.x === position.x && p.y === position.y) {
                return true;
            }
        }

        return false;
    }

    checkWin(playerNumber) {
        const playerPosition = this.#positions[playerNumber];
        const googlePosition = this.#positions.google;

        if (this.#status !== GameStatuses.IN_PROGRESS) return;

        if(playerPosition.x === googlePosition.x && playerPosition.y === googlePosition.y) {
            this.#win = playerNumber === "player1" ? "Player 1" : "Player 2";

            clearInterval(this.#gameTimeInterval);
            clearInterval(this.#googleJumpInterval);
            this.#status = GameStatuses.WIN;
        }
    }

    restart() {
        clearInterval(this.#gameTimeInterval);
        clearInterval(this.#googleJumpInterval);

        this.#gameTimeInterval = null;
        this.#googleJumpInterval = null;

        this.#status = GameStatuses.SETTINGS;
        this.#win = null;
        this.#misses = 0;
        this.#gameTime = null;

        this.#positions = {
            google: null,
            player1: null,
            player2: null
        };

        this.#notify();
    }
}
