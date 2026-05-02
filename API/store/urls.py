from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    CategoryViewSet, ProductViewSet, ReviewViewSet,
    CartViewSet, OrderViewSet, WishlistViewSet,
    RegisterView, GoogleLoginView
)
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

# Create a router and register viewsets
router = DefaultRouter()
router.register(r'categories', CategoryViewSet, basename='category')
router.register(r'products', ProductViewSet, basename='product')
router.register(r'reviews', ReviewViewSet, basename='review')
router.register(r'orders', OrderViewSet, basename='order')

# Register non-standard ViewSets (those with custom routes)
cart = CartViewSet.as_view({
    'get': 'get_cart',
    'post': 'add_item',
})
cart_update = CartViewSet.as_view({
    'post': 'update_item',
})
cart_remove = CartViewSet.as_view({
    'post': 'remove_item',
})
cart_clear = CartViewSet.as_view({
    'post': 'clear_cart',
})

wishlist_get = WishlistViewSet.as_view({
    'get': 'get_wishlist',
    'post': 'add_item',
})
wishlist_remove = WishlistViewSet.as_view({
    'post': 'remove_item',
})
wishlist_move = WishlistViewSet.as_view({
    'post': 'move_to_cart',
})

urlpatterns = [
    # Auth routes
    path('token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('register/', RegisterView.as_view(), name='register'),
    path('google-login/', GoogleLoginView.as_view(), name='google_login'),
    
    # Standard routes via router
    path('', include(router.urls)),
    
    # Cart routes
    path('cart/', cart, name='cart-get'),
    path('cart/update/', cart_update, name='cart-update'),
    path('cart/remove/', cart_remove, name='cart-remove'),
    path('cart/clear/', cart_clear, name='cart-clear'),
    
    # Wishlist routes
    path('wishlist/', wishlist_get, name='wishlist'),
    path('wishlist/remove/', wishlist_remove, name='wishlist-remove'),
    path('wishlist/move-to-cart/', wishlist_move, name='wishlist-move-to-cart'),
]
