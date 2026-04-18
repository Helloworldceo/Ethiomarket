import { Link } from 'react-router-dom';
import { LogoSVGSimple } from './Logo';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="logo" style={{ color: 'white' }}>
              <LogoSVGSimple />
              <span><span>Ethio</span><span>Market</span></span>
            </Link>
            <p>Bringing the finest Ethiopian products to the world. Every purchase supports local artisans and farmers.</p>
            <div className="footer-social">
              <a href="#">𝕏</a>
              <a href="#">f</a>
              <a href="#">📷</a>
              <a href="#">▶</a>
            </div>
            <div className="footer-badge">🇪🇹 Proudly Ethiopian-Owned Business</div>
          </div>
          <div>
            <h5>Shop</h5>
            <ul className="footer-links">
              <li><Link to="/shop">Coffee &amp; Tea</Link></li>
              <li><Link to="/shop">Spices &amp; Berbere</Link></li>
              <li><Link to="/shop">Traditional Clothing</Link></li>
              <li><Link to="/shop">Handicrafts</Link></li>
              <li><Link to="/shop">Beauty &amp; Incense</Link></li>
              <li><Link to="/shop">Gifts &amp; Bundles</Link></li>
            </ul>
          </div>
          <div>
            <h5>Company</h5>
            <ul className="footer-links">
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Press</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>
          <div>
            <h5>Support</h5>
            <ul className="footer-links">
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Shipping &amp; Returns</a></li>
              <li><a href="#">Track Order</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 EthioMarket. All rights reserved. Made with ❤️ in Ethiopia.</p>
          <div className="payment-icons">
            💳 Visa &bull; Mastercard &bull; PayPal &bull; Chapa
          </div>
        </div>
      </div>
    </footer>
  );
}
