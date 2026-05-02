import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <div className="product-image">
          {product.image ? (
            <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <span>📱</span>
          )}
        </div>
      </Link>
      <div className="product-info">
        <div className="product-brand">{product.brand}</div>
        <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
          <div className="product-name">{product.name}</div>
        </Link>
        <div className="product-price">${parseFloat(product.price).toFixed(2)}</div>
        {product.rating > 0 && (
          <div className="product-rating">⭐ {product.rating} ({product.reviews_count} reviews)</div>
        )}
        <div className="product-stock">
          {product.is_in_stock ? (
            <span style={{ color: 'var(--success)' }}>✓ In Stock</span>
          ) : (
            <span style={{ color: 'var(--danger)' }}>Out of Stock</span>
          )}
        </div>
        <button
          className="btn-primary btn-block btn-sm"
          onClick={() => onAddToCart(product.id)}
          disabled={!product.is_in_stock}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
