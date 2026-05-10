import React from 'react';

export const metadata = {
  title: 'Shipping Policy | Nutrique',
  description: 'Learn about our shipping standards, delivery timelines, and packaging quality.',
};

export default function ShippingPolicy() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-obsidian">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-16">
          <h1 className="font-serif text-5xl md:text-6xl text-brand-gold mb-6 tracking-tight uppercase">Shipping Policy</h1>
          <div className="h-1 w-24 bg-brand-gold mx-auto mb-8 opacity-30"></div>
          <p className="font-sans text-champagne/60 text-lg uppercase tracking-widest">Last Updated: May 10, 2026</p>
        </header>

        <div className="glass-card p-8 md:p-12 space-y-12">
          <section>
            <p className="text-champagne/80 text-xl leading-relaxed text-center">
              At Nutrique, every order is prepared with a focus on freshness, consistency, and product integrity.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-3xl text-brand-gold mb-6 uppercase tracking-wide">1. Order Processing</h2>
            <p className="text-champagne/70 leading-relaxed mb-4">
              Orders are typically processed within 1–3 business days after confirmation.
            </p>
            <p className="text-champagne/70 leading-relaxed mb-4">
              During periods of high demand, processing times may extend slightly.
            </p>
            <p className="text-champagne/70 leading-relaxed font-medium text-soft-gold">
              Customers will receive shipping confirmation and tracking details once orders are dispatched.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-3xl text-brand-gold mb-6 uppercase tracking-wide">2. Delivery Timelines</h2>
            <p className="text-champagne/70 leading-relaxed mb-6">Estimated delivery timelines:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-gold-border/20 p-6 rounded-xl bg-white/5">
                <h3 className="font-sans font-bold text-brand-gold mb-2 uppercase tracking-wider text-sm">Metro Cities</h3>
                <p className="text-champagne/80 text-2xl font-serif">2–5 Business Days</p>
              </div>
              <div className="border border-gold-border/20 p-6 rounded-xl bg-white/5">
                <h3 className="font-sans font-bold text-brand-gold mb-2 uppercase tracking-wider text-sm">Non-Metro Locations</h3>
                <p className="text-champagne/80 text-2xl font-serif">4–8 Business Days</p>
              </div>
            </div>
            <p className="text-champagne/60 text-sm mt-6 italic">
              Delivery timelines may vary based on courier availability, weather conditions, public holidays, or regional serviceability.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-3xl text-brand-gold mb-6 uppercase tracking-wide">3. Shipping Coverage</h2>
            <p className="text-champagne/70 leading-relaxed mb-4">
              We currently ship across most serviceable pin codes within India.
            </p>
            <p className="text-champagne/70 leading-relaxed">
              In cases where delivery is not possible, customers will be informed and refunded accordingly.
            </p>
          </section>

          <section className="bg-white/5 p-8 rounded-xl border border-brand-gold/20">
            <h2 className="font-serif text-3xl text-brand-gold mb-6 uppercase tracking-wide">4. Packaging & Freshness</h2>
            <p className="text-champagne/70 leading-relaxed mb-6">
              Nutrique products are packed in freshness-sealed packaging designed to preserve quality during transit and storage.
            </p>
            <p className="text-brand-gold font-medium mb-4 uppercase tracking-wider text-sm">Customers are advised to:</p>
            <ul className="list-disc list-inside text-champagne/60 space-y-2 ml-4">
              <li>Store products in a cool, dry place</li>
              <li>Avoid direct sunlight and excessive humidity</li>
              <li>Consume products within the recommended period after opening</li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-3xl text-brand-gold mb-6 uppercase tracking-wide">5. Delayed or Failed Deliveries</h2>
            <p className="text-champagne/70 leading-relaxed mb-4">Nutrique is not liable for delays caused by:</p>
            <ul className="list-disc list-inside text-champagne/60 space-y-2 ml-4">
              <li>Incorrect shipping information</li>
              <li>Courier disruptions</li>
              <li>Natural events or force majeure situations</li>
              <li>Customer unavailability during delivery attempts</li>
            </ul>
            <p className="text-champagne/70 leading-relaxed mt-6 font-medium text-soft-gold">
              Repeated failed delivery attempts may result in order cancellation.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-3xl text-brand-gold mb-6 uppercase tracking-wide">6. Damaged Orders</h2>
            <p className="text-champagne/70 leading-relaxed mb-6">
              If your order arrives damaged, please contact us within 48 hours of delivery with:
            </p>
            <ul className="list-disc list-inside text-champagne/60 space-y-2 ml-4 mb-6">
              <li>Order ID</li>
              <li>Images of damaged packaging/product</li>
              <li>Description of the issue</li>
            </ul>
            <p className="text-champagne/70 leading-relaxed font-medium text-brand-gold">
              Eligible cases may qualify for replacement or refund review.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-3xl text-brand-gold mb-6 uppercase tracking-wide">7. Return & Refund Eligibility</h2>
            <p className="text-champagne/70 leading-relaxed mb-6">
              Due to the consumable nature of our products, opened food items are generally not eligible for return.
            </p>
            <p className="text-brand-gold font-medium mb-4 uppercase tracking-wider text-sm">Refunds or replacements may be considered only in cases involving:</p>
            <ul className="list-disc list-inside text-champagne/60 space-y-2 ml-4">
              <li>Damaged delivery</li>
              <li>Incorrect product received</li>
              <li>Manufacturing defect</li>
            </ul>
          </section>

          <section className="pt-12 border-t border-gold-border/20 text-center">
            <h2 className="font-serif text-3xl text-brand-gold mb-6 uppercase tracking-wide">8. Contact</h2>
            <p className="text-champagne/70 leading-relaxed mb-4">
              For shipping-related queries:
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

