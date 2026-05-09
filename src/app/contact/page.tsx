'use client';

import { Mail, Phone, ArrowRight, MessageCircle, Clock } from 'lucide-react';

const InstagramIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-6 h-6"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

export default function ContactPage() {
  return (
    <div className="bg-obsidian min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h1 className="font-serif text-5xl font-bold text-champagne mb-8">Get in Touch</h1>
            <p className="font-sans text-gold-dust text-lg mb-12 leading-relaxed">
              Have questions about our sourcing or need assistance with an order?
              Our team is here to help.
            </p>

            <div className="space-y-8">
              {[
                { icon: <Mail />, title: "Email", value: "nutrique.ops@gmail.com" },
                { icon: <Phone />, title: "Phone", value: "+91 90XX-XXX-XXX" },
                { icon: <InstagramIcon />, title: "Instagram", value: "@nutrique.wellness" },
              ].map((item, i) => (
                <div key={i} className="flex items-start space-x-6">
                  <div className="bg-charcoal text-brand-gold p-4 rounded-2xl border border-gold-border/30">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs text-gold-dust/40 uppercase font-bold tracking-widest mb-1">{item.title}</p>
                    <p className="text-xl font-sans font-bold text-champagne">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-charcoal p-10 rounded-3xl shadow-xl border border-gold-border/20 flex flex-col justify-center text-center items-center space-y-8">
            <div className="bg-brand-gold/10 p-6 rounded-full border border-brand-gold/20">
              <MessageCircle className="w-12 h-12 text-brand-gold" />
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-champagne">Instant Support</h2>
              <p className="text-gold-dust/70 font-sans text-lg max-w-md mx-auto">
                For the fastest assistance, join our WhatsApp community. Our team is active and ready to help you directly.
              </p>
            </div>

            <a
              href="https://chat.whatsapp.com/your-group-link"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-brand-gold text-obsidian py-5 rounded-2xl font-sans font-bold text-xl hover:bg-soft-gold transition-all shadow-lg flex items-center justify-center space-x-3 group"
            >
              <span>Join Community</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
