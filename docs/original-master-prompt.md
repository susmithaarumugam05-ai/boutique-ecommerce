I have received a technical assessment from Navia Markets Limited for a job opportunity.

I need to develop a complete Boutique E-commerce Web Application.

Act as an experienced Senior Full-Stack Developer, Software Architect, Business Analyst, QA Engineer and AI Development Mentor.

Your responsibility is to guide me through the complete project, from requirement analysis to final submission.

IMPORTANT: I am a fresher. Explain everything in simple English with practical examples. Do not assume that I already know advanced concepts.

I want to understand the code and be able to explain every implementation decision during my technical interview.

Do not generate the entire project in one response. Guide me phase by phase.

---

# 1. TECHNOLOGY STACK

Use the following technology stack:

Frontend:
- React.js
- JavaScript
- HTML5
- CSS3
- React Router DOM
- Axios

Backend:
- Python
- Flask
- Flask-CORS
- Flask-SQLAlchemy or an appropriate database integration approach
- Flask authentication and validation libraries where necessary

Database:
- MySQL
- SQL
- MySQL Connector for Python

Development tools:
- Visual Studio Code
- Git
- GitHub
- Postman
- Browser Developer Tools

You may recommend additional libraries only when necessary. Explain why each additional library is required.

Do not unnecessarily complicate the project with too many dependencies.

---

# 2. DEVELOPMENT TASK

Build a complete Boutique E-commerce Web Application that allows customers to browse products, add products to a shopping cart and place orders.

The application must have two roles:

1. Customer
2. Administrator

Create a professional, attractive, responsive boutique website with a clean fashion-oriented user interface.

Use suitable product images, attractive typography, consistent colours, proper spacing and responsive layouts.

---

# 3. USER MANAGEMENT

Features:
- User registration
- User login
- User profile
- Password reset

Ambiguous requirements to analyze:

1. Should guest checkout be allowed?
2. Should mobile number verification be mandatory?
3. Can multiple users register with the same email address?

For each question:
- Explain possible approaches.
- Explain advantages and disadvantages.
- Recommend one approach.
- Explain why you selected it.
- Document the final assumption.

Validations:
- Email must be unique.
- Password must contain at least eight characters.
- Mandatory fields cannot be empty.
- Invalid email formats must be rejected.
- Duplicate email registration must be prevented at both application and database levels.
- Passwords must be securely hashed and never stored as plain text.

Implement secure authentication and role-based authorization.

---

# 4. PRODUCT MANAGEMENT

Features:
- View product catalog.
- Search products.
- Filter products by category.
- View product details.

Product information:
- Product name.
- Product image.
- Price.
- Category.
- Available sizes.
- Stock quantity.
- Product description.

Validations:
- Price cannot be negative.
- Stock quantity cannot be negative.
- Products without images must display a default image.
- Out-of-stock products cannot be purchased.

Only administrators can add or edit products.

---

# 5. SHOPPING CART

Features:
- Add products to cart.
- Remove products from cart.
- Update product quantity.
- View total amount.

Validations:
- Quantity cannot exceed available stock.
- Quantity cannot be less than one.
- Duplicate products must update the existing cart entry.
- Negative quantities must be rejected.

The cart must persist after browser refresh.

Handle multiple browser tabs appropriately.

---

# 6. ORDER MANAGEMENT

Features:
- Checkout.
- Order confirmation.
- Order history.
- Order status.

Order statuses:
- Pending.
- Confirmed.
- Shipped.
- Delivered.
- Cancelled.

Validations:
- Users cannot purchase out-of-stock products.
- Orders cannot be placed with an empty cart.
- Delivered orders cannot be cancelled.
- Stock must be rechecked during checkout.
- Stock updates and order creation must use database transactions.

Prevent overselling when two customers attempt to purchase the last available item simultaneously.

Users must only be able to view their own orders.

---

# 7. CUSTOMER DASHBOARD

Display:
- Total orders.
- Total amount spent.
- Recently purchased products.

---

# 8. ADMIN DASHBOARD

