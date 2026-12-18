# Student CRUD API Documentation

Base URL: http://127.0.0.1:8002/api/

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /students/ | Get all students |
| POST | /students/ | Create a student |
| GET | /students/<id>/ | Get student details |
| PUT | /students/<id>/ | Update student |
| DELETE | /students/<id>/ | Delete a student |

## Student JSON Format

{
    "name": "Gayatri",
    "email": "gayatri@gmail.com",
    "course": "Python"
}

## HTTP Status Codes

- 200 OK – Request successful
- 201 Created – Student created
- 204 No Content – Student deleted
- 400 Bad Request – Invalid input
- 404 Not Found – Student not found

## Error Handling

The API validates student details and returns error messages for missing or invalid input.