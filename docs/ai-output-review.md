# AI Output Review – ELEGANCE Boutique E-commerce

**Project:** ELEGANCE – The Boutique Edit  
**Assessment:** Navia Markets Limited  
**Development Period:** December 2026  
**AI Tool Used:** ChatGPT

## 1. Introduction

AI tools were used as development assistance during the implementation of the ELEGANCE Boutique E-commerce application.

AI-generated suggestions and code were reviewed before being used in the application. The implementation was modified when necessary, and important application flows were tested manually.

This document summarizes the reviewed implementation areas, identified issues, modifications and the reasons for those modifications.

The reviews below cover the implementation and debugging work that was discussed and tested during development. They do not claim that every line of the project was independently audited.

## 2. Review 1 – Requirement Analysis and Architecture

**AI-generated output:**

- Requirement analysis and application development plan.
- Customer and administrator role separation.
- React, Flask and MySQL architecture.
- Database table suggestions.
- Business rules and validation requirements.

**What was correct:**

- The proposed architecture matched the selected technology stack.
- Separating frontend, backend and database responsibilities made the application easier to organize.
- Customer and administrator roles were considered separately.
- Product sizes and stock quantities were included in the database design.

**Issues identified:**

- Some business requirements required additional clarification before implementation.
- The application needed explicit assumptions for guest checkout, mobile verification and unique email addresses.

**Modifications made:**

- Guest checkout was disabled.
- Mobile number verification was not made mandatory.
- Email addresses were treated as unique.
- Product sizes were handled separately using product-size records.
- Customer and administrator operations were protected using role-based authorization.

**Why these modifications were necessary:**

These decisions helped establish clear business rules and avoid ambiguity during implementation.

## 3. Review 2 – User Authentication and Validation

**AI-generated output:**

Suggestions and implementation assistance for registration, login, profile management, password hashing and JWT authentication.

**What was correct:**

- Password hashing was used instead of storing plain-text passwords.
- JWT authentication was used for protected API requests.
- User registration and login were connected to the MySQL database.
- Backend validation was included for important user inputs.

**Modifications and verification:**

- Duplicate email validation was checked.
- Invalid login attempts were tested.
- Password length validation was tested with a seven-character password.
- Invalid email validation was tested using an incomplete email address.

**Observed results:**

- Duplicate email registration was rejected.
- Invalid login returned an error.
- A short password was rejected with a minimum-length validation message.
- An incomplete email address was rejected.

**Why these checks were necessary:**

Authentication and input validation protect user accounts and prevent invalid data from entering the application.

## 4. Review 3 – Product Management

**AI-generated output:**

Suggestions and code assistance for product listing, product details, category filtering, search and administrator product management.

**What was correct:**

- Product information was retrieved from backend APIs.
- Product details included price, category, image and available sizes.
- Product listing and category filtering were integrated with the frontend.
- Administrator product operations were separated from customer operations.

**Modifications and verification:**

- Product details and category filtering were tested manually.
- Product addition through the admin interface was tested.
- Product editing was tested.
- Changes were checked in the customer product view.

**Why these checks were necessary:**

They confirmed that administrator changes were reflected in the same product catalog used by customers.

## 5. Review 4 – Shopping Cart Implementation

**AI-generated output:**

Suggestions and implementation assistance for adding products, removing products, updating quantities, displaying totals and retrieving cart items.

**What was correct:**

- Cart records were associated with authenticated customers.
- Product and size combinations were used to identify cart entries.
- Quantity validation was included.
- Available stock was checked during cart updates.
- Cart information was retrieved from the backend.

**Modifications and verification:**

- Cart quantity updates were tested.
- Removing cart items was tested.
- Cart persistence after browser refresh was tested.
- The stock limit on the quantity increase button was tested.
- A negative quantity request was sent directly to the backend.

**Observed result:**

The backend rejected the negative quantity request with HTTP 400 Bad Request. The existing cart quantity remained unchanged.

**Why these checks were necessary:**

Frontend restrictions alone are not sufficient. Backend validation is necessary to prevent invalid requests from modifying database records.

## 6. Review 5 – Checkout and Order Management

**AI-generated output:**

Suggestions and implementation assistance for checkout, order creation, stock validation, order history, cancellation and administrator status management.

**What was correct:**

- Checkout used the authenticated customer's cart.
- Order information was stored in the database.
- Stock quantities were updated during order processing.
- Customer order history was separated by user ownership.
- Administrator order status operations used backend authorization.
- Transaction handling was included in checkout and stock updates.

**Modifications and verification:**

