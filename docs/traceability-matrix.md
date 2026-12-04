# Requirement Traceability Matrix

**Project:** ELEGANCE – The Boutique Edit  
**Assessment:** Navia Markets Limited  
**Date:** 5 December 2026

## 1. Purpose

This document maps the original assessment requirements to their implementation locations, related business rules, validations, test cases and implementation status.

The purpose is to demonstrate that the application was developed based on business requirements and that incomplete or unverified features are clearly identified.

### Status Definitions

- **COMPLETED:** Implemented and the main functionality has been verified.
- **PARTIALLY COMPLETED:** Some implementation or verification remains incomplete.
- **IMPLEMENTED – NOT FULLY TESTED:** Implementation exists, but complete verification has not been performed.
- **NOT IMPLEMENTED:** Feature has not been implemented.

## 2. User Management

| Original Requirement | Implementation Location | Business Rule | Validation | Test Case ID | Status |
|---|---|---|---|---|---|
| User registration | `backend/routes/auth.py`, `frontend/src/pages/Register.jsx` | Unique customer accounts | Required fields, email format, duplicate email, minimum password length | TC-001, TC-002, TC-027, TC-028 | COMPLETED |
| User login | `backend/routes/auth.py`, `frontend/src/pages/Login.jsx` | Authenticated access | Credential verification and password hashing | TC-003, TC-004 | COMPLETED |
| User profile | `backend/routes/auth.py`, `frontend/src/pages/Profile.jsx` | Customer can manage own profile | Authentication and duplicate email validation | TC-005 | COMPLETED |
| Password reset | `backend/routes/auth.py`, `backend/models/password_reset.py` | Reset token must be valid and time-limited | Hashed token, expiry and used-token validation | API-level test performed | PARTIALLY COMPLETED |
| Guest checkout decision | `docs/assumptions.md` | Login required before checkout | Customer authentication | TC-015, TC-016 | COMPLETED |
| Mobile verification decision | `docs/assumptions.md` | Mobile verification is not mandatory | Phone number validated during checkout | Checkout tested | IMPLEMENTED – NOT FULLY TESTED |
| Unique email addresses | `backend/routes/auth.py`, database users table | One account per email | Application validation and database uniqueness | TC-002 | COMPLETED |

## 3. Product Management

| Original Requirement | Implementation Location | Business Rule | Validation | Test Case ID | Status |
|---|---|---|---|---|---|
| View product catalog | `frontend/src/pages/Products.jsx`, `backend/routes/products.py` | Customers can browse available products | Product retrieval from database | TC-006, TC-007 | COMPLETED |
| Search products | `frontend/src/pages/Products.jsx`, `backend/routes/products.py` | Search must return matching products | Search query handling | TC-007 | COMPLETED |
| Filter by category | `frontend/src/pages/Products.jsx`, `backend/routes/products.py` | Products must belong to valid categories | Category filtering | TC-006 | COMPLETED |
| View product details | `frontend/src/pages/ProductDetails.jsx`, `backend/routes/products.py` | Product details must be displayed | Product lookup | TC-008 | COMPLETED |
| Product images | `frontend/src/pages/Products.jsx`, `frontend/src/pages/ProductDetails.jsx` | Product images should be available | Image reference handling | Default-image fallback requires verification | PARTIALLY COMPLETED |
| Price and stock validation | `backend/routes/products.py` | BR-01, BR-02 | Non-negative price and stock validation | Product validation tests pending | IMPLEMENTED – NOT FULLY TESTED |
| Product size management | `backend/models/product.py`, `backend/routes/products.py` | Different sizes maintain separate stock | Product-size validation | TC-009, TC-035, TC-036 | PARTIALLY COMPLETED |
| Administrator adds products | `backend/routes/products.py`, `frontend/src/pages/AdminProducts.jsx` | BR-06 | Administrator authorization | TC-019, TC-030 | COMPLETED |
| Administrator edits products | `backend/routes/products.py`, `frontend/src/pages/AdminProducts.jsx` | BR-06 | Administrator authorization and product validation | TC-020 | COMPLETED |

## 4. Shopping Cart

