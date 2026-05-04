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
          <h1 className="font-serif text-5xl md:text-6xl text-brand-gold mb-6 tracking-tight">Terms of Service</h1>
          <div className="h-1 w-24 bg-brand-gold mx-auto mb-8 opacity-30"></div>
          <p className="font-sans text-champagne/60 text-lg uppercase tracking-widest">Legal Framework</p>
        </header>

        <div className="glass-card p-8 md:p-12 space-y-12">
          <section>
            <h2 className="font-serif text-2xl text-brand-gold mb-4">Acceptance of Terms</h2>
            <p className="text-champagne/70 leading-relaxed">
              By accessing Nutrique.luxury, you agree to be bound by these Terms of Service. 
              Our services are intended for individuals who appreciate the finer things in life and 
              adhere to ethical commerce practices.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-brand-gold mb-4">Product Representation</h2>
            <p className="text-champagne/70 leading-relaxed">
              While we strive for absolute accuracy, the natural variations in our premium dry fruits 
              mean that appearances may differ slightly from digital representations. Quality and 
              luxury standards, however, remain absolute.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-brand-gold mb-4">Intellectual Property</h2>
            <p className="text-champagne/70 leading-relaxed">
              All content on this site, including the "Midnight Gold" design system, logos, and 
              exquisite product photography, is the exclusive property of Nutrique and protected 
              by international copyright laws.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-brand-gold mb-4">Governing Law</h2>
            <p className="text-champagne/70 leading-relaxed">
              These terms are governed by the laws of the jurisdiction in which Nutrique is 
              registered. Any disputes shall be resolved in the spirit of luxury and mutual respect, 
              failing which, through the appropriate legal channels.
            </p>
          </section>

          <div className="pt-8 border-t border-gold-border/20">
            <p className="text-champagne/40 text-sm italic text-center">
              Last updated: May 2026. Excellence in every agreement.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
