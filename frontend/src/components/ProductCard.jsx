
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { HeartIcon, StarIcon } from './Icons.jsx';
import { images } from '../data/images.js';

const ProductCard = ({ product }) => {
  const { toggleFavorite, isInFavorites, addToCart } = useCart();

  const [imageError, setImageError] = useState(false);

  const productId = product._id || product.id;
  const fav = isInFavorites(productId);

  const fallbackImage =
    images.fallback ||
    'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80';

  // Support different image field formats
  const originalImage =
    product.image ||
    product.images?.[0] ||
    product.imageUrl ||
    product.imageURL;

  const productImage =
    originalImage && !imageError
      ? originalImage
      : fallbackImage;

  return (
    <div className="product-card">
      <div className="card-img-container">

        <button
          type="button"
          className={`favorite-btn ${fav ? 'active' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleFavorite(product);
          }}
          aria-label={
            fav ? 'Remove from favorites' : 'Add to favorites'
          }
          title={
            fav ? 'Remove from favorites' : 'Add to favorites'
          }
        >
          <HeartIcon filled={fav} size={20} />
        </button>

        <Link
          to={`/product/${productId}`}
          className="card-link"
        >
          <img
            src={productImage}
            alt={product.name || 'Cafe Bliss product'}
            className="card-img"
            loading="lazy"
            onError={() => setImageError(true)}
          />
        </Link>

        <span className="category-badge">
          {product.category}
        </span>
      </div>

      <div className="card-body">
        <div className="card-header-row">
          <h3 className="card-title">
            {product.name}
          </h3>

          <div className="rating">
            <StarIcon />
            <span>{product.rating || '4.5'}</span>
          </div>
        </div>

        <p className="card-text">
          {product.description}
        </p>

        <div className="card-price">
          ₹{product.price}
        </div>

        <button
          type="button"
          className="btn btn-primary w-100"
          onClick={() => addToCart(product)}
          aria-label={`Add ${product.name} to cart`}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
