# Requirement Analysis Document

**Project Name:** ELEGANCE – The Boutique Edit  
**Company:** Navia Markets Limited  
**Project Type:** Full-Stack Boutique E-commerce Web Application  
**Assessment Date:** 5 December 2026

---

## 1. Project Overview

The objective of this project is to develop a boutique e-commerce web application that allows customers to browse boutique products, add products to a shopping cart and place orders.

The application must support two types of users:

1. Customer
2. Administrator

Customers should be able to register, log in, browse products, manage their shopping carts, place orders and view their order history.

Administrators should be able to manage products, view customer orders, update order statuses and monitor application statistics.

The application is developed using React.js, Python Flask and MySQL.

## 2. Business Objectives

The main business objectives are:

- Provide customers with an online boutique shopping experience.
- Allow customers to browse and search products easily.
- Maintain accurate product sizes and stock quantities.
- Support secure customer authentication.
- Allow customers to add products to carts and place orders.
- Provide order tracking through different order statuses.
- Allow administrators to manage products and orders.
- Maintain consistency between product inventory and customer orders.
- Protect customer information and restrict unauthorized operations.

## 3. User Roles and Responsibilities

### 3.1 Customer

A customer should be able to:

- Register an account.
- Log in and log out.
- View and update their profile.
- Browse the product catalog.
- Search products.
- Filter products by category.
- View product details.
- Select available product sizes.
- Add products to the shopping cart.
- Update cart quantities.
- Remove cart items.
- View the cart total.
- Proceed to checkout.
- Receive order confirmation.
- View their order history.
- Cancel eligible orders.
- View order statuses.
- Access their customer dashboard.

### 3.2 Administrator

An administrator should be able to:

- Log in securely.
- View administrator dashboard statistics.
- View total users.
- View total products.
- View total orders.
- View revenue information.
- View low-stock products.
- Add new products.
- Edit existing products.
- View all customer orders.
- View customer and order information.
- Update order statuses.

Administrator operations must be protected by backend authorization.

## 4. Functional Requirements

### 4.1 User Management

**FR-01: User Registration**

The application must allow new customers to create accounts using required registration details.

**FR-02: User Login**

Registered users must be able to log in using their email address and password.

**FR-03: User Profile**

Customers must be able to view and update their profile information.

**FR-04: Password Reset**

The application must support a password reset process for customers who forget their passwords.

**FR-05: Authentication and Authorization**

Protected operations must require authentication, and administrator operations must require administrator permissions.

### 4.2 Product Management

**FR-06: Product Catalog**

Customers must be able to view available boutique products.

**FR-07: Product Search**

Customers must be able to search products using product names or relevant search terms.

**FR-08: Category Filtering**

Customers must be able to filter products by categories.

**FR-09: Product Details**

Customers must be able to view individual product information.

Product information must include:

- Product name.
- Product image.
- Price.
- Category.
- Available sizes.
- Stock quantity.
- Product description.

**FR-10: Administrator Product Management**

Administrators must be able to add and edit products.

Customers must not be allowed to perform these operations.

### 4.3 Shopping Cart

**FR-11: Add to Cart**

Customers must be able to add selected products and available sizes to their shopping carts.

**FR-12: Remove from Cart**

Customers must be able to remove products from their carts.

**FR-13: Update Quantity**

Customers must be able to increase or decrease product quantities.

**FR-14: Cart Total**

The application must calculate and display the total amount based on cart items and quantities.

**FR-15: Cart Persistence**

Cart information must remain available after browser refresh for authenticated customers.

**FR-16: Duplicate Cart Handling**

Adding the same product and size multiple times must update the existing cart entry rather than create duplicate entries.

The same product with different sizes must be treated as separate cart entries.

### 4.4 Order Management

**FR-17: Checkout**

Customers must be able to place orders using the products in their shopping carts.

**FR-18: Order Confirmation**

The application must display an order confirmation after successful order creation.

**FR-19: Order History**

Customers must be able to view their previous orders.

**FR-20: Order Status**

The application must support the following order statuses:

- Pending.
- Confirmed.
- Shipped.
- Delivered.
- Cancelled.

**FR-21: Order Cancellation**

