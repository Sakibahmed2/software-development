-- Active: 1794030384000@@127.0.0.1@3306@cms
INSERT INTO Instructor (Name, Email, Phone, Department)
VALUES
('Rahim Ahmed', 'rahim@gmail.com', '01712345678', 'Computer Science'),
('Nusrat Jahan', 'nusrat@gmail.com', '01812345678', 'Electrical Engineering'),
('Karim Hassan', 'karim@gmail.com', '01912345678', 'Mathematics'),
('Fatima Akter', 'fatima@gmail.com', '01612345678', 'Physics');

INSERT INTO Student (Name, Email, Phone)
VALUES
('Sakib Ahmed', 'sakib@gmail.com', '01711111111'),
('Tanvir Hasan', 'tanvir@gmail.com', '01822222222'),
('Sadia Islam', 'sadia@gmail.com', '01933333333'),
('Rakib Hossain', 'rakib@gmail.com', '01644444444');

INSERT INTO Course (Title, Credits, InstructorID)
VALUES
('Database Management System', 3, 1),
('Data Structures and Algorithms', 4, 2),
('Mathematics', 3, 3),
('Computer Networking', 3, 4);

INSERT INTO Enrollment (StudentID, CourseID, EnrollmentDate)
VALUES
(1, 1, '2026-01-10'),
(2, 2, '2026-01-12'),
(3, 3, '2026-01-15'),
(4, 4, '2026-01-18');

INSERT INTO Student (StudentId ,Name, Email, Phone)
VALUES (5, 'Arif Hossain', 'arif@gmail.com', '01755555555');

DELETE FROM student WHERE `StudentID` = 7;