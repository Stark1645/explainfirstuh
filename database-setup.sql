-- MySQL Database Setup for ExplainFirst
-- Run this script in MySQL to create the database

CREATE DATABASE IF NOT EXISTS explainfirst_db;
USE explainfirst_db;

-- Tables will be auto-created by Hibernate with spring.jpa.hibernate.ddl-auto=update

-- Optional: Create a user for the application
-- CREATE USER 'explainfirst_user'@'localhost' IDENTIFIED BY 'password123';
-- GRANT ALL PRIVILEGES ON explainfirst_db.* TO 'explainfirst_user'@'localhost';
-- FLUSH PRIVILEGES;