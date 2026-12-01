students = []


def add_student():
    try:
        student_id = int(input("Enter student ID: "))
        name = input("Enter student name: ")
        marks = float(input("Enter marks: "))

        student = {"id": student_id, "name": name, "marks": marks}
        students.append(student)
        print("Student record added.")

    except ValueError:
        print("Please enter a valid ID and marks.")


def search_student():
    value = input("Enter student ID or name: ")

    for student in students:
        if value == str(student["id"]) or value.lower() == student["name"].lower():
            print(student)
            return

    print("Record not found.")


def sort_students():
    print("1. Sort by name")
    print("2. Sort by marks")
    choice = input("Enter choice: ")

    if choice == "1":
        result = sorted(students, key=lambda x: x["name"])
    elif choice == "2":
        result = sorted(students, key=lambda x: x["marks"])
    else:
        print("Invalid choice.")
        return

    for student in result:
        print(student)


def save_records():
    with open("students.txt", "w") as file:
        for student in students:
            file.write(str(student) + "\n")
    print("Records saved.")


while True:
    print("\n1. Add student")
    print("2. Search student")
    print("3. Sort students")
    print("4. Save records")
    print("5. Exit")

    choice = input("Enter your choice: ")

    if choice == "1":
        add_student()
    elif choice == "2":
        search_student()
    elif choice == "3":
        sort_students()
    elif choice == "4":
        save_records()
    elif choice == "5":
        print("Thank you.")
        break
    else:
        print("Invalid choice. Try again.")
