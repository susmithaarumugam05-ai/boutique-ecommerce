# Database Design Document

**Project:** ELEGANCE – The Boutique Edit  
**Assessment:** Navia Markets Limited  
**Database:** MySQL  
**Backend Integration:** Flask-SQLAlchemy with PyMySQL  
**Date:** 5 December 2026

## 1. Introduction

This document describes the database design used in the ELEGANCE Boutique E-commerce application.

MySQL is used to store customer information, product details, product sizes, stock quantities, shopping cart items, orders and password reset information.

Flask-SQLAlchemy is used as the ORM (Object Relational Mapper) to interact with the MySQL database.

An ORM allows Python code to communicate with database tables using models and objects instead of writing raw SQL for every operation.

## 2. Database Information

**Database Name:** `boutique_ecommerce`

The application contains eight main tables:

1. users
2. categories
3. products
4. product_sizes
5. cart_items
6. orders
7. order_items
8. password_reset_tokens

## 3. Database Tables

### 3.1 users

**Purpose:** Stores customer and administrator account information.

| Column | Purpose |
|---|---|
| user_id | Primary key identifying each user |
| name | User's name |
| email | User's unique email address |
| password_hash | Securely hashed password |
| role | User role: customer or administrator |

**Important constraints:**
- `user_id` is the primary key.
- Email addresses must be unique.
- Mandatory fields must not be empty.
- Passwords must be stored as hashes, not plain text.

### 3.2 categories

**Purpose:** Stores product categories.

| Column | Purpose |
|---|---|
| category_id | Primary key |
| category_name | Name of the product category |

Example categories:
- Sarees
- Tops
- Kurtis
- Accessories

Each category can contain multiple products.

### 3.3 products

**Purpose:** Stores boutique product information.

| Column | Purpose |
|---|---|
| product_id | Primary key |
| name | Product name |
| description | Product description |
| price | Product selling price |
| image | Product image reference |
| category_id | Foreign key referencing categories |

**Important constraints:**
- `product_id` is the primary key.
- `category_id` references the categories table.
- Product price cannot be negative.

### 3.4 product_sizes

**Purpose:** Maintains available sizes and stock quantities for each product.

| Column | Purpose |
|---|---|
| size_id | Primary key |
| product_id | Foreign key referencing products |
| size | Available product size |
| stock_quantity | Available quantity for that size |

Supported sizes include:
- S
- M
- L
- XL
- ONE SIZE

**Important constraints:**
- `size_id` is the primary key.
- `product_id` references products.
- Stock quantity cannot be negative.
- Each product and size combination should be unique.

**Example:**

| Product | Size | Stock |
|---|---|---:|
| Floral Printed Saree | S | 10 |
| Floral Printed Saree | M | 8 |
| Floral Printed Saree | L | 5 |

Each size maintains independent inventory.

### 3.5 cart_items

**Purpose:** Stores products that customers have added to their shopping carts.

| Column | Purpose |
|---|---|
| cart_item_id | Primary key |
| user_id | Foreign key referencing users |
| product_id | Foreign key referencing products |
| size_id | Foreign key referencing product_sizes |
| quantity | Requested cart quantity |

**Important constraints:**
- `cart_item_id` is the primary key.
- `user_id`, `product_id` and `size_id` reference their respective tables.
- Quantity must be at least one.
- The combination of `user_id`, `product_id` and `size_id` must be unique.

**Business logic:**

When a customer adds the same product and size again, the existing cart quantity is increased instead of creating another identical entry.

The same product in different sizes can have separate cart entries.

### 3.6 orders

**Purpose:** Stores customer order and checkout information.

| Column | Purpose |
|---|---|
| order_id | Primary key |
| user_id | Foreign key referencing users |
| total_amount | Total order amount |
| status | Current order status |
| shipping_address | Customer delivery address |
| phone | Customer contact number |
| payment_method | Selected payment method |
| created_at | Order creation date and time |

**Supported order statuses:**
- Pending
- Confirmed
- Shipped
- Delivered
- Cancelled

New orders are created with Pending status.

### 3.7 order_items

**Purpose:** Stores the individual products included in each order.

| Column | Purpose |
|---|---|
| order_item_id | Primary key |
| order_id | Foreign key referencing orders |
| product_id | Foreign key referencing products |
| size_id | Foreign key referencing product_sizes |
| quantity | Ordered quantity |
| price | Product price recorded for the order |

**Why is price stored in order_items?**

The price recorded when an order is placed should remain available in the order history even if the administrator changes the current product price later.

### 3.8 password_reset_tokens

**Purpose:** Stores password reset token information.

| Column | Purpose |
|---|---|
| token_id | Primary key |
| user_id | Foreign key referencing users |
| token_hash | Hashed reset token |
| expires_at | Token expiry time |
| used | Indicates whether the token has already been used |

**Security considerations:**
- The reset token is stored as a hash.
- Expired tokens must not be accepted.
- Used tokens must not be reused.

