# ELEGANCE – The Boutique Edit

A full-stack boutique e-commerce web application developed as part of the Navia Markets Limited technical assessment.

The application allows customers to browse boutique products, manage shopping carts, place orders and track order status. Administrators can manage products, view customer orders and update order statuses.

## 1. Project Overview

**Project Name:** ELEGANCE – The Boutique Edit

**Application Type:** Full-Stack E-commerce Web Application

**User Roles:**
- Customer
- Administrator

**Architecture:**

React Frontend → Flask REST API → MySQL Database

The frontend communicates with the Flask backend using Axios. The backend handles authentication, validation, business logic and database operations.

## 2. Features

### Customer Features

- Customer registration and login.
- JWT-based authentication.
- Customer profile viewing and updating.
- Browse boutique products.
- Search products.
- Filter products by category.
- View product details, prices, images and available sizes.
- Add products to the shopping cart.
- Update cart quantities.
- Remove products from the cart.
- View cart totals.
- Preserve cart contents after browser refresh.
- Checkout using Cash on Delivery.
- View order confirmation.
- View personal order history.
- Cancel eligible orders.
- View updated order statuses.
- Customer dashboard.

### Administrator Features

- Administrator login.
- View dashboard statistics.
- View total users, products and orders.
- View revenue information.
- View low-stock products.
- Add products.
- Edit products.
- View customer orders.
- Update order statuses.
- View customer and order information.

### Security and Validation

- Password hashing using bcrypt.
- JWT authentication.
- Role-based authorization.
- Unique email validation.
- Email format validation.
- Minimum password length validation.
- Product price and stock validation.
- Cart quantity validation.
- Backend stock verification.
- Customer-specific order access.
- Protected administrator operations.

## 3. Technology Stack

| Area | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML5, CSS3 |
| Routing | React Router DOM |
| API Communication | Axios |
| Backend | Python, Flask |
| Database Integration | Flask-SQLAlchemy |
| Database | MySQL |
| Authentication | Flask-JWT-Extended |
| Password Security | bcrypt |
| Cross-Origin Requests | Flask-CORS |
| Development Tools | VS Code, Git, GitHub, MySQL Workbench, Browser Developer Tools |

## 4. Project Folder Structure

```text

boutique-ecommerce/
│
├── frontend/
│   ├── public/
│   │   ├── favicon.svg
│   │   └── icons.svg
│   │
│   ├── src/
│   │   ├── assets/
│   │   │   ├── hero.png
│   │   │   ├── react.svg
│   │   │   └── vite.svg
│   │   │
│   │   ├── components/
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── CartContext.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── AdminProducts.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Checkout.jsx
│   │   │   ├── CustomerDashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── OrderConfirmation.jsx
│   │   │   ├── Orders.jsx
│   │   │   ├── ProductDetails.jsx
│   │   │   ├── Products.jsx
│   │   │   ├── Profile.jsx
│   │   │   └── Register.jsx
│   │   │
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── productImages.js
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── .gitignore
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── backend/
│   ├── models/
│   │   ├── cart.py
│   │   ├── order.py
│   │   ├── password_reset.py
│   │   ├── product.py
│   │   └── user.py
│   │
│   ├── routes/
│   │   ├── auth.py
│   │   ├── cart.py
│   │   ├── dashboard.py
│   │   ├── orders.py
│   │   └── products.py
│   │
│   ├── app.py
│   ├── config.py
│   ├── create_admin.py
│   ├── extensions.py
│   └── requirements.txt
│
├── database/
│   └── schema.sql
│
├── docs/
│   ├── requirements.md
│   ├── business-rules.md
│   ├── assumptions.md
│   ├── database-design.md
│   ├── ai-prompts.md
│   ├── ai-output-review.md
│   ├── original-master-prompt.md
│   ├── test-cases.md
│   ├── known-limitations.md
│   └── traceability-matrix.md
│
├── .gitignore
└── README.md

```

The `venv` directory is local development configuration and must not be uploaded to GitHub.

## 5. Prerequisites

Install the following software:

- Python 3.11 or compatible version.
- Node.js and npm.
- MySQL Server.
- MySQL Workbench.
- Visual Studio Code.
- Git.

The project was developed and tested using a local Windows development environment.

## 6. Database Configuration

### Step 1 – Start MySQL

Start the local MySQL service and open MySQL Workbench.

Connect to your local MySQL instance.

### Step 2 – Create the Database

Open the SQL script:

`database/schema.sql`

Execute the script in MySQL Workbench to create the application database and tables.

Database name:

`boutique_ecommerce`

The application uses the following main database tables:

- users
- categories
- products
- product_sizes
- cart_items
- orders
- order_items
- password_reset_tokens

### Step 3 – Configure Environment Variables

Create or update:

`backend/.env`

Use the following example:

