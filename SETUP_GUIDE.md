# E-Trons Full Stack Setup Guide

Complete setup instructions for running the E-Trons e-commerce platform with both Django backend and React frontend.

## 📋 Prerequisites

### Required
- **Python 3.8+** for Django backend
- **Node.js 14+** and npm for React frontend
- **Two Terminal Windows** (one for backend, one for frontend)

### Optional
- Git for version control
- Postman or curl for API testing
- VS Code or your preferred code editor

## 🚀 Quick Start (5 Minutes)

### Terminal 1 - Backend

```bash
# Navigate to API directory
cd API

# Start Django development server
python manage.py runserver
```

Server will be available at: **http://localhost:8000**

### Terminal 2 - Frontend

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies (first time only)
npm install

# Start React development server
npm start
```

App will automatically open at: **http://localhost:3000**

That's it! Both are now running and connected.

## 📚 Detailed Setup Instructions

### Step 1: Backend Setup

#### 1.1 Navigate to Backend Directory
```bash
cd PATH/TO/E-TRONS/API
```

#### 1.2 Create Virtual Environment (Optional)
```bash
# Windows
python -m venv venv
venv\Scripts\activate

# macOS/Linux
python3 -m venv venv
source venv/bin/activate
```

#### 1.3 Install Backend Dependencies
```bash
pip install -r requirements.txt
```

#### 1.4 Run Migrations
```bash
python manage.py migrate
```

#### 1.5 Create Superuser (Admin)
```bash
python manage.py createsuperuser
```

Follow prompts to create admin account.

#### 1.6 Start Backend Server
```bash
python manage.py runserver
```

**Backend is now running at:**
- API: http://localhost:8000/api/v1/
- Admin: http://localhost:8000/admin/
- API Docs: http://localhost:8000/api/v1/products/

### Step 2: Frontend Setup

#### 2.1 Navigate to Frontend Directory
```bash
cd PATH/TO/E-TRONS/frontend
```

#### 2.2 Install Frontend Dependencies
```bash
npm install
```

This will install React, React Router, Axios, and other dependencies.

#### 2.3 Configure Environment Variables
```bash
cp .env.example .env
```

Default configuration already included. Edit if your API is on a different URL.

#### 2.4 Start Frontend Server
```bash
npm start
```

**Frontend will automatically open at:**
http://localhost:3000

## 🧪 Testing the Full Stack

### 1. Verify Backend
```bash
curl http://localhost:8000/api/v1/products/
```

Expected response:
```json
{
  "count": 0,
  "next": null,
  "previous": null,
  "results": []
}
```

### 2. Access Admin Panel
1. Go to http://localhost:8000/admin/
2. Login with superuser credentials
3. Add sample products:
   - Create categories
   - Add products to categories
   - Set prices and stock quantities

### 3. Browse Frontend
1. Go to http://localhost:3000
2. Browse products
3. Add items to cart
4. Proceed to checkout

## 🛠️ Adding Sample Data

### Via Admin Panel (Easiest)

1. **Login to Admin:**
   - URL: http://localhost:8000/admin/
   - Use superuser credentials

2. **Add Category:**
   - Click "Categories"
   - Click "Add Category"
   - Enter name, description
   - Save

3. **Add Products:**
   - Click "Products"
   - Click "Add Product"
   - Fill details:
     - Name: "Gaming Laptop"
     - Category: Select category
     - Brand: "ASUS"
     - Price: 1299.99
     - Stock: 10
     - SKU: "ASUS-GL502"
   - Save

4. **Repeat** for more products

### Via API (Advanced)

```bash
# Add category
curl -X POST http://localhost:8000/api/v1/categories/ \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Laptops",
    "description": "Portable computing devices"
  }'

# Add product (requires admin authentication)
curl -X POST http://localhost:8000/api/v1/products/ \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "name": "Gaming Laptop",
    "category": 1,
    "brand": "ASUS",
    "price": "1299.99",
    "stock": 10,
    "sku": "ASUS-GL502"
  }'
```

## 📊 Architecture Overview

```
┌─────────────────────────────────────────────┐
│         React Frontend (Port 3000)         │
│  ├─ Product Listing                         │
│  ├─ Product Details                         │
│  ├─ Shopping Cart                           │
│  ├─ Orders                                  │
│  ├─ Wishlist                                │
│  └─ Reviews                                 │
└──────────────┬──────────────────────────────┘
               │ HTTP Requests (Axios)
               │ REST API Calls
               │
┌──────────────┴──────────────────────────────┐
│     Django REST API (Port 8000/api/v1/)    │
│  ├─ Categories                              │
│  ├─ Products (CRUD)                         │
│  ├─ Cart Management                         │
│  ├─ Orders                                  │
│  ├─ Reviews                                 │
│  ├─ Wishlist                                │
│  └─ Admin Dashboard                         │
└──────────────┬──────────────────────────────┘
               │ Database Queries
               │ ORM (Django ORM)
               │
