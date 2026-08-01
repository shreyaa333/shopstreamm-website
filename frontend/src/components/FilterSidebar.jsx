const categories = ['Men', 'Women', 'Kids', 'Footwear', 'Accessories', 'Beauty'];
const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size'];
const colors = [
  { name: 'Blush Pink', hex: '#F3AFC9' },
  { name: 'Rose', hex: '#D8618F' },
  { name: 'Dusty Pink', hex: '#C97B99' },
  { name: 'Ivory', hex: '#FFFBF3' },
  { name: 'Rose Gold', hex: '#C9A063' },
  { name: 'Black', hex: '#241419' },
];

const FilterSidebar = ({ filters, setFilters }) => {
  const toggle = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: prev[key] === value ? '' : value }));
  };

  return (
    <aside className="w-full lg:w-64 shrink-0 space-y-8">
      <div>
        <h4 className="text-sm font-semibold mb-3">Category</h4>
        <div className="space-y-2">
          {categories.map((c) => (
            <label key={c} className="flex items-center gap-2.5 text-sm text-ink-700 cursor-pointer">
              <input
                type="radio"
                name="category"
                checked={filters.category === c}
                onChange={() => toggle('category', c)}
                className="accent-petal-600"
              />
              {c}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold mb-3">Price Range</h4>
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            value={filters.minPrice || ''}
            onChange={(e) => setFilters((p) => ({ ...p, minPrice: e.target.value }))}
            className="input-field !py-2 text-xs"
          />
          <span className="text-ink-600/40">–</span>
          <input
            type="number"
            placeholder="Max"
            value={filters.maxPrice || ''}
            onChange={(e) => setFilters((p) => ({ ...p, maxPrice: e.target.value }))}
            className="input-field !py-2 text-xs"
          />
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold mb-3">Size</h4>
        <div className="flex flex-wrap gap-2">
          {sizes.map((s) => (
            <button
              key={s}
              onClick={() => toggle('size', s)}
              className={`h-9 min-w-9 px-2 rounded-lg border text-xs font-medium transition-colors ${
                filters.size === s ? 'bg-ink text-white border-ink' : 'border-ink-600/15 hover:border-ink'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold mb-3">Color</h4>
        <div className="flex flex-wrap gap-3">
          {colors.map((c) => (
            <button
              key={c.name}
              title={c.name}
              onClick={() => toggle('color', c.name)}
              style={{ backgroundColor: c.hex }}
              className={`h-8 w-8 rounded-full border-2 transition-all ${
                filters.color === c.name ? 'border-petal-600 scale-110' : 'border-black/10'
              }`}
            />
          ))}
        </div>
      </div>

      <button
        onClick={() => setFilters({})}
        className="btn-ghost !px-0 text-petal-600 font-semibold"
      >
        Clear all filters
      </button>
    </aside>
  );
};

export default FilterSidebar;
