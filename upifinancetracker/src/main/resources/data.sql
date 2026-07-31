-- ================================================
-- UPI Finance Tracker Database Setup
-- ================================================

-- Drop tables if they exist (for clean setup)
DROP TABLE IF EXISTS transaction;
DROP TABLE IF EXISTS budget;
DROP TABLE IF EXISTS app_user;

-- ================================================
-- Create APP_USER Table (renamed from user)
-- ================================================
CREATE TABLE IF NOT EXISTS app_user (
    user_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);

-- ================================================
-- Create BUDGET Table (with budget_month column)
-- ================================================
CREATE TABLE IF NOT EXISTS budget (
    budget_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    category VARCHAR(50) NOT NULL,
    limit_amount DECIMAL(10,2) NOT NULL,
    budget_month VARCHAR(7) NOT NULL
);

-- ================================================
-- Create TRANSACTION Table
-- ================================================
CREATE TABLE IF NOT EXISTS transaction (
    transaction_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    amount DECIMAL(10,2) NOT NULL,
    type VARCHAR(10) NOT NULL,
    category VARCHAR(50) NOT NULL,
    description VARCHAR(255),
    transaction_date DATE NOT NULL
);

-- ================================================
-- Create Indexes for Performance
-- ================================================
CREATE INDEX IF NOT EXISTS idx_transaction_date ON transaction(transaction_date);
CREATE INDEX IF NOT EXISTS idx_transaction_category ON transaction(category);
CREATE INDEX IF NOT EXISTS idx_budget_month ON budget(budget_month);
CREATE INDEX IF NOT EXISTS idx_users_email ON app_user(email);

-- ================================================
-- Insert Sample Users (password: "password123" - BCrypt encoded)
-- ================================================
INSERT INTO app_user (user_id, name, email, password) VALUES 
(1, 'John Doe', 'john@example.com', '$2a$10$XFEH9nBfQoDbA4sYbJHyXeqT1gAhSEhQaHpXHyQ5WxW8dWQp6wA8.'),
(2, 'Jane Smith', 'jane@example.com', '$2a$10$XFEH9nBfQoDbA4sYbJHyXeqT1gAhSEhQaHpXHyQ5WxW8dWQp6wA8.'),
(3, 'Bob Johnson', 'bob@example.com', '$2a$10$XFEH9nBfQoDbA4sYbJHyXeqT1gAhSEhQaHpXHyQ5WxW8dWQp6wA8.'),
(4, 'Alice Williams', 'alice@example.com', '$2a$10$XFEH9nBfQoDbA4sYbJHyXeqT1gAhSEhQaHpXHyQ5WxW8dWQp6wA8.');

-- ================================================
-- Insert Sample Budgets
-- ================================================
INSERT INTO budget (budget_id, category, limit_amount, budget_month) VALUES 
(1, 'Food', 5000.00, '2026-06'),
(2, 'Transport', 3000.00, '2026-06'),
(3, 'Entertainment', 2000.00, '2026-06'),
(4, 'Shopping', 4000.00, '2026-06'),
(5, 'Utilities', 2500.00, '2026-06'),
(6, 'Health', 3000.00, '2026-06'),
(7, 'Education', 2000.00, '2026-06'),
(8, 'Savings', 5000.00, '2026-06'),
(9, 'Food', 5500.00, '2026-07'),
(10, 'Transport', 3500.00, '2026-07'),
(11, 'Entertainment', 2500.00, '2026-07'),
(12, 'Shopping', 4500.00, '2026-07');

-- ================================================
-- Insert Sample Transactions
-- ================================================
INSERT INTO transaction (transaction_id, amount, type, category, description, transaction_date) VALUES 
-- June 2026 Transactions
(1, 1500.00, 'EXPENSE', 'Food', 'Monthly grocery shopping', '2026-06-15'),
(2, 500.00, 'EXPENSE', 'Transport', 'Fuel for car', '2026-06-16'),
(3, 1000.00, 'INCOME', 'Salary', 'Monthly salary - June', '2026-06-01'),
(4, 200.00, 'EXPENSE', 'Entertainment', 'Movie tickets with friends', '2026-06-17'),
(5, 3000.00, 'INCOME', 'Freelance', 'Freelance web development project', '2026-06-10'),
(6, 800.00, 'EXPENSE', 'Shopping', 'New clothes for summer', '2026-06-18'),
(7, 300.00, 'EXPENSE', 'Food', 'Restaurant dinner with family', '2026-06-19'),
(8, 2500.00, 'INCOME', 'Salary', 'Performance bonus', '2026-06-20'),
(9, 450.00, 'EXPENSE', 'Utilities', 'Electricity bill payment', '2026-06-05'),
(10, 300.00, 'EXPENSE', 'Health', 'Medicine and medical supplies', '2026-06-12'),
(11, 1200.00, 'EXPENSE', 'Shopping', 'New smartphone purchase', '2026-06-14'),
(12, 2000.00, 'INCOME', 'Investment', 'Stock dividend income', '2026-06-15'),
(13, 750.00, 'EXPENSE', 'Food', 'Weekly grocery', '2026-06-22'),
(14, 350.00, 'EXPENSE', 'Transport', 'Bus pass for month', '2026-06-23'),
(15, 150.00, 'EXPENSE', 'Entertainment', 'Netflix subscription', '2026-06-24'),
(16, 500.00, 'EXPENSE', 'Health', 'Dental checkup', '2026-06-25'),
(17, 100.00, 'EXPENSE', 'Education', 'Online course materials', '2026-06-26'),
(18, 1000.00, 'SAVINGS', 'Savings', 'Monthly savings deposit', '2026-06-27'),
(19, 1500.00, 'INCOME', 'Freelance', 'UI/UX design project', '2026-06-28'),
(20, 200.00, 'EXPENSE', 'Food', 'Lunch meetings', '2026-06-29'),
(21, 3000.00, 'INCOME', 'Salary', 'June salary', '2026-06-30'),

