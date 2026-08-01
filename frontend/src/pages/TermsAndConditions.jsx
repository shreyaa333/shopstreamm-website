import InfoPageLayout from '../components/InfoPageLayout';

const sections = [
  {
    title: '1. Acceptance of Terms',
    body: `By accessing or placing an order on ShopStream, you agree to be bound by these Terms & Conditions, our Privacy Policy, and our Returns & Exchanges policy. If you do not agree, please do not use this website.`,
  },
  {
    title: '2. Eligibility',
    body: `You must be at least 18 years old, or be using ShopStream under the supervision of a parent or legal guardian, to place an order. By creating an account, you confirm that the information you provide is accurate and current.`,
  },
  {
    title: '3. Products & Pricing',
    body: `All prices are listed in Indian Rupees (INR) and are inclusive of applicable taxes unless stated otherwise. We reserve the right to modify prices, discontinue products, or correct pricing errors at any time without prior notice. Product images are for representation; slight variation in colour or texture may occur due to screen settings or handcrafted detailing.`,
  },
  {
    title: '4. Orders & Payment',
    body: `An order is confirmed only after successful payment authorization. We accept major credit/debit cards, UPI, net banking, and select wallets. ShopStream reserves the right to refuse or cancel any order due to stock unavailability, pricing errors, or suspected fraudulent activity — in which case a full refund will be issued.`,
  },
  {
    title: '5. Shipping & Delivery',
    body: `Estimated delivery timelines are provided at checkout and may vary based on location and product availability. ShopStream is not liable for delays caused by courier partners, customs, or circumstances beyond our reasonable control. See our Shipping Info page for full details.`,
  },
  {
    title: '6. Returns, Exchanges & Refunds',
    body: `Eligible items may be returned within 15 days of delivery in original, unused condition with tags intact. Refunds are processed to the original payment method within 7–10 business days of the returned item passing quality inspection. Certain categories (innerwear, beauty products, customized items) are non-returnable for hygiene and safety reasons.`,
  },
  {
    title: '7. User Accounts',
    body: `You are responsible for maintaining the confidentiality of your account credentials and for all activities under your account. Notify us immediately of any unauthorized use.`,
  },
  {
    title: '8. Intellectual Property',
    body: `All content on ShopStream — including logos, product photography, designs, and text — is the property of ShopStream Services and Technologies Pvt. Ltd. and may not be reproduced without written consent.`,
  },
  {
    title: '9. Limitation of Liability',
    body: `ShopStream shall not be liable for any indirect, incidental, or consequential damages arising from the use of this website or its products, to the maximum extent permitted by applicable law.`,
  },
  {
    title: '10. Governing Law',
    body: `These Terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts of [Your City], [Your State] — update this to your registered business location.`,
  },
  {
    title: '11. Changes to These Terms',
    body: `We may revise these Terms from time to time. Continued use of the website after changes are posted constitutes acceptance of the revised Terms.`,
  },
];

const TermsAndConditions = () => (
  <InfoPageLayout
    eyebrow="Legal"
    title="Terms & Conditions"
    subtitle="Last updated: July 2026. Please read these terms carefully before using ShopStream."
  >
    <div className="space-y-8">
      {sections.map((s) => (
        <div key={s.title}>
          <h3 className="font-display font-semibold text-lg mb-2">{s.title}</h3>
          <p className="text-sm text-ink-600/70 leading-relaxed">{s.body}</p>
        </div>
      ))}
    </div>
  </InfoPageLayout>
);

export default TermsAndConditions;
