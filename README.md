# Harbor & Pine Market

A polished local retail storefront using Vanilla HTML/CSS/JS, Express, and Mongoose.

## Project structure

```text
server.js              Express API, MongoDB connection, and demo seed data
models/Product.js      Product schema
models/Order.js        Order and customer schema
models/Review.js       Review schema
public/index.html      Storefront markup
public/styles.css      Responsive visual system and layout
public/app.js          Fetch-based catalog, cart, checkout, reviews, and tracking
```

## Setup

1. Install Node.js 18+ and MongoDB (optional for demo mode).
2. Run `npm install`.
3. Copy `.env.example` to `.env` and update `MONGODB_URI` if needed.
4. Run `npm start` or `npm run dev`.
5. Open `http://localhost:3000`.

If MongoDB is unavailable, the server automatically uses an in-memory catalog so the UI can still be previewed. Orders and reviews in that mode reset when the server restarts.

The storefront includes live search, category and price filters, stock filtering, sorting, product detail modals with image galleries, review submission, a persistent browser cart, checkout, and order tracking.

## Changing catalog products

Edit a product's `name` or `image` in the `seedProducts` array in `server.js`, stop the running server, and run `npm start` again. On startup, the server synchronizes the seed fields into the existing MongoDB catalog, so a browser refresh will show the new product content. This startup synchronization is intended for this local demo; a production store should use an authenticated admin update route instead.

## API

- `GET /api/products` supports `search`, `category`, `minPrice`, `maxPrice`, `inStock`, and `sort`.
- `GET /api/products/:id` returns product detail and reviews.
- `POST /api/orders` places an order.
- `GET /api/orders/:orderId` tracks an order.
- `POST /api/reviews` saves a product review.
