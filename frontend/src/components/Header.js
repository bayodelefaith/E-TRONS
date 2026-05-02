import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const { cart } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const cartItemsCount = cart?.items?.length || 0;

  return (
    <header>
      <div className="container">
        <nav>
          <Link to="/" className="logo">
            ⚡ E-Trons
          </Link>
          <ul className="nav-links">
            <li>
              <Link to="/">Products</Link>
            </li>
            <li>
              <Link to="/categories">Categories</Link>
            </li>
            {user ? (
              <>
                <li>
                  <Link to="/wishlist">❤️ Wishlist</Link>
                </li>
                <li>
                  <Link to="/orders">📦 Orders</Link>
                </li>
                <li>
                  <Link to="/cart" className="cart-icon">
                    🛒 Cart
                    {cartItemsCount > 0 && (
                      <span className="cart-count">{cartItemsCount}</span>
                    )}
                  </Link>
                </li>
                <li>
                  <button 
                    onClick={() => { logout(); navigate('/'); }} 
                    style={{ background: 'none', border: 'none', color: '#333', cursor: 'pointer', fontWeight: 'bold' }}
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link to="/login" style={{ fontWeight: 'bold' }}>Login</Link>
                </li>
                <li>
                  <Link to="/register" style={{ fontWeight: 'bold' }}>Register</Link>
                </li>
              </>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
