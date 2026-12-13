
def hitung_total_waktu(waktu_standar: int, jumlah_sulit: int, jumlah_mudah: int) -> int:
    total_soal = jumlah_sulit + jumlah_mudah
    waktu_dasar = total_soal * waktu_standar
    tambahan_sulit = jumlah_sulit * 30
    tambahan_mudah = jumlah_mudah * 10
    return waktu_dasar + tambahan_sulit + tambahan_mudah


def main() -> None:
    print("=== Kalkulator Estimasi Waktu Lembar Kerja Matematika ===")

    while True:
        try:
            waktu_standar = int(input("Masukkan waktu pengerjaan standar per soal (detik): "))
            jumlah_sulit = int(input("Masukkan jumlah soal sulit: "))
            jumlah_mudah = int(input("Masukkan jumlah soal mudah: "))

            if waktu_standar < 0 or jumlah_sulit < 0 or jumlah_mudah < 0:
                print("Nilai tidak boleh negatif. Silakan coba lagi.\n")
                continue
            break
        except ValueError:
            print("Input harus berupa bilangan bulat. Silakan coba lagi.\n")

    total_detik = hitung_total_waktu(waktu_standar, jumlah_sulit, jumlah_mudah)
    print(f"\nJumlah detik yang diperlukan untuk menyelesaikan lembar kerja: {total_detik} detik.")


if __name__ == "__main__":
    main()
