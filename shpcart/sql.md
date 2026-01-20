# SQL Fundamentals Guide for MySQL (XAMPP)

## Table of Contents
1. [Introduction to SQL](#introduction-to-sql)
2. [Database Operations](#database-operations)
3. [Table Operations](#table-operations)
4. [Data Types](#data-types)
5. [CRUD Operations](#crud-operations)
6. [Querying Data](#querying-data)
7. [Filtering and Sorting](#filtering-and-sorting)
8. [Aggregate Functions](#aggregate-functions)
9. [Joins](#joins)
10. [Subqueries](#subqueries)
11. [Indexes](#indexes)
12. [Constraints](#constraints)
13. [Views](#views)
14. [Stored Procedures](#stored-procedures)
15. [Transactions](#transactions)

---

## Introduction to SQL

SQL (Structured Query Language) is a standard language for managing relational databases. MySQL is an open-source RDBMS that comes bundled with XAMPP.

### Starting MySQL in XAMPP
1. Open XAMPP Control Panel
2. Start Apache and MySQL modules
3. Access phpMyAdmin: `http://localhost/phpmyadmin`

---

## Database Operations

### Create Database
```sql
CREATE DATABASE database_name;
CREATE DATABASE IF NOT EXISTS shop_db;
```

### Show Databases
```sql
SHOW DATABASES;
```

### Use Database
```sql
USE database_name;
USE shop_db;
```

### Drop Database
```sql
DROP DATABASE database_name;
DROP DATABASE IF EXISTS shop_db;
```

---

## Table Operations

### Create Table
```sql
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Show Tables
```sql
SHOW TABLES;
```

### Describe Table Structure
```sql
DESCRIBE table_name;
DESC users;
```

### Alter Table
```sql
-- Add column
ALTER TABLE users ADD COLUMN age INT;

-- Modify column
ALTER TABLE users MODIFY COLUMN age TINYINT;

-- Rename column
ALTER TABLE users CHANGE COLUMN age user_age INT;

-- Drop column
ALTER TABLE users DROP COLUMN user_age;

-- Rename table
RENAME TABLE users TO customers;
ALTER TABLE customers RENAME TO users;
```

### Drop Table
```sql
DROP TABLE table_name;
DROP TABLE IF EXISTS users;
```

### Truncate Table (Delete all data, keep structure)
```sql
TRUNCATE TABLE users;
```

---

## Data Types

### Numeric Types
```sql
TINYINT     -- 1 byte (-128 to 127)
SMALLINT    -- 2 bytes (-32,768 to 32,767)
MEDIUMINT   -- 3 bytes
INT         -- 4 bytes (-2 billion to 2 billion)
BIGINT      -- 8 bytes
FLOAT       -- Decimal (approximate)
DOUBLE      -- Decimal (approximate, larger)
DECIMAL(p,s) -- Exact decimal (p=precision, s=scale)
```

### String Types
```sql
CHAR(n)        -- Fixed length string (max 255)
VARCHAR(n)     -- Variable length string (max 65,535)
TEXT           -- Large text (max 65,535 characters)
MEDIUMTEXT     -- Medium text (max 16 million)
LONGTEXT       -- Very large text (max 4 GB)
ENUM('a','b')  -- Enumeration (one value from list)
```

### Date and Time Types
```sql
DATE           -- YYYY-MM-DD
TIME           -- HH:MM:SS
DATETIME       -- YYYY-MM-DD HH:MM:SS
TIMESTAMP      -- Auto-updating timestamp
YEAR           -- YYYY
```

### Other Types
```sql
BOOLEAN        -- TRUE (1) or FALSE (0)
BLOB           -- Binary Large Object
JSON           -- JSON data (MySQL 5.7+)
```

---

## CRUD Operations

### CREATE (INSERT)
```sql
-- Insert single row
INSERT INTO users (username, email, password) 
VALUES ('john_doe', 'john@example.com', 'hashed_password');

-- Insert multiple rows
INSERT INTO users (username, email, password) VALUES
('alice', 'alice@example.com', 'pass123'),
('bob', 'bob@example.com', 'pass456'),
('charlie', 'charlie@example.com', 'pass789');

-- Insert with all columns (no need to specify column names)
INSERT INTO users VALUES (NULL, 'dave', 'dave@example.com', 'pass000', NOW());
```

### READ (SELECT)
```sql
-- Select all columns
SELECT * FROM users;

-- Select specific columns
SELECT username, email FROM users;

-- Select with alias
SELECT username AS name, email AS contact FROM users;
```

### UPDATE
```sql
-- Update single row
UPDATE users SET email = 'newemail@example.com' WHERE id = 1;

-- Update multiple columns
UPDATE users 
SET username = 'john_updated', email = 'updated@example.com' 
WHERE id = 1;

-- Update multiple rows
UPDATE users SET password = 'new_password' WHERE created_at < '2024-01-01';
```

### DELETE
```sql
-- Delete specific row
DELETE FROM users WHERE id = 1;

-- Delete multiple rows
DELETE FROM users WHERE created_at < '2020-01-01';

-- Delete all rows (use with caution!)
DELETE FROM users;
```

---

## Querying Data

### DISTINCT (Remove duplicates)
```sql
SELECT DISTINCT email FROM users;
```

### LIMIT (Restrict results)
```sql
SELECT * FROM users LIMIT 10;
SELECT * FROM users LIMIT 5, 10;  -- Skip 5, get next 10
```

### OFFSET (Pagination)
```sql
SELECT * FROM users LIMIT 10 OFFSET 20;  -- Skip 20, get 10
```

---

## Filtering and Sorting

### WHERE Clause
```sql
-- Equality
SELECT * FROM users WHERE id = 5;

-- Comparison operators
SELECT * FROM products WHERE price > 100;
SELECT * FROM products WHERE stock <= 10;

-- String matching
SELECT * FROM users WHERE username = 'john_doe';

-- Pattern matching with LIKE
SELECT * FROM users WHERE email LIKE '%@gmail.com';
SELECT * FROM users WHERE username LIKE 'j%';      -- Starts with 'j'
SELECT * FROM users WHERE username LIKE '%_doe';   -- Ends with '_doe'
SELECT * FROM users WHERE username LIKE '%john%';  -- Contains 'john'

-- IN operator
SELECT * FROM users WHERE id IN (1, 3, 5, 7);

-- BETWEEN operator
SELECT * FROM products WHERE price BETWEEN 50 AND 200;

-- IS NULL / IS NOT NULL
SELECT * FROM users WHERE phone IS NULL;
SELECT * FROM users WHERE phone IS NOT NULL;

-- Logical operators (AND, OR, NOT)
SELECT * FROM products WHERE price > 50 AND stock > 0;
SELECT * FROM users WHERE username = 'john' OR email LIKE '%@gmail.com';
SELECT * FROM products WHERE NOT category = 'Electronics';
```

### ORDER BY (Sorting)
```sql
-- Ascending order (default)
SELECT * FROM users ORDER BY username;
SELECT * FROM users ORDER BY username ASC;

-- Descending order
SELECT * FROM users ORDER BY created_at DESC;

-- Multiple columns
SELECT * FROM products ORDER BY category ASC, price DESC;
```

---

## Aggregate Functions

### Common Aggregate Functions
```sql
-- COUNT: Count rows
SELECT COUNT(*) FROM users;
SELECT COUNT(DISTINCT email) FROM users;

-- SUM: Sum of values
SELECT SUM(price) FROM products;

-- AVG: Average value
SELECT AVG(price) FROM products;

-- MIN: Minimum value
SELECT MIN(price) FROM products;

-- MAX: Maximum value
SELECT MAX(price) FROM products;
```

### GROUP BY
```sql
-- Group by single column
SELECT category, COUNT(*) as total 
FROM products 
GROUP BY category;

-- Group by multiple columns
SELECT category, brand, AVG(price) as avg_price 
FROM products 
GROUP BY category, brand;

-- With ORDER BY
SELECT category, COUNT(*) as total 
FROM products 
GROUP BY category 
ORDER BY total DESC;
```

### HAVING (Filter grouped results)
```sql
-- HAVING filters after GROUP BY (WHERE filters before)
SELECT category, AVG(price) as avg_price 
FROM products 
GROUP BY category 
HAVING avg_price > 100;

SELECT customer_id, COUNT(*) as order_count 
FROM orders 
GROUP BY customer_id 
HAVING order_count > 5;
```

---

## Joins

### Sample Tables for Joins
```sql
CREATE TABLE customers (
    customer_id INT PRIMARY KEY AUTO_INCREMENT,
    customer_name VARCHAR(100)
);

CREATE TABLE orders (
    order_id INT PRIMARY KEY AUTO_INCREMENT,
    customer_id INT,
    order_date DATE,
    total DECIMAL(10,2)
);
```

### INNER JOIN
```sql
-- Returns matching rows from both tables
SELECT customers.customer_name, orders.order_id, orders.total
FROM customers
INNER JOIN orders ON customers.customer_id = orders.customer_id;

-- Using table aliases
SELECT c.customer_name, o.order_id, o.total
FROM customers c
INNER JOIN orders o ON c.customer_id = o.customer_id;
```

### LEFT JOIN (LEFT OUTER JOIN)
```sql
-- Returns all rows from left table, matching rows from right
SELECT c.customer_name, o.order_id, o.total
FROM customers c
LEFT JOIN orders o ON c.customer_id = o.customer_id;

-- Find customers with no orders
SELECT c.customer_name
FROM customers c
LEFT JOIN orders o ON c.customer_id = o.customer_id
WHERE o.order_id IS NULL;
```

### RIGHT JOIN (RIGHT OUTER JOIN)
```sql
-- Returns all rows from right table, matching rows from left
SELECT c.customer_name, o.order_id, o.total
FROM customers c
RIGHT JOIN orders o ON c.customer_id = o.customer_id;
```

### CROSS JOIN
```sql
-- Cartesian product (all combinations)
SELECT * FROM table1 CROSS JOIN table2;
```

### SELF JOIN
```sql
-- Join table to itself
SELECT e1.name AS Employee, e2.name AS Manager
FROM employees e1
INNER JOIN employees e2 ON e1.manager_id = e2.employee_id;
```

### Multiple Joins
```sql
SELECT c.customer_name, o.order_id, p.product_name, oi.quantity
FROM customers c
INNER JOIN orders o ON c.customer_id = o.customer_id
INNER JOIN order_items oi ON o.order_id = oi.order_id
INNER JOIN products p ON oi.product_id = p.product_id;
```

---

## Subqueries

### Subquery in WHERE
```sql
-- Find products more expensive than average
SELECT product_name, price 
FROM products 
WHERE price > (SELECT AVG(price) FROM products);

-- Using IN with subquery
SELECT * FROM customers 
WHERE customer_id IN (SELECT DISTINCT customer_id FROM orders);
```

### Subquery in FROM
```sql
SELECT category, avg_price 
FROM (
    SELECT category, AVG(price) as avg_price 
    FROM products 
    GROUP BY category
) as category_avg
WHERE avg_price > 100;
```

### Subquery in SELECT
```sql
SELECT 
    customer_name,
    (SELECT COUNT(*) FROM orders WHERE orders.customer_id = customers.customer_id) as order_count
FROM customers;
```

### EXISTS
```sql
-- Find customers who have placed orders
SELECT customer_name 
FROM customers c
WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id);
```

---

## Indexes

### Create Index
```sql
-- Single column index
CREATE INDEX idx_username ON users(username);

-- Multi-column index
CREATE INDEX idx_name_email ON users(username, email);

-- Unique index
CREATE UNIQUE INDEX idx_email ON users(email);
```

### Show Indexes
```sql
SHOW INDEXES FROM users;
SHOW INDEX FROM users;
```

### Drop Index
```sql
DROP INDEX idx_username ON users;
ALTER TABLE users DROP INDEX idx_username;
```

### Primary Key (Automatically indexed)
```sql
ALTER TABLE users ADD PRIMARY KEY (id);
```

---

## Constraints

### PRIMARY KEY
```sql
CREATE TABLE products (
    product_id INT PRIMARY KEY AUTO_INCREMENT,
    product_name VARCHAR(100)
);
```

### FOREIGN KEY
```sql
CREATE TABLE orders (
    order_id INT PRIMARY KEY AUTO_INCREMENT,
    customer_id INT,
    FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);

-- Add foreign key to existing table
ALTER TABLE orders 
ADD CONSTRAINT fk_customer 
FOREIGN KEY (customer_id) REFERENCES customers(customer_id);
```

### UNIQUE
```sql
CREATE TABLE users (
    id INT PRIMARY KEY,
    email VARCHAR(100) UNIQUE
);

-- Add unique constraint
ALTER TABLE users ADD UNIQUE (email);
```

### NOT NULL
```sql
CREATE TABLE products (
    product_id INT PRIMARY KEY,
    product_name VARCHAR(100) NOT NULL
);
```

### DEFAULT
```sql
CREATE TABLE orders (
    order_id INT PRIMARY KEY,
    order_date DATE DEFAULT (CURRENT_DATE),
    status VARCHAR(20) DEFAULT 'pending'
);
```

### CHECK (MySQL 8.0.16+)
```sql
CREATE TABLE products (
    product_id INT PRIMARY KEY,
    price DECIMAL(10,2) CHECK (price >= 0),
    stock INT CHECK (stock >= 0)
);
```

---

## Views

### Create View
```sql
CREATE VIEW customer_orders AS
SELECT c.customer_name, o.order_id, o.order_date, o.total
FROM customers c
INNER JOIN orders o ON c.customer_id = o.customer_id;
```

### Query View
```sql
SELECT * FROM customer_orders;
SELECT * FROM customer_orders WHERE total > 100;
```

### Update View
```sql
CREATE OR REPLACE VIEW customer_orders AS
SELECT c.customer_name, o.order_id, o.order_date, o.total, o.status
FROM customers c
INNER JOIN orders o ON c.customer_id = o.customer_id;
```

### Drop View
```sql
DROP VIEW customer_orders;
DROP VIEW IF EXISTS customer_orders;
```

---

## Stored Procedures

### Create Stored Procedure
```sql
DELIMITER //

CREATE PROCEDURE GetCustomerOrders(IN cust_id INT)
BEGIN
    SELECT * FROM orders WHERE customer_id = cust_id;
END //

DELIMITER ;
```

### Call Stored Procedure
```sql
CALL GetCustomerOrders(1);
```

### Procedure with OUT Parameter
```sql
DELIMITER //

CREATE PROCEDURE GetOrderCount(IN cust_id INT, OUT order_count INT)
BEGIN
    SELECT COUNT(*) INTO order_count 
    FROM orders 
    WHERE customer_id = cust_id;
END //

DELIMITER ;

-- Call it
CALL GetOrderCount(1, @count);
SELECT @count;
```

### Drop Procedure
```sql
DROP PROCEDURE IF EXISTS GetCustomerOrders;
```

### Show Procedures
```sql
SHOW PROCEDURE STATUS WHERE Db = 'database_name';
```

---

## Transactions

### Basic Transaction
```sql
START TRANSACTION;

UPDATE accounts SET balance = balance - 100 WHERE account_id = 1;
UPDATE accounts SET balance = balance + 100 WHERE account_id = 2;

COMMIT;  -- Save changes
-- Or
ROLLBACK;  -- Undo changes
```

### Transaction with Error Handling
```sql
START TRANSACTION;

UPDATE accounts SET balance = balance - 100 WHERE account_id = 1;

-- Check if valid
SELECT balance FROM accounts WHERE account_id = 1;

-- If balance is negative, rollback
-- Otherwise commit
COMMIT;
```

### SAVEPOINT
```sql
START TRANSACTION;

UPDATE accounts SET balance = balance - 100 WHERE account_id = 1;
SAVEPOINT sp1;

UPDATE accounts SET balance = balance + 100 WHERE account_id = 2;
SAVEPOINT sp2;

-- Rollback to specific savepoint
ROLLBACK TO sp1;

COMMIT;
```

### Auto-commit Mode
```sql
-- Disable auto-commit
SET autocommit = 0;

-- Enable auto-commit
SET autocommit = 1;
```

---

## Additional Important Concepts

### String Functions
```sql
CONCAT('Hello', ' ', 'World')           -- Concatenate strings
UPPER('hello')                          -- Convert to uppercase
LOWER('HELLO')                          -- Convert to lowercase
LENGTH('Hello')                         -- String length
SUBSTRING('Hello World', 1, 5)          -- Extract substring
TRIM('  Hello  ')                       -- Remove whitespace
REPLACE('Hello World', 'World', 'SQL')  -- Replace text
```

### Date Functions
```sql
NOW()                                   -- Current date and time
CURDATE()                               -- Current date
CURTIME()                               -- Current time
DATE_FORMAT(date, '%Y-%m-%d')           -- Format date
DATEDIFF(date1, date2)                  -- Difference in days
DATE_ADD(date, INTERVAL 1 DAY)          -- Add interval
YEAR(date), MONTH(date), DAY(date)      -- Extract parts
```

### Mathematical Functions
```sql
ROUND(123.456, 2)                       -- Round to 2 decimals
CEIL(123.45)                            -- Round up
FLOOR(123.45)                           -- Round down
ABS(-5)                                 -- Absolute value
RAND()                                  -- Random number 0-1
```

### Conditional Logic
```sql
-- CASE statement
SELECT 
    product_name,
    price,
    CASE
        WHEN price < 50 THEN 'Cheap'
        WHEN price BETWEEN 50 AND 200 THEN 'Moderate'
        ELSE 'Expensive'
    END as price_category
FROM products;

-- IF function
SELECT product_name, IF(stock > 0, 'In Stock', 'Out of Stock') as availability
FROM products;

-- IFNULL
SELECT product_name, IFNULL(discount, 0) as discount FROM products;

-- COALESCE (first non-null value)
SELECT COALESCE(phone, email, 'No contact') as contact FROM users;
```

### UNION
```sql
-- Combine results from multiple queries (removes duplicates)
SELECT customer_name FROM customers
UNION
SELECT supplier_name FROM suppliers;

-- Keep duplicates
SELECT customer_name FROM customers
UNION ALL
SELECT supplier_name FROM suppliers;
```

---

## Best Practices

1. **Always use prepared statements** to prevent SQL injection
2. **Use indexes** on frequently queried columns
3. **Normalize your database** to reduce redundancy
4. **Use transactions** for related operations
5. **Backup regularly** using mysqldump or phpMyAdmin
6. **Use meaningful names** for tables and columns
7. **Avoid SELECT *** in production code
8. **Use EXPLAIN** to analyze query performance
9. **Set proper foreign key constraints** for data integrity
10. **Use connection pooling** for better performance

### Query Performance
```sql
-- Analyze query execution plan
EXPLAIN SELECT * FROM users WHERE email = 'test@example.com';

-- Show query execution time
SET profiling = 1;
SELECT * FROM large_table WHERE column = 'value';
SHOW PROFILES;
```

---

## Common MySQL Commands in XAMPP

### Access MySQL CLI
```bash
# From XAMPP installation directory
mysql -u root -p
# Default password is usually empty, just press Enter
```

### Export Database
```bash
mysqldump -u root -p database_name > backup.sql
```

### Import Database
```bash
mysql -u root -p database_name < backup.sql
```

### Show Current User and Database
```sql
SELECT USER();
SELECT DATABASE();
```

---

## Useful Resources

- Official MySQL Documentation: https://dev.mysql.com/doc/
- phpMyAdmin in XAMPP: http://localhost/phpmyadmin
- SQL Practice: https://www.w3schools.com/sql/
- MySQL Tutorial: https://www.mysqltutorial.org/

---

**End of SQL Fundamentals Guide**
