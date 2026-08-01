import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const options = [
  { label: 'Newest First', value: 'newest' },
  { label: 'Price: Low to High', value: 'priceAsc' },
  { label: 'Price: High to Low', value: 'priceDesc' },
  { label: 'Top Rated', value: 'rating' },
  { label: 'Most Popular', value: 'popular' },
];

const SortDropdown = ({ value, onChange }) => {
  const [open, setOpen] = useState(false);
  const current = options.find((o) => o.value === value) || options[0];

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-full border border-ink-600/15 px-4 py-2.5 text-sm font-medium hover:border-ink transition-colors"
      >
        Sort: {current.label} <ChevronDown size={14} />
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-52 rounded-2xl bg-white shadow-card border border-black/5 py-2 z-20">
          {options.map((o) => (
            <button
              key={o.value}
              onClick={() => {
                onChange(o.value);
                setOpen(false);
              }}
              className={`w-full text-left px-4 py-2 text-sm hover:bg-petal-50 ${
                o.value === value ? 'text-petal-600 font-semibold' : 'text-ink-700'
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SortDropdown;
