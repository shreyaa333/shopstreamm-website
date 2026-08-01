import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { Heart, Truck, RotateCcw, ShieldCheck, Minus, Plus } from 'lucide-react';
import RatingStars from '../components/RatingStars';
import PageTransition from '../components/PageTransition';
import { getProductById, addReview } from '../api/productApi';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [activeImg, setActiveImg] = useState(0);
  const [size, setSize] = useState('');
  const [color, setColor] = useState('');
  const [qty, setQty] = useState(1);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const { addItem } = useCart();
  const { isWishlisted, toggle } = useWishlist();
  const { user } = useAuth();

  const loadProduct = () => {
    getProductById(id).then((res) => setProduct(res.product));
  };

  useEffect(() => {
    loadProduct();
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 grid lg:grid-cols-2 gap-12">
        <div className="skeleton aspect-square rounded-3xl" />
        <div className="space-y-4">
          <div className="skeleton h-6 w-1/3 rounded-full" />
          <div className="skeleton h-9 w-2/3 rounded-full" />
          <div className="skeleton h-24 w-full rounded-2xl" />
        </div>
      </div>
    );
  }

  const hasDiscount = product.discountPrice && product.discountPrice < product.price;

  const handleAddToCart = () => {
    if (product.sizes?.length && !size) {
      toast.error('Please select a size');
      return;
    }
    addItem(product._id, qty, size, color);
  };

  const submitReview = async (e) => {
    e.preventDefault();
    try {
      await addReview(id, reviewForm);
      toast.success('Thanks for your review!');
      setReviewForm({ rating: 5, comment: '' });
      loadProduct();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not submit review');
    }
  };

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-xs text-ink-600/50 mb-8">
          <Link to="/products" className="hover:text-petal-600">Products</Link> / {product.category} / {product.name}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <motion.div layoutId={`product-${product._id}`} className="rounded-3xl overflow-hidden aspect-square bg-petal-50">
              <img
                src={product.images?.[activeImg]?.url || 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800'}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </motion.div>
            {product.images?.length > 1 && (
              <div className="flex gap-3 mt-4">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`h-20 w-20 rounded-2xl overflow-hidden border-2 ${activeImg === i ? 'border-petal-600' : 'border-transparent'}`}
                  >
                    <img src={img.url} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <p className="text-xs font-semibold tracking-wide uppercase text-petal-600">{product.brand}</p>
            <h1 className="text-3xl font-display font-bold mt-2">{product.name}</h1>
            <div className="flex items-center gap-2 mt-3">
              <RatingStars rating={product.rating} />
              <span className="text-sm text-ink-600/50">({product.numReviews} reviews)</span>
            </div>

            <div className="flex items-baseline gap-3 mt-5">
              <span className="text-3xl font-display font-bold">₹{hasDiscount ? product.discountPrice : product.price}</span>
              {hasDiscount && (
                <>
                  <span className="text-lg text-ink-600/40 line-through">₹{product.price}</span>
                  <span className="text-sm font-semibold text-green-600">{product.discountPercent}% off</span>
                </>
              )}
            </div>

            <p className="text-sm text-ink-600/70 mt-5 leading-relaxed">{product.description}</p>

            {product.sizes?.length > 0 && (
              <div className="mt-7">
                <p className="text-sm font-semibold mb-2.5">Select Size</p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={`h-11 min-w-11 px-3 rounded-xl border text-sm font-medium ${
                        size === s ? 'bg-ink text-white border-ink' : 'border-ink-600/15 hover:border-ink'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.colors?.length > 0 && (
              <div className="mt-6">
                <p className="text-sm font-semibold mb-2.5">Select Color</p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((c) => (
                    <button
                      key={c}
                      onClick={() => setColor(c)}
                      className={`px-4 py-2 rounded-full border text-sm ${
                        color === c ? 'bg-petal-600 text-white border-petal-600' : 'border-ink-600/15 hover:border-ink'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center gap-4 mt-8">
              <div className="flex items-center rounded-full border border-ink-600/15">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="h-11 w-11 flex items-center justify-center">
                  <Minus size={14} />
                </button>
                <span className="w-8 text-center font-medium">{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} className="h-11 w-11 flex items-center justify-center">
                  <Plus size={14} />
                </button>
              </div>
              <button onClick={handleAddToCart} className="btn-primary flex-1">
                Add to Cart
              </button>
              <button
                onClick={() => toggle(product._id)}
                className="h-12 w-12 rounded-full border border-ink-600/15 flex items-center justify-center hover:border-petal-600 transition-colors"
              >
                <Heart size={18} className={isWishlisted(product._id) ? 'fill-petal-600 text-petal-600' : ''} />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 mt-9 pt-8 border-t border-black/5">
              {[
                [Truck, 'Free Delivery'],
                [RotateCcw, '15-Day Returns'],
                [ShieldCheck, 'Secure Payment'],
              ].map(([Icon, label]) => (
                <div key={label} className="flex flex-col items-center text-center gap-2">
                  <Icon size={20} className="text-petal-600" />
                  <span className="text-xs text-ink-600/60">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-20 max-w-3xl">
          <h2 className="text-2xl font-display font-bold mb-6">Customer Reviews</h2>

          {user && (
            <form onSubmit={submitReview} className="card p-6 mb-8">
              <p className="text-sm font-semibold mb-2">Write a review</p>
              <div className="flex gap-1 mb-3">
                {[1, 2, 3, 4, 5].map((r) => (
                  <button type="button" key={r} onClick={() => setReviewForm((f) => ({ ...f, rating: r }))}>
                    <RatingStars rating={r <= reviewForm.rating ? 5 : 0} size={20} />
                  </button>
                ))}
              </div>
              <textarea
                required
                value={reviewForm.comment}
                onChange={(e) => setReviewForm((f) => ({ ...f, comment: e.target.value }))}
                placeholder="Share your experience with this product..."
                className="input-field min-h-24"
              />
              <button type="submit" className="btn-primary mt-3 !py-2.5 text-sm">Submit Review</button>
            </form>
          )}

          {product.reviews?.length === 0 ? (
            <p className="text-sm text-ink-600/50">No reviews yet — be the first to share your thoughts.</p>
          ) : (
            <div className="space-y-5">
              {product.reviews.map((r, i) => (
                <div key={i} className="border-b border-black/5 pb-5">
                  <div className="flex items-center gap-3 mb-1.5">
                    <div className="h-9 w-9 rounded-full bg-petal-100 text-petal-700 flex items-center justify-center text-sm font-semibold">
                      {r.name[0]}
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{r.name}</p>
                      <RatingStars rating={r.rating} size={12} />
                    </div>
                  </div>
                  <p className="text-sm text-ink-600/70 mt-2">{r.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
};

export default ProductDetails;
