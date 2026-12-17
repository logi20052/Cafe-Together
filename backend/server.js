const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./db');

dotenv.config();

if (!process.env.MONGO_URI) {
  console.warn('WARNING: MONGO_URI is not set. Please check your .env file.');
}
if (!process.env.JWT_SECRET) {
  console.warn('WARNING: JWT_SECRET is not set. Please check your .env file.');
}

const app = express();

app.use(cors());

// Stripe Webhook Endpoint (requires raw body for signature verification)
app.post('/api/stripe/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
  const Order = require('./models/Order');

  try {
    if (process.env.STRIPE_WEBHOOK_SECRET) {
      event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
    } else {
      event = JSON.parse(req.body.toString());
    }
  } catch (err) {
    console.error('Webhook Error:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const orderId = session.client_reference_id || session.metadata?.orderId;
    if (orderId) {
      try {
        await Order.findOneAndUpdate(
          { orderId },
          { paymentStatus: 'paid', paymentMethod: 'stripe' }
        );
      } catch (err) {
        console.error('Failed to update order status from webhook:', err);
      }
    }
  } else if (event.type === 'checkout.session.async_payment_failed') {
    const session = event.data.object;
    const orderId = session.client_reference_id || session.metadata?.orderId;
    if (orderId) {
      try {
        await Order.findOneAndUpdate(
          { orderId },
          { paymentStatus: 'failed' }
        );
      } catch (err) {
        console.error('Failed to update order status from webhook:', err);
      }
    }
  }

  res.json({ received: true });
});

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Cafe Bliss API is running...');
});

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/contact', require('./routes/contactRoutes'));

app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({ message: err.message });
});

const PORT = process.env.PORT || 5000;

if (require.main === module) {
  connectDB();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;