| Original Requirement | Implementation Location | Business Rule | Validation | Test Case ID | Status |
|---|---|---|---|---|---|
| Add products to cart | `backend/routes/cart.py`, `frontend/src/pages/Cart.jsx` | BR-01, BR-03 | Product, size, quantity and stock validation | TC-009 | COMPLETED |
| Remove products from cart | `backend/routes/cart.py`, `frontend/src/pages/Cart.jsx` | Customer can remove own cart items | Cart item ownership | TC-012 | COMPLETED |
| Update quantity | `backend/routes/cart.py`, `frontend/src/pages/Cart.jsx` | Quantity must be valid | Quantity at least one and not above stock | TC-010, TC-029 | COMPLETED |
| Display total amount | `backend/routes/cart.py`, `frontend/src/pages/Cart.jsx` | Total calculated from cart contents | Subtotal and total calculation | TC-010 | COMPLETED |
| Cart persistence after refresh | `backend/routes/cart.py`, `frontend/src/context/CartContext.jsx` | Cart stored in database | Authenticated cart retrieval | TC-011 | COMPLETED |
| Prevent duplicate cart entries | `backend/routes/cart.py`, `backend/models/cart.py` | BR-03 | Existing user/product/size entry is updated | TC-035 | IMPLEMENTED – NOT FULLY TESTED |
| Different sizes as separate entries | `backend/routes/cart.py`, `backend/models/cart.py` | Same product with different sizes must remain separate | Unique user/product/size combination | TC-036 | IMPLEMENTED – NOT FULLY TESTED |
| Multiple browser tabs | Cart APIs and `frontend/src/context/CartContext.jsx` | Cart should remain consistent | Multi-tab synchronization | TC-033 | NOT FULLY TESTED |

## 5. Order Management

| Original Requirement | Implementation Location | Business Rule | Validation | Test Case ID | Status |
|---|---|---|---|---|---|
| Checkout | `backend/routes/orders.py`, `frontend/src/pages/Checkout.jsx` | BR-01, BR-04 | Authentication, address, phone and stock validation | TC-016 | COMPLETED |
| Empty-cart checkout prevention | `backend/routes/orders.py`, `frontend/src/pages/Checkout.jsx` | BR-04 | Reject empty cart and redirect customer | TC-015, TC-014 | COMPLETED |
| Order confirmation | `frontend/src/pages/OrderConfirmation.jsx` | Successful order creation | Order response handling | TC-016 | COMPLETED |
| Order history | `backend/routes/orders.py`, `frontend/src/pages/Orders.jsx` | BR-05 | Customers can access only their own orders | TC-024, TC-025 | COMPLETED |
| Order status management | `backend/routes/orders.py`, `frontend/src/pages/AdminDashboard.jsx` | Valid status transitions | Backend status validation | TC-021, TC-022, TC-023 | COMPLETED |
| Order cancellation | `backend/routes/orders.py`, `frontend/src/pages/Orders.jsx` | Delivered orders cannot be cancelled | Eligible status validation and stock restoration | TC-017, TC-031 | PARTIALLY COMPLETED |
| Recheck stock at checkout | `backend/routes/orders.py` | BR-01, BR-02 | Stock check before order creation | Checkout tested; zero-stock race scenario pending | IMPLEMENTED – NOT FULLY TESTED |
| Database transaction during checkout | `backend/routes/orders.py` | Order and stock changes must remain consistent | Transaction and rollback handling | TC-016 | IMPLEMENTED – NOT FULLY TESTED |
| Prevent concurrent overselling | `backend/routes/orders.py` | BR-01, BR-02 | Stock locking and availability check | TC-034 | IMPLEMENTED – NOT FULLY TESTED |

## 6. Customer and Admin Dashboards

