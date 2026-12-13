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
  console.log("=== PROGRAM MATRIKS SEGITIGA BAWAH ===");

  // Input ukuran matriks
  const n = parseInt(await tanya("Masukkan ukuran matriks: "));

  if (isNaN(n) || n <= 0) {
    console.log("Ukuran matriks harus berupa bilangan positif!");
    rl.close();
    return;
  }

  // Membuat array dua dimensi
  let matriks = Array.from({ length: n }, () => Array(n).fill(0));

  // Mengisi elemen matriks bagian segitiga bawah
  for (let i = 0; i < n; i++) {
    for (let j = 0; j <= i; j++) {
      const nilai = parseInt(
        await tanya(`Masukkan elemen [${i + 1}][${j + 1}]: `),
      );

      if (isNaN(nilai)) {
        console.log("Input harus berupa angka!");
        rl.close();
        return;
      }

      matriks[i][j] = nilai;
    }
  }

  // Menampilkan hasil matriks
  console.log("\n=== HASIL MATRIKS SEGITIGA BAWAH ===");
  console.table(matriks);

  rl.close();
}

main();
