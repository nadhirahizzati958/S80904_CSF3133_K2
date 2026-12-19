// Store the game status, scores and result history.
let gameStarted = false;
let playerName = "";
let wins = 0;
let losses = 0;
let draws = 0;
let results = [];

// Start the game after checking the player's name.
function startGame() {
    playerName = document.getElementById("playerName").value.trim();

    if (playerName === "") {
        alert("Please enter your name.");
        return;
    }

    gameStarted = true;
    document.getElementById("welcome").innerHTML = "Welcome, " + playerName + "!";
    document.getElementById("startTime").innerHTML = "Game started on: " + new Date();
    document.getElementById("result").innerHTML = "Choose Rock, Paper or Scissors to begin.";
    document.getElementById("result").style.color = "#243746";
    document.getElementById("summary").innerHTML = "";
}

// Return a random computer choice using an array and Math functions.
function getComputerChoice() {
    const choices = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
}

// Play one round, decide the winner and update the page.
function playRound(playerChoice) {
    if (!gameStarted) {
        alert("Click Start Game first.");
        return;
    }

    const computerChoice = getComputerChoice();
    let roundResult;

    // Decide the result for all possible choice combinations.
    if (playerChoice === computerChoice) {
        roundResult = "Draw";
        draws++;
    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "scissors" && computerChoice === "paper") ||
        (playerChoice === "paper" && computerChoice === "rock")
    ) {
        roundResult = "Win";
        wins++;
    } else {
        roundResult = "Lose";
        losses++;
    }

    // Update both images using their src attributes.
    document.getElementById("playerImg").src = playerChoice + ".png";
    document.getElementById("playerImg").alt = "Player choice: " + playerChoice;
    document.getElementById("computerImg").src = computerChoice + ".png";
    document.getElementById("computerImg").alt = "Computer choice: " + computerChoice;

    // Display the result and change its colour.
    const resultElement = document.getElementById("result");
    resultElement.innerHTML = playerName + ": " + playerChoice +
        " | Computer: " + computerChoice + " — " + roundResult;
    if (roundResult === "Win") {
        resultElement.style.color = "green";
    } else if (roundResult === "Lose") {
        resultElement.style.color = "red";
    } else {
        resultElement.style.color = "grey";
    }

    // Update the scoreboard and store this round's result.
    results.push(roundResult);
    document.getElementById("wins").innerHTML = wins;
    document.getElementById("losses").innerHTML = losses;
    document.getElementById("draws").innerHTML = draws;

    // Add the latest round to the history table.
    const roundNumber = results.length;
    document.getElementById("historyBody").innerHTML +=
        "<tr><td>" + roundNumber + "</td><td>" + playerChoice +
        "</td><td>" + computerChoice + "</td><td>" + roundResult + "</td></tr>";

    // Clear the previous summary when a new round is played.
    document.getElementById("summary").innerHTML = "";
}

// Count wins with a for loop and calculate the rounded win percentage.
function showSummary() {
    let totalWins = 0;

    for (let i = 0; i < results.length; i++) {
        if (results[i] === "Win") {
            totalWins++;
        }
    }

    const totalRounds = results.length;
    let winPercentage = 0;

    if (totalRounds > 0) {
        winPercentage = Math.round((totalWins / totalRounds) * 100);
    }

    document.getElementById("summary").innerHTML =
        "You played " + totalRounds + " rounds and won " +
        winPercentage + "% (" + totalWins + " wins).";
}

// Reset all scores, results, history and game information.
function resetGame() {
    gameStarted = false;
    playerName = "";
    wins = 0;
    losses = 0;
    draws = 0;
    results = [];

    document.getElementById("playerName").value = "";
    document.getElementById("welcome").innerHTML = "";
    document.getElementById("wins").innerHTML = "0";
    document.getElementById("losses").innerHTML = "0";
    document.getElementById("draws").innerHTML = "0";
    document.getElementById("historyBody").innerHTML = "";
    document.getElementById("result").innerHTML = "";
    document.getElementById("result").style.color = "#243746";
    document.getElementById("summary").innerHTML = "";
    document.getElementById("startTime").innerHTML = "";
    document.getElementById("playerImg").src = "rock.png";
    document.getElementById("computerImg").src = "rock.png";
}
