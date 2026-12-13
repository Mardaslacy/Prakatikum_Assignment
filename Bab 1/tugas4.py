
print("Pilih jenis pembayaran!")
print("1. Tunai")
print("2. Kredit")
jenis = int(input("Masukkan kode jenis pembayaran yang dipilih = "))

print("\nPilih Tipe!")
print("1. Tipe 36")
print("2. Tipe 45")
tipe = int(input("Masukkan kode tipe rumah yang dipilih = "))

if tipe == 1:
    harga = 250000000
    admin = 0.02
    nama = "Tipe 36"
elif tipe == 2:
    harga = 300000000
    admin = 0.025
    nama = "Tipe 45"
else:
    print("Kode tipe rumah tidak valid!")
    exit()

if jenis == 1:
    print("\nTipe rumah yang dipilih adalah", nama,
          "dengan pembayaran tunai")

    print("Harga pokok rumah = Rp", harga)

    biaya_admin = int(harga * admin)
    total = harga + biaya_admin

    print("\nDetail Pembayaran")
    print("Biaya administrasi = Rp", biaya_admin)
    print("Total pembayaran = Rp", total)

elif jenis == 2:
    print("\nTipe rumah yang dipilih adalah", nama,
          "dengan pembayaran kredit")

    print("Harga pokok rumah = Rp", harga)

    dp = int(input("Masukkan uang muka = Rp "))
    tahun = int(input("Masukkan jangka cicilan dalam tahun = "))

    if dp < 0 or dp >= harga or tahun <= 0:
        print("Input uang muka atau jangka cicilan tidak valid!")
        exit()

    biaya_admin = int(harga * admin)

    hutang = harga - dp
    jumlah_bulan = tahun * 12

    bunga = int(hutang * 0.01)
    cicilan_pokok = int(hutang / jumlah_bulan)

    angsuran = cicilan_pokok + bunga

    total = dp + biaya_admin + (angsuran * jumlah_bulan)

    print("\nDetail Pembayaran")
    print("Biaya administrasi = Rp", biaya_admin)
    print("Bunga per bulan = Rp", bunga)
    print("Angsuran yang dibayar tiap bulan = Rp", angsuran)
    print("Total pembayaran = Rp", total)

else:
    print("Kode jenis pembayaran tidak valid!")
