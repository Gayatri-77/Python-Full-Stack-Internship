
# Inventory & Stock Management REST API

## Project Overview
A backend-only REST API developed using Python, Django and Django REST Framework to manage inventory and stock operations.

## Technologies Used
- Python
- Django
- Django REST Framework
- PostgreSQL (database configuration pending)
- Postman
- Django ORM

## Project Modules
- Product Management
- Category Management
- Supplier Management
- Stock-In and Stock-Out Management
- Low-Stock Reporting
- Search, Filtering and Pagination

## Project Structure
- inventory_project – Main Django project
- products – Product management app
- categories – Category management app
- suppliers – Supplier management app
- stock_movements – Stock movement app

## Installation

1. Create a virtual environment:
   `python -m venv venv`

2. Activate the environment:
   `venv\Scripts\activate`

3. Install dependencies:
   `pip install -r requirements.txt`

4. Apply migrations:
   `python manage.py migrate`

5. Start the server:
   `python manage.py runserver`

## Health Check API

Endpoint: `/api/health/`

Method: GET

Response:
```json
{
    "status": "success",
    "message": "Inventory & Stock Management API is running!"
}
```

## Current Progress
Day 21 – Backend Project Setup completed.
