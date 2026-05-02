import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { orderService } from '../services/api';

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await orderService.getAll({ status: statusFilter });
        setOrders(response.data.results);
      } catch (err) {
        setError(err.response?.data?.error || 'Failed to load orders');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [statusFilter]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'var(--warning)';
      case 'confirmed':
        return 'var(--info)';
      case 'shipped':
        return 'var(--info)';
      case 'delivered':
        return 'var(--success)';
      case 'cancelled':
        return 'var(--danger)';
      default:
        return '#999';
    }
  };

  const handleCancelOrder = async (orderId) => {
    if (window.confirm('Are you sure you want to cancel this order?')) {
      try {
        const response = await orderService.cancel(orderId);
        setOrders(orders.map((o) => (o.id === orderId ? response.data : o)));
        alert('Order cancelled successfully');
      } catch (err) {
        alert(err.response?.data?.error || 'Failed to cancel order');
      }
    }
  };

  if (loading) return <div className="container"><div className="spinner"></div></div>;

  return (
    <div className="container" style={{ margin: '30px 0' }}>
      <h1 style={{ marginBottom: '20px' }}>My Orders</h1>

      {error && <div className="alert alert-error">{error}</div>}

      {/* Filter */}
      <div style={{ marginBottom: '20px' }}>
        <label style={{ marginRight: '16px' }}>Filter by Status:</label>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={{ width: '200px' }}>
          <option value="">All Orders</option>
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {orders.length === 0 ? (
        <div className="alert alert-info">
          No orders yet. <Link to="/">Start shopping!</Link>
        </div>
      ) : (
        <div>
          {orders.map((order) => (
            <div
              key={order.id}
              style={{
                backgroundColor: 'white',
                borderRadius: '8px',
                padding: '20px',
                marginBottom: '20px',
                border: '1px solid var(--border-color)',
              }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '20px', marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid var(--border-color)' }}>
                <div>
                  <small style={{ color: '#999' }}>Order ID</small>
                  <h4>#{order.id}</h4>
                </div>
                <div>
                  <small style={{ color: '#999' }}>Date</small>
                  <h4>{new Date(order.created_at).toLocaleDateString()}</h4>
                </div>
                <div>
                  <small style={{ color: '#999' }}>Status</small>
                  <h4 style={{ color: getStatusColor(order.status), textTransform: 'capitalize' }}>
                    {order.status}
                  </h4>
                </div>
                <div>
                  <small style={{ color: '#999' }}>Total</small>
                  <h4>${parseFloat(order.total_price).toFixed(2)}</h4>
                </div>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <h4 style={{ marginBottom: '8px' }}>Items ({order.total_items})</h4>
                {order.items.map((item) => (
                  <div key={item.id} style={{ display: 'grid', gridTemplateColumns: '1fr 100px', gap: '16px', paddingBottom: '8px', borderBottom: '1px solid var(--border-color)' }}>
                    <div>
                      {item.product_name} × {item.quantity}
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      ${parseFloat(item.total_price).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ marginBottom: '16px' }}>
                <small style={{ color: '#999' }}>Shipping Address:</small>
                <p>
                  {order.shipping_address}, {order.shipping_city}, {order.shipping_postal_code}, {order.shipping_country}
                </p>
              </div>

              {order.tracking_number && (
                <div style={{ marginBottom: '16px' }}>
                  <small style={{ color: '#999' }}>Tracking Number:</small>
                  <p>{order.tracking_number}</p>
                </div>
              )}

              {order.status === 'pending' || order.status === 'confirmed' ? (
                <button
                  className="btn-danger btn-sm"
                  onClick={() => handleCancelOrder(order.id)}
                >
                  Cancel Order
                </button>
              ) : null}
              
              <button
                className="btn-primary btn-sm"
                onClick={() => setSelectedOrder(selectedOrder?.id === order.id ? null : order)}
              >
                {selectedOrder?.id === order.id ? 'Hide Details' : 'View Details'}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrdersPage;
