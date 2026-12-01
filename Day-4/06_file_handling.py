with open("students.txt", "w") as file:
    file.write("Gayatri, 85\n")

with open("students.txt", "r") as file:
    data = file.read()
    print(data)
