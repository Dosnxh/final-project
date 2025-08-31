const card = document.querySelector("#card");
const scoreboard = document.querySelector(".scoreboard");
const choices = ["✂️", "✊", "📃"];
const buttons = document.querySelectorAll("button");

let playerScore = 0,
  computerScore = 0;
let playerChoice, computerChoice;

// Функция определяет победителя
function decideWinner(player, computer) {
  if (player === computer) return "draw";
  else if (player === "✊" && computer === "✂️") return "player";
  else if (player === "✂️" && computer === "📃") return "player";
  else if (player === "📃" && computer === "✊") return "player";
  else return "computer";
}
// Функция обновления счета
function updateScoreboard() {
  scoreboard.textContent = `Player ${playerScore} - Computer: ${computerScore}`;
}
// Очистка выделения кнопок
function clearSelected() {
  buttons.forEach((btn) => btn.classList.remove("selected"));
}
// включение,выключение кнопок
function disableButtons(value) {
  buttons.forEach((btn) => (btn.disabled = value));
}

function showModal(winner) {
  const modal = document.createElement("div");
  modal.classList.add("modal");

  let message = "";
  let emoji = "";

  if (winner === "player") {
    message = "Ты выиграл!🎉";
    emoji = "🏆";
  } else if (winner === "computer") {
    message = "Компьютер победил!🖥️";
    emoji = "🤖";
  } else {
    message = "Ничья!🤝 ";
    emoji = "⚖️";
  }

  modal.innerHTML = `<div>${emoji} ${message}</div>`;

  const btn = document.createElement("button");
  btn.textContent = "Restart";
  btn.addEventListener("click", () => {
    playerScore = 0;
    computerScore = 0;
    updateScoreboard();
    card.textContent = "❓";
    document.body.removeChild(modal);
    disableButtons(false);
  });

  modal.appendChild(btn);
  document.body.appendChild(modal);
}

function playRound(playerChoice) {
  disableButtons(true);


  buttons.forEach((btn) => {
    if (btn.textContent === playerChoice) {
      btn.classList.add("selected");
    }
  });

  computerChoice = choices[Math.floor(Math.random() * choices.length)];

  card.classList.add("rotate");
  card.classList.add('front');

  setTimeout(() => {
    card.textContent = computerChoice;
    const winner = decideWinner(playerChoice, computerChoice);

    if (winner === "player") playerScore++;
    else if (winner === "computer") computerScore++;
    else if (winner === "draw") {
      playerScore++;
      computerScore++;
    }
    updateScoreboard();
  }, 160);

  setTimeout(() => {
    card.classList.remove("rotate");
    card.classList.remove('front');
    setTimeout(() => {
      card.textContent = "❓";

      //Проверяем есть ли мпобедитель игры
      if (playerScore === 3 || computerScore === 3) {
        let winner = "";
        if (playerScore > computerScore) winner = "player";
        else if (computerScore > playerScore) winner = "computer";
        else winner = "draw";
        showModal(winner);
      } else {
        setTimeout(() => {
          disableButtons(false);
        }, 300);
      }
    }, 160);
    clearSelected();
  }, 2000);
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    playRound(button.textContent);
  });
});
