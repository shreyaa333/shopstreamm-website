import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import RatingStars from './RatingStars';
import { useWishlist } from '../context/WishlistContext';

const ProductCard = ({ product }) => {
  const { isWishlisted, toggle } = useWishlist();
  const wishlisted = isWishlisted(product._id);
  const hasDiscount = product.discountPrice && product.discountPrice < product.price;
  const percent = hasDiscount ? Math.round(((product.price - product.discountPrice) / product.price) * 100) : 0;

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="group relative"
    >
      <Link to={`/products/${product._id}`}>
        <div className="relative rounded-3xl overflow-hidden bg-petal-50 aspect-[3/4]">
          <img
            src={product.images?.[0]?.url || 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=600'}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {hasDiscount && (
            <span className="absolute top-3 left-3 rounded-full bg-ink text-white text-[11px] font-semibold px-2.5 py-1">
              {percent}% OFF
            </span>
          )}
          <button
            onClick={(e) => {
              e.preventDefault();
              toggle(product._id);
            }}
            className="absolute top-3 right-3 h-9 w-9 rounded-full glass flex items-center justify-center shadow-soft"
          >
            <Heart size={16} className={wishlisted ? 'fill-petal-600 text-petal-600' : 'text-ink-700'} />
          </button>
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
        <div className="pt-3 space-y-1">
          <p className="text-[11px] font-semibold tracking-wide uppercase text-petal-600">{product.brand}</p>
          <h3 className="text-sm font-medium text-ink-700 line-clamp-1">{product.name}</h3>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-ink">₹{hasDiscount ? product.discountPrice : product.price}</span>
            {hasDiscount && <span className="text-xs text-ink-600/50 line-through">₹{product.price}</span>}
          </div>
          {product.numReviews > 0 && (
            <div className="flex items-center gap-1.5">
              <RatingStars rating={product.rating} size={12} />
              <span className="text-[11px] text-ink-600/50">({product.numReviews})</span>
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
