import { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { fetchOrderById } from '../api/api.js';
import { ShoppingBagIcon, HomeIcon } from '../components/Icons.jsx';

const OrderSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const orderIdFromState = location.state?.orderId;
  const totalAmountFromState = location.state?.totalAmount;

  useEffect(() => {
    const loadOrder = async () => {
      const orderId = orderIdFromState;
      if (!orderId) {
        setLoading(false);
        return;
      }

      try {
        const data = await fetchOrderById(orderId);
        setOrder(data);
      } catch (err) {
        setOrder({
          orderId: orderIdFromState,
          totalAmount: totalAmountFromState,
          paymentMethod: 'stripe',
          paymentStatus: 'paid',
          orderStatus: 'Confirmed',
          createdAt: new Date().toISOString(),
        });
      } finally {
        setLoading(false);
      }
    };

    loadOrder();
  }, [orderIdFromState, totalAmountFromState]);

  const displayOrder = order || {
    orderId: orderIdFromState || 'N/A',
    totalAmount: totalAmountFromState || 0,
    paymentMethod: 'stripe',
    paymentStatus: 'paid',
    orderStatus: 'Confirmed',
    fullName: user?.name || 'Customer',
  };

  const formattedAmount = (displayOrder.totalAmount || totalAmountFromState || 0).toFixed(2);

  return (
    <div className="stripe-success-overlay">
      <div className="stripe-success-modal">

        {/* Animated Green Checkmark */}
        <div className="stripe-checkmark-wrapper">
          <div className="stripe-checkmark-circle">
            <svg className="stripe-checkmark-svg" viewBox="0 0 52 52">
              <circle className="stripe-checkmark-path-circle" cx="26" cy="26" r="25" fill="none" />
              <path className="stripe-checkmark-path-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
            </svg>
          </div>
        </div>

        {/* Heading */}
        <h1 className="stripe-success-heading">Payment Successful!</h1>
        <p className="stripe-success-subheading">Your order has been confirmed and is being processed.</p>

        {/* Payment Summary Box */}
        <div className="stripe-success-details-card">
          <div className="stripe-detail-row">
            <span className="stripe-detail-label">Order ID</span>
            <span className="stripe-detail-value order-id">{displayOrder.orderId}</span>
          </div>

          <div className="stripe-detail-row">
            <span className="stripe-detail-label">Paid Amount</span>
            <span className="stripe-detail-value paid-amount">₹{formattedAmount}</span>
          </div>

          <div className="stripe-detail-row">
            <span className="stripe-detail-label">Payment Method</span>
            <span className="stripe-detail-value">
              <span className="stripe-method-tag">Stripe</span>
            </span>
          </div>

          <div className="stripe-detail-row">
            <span className="stripe-detail-label">Payment Status</span>
            <span className="stripe-detail-value">
              <span className="stripe-status-tag paid">Paid</span>
            </span>
          </div>

          <div className="stripe-detail-row">
            <span className="stripe-detail-label">Order Status</span>
            <span className="stripe-detail-value">
              <span className="stripe-status-tag confirmed">Confirmed</span>
            </span>
          </div>
        </div>

        {/* Buttons */}
        <div className="stripe-success-actions">
          <Link to="/menu" className="stripe-btn stripe-btn-primary">
            <HomeIcon size={18} /> Continue Shopping
          </Link>
          <Link to="/my-orders" className="stripe-btn stripe-btn-secondary">
            <ShoppingBagIcon size={18} /> View My Orders
          </Link>
        </div>

      </div>
    </div>
  );
};

export default OrderSuccess;