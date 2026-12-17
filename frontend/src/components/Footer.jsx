
import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter
} from 'react-icons/fa6';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">

          {/* Brand and Social Icons */}
          <div className="footer-brand">
            <img src="/logo.svg" alt="Cafe Together logo" />
            <h3>Cafe Together</h3>
            <p>Freshly brewed, deliciously made</p>

            <div className="social-icons">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <FaFacebookF size={20} />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram size={20} />
              </a>

              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
              >
                <FaXTwitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/menu">Menu</a></li>
              <li><a href="/about">About</a></li>
              <li><a href="/contact">Contact</a></li>
              <li><a href="/cart">Cart</a></li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="footer-contact">
            <h4>Contact Info</h4>
            <p>📍 123 Coffee Street, Mumbai, India</p>
            <p>📞 +91 98765 43210</p>
            <p>✉️ info@cafebliss.com</p>
            <p>🕒 Mon - Sun: 8:00 AM - 11:00 PM</p>
          </div>

        </div>

        <div className="footer-bottom">
          <p>&copy; 2026Cafe Together. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
