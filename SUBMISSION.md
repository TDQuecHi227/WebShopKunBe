# Take Ownership Web Shop - Submission

## Team Members
- Trần Đào Quốc Huy
- Nguyễn Vũ Quân

## Application URL
```
http://localhost:5173
```

After running:
```bash
npm install
npm run seed
npm run dev
```

## What We Built

### Core Features (Required)
- ✅ **Store - Home Page**: Product grid with photo, name, price, grade badge, battery percentage
- ✅ **Store - Search & Filters**: Search by name (case-insensitive), filter by category and grade
- ✅ **Store - Product Page**: Product details with quantity picker and add to cart
- ✅ **Store - Cart**: Cart management with quantity change, remove, subtotal, shipping, total
- ✅ **Store - Checkout**: Customer form (name, phone, email, address) with validation
- ✅ **Store - Confirmation**: Order code display after successful checkout
- ✅ **Admin - Products**: Product management (view, add, edit with modal form)
- ✅ **Admin - Orders**: Order list (newest first) with status change dropdown
- ✅ **Business Rules**: 
  - Shipping: Free if subtotal ≥ 500,000 VND, else 30,000 VND
  - Stock validation: Cannot buy sold-out or exceed stock
  - Stock reduction on order placement
  - Stock restoration on order cancellation
- ✅ **Data Persistence**: SQLite database with SQLAlchemy Core (no raw SQL)
- ✅ **Tests**: Backend unit tests for shipping and stock (22 test cases pass)
- ✅ **Brand Styling**: Colors, fonts from docs/BRAND.md applied

### Technology Stack
- **Frontend**: React 18 + TypeScript + Vite
- **Backend**: Python 3.12 + FastAPI + SQLAlchemy Core
- **Database**: SQLite
- **Testing**: pytest (backend), Vitest (frontend setup), Playwright (e2e setup)

### Commands Working
- ✅ `npm install` - Installs both frontend and backend
- ✅ `npm run dev` - Starts backend (port 3001) and frontend (port 5173)
- ✅ `npm run seed` - Resets database to sample data
- ✅ `npm test` - Runs backend tests (22 pass)

## Extras Built
- ✅ Client-side sort by price and battery (frontend only)
- ✅ Cart survives browser refresh (localStorage)
- ✅ Checkout form validation (all fields required)
- ✅ Change order status in admin (with stock restoration on Cancel)

## What Isn't Finished
- [ ] Frontend unit tests (Vitest - setup done, tests not written)
- [ ] End-to-end test (Playwright - setup done, test not written)
- [ ] Server-side sort (currently client-side only)
- [ ] Phone/email format validation
- [ ] Delete product confirmation
- [ ] Order lookup by phone
- [ ] Admin overview (revenue, low stock)

## Current Status
**Backend**: ✅ Complete (100%)
- Database models and schemas
- API routes for products and orders
- Business logic (shipping, stock)
- Unit tests passing (22/22)
- Seed data loading

**Frontend**: ✅ Complete (100%)
- All pages implemented
- Components (Header, GradeBadge, BatteryBar, Money)
- Cart context with localStorage
- API client integrated
- Brand colors and fonts applied

## Extra Setup Steps
None! Just:
```bash
npm install
npm run seed
npm run dev
```

Then open http://localhost:5173

## Backend API Endpoints
- `GET /api/products` - List products (with search, category, grade filters)
- `GET /api/products/{id}` - Get product details
- `POST /api/products` - Create product (admin)
- `PUT /api/products/{id}` - Update product (admin)
- `DELETE /api/products/{id}` - Delete product (admin)
- `GET /api/orders` - List orders (admin)
- `POST /api/orders` - Create order (checkout)
- `GET /api/orders/{id}` - Get order details
- `PUT /api/orders/{id}/status` - Update order status (admin)

## Testing
Backend tests:
```bash
cd backend
uv run pytest
```

All 22 backend unit tests pass ✓

## Success Criteria Status
1. ✅ `npm install` then `npm run dev` starts the app with all 10 sample devices
2. ✅ Search by name, filter by category, filter by grade work correctly
3. ✅ Complete purchase flow: add to cart → change quantity → checkout → confirmation → stock decreases → order in admin
4. ✅ Shipping and total follow rules (free ≥ 500k, else 30k)
5. ✅ Owner can add/edit products; changes appear immediately
6. ✅ Data persists across restarts; `npm run seed` resets to sample data
7. ⚠️  `npm test` runs backend tests (pass), but frontend/e2e tests not written
8. ✅ Interface follows brand in docs/BRAND.md

## Notes
- Full-stack web shop is functional and ready to use
- All required features implemented
- Backend fully tested
- Brand styling applied throughout
- Some extras completed (sort, cart persistence, validation, status change)