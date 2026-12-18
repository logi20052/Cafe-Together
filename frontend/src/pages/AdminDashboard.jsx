import { useState, useEffect } from 'react';
import {
  fetchProducts,
  fetchOrderById,
  fetchMyOrders,
  placeOrder,
  createCheckoutSession,
  verifyCheckoutSession,
  updateOrderPayment,
  submitContact,
} from '../api/api';
import api from '../api/api';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    description: '',
    price: '',
    image: '',
    rating: '',
    available: true,
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [productsRes, ordersRes, usersRes] = await Promise.all([
        fetchProducts(),
        api.get('/orders/all'),
        api.get('/users'),
      ]);
      setProducts(productsRes);
      setOrders(ordersRes.data);
      setUsers(usersRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editingProduct) {
        await api.put(`/products/${editingProduct._id}`, formData);
      } else {
        await api.post('/products', formData);
      }
      setEditingProduct(null);
      setFormData({
        name: '',
        category: '',
        description: '',
        price: '',
        image: '',
        rating: '',
        available: true,
      });
      fetchData();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      category: product.category,
      description: product.description,
      price: product.price,
      image: product.image,
      rating: product.rating,
      available: product.available,
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await api.delete(`/products/${id}`);
        fetchData();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleStatusChange = async (orderId, status) => {
    try {
      await api.put(`/orders/${orderId}/status`, { status });
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);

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

  return (
    <div className="admin-dashboard">
      <div className="container">
        <h1 style={{ marginBottom: '2rem' }}>Admin Dashboard</h1>

        <div className="dashboard-cards">
          <div className="dashboard-card">
            <h3>Total Products</h3>
            <p className="dashboard-value">{products.length}</p>
          </div>
          <div className="dashboard-card">
            <h3>Total Orders</h3>
            <p className="dashboard-value">{orders.length}</p>
          </div>
          <div className="dashboard-card">
            <h3>Total Customers</h3>
            <p className="dashboard-value">{users.length}</p>
          </div>
          <div className="dashboard-card">
            <h3>Total Revenue</h3>
            <p className="dashboard-value">₹{totalRevenue}</p>
          </div>
        </div>

        <div className="admin-tabs">
          <button
            className={`tab-btn ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            Products
          </button>
          <button
            className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            Orders
          </button>
          <button
            className={`tab-btn ${activeTab === 'customers' ? 'active' : ''}`}
            onClick={() => setActiveTab('customers')}
          >
            Customers
          </button>
        </div>

        {activeTab === 'products' && (
          <div>
            <div className="product-form-container">
              <h2>{editingProduct ? 'Edit Product' : 'Add Product'}</h2>
              <form onSubmit={handleSubmit} className="product-form">
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="admin-product-name">Name</label>
                    <input id="admin-product-name" type="text" name="name" className="form-control" value={formData.name} onChange={handleInputChange} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="admin-product-category">Category</label>
                    <select id="admin-product-category" name="category" className="form-control" value={formData.category} onChange={handleInputChange} required>
                      <option value="">Select Category</option>
                      <option value="Coffee">Coffee</option>
                      <option value="Snacks">Snacks</option>
                      <option value="Desserts">Desserts</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="admin-product-description">Description</label>
                  <textarea id="admin-product-description" name="description" className="form-control" rows="3" value={formData.description} onChange={handleInputChange} required />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="admin-product-price">Price</label>
                    <input id="admin-product-price" type="number" name="price" className="form-control" value={formData.price} onChange={handleInputChange} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="admin-product-rating">Rating</label>
                    <input id="admin-product-rating" type="number" name="rating" className="form-control" value={formData.rating} onChange={handleInputChange} step="0.1" min="0" max="5" required />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="admin-product-image">Image URL</label>
                  <input id="admin-product-image" type="url" name="image" className="form-control" value={formData.image} onChange={handleInputChange} required />
                </div>
                <div className="form-group">
                  <label className="form-check">
                    <input id="admin-product-available" type="checkbox" name="available" checked={formData.available} onChange={handleInputChange} />
                    <span> Available</span>
                  </label>
                </div>
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {editingProduct ? 'Update Product' : 'Add Product'}
                </button>
                {editingProduct && (
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => {
                      setEditingProduct(null);
                      setFormData({
                        name: '',
                        category: '',
                        description: '',
                        price: '',
                        image: '',
                        rating: '',
                        available: true,
                      });
                    }}
                  >
                    Cancel
                  </button>
                )}
              </form>
            </div>

            <div className="table-container">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Rating</th>
                    <th>Available</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product._id}>
                      <td>{product.name}</td>
                      <td>{product.category}</td>
                      <td>₹{product.price}</td>
                      <td>{product.rating}</td>
                      <td>{product.available ? 'Yes' : 'No'}</td>
                      <td>
                        <button className="btn btn-outline btn-sm" onClick={() => handleEdit(product)}>Edit</button>
                        <button className="btn btn-outline btn-sm" onClick={() => handleDelete(product._id)} style={{ marginLeft: '0.5rem', color: 'red' }}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Total</th>
                  <th>Payment</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td>{order.orderId}</td>
                    <td>{order.user?.name || order.user}</td>
                    <td>₹{order.totalAmount}</td>
                    <td>{order.paymentMethod === 'cod' ? 'Cash on Delivery' : order.paymentMethod}</td>
                    <td>
                      <select
                        className="status-select"
                        value={order.orderStatus}
                        onChange={(e) => handleStatusChange(order._id, e.target.value)}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Preparing">Preparing</option>
                        <option value="Ready">Ready</option>
                        <option value="Out for Delivery">Out for Delivery</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td>
                      <button className="btn btn-outline btn-sm">View</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'customers' && (
          <div className="table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Role</th>
                  <th>Joined</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.phone}</td>
                    <td>{user.role}</td>
                    <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;