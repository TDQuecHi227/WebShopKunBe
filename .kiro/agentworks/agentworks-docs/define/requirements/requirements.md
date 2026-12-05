# Requirements Document - Take Ownership Web Shop

## Intent Check Summary

**User Request**: Build the Take Ownership web shop described in docs/requirements.md, with the stack in docs/TECH_STACK.md, the brand in docs/BRAND.md and the sample data in seed/seed-products.json.

**Request Type**: New Project (greenfield)

**Scope Estimate**: Multiple Components (frontend + backend)

**Complexity Estimate**: Simple - standard web shop with clear requirements

---

## Project Overview

**Take Ownership** is a web shop that sells refurbished laptops, phones and tablets. The shop has two parts:
1. **Store** (for customers): browse, filter, add to cart, checkout
2. **Admin** (for owner): manage products and orders

---

## Functional Requirements

### Store - Home Page
- Grid of products showing: photo, name, price, condition grade badge, battery percentage
- Search by name (case-insensitive)
- Filter by category (Laptop, Phone, Tablet, Accessory)
- Filter by grade (A, B, C, Parts)
- Sold-out devices show "Sold out"

### Store - Product Page
- Photo, description, price
- Condition grade with meaning (A=Like new, B=Light wear, C=Visible wear, Parts=For parts)
- Battery bar visualization
- Stock quantity
- Quantity picker
- Add to cart button

### Store - Cart
- Header shows cart item count (counting every unit)
- Change quantities
- Remove lines
- Show subtotal, shipping, total

### Store - Checkout
- Customer enters: name, phone number, email, address
- All four fields required - empty fields show error, no order created
- No online payment
- Confirmation page shows order code and total

### Admin - Products
- Table of products with grade and battery
- Add new products
- Edit existing products
- New product may have no photo, or use existing images from seed/images/

### Admin - Orders
- Table of orders, newest first
- Columns: order code, customer, total, status
- Status options: New, Shipping, Completed, Cancelled

---

## Data Models

### Product
| Field | Type | Description |
|-------|------|-------------|
| id | integer | Primary key |
| name | string | Product name |
| category | string | Laptop, Phone, Tablet, Accessory |
| grade | string | A, B, C, Parts |
| battery | integer | 0-100 (required for Laptop/Phone/Tablet, none for Accessory) |
| price | integer | VND (Vietnamese dong) |
| stock | integer | Available quantity |
| description | string | Product description |
| image | string | Path to photo (relative to seed/) |

### Order
| Field | Type | Description |
|-------|------|-------------|
| id | integer | Primary key |
| order_code | string | Unique order identifier |
| customer_name | string | Customer name |
| customer_phone | string | Phone number |
| customer_email | string | Email address |
| customer_address | string | Delivery address |
| lines | JSON | Array of {product_id, quantity, unit_price} |
| shipping_fee | integer | VND |
| total | integer | VND (subtotal + shipping) |
| status | string | New, Shipping, Completed, Cancelled |
| created_date | datetime | Order creation timestamp |

---

## Business Rules

### Condition Grade
- **A**: Like new - badge color green
- **B**: Light wear - badge color yellow
- **C**: Visible wear - badge color orange
- **Parts**: For parts - badge color red

### Battery
- Integer 0-100
- Required for laptops, phones, tablets
- Accessories have no battery field

### Money (VND)
- Display format: `190.000 ₫`
- Shipping: free if subtotal >= 500.000 ₫, otherwise 30.000 ₫
- Total = subtotal + shipping

### Stock
- Sold-out devices cannot be purchased
- Quantity cannot exceed available stock
- Placing an order lowers the stock

---

## Technical Stack

- **Frontend**: Node.js 22.12+, TypeScript, React, Vite (in frontend/)
- **Backend**: Python 3.12, FastAPI, SQLAlchemy Core (in backend/)
- **Database**: SQLite (one file, via SQLAlchemy Core, no raw SQL)
- **Commands**: npm scripts at repo root
  - `npm install` - installs both sides (postinstall runs `uv sync`)
  - `npm run dev` - starts backend and frontend
  - `npm run seed` - resets database to sample data
  - `npm test` - runs all tests

### Sample Data
- 10 devices in seed/seed-products.json
- Photos in seed/images/
- On first run: load sample data, no orders

---

## Non-Functional Requirements

### Performance
- Page loads should be responsive
- Search and filter should work quickly

### Usability
- Clean, trustworthy, professional interface
- Follow brand guidelines in docs/BRAND.md

### Data Persistence
- All data stored server-side
- Data persists across restarts
- `npm run seed` resets to sample data

---

## Excluded from Scope

These "extras" from the requirements are explicitly out of scope:
- Sort products by price or battery
- Cart surviving browser refresh
- Phone/email validation in checkout
- Delete product in admin
- Change order status in admin
- Order lookup by phone number
- Admin overview (revenue, low stock)

---

## Success Criteria

1. `npm install` then `npm run dev` starts the app with all 10 sample devices displayed
2. Search by name, filter by category, and filter by grade work correctly
3. Complete purchase flow: add to cart → change quantity → place order → see order code → stock decreases → order appears in admin
4. Shipping and total follow the rules
5. Owner can add/edit products; changes appear immediately in store
6. Data persists across restarts; `npm run seed` resets to sample data
7. `npm test` passes with tests for shipping and stock
8. Interface follows brand in docs/BRAND.md

---

## Addon Configuration

| Addon | Enabled | Notes |
|-------|---------|-------|
| Security Essentials | No | User requested lean level |
| Property Testing | No | User requested lean level |

---

## Summary

Build a complete web shop for a refurbished device store with:
- Customer-facing store (home, product, cart, checkout)
- Admin area (products management, orders management)
- SQLite database with SQLAlchemy Core
- React frontend + FastAPI backend
- Clean, professional interface following brand guidelines
- Only the required features (no extras)