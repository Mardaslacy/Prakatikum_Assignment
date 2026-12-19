const readline = require("readline");

// Membuat input terminal
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Fungsi rekursif faktorial
function faktorial(n) {
  if (n === 0 || n === 1) {
    return 1;
  }

  return n * faktorial(n - 1);
}

// Meminta input angka
rl.question("Masukkan angka: ", function (input) {
  const n = Number(input);

  if (!Number.isInteger(n) || n < 0 || n > 170) {
    console.log("Masukkan bilangan bulat dari 0 sampai 170!");
  } else {
    console.log(`Faktorial dari ${n} adalah ${faktorial(n)}`);
  }

  rl.close();
});
