import { useState } from 'react';
import { PackageSearch, CheckCircle2, Truck, Home as HomeIcon } from 'lucide-react';
import InfoPageLayout from '../components/InfoPageLayout';

const stages = [
  { icon: CheckCircle2, label: 'Order Confirmed' },
  { icon: PackageSearch, label: 'Packed' },
  { icon: Truck, label: 'Out for Delivery' },
  { icon: HomeIcon, label: 'Delivered' },
];

const TrackOrder = () => {
  const [orderId, setOrderId] = useState('');
  const [tracked, setTracked] = useState(false);

  const handleTrack = (e) => {
    e.preventDefault();
    if (orderId.trim()) setTracked(true);
  };

  return (
    <InfoPageLayout eyebrow="Support" title="Track Your Order" subtitle="Enter your order ID to see live delivery status.">
      <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-14">
        <input
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          placeholder="e.g. SS-2026-00842"
          className="input-field flex-1"
        />
        <button type="submit" className="btn-primary shrink-0">Track</button>
      </form>

      {tracked && (
        <div className="card p-8">
          <p className="text-sm text-ink-600/50 mb-1">Order</p>
          <p className="font-display font-semibold text-lg mb-8">{orderId}</p>
          <div className="flex items-center justify-between relative">
            <div className="absolute top-5 left-0 right-0 h-0.5 bg-petal-gradient rounded-full" />
            {stages.map(({ icon: Icon, label }, i) => (
              <div key={label} className="relative flex flex-col items-center gap-2 z-10 text-center flex-1">
                <div className={`h-10 w-10 rounded-full flex items-center justify-center ${i <= 1 ? 'bg-petal-gradient text-white' : 'bg-white border-2 border-petal-200 text-petal-300'}`}>
                  <Icon size={17} />
                </div>
                <span className="text-xs text-ink-600/60 max-w-[80px]">{label}</span>
              </div>
            ))}
          </div>
          <p className="text-sm text-ink-600/60 text-center mt-10">
            Your order has been packed and will be handed to our courier partner shortly. Estimated delivery in 3–5 business days.
          </p>
        </div>
      )}
    </InfoPageLayout>
  );
};

export default TrackOrder;
