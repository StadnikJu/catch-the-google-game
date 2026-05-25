import { GameStatuses } from "./settings/settings";
import { Position } from "./position-game";
import { Settings } from "./settings/game-settings";

export class Game {
    #status = GameStatuses.SETTINGS;
    #numberUtility;
    #settings = new Settings();
    #positions = {
        google: null,
        player1: null,
        player2: null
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

        setInterval(() => {
            this.#makeGooglejump()
        }, this.#settings.googleJumpInterval);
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
        const newPosition = {
            x: this.#numberUtility.getRandomIntegerNumber(0, this.#settings.gridSize.columnsCount),
            y: this.#numberUtility.getRandomIntegerNumber(0, this.#settings.gridSize.rowsCount)
        }

        this.#positions[player] = newPosition;
    }

    get status() {
        return this.#status;
    }

    get googlePosition() {
        return this.#positions.google;
    }

    get playerPosition() {
        return this.#positions;
    }

    get positions() {
        return this.#positions;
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

    set gridSize(value) {
        this.#settings.gridSize = value;
    }

    get googleJumpInterval() {
        return this.#settings.googleJumpInterval;
    }

    set googleJumpInterval(value) {
        this.#settings.googleJumpInterval = value;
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
    }

    isCellOccupied(position, ignorePlayer) {
        for (const player in this.#positions) {
            if (player === ignorePlayer || player === "google") continue;

            const p = this.#positions[player];

            if (p.x === position.x && p.y === position.y) {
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
            this.#status = GameStatuses.WIN;
        }
    }
}
