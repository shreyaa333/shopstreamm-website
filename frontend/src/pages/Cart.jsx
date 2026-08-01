import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cart, updateItem, removeItem, subtotal } = useCart();
  const items = cart.items || [];
  const shipping = subtotal > 999 || subtotal === 0 ? 0 : 99;

  if (items.length === 0) {
    return (
      <PageTransition>
        <div className="max-w-lg mx-auto px-4 py-32 text-center">
          <div className="h-20 w-20 rounded-full bg-petal-50 flex items-center justify-center mx-auto mb-6">
            <ShoppingBag size={30} className="text-petal-400" />
          </div>
          <h2 className="text-2xl font-display font-bold">Your bag is empty</h2>
          <p className="text-sm text-ink-600/50 mt-2">Looks like you haven't added anything yet.</p>
          <Link to="/products" className="btn-primary mt-8 inline-flex">Start Shopping</Link>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="text-3xl font-display font-bold mb-8">Shopping Bag ({items.length})</h1>
        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {items.map((item) => {
                const p = item.product;
                if (!p) return null;
                const price = p.discountPrice || p.price;
                return (
                  <motion.div
                    key={item._id}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, x: -40 }}
                    className="flex gap-4 card p-4"
                  >
                    <Link to={`/products/${p._id}`} className="h-28 w-24 rounded-2xl overflow-hidden shrink-0 bg-petal-50">
                      <img src={p.images?.[0]?.url} alt={p.name} className="h-full w-full object-cover" />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-petal-600 font-semibold">{p.brand}</p>
                      <Link to={`/products/${p._id}`} className="font-medium text-sm line-clamp-1 hover:text-petal-600">
                        {p.name}
                      </Link>
                      <p className="text-xs text-ink-600/50 mt-1">
                        {item.size && `Size: ${item.size}`} {item.color && `· Color: ${item.color}`}
                      </p>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center rounded-full border border-ink-600/15">
                          <button onClick={() => updateItem(p._id, Math.max(1, item.quantity - 1))} className="h-8 w-8 flex items-center justify-center">
                            <Minus size={12} />
                          </button>
                          <span className="w-7 text-center text-sm">{item.quantity}</span>
                          <button onClick={() => updateItem(p._id, item.quantity + 1)} className="h-8 w-8 flex items-center justify-center">
                            <Plus size={12} />
                          </button>
                        </div>
                        <span className="font-semibold">₹{price * item.quantity}</span>
                      </div>
                    </div>
                    <button onClick={() => removeItem(p._id)} className="self-start text-ink-600/30 hover:text-red-500 transition-colors">
                      <Trash2 size={17} />
                    </button>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          <div className="card p-6 h-fit sticky top-24">
            <h3 className="font-display font-bold text-lg mb-5">Order Summary</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-ink-600/70">
                <span>Subtotal</span><span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-ink-600/70">
                <span>Shipping</span><span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
              </div>
              <div className="border-t border-black/5 pt-3 flex justify-between font-semibold text-base">
                <span>Total</span><span>₹{subtotal + shipping}</span>
              </div>
            </div>
            <button className="btn-primary w-full mt-6">Proceed to Checkout</button>
            <p className="text-[11px] text-ink-600/40 text-center mt-3">Secure checkout powered by ShopStream Pay</p>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default Cart;
