console.log('Mäng algas');
const playerName = 'panda';
console.log(playerName);
let playerX = 2;
let playerY = 0;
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
for (let y = 0; y < map.length; y++) {
   const row = map[y];
   for (let x = 0; x < row.length; x++) {
       const tile = row[x];
       console.log("x = " + x + ", y = " + y + ": " + tile);
   }
}
