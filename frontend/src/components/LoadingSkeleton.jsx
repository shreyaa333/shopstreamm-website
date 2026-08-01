export const ProductCardSkeleton = () => (
  <div className="rounded-3xl overflow-hidden border border-black/5">
    <div className="skeleton aspect-[3/4] w-full" />
    <div className="p-4 space-y-2">
      <div className="skeleton h-3 w-1/2 rounded-full" />
      <div className="skeleton h-4 w-3/4 rounded-full" />
      <div className="skeleton h-4 w-1/3 rounded-full" />
    </div>
  </div>
);

export const ProductGridSkeleton = ({ count = 8 }) => (
  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
    {Array.from({ length: count }).map((_, i) => (
      <ProductCardSkeleton key={i} />
    ))}
  </div>
);
