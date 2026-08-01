import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Mail, Lock } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const ok = await login(form.email, form.password);
    setLoading(false);
    if (ok) navigate('/');
  };

  return (
    <PageTransition>
      <div className="min-h-[85vh] grid lg:grid-cols-2">
        <div className="hidden lg:block relative">
          <img src="https://images.unsplash.com/photo-1586907835000-f692bbd4c9e0?w=900" alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent flex items-end p-12">
            <p className="text-white font-display text-3xl font-bold max-w-sm">Where every outfit tells your story.</p>
          </div>
        </div>

        <div className="flex items-center justify-center px-6 py-16">
          <motion.form
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleSubmit}
            className="w-full max-w-sm"
          >
            <h1 className="text-3xl font-display font-bold">Welcome back</h1>
            <p className="text-sm text-ink-600/50 mt-2">Login to continue shopping the extraordinary.</p>

            <div className="mt-8 space-y-4">
              <div className="relative">
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-600/40" />
                <input
                  type="email"
                  required
                  placeholder="Email address"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="input-field pl-10"
                />
              </div>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-600/40" />
                <input
                  type={showPw ? 'text' : 'password'}
                  required
                  placeholder="Password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="input-field pl-10 pr-10"
                />
                <button type="button" onClick={() => setShowPw((s) => !s)} className="absolute right-4 top-1/2 -translate-y-1/2 text-ink-600/40">
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full mt-7 disabled:opacity-60">
              {loading ? 'Logging in...' : 'Login'}
            </button>

            <p className="text-center text-sm text-ink-600/50 mt-6">
              New to ShopStream?{' '}
              <Link to="/signup" className="text-petal-600 font-semibold">Create an account</Link>
            </p>
          </motion.form>
        </div>
      </div>
    </PageTransition>
  );
};

export default Login;
