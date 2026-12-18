# Day 13 — Database Fundamentals

## Tasks
- Access PostgreSQL using pgAdmin 4.
- Create a Student Management database design.
- Identify the fields required for students and courses.
- Draw an ER diagram showing tables and relationships.

## Database overview
A database stores organized information. A relational database stores information in tables. Each table contains rows (records) and columns (fields). A primary key uniquely identifies a row. A foreign key refers to a key in another table and connects related records.

## Student Management design
The design uses `students`, `courses`, and `student_courses`. The first table stores student details, the second stores course details, and the junction table connects students to courses. This junction table represents the many-to-many relationship between students and courses.

## PostgreSQL implementation
The SQL file uses PostgreSQL identity columns (`GENERATED ALWAYS AS IDENTITY`) for automatically generated primary keys. Create the `student_management` database in pgAdmin first, then run `student_management.sql` in that database's Query Tool.

## ER diagram
See `student_management_er_diagram.png` or `student_management_er_diagram.svg`. PK means Primary Key and FK means Foreign Key.
