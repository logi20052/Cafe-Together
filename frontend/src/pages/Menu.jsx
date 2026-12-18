
import { useState, useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import { fetchProducts } from '../api/api.js';

const categories = [
  'All',
  'Coffee',
  'Snacks',
  'Sandwiches',
  'Desserts',
];

// Separate images for sandwich products
const sandwichImages = {
  'veg sandwich':
    'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=85',

  'cheese sandwich':
    'https://images.unsplash.com/photo-1521390188846-e2a3a97453a0?auto=format&fit=crop&w=800&q=85',

  'grilled sandwich':
    'https://images.unsplash.com/photo-1553909489-cd47e0ef937f?auto=format&fit=crop&w=800&q=85',

  'paneer sandwich':
    'https://images.unsplash.com/photo-1553909489-cd47e0ef937f?auto=format&fit=crop&w=800&q=85',
};

const sortOptions = [
  { value: 'default', label: 'Sort by' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name: A to Z' },
  { value: 'name-desc', label: 'Name: Z to A' },
  { value: 'rating-desc', label: 'Highest Rated' },
];

const Menu = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const location = useLocation();

  useEffect(() => {
    if (location.state?.category) {
      setSelectedCategory(location.state.category);
    }
  }, [location.state]);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        setError('');

        const data = await fetchProducts();

        setProducts(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error('Failed to load menu products:', err);
        setError('Unable to load products. Please try again.');
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  // Add sandwich images when a product does not already have an image
  const productsWithImages = useMemo(() => {
    return products.map((product) => {
      const productName = product.name?.trim().toLowerCase();

      const sandwichImage = sandwichImages[productName];

      return {
        ...product,
        image: product.image || sandwichImage || product.image,
      };
    });
  }, [products]);

  const filteredProducts = useMemo(() => {
    let result = productsWithImages.filter((product) => {
      const productName = product.name?.toLowerCase() || '';
      const category = product.category?.toLowerCase() || '';

      const matchesSearch = productName.includes(
        searchTerm.toLowerCase()
      );

      const matchesCategory =
        selectedCategory === 'All' ||
        category === selectedCategory.toLowerCase();

      return matchesSearch && matchesCategory;
    });

    switch (sortBy) {
      case 'price-asc':
        result = [...result].sort((a, b) => a.price - b.price);
        break;

      case 'price-desc':
        result = [...result].sort((a, b) => b.price - a.price);
        break;

      case 'name-asc':
        result = [...result].sort((a, b) =>
          a.name.localeCompare(b.name)
        );
        break;

      case 'name-desc':
        result = [...result].sort((a, b) =>
          b.name.localeCompare(a.name)
        );
        break;

      case 'rating-desc':
        result = [...result].sort(
          (a, b) => (b.rating || 0) - (a.rating || 0)
        );
        break;

      default:
        break;
    }

    return result;
  }, [productsWithImages, searchTerm, selectedCategory, sortBy]);

  if (loading) {
    return (
      <div
        className="container"
        style={{ padding: '4rem 0', textAlign: 'center' }}
      >
        <p>Loading menu...</p>
      </div>
    );
  }

  return (
    <div className="menu-page">
      <div className="container">

        <div className="section-title">
          <h2>Our Menu</h2>
          <p>Freshly prepared with love, just for you</p>
        </div>

        {/* Search */}
        <div className="menu-toolbar">
          <div className="search-bar">
            <label htmlFor="menu-search" className="visually-hidden">
              Search for products
            </label>
            <input
              id="menu-search"
              type="text"
              placeholder="Search for products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <button type="button" aria-label="Search">
              🔍
            </button>
          </div>

          {/* Categories */}
          <div className="category-buttons">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`category-btn ${
                  selectedCategory === category ? 'active' : ''
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Sorting */}
          <div className="sort-select">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="form-control"
              style={{
                width: 'auto',
                padding: '0.6rem 2.5rem 0.6rem 1rem',
              }}
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Product List */}
        {error ? (
          <div className="no-results">
            <p>{error}</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="no-results">
            <p>No products found. Try a different search or category.</p>
          </div>
        ) : (
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product._id || product.id}
                product={product}
              />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default Menu;
