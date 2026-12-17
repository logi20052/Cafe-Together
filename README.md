# Cafe Bliss - Cafe E-commerce Website

A modern, responsive cafe e-commerce website built with **React + Vite** (frontend) and **Node.js + Express + MongoDB** (backend).

## Features

- Browse cafe products (Coffee, Snacks, Desserts)
- Search and filter by name and category
- Product details with quantity selector
- Shopping cart with localStorage persistence
- Favorites management
- User registration and login (JWT + bcrypt)
- Checkout with delivery address
- Order history (My Orders)
- Admin dashboard (product management, order management, customer view)

## Project Structure

```
cafe-bliss/
├── frontend/          # React + Vite frontend
│   ├── src/
│   │   ├── components/    # Navbar, Footer, ProductCard, Icons, ProtectedRoute
│   │   ├── pages/          # All page components
│   │   ├── context/        # CartContext, AuthContext
│   │   ├── api/            # API utility for backend calls
│   │   └── data/           # Local product data (fallback)
│   └── package.json
├── backend/           # Node.js + Express backend
│   ├── models/        # User, Product, Order models
│   ├── controllers/   # Auth, Product, Order, User controllers
│   ├── routes/        # API routes
│   ├── middleware/    # Auth middleware
│   ├── server.js      # Express server entry
│   ├── db.js          # MongoDB connection
│   ├── seed.js        # Product seeding script
│   └── .env           # Environment variables
└── README.md
```

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/) (comes with Node.js)
- [MongoDB](https://www.mongodb.com/try/download/community) installed locally OR a [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account

## Setup Instructions

### 1. Clone the Project

```bash
git clone <repository-url> cafe-bliss
cd cafe-bliss
```

### 2. Set Up MongoDB

**Option A: Local MongoDB**
- Install MongoDB Community Server from [mongodb.com](https://www.mongodb.com/try/download/community)
- Start MongoDB: `mongod`
- Use this connection string in `.env`: `MONGO_URI=mongodb://localhost:27017/cafebliss`

**Option B: MongoDB Atlas (Recommended)**
- Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Create a new cluster and get the connection string
- Replace `MONGO_URI` in `.env` with your Atlas connection string

### 3. Set Up the Backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key_here
PORT=5000
JWT_EXPIRES_IN=7d
```

Seed the initial products:
```bash
npm run seed
```

Start the backend server:
```bash
npm run dev
```

The server will run at `http://localhost:5000`.

### 4. Set Up the Frontend

Open a new terminal in the project root:

```bash
cd frontend
npm install
npm run dev
```

The frontend will run at `http://localhost:5173`.

### 5. Run the Complete Application

1. Start the backend: `cd backend && npm run dev`
2. Start the frontend: `cd frontend && npm run dev`
3. Open `http://localhost:5173` in your browser

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get a single product
- `POST /api/products` - Create a product (admin only)
- `PUT /api/products/:id` - Update a product (admin only)
- `DELETE /api/products/:id` - Delete a product (admin only)

### Orders
- `POST /api/orders` - Create a new order (authenticated)
- `GET /api/orders/my-orders` - Get current user's orders (authenticated)
- `GET /api/orders/:id` - Get a single order (authenticated)
- `GET /api/orders/all` - Get all orders (admin only)
- `PUT /api/orders/:id/status` - Update order status (admin only)

### Users
- `GET /api/users` - Get all users (admin only)

## Default Admin

After running the seed script, you can register as admin by modifying your user role directly in MongoDB, or use this default admin:

- **Email:** admin@cafebliss.com
- **Password:** admin123

(Register first, then update your role in MongoDB)

## Tech Stack

**Frontend:** React 18, React Router v6, Vite, CSS3
**Backend:** Node.js, Express.js, MongoDB, Mongoose
**Security:** JWT, bcryptjs
**UI:** Custom CSS with responsive design

## License

MIT
