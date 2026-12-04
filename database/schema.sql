
CREATE DATABASE IF NOT EXISTS boutique_ecommerce;

USE boutique_ecommerce;

-- 1. Users table
CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('customer', 'admin') DEFAULT 'customer',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Categories table
CREATE TABLE categories (
    category_id INT AUTO_INCREMENT PRIMARY KEY,
    category_name VARCHAR(100) NOT NULL UNIQUE
);

-- 3. Products table
CREATE TABLE products (
    product_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL CHECK (price >= 0),
    image VARCHAR(255) DEFAULT NULL,
    category_id INT,
    FOREIGN KEY (category_id)
        REFERENCES categories(category_id)
);

-- 4. Product sizes table
CREATE TABLE product_sizes (
    size_id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT NOT NULL,
    size ENUM('S', 'M', 'L', 'XL') NOT NULL,
    stock_quantity INT NOT NULL DEFAULT 0 CHECK (stock_quantity >= 0),
    UNIQUE (product_id, size),
    FOREIGN KEY (product_id)
        REFERENCES products(product_id)
);

-- 5. Cart items table
CREATE TABLE cart_items (
    cart_item_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    product_id INT NOT NULL,
    size_id INT NOT NULL,
    quantity INT NOT NULL CHECK (quantity >= 1),
    UNIQUE (user_id, product_id, size_id),
    FOREIGN KEY (user_id) REFERENCES users(user_id),
    FOREIGN KEY (product_id) REFERENCES products(product_id),
    FOREIGN KEY (size_id) REFERENCES product_sizes(size_id)
);

-- 6. Orders table
CREATE TABLE orders (
    order_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL CHECK (total_amount >= 0),
    status ENUM(
        'Pending',
        'Confirmed',
        'Shipped',
        'Delivered',
        'Cancelled'
    ) DEFAULT 'Pending',
    shipping_address TEXT NOT NULL,
    phone VARCHAR(20) NOT NULL,
    payment_method VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id)
);

-- 7. Order items table
CREATE TABLE order_items (
    order_item_id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    size_id INT NOT NULL,
    quantity INT NOT NULL CHECK (quantity >= 1),
    price DECIMAL(10,2) NOT NULL CHECK (price >= 0),
    FOREIGN KEY (order_id) REFERENCES orders(order_id),
    FOREIGN KEY (product_id) REFERENCES products(product_id),
    FOREIGN KEY (size_id) REFERENCES product_sizes(size_id)
);

-- 8. Password reset tokens table
CREATE TABLE password_reset_tokens (
    token_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    token_hash VARCHAR(255) NOT NULL,
    expires_at DATETIME NOT NULL,
    used BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (user_id) REFERENCES users(user_id)
);

SELECT * FROM categories;

SHOW TABLES;



INSERT INTO categories (category_name)
VALUES
('Dresses'),
('Tops'),
('Kurtis'),
('Accessories');

INSERT INTO products (name, description, price, image, category_id)
VALUES
('Floral Maxi Dress', 'Beautiful floral printed maxi dress', 1299.00, 'floral-dress.jpg', 1),
('Casual Cotton Top', 'Comfortable cotton casual top', 599.00, 'cotton-top.jpg', 2),
('Printed Kurti', 'Traditional printed kurti', 899.00, 'printed-kurti.jpg', 3),
('Fashion Earrings', 'Stylish fashion earrings', 299.00, 'earrings.jpg', 4);

SELECT * FROM products;

INSERT INTO product_sizes (product_id, size, stock_quantity)
VALUES
(1, 'S', 10),
(1, 'M', 15),
(1, 'L', 12),
(1, 'XL', 8),

(2, 'S', 10),
(2, 'M', 15),
(2, 'L', 12),
(2, 'XL', 8),

(3, 'S', 10),
(3, 'M', 15),
(3, 'L', 12),
(3, 'XL', 8),

(4, 'S', 10),
(4, 'M', 15),
(4, 'L', 12),
(4, 'XL', 8);

SELECT * FROM product_sizes;


SELECT
    p.name,
    p.price,
    ps.size,
    ps.stock_quantity
FROM products p
JOIN product_sizes ps
ON p.product_id = ps.product_id
ORDER BY p.product_id, ps.size_id;

USE boutique_ecommerce;

SHOW CREATE TABLE cart_items;

SHOW INDEX FROM cart_items;

SELECT
    TABLE_NAME,
    COLUMN_NAME,
    CONSTRAINT_NAME,
    REFERENCED_TABLE_NAME,
    REFERENCED_COLUMN_NAME
FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE
WHERE TABLE_SCHEMA = 'boutique_ecommerce'
AND TABLE_NAME = 'cart_items'
AND REFERENCED_TABLE_NAME IS NOT NULL;

USE boutique_ecommerce;

INSERT INTO users (name, email, password_hash, role)
VALUES (
    'Admin',
    'admin@boutique.com',
    '$2b$12$LGY482HYbNhvxFIju26V9Ow3tFk0kMNofok.GwVuHqSltNJioqhjO',
    'admin'
);

SELECT user_id, name, email, role
FROM users
WHERE role = 'admin';