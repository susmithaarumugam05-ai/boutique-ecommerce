# Test Cases – ELEGANCE Boutique E-commerce

**Project Name:** ELEGANCE – The Boutique Edit  
**Assessment:** Navia Markets Limited – Full-Stack Boutique E-commerce Application  
**Testing Date:** 5 December 2026  
**Environment:** Local development environment  
**Frontend:** React.js, JavaScript, CSS  
**Backend:** Python, Flask  
**Database:** MySQL  
**Testing Method:** Manual functional, negative and edge-case testing

---

## 1. Test Status Definitions

| Status | Meaning |
|---|---|
| PASS | Test was executed and the actual result matched the expected result |
| PARTIAL | Some part of the requirement was tested, but complete verification is pending |
| NOT TESTED | Test has not yet been executed |

Only tests that were actually performed are marked as PASS.

---

## 2. Functional Test Cases

| Test ID | Feature | Test Scenario | Test Input | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|
| TC-001 | Registration | Register a new customer | Valid name, email and password | Customer account should be created | Registration succeeded | PASS |
| TC-002 | Registration | Register using an existing email | Previously registered email | Duplicate registration should be rejected | "Email already registered" displayed | PASS |
| TC-003 | Login | Login using valid credentials | Registered email and password | Customer should log in successfully | Login succeeded | PASS |
| TC-004 | Login | Login using an incorrect password | Incorrect password | Login should be rejected | "Invalid password or email" displayed | PASS |
| TC-005 | Profile | Update customer profile | Updated profile details | Updated details should persist | Profile update was saved successfully | PASS |
| TC-006 | Product Catalog | Filter products by category | Sarees, Kurtis, Tops and Accessories | Matching products should be displayed | Category filtering worked | PASS |
| TC-007 | Product Search | Search for a product | Product name | Matching products should be displayed | Product search worked | PASS |
| TC-008 | Product Details | Open a product details page | Selected product | Product information and available options should display | Product details displayed successfully | PASS |
| TC-009 | Cart | Add a product to the cart | Selected product and size | Product should be added to cart | Product was added successfully | PASS |
| TC-010 | Cart | Update product quantity | Valid quantity | Quantity and subtotal should update | Quantity and totals updated | PASS |
| TC-011 | Cart | Refresh the browser | Existing cart contents | Cart should persist after refresh | Cart contents remained after refresh | PASS |
| TC-012 | Cart | Remove a product | Existing cart item | Product should be removed and cart count updated | Product was removed successfully | PASS |
| TC-013 | Cart | Increase quantity beyond available stock | Quantity reaches available stock | Quantity must not exceed available stock | Plus button became disabled at the stock limit | PASS |
| TC-014 | Cart API | Retrieve an empty cart | Customer with no cart items | API should return an empty items array and total zero | After fixing indentation in `backend/routes/cart.py`, empty cart retrieval worked through checkout verification | PASS |
| TC-015 | Checkout | Open checkout with an empty cart | Empty cart | User should be redirected to cart page | Checkout redirected to `/cart` | PASS |
| TC-016 | Checkout | Place an order with a product in the cart | Product, address, phone and payment method | Order should be created successfully | Order was created and confirmation displayed | PASS |
| TC-017 | Order Management | Cancel an eligible order | Pending/Confirmed customer order | Order should become Cancelled and stock should be restored | Cancellation succeeded; stock restoration was verified | PASS |
| TC-018 | Admin Dashboard | Open admin dashboard | Admin account | Dashboard metrics should display | Dashboard displayed users, products, orders, revenue and low-stock section | PASS |
| TC-019 | Product Management | Add a product as administrator | Valid product details | Product should be saved and displayed | Product was added successfully | PASS |
| TC-020 | Product Management | Edit an existing product | Updated product details | Updated details should be reflected | Changes appeared in the customer product view | PASS |
| TC-021 | Order Management | Change Pending to Confirmed | Pending order | Status should become Confirmed | Confirmed status displayed | PASS |
| TC-022 | Order Management | Change Confirmed to Shipped | Confirmed order | Status should become Shipped | Shipped status displayed and persisted after refresh | PASS |
| TC-023 | Order Management | Change Shipped to Delivered | Shipped order | Status should become Delivered | Delivered status displayed successfully | PASS |
| TC-024 | Customer Order History | View latest order after admin status update | Delivered order | Customer should see latest order status | Delivered status appeared in My Orders | PASS |
| TC-025 | Customer Order History | View orders as a customer | Customer account | Customer should see only their own orders | Customer view displayed own orders; other customers' orders were visible in admin view, not customer view | PASS |
| TC-026 | Authorization | Open admin page as a customer | Customer account | Customer should not access admin page | Customer was redirected away from admin page | PASS |

---

## 3. Negative Test Cases

