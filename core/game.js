import { GameStatuses } from "./game-statuses";

export class Game {
    #status = GameStatuses.SETTINGS;
    #googlePosition = null;
    #numberUtility;

    constructor(somethingSimilarNumberUtility) {
        this.#numberUtility = somethingSimilarNumberUtility;
    }

    #settings = {
        gridSize: {
            columnsCount: 4,
            rowsCount: 4
        },
        googleJumpInterval: 100
    }

    /**
     * Sets the Google jump interval for the settings.
     *
     * @param {number} newValue - The new interval value to set. Must be a positive number.
     * @throws {TypeError} If newValue is not a number.
     * @throws {TypeError} If newValue is less than or equal to 0.
     */

    set googleJumpInterval(newValue) {
        if(typeof newValue !== "number") {
            throw new TypeError("Argument must be number");
        }

        if(newValue <= 0) {
            throw new TypeError("Interval must be number");
        }

        this.#settings.googleJumpInterval = newValue;
    }

    start() {
        if (this.#status !== GameStatuses.SETTINGS) {
            throw new Error("Game must be in Settings before Start");
        }

        this.#status = GameStatuses.IN_PROGRESS;   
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
