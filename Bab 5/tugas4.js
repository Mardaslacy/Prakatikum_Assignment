const readline = require("readline");

// Membuat input terminal
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Fungsi operasi
function operasi(a, b) {
  const penjumlahan = a + b;
  const pengurangan = a - b;
  const perkalian = a * b;

  return {
    penjumlahan,
    pengurangan,
    perkalian,
  };
}

// Meminta input angka pertama
rl.question("Masukkan angka pertama: ", function (input1) {
  const a = Number(input1);

  // Meminta input angka kedua
  rl.question("Masukkan angka kedua: ", function (input2) {
    const b = Number(input2);

    if (!Number.isFinite(a) || !Number.isFinite(b)) {
      console.log("Input harus berupa angka!");
    } else {
      const hasil = operasi(a, b);

      console.log("\n=== HASIL OPERASI ===");
      console.log("Penjumlahan :", hasil.penjumlahan);
      console.log("Pengurangan :", hasil.pengurangan);
      console.log("Perkalian   :", hasil.perkalian);
    }

    rl.close();
  });
});
