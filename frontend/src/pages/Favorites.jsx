
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { StarIcon, TrashIcon } from '../components/Icons.jsx';
import { images } from '../data/images.js';

const Favorites = () => {
  const {
    favorites,
    removeFromFavorites,
    addToCart,
  } = useCart();

  if (favorites.length === 0) {
    return (
      <div className="container">
        <div className="empty-cart">
          <div className="cart-icon-emoji">❤️</div>
          <h2>No Favorites Yet</h2>
          <p>You haven't added any products to your favorites.</p>
          <Link to="/menu" className="btn btn-primary">
            Browse Menu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="favorites-page">
      <div className="favorites-container">
        <div className="favorites-heading">
        <center>  <h1>My Favorites</h1>
          <p>Your favourite Cafe Together treats</p></center> 
        </div>
<br />
        <div className="favorites-grid">
          {favorites.map((product) => {
            const productId = product._id || product.id;
            const productImage =
              product.image ||
              product.images?.[0] ||
              product.imageUrl ||
              images.fallback;

            return (
              <article
                key={productId}
                className="favorite-card"
              >
                <button
                  type="button"
                  className="favorite-btn active"
                  onClick={() => removeFromFavorites(productId)}
                  title="Remove from favorites"
                  aria-label={`Remove ${product.name} from favorites`}
                >
                  <TrashIcon size={18} />
                </button>

                <Link
                  to={`/product/${productId}`}
                  className="favorite-image-link"
                >
                  <img
                    src={productImage}
                    alt={product.name}
                    className="favorite-image"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = images.fallback;
                    }}
                  />
                </Link>

                <div className="favorite-card-body">
                  <div className="favorite-title-row">
                    <h3>{product.name}</h3>

                    <div className="rating">
                      <StarIcon />
                      <span>{product.rating || '4.5'}</span>
                    </div>
                  </div>

                  <p className="favorite-description">
                    {product.description}
                  </p>

                  <div className="favorite-price">
                    ₹{product.price}
                  </div>

                  <div className="favorite-actions">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => addToCart(product)}
                    >
                      Add to Cart
                    </button>

                    <Link
                      to={`/product/${productId}`}
                      className="btn btn-outline"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
};

export default Favorites;
