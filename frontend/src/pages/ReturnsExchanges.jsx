import { RotateCcw, Ban, CheckCircle2 } from 'lucide-react';
import InfoPageLayout from '../components/InfoPageLayout';

const eligible = [
  'Item is unused, unwashed, and has original tags attached',
  'Original packaging and invoice are included',
  'Return is initiated within 15 days of delivery',
  'Footwear is returned with the original shoebox, undamaged',
];

const nonEligible = [
  'Innerwear, lingerie, and swimwear (for hygiene reasons)',
  'Beauty & personal care products that have been opened or used',
  'Customized, personalized, or made-to-order items',
  'Items marked "Final Sale" at checkout',
];

const ReturnsExchanges = () => (
  <InfoPageLayout
    eyebrow="Support"
    title="Returns & Exchanges"
    subtitle="Not the perfect fit? We've made returns simple, fast, and free."
  >
    <div className="grid sm:grid-cols-3 gap-5 mb-12 text-center">
      {[
        ['15-Day Window', 'From the date of delivery'],
        ['Free Pickup', 'In most serviceable pin codes'],
        ['7–10 Day Refunds', 'Straight to your original payment method'],
      ].map(([title, desc]) => (
        <div key={title} className="card p-6">
          <RotateCcw size={20} className="text-petal-500 mx-auto mb-3" />
          <p className="font-display font-semibold">{title}</p>
          <p className="text-xs text-ink-600/60 mt-1">{desc}</p>
        </div>
      ))}
    </div>

    <div className="grid sm:grid-cols-2 gap-8">
      <div>
        <h3 className="font-display font-semibold text-lg mb-4 flex items-center gap-2">
          <CheckCircle2 size={18} className="text-green-500" /> Eligible for Return
        </h3>
        <ul className="space-y-3 text-sm text-ink-600/70">
          {eligible.map((item) => (
            <li key={item} className="flex gap-2">
              <span className="text-petal-400 mt-0.5">•</span> {item}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="font-display font-semibold text-lg mb-4 flex items-center gap-2">
          <Ban size={18} className="text-red-400" /> Not Eligible
        </h3>
        <ul className="space-y-3 text-sm text-ink-600/70">
          {nonEligible.map((item) => (
            <li key={item} className="flex gap-2">
              <span className="text-petal-400 mt-0.5">•</span> {item}
            </li>
          ))}
        </ul>
      </div>
    </div>

    <div className="mt-12 card p-7">
      <h3 className="font-display font-semibold text-lg mb-3">How to Initiate a Return</h3>
      <ol className="space-y-2 text-sm text-ink-600/70 list-decimal list-inside">
        <li>Go to your Profile and select the order you'd like to return.</li>
        <li>Choose "Return" or "Exchange" and select a reason.</li>
        <li>Schedule a free pickup, or drop the package at your nearest courier point.</li>
        <li>Once inspected, your refund or exchange is processed within 7–10 business days.</li>
      </ol>
    </div>
  </InfoPageLayout>
);

export default ReturnsExchanges;
