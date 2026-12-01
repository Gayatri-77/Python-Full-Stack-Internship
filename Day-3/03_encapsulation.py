class Student:
    def __init__(self, name, marks):
        self.name = name
        self.__marks = marks

    def show_marks(self):
        print(self.__marks)


student = Student("Gayatri", 88)
student.show_marks()