┌──────────────┴──────────────────────────────┐
│       SQLite3 Database (db.sqlite3)         │
│  ├─ Products Table                          │
│  ├─ Categories Table                        │
│  ├─ Orders Table                            │
│  ├─ Reviews Table                           │
│  └─ Other Tables                            │
└─────────────────────────────────────────────┘
```

## 🔌 API Endpoints Summary

### Products
- `GET /api/v1/products/` - List products (with search/filter)
- `GET /api/v1/products/{id}/` - Product detail
- `POST /api/v1/products/` - Create (admin only)
- `PUT /api/v1/products/{id}/` - Update (admin only)
- `DELETE /api/v1/products/{id}/` - Delete (admin only)

### Shopping
- `GET /api/v1/cart/` - Get user's cart
- `POST /api/v1/cart/` - Add to cart
- `POST /api/v1/orders/` - Create order
- `GET /api/v1/orders/` - List user's orders

### Reviews & Wishlist
- `GET /api/v1/reviews/` - List reviews
- `POST /api/v1/products/{id}/add_review/` - Add review
- `GET /api/v1/wishlist/` - Get wishlist
- `POST /api/v1/wishlist/` - Add to wishlist

## 🌐 Frontend Pages

| Route | Description |
|-------|-------------|
| `/` | Home - Browse products |
| `/product/{id}` | Product detail with reviews |
| `/cart` | Shopping cart & checkout |
| `/orders` | Order history |
| `/wishlist` | Saved items |
| `/categories` | Browse by category |

## ⚙️ Configuration

### Backend Settings (API/settings.py)

```python
# Django settings
DEBUG = True
DATABASES = {'default': {'ENGINE': 'django.db.backends.sqlite3'}}

# REST Framework
REST_FRAMEWORK = {
    'DEFAULT_PAGINATION_CLASS': 'rest_framework.pagination.PageNumberPagination',
    'PAGE_SIZE': 10,
}

# CORS
CORS_ALLOWED_ORIGINS = ['http://localhost:3000', 'http://127.0.0.1:3000']
```

### Frontend Environment (frontend/.env)

```
REACT_APP_API_URL=http://localhost:8000/api/v1
```

## 🐛 Troubleshooting

### Backend Issues

**Port 8000 already in use:**
```bash
python manage.py runserver 8001
```

**Import errors:**
```bash
pip install -r requirements.txt --upgrade
```

**Database errors:**
```bash
python manage.py migrate
python manage.py migrate --run-syncdb
```

### Frontend Issues

**Port 3000 already in use:**
```bash
npm start -- --port 3001
```

**Dependencies error:**
```bash
rm -rf node_modules package-lock.json
npm install
```

**API connection error:**
- Check backend is running
- Verify REACT_APP_API_URL in .env
- Check browser console for CORS errors
- Verify backend CORS settings

### General Issues

**Products not showing:**
- Login to admin and add products
- Check browser Network tab for API responses
- Verify API returns data

**Cart not working:**
- Clear browser cache
- Check browser console
- Verify localStorage is enabled

**Can't login/checkout:**
- Ensure backend is running
- Check API is accessible
- Verify authentication headers

## 📦 Deployment Checklist

### Backend Deployment
- [ ] Set `DEBUG = False` in settings.py
- [ ] Set strong `SECRET_KEY`
- [ ] Configure `ALLOWED_HOSTS`
- [ ] Use production database (PostgreSQL)
- [ ] Set up environment variables
- [ ] Deploy with production WSGI server (Gunicorn)
- [ ] Configure SSL/TLS certificates
- [ ] Set up static file serving
- [ ] Enable CORS for production domains

### Frontend Deployment
- [ ] Build production bundle: `npm run build`
- [ ] Test build locally
- [ ] Configure API URL for production
- [ ] Deploy build/ folder to hosting
- [ ] Set up CI/CD pipeline
- [ ] Configure domain and SSL
- [ ] Set up analytics

## 📚 Additional Resources

- [Django Documentation](https://docs.djangoproject.com/)
- [Django REST Framework](https://www.django-rest-framework.org/)
- [React Documentation](https://react.dev/)
- [Axios Documentation](https://axios-http.com/)

## 🎯 Next Steps

1. **Customize:** Modify components and styles to match your brand
2. **Extend:** Add more features (payments, reviews, ratings)
3. **Test:** Write unit and integration tests
4. **Optimize:** Implement caching, CDN, and performance improvements
5. **Deploy:** Move to production environment

## 💡 Tips

- Use React DevTools browser extension for debugging
- Enable Django Debug Toolbar for backend profiling
- Use Postman for API testing
- Keep backend running during development
- Hot reload works on both backend and frontend

## 🤝 Support

For issues:
1. Check logs in terminal
2. Review browser console (DevTools)
3. Check API responses (Network tab)
4. Read error messages carefully

## 📝 Notes

- First request to API might take a moment
- SQLite is fine for development, use PostgreSQL for production
- Images are stored in `media/` directory
- User sessions managed via Django
- Cart persists per user session

---

**Enjoy your E-Trons e-commerce platform!** 🚀
