import { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const details = [
  { icon: Mail, label: 'Email Us', value: 'your-email@example.com', href: 'mailto:your-email@example.com' },
  { icon: Phone, label: 'Call Us', value: '+91 00000 00000', href: 'tel:+9100000000' },
  { icon: MapPin, label: 'Visit Us', value: 'Add your business address here', href: '#' },
  { icon: Clock, label: 'Support Hours', value: 'Add your support hours here', href: '#' },
];

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      toast.success("Message sent — we'll get back to you within 24 hours.");
      setForm({ name: '', email: '', subject: '', message: '' });
      setSending(false);
    }, 700);
  };

  return (
    <PageTransition>
      <div className="bg-blush/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <p className="section-eyebrow">Get In Touch</p>
          <h1 className="text-3xl sm:text-4xl font-display font-bold mt-3">We'd Love to Hear From You</h1>
          <p className="text-sm text-ink-600/60 mt-3 max-w-xl mx-auto">
            Questions about an order, a product, or a partnership? Our team typically replies within 24 hours.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2 space-y-4">
          {details.map(({ icon: Icon, label, value, href }) => (
            <a key={label} href={href} className="card p-5 flex items-start gap-4 hover:shadow-glow transition-shadow">
              <div className="h-11 w-11 rounded-2xl bg-petal-100 text-petal-600 flex items-center justify-center shrink-0">
                <Icon size={18} />
              </div>
              <div>
                <p className="text-xs text-ink-600/50">{label}</p>
                <p className="text-sm font-medium mt-0.5">{value}</p>
              </div>
            </a>
          ))}
        </div>

        <motion.form
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSubmit}
          className="lg:col-span-3 card p-8 space-y-4"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <input required placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" />
            <input required type="email" placeholder="Your email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-field" />
          </div>
          <input required placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="input-field" />
          <textarea
            required
            placeholder="How can we help?"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="input-field min-h-32"
          />
          <button type="submit" disabled={sending} className="btn-primary disabled:opacity-60">
            <Send size={15} /> {sending ? 'Sending...' : 'Send Message'}
          </button>
        </motion.form>
      </div>
    </PageTransition>
  );
};

export default Contact;
