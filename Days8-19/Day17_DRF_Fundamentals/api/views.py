from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(['GET'])
def hello_world(request):
    return Response({"message": "Hello World!"})


@api_view(['GET'])
def student_list(request):
    students = [
        {"id": 1, "name": "Gayatri", "course": "Python"},
        {"id": 2, "name": "Priya", "course": "Java"}
    ]
    return Response(students)