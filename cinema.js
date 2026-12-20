//კინოს ბილეთები
const age = 16;
const isStudent = true;
let price;

if (age < 12) {
  price = 5;
} else if (isStudent) {
  price = 7;
} else {
  price = 10;
}

console.log(`Ticket: ${price} GEL`);

console.log(age < 18 ? "Enjoy the cartoon!" : "Enjoy the movie!");