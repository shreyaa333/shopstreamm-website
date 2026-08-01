import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import ProductCard from '../components/ProductCard';
import { useWishlist } from '../context/WishlistContext';

const Wishlist = () => {
  const { wishlist } = useWishlist();
  const products = wishlist.products || [];

  if (products.length === 0) {
    return (
      <PageTransition>
        <div className="max-w-lg mx-auto px-4 py-32 text-center">
          <div className="h-20 w-20 rounded-full bg-petal-50 flex items-center justify-center mx-auto mb-6">
            <Heart size={30} className="text-petal-400" />
          </div>
          <h2 className="text-2xl font-display font-bold">Your wishlist is empty</h2>
          <p className="text-sm text-ink-600/50 mt-2">Save styles you love to shop them later.</p>
          <Link to="/products" className="btn-primary mt-8 inline-flex">Explore Products</Link>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="text-3xl font-display font-bold mb-8">My Wishlist ({products.length})</h1>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {products.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      </div>
    </PageTransition>
  );
};

export default Wishlist;
