
const secret = Math.floor(Math.random() * 100) + 1;
let tries = 0;

while (true) {
    const answer = prompt("Your guess, 1 to 100:");

    if (answer === null) {
        console.log("Game stopped");
        break;
    }

    const guess = Number(answer);

    if (Number.isNaN(guess) || guess < 1 || guess > 100) {
        alert("Please guess from 1 to 100");
        continue;
    }

    tries++;

    if (guess < secret) {
        alert("Higher!");
        console.log("Guess:", guess, "Hint: Higher!");
    } else if (guess > secret) {
        alert("Lower!");
        console.log("Guess:", guess, "Hint: Lower!");
    } else {
        let score;

        if (tries >= 1 && tries <= 5) {
            score = "Amazing!";
        } else if (tries <= 8) {
            score = "Good";
        } else {
            score = "Keep practising";
        }

        alert("Correct! You took " + tries + " tries. " + score);
        console.log("Correct! You took", tries, "tries.", score);
        break;
    }
}
