import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Heart, ShoppingBag, User, Menu, X, LogOut, LayoutGrid } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const navLinks = [
  { label: 'Women', to: '/products?category=Women' },
  { label: 'Men', to: '/products?category=Men' },
  { label: 'Kids', to: '/products?category=Kids' },
  { label: 'Footwear', to: '/products?category=Footwear' },
  { label: 'Beauty', to: '/products?category=Beauty' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState('');
  const { user, logout, isAdmin } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/products?search=${encodeURIComponent(search)}`);
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/85 backdrop-blur-xl shadow-soft' : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20 gap-4">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <span className="font-display text-2xl font-bold bg-petal-gradient bg-clip-text text-transparent">
              ShopStream
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className="text-sm font-medium text-ink-700 hover:text-petal-600 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-sm relative">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-600/40" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search for kurtas, sarees, sneakers..."
              className="w-full rounded-full bg-petal-50/70 pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-petal-400/40"
            />
          </form>

          <div className="flex items-center gap-1.5 sm:gap-3">
            {user && (
              <Link to="/wishlist" className="hidden sm:flex h-10 w-10 items-center justify-center rounded-full hover:bg-petal-50 transition-colors">
                <Heart size={19} />
              </Link>
            )}
            <Link to="/cart" className="relative h-10 w-10 flex items-center justify-center rounded-full hover:bg-petal-50 transition-colors">
              <ShoppingBag size={19} />
              {itemCount > 0 && (
                <span className="absolute top-0 right-0 h-4 w-4 rounded-full bg-petal-600 text-white text-[10px] flex items-center justify-center font-semibold">
                  {itemCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="relative group hidden sm:block">
                <button className="h-10 w-10 flex items-center justify-center rounded-full bg-petal-100 text-petal-700 font-semibold">
                  {user.name?.[0]?.toUpperCase()}
                </button>
                <div className="absolute right-0 mt-2 w-48 rounded-2xl bg-white shadow-card border border-black/5 py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <Link to="/profile" className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-petal-50">
                    <User size={15} /> Profile
                  </Link>
                  {isAdmin && (
                    <Link to="/admin" className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-petal-50">
                      <LayoutGrid size={15} /> Admin Dashboard
                    </Link>
                  )}
                  <button onClick={logout} className="w-full flex items-center gap-2 px-4 py-2 text-sm hover:bg-petal-50 text-left">
                    <LogOut size={15} /> Logout
                  </button>
                </div>
              </div>
            ) : (
              <Link to="/login" className="hidden sm:inline-flex btn-primary !px-5 !py-2 text-sm">
                Login
              </Link>
            )}

            <button className="lg:hidden h-10 w-10 flex items-center justify-center" onClick={() => setMobileOpen(true)}>
              <Menu size={22} />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-ink/60 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="absolute right-0 top-0 h-full w-[82%] max-w-sm bg-white p-6 flex flex-col gap-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-xl font-bold text-petal-600">ShopStream</span>
                <button onClick={() => setMobileOpen(false)}>
                  <X size={22} />
                </button>
              </div>
              <form onSubmit={handleSearch} className="relative">
                <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-600/40" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search products..."
                  className="input-field pl-10"
                />
              </form>
              <nav className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className="py-3 text-base font-medium border-b border-black/5"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              {user ? (
                <div className="flex flex-col gap-1 mt-auto">
                  <Link to="/profile" onClick={() => setMobileOpen(false)} className="py-2 text-sm">Profile</Link>
                  <Link to="/wishlist" onClick={() => setMobileOpen(false)} className="py-2 text-sm">Wishlist</Link>
                  {isAdmin && <Link to="/admin" onClick={() => setMobileOpen(false)} className="py-2 text-sm">Admin Dashboard</Link>}
                  <button onClick={() => { logout(); setMobileOpen(false); }} className="py-2 text-sm text-left text-red-500">Logout</button>
                </div>
              ) : (
                <Link to="/login" onClick={() => setMobileOpen(false)} className="btn-primary mt-auto">Login</Link>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
