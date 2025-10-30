# Shopping Cart App

A full-stack e-commerce shopping cart built with React, Node.js, Express, and MongoDB.

## Features

- Product catalog with add to cart functionality
- Shopping cart with item management
- Checkout process with order confirmation
- Responsive design
- Real-time cart calculations

## Tech Stack

**Frontend:** React, Material-UI, Axios
**Backend:** Node.js, Express, MongoDB, Mongoose

## Setup

1. Clone the repo
```bash
git clone https://github.com/Mridul-Tilwaliya/shopping-cart.git
cd shopping-cart
```

2. Install dependencies
```bash
npm run install-all
```

3. Set up environment
```bash
cp backend/env.example backend/.env
```

4. Seed database
```bash
cd backend && node seed.js && cd ..
```

5. Start development servers
```bash
npm run dev
```

Frontend: http://localhost:3000
Backend: http://localhost:5000

## API Endpoints

- GET /api/products - Get all products
- POST /api/cart - Add item to cart
- GET /api/cart - Get cart
- DELETE /api/cart/:id - Remove item
- POST /api/checkout - Process checkout

## Project Structure

```
shopping-cart/
├── backend/          # Express API
├── frontend/         # React app
└── README.md
```

## Screenshots

### Desktop View
![Products Page](screenshots/products-page.png)
*Product catalog with add to cart functionality*

![Cart with Items](screenshots/cart-with-items.png)
*Shopping cart with item management and real-time calculations*

![Checkout Process](screenshots/checkout-form.png)
*Multi-step checkout process with customer information*

![Order Confirmation](screenshots/order-confirmation.png)
*Order confirmation with receipt and delivery details*

### Mobile View
![Mobile Products](screenshots/mobile-products.png)
*Responsive design on mobile devices*

![Mobile Cart](screenshots/mobile-cart.png)
*Mobile-optimized cart interface*

### Features
![Add to Cart Notification](screenshots/add-to-cart-notification.png)
*Real-time notifications for user actions*

![Error Handling](screenshots/error-handling.png)
*Comprehensive error handling with user-friendly messages*

### Technical
![API Response](screenshots/api-response.png)
*RESTful API endpoints working correctly*

![Database Structure](screenshots/database-structure.png)
*MongoDB collections and data structure*

## Demo Video

*https://www.loom.com/share/7a64ae42851a4fd9bba07fed5faeade2*

Built by Mridul Tilwaliya for Vibe Commerce screening.