class Student:
    def __init__(self, name, roll_no, course):
        self.name = name
        self.roll_no = roll_no
        self.course = course

    def display(self):
        print("Student:", self.name, self.roll_no, self.course)


class Employee:
    def __init__(self, name, employee_id, department):
        self.name = name
        self.employee_id = employee_id
        self.department = department

    def display(self):
        print("Employee:", self.name, self.employee_id, self.department)


s1 = Student("Gayatri", 101, "BCA")
e1 = Employee("Renuka", 501, "IT")

s1.display()
e1.display()