Customers must be able to cancel eligible orders. Delivered orders must not be cancellable.

**FR-22: Administrator Order Management**

Administrators must be able to view orders and update their statuses according to the permitted business rules.

### 4.5 Customer Dashboard

**FR-23: Customer Statistics**

The customer dashboard must display:

- Total orders.
- Total amount spent.
- Recently purchased products.

### 4.6 Administrator Dashboard

**FR-24: Administrator Statistics**

The administrator dashboard must display:

- Total users.
- Total products.
- Total orders.
- Revenue summary.
- Low-stock products.

## 5. Business Rules

The following rules are specified in the assessment:

| Rule ID | Business Rule |
|---|---|
| BR-01 | A user can purchase only available products. |
| BR-02 | A product becomes unavailable when stock reaches zero. |
| BR-03 | A cart cannot contain duplicate products. |
| BR-04 | An order cannot be placed with an empty cart. |
| BR-05 | Users can only view their own orders. |
| BR-06 | Only administrators can add or edit products. |

Detailed rules and validations are documented separately in `business-rules.md`.

## 6. Input Validation Requirements

The application must validate important inputs on the backend.

### 6.1 User Validation

- Email addresses must be unique.
- Email formats must be valid.
- Passwords must contain at least eight characters.
- Mandatory fields must not be empty.
- Passwords must be securely hashed.

### 6.2 Product Validation

- Product price cannot be negative.
- Stock quantity cannot be negative.
- Product information must be valid.
- Out-of-stock products must not be available for purchase.
- Only administrators can add or edit products.

### 6.3 Cart Validation

- Cart quantity must be at least one.
- Quantity cannot exceed available stock.
- Negative quantities must be rejected.
- Duplicate product and size combinations must update the existing cart entry.

### 6.4 Order Validation

- Customers must be authenticated before checkout.
- Empty-cart checkout must be rejected.
- Product stock must be checked before order creation.
- Delivered orders cannot be cancelled.
- Customers must only access their own orders.

## 7. Ambiguous Requirements and Decisions

The original assessment does not specify every operational detail. The following assumptions were selected for this implementation.

### 7.1 Guest Checkout

**Possible approaches:**

- Allow customers to place orders without registering.
- Require customers to register and log in before checkout.

**Selected approach:** Login is required before checkout.

**Reason:** Authenticated checkout helps associate carts and orders with individual customer accounts.

### 7.2 Mobile Number Verification

**Possible approaches:**

- Require mobile OTP verification.
- Allow customers to provide a contact number without OTP verification.

**Selected approach:** Mobile OTP verification is not mandatory.

**Reason:** The assessment requires customer contact information but does not explicitly require OTP integration.

### 7.3 Duplicate Email Registration

**Possible approaches:**

- Allow multiple accounts using the same email.
- Enforce unique email addresses.

**Selected approach:** Email addresses must be unique.

**Reason:** Unique email addresses support reliable customer identification and authentication.

### 7.4 Product Size Management

**Selected approach:**

- Maintain individual stock quantities for product sizes.
- Support S, M, L, XL and ONE SIZE.
- Treat different product-size combinations as separate cart entries.

**Reason:** A boutique product may have different inventory quantities for different sizes.

### 7.5 Payment Method

**Selected approach:** Cash on Delivery is used for the current implementation.

**Reason:** The assessment does not require a specific online payment provider.

### 7.6 Low-Stock Threshold

**Selected approach:** Five units or fewer are treated as low stock.

**Reason:** The threshold provides an operational indicator for administrators. It is an implementation assumption, not a threshold explicitly specified in the assessment.

## 8. Edge Cases and Expected Behavior

The assessment identifies several situations that require special handling.

| Edge Case | Expected Behavior |
|---|---|
| Product stock becomes zero during checkout | Display an error and reject the order |
| Customer refreshes checkout | Cart data should persist |
| Customer adds the same product multiple times | Update the existing quantity |
| Customer enters a negative quantity | Reject the request |
| Customer opens multiple browser tabs | Cart data should remain consistent |
| Two customers attempt to purchase the last available item | Prevent overselling through stock verification and transaction handling |

