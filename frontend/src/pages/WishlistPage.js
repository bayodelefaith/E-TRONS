import React, { useState, useEffect } from 'react';
import { wishlistService } from '../services/api';
import { useCart } from '../context/CartContext';

const WishlistPage = () => {
  const [wishlistItems, setWishlistItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await wishlistService.getAll();
        setWishlistItems(response.data);
      } catch (err) {
        setError(err.response?.data?.error || 'Failed to load wishlist');
      } finally {
        setLoading(false);
      }
    };

    fetchWishlist();
  }, []);

  const handleRemoveFromWishlist = async (productId) => {
    try {
      await wishlistService.removeItem({ product_id: productId });
      setWishlistItems(wishlistItems.filter((item) => item.product.id !== productId));
    } catch (err) {
      alert('Failed to remove from wishlist');
    }
  };

  const handleMoveToCart = async (productId) => {
    try {
      await wishlistService.moveToCart({ product_id: productId });
      await addToCart(productId, 1);
      setWishlistItems(wishlistItems.filter((item) => item.product.id !== productId));
      alert('Moved to cart!');
    } catch (err) {
      alert('Failed to move to cart');
    }
  };

  if (loading) return <div className="container"><div className="spinner"></div></div>;

  return (
    <div className="container" style={{ margin: '30px 0' }}>
      <h1 style={{ marginBottom: '30px' }}>My Wishlist</h1>

      {error && <div className="alert alert-error">{error}</div>}

      {wishlistItems.length === 0 ? (
        <div className="alert alert-info">Your wishlist is empty. Add some items!</div>
      ) : (
        <div className="products-grid">
          {wishlistItems.map((item) => (
            <div key={item.id} className="product-card">
              <div className="product-image">
                {item.product.image ? (
                  <img src={item.product.image} alt={item.product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <span>📱</span>
                )}
              </div>
              <div className="product-info">
                <div className="product-brand">{item.product.brand}</div>
                <div className="product-name">{item.product.name}</div>
                <div className="product-price">${parseFloat(item.product.price).toFixed(2)}</div>
                <div style={{ marginBottom: '12px' }}>
                  {item.product.is_in_stock ? (
                    <span style={{ color: 'var(--success)' }}>✓ In Stock</span>
                  ) : (
                    <span style={{ color: 'var(--danger)' }}>Out of Stock</span>
                  )}
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    className="btn-primary btn-sm"
                    onClick={() => handleMoveToCart(item.product.id)}
                    disabled={!item.product.is_in_stock}
                    style={{ flex: 1 }}
                  >
                    Add to Cart
                  </button>
                  <button
                    className="btn-danger btn-sm"
                    onClick={() => handleRemoveFromWishlist(item.product.id)}
                    style={{ flex: 1 }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WishlistPage;
