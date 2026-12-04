# Assumptions and Ambiguous Requirements Document

**Project:** ELEGANCE – The Boutique Edit  
**Assessment:** Navia Markets Limited  
**Date:** 5 December 2026

## 1. Introduction

This document describes the assumptions and decisions made during the development of the ELEGANCE Boutique E-commerce application.

The assessment specifies the main business requirements but does not define every operational detail.

Certain decisions were therefore required to establish consistent application behavior.

Each assumption includes:
- The ambiguity or missing requirement.
- Possible approaches.
- Advantages and disadvantages.
- The selected approach.
- The reason for the decision.

These decisions were considered during requirement analysis, database design and application development.

---

## 2. User Management Assumptions

### 2.1 Should Guest Checkout Be Allowed?

**Ambiguity:**

The assessment requires customer registration, login and checkout but does not explicitly state whether customers can place orders without creating an account.

**Possible approaches:**

**Option 1: Allow Guest Checkout**

Advantages:
- Customers can place orders without registration.
- The checkout process may be shorter.
- Customers do not need to create an account.

Disadvantages:
- Customer order history requires additional handling.
- Orders cannot be directly associated with registered customer accounts.
- Guest identity and order ownership require additional validation.

**Option 2: Require Customer Login**

Advantages:
- Each order is associated with an authenticated customer.
- Customers can view their order history.
- Cart information can be maintained against the customer account.
- Customer-specific access control is easier to implement.

Disadvantages:
- Customers must register before placing orders.
- Additional login steps may affect checkout convenience.

**Selected approach:** Require customers to register and log in before checkout.

**Reason:**

The assessment requires user management, customer order history and customer-specific information. Authenticated checkout provides a clear association between customers, carts and orders.

**Final assumption:** Guest checkout is not supported.

---

### 2.2 Should Mobile Number Verification Be Mandatory?

**Ambiguity:**

The assessment does not specify whether customers must verify their mobile numbers using OTP.

**Possible approaches:**

**Option 1: Mandatory OTP Verification**

Advantages:
- Helps verify customer contact details.
- Can improve contact information accuracy.

Disadvantages:
- Requires an OTP service.
- Adds implementation complexity.
- May require an external SMS provider.

**Option 2: Collect Mobile Number Without OTP**

Advantages:
- Simpler checkout process.
- No external OTP integration is required.
- Customer contact details can still be collected.

Disadvantages:
- The application cannot confirm that the number belongs to the customer.

**Selected approach:** Mobile number verification is not mandatory.

**Reason:**

The assessment requires contact information but does not specifically require OTP verification.

**Final assumption:** Customers provide their contact number during checkout without OTP verification.

---

### 2.3 Can Multiple Users Register With the Same Email Address?

**Ambiguity:**

The assessment requires unique email addresses but does not specify how duplicate registration attempts should be handled in detail.

**Possible approaches:**

**Option 1: Allow Duplicate Email Addresses**

Advantages:
- Multiple accounts could technically share one email address.

Disadvantages:
- Login identification becomes ambiguous.
- Password recovery becomes difficult.
- Customer account ownership may become confusing.

**Option 2: Enforce Unique Email Addresses**

Advantages:
- Each email identifies one account.
- Login and password recovery are easier to manage.
- Customer account ownership remains clear.

Disadvantages:
- A customer cannot create multiple accounts using the same email.

**Selected approach:** Email addresses must be unique.

**Reason:**

Unique email identification supports authentication and customer-specific order management.

**Final assumption:** Duplicate email registration is rejected at the application and database levels.

---

## 3. Product Management Assumptions

### 3.1 Product Sizes

**Ambiguity:**

The assessment requires product sizes but does not specify the complete size list or whether every product requires size selection.

**Possible approaches:**
- Use a fixed set of sizes.
- Allow administrators to define custom sizes.
- Use a common ONE SIZE option for products without multiple sizes.

**Selected approach:**

