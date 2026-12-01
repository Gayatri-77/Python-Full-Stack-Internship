class Student:
    def __init__(self, name, roll_no, course):
        self.name = name
        self.roll_no = roll_no
        self.course = course

    def display(self):
        print("Name:", self.name)
        print("Roll No:", self.roll_no)
        print("Course:", self.course)


class StudentManagement:
    def __init__(self):
        self.__students = []

    def add_student(self):
        name = input("Enter name: ")
        roll_no = input("Enter roll number: ")
        course = input("Enter course: ")
        self.__students.append(Student(name, roll_no, course))
        print("Student added successfully.")

    def view_students(self):
        if not self.__students:
            print("No student records found.")
        for student in self.__students:
            student.display()
            print("----------------")

    def search_student(self):
        roll_no = input("Enter roll number to search: ")
        for student in self.__students:
            if student.roll_no == roll_no:
                student.display()
                return
        print("Student not found.")

    def menu(self):
        while True:
            print("\n1. Add Student")
            print("2. View Students")
            print("3. Search Student")
            print("4. Exit")
            choice = input("Enter your choice: ")

            if choice == "1":
                self.add_student()
            elif choice == "2":
                self.view_students()
            elif choice == "3":
                self.search_student()
            elif choice == "4":
                print("Thank you.")
                break
            else:
                print("Invalid choice. Try again.")


app = StudentManagement()
app.menu()
