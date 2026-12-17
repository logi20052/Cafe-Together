import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { fetchMyOrders } from '../api/api.js';
import { StarIcon } from '../components/Icons.jsx';
import { images } from '../data/images.js';

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await fetchMyOrders();
        setOrders(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const getStatusColor = (status) => {
    const statusMap = {
      Pending: 'status-pending',
      Confirmed: 'status-confirmed',
      Preparing: 'status-preparing',
      Ready: 'status-ready',
      'Out for Delivery': 'status-delivery',
      Delivered: 'status-delivered',
      Cancelled: 'status-cancelled',
    };
    return statusMap[status] || 'status-pending';
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">
          <p>Loading orders...</p>
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="container">
        <div className="empty-cart">
          <div className="cart-icon-emoji">📦</div>
          <h2>No Orders Yet</h2>
          <p>You haven't placed any orders yet.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="my-orders-page">
      <div className="container">
        <h1>My Orders</h1>

        <div className="orders-list">
          {orders.map((order) => (
            <div key={order._id} className="order-card">
              <div className="order-header">
                <div>
                  <h3>Order #{order.orderId}</h3>
                  <p className="order-date">
                    {new Date(order.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
                <span className={`order-status ${getStatusColor(order.orderStatus)}`}>
                  {order.orderStatus}
                </span>
              </div>

              <div className="order-items">
                {order.items.map((item, index) => (
                  <div key={index} className="order-item">
                    <img src={item.image || '/logo.svg'} alt={item.name} loading="lazy" onError={(e) => { e.target.src = images.fallback; }} />
                    <div className="item-info">
                      <h4>{item.name}</h4>
                      <p>Qty: {item.quantity}</p>
                      <p>₹{item.price} x {item.quantity} = ₹{item.price * item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="order-details">
                <div className="detail-row">
                  <span>Total Amount:</span>
                  <strong>₹{order.totalAmount}</strong>
                </div>
                <div className="detail-row">
                  <span>Payment Method:</span>
                  <strong>{order.paymentMethod === 'cod' ? 'Cash on Delivery' : order.paymentMethod}</strong>
                </div>
                <div className="detail-row">
                  <span>Delivery Address:</span>
                  <strong>{order.deliveryAddress}, {order.city}, {order.state} - {order.pincode}</strong>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyOrders;
