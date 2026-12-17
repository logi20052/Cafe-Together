import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { placeOrder, createCheckoutSession } from '../api/api.js';
import { images } from '../data/images.js';

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    cartItems,
    getSubtotal,
    getDeliveryFee,
    getTax,
    getGrandTotal,
  } = useCart();

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const orderData = location.state?.orderData;
  const grandTotal = getGrandTotal();

  useEffect(() => {
    if (!orderData || cartItems.length === 0) {
      navigate('/cart');
    }
  }, [orderData, cartItems.length, navigate]);

  if (!orderData || cartItems.length === 0) {
    return null;
  }

  const handleStripeCheckout = async () => {
    setLoading(true);
    setErrorMessage('');

    try {
      const fullOrderData = {
        ...orderData,
        paymentMethod: 'stripe',
        paymentStatus: 'pending',
      };
      
      const response = await placeOrder(fullOrderData);
      const createdOrder = response.order || response;
      const orderId = createdOrder.orderId || createdOrder._id;

      navigate('/payment-processing', {
        state: {
          orderData: createdOrder,
          orderId: orderId,
          paymentMethod: 'stripe',
        },
      });
    } catch (err) {
      console.error('Checkout error:', err);
      setErrorMessage(
        err.response?.data?.message || err.message || 'Failed to initiate checkout. Please try again.'
      );
      setLoading(false);
    }
  };

  return (
    <div className="stripe-payment-page">
      <div className="stripe-payment-container">

        <div className="stripe-payment-header">
          <h1>Stripe Checkout</h1>
          <p>Securely complete your payment using Stripe Test Mode</p>
        </div>

        <div className="stripe-payment-card">

          <div className="stripe-payment-main">
            <div className="stripe-badge-header">
              <span className="stripe-test-badge">STRIPE TEST MODE</span>
              <h2>Pay with Stripe</h2>
            </div>
            
            <p className="stripe-section-description">
              Fast, secure and encrypted payment powered by Stripe Test Gateway.
            </p>

            <div className="stripe-method-card">
              <div className="stripe-card-header">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="32" height="32" rx="6" fill="#635BFF"/>
                  <path d="M14.28 12.38C14.28 11.66 14.82 11.2 15.82 11.2C17.18 11.2 18.9 11.78 19.98 12.44V8.7C18.8 8.16 17.26 7.8 15.68 7.8C11.58 7.8 8.84 9.94 8.84 13.9C8.84 19.82 16.94 18.9 16.94 21.64C16.94 22.56 16.02 22.98 14.88 22.98C13.3 22.98 11.26 22.24 9.92 21.46V25.26C11.36 25.96 13.2 26.3 14.92 26.3C19.26 26.3 22.44 24.16 22.44 20.08C22.42 13.8 14.28 14.92 14.28 12.38Z" fill="white"/>
                </svg>
                <div>
                  <strong>Official Stripe Payment Gateway</strong>
                  <p>All major test cards supported</p>
                </div>
              </div>

              <div className="stripe-test-card-info">
                <span><strong>Test Mode Credentials:</strong> Use test card <code className="stripe-code">4242 4242 4242 4242</code> with any future date & 3-digit CVC.</span>
              </div>
            </div>

            {errorMessage && (
              <div className="stripe-error-box">
                {errorMessage}
              </div>
            )}

            <div className="stripe-demo-notice">
              <p>
                Test mode checkout only. No real charges or actual transactions will be performed.
              </p>
            </div>
          </div>

          <div className="stripe-payment-summary">
            <h2>Order Summary</h2>

            <div className="stripe-summary-items">
              {cartItems.map((item) => (
                <div className="stripe-summary-item" key={item._id || item.id}>
                  <img
                    src={item.image}
                    alt={item.name}
                    onError={(e) => {
                      e.currentTarget.src = images.fallback;
                    }}
                  />

                  <div className="stripe-item-details">
                    <h4>{item.name}</h4>
                    <p>Quantity: {item.quantity}</p>
                  </div>

                  <strong>
                    ₹{(item.price * item.quantity).toFixed(2)}
                  </strong>
                </div>
              ))}
            </div>

            <div className="stripe-price-details">
              <div>
                <span>Subtotal</span>
                <span>₹{getSubtotal().toFixed(2)}</span>
              </div>

              <div>
                <span>Delivery Fee</span>
                <span>₹{getDeliveryFee().toFixed(2)}</span>
              </div>

              <div>
                <span>Tax (5%)</span>
                <span>₹{getTax().toFixed(2)}</span>
              </div>
            </div>

            <div className="stripe-total">
              <strong>Final Payable Amount</strong>
              <strong>₹{grandTotal.toFixed(2)}</strong>
            </div>

            <button
              className="stripe-confirm-button"
              onClick={handleStripeCheckout}
              disabled={loading}
            >
              {loading ? (
                <span className="stripe-btn-spinner-wrap">
                  <span className="stripe-btn-spinner"></span>
                  Processing with Stripe...
                </span>
              ) : (
                `Pay ₹${grandTotal.toFixed(2)} with Stripe`
              )}
            </button>

            <p className="stripe-secure-text">
              Encrypted & Verified via Stripe Test Mode
            </p>
          </div>

        </div>

        <p className="stripe-footer">
          Thank you for shopping with Cafe Together!
        </p>

      </div>
    </div>
  );
};

export default Payment;