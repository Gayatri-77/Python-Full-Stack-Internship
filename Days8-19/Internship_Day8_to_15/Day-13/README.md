# Day 13 — Database Fundamentals (PostgreSQL)

## Aim
Create a Student Management database design and an ER diagram using PostgreSQL, following the Day 13 task sheet.

## Topics covered
- Introduction to databases and relational databases
- Tables, rows and columns
- Primary keys and foreign keys
- Relationships between tables
- PostgreSQL
- Database design basics
- ER diagrams

## Database design
The design contains three tables:

### 1. students
| Field | Description | Key / Rule |
|---|---|---|
| student_id | Unique student number | Primary Key; generated identity |
| full_name | Student's full name | NOT NULL |
| email | Student email address | NOT NULL; UNIQUE |
| phone | Contact number | Optional |
| date_of_birth | Student date of birth | Optional |

### 2. courses
| Field | Description | Key / Rule |
|---|---|---|
| course_id | Unique course number | Primary Key; generated identity |
| course_code | Course code | NOT NULL; UNIQUE |
| course_name | Course name | NOT NULL |
| duration_months | Course duration in months | Must be positive when provided |

### 3. student_courses
| Field | Description | Key / Rule |
|---|---|---|
| student_course_id | Unique enrollment record | Primary Key; generated identity |
| student_id | Student being enrolled | Foreign Key to students.student_id |
| course_id | Course selected | Foreign Key to courses.course_id |
| enrollment_date | Date of enrollment | Optional |

The pair (student_id, course_id) is unique so the same student-course combination cannot be entered twice.

## Relationships
- One student can have multiple enrollment records.
- One course can appear in multiple enrollment records.
- Therefore, students and courses have a many-to-many relationship, implemented through student_courses.

## PostgreSQL setup and execution
1. Install or open PostgreSQL and pgAdmin 4.
2. In pgAdmin, connect to your PostgreSQL server.
3. Right-click **Databases** and select **Create → Database**.
4. Enter `student_management` as the database name and save.
5. Select the `student_management` database, open **Query Tool**, and open `student_management.sql`.
6. Execute the SQL script.
7. Refresh **Schemas → public → Tables**. The tables `students`, `courses`, and `student_courses` should appear.

Note: The database is created through pgAdmin before running the SQL file. The SQL file contains PostgreSQL table-creation statements and does not use MySQL-only syntax such as `AUTO_INCREMENT` or `USE`.

## Files
- `student_management.sql` — PostgreSQL table creation script.
- `student_management_er_diagram.png` — ER diagram image.
- `student_management_er_diagram.svg` — scalable ER diagram.
- `DAY-13.md` — task notes and database design.
