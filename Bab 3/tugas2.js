const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function tanya(pertanyaan) {
  return new Promise((resolve) => {
    rl.question(pertanyaan, resolve);
  });
}

async function main() {
  console.log("=== PROGRAM PENJUMLAHAN MATRIKS ===\n");

  const baris = Number(await tanya("Masukkan jumlah baris: "));
  const kolom = Number(await tanya("Masukkan jumlah kolom: "));

  if (
    !Number.isInteger(baris) ||
    baris <= 0 ||
    !Number.isInteger(kolom) ||
    kolom <= 0
  ) {
    console.log("Jumlah baris dan kolom harus bilangan bulat positif!");
    rl.close();
    return;
  }

  let matriks = [];

  // Input elemen matriks
  for (let i = 0; i < baris; i++) {
    let data = await tanya(`Masukkan elemen baris ke-${i + 1}: `);

    let angka = data.trim().split(/\s+/).map(Number);

    if (angka.length !== kolom || angka.some((x) => !Number.isFinite(x))) {
      console.log("Input tidak valid! Jumlah elemen harus sesuai kolom.");
      rl.close();
      return;
    }

    matriks.push(angka);
  }

  // Membuat matriks hasil dengan tambahan baris dan kolom
  let hasil = Array.from({ length: baris + 1 }, () => Array(kolom + 1).fill(0));

  // Mengisi matriks dan menghitung jumlah baris serta kolom
  for (let i = 0; i < baris; i++) {
    for (let j = 0; j < kolom; j++) {
      hasil[i][j] = matriks[i][j];

      // Jumlah setiap baris
      hasil[i][kolom] += matriks[i][j];

      // Jumlah setiap kolom
      hasil[baris][j] += matriks[i][j];
    }
  }

  // Menampilkan hasil matriks
  console.log("\n=== HASIL PENJUMLAHAN MATRIKS ===\n");

  for (let i = 0; i <= baris; i++) {
    let output = "";

    for (let j = 0; j <= kolom; j++) {
      if (i === baris && j === kolom) {
        output += " ";
      } else {
        output += String(hasil[i][j]).padStart(5, " ");
      }
    }

    console.log(output);
  }

  rl.close();
}

main();
