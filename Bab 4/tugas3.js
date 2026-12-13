const readline = require("readline");

// Membuat interface input terminal
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Fungsi menghitung karakter terbanyak
function karakterTerbanyak(teks) {
  let frekuensi = {};
  let karakterMaks = "";
  let jumlahMaks = 0;

  // Menghitung frekuensi setiap karakter
  for (let karakter of teks) {
    if (frekuensi[karakter] === undefined) {
      frekuensi[karakter] = 1;
    } else {
      frekuensi[karakter]++;
    }

    // Memeriksa karakter dengan frekuensi terbanyak
    if (frekuensi[karakter] > jumlahMaks) {
      jumlahMaks = frekuensi[karakter];
      karakterMaks = karakter;
    }
  }

  return {
    karakter: karakterMaks,
    jumlah: jumlahMaks,
  };
}

// Meminta input dari pengguna
rl.question("Masukkan sebuah string: ", (teks) => {
  if (teks.length === 0) {
    console.log("String tidak boleh kosong.");
  } else {
    let hasil = karakterTerbanyak(teks);

    console.log("\n=== HASIL PERHITUNGAN ===");
    console.log("String                 : " + teks);
    console.log("Karakter paling sering : " + hasil.karakter);
    console.log("Jumlah kemunculan      : " + hasil.jumlah);
  }

  rl.close();
});