-- July 2026 Transactions
(22, 1600.00, 'EXPENSE', 'Food', 'Monthly grocery shopping - July', '2026-07-15'),
(23, 550.00, 'EXPENSE', 'Transport', 'Car fuel - July', '2026-07-16'),
(24, 1000.00, 'INCOME', 'Salary', 'Monthly salary - July', '2026-07-01'),
(25, 250.00, 'EXPENSE', 'Entertainment', 'Movie and dinner - July', '2026-07-17'),
(26, 3500.00, 'INCOME', 'Freelance', 'Freelance project - July', '2026-07-10'),
(27, 900.00, 'EXPENSE', 'Shopping', 'Online shopping - July', '2026-07-18'),
(28, 350.00, 'EXPENSE', 'Food', 'Restaurant dinner - July', '2026-07-19'),
(29, 2700.00, 'INCOME', 'Salary', 'Performance bonus - July', '2026-07-20'),
(30, 500.00, 'EXPENSE', 'Utilities', 'Electricity bill - July', '2026-07-05'),
(31, 350.00, 'EXPENSE', 'Health', 'Medical expenses - July', '2026-07-12'),
(32, 1300.00, 'EXPENSE', 'Shopping', 'New laptop purchase', '2026-07-14'),
(33, 2200.00, 'INCOME', 'Investment', 'Stock dividend - July', '2026-07-15'),
(34, 800.00, 'EXPENSE', 'Food', 'Weekly grocery - July', '2026-07-22'),
(35, 400.00, 'EXPENSE', 'Transport', 'Monthly bus pass - July', '2026-07-23'),
(36, 180.00, 'EXPENSE', 'Entertainment', 'Amazon Prime subscription', '2026-07-24'),
(37, 550.00, 'EXPENSE', 'Health', 'Health insurance premium', '2026-07-25'),
(38, 120.00, 'EXPENSE', 'Education', 'Books purchase', '2026-07-26'),
(39, 1500.00, 'SAVINGS', 'Savings', 'Monthly savings - July', '2026-07-27'),
(40, 1800.00, 'INCOME', 'Freelance', 'Freelance project - July', '2026-07-28'),
(41, 250.00, 'EXPENSE', 'Food', 'Office lunch', '2026-07-29'),
(42, 3200.00, 'INCOME', 'Salary', 'July salary', '2026-07-30');

-- ================================================
-- Reset Auto-increment Sequences
-- ================================================
ALTER TABLE app_user ALTER COLUMN user_id RESTART WITH 5;
ALTER TABLE budget ALTER COLUMN budget_id RESTART WITH 13;
ALTER TABLE transaction ALTER COLUMN transaction_id RESTART WITH 43;

-- ================================================
-- Display Summary
-- ================================================
SELECT '========================================' as '';
SELECT 'UPI FINANCE TRACKER DATABASE CREATED' as '';
SELECT '========================================' as '';
SELECT 'Application running on: http://localhost:5005' as '';
SELECT 'H2 Console: http://localhost:5005/h2-console' as '';
SELECT '========================================' as '';
SELECT 'Tables Created:' as '';
SELECT '  - app_user' as '';
SELECT '  - budget' as '';
SELECT '  - transaction' as '';
SELECT '========================================' as '';
SELECT 'Sample Data Inserted:' as '';
SELECT CONCAT('  - ', COUNT(*), ' users') as '' FROM app_user
UNION ALL
SELECT CONCAT('  - ', COUNT(*), ' budgets') as '' FROM budget
UNION ALL
SELECT CONCAT('  - ', COUNT(*), ' transactions') as '' FROM transaction;