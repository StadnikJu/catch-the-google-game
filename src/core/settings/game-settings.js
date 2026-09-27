import { GridSettings } from "./grid-settings.js";
import { GoogleSettings } from "./google-settings.js";

export class Settings {
    #grid;
    #google;
    #pointsToLose;

    constructor() {
        this.#grid = new GridSettings(4, 4);
        this.#google = new GoogleSettings(1000);
        this.#pointsToLose = 7;
    }

    get grid() {
        return this.#grid;
    }

    get google() {
        return this.#google;
    }

    get gridSize() {
        return this.#grid;
    }

    set gridSize(value) {
        if (value && typeof value === "object" && "columnsCount" in value && "rowsCount" in value) {
            this.#grid.columnsCount = value.columnsCount;
            this.#grid.rowsCount = value.rowsCount;
            return;
        }

        if (value instanceof GridSettings) {
            this.#grid = value;
            return;
        }

        throw new TypeError("Invalid gridSize value");
    }

    get googleJumpInterval() {
        return this.#google.googleJumpInterval;
    }

    set googleJumpInterval(value) {
        this.#google.googleJumpInterval = value;
    }

    get pointsToLose() {
        return this.#pointsToLose;
    }

    set pointsToLose(value) {
        this.#pointsToLose = value;
    }
}
