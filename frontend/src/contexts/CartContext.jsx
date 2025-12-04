import React, { createContext, useContext, useState, useEffect } from 'react';
import { cartAPI } from '../api';
import toast from 'react-hot-toast';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const response = await cartAPI.getCart();
      setCart(response.data.data);
    } catch (error) {
      // Cart might not exist yet
      setCart({ items: [] });
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (product, quantity = 1) => {
    try {
      const response = await cartAPI.addToCart({
        productId: product._id,
        quantity
      });
      setCart(response.data.data);
      toast.success('Added to cart!');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to add to cart');
    }
  };

  const updateCartItem = async (itemId, quantity) => {
    try {
      const response = await cartAPI.updateCartItem(itemId, { quantity });
      setCart(response.data.data);
      toast.success('Cart updated');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to update cart');
    }
  };

  const removeFromCart = async (itemId) => {
    try {
      const response = await cartAPI.removeCartItem(itemId);
      setCart(response.data.data);
      toast.success('Item removed from cart');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to remove item');
    }
  };

  const clearCart = async () => {
    try {
      await cartAPI.clearCart();
      setCart({ items: [] });
      toast.success('Cart cleared');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to clear cart');
    }
  };

  const value = {
    cart,
    loading,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    cartItemsCount: cart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0,
    cartTotal: cart?.items?.reduce((sum, item) => sum + (item.price * item.quantity), 0) || 0
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};