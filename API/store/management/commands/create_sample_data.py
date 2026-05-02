from django.core.management.base import BaseCommand
from store.models import Category, Product, Review
from django.contrib.auth.models import User
from decimal import Decimal


class Command(BaseCommand):
    help = 'Create sample data for the e-commerce store'

    def handle(self, *args, **options):
        # Create test user for reviews
        test_user, created = User.objects.get_or_create(
            username='testuser',
            defaults={
                'email': 'test@example.com',
                'first_name': 'Test',
                'last_name': 'User'
            }
        )
        if created:
            test_user.set_password('password123')
            test_user.save()
            self.stdout.write(
                self.style.SUCCESS('✓ Created test user: testuser')
            )
        else:
            self.stdout.write('  Test user already exists')
        # Create Categories
        categories_data = [
            {
                'name': 'Laptops',
                'description': 'Portable computing devices for work and entertainment'
            },
            {
                'name': 'Smartphones',
                'description': 'Mobile devices with cutting-edge technology'
            },
            {
                'name': 'Accessories',
                'description': 'Essential gadgets and peripherals for your devices'
            },
            {
                'name': 'Gaming',
                'description': 'High-performance gaming gear and consoles'
            },
        ]

        categories = {}
        for cat_data in categories_data:
            cat, created = Category.objects.get_or_create(**cat_data)
            categories[cat.name] = cat
            if created:
                self.stdout.write(
                    self.style.SUCCESS(f'✓ Created category: {cat.name}')
                )
            else:
                self.stdout.write(f'  Category already exists: {cat.name}')

        # Create Products
        products_data = [
            # Laptops
            {
                'category': categories['Laptops'],
                'name': 'MacBook Pro 14"',
                'description': 'Powerful laptop with Apple M3 chip, perfect for professionals',
                'brand': 'Apple',
                'model': 'MacBook Pro 14-inch',
                'sku': 'MBPRO-14-M3-001',
                'price': Decimal('1999.99'),
                'stock': 15,
                'warranty_months': 12,
            },
            {
                'category': categories['Laptops'],
                'name': 'Dell XPS 15',
                'description': 'Premium Windows laptop with stunning display',
                'brand': 'Dell',
                'model': 'XPS 15 9530',
                'sku': 'DELL-XPS-15-001',
                'price': Decimal('1799.99'),
                'stock': 12,
                'warranty_months': 12,
            },
            {
                'category': categories['Laptops'],
                'name': 'ThinkPad X1 Carbon',
                'description': 'Business ultrabook with exceptional keyboard',
                'brand': 'Lenovo',
                'model': 'ThinkPad X1 Carbon Gen 11',
                'sku': 'LENOVO-X1-11-001',
                'price': Decimal('1499.99'),
                'stock': 20,
                'warranty_months': 24,
            },

            # Smartphones
            {
                'category': categories['Smartphones'],
                'name': 'iPhone 15 Pro',
                'description': 'Latest iPhone with advanced camera system',
                'brand': 'Apple',
                'model': 'iPhone 15 Pro Max',
                'sku': 'IPHONE-15-PRO-001',
                'price': Decimal('1199.99'),
                'stock': 30,
                'warranty_months': 12,
            },
            {
                'category': categories['Smartphones'],
                'name': 'Samsung Galaxy S24',
                'description': 'Flagship Android phone with AI features',
                'brand': 'Samsung',
                'model': 'Galaxy S24 Ultra',
                'sku': 'SAMSUNG-S24-ULTRA-001',
                'price': Decimal('1299.99'),
                'stock': 25,
                'warranty_months': 12,
            },
            {
                'category': categories['Smartphones'],
                'name': 'Google Pixel 8',
                'description': 'Pure Android experience with Google Tensor chip',
                'brand': 'Google',
                'model': 'Pixel 8 Pro',
                'sku': 'GOOGLE-PIXEL-8-001',
                'price': Decimal('999.99'),
                'stock': 18,
                'warranty_months': 12,
            },

            # Accessories
            {
                'category': categories['Accessories'],
                'name': 'USB-C Hub 7-in-1',
                'description': 'Multi-port hub with HDMI, USB 3.0, SD card reader',
                'brand': 'Anker',
                'model': 'PowerExpand Elite 7-in-1',
                'sku': 'ANKER-HUB-001',
                'price': Decimal('49.99'),
                'stock': 100,
                'warranty_months': 24,
            },
            {
                'category': categories['Accessories'],
                'name': 'AirPods Pro',
                'description': 'Wireless earbuds with active noise cancellation',
                'brand': 'Apple',
                'model': 'AirPods Pro (2nd Gen)',
                'sku': 'AIRPODS-PRO-2-001',
                'price': Decimal('249.99'),
                'stock': 50,
                'warranty_months': 12,
            },
            {
                'category': categories['Accessories'],
                'name': 'Wireless Charging Pad',
                'description': 'Fast wireless charging pad for compatible devices',
                'brand': 'Belkin',
                'model': 'BoostCharge Pro 15W',
                'sku': 'BELKIN-CHARGE-001',
                'price': Decimal('39.99'),
                'stock': 75,
                'warranty_months': 24,
            },

            # Gaming
            {
                'category': categories['Gaming'],
                'name': 'PlayStation 5',
                'description': 'Next-gen gaming console with stunning graphics',
                'brand': 'Sony',
                'model': 'PS5 Digital Edition',
                'sku': 'PS5-DIGITAL-001',
                'price': Decimal('499.99'),
                'stock': 10,
                'warranty_months': 12,
            },
            {
                'category': categories['Gaming'],
                'name': 'Xbox Series X',
                'description': 'Most powerful gaming console ever made',
                'brand': 'Microsoft',
                'model': 'Xbox Series X',
                'sku': 'XBOX-SERIES-X-001',
                'price': Decimal('499.99'),
                'stock': 8,
                'warranty_months': 12,
            },
            {
                'category': categories['Gaming'],
                'name': 'Gaming Laptop ASUS ROG',
                'description': 'High-performance gaming machine with RTX GPU',
                'brand': 'ASUS',
                'model': 'ROG Zephyrus G14',
                'sku': 'ASUS-ROG-G14-001',
                'price': Decimal('1899.99'),
                'stock': 6,
                'warranty_months': 24,
            },
        ]

        products = {}
        for prod_data in products_data:
            prod, created = Product.objects.get_or_create(
                sku=prod_data['sku'],
                defaults=prod_data
            )
            products[prod.sku] = prod
            if created:
                self.stdout.write(
                    self.style.SUCCESS(f'✓ Created product: {prod.name}')
                )
            else:
                self.stdout.write(f'  Product already exists: {prod.name}')

        # Create Sample Reviews
        review_data = [
            {
                'product': products['MBPRO-14-M3-001'],
                'user': test_user,
                'rating': 5,
                'title': 'Excellent laptop!',
                'comment': 'Very fast and reliable. Worth every penny.',
            },
            {
                'product': products['MBPRO-14-M3-001'],
                'user': test_user,
                'rating': 5,
                'title': 'Amazing build quality',
                'comment': 'Best Mac ever! Performance is incredible.',
            },
            {
                'product': products['IPHONE-15-PRO-001'],
                'user': test_user,
                'rating': 5,
                'title': 'Camera quality is incredible',
                'comment': 'Very happy with this phone.',
            },
            {
                'product': products['IPHONE-15-PRO-001'],
                'user': test_user,
                'rating': 4,
                'title': 'Great phone, but expensive',
                'comment': 'Still recommend it.',
            },
            {
                'product': products['DELL-XPS-15-001'],
                'user': test_user,
                'rating': 4,
                'title': 'Solid laptop for professionals',
                'comment': 'Beautiful display.',
            },
            {
                'product': products['PS5-DIGITAL-001'],
                'user': test_user,
                'rating': 5,
                'title': 'Gaming on this console is mind-blowing',
                'comment': 'Highly recommended!',
            },
        ]

        for rev_data in review_data:
            rev, created = Review.objects.get_or_create(**rev_data)
            if created:
                self.stdout.write(
                    self.style.SUCCESS(
                        f'✓ Created review ({rev.rating}★) for {rev.product.name}'
                    )
                )
            else:
                self.stdout.write(f'  Review already exists for {rev.product.name}')

        self.stdout.write(
            self.style.SUCCESS('\n✓ Sample data creation completed successfully!')
        )
