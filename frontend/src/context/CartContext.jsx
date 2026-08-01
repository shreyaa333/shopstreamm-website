import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import toast from 'react-hot-toast';
import * as cartApi from '../api/cartApi';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(false);

  const refreshCart = useCallback(async () => {
    if (!user) {
      setCart({ items: [] });
      return;
    }
    try {
      const { cart } = await cartApi.getCart();
      setCart(cart);
    } catch {
      setCart({ items: [] });
    }
  }, [user]);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  const addItem = async (productId, quantity = 1, size, color) => {
    if (!user) {
      toast.error('Please login to add items to your cart');
      return false;
    }
    setLoading(true);
    try {
      const { cart } = await cartApi.addToCart({ productId, quantity, size, color });
      setCart(cart);
      toast.success('Added to cart');
      return true;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not add to cart');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const updateItem = async (productId, quantity) => {
    const { cart } = await cartApi.updateCartItem(productId, quantity);
    setCart(cart);
  };

  const removeItem = async (productId) => {
    const { cart } = await cartApi.removeFromCart(productId);
    setCart(cart);
    toast.success('Removed from cart');
  };

  const emptyCart = async () => {
    await cartApi.clearCart();
    setCart({ items: [] });
  };

  const itemCount = cart.items?.reduce((sum, i) => sum + i.quantity, 0) || 0;
  const subtotal =
    cart.items?.reduce((sum, i) => sum + (i.product?.discountPrice || i.product?.price || 0) * i.quantity, 0) || 0;

  return (
    <CartContext.Provider
      value={{ cart, loading, addItem, updateItem, removeItem, emptyCart, itemCount, subtotal, refreshCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
