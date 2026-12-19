const readline = require("readline");

// Membuat input terminal
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Fungsi Higher-Order Function
function jalankan(f, x) {
  return f(x);
}

// Fungsi untuk menghitung nilai absolut
function nilaiAbsolut(angka) {
  return Math.abs(angka);
}

// Meminta input angka
rl.question("Masukkan angka: ", function (input) {
  const angka = Number(input);

  if (!Number.isFinite(angka)) {
    console.log("Input harus berupa angka!");
  } else {
    const hasil = jalankan(nilaiAbsolut, angka);

    console.log("Nilai absolut dari", angka, "adalah", hasil);
  }

  rl.close();
});
