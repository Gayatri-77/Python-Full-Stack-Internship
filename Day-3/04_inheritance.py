class Person:
    def __init__(self, name):
        self.name = name


class Student(Person):
    def show(self):
        print("Student name:", self.name)


student = Student("Gayatri")
student.show()