- Empty-cart checkout protection was tested.
- An order was successfully created using a non-empty cart.
- Order cancellation was tested.
- Stock restoration after cancellation was verified.
- Administrator order status changes were tested.

**Observed order workflow:**

Pending → Confirmed → Shipped → Delivered

The updated Delivered status was also visible in the customer's My Orders page.

**Why these checks were necessary:**

Order processing affects customer records and inventory. It must maintain consistency between the order and stock information.

## 7. Review 6 – Empty Cart API Bug Fix

**File reviewed:** `backend/routes/cart.py`

**Issue identified:**

During empty-cart checkout testing, the backend returned an error:

`UnboundLocalError: cannot access local variable 'item' where it is not associated with a value`

The `result.append()` statement was incorrectly placed outside the `for item in cart_items:` loop.

When the cart was empty, the loop did not execute, so the variable `item` was not initialized.

**What was modified:**

- Corrected the indentation of `result.append()`.
- Moved cart item response construction inside the loop.
- Kept the final JSON response outside the loop.
- Ensured an empty cart can return an empty items array.

**Why the modification was necessary:**

The API needed to support both empty and non-empty carts without raising a runtime exception.

**Retesting performed:**

- Backend restarted successfully after the fix.
- Empty-cart checkout redirected to the cart page.
- Adding a product allowed checkout to open.
- Order creation was successful.

**Result:** The identified empty-cart retrieval issue was fixed and the affected workflow was retested.

## 8. Review 7 – Checkout Error Diagnosis

**Issue observed:**

The browser initially displayed a CORS-related error while attempting to retrieve the cart.

**Investigation:**

The backend terminal showed that the actual GET cart request was returning HTTP 500 due to the `UnboundLocalError`.

The CORS message was therefore a secondary symptom of the failed backend request, rather than proof that the CORS configuration itself was incorrect.

**Modification:**

The cart retrieval function was corrected instead of unnecessarily changing the CORS configuration.

**Result:**

After the code fix and backend restart, empty-cart checkout protection worked as expected.

**Why this was important:**

The actual backend traceback was examined before changing application configuration. This helped avoid an unnecessary configuration change.

## 9. Review 8 – Backend Authorization Testing

**AI-generated output:**

Suggestions for protecting administrator-only APIs and verifying access using customer authentication tokens.

**What was correct:**

- Administrator operations included backend role checks.
- Frontend route protection was present.
- Protected API requests used authentication tokens.

**Independent verification performed:**

A customer authentication token was used to attempt product creation through:

`POST /api/products/`

**Observed result:**

HTTP 403 Forbidden.

**Why this was necessary:**

A customer must not be able to perform administrator operations by directly sending API requests, even if administrator buttons are hidden in the frontend.

## 10. Review 9 – Test Cases and Validation

**AI-generated output:**

Suggestions for functional, negative and edge-case test scenarios.

**What was correct:**

- The suggested test categories covered user management, products, cart, checkout, orders and authorization.
- Negative test scenarios helped identify invalid input behavior.
- Edge-case scenarios highlighted areas requiring further verification.

**Modifications made:**

Test cases were recorded using actual observed results.

Tests that were not performed were marked as NOT TESTED or PARTIAL instead of PASS.

**Why this was necessary:**

Testing documentation must reflect actual application behavior rather than assumptions based on source code.

## 11. Overall AI Output Evaluation

AI assistance was useful for planning, implementation guidance, debugging and testing.

However, the development process also required manual review and corrections.

Examples of independent validation include:

- Identifying the actual cause of the empty-cart API error.
- Checking backend responses rather than relying only on frontend messages.
- Verifying that negative cart quantities were rejected.
- Testing administrator authorization with a customer token.
- Checking order status updates in both administrator and customer views.
- Verifying stock restoration after cancellation.

## 12. Remaining Review and Verification Areas

The following areas still require further verification or improvement:

- Complete frontend password reset and email delivery.
- Direct backend rejection of Delivered order cancellation.
- Concurrent checkout and prevention of overselling.
- Multiple browser tab cart consistency.
- Dedicated tests for the same product in different sizes.
- Product default image fallback behavior.
- Full production security configuration and public deployment.

These items are documented separately in `docs/known-limitations.md` and `docs/test-cases.md`.

## 13. Conclusion

AI tools helped accelerate development and improve understanding of the application's frontend, backend, database and validation logic.

The project was not treated as a code-generation exercise alone. Important implementation areas were reviewed, modified and tested manually.

The development process demonstrates the use of AI assistance together with independent problem-solving, debugging, business-rule analysis and validation.