Additional scenarios include:

- Duplicate registration.
- Invalid login.
- Short passwords.
- Invalid email formats.
- Unauthorized administrator operations.
- Delivered-order cancellation.
- Invalid product prices.
- Negative stock quantities.
- Different sizes of the same product.

## 9. Non-Functional Requirements

The assessment focuses primarily on functional behavior. The following quality considerations were also applied during implementation.

### 9.1 Security

- Passwords must be hashed.
- Authentication must protect customer operations.
- Administrator APIs must verify user roles.
- Database credentials and secret keys must be stored outside source code.
- Customer-specific information must be protected.

### 9.2 Data Integrity

- Database relationships must maintain consistency.
- Product stock quantities must be accurate.
- Cart quantities must respect inventory.
- Order creation and stock updates must be handled consistently.

### 9.3 Usability

- The website should provide clear navigation.
- Product information should be easy to understand.
- Customer actions should provide useful feedback.
- Forms should display appropriate validation messages.

### 9.4 Maintainability

- Frontend and backend responsibilities should be separated.
- Reusable React components and contexts should be maintained.
- Backend routes and database models should be organized into suitable modules.
- Documentation should explain setup and business decisions.

## 10. Technology Selection

| Layer | Selected Technology | Purpose |
|---|---|---|
| Frontend | React.js | Build interactive user interfaces |
| Programming Language | JavaScript | Frontend application logic |
| Routing | React Router DOM | Navigate between pages |
| API Communication | Axios | Communicate with backend APIs |
| Backend | Python Flask | Implement REST APIs and business logic |
| Cross-Origin Support | Flask-CORS | Allow local frontend-backend communication |
| ORM | Flask-SQLAlchemy | Manage database models and queries |
| Database Driver | PyMySQL | Connect Python applications to MySQL |
| Database | MySQL | Store application data |
| Authentication | Flask-JWT-Extended | Manage authenticated API access |
| Password Security | bcrypt | Hash and verify passwords |

## 11. Project Architecture

The application follows a three-layer architecture.

### Frontend Layer

React handles:

- Customer and administrator interfaces.
- Product displays.
- Forms and validation feedback.
- Cart interactions.
- API requests.

### Backend Layer

Flask handles:

- Authentication.
- Authorization.
- Input validation.
- Product operations.
- Cart operations.
- Checkout.
- Order processing.
- Dashboard data.

### Database Layer

MySQL stores:

- Users.
- Categories.
- Products.
- Product sizes and stock.
- Cart items.
- Orders.
- Order items.
- Password reset tokens.

**Data Flow:**

Customer/Admin → React → Axios → Flask API → SQLAlchemy → MySQL

The backend returns JSON responses to the frontend.

## 12. Acceptance Criteria

The application is expected to satisfy the following criteria:

1. Customers can register and log in.
2. Customers can browse, search and filter boutique products.
3. Customers can view product details and available sizes.
4. Customers can add, update and remove cart items.
5. Cart contents persist after browser refresh.
6. Invalid quantities are rejected.
7. Empty-cart checkout is prevented.
8. Customers can place orders when products are available.
9. Customers can view their own order histories.
10. Eligible order cancellations restore stock.
11. Administrators can add and edit products.
12. Administrators can view orders and update order statuses.
13. Customers cannot perform administrator-only operations.
14. Customer and administrator dashboards display relevant information.

Actual implementation and test results are recorded in `docs/traceability-matrix.md` and `docs/test-cases.md`.

## 13. Project Scope and Exclusions

The current application focuses on the mandatory e-commerce workflow.

The following optional enhancements are outside the current implementation scope:

- Wishlist.
- Coupon codes.
- Product reviews.
- Recently viewed products.
- AI-powered product recommendations.

Additional production features such as online payment gateway integration, complete email-based password reset and public deployment remain future improvements.

## 14. Conclusion

This requirement analysis establishes the functional scope, business rules, validation expectations, ambiguous requirement decisions and technical architecture for the ELEGANCE Boutique E-commerce application.

The requirements were used as the foundation for database design, frontend development, backend implementation and testing.

Incomplete and unverified requirements are tracked separately so that the implementation status is represented accurately.