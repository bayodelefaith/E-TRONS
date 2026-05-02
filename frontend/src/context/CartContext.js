import React, { createContext, useState, useContext, useEffect } from 'react';
import { cartService } from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCart = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await cartService.getCart();
      setCart(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load cart');
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (productId, quantity = 1) => {
    try {
      const response = await cartService.addItem({ product_id: productId, quantity });
      setCart(response.data);
      return response.data;
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add to cart');
      throw err;
    }
  };

  const updateCartItem = async (cartItemId, quantity) => {
    try {
      const response = await cartService.updateItem({ cart_item_id: cartItemId, quantity });
      setCart(response.data);
      return response.data;
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to update cart');
      throw err;
    }
  };

  const removeFromCart = async (cartItemId) => {
    try {
      const response = await cartService.removeItem({ cart_item_id: cartItemId });
      setCart(response.data);
      return response.data;
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to remove from cart');
      throw err;
    }
  };

  const clearCart = async () => {
    try {
      const response = await cartService.clearCart();
      setCart(response.data);
      return response.data;
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to clear cart');
      throw err;
    }
  };

  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      fetchCart();
    } else {
      setCart(null);
    }
  }, [user]);

  return (
    <CartContext.Provider value={{
      cart,
      loading,
      error,
      fetchCart,
      addToCart,
      updateCartItem,
      removeFromCart,
      clearCart,
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