## 4. Database Relationships

The main table relationships are:

| Parent Table | Child Table | Relationship |
|---|---|---|
| users | cart_items | One-to-Many |
| users | orders | One-to-Many |
| users | password_reset_tokens | One-to-Many |
| categories | products | One-to-Many |
| products | product_sizes | One-to-Many |
| products | cart_items | One-to-Many |
| product_sizes | cart_items | One-to-Many |
| orders | order_items | One-to-Many |
| products | order_items | One-to-Many |
| product_sizes | order_items | One-to-Many |

## 5. Entity Relationship Diagram

The following diagram represents the logical database relationships.

```mermaid id="m4x8q2"
erDiagram
    USERS ||--o{ CART_ITEMS : owns
    USERS ||--o{ ORDERS : places
    USERS ||--o{ PASSWORD_RESET_TOKENS : requests

    CATEGORIES ||--o{ PRODUCTS : contains

    PRODUCTS ||--o{ PRODUCT_SIZES : has
    PRODUCTS ||--o{ CART_ITEMS : added_to
    PRODUCT_SIZES ||--o{ CART_ITEMS : selected_as

    ORDERS ||--o{ ORDER_ITEMS : contains
    PRODUCTS ||--o{ ORDER_ITEMS : ordered_as
    PRODUCT_SIZES ||--o{ ORDER_ITEMS : ordered_in
```

## 6. Primary Keys and Foreign Keys

Primary keys uniquely identify each record.

For example:
- `users.user_id`
- `products.product_id`
- `orders.order_id`

Foreign keys connect related records across tables.

For example:
- `products.category_id` references `categories.category_id`.
- `cart_items.user_id` references `users.user_id`.
- `orders.user_id` references `users.user_id`.
- `order_items.order_id` references `orders.order_id`.

These relationships help maintain data consistency.

## 7. Important Database Constraints

The database design uses the following important constraints:

### Unique Constraints
- Unique email address in the users table.
- Unique product and size combination in product_sizes.
- Unique user, product and size combination in cart_items.

### Foreign Key Constraints
Foreign keys maintain relationships between users, categories, products, sizes, carts and orders.

### Validation Constraints
- Product price must not be negative.
- Product stock must not be negative.
- Cart quantity must be at least one.
- Required fields must contain valid values.

Application-level validation is also used in Flask before database operations.

## 8. Database Transactions and Inventory Management

Checkout involves multiple database operations:

1. Retrieve the authenticated customer's cart.
2. Verify that the cart is not empty.
3. Lock and recheck the relevant product-size inventory records.
4. Verify that sufficient stock is available.
5. Calculate the order total.
6. Create the order record.
7. Create the order item records.
8. Reduce the corresponding stock quantities.
9. Clear the customer's cart.
10. Commit the transaction.

If an error occurs during transaction processing, the database changes should be rolled back.

This approach helps maintain consistency between order records and inventory quantities.

The checkout implementation includes transaction handling and row locking. Concurrent checkout behavior still requires independent testing.

## 9. Order Cancellation and Stock Restoration

When an eligible order is cancelled:

1. Verify the authenticated customer owns the order.
2. Verify that the order status permits cancellation.
3. Update the status to Cancelled.
4. Restore the ordered quantity to the corresponding product-size stock.
5. Commit the database changes.

The application restricts cancellation to eligible order statuses and uses backend logic to handle stock restoration.

## 10. Database Integration

The application uses:

- MySQL as the relational database.
- Flask-SQLAlchemy for ORM-based database operations.
- PyMySQL as the MySQL database driver.

**Why was Flask-SQLAlchemy selected?**

It allows the backend to work with database models and relationships using Python classes. It also provides query and transaction management support.

A consistent ORM-based approach keeps database operations organized and reduces the need for repetitive raw SQL queries.

## 11. Database Setup

The database schema is maintained in:

`database/schema.sql`

The script contains the database creation and table definitions.

### Setup Steps

1. Open MySQL Workbench.
2. Connect to the local MySQL instance.
3. Open `database/schema.sql`.
4. Execute the SQL script.
5. Confirm that the `boutique_ecommerce` database is available.
6. Verify that the tables have been created successfully.

## 12. Database Security

The following practices are used:

- Passwords are hashed using bcrypt.
- Database credentials are maintained in environment configuration.
- Secret values are not included in the source repository.
- Authenticated customer identity is used for customer-specific data.
- Backend role checks protect administrator operations.
- Database operations use SQLAlchemy ORM.

## 13. Conclusion

The database design supports the main requirements of the ELEGANCE Boutique E-commerce application.

It maintains customer accounts, product information, independent size-level stock, shopping carts, orders and password reset information.

Primary keys, foreign keys, unique constraints, application-level validations and transaction handling help maintain data integrity.

The database schema is implemented using MySQL and integrated with the Flask backend through Flask-SQLAlchemy.