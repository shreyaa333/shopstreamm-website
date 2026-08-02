import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

const HeroBanner = () => (
  <section className="relative overflow-hidden bg-ink-gradient">
    <div className="absolute inset-0 opacity-50">
      <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-petal-400/30 blur-3xl animate-floaty" />
      <div
        className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-gold-500/20 blur-3xl animate-floaty"
        style={{ animationDelay: '1.5s' }}
      />
    </div>

    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 grid lg:grid-cols-2 gap-12 items-center">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <span className="inline-flex items-center gap-2 rounded-full glass-dark text-petal-100 text-xs font-semibold px-4 py-2 mb-6 tracking-wide">
          <Sparkles size={14} /> The Blossom Edit — New In
        </span>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white leading-[1.08]">
          Soft Hues, <span className="bg-gradient-to-r from-petal-200 via-petal-300 to-gold-400 bg-clip-text text-transparent">Bold Style</span>
        </h1>
        <p className="mt-6 text-white/65 text-base sm:text-lg max-w-md leading-relaxed">
          Considered pieces in blush, rose, and cream — designed for women who wear softness like armor.
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          <Link to="/products" className="btn-primary">
            Shop the Edit <ArrowRight size={16} />
          </Link>
          <Link
            to="/products?category=Women"
            className="inline-flex items-center gap-2 rounded-full border-2 border-white/25 text-white font-semibold px-6 py-3 hover:bg-white/10 transition-all"
          >
            Explore Women
          </Link>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="relative hidden lg:block"
      >
        <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-glow ring-1 ring-white/10">
          <img
            src="https://plus.unsplash.com/premium_photo-1673758905770-a62f4309c43c?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Model wearing a blush pink editorial look"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
        </div>
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute -left-8 bottom-10 glass rounded-2xl px-5 py-4 shadow-card"
        >
          <p className="text-xs text-ink-600/60">Trending Now</p>
          <p className="font-display font-semibold text-ink">Blush Silk Collection</p>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

export default HeroBanner;
