import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LogoSVG } from './Logo';

export default function Header({ topText = '🌿 Free shipping on orders over $75 — Proudly Ethiopian-owned' }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const path = location.pathname;

  const navItems = [
    { to: '/', label: 'Home' },
    { to: '/shop', label: 'Shop' },
    { to: '/about', label: 'About' },
    { to: '/blog', label: 'Blog' },
    { to: '/cart', label: 'Contact' },
  ];

  return (
    <>
      <div className="header-top">{topText}</div>
      <header className="header">
        <div className="header-main">
          <Link to="/" className="logo">
            <LogoSVG />
            <span><span>Ethio</span><span>Market</span></span>
          </Link>
          <nav className="nav-links">
            {navItems.map(item => (
              <Link key={item.to} to={item.to} className={path === item.to ? 'active' : ''}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="nav-actions">
            <a href="#" title="Search">🔍</a>
            <a href="#" title="Account">👤</a>
            <Link to="/cart" className="cart-badge" title="Cart">
              🛒 <span className="count">3</span>
            </Link>
          </div>
          <button className="hamburger" onClick={() => setMobileOpen(true)} aria-label="Open menu">
            <span></span><span></span><span></span>
          </button>
        </div>
      </header>

      <div className={`mobile-nav${mobileOpen ? ' open' : ''}`}>
        <div className="mobile-nav-header">
          <Link to="/" className="logo"><span><span>Ethio</span><span>Market</span></span></Link>
          <button className="mobile-nav-close" onClick={() => setMobileOpen(false)}>✕</button>
        </div>
        <nav className="mobile-nav-links">
          <Link to="/" onClick={() => setMobileOpen(false)}>Home</Link>
          <Link to="/shop" onClick={() => setMobileOpen(false)}>Shop</Link>
          <Link to="/about" onClick={() => setMobileOpen(false)}>About</Link>
          <Link to="/blog" onClick={() => setMobileOpen(false)}>Blog</Link>
          <Link to="/cart" onClick={() => setMobileOpen(false)}>Cart</Link>
        </nav>
      </div>
    </>
  );
}
