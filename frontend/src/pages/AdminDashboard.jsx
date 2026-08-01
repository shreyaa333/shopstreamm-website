import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, X, Package, Users, TrendingUp, DollarSign } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../api/productApi';

const emptyForm = {
  name: '', brand: '', description: '', price: '', discountPrice: '',
  category: 'Women', subCategory: '', sizes: '', colors: '', stock: '', tags: '', isFeatured: false,
};

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [files, setFiles] = useState([]);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    getProducts({ limit: 100 }).then((res) => setProducts(res.products)).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => {
    setForm(emptyForm);
    setFiles([]);
    setEditingId(null);
    setModalOpen(true);
  };

  const openEdit = (p) => {
    setForm({
      name: p.name, brand: p.brand, description: p.description, price: p.price,
      discountPrice: p.discountPrice || '', category: p.category, subCategory: p.subCategory || '',
      sizes: p.sizes?.join(',') || '', colors: p.colors?.join(',') || '', stock: p.stock,
      tags: p.tags?.join(',') || '', isFeatured: p.isFeatured,
    });
    setFiles([]);
    setEditingId(p._id);
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this product?')) return;
    try {
      await deleteProduct(id);
      toast.success('Product deleted');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      files.forEach((f) => fd.append('images', f));

      if (editingId) {
        await updateProduct(editingId, fd);
        toast.success('Product updated');
      } else {
        await createProduct(fd);
        toast.success('Product created');
      }
      setModalOpen(false);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  const stats = [
    { icon: Package, label: 'Total Products', value: products.length },
    { icon: TrendingUp, label: 'Featured', value: products.filter((p) => p.isFeatured).length },
    { icon: DollarSign, label: 'Avg. Price', value: products.length ? `₹${Math.round(products.reduce((a, p) => a + p.price, 0) / products.length)}` : '₹0' },
    { icon: Users, label: 'Low Stock (<5)', value: products.filter((p) => p.stock < 5).length },
  ];

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <p className="section-eyebrow">Admin</p>
            <h1 className="text-3xl font-display font-bold mt-2">Product Management</h1>
          </div>
          <button onClick={openCreate} className="btn-primary">
            <Plus size={16} /> Add Product
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {stats.map(({ icon: Icon, label, value }) => (
            <div key={label} className="card p-5 flex items-center gap-4">
              <div className="h-11 w-11 rounded-2xl bg-petal-100 text-petal-600 flex items-center justify-center shrink-0">
                <Icon size={19} />
              </div>
              <div>
                <p className="text-xl font-display font-bold">{value}</p>
                <p className="text-xs text-ink-600/50">{label}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="card overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-black/5 text-left text-ink-600/50">
                <th className="p-4 font-medium">Product</th>
                <th className="p-4 font-medium">Category</th>
                <th className="p-4 font-medium">Price</th>
                <th className="p-4 font-medium">Stock</th>
                <th className="p-4 font-medium">Featured</th>
                <th className="p-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={6} className="p-8 text-center text-ink-600/40">Loading products...</td></tr>
              ) : products.length === 0 ? (
                <tr><td colSpan={6} className="p-8 text-center text-ink-600/40">No products yet. Add your first product.</td></tr>
              ) : (
                products.map((p) => (
                  <tr key={p._id} className="border-b border-black/5 last:border-0 hover:bg-petal-50/40">
                    <td className="p-4 flex items-center gap-3">
                      <div className="h-11 w-11 rounded-xl overflow-hidden bg-petal-50 shrink-0">
                        <img src={p.images?.[0]?.url} alt="" className="h-full w-full object-cover" />
                      </div>
                      <div>
                        <p className="font-medium line-clamp-1">{p.name}</p>
                        <p className="text-xs text-ink-600/40">{p.brand}</p>
                      </div>
                    </td>
                    <td className="p-4 text-ink-600/70">{p.category}</td>
                    <td className="p-4 font-medium">₹{p.discountPrice || p.price}</td>
                    <td className="p-4">
                      <span className={p.stock < 5 ? 'text-red-500 font-medium' : 'text-ink-600/70'}>{p.stock}</span>
                    </td>
                    <td className="p-4">
                      {p.isFeatured && <span className="text-xs bg-petal-100 text-petal-700 px-2 py-1 rounded-full font-medium">Featured</span>}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => openEdit(p)} className="h-8 w-8 rounded-lg flex items-center justify-center hover:bg-petal-100 text-petal-600">
                          <Pencil size={15} />
                        </button>
                        <button onClick={() => handleDelete(p._id)} className="h-8 w-8 rounded-lg flex items-center justify-center hover:bg-red-50 text-red-500">
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-ink/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setModalOpen(false)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[88vh] overflow-y-auto p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-display font-bold">{editingId ? 'Edit Product' : 'Add New Product'}</h3>
              <button onClick={() => setModalOpen(false)}><X size={22} /></button>
            </div>

            <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4">
              <input required placeholder="Product name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field sm:col-span-2" />
              <input required placeholder="Brand" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} className="input-field" />
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input-field">
                {['Men', 'Women', 'Kids', 'Footwear', 'Accessories', 'Beauty'].map((c) => <option key={c}>{c}</option>)}
              </select>
              <textarea required placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-field sm:col-span-2 min-h-20" />
              <input required type="number" placeholder="Price (₹)" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="input-field" />
              <input type="number" placeholder="Discount price (₹)" value={form.discountPrice} onChange={(e) => setForm({ ...form, discountPrice: e.target.value })} className="input-field" />
              <input placeholder="Sub-category" value={form.subCategory} onChange={(e) => setForm({ ...form, subCategory: e.target.value })} className="input-field" />
              <input required type="number" placeholder="Stock quantity" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} className="input-field" />
              <input placeholder="Sizes (comma-separated: S,M,L)" value={form.sizes} onChange={(e) => setForm({ ...form, sizes: e.target.value })} className="input-field" />
              <input placeholder="Colors (comma-separated)" value={form.colors} onChange={(e) => setForm({ ...form, colors: e.target.value })} className="input-field" />
              <input placeholder="Tags (comma-separated)" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} className="input-field sm:col-span-2" />

              <div className="sm:col-span-2">
                <label className="text-sm font-medium mb-2 block">Product Images</label>
                <input type="file" multiple accept="image/*" onChange={(e) => setFiles(Array.from(e.target.files))} className="text-sm" />
              </div>

              <label className="flex items-center gap-2 sm:col-span-2 text-sm">
                <input type="checkbox" checked={form.isFeatured} onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })} className="accent-petal-600" />
                Mark as Featured
              </label>

              <button type="submit" disabled={saving} className="btn-primary sm:col-span-2 mt-2 disabled:opacity-60">
                {saving ? 'Saving...' : editingId ? 'Update Product' : 'Create Product'}
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </PageTransition>
  );
};

export default AdminDashboard;
