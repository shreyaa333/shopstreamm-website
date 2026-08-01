import { motion } from 'framer-motion';
import { Heart, Leaf, Users, Award } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const values = [
  { icon: Heart, title: 'Crafted with Care', desc: 'Every piece is quality-checked by hand before it reaches you.' },
  { icon: Leaf, title: 'Responsible Sourcing', desc: 'We partner with ethical manufacturers and artisan collectives across India.' },
  { icon: Users, title: 'Community First', desc: 'Over 50,000 customers trust ShopStream for their everyday and festive fashion.' },
  { icon: Award, title: 'Premium Quality', desc: 'Every brand on ShopStream is hand-vetted for fabric, fit, and finish.' },
];

const About = () => (
  <PageTransition>
    <div className="relative bg-ink-gradient overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center relative">
        <p className="section-eyebrow text-petal-200">Our Story</p>
        <h1 className="text-4xl font-display font-bold text-white mt-3">Fashion, Made Personal</h1>
        <p className="text-white/60 mt-4 max-w-xl mx-auto leading-relaxed">
          ShopStream began with a simple idea: shopping for fashion online should feel as considered and
          delightful as browsing your favourite boutique in person.
        </p>
      </div>
    </div>

    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
        <motion.img
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          src="https://images.unsplash.com/photo-1612847760086-f481d7b93de2?w=800&q=80"
          alt="ShopStream design studio"
          className="rounded-3xl aspect-[4/3] object-cover shadow-card"
        />
        <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <p className="section-eyebrow">Since 2021</p>
          <h2 className="text-2xl font-display font-bold mt-2">Built for People Who Love Getting Dressed</h2>
          <p className="text-sm text-ink-600/70 mt-4 leading-relaxed">
            What started as a small curated catalogue of Indian designer wear has grown into a destination for
            over 180 premium brands spanning ethnic, western, footwear, beauty, and accessories. We work directly
            with weavers, ateliers, and independent labels to bring you pieces you won't find everywhere else —
            all wrapped in a shopping experience designed to feel calm, considered, and a little indulgent.
          </p>
        </motion.div>
      </div>

      <div className="text-center mb-12">
        <p className="section-eyebrow">What We Stand For</p>
        <h2 className="text-3xl font-display font-bold mt-2">Our Values</h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {values.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="card p-6 text-center">
            <div className="h-12 w-12 rounded-2xl bg-petal-gradient-soft text-petal-600 flex items-center justify-center mx-auto mb-4">
              <Icon size={20} />
            </div>
            <p className="font-semibold text-sm">{title}</p>
            <p className="text-xs text-ink-600/60 mt-2 leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  </PageTransition>
);

export default About;
