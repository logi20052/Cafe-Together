import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { fetchProductById } from '../api/api.js';
import { StarIcon, HeartIcon } from '../components/Icons.jsx';
import { images } from '../data/images.js';

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart, toggleFavorite, isInFavorites } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const isFav = isInFavorites(id);

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    setLoading(true);
    const data = await fetchProductById(id);
    setProduct(data);
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
        <p>Loading product...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
        <h2>Product not found</h2>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    window.location.href = '/checkout';
  };

  const decrement = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const increment = () => {
    setQuantity(quantity + 1);
  };

  return (
    <div className="product-details-page">
      <div className="container">
        <div className="product-details">
          <div className="product-details-img-container">
            <img
              src={product.image}
              alt={product.name}
              className="product-details-img"
              loading="eager"
              onError={(e) => { e.target.src = images.fallback; }}
            />
          </div>

          <div className="product-details-info">
            <h1>{product.name}</h1>
            <div className="rating">
              <StarIcon />
              <span>{product.rating}</span>
            </div>
            <div className="card-price">₹{product.price}</div>
            <p className="category">Category: {product.category}</p>
            <p className="description">{product.description}</p>
            <p className={`availability ${product.available ? 'in-stock' : 'out-stock'}`}>
              {product.available ? 'In Stock' : 'Out of Stock'}
            </p>

            <div className="quantity-selector">
              <label htmlFor="quantity" className="visually-hidden">
                Quantity
              </label>
              <button className="qty-btn" onClick={decrement} aria-label="Decrease quantity">−</button>
              <input id="quantity" type="number" value={quantity} min="1" max="10" readOnly />
              <button className="qty-btn" onClick={increment} aria-label="Increase quantity">+</button>
            </div>

            <div className="product-actions">
              <button
                className="btn btn-primary btn-lg"
                onClick={handleAddToCart}
              >
                Add to Cart
              </button>
              <button
                className="btn btn-outline btn-lg"
                onClick={handleBuyNow}
              >
                Buy Now
              </button>
              <button
                className="btn btn-outline"
                onClick={() => toggleFavorite(product)}
              >
                <HeartIcon filled={isFav} size={20} />
                {isFav ? 'Remove from Favorites' : 'Add to Favorites'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
