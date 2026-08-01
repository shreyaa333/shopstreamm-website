import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import toast from 'react-hot-toast';
import * as wishlistApi from '../api/wishlistApi';
import { useAuth } from './AuthContext';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const { user } = useAuth();
  const [wishlist, setWishlist] = useState({ products: [] });

  const refreshWishlist = useCallback(async () => {
    if (!user) {
      setWishlist({ products: [] });
      return;
    }
    try {
      const { wishlist } = await wishlistApi.getWishlist();
      setWishlist(wishlist);
    } catch {
      setWishlist({ products: [] });
    }
  }, [user]);

  useEffect(() => {
    refreshWishlist();
  }, [refreshWishlist]);

  const toggle = async (productId) => {
    if (!user) {
      toast.error('Please login to use your wishlist');
      return;
    }
    const { wishlist } = await wishlistApi.toggleWishlist(productId);
    setWishlist(wishlist);
    const isIn = wishlist.products.some((p) => p._id === productId);
    toast.success(isIn ? 'Added to wishlist' : 'Removed from wishlist');
  };

  const isWishlisted = (productId) => wishlist.products?.some((p) => p._id === productId);

  return (
    <WishlistContext.Provider value={{ wishlist, toggle, isWishlisted, refreshWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
