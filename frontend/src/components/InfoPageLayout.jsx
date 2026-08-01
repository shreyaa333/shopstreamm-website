import { motion } from 'framer-motion';
import PageTransition from './PageTransition';

const InfoPageLayout = ({ eyebrow, title, subtitle, children }) => (
  <PageTransition>
    <div className="bg-blush/60">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <p className="section-eyebrow">{eyebrow}</p>
        <h1 className="text-3xl sm:text-4xl font-display font-bold mt-3">{title}</h1>
        {subtitle && <p className="text-sm text-ink-600/60 mt-3 max-w-xl mx-auto">{subtitle}</p>}
      </div>
    </div>
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14"
    >
      {children}
    </motion.div>
  </PageTransition>
);

export default InfoPageLayout;
