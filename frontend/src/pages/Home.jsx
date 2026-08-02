import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Truck, ShieldCheck, RotateCcw, Sparkle, Quote, Mail } from 'lucide-react';
import HeroBanner from '../components/HeroBanner';
import FeaturedProducts from '../components/FeaturedProducts';
import PageTransition from '../components/PageTransition';

const categories = [
  { name: 'Women', img: 'https://images.unsplash.com/photo-1768033976392-e2085237923a?w=600&q=80' },
  { name: 'Men', img: 'https://images.unsplash.com/photo-1622519407650-3df9883f76a5?w=600&q=80' },
  { name: 'Footwear', img: 'https://images.unsplash.com/photo-1551116198-01d550c9809c?w=600&q=80' },
  { name: 'Beauty', img: 'https://images.unsplash.com/photo-1725792824896-1f72d0fcc997?w=600&q=80' },
];

const perks = [
  { icon: Truck, title: 'Free Shipping', desc: 'On orders above ₹999' },
  { icon: RotateCcw, title: 'Easy Returns', desc: '15-day hassle-free returns' },
  { icon: ShieldCheck, title: 'Secure Payments', desc: '100% protected checkout' },
  { icon: Sparkle, title: 'Curated Quality', desc: 'Handpicked premium brands' },
];

const testimonials = [
  {
    name: 'Ananya R.',
    role: 'Verified Buyer',
    text: "The quality feels genuinely premium, not like a typical online order. The saree I bought looked even better in person.",
  },
  {
    name: 'Priya M.',
    role: 'Verified Buyer',
    text: 'Fast delivery, easy returns, and the packaging alone felt like a gift. ShopStream is my go-to now.',
  },
  {
    name: 'Kavya S.',
    role: 'Verified Buyer',
    text: "Loved the co-ord set — true to size, soft fabric, and the blush pink is exactly as shown on site.",
  },
];

const Home = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    toast.success('Subscribed! Watch your inbox for exclusive drops.');
    setEmail('');
  };

  return (
    <PageTransition>
      <HeroBanner />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <p className="section-eyebrow">Shop by</p>
          <h2 className="text-3xl font-display font-bold mt-2">Category</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {categories.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Link to={`/products?category=${c.name}`} className="group block relative rounded-3xl overflow-hidden aspect-[4/5] shadow-soft">
                <img src={c.img} alt={c.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
                <span className="absolute bottom-5 left-5 text-white font-display text-xl font-semibold">{c.name}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <FeaturedProducts />

      <section className="relative bg-petal-gradient overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {perks.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-center gap-4 text-white">
              <div className="h-12 w-12 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
                <Icon size={22} />
              </div>
              <div>
                <p className="font-semibold">{title}</p>
                <p className="text-xs text-white/80 mt-0.5">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="rounded-3xl overflow-hidden relative bg-ink grid lg:grid-cols-2 items-center">
          <div className="p-10 lg:p-16">
            <p className="section-eyebrow">Limited Time</p>
            <h2 className="text-3xl lg:text-4xl font-display font-bold text-white mt-3 leading-tight">
              Festive Sale — Up to 60% Off Ethnic Wear
            </h2>
            <p className="text-white/50 mt-4 max-w-sm">
              Celebrate in style with our curated festive collection, crafted by India's finest artisans.
            </p>
            <Link to="/products?category=Women" className="btn-primary mt-8 inline-flex">
              Shop the Sale
            </Link>
          </div>
          <div className="hidden lg:block h-full">
            <img
              src="https://images.unsplash.com/photo-1632129460818-7e7fb9603a53?q=80&w=1998&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Festive ethnic wear collection"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="text-center mb-12">
          <p className="section-eyebrow">Loved By Thousands</p>
          <h2 className="text-3xl font-display font-bold mt-2">What Our Customers Say</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card p-7"
            >
              <Quote size={22} className="text-petal-300 mb-3" />
              <p className="text-sm text-ink-700/80 leading-relaxed">{t.text}</p>
              <div className="flex items-center gap-3 mt-5">
                <div className="h-10 w-10 rounded-full bg-petal-gradient-soft text-petal-700 flex items-center justify-center font-semibold text-sm">
                  {t.name[0]}
                </div>
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-ink-600/50">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-blush">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <Mail size={26} className="text-petal-500 mx-auto mb-4" />
          <h2 className="text-3xl font-display font-bold">Get 10% Off Your First Order</h2>
          <p className="text-sm text-ink-600/60 mt-3 max-w-md mx-auto">
            Subscribe for early access to new drops, festive edits, and members-only offers.
          </p>
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mt-7">
            <input
              type="email"
              required
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-field flex-1 bg-white"
            />
            <button type="submit" className="btn-primary shrink-0">Subscribe</button>
          </form>
        </div>
      </section>
    </PageTransition>
  );
};

export default Home;
