/*//STEGEN
let dice = 0;
let value = 1;
let totThrow = 0;

function diceRoll() {
	dice = Math.floor(Math.random() * 6 + 1);
	totThrow++;
	console.log("tärningens värde: " + dice);
	console.log("Total antal kast: " + totThrow);
	return dice;
}

while (value <= 6) {
	diceRoll();

	if (dice === value) {
		console.log("du fick rätt nr!");
		value++;
	}
}
*/

//KNOCK OUT
let dice1 = 0;
let dice2 = 0;
let knockout = Number(prompt("Skriv din knockout siffra, 6, 7, 8, 9"));
let playScore = Number(prompt("Vilken total poäng vill du komma upp till?"));

function diceRoll() {
	dice1 = Math.floor(Math.random() * 6 + 1);
	dice2 = Math.floor(Math.random() * 6 + 1);
	console.log(dice1, dice2);
	return dice1 + dice2;
}

diceRoll();