| Test ID | Feature | Test Scenario | Test Input | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|
| TC-027 | Registration | Enter a password shorter than eight characters | `Test123` | Registration should be rejected | Browser displayed: "Please lengthen this text to 8 characters or more." | PASS |
| TC-028 | Registration | Enter an invalid email format | `priya@` | Invalid email should be rejected | Browser displayed: "Please enter a part following '@'. 'priya@' is incomplete." | PASS |
| TC-029 | Cart API | Submit a negative quantity directly to backend | Quantity = -1 | Backend should reject the request | API returned HTTP 400 Bad Request. Cart quantity remained 1 | PASS |
| TC-030 | Product API Authorization | Attempt admin product creation using a customer token | Customer JWT and POST request to `/api/products/` | Backend should reject unauthorized customer | API returned HTTP 403 Forbidden | PASS |
| TC-031 | Order Management | Attempt to cancel a Delivered order | Delivered order | Cancellation should be rejected | Customer UI did not display a Cancel Order option; direct backend rejection was not verified | PARTIAL |

---

## 4. Edge-Case Test Cases

| Test ID | Feature | Test Scenario | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| TC-032 | Checkout | Product stock becomes zero while checkout is in progress | Backend should reject an order when stock is unavailable | Specific stock-change-during-checkout scenario was not tested | NOT TESTED |
| TC-033 | Cart | Open the same account in multiple browser tabs and modify cart | Cart data should remain consistent | Not yet verified manually | NOT TESTED |
| TC-034 | Checkout | Two customers attempt to purchase the last available item simultaneously | Only an order supported by available stock should succeed | Concurrent checkout test was not performed | NOT TESTED |
| TC-035 | Cart | Add the same product and same size multiple times | Existing cart entry should be updated instead of creating a duplicate | Backend implementation supports existing-item quantity increment; dedicated repeat-add test is pending | PARTIAL |
| TC-036 | Cart | Add the same product in two different sizes | Each size should be treated as a separate cart item | Dedicated different-size duplicate test is pending | NOT TESTED |
| TC-037 | Order Management | Attempt an invalid order status transition | Invalid transition should be rejected by backend | Invalid transition test was not performed | NOT TESTED |
| TC-038 | Cart API | Retrieve cart when no items exist | API should return `items: []` without an exception | Cart API indentation issue was fixed; empty-cart checkout redirect worked successfully | PASS |

---

## 5. Partially Verified Features

| Test ID | Feature | Verification Performed | Remaining Work | Status |
|---|---|---|---|---|
| TC-039 | Password Reset | Backend password reset API was tested | Complete frontend password reset flow and email delivery are not verified | PARTIAL |
| TC-040 | Admin Authorization | Customer was redirected from admin frontend route; customer token received HTTP 403 on admin product creation API | Other protected admin API endpoints have not all been individually tested | PARTIAL |
| TC-041 | Stock Validation | Cart quantity limit was tested in UI; negative quantity was rejected by backend | Direct out-of-stock checkout and stock-change scenarios require testing | PARTIAL |
| TC-042 | Low Stock Dashboard | Dashboard displayed the low-stock section | Verify dashboard behavior with stock at or below configured threshold | PARTIAL |

---

## 6. Recent Bug Fix and Retesting

### Issue: Empty Cart API Error

**File:** `backend/routes/cart.py`

**Problem identified:**

The `result.append()` statement was placed outside the `for item in cart_items:` loop.

When the cart was empty, the loop did not execute, so the variable `item` was not initialized. Flask raised:

`UnboundLocalError: cannot access local variable 'item' where it is not associated with a value`

### Fix implemented

- Corrected the indentation of `result.append()`.
- Placed the product response construction inside the cart iteration loop.
- Kept the final JSON response outside the loop.
- Ensured an empty cart returns an empty `items` array and total amount of zero.

### Retesting

After the fix:

1. Flask server restarted successfully.
2. Empty cart checkout redirected to the cart page.
3. Adding a product allowed checkout to open normally.
4. Order creation succeeded.

**Result:** The empty-cart retrieval and checkout protection issue was resolved and retested.

---

## 7. Testing Summary

### Successfully tested

- Customer registration and login.
- Duplicate email registration rejection.
- Invalid login rejection.
- Profile update.
- Product listing, search and category filtering.
- Product details.
- Cart addition, quantity update, removal and refresh persistence.
- Cart stock-limit UI behavior.
- Empty cart API retrieval and checkout protection.
- Successful checkout and order creation.
- Order cancellation and stock restoration.
- Admin dashboard.
- Admin product creation and editing.
- Admin order status updates.
- Customer order history.
- Customer frontend restriction for admin access.
- Short password validation.
- Invalid email validation.
- Negative quantity backend validation.
- Customer rejection from admin product creation API.

### Requires further testing

- Concurrent checkout and overselling.
- Multiple browser tab consistency.
- Out-of-stock checkout during a stock change.
- Delivered-order cancellation through direct backend API request.
- Invalid order status transitions.
- Dedicated repeated-add and different-size cart tests.
- Complete frontend password reset and email delivery.
- Low-stock threshold behavior.

---

## 8. Conclusion

Manual testing confirmed that the main customer shopping workflow and administrator order management workflow operate successfully in the local development environment.

The application supports customer registration, authentication, product browsing, cart management, checkout, order history, product administration and order status updates.

Several negative validations and authorization checks were also executed successfully.

Some advanced edge cases, including concurrent checkout, multiple browser tabs and specific stock-race conditions, still require additional testing. These are documented as pending rather than being reported as completed.

All test statuses in this document reflect the tests performed during development and the results observed in the local environment.