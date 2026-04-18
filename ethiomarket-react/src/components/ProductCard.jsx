import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  const [wishlisted, setWishlisted] = useState(false);

  return (
    <div className="product-card">
      <div className="product-card-img" style={{ backgroundImage: `url('${product.image}')` }}>
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <span
          className="product-wishlist"
          onClick={e => { e.preventDefault(); e.stopPropagation(); setWishlisted(!wishlisted); }}
          style={wishlisted ? { color: '#DA121A' } : {}}
        >
          {wishlisted ? '♥' : '♡'}
        </span>
      </div>
      <div className="product-card-body">
        <p className="product-category-label">{product.category}</p>
        <h5>{product.name}</h5>
        <div className="product-rating">
          <span className="stars">{product.stars}</span>
          <span className="count">({product.reviews})</span>
        </div>
        <div className="product-price">
          <span className="current">${product.price}</span>
          {product.originalPrice && <span className="original">${product.originalPrice}</span>}
        </div>
        <Link to={product.link || '/product'} className="btn btn-primary btn-sm">Add to Cart</Link>
      </div>
    </div>
  );
}
