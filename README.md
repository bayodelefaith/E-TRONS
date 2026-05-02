# E-Trons Electronics E-Commerce Platform

A complete full-stack e-commerce solution for an electronics store built with **Django REST Framework** (backend) and **React** (frontend).

## 🎯 Overview

E-Trons is a modern, scalable e-commerce platform designed specifically for electronics retailers. It features a powerful REST API backend and a responsive React frontend with complete e-commerce functionality.

## ✨ Key Features

- **Product Management**: Browse, search, and filter electronics products
- **Categories**: Organize products by categories
- **Shopping Cart**: Add/remove items, manage quantities
- **Orders**: Create, track, and manage customer orders
- **Reviews**: Read and write product reviews
- **Wishlists**: Save favorite items for later
- **User Authentication**: Secure user authentication
- **Admin Dashboard**: Manage products, orders, and customers
- **Image Support**: Upload product and category images
- **Stock Management**: Track and manage product inventory

## API Endpoints

### Categories
- `GET /api/v1/categories/` - List all categories
- `GET /api/v1/categories/{id}/` - Get category details
- `POST /api/v1/categories/` - Create category (admin only)
- `PUT /api/v1/categories/{id}/` - Update category (admin only)
- `DELETE /api/v1/categories/{id}/` - Delete category (admin only)

### Products
- `GET /api/v1/products/` - List all products with filtering & search
- `GET /api/v1/products/{id}/` - Get product details
- `POST /api/v1/products/` - Create product (admin only)
- `PUT /api/v1/products/{id}/` - Update product (admin only)
- `DELETE /api/v1/products/{id}/` - Delete product (admin only)
- `GET /api/v1/products/{id}/reviews/` - Get product reviews
- `POST /api/v1/products/{id}/add_review/` - Add a review
- `GET /api/v1/products/on_sale/` - Get highly-rated products

### Reviews
- `GET /api/v1/reviews/` - List all reviews
- `POST /api/v1/reviews/` - Create a review (authenticated)
- `GET /api/v1/reviews/{id}/` - Get review details
- `PUT /api/v1/reviews/{id}/` - Update review (own reviews only)
- `DELETE /api/v1/reviews/{id}/` - Delete review (own reviews only)

### Shopping Cart
- `GET /api/v1/cart/` - Get current user's cart
- `POST /api/v1/cart/` - Add item to cart
- `POST /api/v1/cart/update/` - Update cart item quantity
- `POST /api/v1/cart/remove/` - Remove item from cart
- `POST /api/v1/cart/clear/` - Clear entire cart

### Orders
- `GET /api/v1/orders/` - List user's orders
- `POST /api/v1/orders/` - Create order from cart
- `GET /api/v1/orders/{id}/` - Get order details
- `POST /api/v1/orders/{id}/cancel_order/` - Cancel order
- `POST /api/v1/orders/{id}/mark_shipped/` - Mark as shipped (admin)
- `POST /api/v1/orders/{id}/mark_delivered/` - Mark as delivered (admin)

### Wishlist
- `GET /api/v1/wishlist/` - Get user's wishlist
- `POST /api/v1/wishlist/` - Add product to wishlist
- `POST /api/v1/wishlist/remove/` - Remove from wishlist
- `POST /api/v1/wishlist/move-to-cart/` - Move wishlist item to cart

## Installation & Setup

### Prerequisites
- Python 3.8+
- Django 4.2+
- Django REST Framework 3.14+

### Installation

1. Navigate to the project directory:
```bash
cd E-TRONS/API
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Run migrations:
```bash
python manage.py migrate
```

4. Create a superuser:
```bash
python manage.py createsuperuser
```

5. Start the development server:
```bash
python manage.py runserver
```

The API will be available at `http://localhost:8000/api/v1/`

## Database Models

### Category
- `name` - Category name (unique)
- `description` - Category description
- `image` - Category image
- `created_at` - Creation timestamp
- `updated_at` - Last update timestamp

### Product
- `name` - Product name
- `description` - Product description
- `category` - Foreign key to Category
- `price` - Product price
- `stock` - Quantity in stock
- `brand` - Brand name
- `model` - Product model
- `sku` - Stock keeping unit (unique)
- `warranty_months` - Warranty duration
- `rating` - Product rating (0-5)
- `is_active` - Availability status
- `image` - Product image
- `created_at` - Creation timestamp
- `updated_at` - Last update timestamp

### User Cart
- `user` - One-to-one relationship with User
- `created_at` - Creation timestamp
- `updated_at` - Last update timestamp

### CartItem
- `cart` - Foreign key to Cart
- `product` - Foreign key to Product
- `quantity` - Item quantity
- `added_at` - When added to cart

### Order
- `user` - Foreign key to User
- `status` - Order status (pending, confirmed, shipped, delivered, cancelled)
- `total_price` - Total order amount
- `shipping_address` - Delivery address
- `shipping_city` - City
- `shipping_postal_code` - Postal code
- `shipping_country` - Country
- `notes` - Order notes
- `tracking_number` - Shipping tracking number
- `created_at` - Creation timestamp
- `shipped_at` - Shipment timestamp
- `delivered_at` - Delivery timestamp

