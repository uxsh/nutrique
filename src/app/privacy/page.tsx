import React from 'react';

export const metadata = {
  title: 'Privacy Policy | Nutrique',
  description: 'How we protect your data and maintain your privacy at Nutrique.',
};

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-obsidian">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-16">
          <h1 className="font-serif text-5xl md:text-6xl text-brand-gold mb-6 tracking-tight uppercase">Privacy Policy</h1>
          <div className="h-1 w-24 bg-brand-gold mx-auto mb-8 opacity-30"></div>
          <p className="font-sans text-champagne/60 text-lg uppercase tracking-widest">Last Updated: May 10, 2026</p>
        </header>

        <div className="glass-card p-8 md:p-12 space-y-12">
          <section>
            <p className="text-champagne/80 text-xl leading-relaxed mb-6">
              Welcome to Nutrique.
            </p>
            <p className="text-champagne/70 leading-relaxed">
              At Nutrique, we value your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit or make a purchase from our website.
            </p>
            <p className="text-champagne/70 leading-relaxed mt-4">
              By using our website, you agree to the practices described in this policy.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-3xl text-brand-gold mb-6 uppercase tracking-wide">1. Information We Collect</h2>
            <p className="text-champagne/70 leading-relaxed mb-6">
              We may collect the following categories of information:
            </p>
            
            <div className="space-y-8">
              <div>
                <h3 className="text-soft-gold font-medium mb-3 uppercase tracking-wider text-sm">Personal Information</h3>
                <ul className="list-disc list-inside text-champagne/60 space-y-2 ml-4">
                  <li>Full name</li>
                  <li>Email address</li>
                  <li>Phone number</li>
                  <li>Shipping and billing address</li>
                  <li>Payment-related information</li>
                  <li>Account credentials (if applicable)</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-soft-gold font-medium mb-3 uppercase tracking-wider text-sm">Order & Transaction Information</h3>
                <ul className="list-disc list-inside text-champagne/60 space-y-2 ml-4">
                  <li>Products purchased</li>
                  <li>Subscription preferences</li>
                  <li>Delivery information</li>
                  <li>Order history</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-soft-gold font-medium mb-3 uppercase tracking-wider text-sm">Device & Usage Information</h3>
                <ul className="list-disc list-inside text-champagne/60 space-y-2 ml-4">
                  <li>IP address</li>
                  <li>Browser type</li>
                  <li>Device information</li>
                  <li>Pages visited</li>
                  <li>Session duration</li>
                  <li>Referral source</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-serif text-3xl text-brand-gold mb-6 uppercase tracking-wide">2. How We Use Your Information</h2>
            <p className="text-champagne/70 leading-relaxed mb-4">We use your information to:</p>
            <ul className="list-disc list-inside text-champagne/60 space-y-2 ml-4">
              <li>Process and fulfill orders</li>
              <li>Deliver products and services</li>
              <li>Manage subscriptions</li>
              <li>Provide customer support</li>
              <li>Improve website performance and user experience</li>
              <li>Communicate order updates and promotional information</li>
              <li>Prevent fraud and unauthorized activity</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-3xl text-brand-gold mb-6 uppercase tracking-wide">3. Payment Information</h2>
            <p className="text-champagne/70 leading-relaxed">
              Payments made through our website are securely processed through third-party payment gateways.
            </p>
            <p className="text-champagne/70 leading-relaxed mt-4 font-medium text-soft-gold">
              Nutrique does not directly store your complete card or banking information on our servers.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-3xl text-brand-gold mb-6 uppercase tracking-wide">4. Cookies & Tracking Technologies</h2>
            <p className="text-champagne/70 leading-relaxed mb-4">We may use cookies and similar technologies to:</p>
            <ul className="list-disc list-inside text-champagne/60 space-y-2 ml-4">
              <li>Improve website functionality</li>
              <li>Analyze traffic and user behavior</li>
              <li>Remember user preferences</li>
              <li>Support marketing and retargeting efforts</li>
            </ul>
            <p className="text-champagne/60 text-sm mt-6 italic">
              You may disable cookies through your browser settings, though certain website functions may become unavailable.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-3xl text-brand-gold mb-6 uppercase tracking-wide">5. Sharing of Information</h2>
            <p className="text-champagne/70 leading-relaxed mb-4 font-medium text-brand-gold">We do not sell your personal information.</p>
            <p className="text-champagne/70 leading-relaxed mb-4">We may share information with:</p>
            <ul className="list-disc list-inside text-champagne/60 space-y-2 ml-4">
              <li>Shipping and logistics partners</li>
              <li>Payment gateway providers</li>
              <li>Analytics and marketing service providers</li>
              <li>Legal authorities where required by law</li>
            </ul>
            <p className="text-champagne/60 text-sm mt-6">
              All third-party partners are expected to maintain reasonable confidentiality and security standards.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-3xl text-brand-gold mb-6 uppercase tracking-wide">6. Data Security</h2>
            <p className="text-champagne/70 leading-relaxed">
              We implement reasonable technical and organizational measures to protect your personal information.
            </p>
            <p className="text-champagne/60 text-sm mt-4 italic">
              However, no method of transmission over the internet or electronic storage is completely secure, and absolute security cannot be guaranteed.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-3xl text-brand-gold mb-6 uppercase tracking-wide">7. Your Rights</h2>
            <p className="text-champagne/70 leading-relaxed mb-4">You may request to:</p>
            <ul className="list-disc list-inside text-champagne/60 space-y-2 ml-4">
              <li>Access your personal information</li>
              <li>Correct inaccurate information</li>
              <li>Delete your account information</li>
              <li>Unsubscribe from marketing communications</li>
            </ul>
            <p className="text-champagne/70 leading-relaxed mt-6">
              Requests may be submitted through our support channels.
            </p>
          </section>

          <section className="bg-white/5 p-8 rounded-xl border border-brand-gold/20">
            <h2 className="font-serif text-3xl text-brand-gold mb-6 uppercase tracking-wide">8. Product & Health Disclaimer</h2>
            <p className="text-champagne/70 leading-relaxed mb-4">
              Nutrique products are intended for general wellness and nutritional convenience purposes only.
            </p>
            <p className="text-brand-gold font-medium mb-4 italic">
              Our products are not intended to diagnose, treat, cure, or prevent any disease.
            </p>
            <p className="text-champagne/70 leading-relaxed">
              Customers with allergies, dietary restrictions, or medical conditions should review ingredient information carefully and consult a qualified healthcare professional where appropriate.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-3xl text-brand-gold mb-6 uppercase tracking-wide">9. Children’s Privacy</h2>
            <p className="text-champagne/70 leading-relaxed">
              Our website and services are not intended for individuals under 18 years of age.
            </p>
            <p className="text-champagne/70 leading-relaxed mt-2">
              We do not knowingly collect personal information from minors.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-3xl text-brand-gold mb-6 uppercase tracking-wide">10. Changes to This Policy</h2>
            <p className="text-champagne/70 leading-relaxed">
              We may update this Privacy Policy periodically.
            </p>
            <p className="text-champagne/70 leading-relaxed mt-2">
              Any updates will be reflected on this page with a revised effective date.
            </p>
          </section>

          <section className="pt-12 border-t border-gold-border/20">
            <h2 className="font-serif text-3xl text-brand-gold mb-6 uppercase tracking-wide">11. Contact Us</h2>
            <p className="text-champagne/70 leading-relaxed mb-4">
              For questions regarding this Privacy Policy, please contact:
            </p>
            <div className="text-champagne/80">
              <p className="font-serif text-xl text-soft-gold mb-1">Nutrique</p>
              <p>Email: <a href="mailto:support@nutrique.live" className="text-brand-gold hover:underline transition-all">support@nutrique.live</a></p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

