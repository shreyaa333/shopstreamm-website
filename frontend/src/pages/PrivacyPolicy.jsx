import InfoPageLayout from '../components/InfoPageLayout';

const sections = [
  {
    title: '1. Information We Collect',
    body: `We collect information you provide directly (name, email, phone, shipping address, payment details) as well as data collected automatically (device information, browsing behaviour, cookies) to operate and improve ShopStream.`,
  },
  {
    title: '2. How We Use Your Information',
    body: `Your information is used to process orders, personalize your shopping experience, send order updates and promotional communications (which you can opt out of at any time), prevent fraud, and comply with legal obligations.`,
  },
  {
    title: '3. Payment Security',
    body: `We do not store your full card details on our servers. All payments are processed through PCI-DSS compliant payment gateways using industry-standard encryption.`,
  },
  {
    title: '4. Cookies',
    body: `ShopStream uses cookies and similar technologies to remember your preferences, keep you logged in, and understand how you use our site. You can control cookies through your browser settings.`,
  },
  {
    title: '5. Sharing of Information',
    body: `We do not sell your personal data. Information may be shared with trusted logistics partners, payment processors, and service providers strictly to fulfil your orders, and with authorities where required by law.`,
  },
  {
    title: '6. Data Retention',
    body: `We retain your data only as long as necessary to provide our services and comply with legal, accounting, or reporting requirements.`,
  },
  {
    title: '7. Your Rights',
    body: `You may access, correct, or request deletion of your personal data at any time by contacting your-privacy-email@example.com or through your Profile page.`,
  },
  {
    title: '8. Children\u2019s Privacy',
    body: `ShopStream is not directed at children under 13, and we do not knowingly collect personal information from them.`,
  },
  {
    title: '9. Changes to This Policy',
    body: `We may update this Privacy Policy periodically. Material changes will be notified via email or a prominent notice on our website.`,
  },
];

const PrivacyPolicy = () => (
  <InfoPageLayout
    eyebrow="Legal"
    title="Privacy Policy"
    subtitle="Your trust matters to us. Here's exactly how we collect, use, and protect your data."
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

export default PrivacyPolicy;
