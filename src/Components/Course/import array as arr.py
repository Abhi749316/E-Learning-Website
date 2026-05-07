import array as arr

a = arr.array('i', [1, 2, 3, 4, 5])
print("Array:", a)

a.append(6)
print("After append:", a)

a.remove(3)
print("After remove:", a)