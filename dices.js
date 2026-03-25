"use strict";
/*

À partir de l'HTML fournit, construire une logique de lancée de dés qui
- Récupère l'information de combien de dés doivent être lancés
- Pour chaque dés, choisi un nombre aléatoire entre 1 et 6
- Récupère l'emoji correspondant au nombre aléatoire à l'aide de l'array DICE_EMOJIS
- Concatène chaque emoji dans un unique string en séparant à l'aide d'une virgule
- Calcul la somme totale de tous les dés dans une variable dédiée
- Affiche le string contenant les emojis au sein de la div "dice-display"
- Affiche le total dans la div "total-display"

*/
const DICE_EMOJIS = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
let diceCount = document.getElementById("diceCount");
let diceDisplay = document.getElementById("dice-display");
let totalDisplay = document.getElementById("total-display");
let rollBtn = document.getElementById("roll-btn");
function rollDices() {
    let numbercount = diceCount.valueAsNumber;
    let emojis = [];
    let total = 0;
    for (let i = 0; i < numbercount; i++) {
        let result = Math.floor(Math.random() * 6) + 1;
        emojis.push(DICE_EMOJIS[result - 1]);
        total += result;
    }
    diceDisplay.textContent = emojis.join(",");
    totalDisplay.textContent = "Total = " + total;
}
rollBtn.onclick = rollDices;
