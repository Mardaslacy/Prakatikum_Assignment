
# Tugas 4: Menampilkan Deretan Angka
# Menggunakan Perulangan For Bersarang

# POLA 1
print("POLA 1")

for i in range(1, 11):
    print(" " * (10 - i), end="")
    for j in range(1, 2 * i):
        print(j % 10, end=" ")
    print()

print()

# POLA 2
print("POLA 2")

for i in range(10, 0, -1):
    for j in range(i, 0, -1):
        print(j, end=" ")
    print()

print()

# POLA 3
print("POLA 3")

for i in range(1, 11):
    for j in range(i):
        print(i, end=" ")
    print()

print()

# POLA 4
print("POLA 4")

for i in range(10, 0, -1):
    for j in range(1, i + 1):
        print(j, end=" ")
    print()
