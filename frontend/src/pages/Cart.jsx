import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { TrashIcon } from '../components/Icons.jsx';
import { images } from '../data/images.js';

const Cart = () => {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    getSubtotal,
    getDeliveryFee,
    getTax,
    getGrandTotal,
    clearCart,
  } = useCart();

  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="container">
        <div className="empty-cart">
          <div className="cart-icon-emoji">🛒</div>
          <h2>Your Cart is Empty</h2>
          <p>Add items to your cart to get started</p>
          <Link to="/menu" className="btn btn-primary">
            Browse Menu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <h1>Shopping Cart</h1>

        <div className="cart-layout">
          <div className="cart-items">
            <table className="cart-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Subtotal</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item) => (
                  <tr key={item._id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <img src={item.image} alt={item.name} loading="lazy" onError={(e) => { e.target.src = images.fallback; }} />
                        {item.name}
                      </div>
                    </td>
                    <td>₹{item.price}</td>
                    <td>
                      <div className="quantity-control">
                        <button className="qty-btn" onClick={() => updateQuantity(item._id, item.quantity - 1)}>−</button>
                        <span>{item.quantity}</span>
                        <button className="qty-btn" onClick={() => updateQuantity(item._id, item.quantity + 1)}>+</button>
                      </div>
                    </td>
                    <td>₹{item.price * item.quantity}</td>
                    <td>
                      <button
                        className="remove-btn"
                        onClick={() => removeFromCart(item._id)}
                        title="Remove item"
                        aria-label="Remove item"
                      >
                        <TrashIcon size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="cart-actions-mobile">
              <button className="btn btn-outline" onClick={clearCart}>
                Clear Cart
              </button>
            </div>
          </div>

          <div className="cart-summary">
            <h3>Order Summary</h3>
            <table>
              <tbody>
                <tr>
                  <td className="summary-label">Subtotal</td>
                  <td className="summary-value">₹{getSubtotal()}</td>
                </tr>
                <tr>
                  <td className="summary-label">Delivery Fee</td>
                  <td className="summary-value">₹{getDeliveryFee()}</td>
                </tr>
                <tr>
                  <td className="summary-label">Tax (5%)</td>
                  <td className="summary-value">₹{getTax().toFixed(2)}</td>
                </tr>
                <tr>
                  <td className="summary-label grand-total">Grand Total</td>
                  <td className="summary-value grand-total">₹{getGrandTotal().toFixed(2)}</td>
                </tr>
              </tbody>
            </table>
            <button
              className="btn btn-primary btn-lg w-100"
              onClick={() => navigate('/checkout')}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
