# Student Management Application

A full-stack web application developed as part of Day 20 of the Python Full Stack Development Internship.

The application helps college administrators manage student information through a simple and user-friendly interface.

## Features

- Add new student records
- View all registered students
- Update student details
- Delete student records
- Search students by name, email, or course
- Dashboard displaying student and course statistics
- React frontend integrated with Django REST API
- Database connectivity using Django

## Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML
- CSS
- Vite

**Backend**
- Python
- Django
- Django REST Framework

**Database**
- SQLite

## Project Structure

```text
Day20_Student_Management_Application/
│
├── backend/
│   ├── student_backend/
│   ├── students/
│   ├── manage.py
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── index.html
│
└── README.md
```

## Setup Instructions

### 1. Backend Setup

Open a terminal and navigate to the backend folder.

```bash
cd backend
python -m venv venv
```

Activate the virtual environment on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run migrations:

```bash
python manage.py migrate
```

Start the Django server:

```bash
python manage.py runserver
```

Backend URL: `http://127.0.0.1:8000/`

### 2. Frontend Setup

Open another terminal and navigate to the frontend folder.

```bash
cd frontend
npm install
npm run dev
```

Open the frontend URL displayed in the terminal, usually:

`http://localhost:5173/`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students/` | Retrieve all students |
| POST | `/api/students/` | Add a student |
| GET | `/api/students/<id>/` | Retrieve a student |
| PUT | `/api/students/<id>/` | Update a student |
| DELETE | `/api/students/<id>/` | Delete a student |

## Project Objective

To develop a full-stack Student Management Application by integrating a React frontend with a Django REST Framework backend and implementing database-based CRUD operations.

## Developed As

**Python Full Stack Development Internship – Day 20**