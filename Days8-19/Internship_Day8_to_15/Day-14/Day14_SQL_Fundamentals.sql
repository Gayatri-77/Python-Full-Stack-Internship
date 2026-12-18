
-- ==================================================
-- DAY 14: SQL FUNDAMENTALS
-- Database: student_management
-- DBMS: PostgreSQL
-- ==================================================


-- 1. INSERT STUDENT RECORDS

INSERT INTO students (full_name, email, phone, date_of_birth)
VALUES
('Aarav Sharma', 'aarav@gmail.com', '9876543210', '2003-05-12'),
('Priya Patil', 'priya@gmail.com', '9876543211', '2002-08-20'),
('Rahul Deshmukh', 'rahul@gmail.com', '9876543212', '2003-01-15'),
('Sneha Joshi', 'sneha@gmail.com', '9876543213', '2002-11-25'),
('Neha Kulkarni', 'neha@gmail.com', '9876543214', '2003-03-10');


-- 2. INSERT COURSE RECORDS

INSERT INTO courses (course_code, course_name, duration_months)
VALUES
('CS101', 'Python Programming', 6),
('CS102', 'Java Programming', 5),
('CS103', 'Web Development', 4),
('CS104', 'Database Management', 3),
('CS105', 'Data Science', 6);


-- 3. DISPLAY STUDENT AND COURSE RECORDS

SELECT student_id, full_name
FROM students;

SELECT course_id, course_name
FROM courses;


-- 4. INSERT STUDENT ENROLLMENT RECORDS

INSERT INTO student_courses (student_id, course_id, enrollment_date)
VALUES
(1, 1, '2026-12-14'),
(2, 2, '2026-12-14'),
(3, 3, '2026-12-14'),
(4, 4, '2026-12-14'),
(5, 5, '2026-12-14');


-- 5. DISPLAY STUDENT ENROLLMENT DETAILS USING JOIN

SELECT
    students.full_name,
    courses.course_name,
    student_courses.enrollment_date
FROM student_courses
JOIN students
    ON student_courses.student_id = students.student_id
JOIN courses
    ON student_courses.course_id = courses.course_id;


-- 6. FILTERING AND SORTING RECORDS

-- Find students whose names start with A
SELECT *
FROM students
WHERE full_name LIKE 'A%';

-- Display students in alphabetical order
SELECT *
FROM students
ORDER BY full_name ASC;

-- Display only the first three students
SELECT *
FROM students
ORDER BY student_id
LIMIT 3;


-- 7. UPDATE STUDENT INFORMATION

UPDATE students
SET phone = '9999999999'
WHERE student_id = 1;

-- Verify updated record
SELECT *
FROM students
WHERE student_id = 1;


-- 8. DELETE SELECTED RECORDS

-- Delete enrollment before deleting student
DELETE FROM student_courses
WHERE student_id = 5;

-- Delete student record
DELETE FROM students
WHERE student_id = 5;

-- Verify deletion
SELECT *
FROM students
WHERE student_id = 5;


-- 9. ALTER TABLE

ALTER TABLE students
ADD COLUMN city VARCHAR(50);

-- Verify the new column
SELECT *
FROM students;


-- 10. CREATE AND DROP TABLE

-- Create temporary practice table
CREATE TABLE day14_practice (
    practice_id INTEGER PRIMARY KEY,
    practice_name VARCHAR(100)
);

-- Check table creation
SELECT *
FROM day14_practice;

-- Drop the practice table
DROP TABLE day14_practice;


-- 11. VERIFY PRIMARY KEY, FOREIGN KEY AND UNIQUE CONSTRAINTS

SELECT
    tc.table_name,
    kcu.column_name,
    tc.constraint_name,
    tc.constraint_type
FROM information_schema.key_column_usage AS kcu
JOIN information_schema.table_constraints AS tc
USING (constraint_name, table_name, constraint_schema)
WHERE tc.table_schema = 'public'
ORDER BY tc.table_name, kcu.column_name;


-- ==================================================
-- END OF DAY 14: SQL FUNDAMENTALS
-- ==================================================
