import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, MapPin, Save } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '' });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    await updateProfile(form);
    setSaving(false);
  };

  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex items-center gap-5 mb-10">
          <div className="h-20 w-20 rounded-full bg-petal-gradient text-white flex items-center justify-center text-2xl font-display font-bold">
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div>
            <h1 className="text-2xl font-display font-bold">{user?.name}</h1>
            <p className="text-sm text-ink-600/50">{user?.email}</p>
          </div>
        </div>

        <motion.form onSubmit={handleSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card p-8 max-w-lg space-y-5">
          <h3 className="font-display font-semibold text-lg">Personal Information</h3>
          <div className="relative">
            <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-600/40" />
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field pl-10" placeholder="Full name" />
          </div>
          <div className="relative">
            <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-600/40" />
            <input value={user?.email} disabled className="input-field pl-10 opacity-60" />
          </div>
          <div className="relative">
            <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-600/40" />
            <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input-field pl-10" placeholder="Phone number" />
          </div>
          <button type="submit" disabled={saving} className="btn-primary">
            <Save size={16} /> {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </motion.form>

        <div className="mt-10 card p-8 max-w-lg">
          <h3 className="font-display font-semibold text-lg mb-4 flex items-center gap-2">
            <MapPin size={18} className="text-petal-600" /> Saved Addresses
          </h3>
          {user?.addresses?.length ? (
            <div className="space-y-3">
              {user.addresses.map((a, i) => (
                <div key={i} className="text-sm border border-black/5 rounded-2xl p-4">
                  <p className="font-medium">{a.label}</p>
                  <p className="text-ink-600/60">{a.line1}, {a.city}, {a.state} - {a.pincode}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-ink-600/50">No saved addresses yet.</p>
          )}
        </div>
      </div>
    </PageTransition>
  );
};

export default Profile;
