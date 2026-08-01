import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { ProductGridSkeleton } from '../components/LoadingSkeleton';
import FilterSidebar from '../components/FilterSidebar';
import SortDropdown from '../components/SortDropdown';
import PageTransition from '../components/PageTransition';
import { getProducts } from '../api/productApi';

const Products = () => {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
  });
  const [sort, setSort] = useState('newest');

  useEffect(() => {
    setFilters((f) => ({ ...f, category: searchParams.get('category') || f.category }));
  }, [searchParams]);

  useEffect(() => {
    setLoading(true);
    const params = { ...filters, sort, page, search: searchParams.get('search') || undefined };
    Object.keys(params).forEach((k) => (params[k] === '' || params[k] === undefined) && delete params[k]);

    getProducts(params)
      .then((res) => {
        setProducts(res.products);
        setTotal(res.total);
        setPages(res.pages);
      })
      .finally(() => setLoading(false));
  }, [filters, sort, page, searchParams]);

  const searchTerm = searchParams.get('search');

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <p className="section-eyebrow">{filters.category || 'All Products'}</p>
          <h1 className="text-3xl font-display font-bold mt-2">
            {searchTerm ? `Results for "${searchTerm}"` : filters.category || 'Shop All'}
          </h1>
          <p className="text-sm text-ink-600/50 mt-1">{total} products found</p>
        </div>

        <div className="flex items-center justify-between mb-6 lg:hidden">
          <button onClick={() => setMobileFilterOpen(true)} className="btn-outline !px-4 !py-2 text-sm">
            <SlidersHorizontal size={15} /> Filters
          </button>
          <SortDropdown value={sort} onChange={setSort} />
        </div>

        <div className="flex gap-10">
          <div className="hidden lg:block">
            <FilterSidebar filters={filters} setFilters={setFilters} />
          </div>

          {mobileFilterOpen && (
            <div className="fixed inset-0 z-50 bg-white p-6 overflow-y-auto lg:hidden">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-display font-bold text-lg">Filters</h3>
                <button onClick={() => setMobileFilterOpen(false)}><X size={22} /></button>
              </div>
              <FilterSidebar filters={filters} setFilters={setFilters} />
              <button onClick={() => setMobileFilterOpen(false)} className="btn-primary w-full mt-8">
                Show {total} results
              </button>
            </div>
          )}

          <div className="flex-1">
            <div className="hidden lg:flex justify-end mb-6">
              <SortDropdown value={sort} onChange={setSort} />
            </div>

            {loading ? (
              <ProductGridSkeleton count={9} />
            ) : products.length === 0 ? (
              <div className="text-center py-24">
                <p className="text-lg font-display font-semibold">No products found</p>
                <p className="text-sm text-ink-600/50 mt-1">Try adjusting your filters or search term.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
                {products.map((p) => (
                  <ProductCard key={p._id} product={p} />
                ))}
              </div>
            )}

            {pages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-12">
                {Array.from({ length: pages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setPage(i + 1)}
                    className={`h-9 w-9 rounded-full text-sm font-medium transition-colors ${
                      page === i + 1 ? 'bg-ink text-white' : 'hover:bg-petal-50'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default Products;
