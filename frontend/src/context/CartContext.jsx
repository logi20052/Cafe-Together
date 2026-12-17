
import { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('cartItems');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [favorites, setFavorites] = useState(() => {
    const savedFav = localStorage.getItem('favorites');
    return savedFav ? JSON.parse(savedFav) : [];
  });

  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const addToCart = (product, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item._id === product._id);

      if (existing) {
        return prev.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [...prev, { ...product, quantity }];
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((prev) =>
      prev.filter((item) => item._id !== productId)
    );
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return;

    setCartItems((prev) =>
      prev.map((item) =>
        item._id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const toggleFavorite = (product) => {
    setFavorites((prev) => {
      const existing = prev.find((item) => item._id === product._id);

      if (existing) {
        return prev.filter((item) => item._id !== product._id);
      }

      return [...prev, product];
    });
  };

  const removeFromFavorites = (productId) => {
    setFavorites((prev) =>
      prev.filter((item) => item._id !== productId)
    );
  };

  const isInFavorites = (productId) =>
    favorites.some((item) => item._id === productId);

  const isInCart = (productId) =>
    cartItems.some((item) => item._id === productId);

  const getTotalItems = () =>
    cartItems.reduce((total, item) => total + item.quantity, 0);

  const getSubtotal = () =>
    cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );

  const getDeliveryFee = () =>
    cartItems.length > 0 && getSubtotal() > 0 ? 40 : 0;

  const getTax = () => getSubtotal() * 0.05;

  const getGrandTotal = () =>
    getSubtotal() + getDeliveryFee() + getTax();

  const value = {
    cartItems,
    favorites,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    toggleFavorite,
    removeFromFavorites,
    isInFavorites,
    isInCart,
    getTotalItems,
    getSubtotal,
    getDeliveryFee,
    getTax,
    getGrandTotal,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }

  return context;
};

export default CartContext;
