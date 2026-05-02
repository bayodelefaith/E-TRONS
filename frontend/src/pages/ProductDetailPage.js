import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { productService, reviewService, wishlistService } from '../services/api';
import { useCart } from '../context/CartContext';

const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isInWishlist, setIsInWishlist] = useState(false);
  const [reviewForm, setReviewForm] = useState({ rating: 5, title: '', comment: '' });
  const [submittingReview, setSubmittingReview] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const [productRes, reviewsRes] = await Promise.all([
          productService.getById(id),
          reviewService.getProductReviews(id),
        ]);

        setProduct(productRes.data);
        setReviews(reviewsRes.data);
      } catch (err) {
        setError(err.response?.data?.error || 'Failed to load product');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleAddToCart = async () => {
    try {
      await addToCart(product.id, quantity);
      alert(`Added ${quantity} item(s) to cart!`);
      setQuantity(1);
    } catch (err) {
      alert('Failed to add to cart');
    }
  };

  const handleAddReview = async (e) => {
    e.preventDefault();
    try {
      setSubmittingReview(true);
      await reviewService.addProductReview(id, reviewForm);
      alert('Review added successfully!');
      setReviewForm({ rating: 5, title: '', comment: '' });
      // Refresh reviews
      const reviewsRes = await reviewService.getProductReviews(id);
      setReviews(reviewsRes.data);
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to add review');
    } finally {
      setSubmittingReview(false);
    }
  };

  const handleToggleWishlist = async () => {
    try {
      if (isInWishlist) {
        await wishlistService.removeItem({ product_id: product.id });
        setIsInWishlist(false);
      } else {
        await wishlistService.addItem({ product_id: product.id });
        setIsInWishlist(true);
      }
    } catch (err) {
      alert('Failed to update wishlist');
    }
  };

  if (loading) return <div className="container"><div className="spinner"></div></div>;
  if (error) return <div className="container"><div className="alert alert-error">{error}</div></div>;
  if (!product) return <div className="container"><div className="alert alert-error">Product not found</div></div>;

  return (
    <div className="container" style={{ margin: '30px 0' }}>
      <Link to="/" style={{ color: 'var(--primary)', marginBottom: '20px', display: 'block' }}>
        ← Back to Products
      </Link>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginBottom: '40px' }}>
        {/* Image */}
        <div style={{ backgroundColor: '#f5f5f5', borderRadius: '8px', padding: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {product.image ? (
            <img src={product.image} alt={product.name} style={{ maxWidth: '100%', maxHeight: '500px' }} />
          ) : (
            <span style={{ fontSize: '100px' }}>📱</span>
          )}
        </div>

        {/* Details */}
        <div>
          <div style={{ marginBottom: '20px' }}>
            <h4 style={{ color: '#999', marginBottom: '8px' }}>{product.brand}</h4>
            <h1 style={{ marginBottom: '16px' }}>{product.name}</h1>
            <p style={{ color: '#666', marginBottom: '16px', fontSize: '14px' }}>{product.model}</p>
          </div>

          <div style={{ marginBottom: '20px', padding: '16px', backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
            <div style={{ fontSize: '28px', fontWeight: 'bold', color: 'var(--primary)', marginBottom: '8px' }}>
              ${parseFloat(product.price).toFixed(2)}
            </div>
            {product.rating > 0 && (
              <div style={{ marginBottom: '8px' }}>
                ⭐ {product.rating} ({product.reviews_count} reviews)
              </div>
            )}
            <div>
              Warranty: {product.warranty_months} months
            </div>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <p style={{ color: product.is_in_stock ? 'var(--success)' : 'var(--danger)', fontWeight: 'bold' }}>
              {product.is_in_stock ? `✓ In Stock (${product.stock} available)` : 'Out of Stock'}
            </p>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ marginBottom: '8px' }}>Quantity</label>
            <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
              <input
                type="number"
                min="1"
                max={product.stock}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                style={{ width: '80px' }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              className="btn-primary btn-block"
              onClick={handleAddToCart}
              disabled={!product.is_in_stock}
            >
              🛒 Add to Cart
            </button>
            <button
              className={`btn-outline ${isInWishlist ? 'btn-danger' : ''}`}
              onClick={handleToggleWishlist}
              style={{ width: '50px' }}
            >
              {isInWishlist ? '❤️' : '🤍'}
            </button>
          </div>
        </div>
      </div>

      {/* Description */}
      <div style={{ marginBottom: '40px' }}>
        <h2 style={{ marginBottom: '16px' }}>Description</h2>
        <p style={{ color: '#666', lineHeight: '1.6' }}>{product.description}</p>
      </div>

      {/* Reviews */}
      <div>
        <h2 style={{ marginBottom: '20px' }}>Reviews ({reviews.length})</h2>

        {/* Add Review Form */}
        <div style={{ backgroundColor: '#f5f5f5', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
          <h3 style={{ marginBottom: '16px' }}>Add a Review</h3>
          <form onSubmit={handleAddReview}>
            <div className="form-group">
              <label>Rating</label>
              <select
                value={reviewForm.rating}
                onChange={(e) => setReviewForm({ ...reviewForm, rating: parseInt(e.target.value) })}
              >
                {[1, 2, 3, 4, 5].map((r) => (
                  <option key={r} value={r}>
                    {'⭐'.repeat(r)} ({r} stars)
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Title</label>
              <input
                type="text"
                value={reviewForm.title}
                onChange={(e) => setReviewForm({ ...reviewForm, title: e.target.value })}
                placeholder="Review title"
                required
              />
            </div>

            <div className="form-group">
              <label>Comment</label>
              <textarea
                value={reviewForm.comment}
                onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                placeholder="Share your experience..."
                rows="4"
                required
              />
            </div>

            <button type="submit" className="btn-primary" disabled={submittingReview}>
              {submittingReview ? 'Submitting...' : 'Submit Review'}
            </button>
          </form>
        </div>

        {/* Reviews List */}
        <div>
          {reviews.length === 0 ? (
            <p style={{ color: '#999' }}>No reviews yet. Be the first to review!</p>
          ) : (
            reviews.map((review) => (
              <div key={review.id} style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '16px', marginBottom: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <div>
                    <strong>{review.user_name}</strong>
                    <div style={{ fontSize: '12px', color: '#999' }}>
                      {'⭐'.repeat(review.rating)}
                    </div>
                  </div>
                  <div style={{ fontSize: '12px', color: '#999' }}>
                    {new Date(review.created_at).toLocaleDateString()}
                  </div>
                </div>
                <h4 style={{ marginBottom: '8px' }}>{review.title}</h4>
                <p style={{ color: '#666' }}>{review.comment}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