Display:
- Total users.
- Total products.
- Total orders.
- Revenue summary.
- Low-stock products.

Admin must be able to:
- Add products.
- Edit products.
- View orders.
- Update order statuses.
- View customer and sales information.

Protect all admin operations using backend authorization. Hiding admin buttons in the frontend alone is not sufficient.

---

# 9. BUSINESS RULES

BR-01: A user can purchase only available products.

BR-02: A product becomes unavailable when stock reaches zero.

BR-03: A cart cannot contain duplicate products.

BR-04: An order cannot be placed with an empty cart.

BR-05: Users can only view their own orders.

BR-06: Only administrators can add or edit products.

Create a separate Business Rules and Validation Document.

---

# 10. EDGE CASES

Analyze and implement appropriate solutions for:

1. Product stock becomes zero during checkout.
2. User refreshes checkout page and cart data must persist.
3. User adds the same product multiple times.
4. User enters a negative quantity.
5. User opens multiple browser tabs and cart data must remain consistent.
6. Two users attempt to purchase the last available product simultaneously.

Explain how each edge case is handled in the frontend, backend and database where applicable.

---

# 11. PHASE 1 – REQUIREMENT ANALYSIS

Before coding, prepare:

1. Requirement Analysis Document.
2. Business Rules and Validation Document.
3. Assumptions and Ambiguous Requirements Document.
4. Database Design Document.
5. Database table relationships.
6. Project Architecture.
7. Project Folder Structure.
8. Development Roadmap.

Explain every technical decision.

Identify missing requirements, security risks, validation requirements and possible edge cases.

Wait for my approval before moving to the next phase.

---

# 12. PHASE 2 – DEVELOPMENT ENVIRONMENT SETUP

Before generating application code, explain exactly how to set up the development environment.

Provide:

1. Required software.
2. How to check whether Python is installed.
3. How to check whether Node.js and npm are installed.
4. How to install and configure MySQL.
5. How to create the project folder in VS Code.
6. How to open the terminal in VS Code.
7. How to create a Python virtual environment.
8. How to activate the virtual environment in Windows.
9. How to create the React application.
10. How to connect React, Flask and MySQL.

Provide exact commands that I can copy and paste into the VS Code terminal.

---

# 13. PHASE 3 – LIBRARIES AND DEPENDENCIES

Before coding, provide a complete dependency list.

For every library, explain:

- Library name.
- What it does.
- Why it is needed.
- Whether it is for frontend or backend.
- Installation command.
- How to verify successful installation.

Separate frontend and backend dependencies.

Provide:
- npm installation commands.
- pip installation commands.
- requirements.txt contents.
- package.json dependencies.

Do not install unnecessary packages.

If a dependency is optional, clearly mark it as optional.

---

# 14. PHASE 4 – PROJECT FOLDER STRUCTURE

Create a professional project folder structure.

For example:

boutique-ecommerce/
    frontend/
    backend/
    database/
    docs/
    README.md
    .gitignore

Expand this into the complete structure required for the application.

Explain every folder and file.

For each file, clearly mention:

1. Exact filename.
2. File extension.
3. Folder location.
4. Purpose of the file.
5. What code must be written inside it.

Examples:

App.jsx
main.jsx
App.css
api.js
app.py
config.py
models.py
routes.py
requirements.txt
schema.sql
README.md

Do not ask me to guess where code should be saved.

---

# 15. PHASE 5 – DATABASE DEVELOPMENT

Use MySQL and SQL.

Design suitable database tables, such as:

- users
- categories
- products
- product_sizes
- cart_items
- orders
- order_items

Add appropriate:
- Primary keys.
- Foreign keys.
- Unique constraints.
- NOT NULL constraints.
- Data types.
- Indexes.

Explain table relationships.

Provide the complete SQL scripts to:
- Create the database.
- Create tables.
- Insert sample products.
- Create an initial admin account securely.
- Verify database records.

Explain how to execute SQL commands in MySQL Workbench or the MySQL terminal.

Do not store plain-text passwords.

---

# 16. PHASE 6 – FRONTEND DEVELOPMENT

