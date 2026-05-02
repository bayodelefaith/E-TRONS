# E-Trons E-Commerce API - Quick Start Guide

## 🚀 What's Included

Your e-commerce API is ready to use! The project includes:

### **8 Core Models**
1. **Category** - Product categories with images
2. **Product** - Electronics with brand, SKU, warranty, ratings
3. **Cart** - Shopping cart per user
4. **CartItem** - Items in cart with quantities
5. **Order** - Complete order management with status tracking
6. **OrderItem** - Items ordered with price snapshots
7. **Review** - Product reviews with ratings
8. **WishlistItem** - Save favorite products

### **Comprehensive API Routes**
- ✅ Categories (list, detail, create, update, delete)
- ✅ Products (full CRUD + search/filter/sort)
- ✅ Shopping cart (add, update, remove, clear)
- ✅ Orders (create from cart, cancel, track)
- ✅ Reviews (create, list, update, delete)
- ✅ Wishlists (add, remove, move to cart)

## 🛠️ Quick Commands

### Start the server
```bash
cd API
python manage.py runserver
```

### Access the API
```
Base URL: http://localhost:8000/api/v1/
Admin: http://localhost:8000/admin/
```

### Default credentials
- **Username**: admin
- **Password**: (set during superuser creation)

## 📚 Example API Calls

### Get all products
```bash
curl http://localhost:8000/api/v1/products/
```

### Search products
```bash
curl "http://localhost:8000/api/v1/products/?search=laptop"
```

### Add to cart (authenticated)
```bash
curl -X POST http://localhost:8000/api/v1/cart/ \
  -H "Content-Type: application/json" \
  -d '{"product_id": 1, "quantity": 1}'
```

### Create order (authenticated)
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

## 📊 Admin Features

1. Manage products and categories
2. View and process orders
3. Monitor customer reviews
4. Track inventory and stock
5. Manage users and permissions

## 🔐 Security Features

- **CORS enabled** for specified origins
- **Rate limiting** (100/hour for anon, 1000/hour for users)
- **Permission-based access** (AllowAny, IsAuthenticated, IsAdminUser)
- **JWT & Session authentication** support

## 📁 Project Structure

```
API/
├── store/
│   ├── models.py         # 8 database models
│   ├── serializers.py    # API serializers
│   ├── views.py          # 6 ViewSets
│   ├── urls.py           # API routing
│   └── admin.py          # Admin configuration
├── API/
│   ├── settings.py       # REST framework config
│   ├── urls.py           # Main routing
│   └── wsgi.py           # Deployment config
└── manage.py
```

## ⚙️ Key Features

✅ **Product Management**: Full CRUD for electronics with reviews
✅ **Stock Tracking**: Real-time inventory management
✅ **Shopping Cart**: Persistent per-user carts
✅ **Order Management**: Status tracking and shipping
✅ **Review System**: 5-star ratings with verification
✅ **Wishlist**: Save products for later
✅ **Search & Filter**: By category, brand, price, ratings
✅ **Admin Dashboard**: Django admin portal
✅ **Image Upload**: Support for product/category images
✅ **API Documentation**: Full browsable API at each endpoint

## 🧪 Test the API

1. Visit: `http://localhost:8000/api/v1/products/`
2. Use the browsable API interface
3. Create test data via the admin panel
4. Make authenticated requests as needed

## 📝 Next Steps

### Add Sample Data
Access admin: `http://localhost:8000/admin/`
- Create categories
- Add products
- Set pricing and stock

### Customize
Edit models in `store/models.py` for additional fields
Add business logic in `store/views.py`
Configure CORS origins in `settings.py`

### Deploy
See README.md for production deployment steps

## 🤝 API Response Format

All responses follow REST standards:
```json
{
  "count": 10,
  "next": "...",
  "previous": null,
  "results": [...]
}
```

Errors:
```json
{
  "error": "Description",
  "detail": "Additional info"
}
```

## ✨ Status

✅ Server running at http://localhost:8000
✅ Database created with SQLite
✅ All migrations applied
✅ Admin user created
✅ API endpoints tested and working

**Your e-commerce API is ready to go!** 🎉
