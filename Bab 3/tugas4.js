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
  console.log("=== PROGRAM DIAGONAL MATRIKS ===");

  const n = parseInt(await tanya("Masukkan ordo matriks: "));

  if (isNaN(n) || n <= 0) {
    console.log("Ordo matriks harus berupa bilangan positif!");
    rl.close();
    return;
  }

  let matriks = [];

  // Input matriks
  console.log("\nMasukkan elemen matriks:");

  for (let i = 0; i < n; i++) {
    let baris = await tanya(`Baris ${i + 1}: `);
    let data = baris.trim().split(/\s+/).map(Number);

    if (data.length !== n || data.some((x) => !Number.isFinite(x))) {
      console.log("Input harus berisi", n, "angka!");
      rl.close();
      return;
    }

    matriks.push(data);
  }

  // Menampilkan matriks
  console.log("\n=== MATRIKS ===");
  console.table(matriks);

  let diagonalUtama = [];
  let diagonalSekunder = [];

  // Mengambil diagonal utama dan sekunder
  for (let i = 0; i < n; i++) {
    diagonalUtama.push(matriks[i][i]);
    diagonalSekunder.push(matriks[i][n - 1 - i]);
  }

  // Menampilkan diagonal utama
  console.log("=== DIAGONAL UTAMA ===");
  console.table(
    diagonalUtama.map((nilai, i) => ({
      Posisi: `a${i + 1}${i + 1}`,
      Nilai: nilai,
    })),
  );

  // Menampilkan diagonal sekunder
  console.log("=== DIAGONAL SEKUNDER ===");
  console.table(
    diagonalSekunder.map((nilai, i) => ({
      Posisi: `a${i + 1}${n - i}`,
      Nilai: nilai,
    })),
  );

  rl.close();
}

main();
