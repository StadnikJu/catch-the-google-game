
export class GameProxy {
    #observes = [];
    #socket = null;
    #stateCache = null;

    subscribe (observerFunction) {
        this.#observes.push(observerFunction);
    }

    #notify () {
        this.#observes.forEach((o) => o())
    }

    constructor(somethingSimilarNumberUtility) {
        debugger
        this.#socket = new WebSocket("ws://localhost:8080");
        this.#socket.addEventListener("message", (event) => {
            debugger
            const receivedData = JSON.parse(event.data);
            this.#stateCache = receivedData;
            this.#notify()
        });
    }

    start() {
        const action = {type: "start"}
        this.#socket.send(JSON.stringify(action));
    }

    get initialized() {
        return this.#stateCache !== null;
    }

    get status() {
        return this.#stateCache.status;
    }

    get googlePosition() {
        return this.#stateCache.googlePosition;
    }

    get player1Position() {
        return this.#stateCache.player1Position;
    }

    get player2Position() {
        return this.#stateCache.player2Position;
    }

    get gridSize() {
        return this.#stateCache.gridSize;
    }

    // 8
    get time() {

    }

    // 9
    get win() {
        
    }

    // 10
    get misses() {
        
    }

    // 11
    get googleJumpInterval() {
        
    }

    // 1
    set googleJumpInterval(value) {
       
    }

    // 12
    set gridSize(value) {

    }

    movePlayer(playerNumber, moveDirection) {
        const action = {type: "move-player", payload: {playerNumber, moveDirection}}
        this.#socket.send(JSON.stringify(action));
    }

    isCellOccupied(position, ignorePlayer) {
        const action = {type: "cell-occupied", payload: {position, ignorePlayer}}
        this.#socket.send(JSON.stringify(action));
    }

    checkWin(playerNumber) {
        const action = {type: "check-win", payload: {playerNumber}}
        this.#socket.send(JSON.stringify(action));
    }

    restart() {
        const action = {type: "restart"}
        this.#socket.send(JSON.stringify(action));
    }
}
