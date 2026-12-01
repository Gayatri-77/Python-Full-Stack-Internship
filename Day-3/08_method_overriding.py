class Employee:
    def work(self):
        print("Employee is working")


class Manager(Employee):
    def work(self):
        print("Manager is managing the team")


employee = Employee()
manager = Manager()

employee.work()
manager.work()
