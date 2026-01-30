# 🛒 Amazon-Style Vue.js SPA

A lightweight Single Page Application (SPA) built with Vue.js 2 that mimics the core flow of an e-commerce platform using the **Fake Store API**.

## 🚀 Features

### 1. Products Listing Page
* **5-Column Grid Layout:** Responsive Amazon-style product cards.
* **Smart Search:** Real-time client-side filtering by product title.
* **Category Filter:** Dropdown to narrow down products by category (Electronics, Jewelry, etc.).
* **Clear Filters:** A one-click reset for search and category selections.
* **Teal Hover Effects:** Interactive UI with card lifting and color transitions.

### 2. Product Details Page
* **Deep Linking:** Individual pages for every product using dynamic routing (`/product/:id`).
* **Balanced UI:** Fixed image scaling for consistent presentation.
* **Navigation:** "Back to results" button for seamless browsing.

### 3. Shopping Cart System
* **Sidebar Modal:** A slide-in cart accessible from any page via the Navbar.
* **Numerical Quantities:** Automatically groups duplicate items and increments quantities instead of showing multiple rows.
* **Cart Management:** Add, delete, and adjust item quantities (+/-) directly from the sidebar.
* **Real-time Totals:** Automatic calculation of sub-totals and final price.

### 4. User Experience (UX)
* **Loading Spinner:** A visual indicator shown during API data fetching.
* **Interactive Navbar:** Sticky header with a logo and a live cart unit counter.

---

## 🛠️ Technical Stack

* **Frontend Framework:** Vue.js 2
* **Routing:** Vue Router (History Mode)
* **Data Fetching:** Axios (interacting with `https://fakestoreapi.com`)
* **Styling:** CSS3 (Flexbox and Grid)

---

## 📦 Installation & Setup

1. **Install Dependencies:**
   ```bash
   npm install 

2. **Run the Development Server:**
   ```bash
   npm run serve
# SPA-page-linarc
