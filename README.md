# MOTORA — Spare parts for Korean cars

MOTORA is an online store for spare parts of Hyundai, Kia, Genesis, KGM and other Korean cars.
The customer chooses a car, finds the parts that fit it, orders them and follows the order until delivery.

This repository is the **frontend** (React + TypeScript).
The backend (REST API and admin panel) lives in [KEVIN-7273/MOTORA](https://github.com/KEVIN-7273/MOTORA).

![Home page](docs/screenshots/home.jpg)

## Screenshots

| Parts catalog | Part page |
| --- | --- |
| ![Parts catalog](docs/screenshots/products.jpg) | ![Part page](docs/screenshots/product.jpg) |

| Cart | My orders |
| --- | --- |
| ![Cart](docs/screenshots/cart.jpg) | ![My orders](docs/screenshots/orders.jpg) |

<p align="center">
  <img src="docs/screenshots/mobile.jpg" alt="Mobile view" width="300" />
</p>

## Features

**Finding parts**
- Car selector (brand → model → year). The chosen car is saved and shown in the navbar, the catalog then shows only the parts that fit it.
- Search in the navbar with live suggestions (photo, brand, part number, price).
- Catalog with filters: category, car, price range, search, sorting, grid and list view, pagination.
- Part page with photo gallery (thumbnails and zoom), compatibility table, description and reviews.
- Recently viewed parts and related parts carousels.

**Buying**
- Cart drawer with quantity control and a free delivery progress bar ($5 delivery, free from $100).
- Orders with three steps: waiting for payment → on the way → delivered. Every paid order gives 1 point.
- Reviews with a star rating.

**Account**
- Sign up and login dialog, profile page with photo upload, points and order statistics.

**Interface**
- Hero slider, animated sections and counters, skeleton loading, toast messages.
- Help center with FAQ search, store rules and a contact form.
- 404 page, page titles, back to top button, lazy loaded pages.
- Responsive layout for desktop, tablet and mobile.

## Tech stack

| Area | Tools |
| --- | --- |
| Core | React 18, TypeScript, Create React App |
| State | Redux Toolkit, React Redux |
| Routing | React Router v5 |
| UI | Material UI 5, Swiper, Framer Motion, React CountUp |
| Data | Axios (cookie based auth), Moment |
| Alerts | SweetAlert2 |

## Project structure

```
src/
├── app/
│   ├── components/   # navbar, cart, auth dialog, footer, product card, sliders
│   ├── screens/      # homePage, productsPage, ordersPage, userPage, helpPage, notFound
│   ├── hooks/        # useBasket, useGlobals, useMyCar, useRecentParts, usePageTitle
│   ├── services/     # API calls: Member, Product, Vehicle, Order, Review
│   ├── context/      # global auth and order state
│   └── App.tsx
├── css/              # page styles
└── lib/              # types, enums, config, static data
```

## Getting started

**Requirements:** Node.js 18 or newer and a running [MOTORA backend](https://github.com/KEVIN-7273/MOTORA).

1. Clone the repository and install packages:

   ```bash
   git clone https://github.com/KEVIN-7273/MOTORA-REACT.git
   cd MOTORA-REACT
   npm install
   ```

2. Create a `.env` file in the project root:

   ```env
   PORT=3002
   REACT_APP_API_URL=http://localhost:3001
   ```

   `REACT_APP_API_URL` is the address of the backend. The backend must allow this frontend address in its CORS settings.

3. Start the app:

   ```bash
   npm start
   ```

   Open [http://localhost:3002](http://localhost:3002).

## Scripts

| Command | What it does |
| --- | --- |
| `npm start` | Runs the app in development mode |
| `npm run build` | Builds the production version into `build/` |

## Photo credits

Car and part photos are from [Wikimedia Commons](https://commons.wikimedia.org/) under CC BY and CC BY-SA licenses.
The author and license of every photo are shown on the site: under the hero photos and in the description of each part.

## Author

**KEVIN** — [github.com/KEVIN-7273](https://github.com/KEVIN-7273)
