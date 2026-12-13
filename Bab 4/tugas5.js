const fs = require("fs");

// Membaca file nilai.csv
fs.readFile("nilai.csv", "utf8", (err, data) => {
  if (err) {
    console.log("Gagal membaca file:", err.message);
    return;
  }

  // Memisahkan data berdasarkan baris
  let baris = data.trim().split(/\r?\n/);

  // Mengambil judul kolom
  let header = baris[0].split(",");

  // Menampilkan judul tabel
  console.log("\n=== DATA NILAI MAHASISWA ===");
  console.log("--------------------------------");
  console.log(header[0].padEnd(15) + header[1].padEnd(10));
  console.log("--------------------------------");

  // Membaca data setiap baris
  for (let i = 1; i < baris.length; i++) {
    let kolom = baris[i].split(",");

    let nama = kolom[0];
    let nilai = Number(kolom[1]);

    // Menampilkan data dalam bentuk tabel
    console.log(nama.padEnd(15) + nilai.toString().padEnd(10));
  }

  console.log("--------------------------------");
});
