import React from 'react';

export const metadata = {
  title: 'Terms of Service | Nutrique',
  description: 'The legal agreement for using Nutrique services and products.',
};

export default function TermsOfService() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-obsidian">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-16">
          <h1 className="font-serif text-5xl md:text-6xl text-brand-gold mb-6 tracking-tight uppercase">Terms of Service</h1>
          <div className="h-1 w-24 bg-brand-gold mx-auto mb-8 opacity-30"></div>
          <p className="font-sans text-champagne/60 text-lg uppercase tracking-widest">Last Updated: May 10, 2026</p>
        </header>

        <div className="glass-card p-8 md:p-12 space-y-12">
          <section>
            <p className="text-champagne/80 text-xl leading-relaxed mb-6">
              These Terms of Service govern your use of the Nutrique website and services.
            </p>
            <p className="text-champagne/70 leading-relaxed">
              By accessing or using our website, you agree to these Terms.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-3xl text-brand-gold mb-6 uppercase tracking-wide">1. Eligibility</h2>
            <p className="text-champagne/70 leading-relaxed mb-4">By using this website, you confirm that:</p>
            <ul className="list-disc list-inside text-champagne/60 space-y-2 ml-4">
              <li>You are at least 18 years old</li>
              <li>You are legally capable of entering into binding agreements</li>
              <li>The information provided by you is accurate and complete</li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-3xl text-brand-gold mb-6 uppercase tracking-wide">2. Products & Services</h2>
            <p className="text-champagne/70 leading-relaxed mb-4">
              Nutrique offers wellness-oriented nutritional products intended for general consumption and convenience.
            </p>
            <p className="text-champagne/60 text-sm italic">
              Product availability, pricing, ingredients, packaging, and specifications may change without prior notice.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-3xl text-brand-gold mb-6 uppercase tracking-wide">3. Orders & Payments</h2>
            <p className="text-champagne/70 leading-relaxed mb-4">All orders are subject to:</p>
            <ul className="list-disc list-inside text-champagne/60 space-y-2 ml-4">
              <li>Product availability</li>
              <li>Payment authorization</li>
              <li>Verification checks</li>
            </ul>
            <p className="text-champagne/70 leading-relaxed mt-6">
              Nutrique reserves the right to refuse or cancel orders at its discretion.
            </p>
            <p className="text-champagne/70 leading-relaxed mt-2">
              Prices listed on the website are subject to change without prior notice.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-3xl text-brand-gold mb-6 uppercase tracking-wide">4. Subscription Services</h2>
            <p className="text-champagne/70 leading-relaxed mb-4">
              Where applicable, subscription-based orders may renew according to the selected plan.
            </p>
            <p className="text-champagne/70 leading-relaxed">
              Customers may manage or cancel subscriptions through their account settings or by contacting support.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-3xl text-brand-gold mb-6 uppercase tracking-wide">5. Product Information</h2>
            <p className="text-champagne/70 leading-relaxed mb-4">We make reasonable efforts to accurately display:</p>
            <ul className="list-disc list-inside text-champagne/60 space-y-2 ml-4">
              <li>Product descriptions</li>
              <li>Ingredient information</li>
              <li>Nutritional details</li>
              <li>Packaging visuals</li>
            </ul>
            <p className="text-champagne/60 text-sm mt-6 italic">
              However, minor variations may occur due to sourcing, manufacturing, or display settings.
            </p>
          </section>

          <section className="bg-white/5 p-8 rounded-xl border border-brand-gold/20">
            <h2 className="font-serif text-3xl text-brand-gold mb-6 uppercase tracking-wide">6. Health & Allergy Disclaimer</h2>
            <p className="text-champagne/70 leading-relaxed mb-4">
              Customers are responsible for reviewing ingredient information prior to consumption.
            </p>
            <p className="text-brand-gold font-medium mb-4">Nutrique products may contain or be processed in facilities handling:</p>
            <ul className="list-disc list-inside text-champagne/60 space-y-2 ml-4">
              <li>Tree nuts</li>
              <li>Seeds</li>
              <li>Dried fruits</li>
              <li>Other allergens</li>
            </ul>
            <p className="text-champagne/60 text-sm mt-6 italic">
              Nutrique is not responsible for allergic reactions, misuse, or failure to follow storage and consumption instructions.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-3xl text-brand-gold mb-6 uppercase tracking-wide">7. Intellectual Property</h2>
            <p className="text-champagne/70 leading-relaxed mb-4">All content on this website, including:</p>
            <ul className="list-disc list-inside text-champagne/60 space-y-2 ml-4">
              <li>Logos</li>
              <li>Branding</li>
              <li>Designs</li>
              <li>Product names</li>
              <li>Graphics</li>
              <li>Written content</li>
            </ul>
            <p className="text-champagne/70 leading-relaxed mt-6">
              is the property of Nutrique and may not be copied, reproduced, or distributed without prior written permission.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-3xl text-brand-gold mb-6 uppercase tracking-wide">8. Limitation of Liability</h2>
            <p className="text-champagne/70 leading-relaxed mb-4">Nutrique shall not be liable for:</p>
            <ul className="list-disc list-inside text-champagne/60 space-y-2 ml-4">
              <li>Indirect or consequential damages</li>
              <li>Delivery delays outside reasonable control</li>
              <li>Product misuse</li>
              <li>Website interruptions</li>
              <li>Temporary unavailability of services</li>
            </ul>
            <p className="text-soft-gold font-medium mt-6">
              Our total liability shall not exceed the amount paid for the relevant order.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-3xl text-brand-gold mb-6 uppercase tracking-wide">9. User Conduct</h2>
            <p className="text-champagne/70 leading-relaxed mb-4">Users agree not to:</p>
            <ul className="list-disc list-inside text-champagne/60 space-y-2 ml-4">
              <li>Use the website for unlawful activity</li>
              <li>Attempt unauthorized access</li>
              <li>Disrupt website functionality</li>
              <li>Misrepresent personal information</li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-3xl text-brand-gold mb-6 uppercase tracking-wide">10. Governing Law</h2>
            <p className="text-champagne/70 leading-relaxed">
              These Terms shall be governed by and interpreted in accordance with the laws of India.
            </p>
            <p className="text-champagne/70 leading-relaxed mt-4 font-medium text-brand-gold">
              Any disputes shall be subject to the jurisdiction of the courts located in Kolkata, West Bengal.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-3xl text-brand-gold mb-6 uppercase tracking-wide">11. Changes to Terms</h2>
            <p className="text-champagne/70 leading-relaxed">
              Nutrique reserves the right to update these Terms periodically.
            </p>
            <p className="text-champagne/70 leading-relaxed mt-4 italic">
              Continued use of the website after updates constitutes acceptance of revised Terms.
            </p>
          </section>

          <section className="pt-12 border-t border-gold-border/20">
            <h2 className="font-serif text-3xl text-brand-gold mb-6 uppercase tracking-wide">12. Contact</h2>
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

