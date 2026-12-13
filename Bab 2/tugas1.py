
# Program Menghitung Nilai Rata-Rata

N = int(input("Masukkan jumlah bilangan: "))

total = 0

for i in range(N):
    bilangan = float(input(f"Masukkan bilangan ke-{i+1}: "))
    total += bilangan

rata_rata = total / N

print("Jumlah seluruh bilangan =", total)
print("Nilai rata-rata =", rata_rata)
