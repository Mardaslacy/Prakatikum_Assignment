const readline = require("readline");

// Membuat interface input terminal
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Fungsi untuk mengecek palindrom
function cekPalindrom(teks) {
  // Mengubah menjadi huruf kecil dan menghapus spasi
  let teksBersih = teks.toLowerCase().replace(/\s/g, "");

  // Membalik susunan karakter
  let teksTerbalik = teksBersih.split("").reverse().join("");

  // Membandingkan teks asli dengan teks terbalik
  return teksBersih === teksTerbalik;
}

// Input teks pertama
rl.question("Masukkan teks pertama: ", (teks1) => {
  // Input teks kedua
  rl.question("Masukkan teks kedua: ", (teks2) => {
    console.log("\n=== HASIL PENGECEKAN ===");

    // Mengecek teks pertama
    if (cekPalindrom(teks1)) {
      console.log(`Teks pertama "${teks1}" adalah Palindrom.`);
    } else {
      console.log(`Teks pertama "${teks1}" bukan Palindrom.`);
    }

    // Mengecek teks kedua
    if (cekPalindrom(teks2)) {
      console.log(`Teks kedua "${teks2}" adalah Palindrom.`);
    } else {
      console.log(`Teks kedua "${teks2}" bukan Palindrom.`);
    }

    rl.close();
  });
});
