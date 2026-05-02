import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { orderService } from '../services/api';

const CartPage = () => {
  const navigate = useNavigate();
  const { cart, updateCartItem, removeFromCart, clearCart } = useCart();
  const [creatingOrder, setCreatingOrder] = useState(false);
  const [orderForm, setOrderForm] = useState({
    shipping_address: '',
    shipping_city: '',
    shipping_postal_code: '',
    shipping_country: '',
    notes: '',
  });

  if (!cart) {
    return <div className="container"><div className="spinner"></div></div>;
  }

  if (cart.items.length === 0) {
    return (
      <div className="container" style={{ margin: '40px 0', textAlign: 'center' }}>
        <h1>Your Cart is Empty</h1>
        <p style={{ color: '#666', margin: '20px 0' }}>Add some products to get started!</p>
        <button className="btn-primary" onClick={() => navigate('/')}>
          Continue Shopping
        </button>
      </div>
    );
  }

  const handleUpdateQuantity = async (itemId, quantity) => {
    try {
      if (quantity === 0) {
        await removeFromCart(itemId);
      } else {
        await updateCartItem(itemId, quantity);
      }
    } catch (err) {
      alert('Failed to update cart');
    }
  };

  const handleCreateOrder = async (e) => {
    e.preventDefault();
    try {
      setCreatingOrder(true);
      const response = await orderService.create(orderForm);
      alert('Order created successfully!');
      await clearCart();
      navigate(`/order/${response.data.id}`);
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to create order');
    } finally {
      setCreatingOrder(false);
    }
  };

  return (
    <div className="container" style={{ margin: '30px 0' }}>
      <h1 style={{ marginBottom: '30px' }}>Shopping Cart</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
        {/* Cart Items */}
        <div>
          <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '20px', marginBottom: '20px' }}>
            {cart.items.map((item) => (
              <div key={item.id} style={{ display: 'grid', gridTemplateColumns: '80px 1fr 100px 100px 80px', gap: '16px', alignItems: 'center', paddingBottom: '16px', borderBottom: '1px solid var(--border-color)', marginBottom: '16px' }}>
                <div style={{ width: '80px', height: '80px', backgroundColor: '#f5f5f5', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {item.product.image ? (
                    <img src={item.product.image} alt={item.product.name} style={{ maxWidth: '100%', maxHeight: '100%' }} />
                  ) : (
                    <span>📱</span>
                  )}
                </div>

                <div>
                  <h4 style={{ marginBottom: '4px' }}>{item.product.name}</h4>
                  <p style={{ color: '#999', fontSize: '12px' }}>{item.product.brand}</p>
                  <p style={{ color: 'var(--primary)', fontWeight: 'bold', marginTop: '4px' }}>
                    ${parseFloat(item.product.price).toFixed(2)} each
                  </p>
                </div>

                <div style={{ textAlign: 'center' }}>
                  <button
                    onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                    style={{ padding: '4px 8px' }}
                  >
                    −
                  </button>
                  <span style={{ margin: '0 8px' }}>{item.quantity}</span>
                  <button
                    onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                    style={{ padding: '4px 8px' }}
                  >
                    +
                  </button>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>
                    ${parseFloat(item.total_price).toFixed(2)}
                  </div>
                </div>

                <div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="btn-danger btn-sm"
                    style={{ width: '100%' }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => clearCart()}
            className="btn-outline"
            style={{ marginBottom: '20px' }}
          >
            Clear Cart
          </button>
        </div>

        {/* Order Summary & Checkout */}
        <div>
          {/* Summary */}
          <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '20px', marginBottom: '20px' }}>
            <h3 style={{ marginBottom: '16px' }}>Order Summary</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', paddingBottom: '12px', borderBottom: '1px solid var(--border-color)' }}>
              <span>Subtotal:</span>
              <span>${parseFloat(cart.total_price).toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', paddingBottom: '12px', borderBottom: '1px solid var(--border-color)' }}>
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: 'bold' }}>
              <span>Total:</span>
              <span>${parseFloat(cart.total_price).toFixed(2)}</span>
            </div>
          </div>

          {/* Shipping Form */}
          <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '20px' }}>
            <h3 style={{ marginBottom: '16px' }}>Shipping Address</h3>
            <form onSubmit={handleCreateOrder}>
              <div className="form-group">
                <label>Address</label>
                <input
                  type="text"
                  value={orderForm.shipping_address}
                  onChange={(e) => setOrderForm({ ...orderForm, shipping_address: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>City</label>
                <input
                  type="text"
                  value={orderForm.shipping_city}
                  onChange={(e) => setOrderForm({ ...orderForm, shipping_city: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Postal Code</label>
                <input
                  type="text"
                  value={orderForm.shipping_postal_code}
                  onChange={(e) => setOrderForm({ ...orderForm, shipping_postal_code: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Country</label>
                <input
                  type="text"
                  value={orderForm.shipping_country}
                  onChange={(e) => setOrderForm({ ...orderForm, shipping_country: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Notes (optional)</label>
                <textarea
                  value={orderForm.notes}
                  onChange={(e) => setOrderForm({ ...orderForm, notes: e.target.value })}
                  rows="3"
                />
              </div>

              <button
                type="submit"
                className="btn-primary btn-block"
                disabled={creatingOrder}
              >
                {creatingOrder ? 'Creating Order...' : 'Place Order'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
