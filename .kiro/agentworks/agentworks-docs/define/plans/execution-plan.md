# Execution Plan - Take Ownership Web Shop

## Project Overview
- **Project**: Take Ownership Web Shop
- **Type**: Greenfield (new project)
- **Stack**: React/Vite frontend + FastAPI backend + SQLite
- **Complexity**: Simple/clear request → Lean level

---

## Detailed Analysis Summary

### Request Summary
Build a complete web shop for a refurbished device store with:
- Customer-facing store (home, product, cart, checkout)
- Admin area (products management, orders management)
- SQLite database with SQLAlchemy Core
- React frontend + FastAPI backend
- Clean, professional interface following brand guidelines
- Only the required features (no extras)

### Change Impact Assessment
- **User-facing changes**: Yes - completely new web shop
- **Structural changes**: Yes - new frontend + backend architecture
- **Data model changes**: Yes - new Product and Order models
- **API changes**: Yes - new REST API for the shop
- **NFR impact**: Minimal - simple local web application

### Risk Assessment
- **Risk Level**: Low
- **Rollback Complexity**: Easy (delete and recreate)
- **Testing Complexity**: Simple (standard web app)

---

## Workflow Visualization

```mermaid
flowchart TD
    Start(["User Request"])
    
    subgraph DEFINE["DEFINE PHASE"]
        WS["Workspace Scan<br/><b>COMPLETED</b>"]
        RA["Requirements Analysis<br/><b>COMPLETED</b>"]
        DP["Delivery Planning<br/><b>IN PROGRESS</b>"]
    end
    
    subgraph DELIVER["DELIVER PHASE"]
        IMPL["Implementation<br/>(Planning + Generation)<br/><b>EXECUTE</b>"]
        BV["Build and Verify<br/><b>EXECUTE</b>"]
    end
    
    subgraph OPERATE["OPERATE PHASE"]
        OPR["Operate<br/><b>PLACEHOLDER</b>"]
    end
    
    Start --> WS
    WS --> RA
    RA --> DP
    DP --> IMPL
    IMPL --> BV
    BV --> End(["Complete"])
    
    style WS fill:#4CAF50,stroke:#1B5E20,stroke-width:3px,color:#fff
    style RA fill:#4CAF50,stroke:#1B5E20,stroke-width:3px,color:#fff
    style DP fill:#4CAF50,stroke:#1B5E20,stroke-width:3px,color:#fff
    style IMPL fill:#FFA726,stroke:#E65100,stroke-width:3px,stroke-dasharray: 5 5,color:#000
    style BV fill:#FFA726,stroke:#E65100,stroke-width:3px,stroke-dasharray: 5 5,color:#000
    style OPR fill:#BDBDBD,stroke:#424242,stroke-width:2px,stroke-dasharray: 5 5,color:#000
    style Start fill:#CE93D8,stroke:#6A1B9A,stroke-width:3px,color:#000
    style End fill:#CE93D8,stroke:#6A1B9A,stroke-width:3px,color:#000

    linkStyle default stroke:#333,stroke-width:2px
```

---

## Phases to Execute

### DEFINE PHASE
- [x] Workspace Scan - **COMPLETED**
  - Greenfield project detected
- [x] Requirements Analysis - **COMPLETED**
  - Clear requirements, lean detail level
- [x] Delivery Planning - **IN PROGRESS**
  - Creating execution plan

### SKIPPED STAGES (User Request / Lean Level)
- [ ] Codebase Analysis - **SKIPPED**
  - **Rationale**: Greenfield project - no existing codebase
- [ ] User Stories - **SKIPPED**
  - **Rationale**: User requested lean level; requirements are clear and complete
- [ ] Solution Design - **SKIPPED**
  - **Rationale**: Simple project with clear requirements - implementation is straightforward
- [ ] Work Breakdown - **SKIPPED**
  - **Rationale**: Single unit of work - entire web shop as one unit

### DELIVER PHASE
- [ ] Implementation - **EXECUTE (ALWAYS)**
  - **Rationale**: Core development - must build the web shop
- [ ] Build and Verify - **EXECUTE (ALWAYS)**
  - **Rationale**: Must verify the build and tests pass

### OPERATE PHASE
- [ ] Operate - **PLACEHOLDER**
  - **Rationale**: Deployment and monitoring workflows not in scope

---

## Unit of Work

### Single Unit: Take Ownership Web Shop

This single unit encompasses:
1. **Backend** (FastAPI + SQLAlchemy)
   - Product CRUD API
   - Order management API
   - Cart session handling
   - Shipping calculation
   - Stock management

2. **Frontend** (React + Vite)
   - Home page with product grid
   - Product detail page
   - Shopping cart
   - Checkout flow
   - Admin products page
   - Admin orders page

3. **Database** (SQLite)
   - Product table
   - Order table
   - Order lines

---

## Implementation Plan (Part 1 - Planning)

### Backend Implementation
- [ ] Create project structure (pyproject.toml, backend/app/)
- [ ] Set up SQLAlchemy models (Product, Order, OrderLine)
- [ ] Create database schema
- [ ] Implement seed data loader
- [ ] Create API routes:
  - GET /products (with search, category filter, grade filter)
  - GET /products/{id}
  - POST /products (admin)
  - PUT /products/{id} (admin)
  - GET /orders (admin)
  - POST /orders (checkout)
  - PUT /orders/{id}/status (admin)
- [ ] Implement business rules:
  - Shipping calculation
  - Stock validation

### Frontend Implementation
- [ ] Create Vite + React project structure
- [ ] Set up routing (React Router)
- [ ] Create API client
- [ ] Implement pages:
  - HomePage (product grid, search, filters)
  - ProductPage (product details, add to cart)
  - CartPage (cart management)
  - CheckoutPage (order form)
  - ConfirmationPage (order result)
  - AdminProductsPage (product management)
  - AdminOrdersPage (order management)
- [ ] Implement components:
  - Header (with cart count)
  - ProductCard (photo, name, price, grade badge, battery)
  - GradeBadge (color-coded)
  - BatteryBar (visual battery indicator)
  - Money (VND formatting)

### Build and Test
- [ ] Ensure `npm install` works
- [ ] Ensure `npm run dev` starts both services
- [ ] Ensure `npm run seed` loads sample data
- [ ] Run `npm test` and ensure all tests pass

---

## Success Criteria

### Primary Goal
Build a complete, working Take Ownership web shop that meets all success criteria from docs/requirements.md

### Key Deliverables
1. Working frontend with React + Vite
2. Working backend with FastAPI + SQLAlchemy
3. SQLite database with sample data
4. All store pages (home, product, cart, checkout, confirmation)
5. All admin pages (products, orders)
6. Business rules (shipping, stock) implemented and tested
7. `npm run dev` starts the app
8. `npm test` passes

### Quality Gates
1. All 10 sample products display correctly on home page
2. Search and filter work correctly
3. Complete purchase flow works end-to-end
4. Shipping and total follow the rules
5. Admin can add/edit products
6. Stock decreases after order
7. Tests pass for shipping and stock rules

---

## Estimated Timeline
- **Total Phases**: 2 (Implementation + Build/Verify)
- **Estimated Duration**: ~75-85 minutes (leaving buffer for issues)
- **Implementation**: ~60-70 minutes
- **Build and Verify**: ~15 minutes