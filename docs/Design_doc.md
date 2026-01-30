# Design Document  
## Task 2 – Vue.js Single Page Application (Product Listing SPA)

---

## 1. Objective

The objective of this task is to design and develop a **Single Page Application (SPA)** using **Vue.js 2** that mimics a basic **Amazon-style product browsing experience**.

The application will consume product data from a **public REST API (Fake Store API)** and allow users to:
- Browse products
- Search products by title
- View detailed information of a selected product  
without reloading the page.

---

## 2. Technology Stack

| Technology | Purpose |
|-----------|---------|
| HTML5 | Application structure |
| CSS3 | Styling and layout |
| JavaScript (ES6) | Application logic |
| Vue.js 2 (CDN) | Frontend framework |
| Vue Router | SPA navigation |
| Fake Store API | Product data source |

**Reason for choosing Vue.js 2 (CDN):**
- Lightweight and fast setup
- No installation required
- Suitable for SPA tasks
- Faster learning curve

---

## 3. Application Architecture

The application follows a **Single Page Application (SPA)** architecture where:
- Only one HTML file is loaded initially
- Navigation is handled by **Vue Router**
- Data is fetched dynamically from an external API

### High-Level Flow
```
Browser
  ↓
index.html (loads Vue + Router)
  ↓
Vue Application
  ↓
Router
  ├── Home View
  │     └── Fetch Products API
  └── Product Details View
        └── Fetch Product by ID API
```
---


## 4. Functional Requirements Mapping

### 4.1 Products Listing Page (Home)

**Features:**
- Fetch all products from the API
- Display products in a grid layout
- Each product card shows:
  - Product image
  - Product title
  - Product price

**API Endpoint:**
GET https://fakestoreapi.com/products


**Implementation Approach:**
- API call made on component mount
- Products stored in Vue `data`
- Grid layout using CSS

---

### 4.2 Search Functionality

**Features:**
- Search bar displayed at the top
- Filters products by title
- Real-time filtering (client-side)

**Implementation Approach:**
- `v-model` for two-way input binding
- `computed` property for filtered products

**Edge Case Handling:**
- If no products match → display `"No products found"`

---

### 4.3 Product Details Page

**Features:**
- Navigate to details page on product click
- Display:
  - Product image
  - Product title
  - Product price
  - Product description
  - Product category
- Back button to return to listing page

**API Endpoint:**
GET https://fakestoreapi.com/products/{id}


**Routing Pattern:**

---

## 5. Routing Strategy

| Route | Component | Description |
|------|----------|-------------|
| `/` | ProductList | Displays all products |
| `/product/:id` | ProductDetails | Displays selected product details |

**Why Vue Router:**
- Enables SPA navigation
- Prevents page reloads
- Clean and readable URLs
- Explicitly required by task

---

## 6. State & Data Management

**Approach:**
- Centralized state management using **Vuex is considered**
  to ensure clean data flow, scalability, and maintainability.
- Shared data such as:
  - Products list
  - Search query
  - Selected product
    can be maintained in a single store
  Vuex will be used as a central store to hold shared data like the products list, search text, and selected product.
---

## 7. UI / UX Considerationsv

- Simple Amazon-style product grid
- Clean and minimal design
- Responsive layout for different screen sizes
- Clear clickable product cards
- User-friendly messages for empty results

---

## 8. Constraints & Assumptions

- No authentication required
- Client-side search only
- API availability assumed
- No backend or database implementation
- Performance suitable for small product datasets

---
