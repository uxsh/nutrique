import React from 'react';

export const metadata = {
  title: 'Shipping Policy | Nutrique',
  description: 'Learn about our white-glove delivery services and shipping standards.',
};

export default function ShippingPolicy() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-obsidian">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-16">
          <h1 className="font-serif text-5xl md:text-6xl text-brand-gold mb-6 tracking-tight">Shipping Policy</h1>
          <div className="h-1 w-24 bg-brand-gold mx-auto mb-8 opacity-30"></div>
          <p className="font-sans text-champagne/60 text-lg uppercase tracking-widest">Global Luxury Delivery</p>
        </header>

        <div className="glass-card p-8 md:p-12 space-y-12">
          <section>
            <h2 className="font-serif text-2xl text-brand-gold mb-4">White-Glove Delivery</h2>
            <p className="text-champagne/70 leading-relaxed text-lg">
              At Nutrique, we understand that luxury lies in the details. Every order is hand-packed in our climate-controlled 
              facilities and shipped using premium logistics partners to ensure your dry fruits and nuts arrive in peak condition.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-brand-gold mb-4">Shipping Rates & Timelines</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div className="border border-gold-border/20 p-6 rounded-xl">
                <h3 className="font-sans font-bold text-brand-gold mb-2 uppercase tracking-wider text-sm">Domestic (Standard)</h3>
                <p className="text-champagne/60">3-5 Business Days</p>
                <p className="text-brand-gold mt-2 font-bold">Complimentary</p>
              </div>
              <div className="border border-gold-border/20 p-6 rounded-xl">
                <h3 className="font-sans font-bold text-brand-gold mb-2 uppercase tracking-wider text-sm">Domestic (Express)</h3>
                <p className="text-champagne/60">Next Business Day</p>
                <p className="text-brand-gold mt-2 font-bold">$25.00</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-brand-gold mb-4">International Shipments</h2>
            <p className="text-champagne/70 leading-relaxed">
              We proudly ship to over 50 countries. International shipping rates are calculated at checkout based on 
              destination and weight. Please note that customs duties and taxes are the responsibility of the recipient.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-brand-gold mb-4">Temperature Controlled Packaging</h2>
            <p className="text-champagne/70 leading-relaxed">
              To maintain the exquisite oils and textures of our premium selections, all orders are shipped in 
              insulated, sustainable packaging designed to withstand varying environmental conditions during transit.
            </p>
          </section>

          <div className="pt-8 border-t border-gold-border/20">
            <p className="text-champagne/40 text-sm italic text-center">
              Last updated: May 2026. For further inquiries, contact our concierge at nutriqueops@gmail.com
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
