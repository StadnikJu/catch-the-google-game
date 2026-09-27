import { GameStatuses } from "../core/settings/settings.js";

export class View {
  onstart = null;
  onrestart = null;
  onplayermove = null;
  onGridSizeChange = null;

  constructor() {
    document.addEventListener("keyup", (e) => {
      switch (e.code) {
        case "ArrowUp":
          this.onplayermove?.("player1", "UP");
          break;
        case "ArrowDown":
          this.onplayermove?.("player1", "DOWN");
          break;
        case "ArrowLeft":
          this.onplayermove?.("player1", "LEFT");
          break;
        case "ArrowRight":
          this.onplayermove?.("player1", "RIGHT");
          break;
        case "KeyW":
          this.onplayermove?.("player2", "UP");
          break;
        case "KeyS":
          this.onplayermove?.("player2", "DOWN");
          break;
        case "KeyA":
          this.onplayermove?.("player2", "LEFT");
          break;
        case "KeyD":
          this.onplayermove?.("player2", "RIGHT");
          break;
        default:
          return;
      }
    });
  }

  render(dto) {
    const rootElement = document.getElementById("root");

    rootElement.innerHTML = "";

    if (dto.status !== GameStatuses.IN_PROGRESS && dto.status !== GameStatuses.SETTINGS) {
      const result = new ResultComponent({onrestart: this.onrestart});
      rootElement.append(result.render(dto))
    }

    if (dto.status === GameStatuses.SETTINGS) {
      const settingsComponent = new SettingsComponent({
        onstart: this.onstart,
        onGridSizeChange: this.onGridSizeChange,
      });
      const settingsElement = settingsComponent.render(dto);
      rootElement.append(settingsElement);
    } else if (dto.status === GameStatuses.IN_PROGRESS) {
      const gameComponent = new GameComponent({
        onplayermove: this.onplayermove,
      });
      const gameElement = gameComponent.render(dto);
      rootElement.append(gameElement);
    }
  }
}

class SettingsComponent {
  #props;

  constructor(props) {
    this.#props = props;
  }

  render(dto) {
    const container = document.createElement("section");
    container.classList.add("container");

    const button = document.createElement("button");
    button.classList.add("button", "main-button");

    button.append("START GAME");
    button.onclick = () => {
      this.#props?.onstart?.();
    };

    const chooseComponent = new ContainerChoose({
      onGridSizeChange: this.#props?.onGridSizeChange
    });
    const chooseElement = chooseComponent.render(dto);

    const mainElements = document.createElement("div");
    mainElements.classList.add("main-elements");

    mainElements.append(button);

    container.append(chooseElement);
    container.append(mainElements);

    return container;
  }
}

class GridComponent {
  render(dto) {
    const container = document.createElement("table");
    container.classList.add("table");

    for (let y = 0; y < dto.gridSize.rowsCount; y++) {
      const row = document.createElement("tr");

      for (let x = 0; x < dto.gridSize.columnsCount; x++) {
        const cell = document.createElement("td");
        cell.classList.add("cell");

        if (dto.player1Position.x === x && dto.player1Position.y === y) {
          const img = document.createElement("img");
          img.src = "../img/icon/person1.svg";
          img.alt = "Player";
          cell.append(img);
        } else if (dto.player2Position.x === x && dto.player2Position.y === y) {
          const img = document.createElement("img");
          img.src = "../img/icon/person2.svg";
          img.alt = "Player";
          cell.append(img);
        } else if (dto.googlePosition.x === x && dto.googlePosition.y === y) {
          const img = document.createElement("img");
          img.src = "../img/icon/google.svg";
          img.alt = "Google";
          cell.append(img);
        }

        row.append(cell);
      }

      container.append(row);
    }

    return container;
  }
}

class ContainerChoose {
  #props;

  constructor(props) {
    this.#props = props;
  }

  render(dto) {
    const container = document.createElement("div");
    container.classList.add("top-items");

    // Grid size
    container.append(
      this.#createSelect("Grid size", "01", ["4x4", "5x5", "7x7", "8x8"], dto),
    );

    // Points to win
    container.append(
      this.#createSelect("Points to win", "02", ["4", "5", "7", "8"], dto),
    );

    // Points to lose
    container.append(
      this.#createSelect("Points to lose", "03", ["1", "2", "3", "4"], dto),
    );

    // Sound
    const switchButton = document.createElement("div");
    switchButton.classList.add("switch-button");

    const label = document.createElement("label");
    label.textContent = "Sound on";

    const button = document.createElement("button");
    button.classList.add("toggle");

    const slider = document.createElement("span");
    slider.classList.add("icon-slider");

    button.append(slider);

    switchButton.append(label, button);

    container.append(switchButton);

    return container;
  }

  #createSelect(labelText, id, options, dto) {
    const line = document.createElement("div");
    line.classList.add("line");

    const label = document.createElement("label");
    label.setAttribute("for", id);
    label.textContent = labelText;

    const select = document.createElement("select");
    select.onchange = ()=> {
      const [columns, rows] = select.value.split("x").map(Number);

      this.#props?.onGridSizeChange?.({
        columnsCount: columns,
        rowsCount: rows
      });
    }
    select.id = id;
    select.name = "select";

    options.forEach((optionText) => {
      const option = document.createElement("option");
      option.value = optionText;
      option.textContent = optionText;

      select.append(option);
    });

    if (id === "01") {
      select.value = `${dto.gridSize.columnsCount}x${dto.gridSize.rowsCount}`;
    }

    line.append(label, select);

    if(dto.status === GameStatuses.IN_PROGRESS) {
      select.disabled = true;
    }

    return line;
  }
}

class GameComponent {
  #props;

  constructor(props) {
    this.#props = props;
  }

  render(dto) {
    const container = document.createElement("section");
    container.classList.add("container");

    const chooseComponent = new ContainerChoose({
      onGridSizeChange: this.#props?.onGridSizeChange
    });
    const timeComponent = document.createElement("p");
    timeComponent.textContent = dto.timeWin;
    const gridComponent = new GridComponent(this.#props);

    const chooseElement = chooseComponent.render(dto);
    const gridElement = gridComponent.render(dto);

    container.append(chooseElement, timeComponent, gridElement);

    return container;
  }
}

class ResultComponent {
  #props;

  constructor(props) {
    this.#props = props;
  }

  render(dto) {
    const modal = document.createElement("div");
    modal.classList.add("modal");

    const decoration = document.createElement("div");
    decoration.classList.add("modal-decoration");

    if (dto.status === GameStatuses.WIN) {
      const img = document.createElement("img");
      img.src = "../img/icon/win.svg";
      img.alt = "WIN";
      decoration.append(img);
    } else {
      const img = document.createElement("img");
      img.src = "../img/icon/lossIcon.svg";
      img.alt = "LOS";
      decoration.append(img);
    }

    const modalElements = document.createElement("div");
    modalElements.classList.add("modal-elements");

    const title = document.createElement("h2");
    title.classList.add("title-modal");
    title.textContent = dto.status === GameStatuses.WIN ? `${dto.winPlayer}`: "YOU LOSE";

    const text = document.createElement("p");
    text.classList.add("text-modal");
    text.textContent = dto.status === GameStatuses.WIN ? `You caught Google! ${dto.timeWin}` : "Google escaped!";

    const button = document.createElement("button");
    button.classList.add("button");
    button.textContent = "Play again";

    button.onclick = () => {
      this.#props?.onrestart?.();
    };

    modalElements.append(title);
    modalElements.append(text);
    modalElements.append(button);

    modal.append(decoration);
    modal.append(modalElements);

    return modal;
  }
}
