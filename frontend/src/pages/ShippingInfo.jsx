import { Truck, Clock, MapPin, PackageCheck } from 'lucide-react';
import InfoPageLayout from '../components/InfoPageLayout';

const tiers = [
  { zone: 'Metro Cities', time: '2–4 business days', fee: 'Free above ₹999, else ₹99' },
  { zone: 'Other Cities & Towns', time: '4–6 business days', fee: 'Free above ₹999, else ₹129' },
  { zone: 'Remote / North-East Areas', time: '6–9 business days', fee: 'Free above ₹1499, else ₹149' },
  { zone: 'International', time: '10–16 business days', fee: 'Calculated at checkout' },
];

const steps = [
  { icon: PackageCheck, title: 'Order Confirmed', desc: 'You receive an email & SMS confirmation instantly.' },
  { icon: Clock, title: 'Packed & Dispatched', desc: 'Ships within 24–48 hours from our fulfilment centre.' },
  { icon: Truck, title: 'On the Way', desc: 'Track live updates using your order ID.' },
  { icon: MapPin, title: 'Delivered', desc: 'Contactless delivery with OTP verification available.' },
];

const ShippingInfo = () => (
  <InfoPageLayout
    eyebrow="Support"
    title="Shipping Information"
    subtitle="Everything you need to know about how, when, and where we deliver."
  >
    <div className="grid sm:grid-cols-2 gap-5 mb-14">
      {steps.map(({ icon: Icon, title, desc }) => (
        <div key={title} className="card p-6 flex gap-4">
          <div className="h-11 w-11 rounded-2xl bg-petal-100 text-petal-600 flex items-center justify-center shrink-0">
            <Icon size={19} />
          </div>
          <div>
            <p className="font-semibold text-sm">{title}</p>
            <p className="text-xs text-ink-600/60 mt-1">{desc}</p>
          </div>
        </div>
      ))}
    </div>

    <h3 className="font-display font-semibold text-xl mb-4">Delivery Timelines & Charges</h3>
    <div className="card overflow-hidden overflow-x-auto mb-10">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-petal-50 text-left text-ink-600/60">
            <th className="p-4 font-medium">Zone</th>
            <th className="p-4 font-medium">Estimated Delivery</th>
            <th className="p-4 font-medium">Shipping Fee</th>
          </tr>
        </thead>
        <tbody>
          {tiers.map((t) => (
            <tr key={t.zone} className="border-t border-petal-900/5">
              <td className="p-4 font-medium">{t.zone}</td>
              <td className="p-4 text-ink-600/70">{t.time}</td>
              <td className="p-4 text-ink-600/70">{t.fee}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <div className="space-y-6 text-sm text-ink-600/70 leading-relaxed">
      <p>
        Orders are processed and dispatched from our Pune fulfilment centre within 24–48 hours of confirmation,
        excluding Sundays and public holidays. You'll receive a tracking link via email and SMS as soon as your
        order ships.
      </p>
      <p>
        Currently we deliver to over 24,000 pin codes across India, plus select international destinations.
        Enter your pin code on any product page to check serviceability before you order.
      </p>
      <p>
        For questions about a specific shipment, visit the <strong>Track Order</strong> page or reach out to our
        support team via the Contact Us page.
      </p>
    </div>
  </InfoPageLayout>
);

export default ShippingInfo;