| Original Requirement | Implementation Location | Business Rule | Validation | Test Case ID | Status |
|---|---|---|---|---|---|
| Customer total order count | `frontend/src/pages/CustomerDashboard.jsx`, `backend/routes/dashboard.py` | Customer-specific statistics | Authenticated customer access | Dashboard implemented | IMPLEMENTED – NOT FULLY TESTED |
| Customer total amount spent | `frontend/src/pages/CustomerDashboard.jsx`, `backend/routes/dashboard.py` | Customer-specific spending information | Order-based calculation | Dashboard implemented | IMPLEMENTED – NOT FULLY TESTED |
| Recently purchased products | `frontend/src/pages/CustomerDashboard.jsx`, `backend/routes/dashboard.py` | Customer-specific purchase history | Order data retrieval | Dashboard implemented | IMPLEMENTED – NOT FULLY TESTED |
| Total users | `frontend/src/pages/AdminDashboard.jsx`, `backend/routes/dashboard.py` | Administrator access | Admin authorization | TC-018 | COMPLETED |
| Total products | `frontend/src/pages/AdminDashboard.jsx`, `backend/routes/dashboard.py` | Administrator access | Database product count | TC-018 | COMPLETED |
| Total orders | `frontend/src/pages/AdminDashboard.jsx`, `backend/routes/dashboard.py` | Administrator access | Database order count | TC-018 | COMPLETED |
| Revenue summary | `frontend/src/pages/AdminDashboard.jsx`, `backend/routes/dashboard.py` | Administrator access | Order-based calculation | Dashboard displayed revenue metric | IMPLEMENTED – NOT FULLY TESTED |
| Low-stock products | `frontend/src/pages/AdminDashboard.jsx`, `backend/routes/dashboard.py` | Configured low-stock threshold | Stock quantity check | TC-042 | IMPLEMENTED – NOT FULLY TESTED |

## 7. Security and Authorization

| Original Requirement | Implementation Location | Business Rule | Validation | Test Case ID | Status |
|---|---|---|---|---|---|
| Secure password storage | `backend/routes/auth.py` | Passwords must not be stored as plain text | bcrypt hashing | Authentication tests | COMPLETED |
| JWT authentication | `backend/extensions.py`, `backend/routes/` | Protected operations require authentication | JWT validation | TC-003, TC-016 | COMPLETED |
| Customer cannot access administrator pages | `frontend/src/App.jsx`, `frontend/src/context/AuthContext.jsx` | Administrator access is role-based | Frontend route restriction | TC-026 | COMPLETED |
| Backend administrator authorization | `backend/routes/products.py`, `backend/routes/orders.py`, `backend/routes/dashboard.py` | BR-06 | Backend role validation | TC-030 | PARTIALLY VERIFIED |
| Customer-specific order access | `backend/routes/orders.py` | BR-05 | User identity-based order filtering | TC-024, TC-025 | COMPLETED |

## 8. Technical and Documentation Requirements

| Original Requirement | Implementation Location | Validation | Status |
|---|---|---|---|
| React frontend | `frontend/` | Local application testing | COMPLETED |
| Flask backend | `backend/` | Local API testing | COMPLETED |
| MySQL database | `database/schema.sql`, `backend/config.py` | Local database connection | COMPLETED |
| Frontend-backend integration | Axios API requests and Flask-CORS configuration | Local checkout and cart workflows | COMPLETED |
| README setup instructions | `README.md` | Documentation review pending | PARTIALLY COMPLETED |
| Requirement analysis | `docs/requirements.md` | Content review pending | PARTIALLY COMPLETED |
| Business rules documentation | `docs/business-rules.md` | Content review pending | PARTIALLY COMPLETED |
| Assumptions documentation | `docs/assumptions.md` | Content review pending | PARTIALLY COMPLETED |
| Database design documentation | `docs/database-design.md` | Content review pending | PARTIALLY COMPLETED |
| AI prompts record | `docs/ai-prompts.md`, `docs/original-master-prompt.md` | Documentation review pending | PARTIALLY COMPLETED |
| AI output review | `docs/ai-output-review.md` | Documentation review pending | PARTIALLY COMPLETED |
| Test cases | `docs/test-cases.md` | Manual test results recorded | COMPLETED |
| Known limitations | `docs/known-limitations.md` | Documentation review pending | PARTIALLY COMPLETED |
| Git repository | GitHub repository | Push and access verification pending | NOT COMPLETED |
| Public deployment | Hosting configuration | Not deployed | NOT IMPLEMENTED |

## 9. Overall Assessment

The application implements the main boutique e-commerce workflow, including customer authentication, product browsing, shopping cart management, checkout, order history and administrator operations.

Important functional and negative tests have been performed successfully.

Some advanced edge cases and production-readiness requirements still require further verification or implementation. These have been identified separately instead of being reported as completed.

## 10. Final Status

The traceability matrix will be reviewed again before submission to ensure that:

- Every original requirement has a corresponding implementation reference.
- Business rules and validations are documented.
- Test case IDs match `docs/test-cases.md`.
- Incomplete and untested features remain clearly identified.
- The GitHub repository and submission details are added after verification.