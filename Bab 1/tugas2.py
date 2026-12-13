
def hitung_kebutuhan_pupuk(luas_ha: float) -> dict:
    # Dosis per 1 hektar dalam kilogram (1,5 ton = 1.500 kg)
    dosis_per_ha = {
        "Pupuk Kandang": 1500.0,
        "Pupuk Urea": 200.0,
        "Pupuk TSP": 80.0,
        "Pupuk KCL": 50.0,
    }

    # Harga per kilogram dalam Rupiah
    harga_per_kg = {
        "Pupuk Kandang": 2000,
        "Pupuk Urea": 9500,
        "Pupuk TSP": 13000,
        "Pupuk KCL": 14500,
    }

    rincian = []
    total_kg = 0.0
    total_biaya = 0.0

    for jenis, dosis in dosis_per_ha.items():
        jumlah_kg = dosis * luas_ha
        biaya = jumlah_kg * harga_per_kg[jenis]
        total_kg += jumlah_kg
        total_biaya += biaya
        rincian.append((jenis, jumlah_kg, harga_per_kg[jenis], biaya))

    return {
        "rincian": rincian,
        "total_kg": total_kg,
        "total_biaya": total_biaya,
    }


def format_angka(nilai: float) -> str:
    if nilai.is_integer():
        return f"{int(nilai):,}".replace(",", ".")
    return f"{nilai:,.2f}".replace(",", "X").replace(".", ",").replace("X", ".")


def main() -> None:
    print("=== KALKULATOR KEBUTUHAN & BIAYA PUPUK JAGUNG ===")

    while True:
        luas_input = input("Masukkan luas kebun jagung (Y hektar): ").strip().replace(",", ".")

        try:
            luas_ha = float(luas_input)
            if luas_ha <= 0:
                print("Luas kebun harus lebih besar dari 0. Coba lagi.\n")
                continue
            break
        except ValueError:
            print("Input tidak valid. Masukkan angka (contoh: 2 atau 1.5).\n")

    hasil = hitung_kebutuhan_pupuk(luas_ha)

    print(f"\nHasil untuk {format_angka(luas_ha)} hektar kebun jagung:")
    print("-" * 68)
    print(f"{'Jenis Pupuk':<16} | {'Jumlah (kg)':>12} | {'Harga/kg':>12} | {'Biaya (Rp)':>18}")
    print("-" * 68)

    for jenis, jumlah_kg, harga, biaya in hasil["rincian"]:
        print(
            f"{jenis:<16} | {format_angka(jumlah_kg):>12} | "
            f"{format_angka(harga):>12} | {format_angka(biaya):>18}"
        )

    print("-" * 68)
    print(f"Total berat pupuk : {format_angka(hasil['total_kg'])} kg")
    print(f"Total biaya pupuk : Rp {format_angka(hasil['total_biaya'])}")


if __name__ == "__main__":
    main()
