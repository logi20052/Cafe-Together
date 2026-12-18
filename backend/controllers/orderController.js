const Order = require('../models/Order');

// Initialize Stripe only when secret key is available (allows server to start without it for non-payment routes)
let stripe = null;
if (process.env.STRIPE_SECRET_KEY) {
  stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
}

const generateOrderId = () => {
  return 'ORD' + Date.now() + Math.floor(Math.random() * 1000);
};

const createOrder = async (req, res, next) => {
  const { 
    items, 
    subtotal, 
    deliveryFee, 
    tax, 
    totalAmount, 
    deliveryAddress, 
    city, 
    state, 
    pincode, 
    phone, 
    email,
    fullName,
    deliveryInstructions,
    paymentMethod 
  } = req.body;

  try {
    // Check for duplicate order (same user, same items, same time window)
    const recentOrder = await Order.findOne({
      user: req.user._id,
      totalAmount: totalAmount,
      createdAt: { $gte: new Date(Date.now() - 60000) }, // Within last minute
    }).sort({ createdAt: -1 });

    if (recentOrder) {
      return res.status(200).json({
        message: 'Order already placed',
        orderId: recentOrder.orderId,
        totalAmount: recentOrder.totalAmount,
      });
    }

    const order = await Order.create({
      user: req.user._id,
      orderId: generateOrderId(),
      items,
      subtotal,
      deliveryFee,
      tax,
      totalAmount,
      deliveryAddress,
      city,
      state,
      pincode,
      phone,
      email,
      fullName,
      deliveryInstructions,
      paymentMethod,
      paymentStatus: paymentMethod === 'cod' ? 'pending' : 'pending',
    });

    res.status(201).json({
      message: 'Order placed successfully',
      orderId: order.orderId,
      totalAmount: order.totalAmount,
    });
  } catch (error) {
    next(error);
  }
};

const updateOrderPayment = async (req, res, next) => {
  const { paymentStatus, paymentMethod } = req.body;
  
  try {
    const order = await Order.findOne({ _id: req.params.id, user: req.user._id });
    if (!order) {
      const error = new Error('Order not found');
      error.statusCode = 404;
      return next(error);
    }

    const isOwner = true;
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isAdmin) {
      const error = new Error('Not authorized to update this order');
      error.statusCode = 403;
      return next(error);
    }

    if (paymentStatus) order.paymentStatus = paymentStatus;
    if (paymentMethod) order.paymentMethod = paymentMethod;
    
    await order.save();

    res.json(order);
  } catch (error) {
    next(error);
  }
};

const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate('items.product')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

const getOrder = async (req, res, next) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, user: req.user._id })
      .populate('user', 'name email')
      .populate('items.product');

    if (!order) {
      const error = new Error('Order not found');
      error.statusCode = 404;
      return next(error);
    }

    const isAdmin = req.user.role === 'admin';

    if (!isAdmin) {
      // Already filtered by user, so this is the owner
    }

    res.json(order);
  } catch (error) {
    next(error);
  }
};

const getAllOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({})
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

const updateOrderStatus = async (req, res, next) => {
  try {
    // Admin-only route (protected by adminMiddleware), but add ownership check for defense in depth
    const query = { _id: req.params.id };
    if (req.user.role !== 'admin') {
      query.user = req.user._id;
    }
    const order = await Order.findOne(query);
    if (!order) {
      const error = new Error('Order not found');
      error.statusCode = 404;
      return next(error);
    }

    order.orderStatus = req.body.status || order.orderStatus;
    await order.save();

    res.json(order);
  } catch (error) {
    next(error);
  }
};

