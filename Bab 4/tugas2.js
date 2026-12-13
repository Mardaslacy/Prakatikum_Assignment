const readline = require("readline");

// Membuat interface input terminal
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Fungsi untuk menghitung jumlah kata
function hitungKata(teks) {
  // Menghapus spasi di awal dan akhir
  teks = teks.trim();

  // Jika input kosong, jumlah kata adalah 0
  if (teks === "") {
    return 0;
  }

  // Memisahkan kata berdasarkan spasi
  let kata = teks.split(/\s+/);

  // Menghitung jumlah kata
  return kata.length;
}

// Meminta input dari pengguna
rl.question("Masukkan sebuah kalimat: ", (teks) => {
  // Memanggil fungsi hitungKata
  let jumlah = hitungKata(teks);

  // Menampilkan hasil
  console.log("\n=== HASIL PERHITUNGAN ===");
  console.log("Kalimat       : " + teks);
  console.log("Jumlah kata   : " + jumlah);

  rl.close();
});
