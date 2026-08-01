import { Star } from 'lucide-react';

const RatingStars = ({ rating = 0, size = 14 }) => {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          className={i <= Math.round(rating) ? 'fill-gold-500 text-gold-500' : 'fill-transparent text-ink-600/20'}
        />
      ))}
    </div>
  );
};

export default RatingStars;
