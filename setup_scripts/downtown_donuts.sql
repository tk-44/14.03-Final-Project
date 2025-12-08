-- 1. Create Database
CREATE DATABASE IF NOT EXISTS cs208demo;
USE cs208demo;

-- 2. Create the MENU table
CREATE TABLE menu_items (
    item_id INT AUTO_INCREMENT PRIMARY KEY,
    category VARCHAR(50), 
    item_name VARCHAR(100) NOT NULL,
    description VARCHAR(255),
    price DECIMAL(5, 2),
    is_available BOOLEAN DEFAULT TRUE
);

-- 3. Create the COMMENTS table
CREATE TABLE customer_comments (
    comment_id INT AUTO_INCREMENT PRIMARY KEY,
    customer_name VARCHAR(100),
    comment_text TEXT,
    rating INT DEFAULT 5,
    submission_date DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 4. Add Data
INSERT INTO menu_items (category, item_name, description, price) VALUES
('Donuts', 'The Downtown Classic', 'Our signature glazed donut.', 1.50),
('Donuts', 'Old Fashioned', 'Crunchy, cake-style donut with nutmeg.', 1.75),
('Donuts', 'Sprinkle', 'vanilla/chocolate frosting with sprinkles', 1.75),
('Coffee', 'House Drip', 'Freshly brewed artisan roast.', 2.50);

INSERT INTO customer_comments (customer_name, comment_text) VALUES 
('Jerry Smith', 'Best coffee in town!');