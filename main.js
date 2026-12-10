console.log('Mäng algas');

const playerName = 'panda';

console.log(playerName);

let playerX = 1;

let playerY = 1;

console.log(playerName + " on asukohal x= " + playerX + " y= " + playerY);

const map = [

    "###########",

    "#...#.....#",

    "#...#.....#",

    "#...#..T..#",

    "#...#.....#",

    "#...#.....#",

    "###########",

];

const board = document.getElementById("board");

board.style.gridTemplateColumns = "repeat(" + map[0].length + ", 48px)";

for (let y = 0; y < map.length; y++) {

    const row = map[y];

    for (let x = 0; x < row.length; x++) {

        const tile = row[x];

        const cell = document.createElement("div");

        cell.className = "cell";

        if (tile === "#") {

            cell.classList.add("wall");

        }

        if (tile === "T") {

            cell.textContent = "💎";

        }

        if (x === playerX && y === playerY) {

            cell.textContent = "🤠";

        }

        board.appendChild(cell);

    }

}
 