import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { images } from '../data/images.js';
import { ArrowRightIcon } from '../components/Icons.jsx';

const Checkout = () => {
  const [address, setAddress] = useState({
    fullName: '',
    phone: '',
    email: '',
    houseFlat: '',
    street: '',
    city: '',
    state: ' TAMIL NADU',
    pincode: '',
    deliveryInstructions: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const { cartItems, getSubtotal, getDeliveryFee, getTax, getGrandTotal } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      setAddress((prev) => ({
        ...prev,
        fullName: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
      }));
    }
  }, [user]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setAddress((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!address.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!address.phone.trim()) newErrors.phone = 'Phone number is required';
    else if (!/^\d{10}$/.test(address.phone.replace(/\D/g, ''))) newErrors.phone = 'Enter a valid 10-digit phone number';
    if (!address.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address.email)) newErrors.email = 'Enter a valid email';
    if (!address.houseFlat.trim()) newErrors.houseFlat = 'House/Flat number is required';
    if (!address.street.trim()) newErrors.street = 'Street address is required';
    if (!address.city.trim()) newErrors.city = 'City is required';
    if (!address.state.trim()) newErrors.state = 'State is required';
    if (!address.pincode.trim()) newErrors.pincode = 'PIN code is required';
    else if (!/^\d{6}$/.test(address.pincode)) newErrors.pincode = 'Enter a valid 6-digit PIN code';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleContinue = (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return;
    
    if (!validateForm()) return;

    const fullAddress = `${address.houseFlat}, ${address.street}, ${address.city}, ${address.state} - ${address.pincode}`;
    
    const orderData = {
      items: cartItems.map((item) => ({
        product: item._id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
      })),
      subtotal: getSubtotal(),
      deliveryFee: getDeliveryFee(),
      tax: getTax(),
      totalAmount: getGrandTotal(),
      deliveryAddress: fullAddress,
      city: address.city,
      state: address.state,
      pincode: address.pincode,
      phone: address.phone,
      email: address.email,
      fullName: address.fullName,
      deliveryInstructions: address.deliveryInstructions,
    };

    navigate('/payment', { state: { orderData } });
  };

  if (cartItems.length === 0) {
    return (
      <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
        <h2>Your Cart is Empty</h2>
        <button className="btn btn-primary" onClick={() => navigate('/menu')}>
          Browse Menu
        </button>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <h1 style={{ marginBottom: '2rem' }}>Checkout</h1>

        <div className="checkout-layout">
          <form onSubmit={handleContinue}>
            <div className="checkout-form">
              <h2>Delivery Information</h2>
              
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="checkout-fullName">Full Name <span className="required">*</span></label>
                  <input
                    id="checkout-fullName"
                    type="text"
                    name="fullName"
                    className={`form-control ${errors.fullName ? 'error' : ''}`}
                    value={address.fullName}
                    onChange={handleInputChange}
                    required
                  />
                  {errors.fullName && <span className="error-text">{errors.fullName}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="checkout-phone">Phone Number <span className="required">*</span></label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    name="phone"
                    className={`form-control ${errors.phone ? 'error' : ''}`}
                    value={address.phone}
                    onChange={handleInputChange}
                    placeholder="10-digit number"
                    required
                  />
                  {errors.phone && <span className="error-text">{errors.phone}</span>}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="checkout-email">Email Address <span className="required">*</span></label>
                <input
                  id="checkout-email"
                  type="email"
                  name="email"
                  className={`form-control ${errors.email ? 'error' : ''}`}
                  value={address.email}
                  onChange={handleInputChange}
                  required
                />
                {errors.email && <span className="error-text">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="checkout-houseFlat">House/Flat Number <span className="required">*</span></label>
                <input
                  id="checkout-houseFlat"
                  type="text"
                  name="houseFlat"
                  className={`form-control ${errors.houseFlat ? 'error' : ''}`}
                  value={address.houseFlat}
                  onChange={handleInputChange}
                  placeholder="e.g., A-102, Flat 3B, House No. 45"
                  required
                />
                {errors.houseFlat && <span className="error-text">{errors.houseFlat}</span>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="checkout-street">Street Address <span className="required">*</span></label>
                <textarea
                  id="checkout-street"
                  name="street"
                  className={`form-control ${errors.street ? 'error' : ''}`}
                  rows="3"
                  value={address.street}
                  onChange={handleInputChange}
                  placeholder="e.g., MG Road, Near Metro Station, Sector 12"
                  required
                />
                {errors.street && <span className="error-text">{errors.street}</span>}
              </div>
              
              <div className="form-group">
                  <label className="form-label" htmlFor="checkout-city">
                    City <span className="required">*</span>
                  </label>

                  <select
                    id="checkout-city"
                    name="city"
                    className={`form-control ${errors.city ? 'error' : ''}`}
                    value={address.city}
                    onChange={handleInputChange}
                    required>
                    <option value="">Select your area</option>
                    <option value="ANNA NAGAR">ANNA NAGAR</option>
                    <option value="T NAGAR">T.NAGAR</option>
                    <option value="PORUR">PORUR</option>
                    <option value="GUINDY">GUINDY</option>
                    <option value="IYYAPPANTHANGAL">IYYAPPANTHANGAL</option>
                  </select>

                  {errors.city && (
                    <span className="error-text">{errors.city}</span>
                  )}
                </div>
              
               <div className="form-group">
                <label className="form-label" htmlFor="checkout-state">
                  State <span className="required">*</span>
                </label>

                <input
                  id="checkout-state"
                  type="text"
                  name="state"
                  className="form-control"
                  value="Tamil Nadu"
                  readOnly
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="checkout-pincode">PIN Code <span className="required">*</span></label>
                <input
                  id="checkout-pincode"
                  type="text"
                  name="pincode"
                  className={`form-control ${errors.pincode ? 'error' : ''}`}
                  value={address.pincode}
                  onChange={handleInputChange}
                  placeholder="6-digit PIN code"
                  maxLength={6}
                  required
                />
                {errors.pincode && <span className="error-text">{errors.pincode}</span>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="checkout-deliveryInstructions">Delivery Instructions (Optional)</label>
                <textarea
                  id="checkout-deliveryInstructions"
                  name="deliveryInstructions"
                  className="form-control"
                  rows="2"
                  value={address.deliveryInstructions}
                  onChange={handleInputChange}
                  placeholder="e.g., Call before delivery, Leave at security gate, Ring doorbell twice"
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-lg w-100"
                disabled={loading}
                style={{ marginTop: '1.5rem' }}
              >
                <span>{loading ? 'Processing...' : 'Continue to Payment'}</span>
                <ArrowRightIcon size={18} style={{ marginLeft: '0.5rem', display: 'inline-block' }} />
              </button>
            </div>

            <div className="order-summary">
              <h2>Order Summary</h2>
              <div className="summary-items">
                {cartItems.map((item) => (
                  <div key={item._id} className="summary-item">
                    <img src={item.image} alt={item.name} loading="lazy" onError={(e) => { e.target.src = images.fallback; }} />
                    <div>
                      <h4>{item.name}</h4>
                      <p>Qty: {item.quantity}</p>
                    </div>
                    <span>₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <table className="summary-table">
                <tbody>
                  <tr>
                    <td>Subtotal</td>
                    <td>₹{getSubtotal()}</td>
                  </tr>
                  <tr>
                    <td>Delivery Fee</td>
                    <td>₹{getDeliveryFee()}</td>
                  </tr>
                  <tr>
                    <td>Tax (5%)</td>
                    <td>₹{getTax().toFixed(2)}</td>
                  </tr>
                  <tr className="grand-total">
                    <td>Grand Total</td>
                    <td>₹{getGrandTotal().toFixed(2)}</td>
                  </tr>
                </tbody>
              </table>

              <p className="secure-note">
                <span className="lock-icon">🔒</span>
                Secure checkout. You'll choose payment method on the next step.
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Checkout;