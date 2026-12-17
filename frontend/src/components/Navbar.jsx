import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { CartIcon, HeartIcon } from './Icons.jsx';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const { getTotalItems, favorites } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/');
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <span className="logo-icon">☕</span>
          <span>Cafe <strong><span>Together</span>
            </strong></span>
        </Link>

        {/* Navigation */}
        <nav className={`navbar-menu ${menuOpen ? 'open' : ''}`}>
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <NavLink to="/menu" onClick={closeMenu}>Menu</NavLink>
          <NavLink to="/favorites" onClick={closeMenu}>Favorites</NavLink>

          {user && (
            <NavLink to="/my-orders" onClick={closeMenu}>
              My Orders
            </NavLink>
          )}

          <NavLink to="/about" onClick={closeMenu}>About</NavLink>
          <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>

          {user?.role === 'admin' && (
            <NavLink to="/admin" onClick={closeMenu}>Admin</NavLink>
          )}

          {/* Mobile actions */}
          <div className="mobile-auth">
            {user ? (
              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            ) : (
              <Link to="/login" onClick={closeMenu} className="login-btn">
                Login
              </Link>
            )}
          </div>
        </nav>

        {/* Right side icons */}
        <div className="navbar-actions">

          <Link to="/cart" className="nav-icon" title="Shopping Cart">
            <CartIcon />
            {getTotalItems() > 0 && (
              <span className="icon-count">{getTotalItems()}</span>
            )}
          </Link>

          <Link to="/favorites" className="nav-icon" title="Favorites">
            <HeartIcon />
            {favorites.length > 0 && (
              <span className="icon-count">{favorites.length}</span>
            )}
          </Link>

          {user ? (
            <button onClick={handleLogout} className="logout-btn desktop-auth">
              Logout
            </button>
          ) : (
            <Link to="/login" className="login-btn desktop-auth">
              Login
            </Link>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          className={`hamburger ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

      </div>
    </header>
  );
};

export default Navbar;