The application supports:
- S
- M
- L
- XL
- ONE SIZE

**Reason:**

These options are suitable for the initial boutique product catalog and keep size management simple.

**Final assumption:**

- Size-specific products require customers to select an available size.
- Products without multiple size options use ONE SIZE.
- Each product-size combination maintains separate stock.

### 3.2 Product Stock Management

**Ambiguity:**

The assessment requires stock quantity management but does not define how stock should be maintained for different sizes.

**Selected approach:**

Stock is maintained separately for every product-size combination.

**Reason:**

For example, a saree may have a different stock quantity from a kurti in each available size. Separate size-level inventory helps prevent incorrect stock calculations.

**Final assumption:** Product availability depends on the stock quantity of the selected size.

### 3.3 Product Image Management

**Ambiguity:**

The assessment requires product images and a default image for products without images but does not specify an image hosting or upload solution.

**Selected approach:**

The current application uses product image references maintained by the frontend and product data.

**Reason:**

This provides a simple approach for the initial product catalog.

**Final assumption:** A complete administrator image-upload and centralized image-storage system is outside the current implementation scope. Default-image fallback behavior requires separate verification.

---

## 4. Shopping Cart Assumptions

### 4.1 Duplicate Product Handling

**Ambiguity:**

The assessment states that duplicate products should update quantity but does not explicitly define whether size should be considered part of product identity.

**Selected approach:**

A cart entry is identified using:
- Customer ID.
- Product ID.
- Product Size ID.

**Reason:**

A customer may need the same product in different sizes. Those quantities must remain separate.

**Final assumption:**

- Same product and same size: Increase the existing cart quantity.
- Same product and different size: Create a separate cart entry.

### 4.2 Cart Persistence

**Ambiguity:**

The assessment requires cart persistence after refresh but does not explicitly specify the storage mechanism.

**Possible approaches:**
- Browser local storage.
- Session storage.
- Database storage.

**Selected approach:** Store cart records in MySQL through the backend.

**Reason:**

Database storage maintains authenticated customer cart information independently of a single browser page.

**Final assumption:** The customer's cart is retrieved from the backend after refresh. Cross-tab synchronization still requires additional verification.

---

## 5. Order Management Assumptions

### 5.1 Initial Order Status

**Ambiguity:**

The assessment lists order statuses but does not specify the initial status of a newly created order.

**Selected approach:** Every successfully created order starts with Pending status.

**Reason:**

Pending represents an order that has been placed but has not yet been processed by an administrator.

### 5.2 Order Status Transitions

**Ambiguity:**

The assessment lists five order statuses but does not specify which transitions are permitted.

**Selected approach:**

| Current Status | Allowed Next Status |
|---|---|
| Pending | Confirmed, Cancelled |
| Confirmed | Shipped, Cancelled |
| Shipped | Delivered |
| Delivered | None |
| Cancelled | None |

**Reason:**

This sequence represents a normal order-processing lifecycle and prevents invalid status changes.

**Final assumption:** Delivered and Cancelled are terminal statuses.

### 5.3 Order Cancellation

**Ambiguity:**

The assessment states that Delivered orders cannot be cancelled but does not fully define cancellation behavior for earlier statuses.

**Selected approach:**

- Pending orders can be cancelled.
- Confirmed orders can be cancelled.
- Shipped orders cannot be cancelled through the implemented status workflow.
- Delivered orders cannot be cancelled.
- Cancelled orders cannot be cancelled again.

**Stock restoration assumption:**

When an eligible order is cancelled, the corresponding ordered quantities are restored to product-size inventory.

**Reason:**

This maintains inventory consistency when an order is cancelled before shipment.

### 5.4 Inventory Verification During Checkout

**Ambiguity:**

The assessment requires stock verification during checkout but does not specify the database concurrency mechanism.

**Selected approach:**

The backend rechecks stock and uses database transaction handling and row locking in the checkout process.

**Reason:**

