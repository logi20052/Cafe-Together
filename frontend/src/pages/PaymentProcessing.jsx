import { useState, useEffect } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { createCheckoutSession, verifyCheckoutSession, updateOrderPayment } from '../api/api.js';
import { SpinnerIcon, CheckCircleIcon, XCircleIcon } from '../components/Icons.jsx';

const PaymentProcessing = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const { clearCart } = useCart();
  
  const [status, setStatus] = useState('processing'); // 'processing', 'success', 'failed', 'cancelled'
  const [error, setError] = useState('');
  const [orderDetails, setOrderDetails] = useState(null);

  const { orderData, orderId } = location.state || {};
  const sessionIdParam = searchParams.get('session_id');
  const orderIdParam = searchParams.get('order_id');
  const statusParam = searchParams.get('status');

  useEffect(() => {
    if (!user) {
      setError('Please log in to complete your payment');
      setStatus('failed');
      return;
    }

    const processStripeFlow = async () => {
      // Return flow from Stripe Checkout
      if (statusParam === 'cancel') {
        setStatus('cancelled');
        setError('Payment was cancelled on Stripe Checkout.');
        return;
      }

      if (sessionIdParam) {
        try {
          setStatus('processing');
          const res = await verifyCheckoutSession(sessionIdParam);
          if (res.paymentStatus === 'paid' || res.status === 'complete' || res.verified) {
            clearCart();
            setOrderDetails(res.order || { orderId: orderIdParam || res.orderId, totalAmount: res.totalAmount });
            
            // Navigate directly to OrderSuccess modal/page
            navigate('/order-success', {
              state: {
                order: res.order,
                orderId: res.order?.orderId || orderIdParam || res.orderId,
                totalAmount: res.order?.totalAmount || res.totalAmount,
                paymentMethod: 'Stripe',
                paymentStatus: 'Paid',
                orderStatus: 'Confirmed'
              }
            });
            return;
          } else {
            setStatus('failed');
            setError('Stripe payment verification pending or failed.');
          }
        } catch (err) {
          console.error('Session verification error:', err);
          // If session verification failed on backend, update payment status as failed safely
          if (orderIdParam) {
            try {
              await updateOrderPayment(orderIdParam, { paymentStatus: 'failed' });
            } catch (e) {
              // ignore secondary error
            }
          }
          setStatus('failed');
          setError(err.response?.data?.error || err.message || 'Could not verify Stripe payment status.');
        }
        return;
      }

      // Initial checkout creation flow from Payment page
      if (orderId) {
        try {
          setStatus('processing');
          const checkoutRes = await createCheckoutSession(orderId);
          if (checkoutRes.url) {
            // Redirect to Stripe Checkout page
            window.location.href = checkoutRes.url;
          } else {
            // Fallback for mock/test without live URL
            clearCart();
            setOrderDetails(orderData || { orderId, totalAmount: orderData?.totalAmount });
            navigate('/order-success', {
              state: {
                order: orderData,
                orderId: orderId,
                totalAmount: orderData?.totalAmount,
                paymentMethod: 'Stripe',
                paymentStatus: 'Paid',
                orderStatus: 'Confirmed'
              }
            });
          }
        } catch (err) {
          console.error('Stripe session creation error:', err);
          setStatus('failed');
          setError(err.response?.data?.error || err.message || 'Failed to initialize Stripe payment.');
        }
        return;
      }

      // If no valid parameters found
      if (!orderData && !sessionIdParam) {
        navigate('/cart');
      }
    };

    processStripeFlow();
  }, [user, orderId, orderData, sessionIdParam, statusParam, orderIdParam, navigate, clearCart]);

  const handleRetry = () => {
    if (orderData) {
      navigate('/payment', { state: { orderData } });
    } else {
      navigate('/cart');
    }
  };

  const handleBackToCart = () => {
    navigate('/cart');
  };

  return (
    <div className="payment-processing-page">
      <div className="container">
        <div className="processing-card">

          {status === 'processing' && (
            <>
              <div className="processing-spinner">
                <SpinnerIcon size={64} />
              </div>
              <h2>Connecting to Stripe Gateway...</h2>
              <p className="processing-text">Please wait while we prepare your secure Stripe Checkout session.</p>
              <p className="demo-notice">Stripe Test Mode Enabled</p>
            </>
          )}

          {status === 'cancelled' && (
            <>
              <div className="error-icon-wrapper" style={{ color: '#D97706' }}>
                <XCircleIcon size={64} />
              </div>
              <h2>Payment Cancelled</h2>
              <p className="error-text">You cancelled the payment on Stripe. No money was charged.</p>
              <div className="action-buttons" style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                <button className="btn btn-primary btn-lg" onClick={handleRetry}>
                  Try Payment Again
                </button>
                <button className="btn btn-outline btn-lg" onClick={handleBackToCart}>
                  Return to Cart
                </button>
              </div>
            </>
          )}

          {status === 'failed' && (
            <>
              <div className="error-icon-wrapper">
                <XCircleIcon size={64} />
              </div>
              <h2>Stripe Payment Failed</h2>
              <p className="error-text">{error || 'The Stripe test transaction could not be processed.'}</p>
              <div className="action-buttons" style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                <button className="btn btn-primary btn-lg" onClick={handleRetry}>
                  Retry Payment
                </button>
                <button className="btn btn-outline btn-lg" onClick={handleBackToCart}>
                  Return to Cart
                </button>
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
};

export default PaymentProcessing;