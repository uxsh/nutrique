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
          <h1 className="font-serif text-5xl md:text-6xl text-brand-gold mb-6 tracking-tight">Privacy Policy</h1>
          <div className="h-1 w-24 bg-brand-gold mx-auto mb-8 opacity-30"></div>
          <p className="font-sans text-champagne/60 text-lg uppercase tracking-widest">Your Privacy, Our Priority</p>
        </header>

        <div className="glass-card p-8 md:p-12 space-y-12">
          <section>
            <h2 className="font-serif text-2xl text-brand-gold mb-4">Introduction</h2>
            <p className="text-champagne/70 leading-relaxed">
              At Nutrique, we are committed to protecting the privacy and security of our clients. 
              This Privacy Policy describes how we collect, use, and protect your personal information 
              when you visit our website or make a purchase.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-brand-gold mb-4">Information We Collect</h2>
            <p className="text-champagne/70 leading-relaxed mb-4">
              We collect information that you provide directly to us, including:
            </p>
            <ul className="list-disc list-inside text-champagne/60 space-y-2 ml-4">
              <li>Name and contact information (email, phone, address)</li>
              <li>Payment details (processed securely via our payment partners)</li>
              <li>Purchase history and preferences</li>
              <li>Communication history with our concierge team</li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-brand-gold mb-4">How We Use Your Data</h2>
            <p className="text-champagne/70 leading-relaxed">
              Your information is used solely to enhance your luxury experience: 
              fulfilling orders, providing personalized recommendations, and communicating exclusive offers. 
              We never sell your data to third parties.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-brand-gold mb-4">Data Security</h2>
            <p className="text-champagne/70 leading-relaxed">
              We employ industry-standard encryption and security protocols to ensure your data remains confidential. 
              Our systems are regularly audited to maintain the highest standards of data protection.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-brand-gold mb-4">Your Rights</h2>
            <p className="text-champagne/70 leading-relaxed">
              You have the right to access, correct, or delete your personal information at any time. 
              Simply contact our data privacy officer at nutriqueops@gmail.com for assistance.
            </p>
          </section>

          <div className="pt-8 border-t border-gold-border/20">
            <p className="text-champagne/40 text-sm italic text-center">
              Last updated: May 2026. Your trust is the foundation of our brand.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
