# Business Rules and Validation Document

**Project:** ELEGANCE – The Boutique Edit  
**Assessment:** Navia Markets Limited  
**Date:** 5 December 2026

## 1. Introduction

This document defines the business rules, input validations and application behavior for the ELEGANCE Boutique E-commerce application.

The purpose is to ensure that customers can purchase available products, manage their shopping carts and place orders correctly, while administrators can manage products and orders securely.

## 2. User Management Rules

### BR-07: Unique Email Address

Each customer must register using a unique email address.

**Validation:**
- Email is required.
- Invalid email formats must be rejected.
- Duplicate email registration must be prevented.
- Email uniqueness is checked at the application and database levels.

**Implementation:** `backend/routes/auth.py`

### BR-08: Password Security

Passwords must contain at least eight characters and must never be stored as plain text.

**Validation:**
- Password is required.
- Password length must be at least eight characters.
- Passwords are hashed using bcrypt.
- Login verifies the password against the stored hash.

**Implementation:** `backend/routes/auth.py`

### BR-09: Authentication Required

Customers must log in before accessing protected customer operations.

**Validation:**
- Protected API requests require a valid JWT.
- Customer identity is obtained from the authenticated token.

**Implementation:** `backend/extensions.py`, `backend/routes/`

### BR-10: Guest Checkout

Guest checkout is not allowed.

**Reason:** Requiring login helps maintain customer-specific cart and order records.

### BR-11: Mobile Number Verification

Mobile OTP verification is not mandatory in the current application.

**Reason:** The assessment does not specify an OTP verification requirement.

## 3. Product Management Rules

### BR-12: Product Information

Each product should contain relevant information:
- Product name.
- Product image reference.
- Price.
- Category.
- Description.
- Available sizes.
- Stock quantity.

### BR-13: Non-negative Product Price

Product prices cannot be negative.

**Validation:** Backend product validation must reject negative prices.

**Implementation:** `backend/routes/products.py`

### BR-14: Non-negative Stock

Product size stock quantities cannot be negative.

**Validation:** Backend product validation must reject negative stock values.

**Implementation:** `backend/routes/products.py`

### BR-15: Product Availability

A product size is available for purchase only when its stock quantity is greater than zero.

**Validation:**
- Stock availability is checked during cart operations.
- Stock is checked again during checkout.
- Products with zero stock cannot be purchased.

**Implementation:** `backend/routes/products.py`, `backend/routes/cart.py`, `backend/routes/orders.py`

### BR-16: Administrator Product Management

Only administrators can add or edit products.

**Validation:**
- Valid authentication is required.
- Backend role authorization must verify administrator access.
- Customer requests must be rejected.

**Implementation:** `backend/routes/products.py`

## 4. Product Size Rules

### BR-17: Product Size Selection

Customers must select an available size before adding a size-specific product to the cart.

Supported sizes include:
- S
- M
- L
- XL
- ONE SIZE

### BR-18: Separate Size Inventory

Each size of a product maintains its own stock quantity.

The same product in different sizes must be treated as separate cart entries.

**Implementation:** `backend/models/product.py`, `backend/models/cart.py`

## 5. Shopping Cart Rules

### BR-19: Unique Cart Item Combination

A customer's cart must not contain duplicate entries for the same product and size.

The combination of customer, product and size identifies a cart entry.

**Validation:**
- Adding an existing product and size should increase the existing quantity.
- The same product with a different size should create a separate cart entry.

**Implementation:** `backend/routes/cart.py`, `backend/models/cart.py`

### BR-20: Minimum Cart Quantity

Cart quantity must be an integer greater than or equal to one.

**Validation:**
- Zero is invalid.
- Negative quantities are invalid.
- Non-integer quantities are invalid.

**Implementation:** `backend/routes/cart.py`

### BR-21: Maximum Cart Quantity

Requested cart quantity cannot exceed available stock.

**Validation:**
- Stock is checked when adding an item.
- Stock is checked when updating quantity.
- The frontend quantity control prevents increasing beyond available stock.
- Backend validation remains the final check.

**Implementation:** `backend/routes/cart.py`, `frontend/src/pages/Cart.jsx`

### BR-22: Cart Persistence

Cart contents are stored in the database for authenticated customers and retrieved through backend APIs.

The cart should remain available after browser refresh.

**Implementation:** `backend/routes/cart.py`, `frontend/src/context/CartContext.jsx`

## 6. Checkout and Order Rules

### BR-23: Empty Cart Checkout Prevention

An order cannot be created when the customer's cart is empty.

