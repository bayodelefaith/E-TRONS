# E-Trons Frontend - React E-Commerce Store

A modern React-based frontend for the E-Trons electronics e-commerce API. Provides a complete user interface for browsing products, managing shopping carts, placing orders, and reading/writing reviews.

## Features

✨ **Product Browsing**
- Browse all electronic products
- Search and filter by category, brand, and price
- Sort by rating, price, date, and name
- View detailed product information

🛒 **Shopping Cart**
- Add/remove items from cart
- Update quantities in real-time
- View cart summary with totals
- Persistent cart management

📦 **Order Management**
- Create orders from cart items
- Enter shipping address
- Track order status (pending → shipped → delivered)
- Cancel pending orders
- View order history with details

❤️ **Wishlist**
- Add products to wishlist
- Move wishlist items to cart
- Manage saved items

⭐ **Reviews**
- Read product reviews from other users
- Leave 5-star reviews with comments
- See verified purchase indicators
- View review timestamps

🏷️ **Categories**
- Browse products by category
- View category product counts
- Easy navigation

## Tech Stack

- **React 18.2.0** - UI Library
- **React Router DOM 6.14.0** - Client-side routing
- **Axios 1.4.0** - HTTP client for API calls
- **CSS3** - Custom styling with responsive design

## Project Structure

```
frontend/
├── public/
│   └── index.html          # HTML entry point
├── src/
│   ├── components/
│   │   ├── Header.js       # Navigation header
│   │   └── ProductCard.js  # Product card component
│   ├── pages/
│   │   ├── HomePage.js           # Products listing & search
│   │   ├── ProductDetailPage.js  # Product details & reviews
│   │   ├── CartPage.js           # Shopping cart & checkout
│   │   ├── OrdersPage.js         # Order history & tracking
│   │   ├── WishlistPage.js       # Wishlist management
│   │   └── CategoriesPage.js     # Category browsing
│   ├── services/
│   │   └── api.js                # API client & service functions
│   ├── context/
│   │   └── CartContext.js        # Cart state management
│   ├── styles/
│   │   └── index.css             # Global styles
│   ├── App.js                    # Main app component
│   └── index.js                  # React entry point
├── package.json            # Dependencies
└── .env.example           # Environment variables template
```

## Installation

### Prerequisites
- Node.js 14+ and npm

### Setup

1. **Navigate to frontend directory:**
```bash
cd frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create `.env` file:**
```bash
cp .env.example .env
```

4. **Configure API URL (if different from default):**
Edit `.env` and set `REACT_APP_API_URL` to your backend API URL:
```
REACT_APP_API_URL=http://localhost:8000/api/v1
```

## Running the Application

### Development Mode
```bash
npm start
```

The app will open at `http://localhost:3000` with hot reload enabled.

### Production Build
```bash
npm build
```

## Usage

### Browsing Products
1. Visit the home page to see all products
2. Use filters to narrow by category or search
3. Sort by price, rating, or date

### Shopping
1. Click "Add to Cart" on any product
2. View cart by clicking the cart icon
3. Update quantities or remove items
4. Enter shipping address
5. Click "Place Order"

### Viewing Orders
1. Click "Orders" in the header
2. Filter by status
3. View tracking information
4. Cancel pending orders if needed

### Managing Wishlist
1. Click the heart icon on products to save
2. View all saved items under "Wishlist"
3. Move items to cart or remove

### Leaving Reviews
1. Visit product detail page
2. Scroll to reviews section
3. Rate and comment on the product
4. Submit to share your experience

## API Integration

The frontend connects to the Django REST API with the following endpoints:

**Products:** GET `/api/v1/products/` (with filters)
**Product Details:** GET `/api/v1/products/{id}/`
**Categories:** GET `/api/v1/categories/`
**Cart:** POST `/api/v1/cart/`
**Orders:** GET/POST `/api/v1/orders/`
**Reviews:** GET/POST `/api/v1/reviews/`
**Wishlist:** GET/POST `/api/v1/wishlist/`

See API documentation for complete endpoint reference.

## Styling

The frontend uses custom CSS with:
- CSS Grid for responsive layouts
- Flexbox for component alignment
- CSS variables for theming
- Mobile-first responsive design
- Smooth transitions and animations

### Color Scheme
- **Primary:** #1976d2 (Blue)
- **Success:** #4caf50 (Green)
- **Danger:** #f44336 (Red)
- **Warning:** #ff9800 (Orange)

## State Management

Cart state is managed using React Context API:
- `useCart()` hook for accessing cart data
- Automatic API sync
- Real-time cart updates

## Error Handling

- User-friendly error messages
- API error response handling
- Graceful fallbacks for missing data
- Loading states for async operations

## Performance

- Lazy loading components
- Optimized re-renders
- Efficient API calls
- Image optimization

## Browser Support

- Chrome (latest)
- Firefox (latest)  
- Safari (latest)
- Edge (latest)

## Responsive Design

- Mobile-first approach
- Breakpoints for tablets and desktops
- Touch-friendly buttons and inputs
- Optimized layouts for all screen sizes

## Environment Variables

```
REACT_APP_API_URL    # Backend API base URL (default: http://localhost:8000/api/v1)
```

## Deployment

### Build for Production
```bash
npm run build
```

This creates an optimized build in the `build/` directory.

### Deploy to Static Hosting
The build folder can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- AWS S3
- Any static web hosting service

### Configure CORS
Ensure your backend allows requests from your frontend domain.

## Troubleshooting

**API Connection Issues:**
- Check if backend is running at `REACT_APP_API_URL`
- Verify CORS settings on backend
- Check browser console for errors

**Cart Not Persisting:**
- Ensure API authentication is working
- Check browser localStorage
- Verify backend cart endpoint

**Styling Not Loading:**
- Clear browser cache
- Check CSS file imports
- Verify build process completed

## Future Enhancements

- User authentication (login/register)
- Payment integration
- Admin dashboard
- Advanced filtering and facets
- Product recommendations
- Wishlist sharing
- Social features
- Dark mode
- Multi-language support

## Contributing

Feel free to submit issues and enhancement requests.

## License

MIT License

## Support

For issues or questions, please refer to the API documentation or create an issue in the repository.