### OrderItem
- `order` - Foreign key to Order
- `product` - Foreign key to Product
- `product_name` - Product name snapshot
- `quantity` - Item quantity
- `unit_price` - Price at time of order

### Review
- `product` - Foreign key to Product
- `user` - Foreign key to User
- `rating` - Rating (1-5)
- `title` - Review title
- `comment` - Review text
- `is_verified_purchase` - Verified purchase flag
- `helpful_count` - Helpful count
- `created_at` - Creation timestamp
- `updated_at` - Last update timestamp

### WishlistItem
- `user` - Foreign key to User
- `product` - Foreign key to Product
- `added_at` - When added to wishlist

## API Usage Examples

### List Products
```bash
curl http://localhost:8000/api/v1/products/
```

### Search Products
```bash
curl "http://localhost:8000/api/v1/products/?search=laptop"
```

### Add Product to Cart
```bash
curl -X POST http://localhost:8000/api/v1/cart/ \
  -H "Content-Type: application/json" \
  -d '{"product_id": 1, "quantity": 2}'
```

### Create an Order
```bash
curl -X POST http://localhost:8000/api/v1/orders/ \
  -H "Content-Type: application/json" \
  -d '{
    "shipping_address": "123 Main St",
    "shipping_city": "New York",
    "shipping_postal_code": "10001",
    "shipping_country": "USA"
  }'
```

### Add Product Review
```bash
curl -X POST http://localhost:8000/api/v1/products/1/add_review/ \
  -H "Content-Type: application/json" \
  -d '{
    "rating": 5,
    "title": "Great product!",
    "comment": "This laptop is amazing!"
  }'
```

## Admin Interface

Access the Django admin at `http://localhost:8000/admin/` with your superuser credentials.

The admin interface allows you to:
- Manage products and categories
- View and process orders
- Manage users and permissions
- View customer reviews
- Track inventory

## Authentication

The API supports:
- **Session Authentication**: For web browser testing
- **JWT Authentication**: For mobile and external API clients (djangorestframework-simplejwt)

## Permissions

- **AllowAny**: Category listing, Product listing, Public reviews
- **IsAuthenticated**: Cart operations, Order management, Personal reviews
- **IsAdminUser**: Product creation/update, Stock management, Order administration

## Pagination

The API includes pagination with a default page size of 10 items. Use the `page` query parameter:
```bash
curl "http://localhost:8000/api/v1/products/?page=2"
```

## Filtering & Search

### Search Products
```bash
curl "http://localhost:8000/api/v1/products/?search=laptop"
```

### Order by Price (ascending)
```bash
curl "http://localhost:8000/api/v1/products/?ordering=price"
```

### Order by Price (descending)
```bash
curl "http://localhost:8000/api/v1/products/?ordering=-price"
```

## Rate Limiting

The API implements rate limiting:
- Anonymous users: 100 requests per hour
- Authenticated users: 1000 requests per hour

## CORS Configuration

The API is configured to accept requests from:
- `http://localhost:3000`
- `http://localhost:8000`
- `http://127.0.0.1:3000`
- `http://127.0.0.1:8000`

## Response Format

All API responses follow this format:

### Success Response (Paginated List)
```json
{
  "count": 10,
  "next": "http://localhost:8000/api/v1/products/?page=2",
  "previous": null,
  "results": [
    {
      "id": 1,
      "name": "Laptop",
      "price": "999.99",
      ...
    }
  ]
}
```

### Error Response
```json
{
  "error": "Error message",
  "detail": "Detailed error information"
}
```

## Technologies

- Django 4.2
- Django REST Framework 3.14
- Django CORS Headers 4.0
- djangorestframework-simplejwt 5.5
- Pillow (for image handling)
- Python 3.11

## Project Structure

```
API/
├── API/
│   ├── settings.py       # Project settings
│   ├── urls.py           # Main URL configuration
│   ├── wsgi.py           # WSGI configuration
│   └── asgi.py           # ASGI configuration
├── store/
│   ├── models.py         # Database models
│   ├── serializers.py    # DRF serializers
│   ├── views.py          # API viewsets
│   ├── urls.py           # App URL configuration
│   ├── admin.py          # Admin configuration
│   └── migrations/       # Database migrations
├── manage.py             # Django management script
└── db.sqlite3            # SQLite database
```

## Development

### Running Tests
```bash
python manage.py test store
```

### Creating a New Migration
```bash
python manage.py makemigrations store
```

### Applying Migrations
```bash
python manage.py migrate
```

## Production Deployment

For production deployment:

1. Set `DEBUG = False` in settings.py
2. Set a strong `SECRET_KEY`
3. Configure `ALLOWED_HOSTS`
4. Use a production database (PostgreSQL recommended)
5. Set up proper CORS allowed origins
6. Use a production-grade WSGI server (Gunicorn, uWSGI)
7. Configure static file serving
8. Set up SSL/TLS certificates
9. Configure environment variables

## License

MIT License

## Support

For issues or questions, please create an issue in the repository.