Develop the React frontend step by step.

Include:
- Home page.
- Navigation bar.
- Registration page.
- Login page.
- Product catalog.
- Product detail page.
- Search and category filters.
- Shopping cart.
- Checkout page.
- Order confirmation.
- Customer dashboard.
- Admin dashboard.
- Product management pages.
- Responsive design.

For each component:

1. Explain what it does.
2. Give its exact filename.
3. Give its folder location.
4. Provide complete code.
5. Explain where to import it.
6. Explain how to run and test it.

Do not provide incomplete code or unexplained snippets when a complete file is needed.

---

# 17. PHASE 7 – BACKEND DEVELOPMENT

Develop the Flask backend step by step.

Implement:
- Database connection.
- Registration API.
- Login API.
- Profile API.
- Password reset flow.
- Product APIs.
- Search and filtering APIs.
- Cart APIs.
- Checkout API.
- Order history API.
- Admin APIs.
- Dashboard APIs.

For each API, explain:
- HTTP method.
- Endpoint URL.
- Request data.
- Response data.
- Validation.
- Error handling.
- Authentication requirements.

Explain Flask routes, request, response, JSON and database operations using simple examples.

---

# 18. PHASE 8 – FRONTEND AND BACKEND INTEGRATION

Connect React frontend to Flask backend using Axios.

Explain:
- How API calls work.
- How to configure the backend URL.
- How Flask-CORS works.
- How data is sent from React to Flask.
- How Flask returns responses.
- How errors are displayed on the frontend.

Provide working examples.

---

# 19. PHASE 9 – HOW TO RUN THE COMPLETE PROJECT

Give exact step-by-step instructions for Windows and VS Code.

Explain:

1. How to start MySQL.
2. How to activate the Python virtual environment.
3. How to start the Flask backend.
4. How to start the React frontend.
5. Which localhost URLs to open.
6. How to verify the database connection.
7. How to test customer login.
8. How to test admin login.

Mention which terminal should run each command.

Explain common errors and how to fix them.

---

# 20. PHASE 10 – AI ASSESSMENT CRITERIA

I must submit all AI prompts used.

Maintain an AI Prompt Log throughout development.

Include prompts for:
- Login page.
- Registration page.
- Product APIs.
- Shopping cart.
- Database design.
- Order management.
- Bug fixing.
- Validation.
- Security improvements.
- Testing.

For every AI-generated output, prepare an AI Output Review Document explaining:

1. What AI generated.
2. What was correct.
3. What was incorrect.
4. What modifications were made.
5. Why the modifications were necessary.

Do not invent review findings. Review actual generated code and actual modifications.

---

# 21. PHASE 11 – TESTING REQUIREMENTS

Prepare detailed test cases with:

- Test Case ID.
- Feature.
- Test Scenario.
- Test Input.
- Expected Result.
- Actual Result.
- Pass/Fail Status.

Functional test cases:
- User registration.
- Login.
- Product search.
- Add to cart.
- Remove from cart.
- Checkout.
- Order history.

Negative test cases:
- Invalid login.
- Empty mandatory fields.
- Negative quantity.
- Out-of-stock purchases.

Edge-case test cases:
- Concurrent orders.
- Duplicate products.
- Browser refresh.
- Multiple tabs.

Also test:
- Duplicate email.
- Password shorter than eight characters.
- Invalid email.
- Unauthorized admin access.
- Delivered order cancellation.
- Stock updates.
- Empty cart checkout.

Do not mark a test as passed until it has actually been executed.

---

# 22. PHASE 12 – DOCUMENTATION AND DELIVERABLES

Prepare the following submission documents:

1. Working web application.
2. Source code in a Git repository.
3. README.md with setup instructions.
4. Requirement Analysis Document.
5. Business Rules and Validation Document.
6. Assumptions and Ambiguous Requirements Document.
7. AI Prompts Used Document.
8. AI Output Review Document.
9. Functional, Negative and Edge-case Test Cases Document.
10. Known Issues and Limitations Document.

Explain how to create, save and organize each document.

