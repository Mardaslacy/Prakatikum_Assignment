
# Program Mencari Pasangan Elemen
# dengan Jumlah Tertentu

array = [1, 4, 6, 3, 2, 5, 8]

x = int(input("Masukkan nilai x = "))

print("Array:", array)
print("Pasangan elemen yang jumlahnya", x, "adalah:")

for i in range(len(array)):
    for j in range(i + 1, len(array)):
        if array[i] + array[j] == x:
            print("(", array[i], ",", array[j], ")", sep="")
