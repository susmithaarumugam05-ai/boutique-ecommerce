# Known Issues and Limitations

**Project:** ELEGANCE – The Boutique Edit  
**Assessment:** Navia Markets Limited  
**Date:** 5 December 2026

## 1. Introduction

This document describes the known limitations, partially implemented features and areas requiring further testing in the ELEGANCE Boutique E-commerce application.

The application implements the main customer shopping workflow and administrator management workflow using React, Flask and MySQL.

The limitations below are documented honestly so that implemented features are not confused with features that are still incomplete or unverified.

## 2. Known Functional Limitations

### 2.1 Password Reset

**Current implementation:**
- Backend password reset API is implemented.
- Reset tokens are generated and stored as hashed values.
- Token expiry and used-token validation are supported.
- Backend password reset API was tested during development.

**Limitation:**
- Email/SMTP integration is not implemented.
- The reset token is returned directly by the API for local demonstration and testing.
- A complete customer-facing password reset and email delivery workflow is not verified.

**Future improvement:**
Integrate an email service to send secure password reset links to registered customers.

### 2.2 Payment Integration

**Current implementation:**
- Cash on Delivery is supported as a payment option.

**Limitation:**
- No external payment gateway is integrated.
- Online payments are not processed.

**Future improvement:**
Integrate a secure payment gateway when required.

### 2.3 Admin Product Size Management

**Current implementation:**
- Backend product management supports multiple product sizes.
- Product sizes and stock quantities are stored separately.
- Product-size combinations are used for cart and order management.

**Limitation:**
- The current admin product form handles one size input at a time.
- Managing multiple sizes through a single admin form submission can be improved.

**Future improvement:**
Provide a dynamic admin form that allows administrators to add and manage multiple sizes and their stock quantities together.

### 2.4 Product Images

**Current implementation:**
- Product images are displayed in the customer catalog and product details.
- Product image references are maintained by the application.

**Limitation:**
- The admin product management workflow does not provide a complete image-upload and storage-management solution.
- Newly added products require a valid image reference or filename supported by the frontend.

**Future improvement:**
Implement image upload and centralized image storage, along with a verified default-image fallback.

### 2.5 Guest Checkout and Mobile Verification

**Final assumptions:**
- Customers must log in before placing orders.
- Guest checkout is disabled.
- Mobile number verification is not mandatory.

These decisions were made to keep the initial application simple while maintaining authenticated customer order ownership.

**Future improvement:**
Add guest checkout or mobile OTP verification only if required by the business.

## 3. Security and Production Readiness

### 3.1 Secret Key Configuration

**Current development configuration:**
- Flask uses an environment-based secret key.
- The local development environment currently uses a placeholder configuration that must be replaced before submission or deployment.

**Required improvement:**
- Generate a strong secret key.
- Store it in the backend environment configuration.
- Never commit `.env` files or secret values to GitHub.
- Ensure production configuration does not expose secrets.

### 3.2 Debug Mode

**Current development configuration:**
- Flask debug mode is enabled for local development.

**Limitation:**
- Debug mode must not be enabled in a publicly accessible production environment.

**Future improvement:**
Run the application using a production WSGI server such as Gunicorn and disable Flask debug mode.

### 3.3 Password Reset Token Exposure

**Current implementation:**
- Reset tokens are hashed before database storage.
- Expiry and token-use checks are implemented.

**Limitation:**
- The reset token is returned directly by the API for local testing instead of being delivered through a secure email workflow.

**Future improvement:**
Deliver reset links through a verified email service and avoid exposing reset tokens in normal production API responses.

## 4. Testing Limitations

The following scenarios have not yet been fully verified.

| Area | Remaining verification |
|---|---|
| Concurrent checkout | Simultaneous attempts by two customers to purchase the last available item |
| Multiple browser tabs | Consistency of cart changes across multiple tabs |
| Zero-stock checkout | Stock becoming unavailable while checkout is in progress |
| Delivered order cancellation | Direct backend API rejection of cancellation |
| Invalid order transitions | Direct verification of all rejected status transitions |
| Different-size cart entries | Dedicated test for the same product in two different sizes |
| Repeated cart additions | Dedicated test for repeated addition of the same product and size |
| Low-stock dashboard | Verification with stock at or below the configured threshold |
| Default product image | Verification when a product image reference is missing |
| Password reset UI | Complete frontend reset process and email delivery |

These scenarios are not reported as successfully tested.

The checkout implementation includes database transaction handling and stock rechecking. Row locking is used in the checkout flow, but simultaneous purchase behavior has not been independently stress-tested.

## 5. Deployment Limitations

**Current status:**
- The application has been developed and tested in a local Windows development environment.
- Frontend and backend communicate using local development URLs.
- MySQL is configured as the local database.

**Limitations:**
- Public hosting has not yet been configured.
- Production frontend and backend URLs have not been configured.
- A remotely hosted MySQL database has not been configured.
- Production environment variables and deployment settings require configuration.

**Future improvement:**
Deploy the React frontend, Flask backend and MySQL database using suitable hosting services. Configure production API URLs, CORS settings, secrets and database connectivity.

## 6. Optional Features Not Implemented

The following features were listed as optional bonus enhancements and are outside the current mandatory implementation scope:

- Wishlist.
- Coupon codes.
- Product reviews and ratings.
- Recently viewed products.
- AI-powered product recommendations.

These features can be considered in future versions.

## 7. Conclusion

The current application provides the core functionality required for a boutique e-commerce workflow, including customer authentication, product browsing, cart management, checkout, order management and administrator operations.

The limitations described in this document identify areas that require additional integration, testing, security hardening or future enhancement.

The application was developed primarily for assessment and local demonstration purposes. Further work is required before using it as a production e-commerce platform.