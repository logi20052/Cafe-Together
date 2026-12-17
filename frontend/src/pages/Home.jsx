
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard.jsx';
import { StarIcon } from '../components/Icons.jsx';
import { fetchProducts } from '../api/api.js';
import { images } from '../data/images.js';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await fetchProducts();
        setProducts(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Failed to load products:', error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const featuredProducts = products.slice(0, 6);

  if (loading) {
    return (
      <div className="container">
        <div className="loading">
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container container">
          <div className="hero-text">
            <h1>Your Daily Dose of Happiness.</h1>

            <p className="hero-subtitle">
              At Cafe Together, we craft premium coffee and delicious treats
              with the finest ingredients. Whether you're starting your
              day with a rich espresso or treating yourself to a sweet
              dessert, we've got something to brighten your moment.
            </p>

            <div className="hero-buttons">
              <Link
                to="/menu"
                className="btn btn-primary btn-lg hero-btn"
              >
                Explore Menu
              </Link>

              <Link
                to="/menu"
                className="btn btn-outline btn-lg hero-btn"
              >
                Order Now
              </Link>
            </div>
          </div>

          <div className="hero-image-wrapper">
            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=85"
              alt="Fresh cappuccino and delicious cafe desserts"
              className="hero-product-image"
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}

      {/* Featured Products */}
      <section className="featured-products-section section">
        <div className="container">
          <div className="section-title">
            <span className="featured-label">
              OUR CUSTOMER FAVOURITES
            </span>

            <h2>Our Featured Products</h2>

            <p className="section-subtitle">
              Customer favourites, freshly prepared
            </p>

            <div className="featured-divider"></div>

            <Link
              to="/menu"
              className="btn btn-primary featured-menu-btn"
            >
              View Full Menu →
            </Link>
          </div>

          {featuredProducts.length > 0 && (
            <div className="products-grid featured-grid">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product._id || product.id}
                  product={product}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-preview section">
        <div className="container">
          <div className="section-title">
            <h2>Shop by Category</h2>

            <p className="section-subtitle">
              Discover our carefully crafted menu
            </p>
          </div>

          <div className="category-grid">
            <Link
              to="/menu?category=Coffee"
              className="category-card"
              state={{ category: 'Coffee' }}
            >
              <div className="category-img-container">
                <img
                  src={images.categories.coffee}
                  alt="Premium coffee selection"
                  className="category-img"
                  loading="lazy"
                />
              </div>

              <div className="category-info">
                <h3>Coffee</h3>
                <p>Espresso, cappuccino, latte &amp; more</p>
              </div>
            </Link>

            <Link
              to="/menu?category=Snacks"
              className="category-card"
              state={{ category: 'Snacks' }}
            >
              <div className="category-img-container">
                <img
                  src={images.categories.snacks}
                  alt="Fresh snacks and sandwiches"
                  className="category-img"
                  loading="lazy"
                />
              </div>

              <div className="category-info">
                <h3>Snacks</h3>
                <p>Sandwiches, burgers &amp; fries</p>
              </div>
            </Link>

            <Link
              to="/menu?category=Desserts"
              className="category-card"
              state={{ category: 'Desserts' }}
            >
              <div className="category-img-container">
                <img
                  src={images.categories.desserts}
                  alt="Delicious desserts and cakes"
                  className="category-img"
                  loading="lazy"
                />
              </div>

              <div className="category-info">
                <h3>Desserts</h3>
                <p>Cakes, brownies &amp; ice cream</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="reviews-section section">
        <div className="container">
          <div className="section-title">
            <h2>Customer Reviews</h2>

            <p className="section-subtitle">
              What our customers are saying
            </p>
          </div>

          <div className="reviews-grid">
            <div className="review-card">
              <div className="rating">
                <StarIcon />
                <StarIcon />
                <StarIcon />
                <StarIcon />
                <StarIcon />
                <span>5.0</span>
              </div>

              <p className="review-text">
                "The best coffee in town! The cappuccino is always perfectly
                made with a rich crema that rivals any Italian cafe."
              </p>

              <p className="review-author">— Priya</p>
            </div>

            <div className="review-card">
              <div className="rating">
                <StarIcon />
                <StarIcon />
                <StarIcon />
                <StarIcon />
                <span>4.0</span>
              </div>

              <p className="review-text">
                "Love the chocolate cake! It's moist and delicious. Great
                service and the ambiance is perfect for working remotely."
              </p>

              <p className="review-author">— Logi</p>
            </div>

            <div className="review-card">
              <div className="rating">
                <StarIcon />
                <StarIcon />
                <StarIcon />
                <StarIcon />
                <StarIcon />
                <span>5.0</span>
              </div>

              <p className="review-text">
                "Amazing burgers and fries! Fast delivery and great packaging.
                Will definitely order again."
              </p>

              <p className="review-author">— Dharshini</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
