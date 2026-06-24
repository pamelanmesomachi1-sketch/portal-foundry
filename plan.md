# WiCoNeT Marketplace - Implementation Plan

WiCoNeT is a comprehensive marketplace application where business owners can list products/services and advertise, while customers can browse, search, chat with sellers via encrypted messaging, and handle payments. The layout is inspired by Jumia, including maps for business locations.

## Scope Summary
- **User Roles:** Business Owners (Sellers) and Customers.
- **Key Features:**
  - Product/Service catalog with categories (Fashion, Health, etc.).
  - Search and filtering.
  - Seller profiles and dashboards.
  - Cart and Order Tracking.
  - Interactive Map for business locations and directions.
  - End-to-end encrypted chat (Simulated client-side for this phase).
  - Integrated payment plans (UI/UX flow).
- **Non-Goals:**
  - Real back-end persistence (localStorage will be used).
  - Real payment gateway integration (Stripe/PayPal production keys).
  - Real end-to-end encryption (E2EE) protocol (AES-GCM simulation in browser).

## Assumptions & Open Questions
- **Assumption:** Using `lucide-react` for icons and `leaflet` or `google-maps-react` for maps. Given the environment, a free alternative like `react-leaflet` is preferred.
- **Open Question:** Do we need a specific payment provider's UI style, or a generic secure payment flow? (Proceeding with a generic high-quality secure flow).

## Affected Areas
- **Frontend:**
  - `src/components/layout`: Header (Search, Cart, User), Footer, Sidebar (Categories).
  - `src/components/marketplace`: Product cards, Category grids, Search results.
  - `src/components/seller`: Seller dashboard, Listing creation, Profile management.
  - `src/components/map`: Interactive map using Leaflet.
  - `src/components/chat`: Messaging interface with encryption logic simulation.
  - `src/pages`: Home, Category, Product Detail, Seller Profile, Cart, Checkout, Tracking.
- **State Management:**
  - React Context or Hooks for Cart, Auth simulation, and Chat.

## Implementation Phases

### Phase 1: Foundation & Navigation
- Install dependencies: `lucide-react`, `react-router-dom`, `framer-motion`, `react-leaflet`, `leaflet`.
- Set up routing structure and Layout (Jumia-style Header/Footer).
- **Owner:** `frontend_engineer`

### Phase 2: Catalog & Search
- Implement Product Catalog with categories.
- Build Search functionality and filtering (Fashion, Health, etc.).
- Create Product Detail and Seller Profile pages.
- **Owner:** `frontend_engineer`

### Phase 3: Marketplace Features (Cart & Checkout)
- Build Cart management.
- Implement "Integrated Payment Plans" UI flow (Installments vs Full Payment).
- Create Order Tracking visualization.
- **Owner:** `frontend_engineer`

### Phase 4: Business & Locations (Seller UI & Maps)
- Implement Seller Dashboard (List products, view ads).
- Build the Interactive Map component for business locations.
- Add "Get Directions" logic (simulated link to map services).
- **Owner:** `frontend_engineer`

### Phase 5: Communication (Encrypted Chat)
- Implement Chat UI.
- Add client-side encryption simulation logic (UI indicators for "Encrypted").
- **Owner:** `frontend_engineer`

### Phase 6: Final Polish & Refinement
- Localized CSS fixes and responsive adjustments.
- Final copy and UX polish.
- **Owner:** `quick_fix_engineer`

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Build the core application structure and all major features.
2. quick_fix_engineer — Final polish and responsive adjustments.

**Per-agent instructions:**
### 1. frontend_engineer
- **Phases:** 1-5
- **Scope:** Complete build of WiCoNeT marketplace.
- **Files:** `src/App.tsx`, `src/components/*`, `src/pages/*`, `src/hooks/*`.
- **Depends on:** none
- **Acceptance criteria:**
  - Functional catalog with categories.
  - Working Search and Cart.
  - Seller Dashboard for listing products.
  - Interactive Map showing seller locations.
  - Simulated encrypted chat interface.
  - Jumia-inspired responsive layout.
  - Payment plan selection UI.

### 2. quick_fix_engineer
- **Phases:** 6
- **Scope:** Final UI/UX polish, fixing any layout shifts, and refining text.
- **Files:** `src/index.css`, various components.
- **Depends on:** Phase 5 completion.
- **Acceptance criteria:** Pixel-perfect Jumia-like layout and fully responsive UI.
