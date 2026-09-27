export class GoogleSettings {
    #googleJumpInterval;

    constructor(googleJumpInterval) {
        this.googleJumpInterval = googleJumpInterval;
    }

    /**
     * Sets the Google jump interval for the settings.
     *
     * @param {number} newValue - The new interval value to set. Must be a positive number.
     * @throws {TypeError} If newValue is not a number.
     * @throws {TypeError} If newValue is less than or equal to 0.
     */

    set googleJumpInterval(newValue) {
        if (typeof newValue !== "number") {
            throw new TypeError("Argument must be number");
        }

        if (newValue <= 0) {
            throw new RangeError("Interval must be greater than 0");
        }

        this.#googleJumpInterval = newValue;
    }

    get googleJumpInterval() {
        return this.#googleJumpInterval;
    }
}