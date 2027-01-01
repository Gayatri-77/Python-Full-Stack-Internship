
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


## Day 25 – Serializers & Business Logic

### Topics Covered
- Django REST Framework Serializers
- ModelSerializer
- Field Validation
- ModelViewSet and API Routing
- Business Logic and Separation of Concerns

### Tasks Completed

1. Created serializers for Product, Category, Supplier, and StockMovement.
2. Added validations:
   - Category and supplier names cannot be empty.
   - Duplicate product SKUs are rejected.
   - Product price must be greater than zero.
   - Product quantity cannot be negative.
   - Stock movement quantity must be greater than zero.
   - Invalid stock movement types are rejected.
3. Created a stock movement service function to handle stock IN and stock OUT operations.
4. Used database transactions to maintain stock consistency.
5. Prevented stock OUT operations when sufficient stock is unavailable.
6. Implemented ModelViewSets and DefaultRouter for all four APIs.
7. Tested valid and invalid API requests.

### API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET, POST | `/api/categories/` | Manage categories |
| GET, POST | `/api/products/` | Manage products |
| GET, POST | `/api/suppliers/` | Manage suppliers |
| GET, POST | `/api/stock-movements/` | Manage stock movements |
| GET | `/api/health/` | Check API status |

### Testing Performed
- Successfully retrieved categories, products, and suppliers.
- Tested stock IN and stock OUT operations.
- Verified automatic product quantity updates.
- Tested insufficient stock validation.
- Tested duplicate SKU validation.
- Tested invalid price and negative quantity.
- Verified that zero product quantity is allowed.
- Tested invalid stock movement quantity.
- Verified successful and failed API responses (HTTP 200, 201, and 400).
- Ran Django system checks successfully.

### Result
Successfully implemented serializers, validation rules, API endpoints, and inventory business logic using Django REST Framework.


## Day 26 – Product GET APIs

### Topics Covered
- API Views and ViewSets
- URL Routing
- GET Requests
- Query Parameters
- Response Handling

### Tasks Completed
1. Created an API endpoint to retrieve all products.
2. Implemented an endpoint to retrieve a product by ID.
3. Added product search using name or SKU.
4. Handled requests for products that do not exist.
5. Tested all APIs using Postman.

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products/` | Retrieve all products |
| GET | `/api/products/1/` | Retrieve product by ID |
| GET | `/api/products/?search=Laptop` | Search by product name |
| GET | `/api/products/?search=ELEC002` | Search by SKU |

### Testing Results
- Retrieve all products – 200 OK
- Retrieve product by ID – 200 OK
- Search by name – 200 OK
- Search by SKU – 200 OK
- Product not found – 404 Not Found

### Outcome
Successfully implemented and tested product retrieval APIs with search functionality and appropriate error handling.



## Day 27 — Product POST API & Validation

### Objective
To implement a Product POST API for creating new products with proper data validation and meaningful error responses.

### API Endpoint
- Method: POST
- URL: `/api/products/`
- Purpose: Create a new product.

### Request Body
```json
{
    "name": "Mouse",
    "sku": "ELEC003",
    "description": "Wireless Mouse",
    "category": 1,
    "supplier": 1,
    "price": "750.00",
    "quantity": 10,
    "low_stock_threshold": 5
}
```

### Validations
- Product name cannot be blank.
- SKU must be unique and cannot be empty.
- Price must be greater than zero.
- Quantity cannot be negative.
- Required fields such as category and supplier must be provided.

### Postman Testing
1. Valid product creation — 201 Created.
2. Duplicate SKU — 400 Bad Request.
3. Zero price — 400 Bad Request.
4. Negative quantity — 400 Bad Request.
5. Empty product name — 400 Bad Request.
6. Missing supplier — 400 Bad Request.
7. Whitespace-only product name — 400 Bad Request.

### Result
Successfully tested the Product POST API using Postman. Product creation and validation errors worked as expected.


## Day 28 — Product Update APIs

### Objective
To implement product update APIs using PUT and PATCH methods with proper validation.

### Topics Covered
- PUT and PATCH requests
- Full and partial updates
- Serializer validation
- Database updates
- HTTP status codes

### API Endpoint
`/api/products/<id>/`

### Operations Performed

1. **PUT Request:** Updated complete product details.
2. **PATCH Request:** Updated selected fields such as price and quantity without changing other fields.
3. Tested invalid price and negative quantity.
4. Tested duplicate SKU validation.
5. Tested updating a product that does not exist.

### Postman Testing Results

| Test Case | Expected Status | Result |
|---|---|---|
| PUT – Full update | 200 OK | Passed |
| PATCH – Partial update | 200 OK | Passed |
| Invalid price | 400 Bad Request | Passed |
| Negative quantity | 400 Bad Request | Passed |
| Duplicate SKU | 400 Bad Request | Passed |
| Non-existing product | 404 Not Found | Passed |

### Result
Successfully implemented and tested product update APIs with full and partial updates, serializer validation, and appropriate error responses.


## Day 29 — Delete API & Exception Handling

### Objective
To implement product deletion APIs and configure consistent exception handling.

### Topics Covered
- DELETE requests
- API exceptions
- Custom error responses
- HTTP status codes
- Consistent response structure

### API Endpoint
`DELETE /api/products/<id>/`

### Implementation
1. Used the existing ProductViewSet to support product deletion.
2. Created a custom exception handler in `inventory_project/exceptions.py`.
3. Configured the custom exception handler in Django REST Framework settings.
4. Standardized error responses with success, status, status_code, and errors fields.

### Custom Error Response Structure

```json
{
    "success": false,
    "status": "error",
    "status_code": 404,
    "errors": {
        "detail": "No Product matches the given query."
    }
}
```

### Postman Testing Results

| Test Case | HTTP Status | Result |
|---|---|---|
| Delete existing product | 204 No Content | Passed |
| Delete non-existing product | 404 Not Found | Passed |
| Duplicate SKU | 400 Bad Request | Passed |
| Invalid product ID | 404 Not Found | Passed |
| Retrieve deleted product | 404 Not Found | Passed |

### Result
Successfully implemented product deletion and custom exception handling. Verified missing records, duplicate SKUs, invalid IDs, and consistent error responses using Postman.

## Day 30 – Category & Supplier Modules

### Objective
Implemented complete CRUD REST APIs for Category and Supplier modules with serializer validation and related-data protection.

### Category API
- GET all categories
- GET category by ID
- POST create category
- PUT update category
- PATCH partial category update
- DELETE category

### Supplier API
- GET all suppliers
- GET supplier by ID
- POST create supplier
- PUT update supplier
- PATCH partial supplier update
- DELETE supplier

### Validation
- Category name is required.
- Duplicate category names are rejected.
- Supplier name is required.
- Supplier email is required and must be valid.
- Duplicate supplier emails are rejected.
- Supplier phone number accepts digits only.

### Related Data Protection
- Categories referenced by products cannot be deleted.
- Suppliers referenced by products cannot be deleted.
- Protected deletion errors return HTTP 400 with a structured error response.

### Testing
All Category and Supplier CRUD operations and validation cases were tested successfully using Postman.
