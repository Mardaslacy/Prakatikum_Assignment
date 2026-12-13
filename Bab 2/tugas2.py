
# Program Menampilkan Deret Bilangan Genap
# Dari 10 sampai 100 kecuali kelipatan 4

jumlah = 0

print("Deret bilangan genap dari 10 sampai 100:")
 
for bilangan in range(10, 101, 2):
    if bilangan % 4 != 0:
        print(bilangan, end=" ")
        jumlah += 1

print("\nJumlah bilangan genap dari 10 sampai 100 yang bukan kelipatan 4 adalah", jumlah)
