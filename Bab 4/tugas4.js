const fs = require("fs");
const readline = require("readline");

// Membuat interface input terminal
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Meminta nomor baris yang ingin dihapus
rl.question("Masukkan nomor baris yang ingin dihapus: ", (nomor) => {
  const nomorBaris = parseInt(nomor);

  // Membaca isi file data.txt
  fs.readFile("data.txt", "utf8", (err, data) => {
    if (err) {
      console.log("Gagal membaca file:", err.message);
      rl.close();
      return;
    }

    // Memisahkan isi file menjadi beberapa baris
    let baris = data.split(/\r?\n/);

    // Menghapus baris sesuai nomor yang dimasukkan
    if (nomorBaris >= 1 && nomorBaris <= baris.length) {
      baris.splice(nomorBaris - 1, 1);

      // Menggabungkan kembali baris menjadi teks
      let hasil = baris.join("\n");

      // Menulis ulang file data.txt
      fs.writeFile("data.txt", hasil, "utf8", (err) => {
        if (err) {
          console.log("Gagal menulis file:", err.message);
        } else {
          console.log("\nBaris ke-" + nomorBaris + " berhasil dihapus.");
          console.log("Isi file setelah dihapus:");
          console.log(hasil);
        }

        rl.close();
      });
    } else {
      console.log("Nomor baris tidak valid!");
      rl.close();
    }
  });
});
