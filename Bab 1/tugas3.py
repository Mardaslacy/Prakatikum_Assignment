
NAMA_BULAN = {
    1: "Januari",
    2: "Februari",
    3: "Maret",
    4: "April",
    5: "Mei",
    6: "Juni",
    7: "Juli",
    8: "Agustus",
    9: "September",
    10: "Oktober",
    11: "November",
    12: "Desember"
}


def adalah_tahun_kabisat(tahun: int) -> bool:
    return (tahun % 400 == 0) or (tahun % 4 == 0 and tahun % 100 != 0)


def hitung_jumlah_hari(bulan: int, tahun: int) -> int:
    if bulan in (1, 3, 5, 7, 8, 10, 12):
        return 31
    if bulan in (4, 6, 9, 11):
        return 30
    if bulan == 2:
        return 29 if adalah_tahun_kabisat(tahun) else 28
    raise ValueError("Nomor bulan harus antara 1 sampai 12.")


def baca_bilangan_bulat(pesan: str, batas_min: int | None = None, batas_max: int | None = None) -> int:
    while True:
        raw = input(pesan).strip()
        try:
            nilai = int(raw)
            if batas_min is not None and nilai < batas_min:
                print(f"Nilai minimal adalah {batas_min}. Coba lagi.")
                continue
            if batas_max is not None and nilai > batas_max:
                print(f"Nilai maksimal adalah {batas_max}. Coba lagi.")
                continue
            return nilai
        except ValueError:
            print("Input harus berupa bilangan bulat. Coba lagi.")


def main() -> None:
    tahun = baca_bilangan_bulat("Masukkan tahun: ", batas_min=1)
    bulan = baca_bilangan_bulat("Masukkan bulan: ", batas_min=1, batas_max=12)

    jumlah_hari = hitung_jumlah_hari(bulan, tahun)
    nama_bulan = NAMA_BULAN[bulan]
    print(f"Jumlah hari di bulan {nama_bulan} tahun {tahun} adalah {jumlah_hari}.")


if __name__ == "__main__":
    main()
