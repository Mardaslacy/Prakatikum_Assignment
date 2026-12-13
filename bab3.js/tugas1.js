// Matriks awal
let matriks = [
  [4, 3, 7, 2],
  [6, 1, 5, 0],
  [4, 7, 9, 3],
  [2, 2, 5, 6],
];

// Menampilkan matriks awal
console.log("Matriks awal:");
console.table(matriks);

// Menggeser baris secara melingkar ke bawah
let barisTerakhir = matriks.pop();
matriks.unshift(barisTerakhir);

// Menampilkan matriks akhir
console.log("Matriks akhir:");
console.table(matriks);
