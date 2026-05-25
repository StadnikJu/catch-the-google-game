import { GridSettings } from "./grid-settings";
import { GoogleSettings } from "./google-settings";

export class Settings {
    #grid;
    #google;

    constructor() {
        this.#grid = new GridSettings(4, 4);
        this.#google = new GoogleSettings(100);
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
}
