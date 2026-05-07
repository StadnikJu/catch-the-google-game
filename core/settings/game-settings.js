import { GridSettings } from "./grid-settings";
import { GoogleSettings } from "./game-settings";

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
}
