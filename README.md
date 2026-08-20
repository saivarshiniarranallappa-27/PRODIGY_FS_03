# Harbor & Pine Market

Harbor & Pine Market is a full-stack e-commerce application created for the **PRODIGY InfoTech Full Stack Web Development Internship, Task 3**. It is designed for a local retail store and demonstrates a responsive product catalog, shopping cart, checkout workflow, order tracking, and customer reviews.

## Internship Task

Build a simple, clean, and visually appealing e-commerce web application using HTML, CSS, Vanilla JavaScript, Node.js, Express, and MongoDB. The application should provide:

- A product catalog with images, prices, ratings, and add-to-cart actions.
- Product details with descriptions, stock status, image gallery, and reviews.
- Search, category, price, stock, and sorting controls.
- A cart drawer with quantities, subtotal, tax, and total.
- Checkout with customer name, delivery address, and contact details.
- Order tracking by Order ID.
- Review submission stored in MongoDB.

This project implements those requirements with a responsive, mobile-friendly storefront interface.

## Live Preview Screenshots

Replace any image in the `git_images` folder with an updated screenshot using the same filename. The six placeholders below are ready for internship documentation or presentation use.

### Homepage

![Harbor & Pine homepage](git_images/Homepage.png)

### Product Catalog

![Product catalog with filters](git_images/Products.png)

### Shopping Cart

![Shopping cart drawer](git_images/Cart.png)

### Checkout and Order Placement

![Checkout and order placement](git_images/Order%20place.png)

### Order Tracking

![Order tracking screen](git_images/Order%20Tracking.png)

### Customer Reviews

![Customer review interface](git_images/Reviews.png)

## Features

### Product Catalog

- Responsive product card grid.
- Product images, names, categories, prices, stock status, and star ratings.
- Real-time product search.
- Category, price-range, and in-stock filters.
- Sorting by featured order, price, or rating.

### Product Details and Reviews

- Product detail modal with description and availability.
- Image gallery with selectable thumbnails.
- Existing customer reviews and star ratings.
- Review form saved through the Express API and MongoDB.

### Cart and Checkout

- Slide-out shopping cart drawer.
- Add, remove, and adjust item quantities.
- Automatic subtotal, 8.25% local tax, and total calculation.
- Checkout form for customer name, address, and contact details.
- Order ID generated after successful checkout.

### Order Tracking

- Track orders using the generated Order ID.
- Displays `Placed`, `Out for Delivery`, or `Delivered` status.

## Technology Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript, Fetch API
- **Backend:** Node.js and Express.js
- **Database:** MongoDB with Mongoose
- **Storage:** Browser `localStorage` for the shopping cart
- **Fonts and imagery:** Google Fonts and Unsplash product imagery

## Project Structure

```text
server.js              Express API, MongoDB connection, and catalog seed data
models/Product.js      Product schema
models/Order.js        Order and customer schema
models/Review.js       Review schema
public/index.html      Storefront markup
public/styles.css      Responsive visual system and layout
public/app.js          Catalog, cart, checkout, reviews, and tracking logic
git_images/             Six README preview images
.env.example            Environment variable template
```

## Setup and Installation

### Requirements

- Node.js 18 or newer
- MongoDB running locally, or a MongoDB Atlas connection string

### Install

```bash
npm install
```

Create a `.env` file from `.env.example`:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/harbor_pine_market
```

Start the application:

```bash
npm start
```

For development with automatic restarts:

```bash
npm run dev
```

Open `http://localhost:3000` in a browser.

If MongoDB is unavailable, the server uses an in-memory catalog so the interface can still be previewed. Orders and reviews in demo mode reset when the server restarts.

## Changing Product Names and Images

For this local internship demo, edit the `seedProducts` array in `server.js`:

```js
{
	name: 'My Updated Product Name',
	image: 'https://example.com/my-product-image.jpg'
}
```

Save the file, stop the running server with `Ctrl+C`, run `npm start` again, and refresh the browser with `Ctrl+F5`. On startup, the application synchronizes the seed catalog into MongoDB while preserving product IDs.

## API Endpoints

- `GET /api/products` fetches products and supports `search`, `category`, `minPrice`, `maxPrice`, `inStock`, and `sort` query parameters.
- `GET /api/products/:id` returns product details and reviews.
- `POST /api/orders` creates an order.
- `GET /api/orders/:orderId` retrieves order status.
- `POST /api/reviews` stores a customer review.

## Internship Learning Outcomes

This project demonstrates practical experience with:

- Designing a responsive frontend with CSS Grid, Flexbox, CSS variables, and modal interfaces.
- Connecting a Vanilla JavaScript frontend to REST APIs with the Fetch API.
- Building Express routes for catalog, order, tracking, and review workflows.
- Creating and using Mongoose schemas for products, orders, and reviews.
- Managing client-side cart state with `localStorage`.
- Handling form validation, API errors, filtering, sorting, and dynamic rendering.

## License

This project was created by Sai Varshini and Guided by Prodigy_Team.



