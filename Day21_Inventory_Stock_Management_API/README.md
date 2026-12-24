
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


## Day 22 — Database Configuration

### Database
PostgreSQL is configured as the database for the Inventory & Stock Management API.

- Database Name: `inventory_db`
- Database Engine: PostgreSQL
- Host: localhost
- Port: 5432
- Credentials: Stored securely in the `.env` file.

### Database Configuration
Django database settings are configured to read database credentials from environment variables using `python-dotenv`.

### Database Migrations
The following commands were used:

```bash
python manage.py migrate
python manage.py check
```

All initial Django migrations were applied successfully, and the database connection was verified.

### Security
- Database credentials are stored in `.env`.
- Django SECRET_KEY is stored in `.env`.
- `.env` is excluded from Git using `.gitignore`.
- Never upload passwords or secret keys to GitHub.

### Day 22 Progress
**Status:** Completed

The Django backend is successfully connected to the PostgreSQL database `inventory_db`.



## Day 23 — Model Creation

### Objective
Created inventory models and mapped them to PostgreSQL database tables using Django ORM.

### Models Created
1. Category
2. Supplier
3. Product
4. StockMovement

### Features Implemented
- Added appropriate model fields and validation constraints.
- Added unique SKU for products.
- Added STOCK_IN and STOCK_OUT movement choices.
- Configured timestamps for tracking record creation and updates.
- Established foreign-key relationships between models.
- Added quantity and price validation.

### Database Migrations
Created and applied initial migrations for all four inventory apps.

Command used:
```bash
python manage.py makemigrations
python manage.py migrate
```

### Verification
- Verified all four inventory tables in PostgreSQL using pgAdmin.
- Django system check completed successfully.

### Status
Day 23 — Completed.


## Day 24 — Django ORM & Querying

### Objective
Implemented and tested Django ORM queries for Products, Categories, and Suppliers.

### Topics Covered
- Django ORM and QuerySets
- Model managers
- `all()`, `filter()`, `get()`, and `exclude()`
- Related object queries

### Queries Implemented
- Retrieved all products, categories, and suppliers.
- Searched products using SKU and name.
- Retrieved products by category and supplier.
- Retrieved related products using `category.products.all()` and `supplier.products.all()`.
- Tested supplier and category queries.
- Used `count()` to count database records.
- Tested queries using the Django shell.

### Sample Test Data
- Category: Electronics
- Supplier: ABC Suppliers
- Product: Laptop
- SKU: ELEC001

### Verification
All ORM queries were executed successfully through the Django shell using the PostgreSQL database.

### Status
Day 24 — Completed.