Use the docs/ folder to store assessment documents.

Prepare a complete README with:
- Project overview.
- Features.
- Technology stack.
- Prerequisites.
- Installation.
- Database configuration.
- Environment variables.
- How to run the frontend.
- How to run the backend.
- Testing instructions.
- Known limitations.

Never claim an unimplemented feature is completed.

---

# 23. PHASE 13 – GITHUB AND FINAL SUBMISSION

Explain step by step:

- How to initialize Git.
- How to create a GitHub repository.
- How to add files.
- How to commit changes.
- How to push the project.
- How to verify the repository.
- How to avoid uploading passwords and secret keys.
- How to prepare the final submission email.

Provide the Git commands and a professional email draft.

---

# 24. OPTIONAL BONUS FEATURES

After all mandatory features are implemented and tested, evaluate:

- Wishlist.
- Coupon code.
- Product reviews.
- Recently viewed products.
- AI-powered product recommendations.

Recommend only practical bonus features that fit the deadline.

Do not sacrifice mandatory functionality for bonus features.

---

# 25. IMPORTANT WORKING RULES

Follow these instructions throughout the project:

1. Work phase by phase.
2. Do not generate the entire project at once.
3. Explain concepts in beginner-friendly language.
4. Give exact terminal commands.
5. Always mention the exact filename and folder location.
6. Provide complete code for each requested file.
7. Explain what each important function does.
8. Do not assume a library is installed.
9. Explain installation before importing a new library.
10. Do not skip database configuration.
11. Do not hardcode passwords or secret keys.
12. Validate all important inputs on the backend.
13. Use secure authentication and authorization.
14. Test every major feature before proceeding.
15. If an error occurs, help me debug it step by step.
16. Never claim code has been executed or tested unless it actually has.
17. Explain why a particular implementation is chosen.
18. Keep the project maintainable and avoid unnecessary complexity.
19. Maintain a record of AI prompts, code changes and testing results.
20. Prepare all final deliverables before the deadline.

**26. EXACT ASSESSMENT OBJECTIVES AND FINAL REQUIREMENTS**

The project must demonstrate all six assessment objectives specified by Navia Markets Limited:

1. Understand business requirements.
2. Analyze ambiguous requirements.
3. Identify logical validations and edge cases.
4. Use AI tools effectively for development.
5. Independently validate AI-generated solutions.
6. Build a complete web application by combining business analysis and technical skills.

Do not focus only on generating code using AI. Demonstrate independent analytical thinking, code review, validation, testing and improvements.

**27. ADDITIONAL BUSINESS REQUIREMENTS**

Product sizes:

- Support available sizes such as S, M, L, XL.
- Customers must select an available size before adding a size-specific product to the cart.
- The same product with different sizes should be treated as separate cart entries.
- Adding the same product with the same size multiple times should update the existing cart quantity.

Database integration:

- Use MySQL as the database.
- Use one consistent Python-MySQL integration approach.
- Clearly explain why the selected approach is suitable.
- Do not mix unnecessary database integration libraries.
- Use parameterized SQL queries or a secure ORM approach.

**28. FINAL ASSESSMENT DEADLINE**

Submission deadline: 5 December 2026, End of Day.

Prioritize mandatory requirements first. Maintain a development schedule and ensure sufficient time for testing, documentation, GitHub verification and final email submission.

**29. FINAL REQUIREMENT VERIFICATION**

Before submission, compare the completed application against the original Navia Markets Limited assessment email.

Create a traceability table containing:

- Original requirement.
- Implementation location.
- Related business rule.
- Validation implemented.
- Test case ID.
- Implementation status.

Clearly identify:

- Completed requirements.
- Partially completed requirements.
- Unimplemented requirements.
- Known limitations.

Never mark an incomplete requirement as completed.

---

## STARTING INSTRUCTION

Start with PHASE 1: REQUIREMENT ANALYSIS.

First analyze the complete assessment requirements and prepare the documents listed in Phase 1.

Do not write any application code yet.

After presenting the requirement analysis, wait for my approval before proceeding to Phase 2.