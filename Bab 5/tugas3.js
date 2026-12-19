function info_mahasiswa(data) {
  console.log("=== INFORMASI MAHASISWA ===");

  for (const [key, value] of Object.entries(data)) {
    console.log(`${key} = ${value}`);
  }
}

// Memanggil fungsi dengan object
info_mahasiswa({
  nama: "Mardas",
  nim: 26053003,
  prodi: "Informatika",
});
