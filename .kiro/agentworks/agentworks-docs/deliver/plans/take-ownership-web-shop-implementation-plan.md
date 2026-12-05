# Unit Implementation Plan - Take Ownership Web Shop

## Unit Overview
- **Unit Name**: Take Ownership Web Shop
- **Type**: Single unit (greenfield)
- **Stack**: React/Vite + FastAPI + SQLAlchemy + SQLite

## Stories This Unit Delivers
1. Customer can browse products on home page with search and filters
2. Customer can view product details and add to cart
3. Customer can manage cart (change quantity, remove items)
4. Customer can checkout and place order
5. Customer sees confirmation with order code
6. Admin can view and manage products
7. Admin can view and manage orders

## Dependencies
- None (greenfield project)

## Interfaces and Contracts
- REST API for products and orders
- JSON API for frontend consumption
- SQLite database for persistence

## Database Entities
- **Product**: id, name, category, grade, battery, price, stock, description, image
- **Order**: id, order_code, customer_name, customer_phone, customer_email, customer_address, shipping_fee, total, status, created_date
- **OrderLine**: id, order_id, product_id, quantity, unit_price

---

## Implementation Steps

### Step 1: Project Structure Setup (Greenfield)
- [ ] Create package.json at root (npm scripts: dev, seed, test, postinstall)
- [ ] Create pyproject.toml for backend with uv
- [ ] Create frontend/ directory with Vite + React + TypeScript
- [ ] Create backend/ directory with FastAPI structure
- [ ] Set up npm workspace for frontend

### Step 2: Backend - Database Layer
- [ ] Create backend/app/db.py - SQLAlchemy engine and session
- [ ] Create backend/app/models.py - Product, Order, OrderLine models
- [ ] Create backend/app/schemas.py - Pydantic schemas for API
- [ ] Create backend/app/database.py - create_tables function

### Step 3: Backend - Business Logic
- [ ] Create backend/app/rules.py - shipping calculation, stock validation
- [ ] Create backend/app/seed.py - load seed-products.json into database

### Step 4: Backend - API Routes
- [ ] Create backend/app/main.py - FastAPI app with CORS
- [ ] Create backend/app/routes/products.py - CRUD for products
- [ ] Create backend/app/routes/orders.py - order management
- [ ] Implement GET /products (with search, category, grade filters)
- [ ] Implement GET /products/{id}
- [ ] Implement POST /products (admin)
- [ ] Implement PUT /products/{id} (admin)
- [ ] Implement GET /orders (admin)
- [ ] Implement POST /orders (checkout)
- [ ] Implement GET /orders/{id} (admin)
- [ ] Implement PUT /orders/{id}/status (admin)

### Step 5: Frontend - Setup
- [ ] Initialize Vite + React + TypeScript in frontend/
- [ ] Install dependencies: react-router-dom, etc.
- [ ] Create frontend/src/api.ts - API client
- [ ] Set up React Router in frontend/src/main.tsx

### Step 6: Frontend - Shared Components
- [ ] Create Header component with cart count
- [ ] Create GradeBadge component (A/B/C/Parts with colors)
- [ ] Create BatteryBar component (0-100 visual)
- [ ] Create Money component (VND formatting)

### Step 7: Frontend - Store Pages
- [ ] Create HomePage with product grid, search, filters
- [ ] Create ProductPage with details, quantity picker, add to cart
- [ ] Create CartPage with quantity management, remove, totals
- [ ] Create CheckoutPage with customer form
- [ ] Create ConfirmationPage with order code display

### Step 8: Frontend - Admin Pages
- [ ] Create AdminProductsPage with table, add/edit forms
- [ ] Create AdminOrdersPage with table, status management

### Step 9: Testing Setup
- [ ] Create backend/tests/test_shipping.py - test shipping rules
- [ ] Create backend/tests/test_stock.py - test stock validation
- [ ] Create frontend/tests/ - basic component tests
- [ ] Create e2e/test_place_order.py - Playwright e2e test

### Step 10: Configuration and Scripts
- [ ] Update package.json with proper scripts
- [ ] Create .gitignore for node_modules, __pycache__, etc.
- [ ] Verify seed data loads correctly

---

## Step Count: 10

## Estimated Duration
- Steps 1-2: ~10 minutes (project setup)
- Steps 3-4: ~20 minutes (backend)
- Steps 5-8: ~25 minutes (frontend)
- Steps 9-10: ~10 minutes (tests and config)
- Total: ~65 minutes