```env
SECRET_KEY=replace_with_a_secure_random_secret
DATABASE_URL=mysql+pymysql://YOUR_USERNAME:YOUR_PASSWORD@localhost/boutique_ecommerce
```

Replace the example values with your own local configuration.

If your MySQL password contains special URL characters, encode those characters correctly in the database URL.

**Security:**
- Do not commit `.env` to GitHub.
- Do not hardcode database passwords in source files.
- Use a strong random secret key.
- Never share actual credentials in documentation.

## 7. Backend Installation

Open a terminal at the project root.

### Step 1 – Activate the Virtual Environment

```powershell
.\venv\Scripts\Activate.ps1
```

### Step 2 – Open the Backend Folder

```powershell
cd backend
```

### Step 3 – Install Dependencies

```powershell
pip install -r requirements.txt
```

### Step 4 – Start Flask

```powershell
python app.py
```

The backend should run at:

`http://127.0.0.1:5000/`

### Backend Health Check

Open:

`http://127.0.0.1:5000/health`

Expected successful response:

```json
{
  "status": "success",
  "database": "connected"
}
```

## 8. Frontend Installation

Open a second terminal in VS Code.

### Step 1 – Open the Frontend Folder

```powershell
cd frontend
```

### Step 2 – Install Dependencies

```powershell
npm install
```

### Step 3 – Start React Development Server

```powershell
npm run dev
```

The frontend should run at:

`http://localhost:5173/`

## 9. Running the Complete Application

To run the complete application:

1. Start the MySQL service.
2. Activate the Python virtual environment.
3. Start the Flask backend in the first terminal.
4. Start the React frontend in the second terminal.
5. Open `http://localhost:5173/` in your browser.
6. Verify that the backend health endpoint reports a successful database connection.
7. Register or log in using a customer account.
8. Use an appropriately configured administrator account to test administrator features.

Both frontend and backend servers must remain running during local testing.

## 10. Testing Instructions

The application was manually tested in the local environment.

Important verified scenarios include:

- Customer registration.
- Duplicate email rejection.
- Valid and invalid login.
- Profile updates.
- Product search and category filtering.
- Cart addition, removal and quantity update.
- Cart persistence after refresh.
- Quantity limit validation.
- Empty-cart checkout protection.
- Successful order creation.
- Order cancellation and stock restoration.
- Administrator product addition and editing.
- Order status updates.
- Customer order history.
- Negative quantity API rejection.
- Customer rejection from administrator product creation API.

Detailed test cases and actual statuses are documented in:

`docs/test-cases.md`

## 11. Business Rules and Assumptions

The application follows the business rules documented in:

`docs/business-rules.md`

Important assumptions include:

- Customers must log in before checkout.
- Email addresses must be unique.
- Mobile verification is not mandatory.
- Cash on Delivery is used as the demonstration payment option.
- Product sizes are maintained separately with their respective stock quantities.
- Only administrators can add and edit products.
- Customers can view only their own orders.

Additional assumptions and decisions are recorded in:

`docs/assumptions.md`

## 12. AI Usage and Development Review

AI tools were used to assist with requirement analysis, development guidance, debugging, validation and documentation.

The following documents record the AI-assisted development process:

- `docs/ai-prompts.md`
- `docs/original-master-prompt.md`
- `docs/ai-output-review.md`

The application was manually reviewed and tested rather than accepting AI-generated code without verification.

## 13. Known Limitations

The application is currently developed for local demonstration and assessment purposes.

Known limitations include:

- Complete password reset email delivery is not implemented.
- Online payment gateway integration is not implemented.
- Admin product form supports one size input at a time.
- Full image upload and storage management are not implemented.
- Concurrent checkout and multiple browser tab scenarios need additional testing.
- Some stock and order edge cases require further verification.
- Public hosting and production configuration have not yet been completed.

Further details are available in:

`docs/known-limitations.md`

## 14. Deployment Status

**Current status:** Local development environment.

The React frontend, Flask backend and MySQL database have been integrated and tested locally.

Public frontend hosting, backend hosting and remote MySQL configuration have not yet been completed.

## 15. Future Improvements

Possible future enhancements include:

- Email-based password reset.
- Online payment integration.
- Improved administrator size management.
- Product image upload and storage.
- Wishlist.
- Coupon codes.
- Product reviews and ratings.
- Recently viewed products.
- AI-powered product recommendations.

## 16. Author and Assessment Information

**Project:** ELEGANCE – The Boutique Edit

**Purpose:** Technical assessment for Navia Markets Limited.

**Submission Date:** 5 December 2026.

Repository: [ELEGANCE Boutique E-commerce](https://github.com/susmithaarumugam05-ai/boutique-ecommerce)
---

This project demonstrates the development of a full-stack boutique e-commerce application using React, Flask and MySQL, with a focus on business requirements, validation, authentication, inventory management, order processing and independent testing.