Stock may change after a product is added to the cart. Rechecking availability reduces the risk of creating orders for unavailable products.

**Final assumption:** Concurrent checkout behavior must be independently tested before claiming that overselling has been completely prevented.

### 5.5 Payment Method

**Ambiguity:**

The assessment requires checkout but does not specify a payment gateway or online payment method.

**Possible approaches:**
- Integrate an online payment gateway.
- Support Cash on Delivery.
- Provide a demonstration payment flow.

**Selected approach:** Cash on Delivery.

**Reason:**

Cash on Delivery supports the basic order-placement workflow without requiring an external payment provider.

**Final assumption:** Online payment processing is outside the current implementation scope.

---

## 6. Dashboard Assumptions

### 6.1 Low-Stock Threshold

**Ambiguity:**

The assessment requires administrators to view low-stock products but does not define the numerical threshold.

**Selected approach:** Stock quantity of five units or fewer is treated as low stock.

**Reason:**

A threshold provides administrators with a simple inventory warning.

**Final assumption:** Low-stock threshold is 5 units or fewer.

### 6.2 Revenue Calculation

**Ambiguity:**

The assessment requires revenue information but does not define the exact calculation method.

**Selected approach:**

The administrator dashboard uses stored order information to display revenue statistics.

**Final assumption:** Revenue figures are based on application order records and are demonstration statistics. They are not proof of actual payments received, because online payment processing is not integrated.

---

## 7. Authentication and Security Assumptions

### 7.1 Authentication Method

**Selected approach:** JWT authentication.

**Reason:**

JWT provides a way to authenticate API requests from the React frontend to protected Flask endpoints.

**Final assumption:** Protected customer and administrator operations require valid authentication tokens.

### 7.2 Password Storage

**Selected approach:** bcrypt password hashing.

**Reason:**

Passwords should not be stored as plain text. bcrypt helps protect stored password values.

**Final assumption:** Authentication verifies entered passwords against stored password hashes.

### 7.3 Administrator Account Creation

**Selected approach:**

An administrator account is created through a dedicated setup process using a password hash.

**Reason:**

Administrator access should be established securely rather than allowing customers to select administrator privileges during normal registration.

**Final assumption:** Administrator roles are assigned through the administrator setup process.

---

## 8. Development and Technical Assumptions

### 8.1 Frontend and Backend Communication

**Selected approach:**

React communicates with Flask APIs using Axios.

**Reason:**

This separates user interface responsibilities from backend business logic.

### 8.2 Database Integration

**Selected approach:**

MySQL is integrated using Flask-SQLAlchemy and PyMySQL.

**Reason:**

Flask-SQLAlchemy provides ORM-based database models and relationships, while PyMySQL acts as the MySQL database driver.

**Final assumption:** One consistent ORM-based database integration approach is used.

### 8.3 Development Environment

**Selected approach:**

The application is developed and tested locally using:
- Windows.
- Visual Studio Code.
- Python.
- Node.js and npm.
- MySQL Workbench.

**Final assumption:** The current application is intended for local demonstration and assessment. Public deployment is not included in the completed implementation.

---

## 9. Scope Exclusions and Future Improvements

The following items are outside the current mandatory implementation scope:

- Guest checkout.
- Mobile OTP verification.
- Online payment gateway integration.
- Complete email-based password reset delivery.
- Centralized product image upload and storage.
- Wishlist.
- Coupon codes.
- Product reviews and ratings.
- Recently viewed products.
- AI-powered recommendations.
- Public production deployment.

These features may be considered in future versions.

---

## 10. Conclusion

This document records the important assumptions made during the development of the ELEGANCE Boutique E-commerce application.

The decisions were selected to keep the application aligned with the assessment requirements while maintaining a manageable and understandable implementation.

These assumptions helped guide database design, authentication, product inventory, cart handling, checkout, order processing and administrator operations.

All assumptions and incomplete requirements should be considered alongside the actual implementation, test results and known limitations documented in the project.

