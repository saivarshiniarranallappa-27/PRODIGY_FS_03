require('dotenv').config();
const path = require('path');
const crypto = require('crypto');
const express = require('express');
const mongoose = require('mongoose');
const Product = require('./models/Product');
const Order = require('./models/Order');
const Review = require('./models/Review');

const app = express();
const PORT = process.env.PORT || 3000;
const TAX_RATE = 0.0825;
let dbReady = false;

const seedProducts = [
  { name: 'Cedar & Sage Candle', category: 'Home', description: 'A warm, woodsy candle hand-poured with soy wax and essential oils.', price: 24, rating: 4.9, stock: 18, image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=85', tags: ['handmade', 'gift'] },
  { name: 'Daily Ritual Mug', category: 'Kitchen', description: 'A tactile stoneware mug with a soft glaze, made for slow morning coffee.', price: 28, rating: 4.8, stock: 12, image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=85', tags: ['ceramic', 'coffee'] },
  { name: 'Linen Market Tote', category: 'Accessories', description: 'A sturdy everyday tote woven from natural linen with a roomy interior.', price: 36, rating: 4.7, stock: 8, image: 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=900&q=85', tags: ['linen', 'everyday'] },
  { name: 'Wildflower Honey', category: 'Pantry', description: 'Small-batch local honey collected from the blooms of the surrounding valley.', price: 16, rating: 5, stock: 24, image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=900&q=85', tags: ['local', 'sweet'] },
  { name: 'Found Object Vase', category: 'Home', description: 'A sculptural ceramic vase that gives a single stem a little ceremony.', price: 42, rating: 4.6, stock: 0, image: 'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=900&q=85', tags: ['ceramic', 'decor'] },
  { name: 'Oat & Almond Soap', category: 'Bath', description: 'A gentle, nourishing bar blended with colloidal oats and sweet almond oil.', price: 12, rating: 4.9, stock: 31, image: 'https://blueheronbodyhome.com/cdn/shop/files/AlmondOatmeal_BHBH_Environmentals_0649.jpg?v=1691816096', tags: ['natural', 'self-care'] },
  { name: 'Field Notes Journal', category: 'Stationery', description: 'A cloth-bound notebook for lists, sketches, and thoughts worth keeping.', price: 19, rating: 4.5, stock: 14, image: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=900&q=85', tags: ['paper', 'write'] },
  { name: 'Sunday Wool Throw', category: 'Home', description: 'A soft, generously sized wool throw in a calm oat and rust check.', price: 88, rating: 4.8, stock: 5, image: 'https://somnhome.com/cdn/shop/files/BeddingLifestyle_NudewithLanaCreamWoolBlanket22.jpg?v=1766718412', tags: ['wool', 'cozy'] }
];
let memoryProducts = seedProducts.map((product, index) => ({ ...product, _id: `local-${index + 1}` }));
let memoryOrders = [];
let memoryReviews = [];

async function syncSeedProducts() {
  const existingProducts = await Product.find().sort({ createdAt: 1, _id: 1 }).select('_id').lean();

  for (let index = 0; index < seedProducts.length; index += 1) {
    const seedProduct = seedProducts[index];
    const existingProduct = existingProducts[index];

    if (existingProduct) {
      await Product.findByIdAndUpdate(existingProduct._id, seedProduct, { new: true, runValidators: true });
    } else {
      await Product.create(seedProduct);
    }
  }
}

async function connectDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/harbor_pine_market', { serverSelectionTimeoutMS: 1500 });
    dbReady = true;
    await syncSeedProducts();
    console.log('MongoDB connected');
  } catch (error) {
    console.warn('MongoDB unavailable; using in-memory demo data. Start MongoDB for persistence.');
  }
}

const products = () => dbReady ? Product.find().lean() : Promise.resolve(memoryProducts);
const findProduct = (id) => dbReady ? Product.findById(id).lean() : Promise.resolve(memoryProducts.find(product => product._id === id));

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/products', async (req, res) => {
  try {
    let result = await products();
    const { search, category, minPrice, maxPrice, inStock, sort } = req.query;
    if (search) result = result.filter(product => `${product.name} ${product.description} ${product.category}`.toLowerCase().includes(search.toLowerCase()));
    if (category && category !== 'all') result = result.filter(product => product.category === category);
    if (minPrice) result = result.filter(product => product.price >= Number(minPrice));
    if (maxPrice) result = result.filter(product => product.price <= Number(maxPrice));
    if (inStock === 'true') result = result.filter(product => product.stock > 0);
    if (sort === 'price-asc') result.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') result.sort((a, b) => b.price - a.price);
    if (sort === 'rating') result.sort((a, b) => b.rating - a.rating);
    res.json(result);
  } catch (error) { res.status(500).json({ error: 'Could not load products' }); }
});

app.get('/api/products/:id', async (req, res) => {
  const product = await findProduct(req.params.id);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  const reviews = dbReady ? await Review.find({ productId: req.params.id }).sort({ createdAt: -1 }).lean() : memoryReviews.filter(review => review.productId === req.params.id);
  res.json({ ...product, reviews });
});

app.post('/api/orders', async (req, res) => {
  const { customer, items } = req.body;
  if (!customer?.name || !customer?.address || !customer?.contact || !Array.isArray(items) || !items.length) return res.status(400).json({ error: 'Customer details and cart items are required' });
  const subtotal = items.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);
  const order = { orderId: `HP-${crypto.randomBytes(3).toString('hex').toUpperCase()}`, customer, items, subtotal, tax: subtotal * TAX_RATE, total: subtotal * (1 + TAX_RATE), status: 'Placed' };
  if (dbReady) await Order.create(order); else memoryOrders.push({ ...order, createdAt: new Date() });
  res.status(201).json(order);
});

app.get('/api/orders/:orderId', async (req, res) => {
  const order = dbReady ? await Order.findOne({ orderId: req.params.orderId }).lean() : memoryOrders.find(item => item.orderId === req.params.orderId);
  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.json(order);
});

app.post('/api/reviews', async (req, res) => {
  const { productId, customerName, rating, comment } = req.body;
  if (!productId || !customerName || !rating || !comment) return res.status(400).json({ error: 'All review fields are required' });
  const review = { productId, customerName, rating: Number(rating), comment, createdAt: new Date() };
  if (dbReady) await Review.create(review); else memoryReviews.unshift({ ...review, _id: `review-${Date.now()}` });
  res.status(201).json(review);
});

connectDatabase().finally(() => app.listen(PORT, () => console.log(`Harbor & Pine is running at http://localhost:${PORT}`)));
