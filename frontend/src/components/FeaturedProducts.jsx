import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import ProductCard from './ProductCard';
import { ProductGridSkeleton } from './LoadingSkeleton';
import { getFeaturedProducts } from '../api/productApi';

const FeaturedProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getFeaturedProducts()
      .then((res) => setProducts(res.products || []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="flex items-end justify-between mb-10">
        <div>
          <p className="section-eyebrow">Handpicked</p>
          <h2 className="text-3xl font-display font-bold mt-2">Featured This Week</h2>
        </div>
        <Link to="/products" className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-petal-600 hover:gap-2 transition-all">
          View all <ArrowUpRight size={16} />
        </Link>
      </div>

      {loading ? (
        <ProductGridSkeleton count={8} />
      ) : products.length === 0 ? (
        <p className="text-ink-600/50 text-sm">No featured products yet — check back soon.</p>
      ) : (
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={{ show: { transition: { staggerChildren: 0.06 } } }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5"
        >
          {products.map((p) => (
            <motion.div key={p._id} variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
              <ProductCard product={p} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </section>
  );
};

export default FeaturedProducts;
