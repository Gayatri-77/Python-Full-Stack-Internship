
-- Day 15: Advanced SQL

-- 1. Aggregate Functions
SELECT
    COUNT(*) AS total_courses,
    SUM(duration_months) AS total_duration,
    AVG(duration_months) AS average_duration,
    MIN(duration_months) AS minimum_duration,
    MAX(duration_months) AS maximum_duration
FROM courses;

-- 2. GROUP BY
SELECT
    duration_months,
    COUNT(*) AS total_courses
FROM courses
GROUP BY duration_months
ORDER BY duration_months;

-- 3. HAVING
SELECT
    duration_months,
    COUNT(*) AS total_courses
FROM courses
GROUP BY duration_months
HAVING COUNT(*) > 1
ORDER BY duration_months;

-- 4. INNER JOIN
SELECT
    s.student_id,
    s.full_name,
    c.course_name,
    sc.enrollment_date
FROM students AS s
INNER JOIN student_courses AS sc
    ON s.student_id = sc.student_id
INNER JOIN courses AS c
    ON sc.course_id = c.course_id
ORDER BY s.student_id;

-- 5. LEFT JOIN
SELECT
    s.student_id,
    s.full_name,
    c.course_name
FROM students AS s
LEFT JOIN student_courses AS sc
    ON s.student_id = sc.student_id
LEFT JOIN courses AS c
    ON sc.course_id = c.course_id
ORDER BY s.student_id;

-- 6. Subquery: Courses above average duration
SELECT
    course_name,
    duration_months
FROM courses
WHERE duration_months > (
    SELECT AVG(duration_months)
    FROM courses
);

-- 7. Subquery using IN
SELECT
    student_id,
    full_name,
    email
FROM students
WHERE student_id IN (
    SELECT student_id
    FROM student_courses
);

-- 8. Review table relationships
SELECT
    s.full_name,
    c.course_name,
    sc.enrollment_date
FROM students AS s
JOIN student_courses AS sc
    ON s.student_id = sc.student_id
JOIN courses AS c
    ON sc.course_id = c.course_id;

-- 9. Check duplicate student emails
SELECT
    email,
    COUNT(*) AS total_records
FROM students
GROUP BY email
HAVING COUNT(*) > 1;

-- 10. Check duplicate course names
SELECT
    course_name,
    COUNT(*) AS total_records
FROM courses
GROUP BY course_name
HAVING COUNT(*) > 1;

-- 11. Create an index
CREATE INDEX idx_students_full_name
ON students(full_name);

-- 12. Verify the index
SELECT
    indexname,
    indexdef
FROM pg_indexes
WHERE tablename = 'students'
AND indexname = 'idx_students_full_name';
