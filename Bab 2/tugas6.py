
# Program Rotasi Array ke Kanan

array = [1, 2, 3, 4, 5, 6, 7]

k = int(input("Masukkan jumlah rotasi (k) = "))

print("Array sebelum rotasi:", array)

# Menghitung panjang array
n = len(array)

# Menghitung rotasi
if n > 0:
    k = k % n

    # Melakukan rotasi ke kanan
    array = array[-k:] + array[:-k] if k != 0 else array

print("Array setelah rotasi:", array)
