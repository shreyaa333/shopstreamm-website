import { motion } from 'framer-motion';
import { MapPin, Briefcase, ArrowRight } from 'lucide-react';
import InfoPageLayout from '../components/InfoPageLayout';

const openings = [
  { role: 'Senior Fashion Merchandiser', dept: 'Merchandising', location: 'Pune, IN', type: 'Full-time' },
  { role: 'Frontend Engineer — React', dept: 'Technology', location: 'Remote (India)', type: 'Full-time' },
  { role: 'Backend Engineer — Node.js', dept: 'Technology', location: 'Pune, IN', type: 'Full-time' },
  { role: 'Brand Partnerships Manager', dept: 'Business', location: 'Mumbai, IN', type: 'Full-time' },
  { role: 'Social Media & Content Creator', dept: 'Marketing', location: 'Remote (India)', type: 'Contract' },
  { role: 'Customer Experience Associate', dept: 'Support', location: 'Pune, IN', type: 'Full-time' },
];

const Careers = () => (
  <InfoPageLayout
    eyebrow="Join Us"
    title="Careers at ShopStream"
    subtitle="We're building the most delightful fashion destination in India — and we'd love your help."
  >
    <div className="space-y-4">
      {openings.map((o, i) => (
        <motion.div
          key={o.role}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.05 }}
          className="card p-5 flex flex-wrap items-center justify-between gap-4"
        >
          <div>
            <p className="font-semibold">{o.role}</p>
            <div className="flex items-center gap-4 text-xs text-ink-600/50 mt-1.5">
              <span className="flex items-center gap-1"><Briefcase size={12} /> {o.dept}</span>
              <span className="flex items-center gap-1"><MapPin size={12} /> {o.location}</span>
              <span>{o.type}</span>
            </div>
          </div>
          <a href="mailto:your-careers-email@example.com" className="btn-ghost text-petal-600 font-semibold shrink-0">
            Apply <ArrowRight size={14} />
          </a>
        </motion.div>
      ))}
    </div>

    <div className="mt-12 text-center card p-8">
      <p className="font-display font-semibold text-lg">Don't see your role?</p>
      <p className="text-sm text-ink-600/60 mt-2">
        We're always looking for great people. Send your resume to{' '}
        <a href="mailto:your-careers-email@example.com" className="text-petal-600 font-medium">your-careers-email@example.com</a>
      </p>
    </div>
  </InfoPageLayout>
);

export default Careers;