**Validation:**
- Backend checkout must reject an empty cart.
- Frontend redirects customers with an empty cart to the cart page.

**Implementation:** `backend/routes/orders.py`, `frontend/src/pages/Checkout.jsx`

### BR-24: Checkout Stock Verification

Product stock must be checked again during checkout because stock may change after a product is added to the cart.

**Validation:**
- Verify the product and size.
- Verify available stock.
- Reject an order if requested quantity is unavailable.
- Update stock as part of order processing.

**Implementation:** `backend/routes/orders.py`

### BR-25: Order Creation and Stock Transactions

Order creation and stock updates must be handled consistently using database transactions.

**Validation:**
- Create order and order items.
- Update stock quantities.
- Clear the customer's cart.
- Commit the transaction after successful processing.
- Roll back database changes if processing fails.

**Implementation:** `backend/routes/orders.py`

### BR-26: Customer Order Ownership

Customers can view only their own orders.

**Validation:**
- Customer identity is obtained from the authentication token.
- Order retrieval is filtered using the authenticated customer ID.
- Customers cannot access another customer's order records.

**Implementation:** `backend/routes/orders.py`

### BR-27: Order Status Values

Supported order statuses are:

- Pending
- Confirmed
- Shipped
- Delivered
- Cancelled

The default status of a newly created order is Pending.

### BR-28: Valid Order Status Transitions

The allowed status transitions are:

| Current Status | Allowed Next Status |
|---|---|
| Pending | Confirmed, Cancelled |
| Confirmed | Shipped, Cancelled |
| Shipped | Delivered |
| Delivered | None |
| Cancelled | None |

Invalid status transitions must be rejected by the backend.

**Implementation:** `backend/routes/orders.py`

### BR-29: Order Cancellation

Customers may cancel eligible orders in Pending or Confirmed status.

Delivered and already Cancelled orders cannot be cancelled.

**Validation:**
- Verify that the order belongs to the customer.
- Verify that the current status permits cancellation.
- Update the order status to Cancelled.
- Restore the ordered quantity to the corresponding product size stock.
- Prevent stock from being restored more than once.

**Implementation:** `backend/routes/orders.py`, `frontend/src/pages/Orders.jsx`

## 7. Payment Rules

### BR-30: Cash on Delivery

Cash on Delivery is the payment method supported in the current application.

Online payment gateway processing is not implemented.

## 8. Dashboard Rules

### BR-31: Customer Dashboard

The customer dashboard provides customer-specific information, including:
- Total order count.
- Total amount spent.
- Recently purchased products.

**Implementation:** `backend/routes/dashboard.py`, `frontend/src/pages/CustomerDashboard.jsx`

### BR-32: Administrator Dashboard

The administrator dashboard displays:
- Total users.
- Total products.
- Total orders.
- Revenue information.
- Low-stock products.

The configured low-stock threshold is five units or fewer.

**Implementation:** `backend/routes/dashboard.py`, `frontend/src/pages/AdminDashboard.jsx`

## 9. Important Validation Summary

| Validation | Expected Behavior |
|---|---|
| Empty mandatory fields | Reject submission |
| Invalid email | Reject submission |
| Duplicate email | Reject registration |
| Password shorter than eight characters | Reject registration |
| Negative product price | Reject product data |
| Negative stock quantity | Reject product data |
| Product size with zero stock | Prevent purchase |
| Cart quantity below one | Reject update |
| Cart quantity above stock | Reject update |
| Negative cart quantity | Reject backend request |
| Empty cart checkout | Reject order creation |
| Customer attempts admin operation | Reject unauthorized request |
| Customer accesses another customer's order | Reject unauthorized access |
| Delivered order cancellation | Reject cancellation |

## 10. Edge Cases and Expected Handling

| Edge Case | Expected Behavior |
|---|---|
| Stock reaches zero during checkout | Backend rejects the order |
| Customer refreshes checkout | Cart is retrieved from the database |
| Same product and size added multiple times | Existing cart quantity is updated |
| Same product added in different sizes | Separate cart entries are maintained |
| Negative quantity submitted | Backend returns a validation error |
| Customer opens multiple browser tabs | Database remains the source of cart data; cross-tab synchronization requires further verification |
| Two customers purchase the last available unit simultaneously | Stock locking and rechecking are used; concurrent behavior requires independent testing |

## 11. Conclusion

These business rules define the expected behavior of the ELEGANCE Boutique E-commerce application.

They help maintain customer account security, inventory accuracy, cart consistency, order ownership and administrator access control.

The implementation status and actual test outcomes are maintained separately in `docs/traceability-matrix.md` and `docs/test-cases.md`.