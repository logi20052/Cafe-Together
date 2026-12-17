const express = require('express');
const {
  createOrder,
  createCheckoutSession,
  verifyCheckoutSession,
  updateOrderPayment,
  getMyOrders,
  getOrder,
  getAllOrders,
  updateOrderStatus,
} = require('../controllers/orderController');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/')
  .post(authMiddleware, createOrder);

router.route('/create-checkout-session')
  .post(authMiddleware, createCheckoutSession);

router.route('/verify-checkout-session')
  .post(authMiddleware, verifyCheckoutSession);

router.route('/my-orders')
  .get(authMiddleware, getMyOrders);

router.route('/all')
  .get(authMiddleware, adminMiddleware, getAllOrders);

router.route('/:id')
  .get(authMiddleware, getOrder);

router.route('/:id/status')
  .put(authMiddleware, adminMiddleware, updateOrderStatus);

router.route('/:id/payment')
  .put(authMiddleware, updateOrderPayment);

module.exports = router;