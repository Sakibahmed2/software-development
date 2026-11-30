-- Active: 1794030384000@@127.0.0.1@3306@cms
-- Task - 1
INSERT INTO Enrollment (StudentID, CourseID, EnrollmentDate)
SELECT 5, CourseID, CURRENT_DATE
FROM Course
ORDER BY Credits DESC
LIMIT 1;

-- Task 2
UPDATE Course
SET InstructorID = 2
WHERE CourseID = 3;


-- Task 3
SELECT 
    i.Name,
    SUM(c.Credits) AS TotalCredits
FROM Instructor i
JOIN Course AS c ON i.InstructorID = c.InstructorID
GROUP BY i.InstructorID, i.Name
ORDER BY TotalCredits DESC
LIMIT 1;


-- Task 4
SELECT 
    s.StudentID,
    s.Name,
    COUNT(e.CourseID) AS TotalCourses
FROM Student s
JOIN Enrollment e ON s.StudentID = e.StudentID
GROUP BY s.StudentID, s.Name
HAVING COUNT(e.CourseID) > 2;


-- Task 5
SELECT MAX(Salary) AS SecondHighestSalary
FROM Instructor
WHERE Salary < (
    SELECT MAX(Salary)
    FROM Instructor
);


-- Task 6
ALTER TABLE Course
DROP FOREIGN KEY Course_ibfk_1;

ALTER TABLE Course
ADD CONSTRAINT fk_course_instructor
FOREIGN KEY (InstructorID)
REFERENCES Instructor(InstructorID)
ON DELETE CASCADE;