// Create a Stripe Checkout Session for an order
const createCheckoutSession = async (req, res, next) => {
  const { orderId } = req.body;
  try {
    const order = await Order.findOne({ orderId, user: req.user._id }).populate('items.product');
    if (!order) {
      const error = new Error('Order not found');
      error.statusCode = 404;
      return next(error);
    }

    if (order.paymentStatus === 'paid') {
      return res.status(400).json({ error: 'Order is already paid' });
    }

    if (!process.env.STRIPE_SECRET_KEY) {
      const error = new Error('Stripe is not configured. Add STRIPE_SECRET_KEY to server backend .env');
      error.statusCode = 500;
      return next(error);
    }

    // Build trusted line items calculated from backend order data
    const line_items = order.items.map((item) => {
      const itemPrice = item.price || (item.product ? item.product.price : 0);
      return {
        price_data: {
          currency: 'usd',
          product_data: {
            name: item.name || (item.product ? item.product.name : 'Cafe Item'),
          },
          unit_amount: Math.round(itemPrice * 100), // convert to cents
        },
        quantity: item.quantity,
      };
    });

    // Add tax & delivery as line items if present
    if (order.deliveryFee && order.deliveryFee > 0) {
      line_items.push({
        price_data: {
          currency: 'usd',
          product_data: {
            name: 'Delivery Fee',
          },
          unit_amount: Math.round(order.deliveryFee * 100),
        },
        quantity: 1,
      });
    }

    if (order.tax && order.tax > 0) {
      line_items.push({
        price_data: {
          currency: 'usd',
          product_data: {
            name: 'Tax & Service',
          },
          unit_amount: Math.round(order.tax * 100),
        },
        quantity: 1,
      });
    }

    if (!stripe) {
      const error = new Error('Stripe is not configured. Set STRIPE_SECRET_KEY environment variable.');
      error.statusCode = 500;
      return next(error);
    }

    const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      line_items,
      client_reference_id: order._id.toString(),
      metadata: {
        orderId: order.orderId,
        userId: req.user._id.toString(),
      },
      customer_email: order.email || req.user.email,
      success_url: `${clientUrl}/payment-processing?session_id={CHECKOUT_SESSION_ID}&order_id=${order.orderId}&status=success`,
      cancel_url: `${clientUrl}/payment-processing?order_id=${order.orderId}&status=cancel`,
    });

    // Store stripe session ID on order
    order.stripeSessionId = session.id;
    order.paymentMethod = 'stripe';
    await order.save();

    res.json({ id: session.id, url: session.url });
  } catch (error) {
    next(error);
  }
};

// Verify payment status securely using Stripe Checkout Session retrieve
const verifyCheckoutSession = async (req, res, next) => {
  const { sessionId } = req.body;
  try {
    if (!sessionId) {
      return res.status(400).json({ error: 'Session ID is required' });
    }

    if (!stripe) {
      const error = new Error('Stripe is not configured. Set STRIPE_SECRET_KEY environment variable.');
      error.statusCode = 500;
      return next(error);
    }

    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (!session) {
      return res.status(404).json({ error: 'Stripe session not found' });
    }

    const orderId = session.metadata ? session.metadata.orderId : null;
    let order;

    if (session.client_reference_id) {
      order = await Order.findById(session.client_reference_id);
    } else if (orderId) {
      order = await Order.findOne({ orderId });
    }

    if (!order) {
      return res.status(404).json({ error: 'Associated order not found' });
    }

    // Check payment status from Stripe session
    if (session.payment_status === 'paid') {
      order.paymentStatus = 'paid';
      order.paymentMethod = 'stripe';
      order.orderStatus = 'confirmed';
      await order.save();

      return res.json({
        success: true,
        paymentStatus: 'paid',
        orderStatus: 'confirmed',
        amount: order.totalAmount,
        orderId: order.orderId,
        orderDbId: order._id,
      });
    } else {
      order.paymentStatus = 'failed';
      await order.save();

      return res.json({
        success: false,
        paymentStatus: 'failed',
        orderStatus: order.orderStatus,
        amount: order.totalAmount,
        orderId: order.orderId,
      });
    }
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createOrder,
  createCheckoutSession,
  verifyCheckoutSession,
  updateOrderPayment,
  getMyOrders,
  getOrder,
  getAllOrders,
  updateOrderStatus,
};