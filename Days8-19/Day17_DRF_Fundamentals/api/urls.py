from django.urls import path
from .views import hello_world, student_list

urlpatterns = [
    path('hello/', hello_world, name='hello-world'),
    path('students/', student_list, name='student-list'),
]