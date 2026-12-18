const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

const products = [
  // Coffee (6 products)
  {
    name: 'Espresso',
    category: 'Coffee',
    description: 'A strong, concentrated coffee shot brewed under high pressure. Rich flavor in every sip.',
    price: 90,
    image: 'https://images.unsplash.com/photo-1514432251449-06c047b4b16f?w=500&auto=format&fit=crop',
    rating: 4.7,
    available: true,
  },
  {
    name: 'Cappuccino',
    category: 'Coffee',
    description: 'A classic Italian coffee drink made with espresso, steamed milk, and foam. Light, frothy, and perfectly balanced.',
    price: 120,
    image: 'https://images.unsplash.com/photo-1572119865024-b2c383f52ae9?w=500&auto=format&fit=crop',
    rating: 4.5,
    available: true,
  },
  {
    name: 'Latte',
    category: 'Coffee',
    description: 'Smooth and creamy espresso with steamed milk, topped with a layer of rich foam.',
    price: 130,
    image: 'https://images.unsplash.com/photo-1578992597313-f5848d5ac8c28?w=500&auto=format&fit=crop',
    rating: 4.4,
    available: true,
  },
  {
    name: 'Americano',
    category: 'Coffee',
    description: 'Espresso diluted with hot water for a smooth, rich flavor similar to drip coffee.',
    price: 100,
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500&auto=format&fit=crop',
    rating: 4.2,
    available: true,
  },
  {
    name: 'Mocha',
    category: 'Coffee',
    description: 'Espresso blended with steamed milk and rich chocolate syrup, topped with whipped cream.',
    price: 150,
    image: 'https://images.unsplash.com/photo-1510591509098-4f1421c7d7c8?w=500&auto=format&fit=crop',
    rating: 4.6,
    available: true,
  },
  {
    name: 'Flat White',
    category: 'Coffee',
    description: 'Double shot of espresso with velvety microfoam milk. Stronger coffee flavor than a latte.',
    price: 140,
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500&auto=format&fit=crop',
    rating: 4.5,
    available: true,
  },

  // Cold Coffee (4 products)
  {
    name: 'Cold Coffee',
    category: 'Cold Coffee',
    description: 'Refreshing chilled coffee served over ice. Perfect for hot summer days.',
    price: 140,
    image: 'https://images.unsplash.com/photo-1513648765533-2e8f41b6d3d7?w=500&auto=format&fit=crop',
    rating: 4.3,
    available: true,
  },
  {
    name: 'Iced Latte',
    category: 'Cold Coffee',
    description: 'Espresso with cold milk over ice. Smooth, creamy, and refreshing.',
    price: 150,
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=500&auto=format&fit=crop',
    rating: 4.4,
    available: true,
  },
  {
    name: 'Chocolate Frappe',
    category: 'Cold Coffee',
    description: 'Blended iced coffee with chocolate syrup, milk, and ice. Topped with whipped cream.',
    price: 170,
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500&auto=format&fit=crop',
    rating: 4.5,
    available: true,
  },
  {
    name: 'Caramel Frappe',
    category: 'Cold Coffee',
    description: 'Creamy blended iced coffee with caramel sauce, milk, and ice. Sweet and indulgent.',
    price: 180,
    image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=500&auto=format&fit=crop',
    rating: 4.6,
    available: true,
  },

  // Tea (4 products)
  {
    name: 'Masala Tea',
    category: 'Tea',
    description: 'Traditional Indian spiced tea with cardamom, ginger, and aromatic spices.',
    price: 40,
    image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=500&auto=format&fit=crop',
    rating: 4.3,
    available: true,
  },
  {
    name: 'Green Tea',
    category: 'Tea',
    description: 'Pure and refreshing green tea rich in antioxidants. Light and soothing.',
    price: 60,
    image: 'https://images.unsplash.com/photo-1627435601367-ec255d9a9f9e?w=500&auto=format&fit=crop',
    rating: 4.2,
    available: true,
  },
  {
    name: 'Ginger Tea',
    category: 'Tea',
    description: 'Warming tea infused with fresh ginger. Perfect for digestion and immunity.',
    price: 50,
    image: 'https://images.unsplash.com/photo-1556881286-fc6915169721?w=500&auto=format&fit=crop',
    rating: 4.1,
    available: true,
  },
  {
    name: 'Lemon Tea',
    category: 'Tea',
    description: 'Light black tea infused with fresh lemon. Refreshing and citrusy.',
    price: 50,
    image: 'https://images.unsplash.com/photo-1558961278-4c4d7c7f4b4f?w=500&auto=format&fit=crop',
    rating: 4.0,
    available: true,
  },

  // Snacks (4 products)
  {
    name: 'French Fries',
    category: 'Snacks',
    description: 'Crispy golden french fries seasoned with sea salt and herbs. Irresistibly crunchy.',
    price: 90,
    image: 'https://images.unsplash.com/photo-1576202738099-0dd6a2b0c5ea?w=500&auto=format&fit=crop',
    rating: 3.9,
    available: true,
  },
  {
    name: 'Peri Peri Fries',
    category: 'Snacks',
    description: 'Crispy fries tossed in spicy peri peri seasoning. A fiery twist on a classic.',
    price: 120,
    image: 'https://images.unsplash.com/photo-1630383854827-7c5e5e8b8b8b?w=500&auto=format&fit=crop',
    rating: 4.2,
    available: true,
  },
  {
    name: 'Garlic Bread',
    category: 'Snacks',
    description: 'Toasted bread slathered with garlic herb butter. Warm, aromatic, and buttery.',
    price: 110,
    image: 'https://images.unsplash.com/photo-1573140247632-2f4b8b8b8b8b?w=500&auto=format&fit=crop',
    rating: 4.4,
    available: true,
  },
  {
    name: 'Veg Nuggets',
    category: 'Snacks',
    description: 'Crispy vegetable nuggets with a golden crust. Served with tangy dipping sauce.',
    price: 130,
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=500&auto=format&fit=crop',
    rating: 4.1,
    available: true,
  },

  // Sandwiches (4 products)
  {
    name: 'Veg Sandwich',
    category: 'Sandwiches',
    description: 'Fresh vegetable sandwich with crisp lettuce, tomatoes, onions, and flavorful herbs.',
    price: 100,
    image: 'https://images.unsplash.com/photo-1546069901-886172304c2d?w=500&auto=format&fit=crop',
    rating: 4.1,
    available: true,
  },
  {
    name: 'Cheese Sandwich',
    category: 'Sandwiches',
    description: 'Grilled sandwich with melted cheddar and mozzarella cheese. Gooey and delicious.',
    price: 130,
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&auto=format&fit=crop',
    rating: 4.3,
    available: true,
  },
  {
    name: 'Grilled Sandwich',
    category: 'Sandwiches',
    description: 'Perfectly grilled sandwich with mixed vegetables and cheese. Crispy outside, melty inside.',
    price: 140,
    image: 'https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=500&auto=format&fit=crop',
    rating: 4.2,
    available: true,
  },
  {
    name: 'Paneer Sandwich',
    category: 'Sandwiches',
    description: 'Grilled sandwich with spiced paneer, onions, and mint chutney. Protein-packed delight.',
    price: 160,
    image: 'https://images.unsplash.com/photo-1603046891720-3d8b8b8b8b8b?w=500&auto=format&fit=crop',
    rating: 4.4,
    available: true,
  },

  // Burgers (3 products)
  {
    name: 'Veg Burger',
    category: 'Burgers',
    description: 'Juicy veggie patty with fresh toppings, melted cheese, and our special sauce in a soft bun.',
    price: 150,
    image: 'https://images.unsplash.com/photo-1505254888015-3aefc0f2b5af?w=500&auto=format&fit=crop',
    rating: 4.2,
    available: true,
  },
  {
    name: 'Cheese Burger',
    category: 'Burgers',
    description: 'Double cheese burger with crisp lettuce, tomato, onion, and signature sauce.',
    price: 170,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop',
    rating: 4.4,
    available: true,
  },
  {
    name: 'Paneer Burger',
    category: 'Burgers',
    description: 'Spiced paneer patty with mint mayo, pickled onions, and fresh greens. Indian twist on a classic.',
    price: 180,
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=500&auto=format&fit=crop',
    rating: 4.3,
    available: true,
  },

  // Desserts (4 products)
  {
    name: 'Brownie',
    category: 'Desserts',
    description: 'Fudgy chocolate brownie with a perfect crust and gooey interior. Pairs great with coffee.',
    price: 100,
    image: 'https://images.unsplash.com/photo-1605454955036-5b0c6d2eaf5a?w=500&auto=format&fit=crop',
    rating: 4.3,
    available: true,
  },
  {
    name: 'Chocolate Cake',
    category: 'Desserts',
    description: 'Rich and moist chocolate cake layered with creamy chocolate ganache. A dessert lover\'s dream.',
    price: 120,
    image: 'https://images.unsplash.com/photo-1578992597313-f5848d5ac8c28?w=500&auto=format&fit=crop',
    rating: 4.6,
    available: true,
  },
  {
    name: 'Ice Cream',
    category: 'Desserts',
    description: 'Creamy vanilla ice cream made with fresh ingredients. Cold, sweet, and satisfying.',
    price: 80,
    image: 'https://images.unsplash.com/photo-1563379926898-3a7e2ed9f4f4?w=500&auto=format&fit=crop',
    rating: 4.1,
    available: true,
  },
  {
    name: 'Chocolate Muffin',
    category: 'Desserts',
    description: 'Freshly baked chocolate muffin with chocolate chips. Warm, fluffy, and indulgent.',
    price: 90,
    image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=500&auto=format&fit=crop',
    rating: 4.2,
    available: true,
  },

  // Cakes (3 products)
  {
    name: 'Black Forest Cake',
    category: 'Cakes',
    description: 'Classic layers of chocolate sponge, whipped cream, and cherries. Timeless elegance.',
    price: 140,
    image: 'https://images.unsplash.com/photo-1586985289071-5d8b8b8b8b8b?w=500&auto=format&fit=crop',
    rating: 4.7,
    available: true,
  },
  {
    name: 'Red Velvet Cake',
    category: 'Cakes',
    description: 'Velvety red sponge with cream cheese frosting. Rich, moist, and beautifully layered.',
    price: 160,
    image: 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=500&auto=format&fit=crop',
    rating: 4.6,
    available: true,
  },
  {
    name: 'Chocolate Truffle Cake',
    category: 'Cakes',
    description: 'Decadent dark chocolate truffle cake with rich ganache. Ultimate chocolate indulgence.',
    price: 180,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop',
    rating: 4.8,
    available: true,
  },

  // Ice Cream (4 products)
  {
    name: 'Vanilla Ice Cream',
    category: 'Ice Cream',
    description: 'Classic creamy vanilla ice cream made with real vanilla beans. Smooth and timeless.',
    price: 80,
    image: 'https://images.unsplash.com/photo-1563379926898-3a7e2ed9f4f4?w=500&auto=format&fit=crop',
    rating: 4.1,
    available: true,
  },
  {
    name: 'Chocolate Ice Cream',
    category: 'Ice Cream',
    description: 'Rich dark chocolate ice cream with intense cocoa flavor. For true chocolate lovers.',
    price: 90,
    image: 'https://images.unsplash.com/photo-1581597295327-0c6b3b8b8b8b?w=500&auto=format&fit=crop',
    rating: 4.4,
    available: true,
  },
  {
    name: 'Strawberry Ice Cream',
    category: 'Ice Cream',
    description: 'Fresh strawberry ice cream with real fruit pieces. Sweet, fruity, and refreshing.',
    price: 90,
    image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=500&auto=format&fit=crop',
    rating: 4.2,
    available: true,
  },
  {
    name: 'Brownie Sundae',
    category: 'Ice Cream',
    description: 'Warm fudgy brownie topped with vanilla ice cream, chocolate sauce, and nuts.',
    price: 150,
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500&auto=format&fit=crop',
    rating: 4.7,
    available: true,
  },
];

const connectDB = require('./db');

const seedDB = async () => {
  try {
    await connectDB();
    console.log('MongoDB connected');

    await Product.deleteMany({});
    console.log('Existing products cleared');

    await Product.insertMany(products);
    console.log(`${products.length} products seeded successfully`);

    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error.message);
    process.exit(1);
  }
};

seedDB();