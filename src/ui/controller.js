export class Controller {
    #view;
    #model;

    constructor(view, game) {
        this.#view = view;
        this.#model = game;

        this.#model.subscribe(() => {
            this.#render();
        })

        this.#view.onstart = () => {
            this.#model.start();
        }

        this.#view.onplayermove = (playerNumber, direction) => {
            this.#model.movePlayer(playerNumber, direction);
        }

        this.#view.onrestart = () => {
            this.#model.restart()
        }

        this.#view.onGridSizeChange = (gridSize) => {
            this.#model.gridSize = gridSize;
        }; 
    }

    init() {
        this.#render();
    }

    #formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${String(minutes).padStart(2, '0')} : ${String(secs).padStart(2, '0')}`;
    }

    #render() {
        const dto = {
            status: this.#model.status,
            gridSize: this.#model.gridSize,
            googlePosition: this.#model.googlePosition,
            player1Position: this.#model.player1Position,
            player2Position: this.#model.player2Position,
            winPlayer: this.#model.win,
            timeWin: this.#formatTime(this.#model.time)
        }
        this.#view.render(dto);
    }
}
