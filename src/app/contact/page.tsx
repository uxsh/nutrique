'use client';

import { Mail, Phone, MapPin, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { sendContactMessage } from '@/app/actions';
import { useToastStore } from '@/store/useToastStore';

export default function ContactPage() {
  const [isLoading, setIsLoading] = useState(false);
  const addToast = useToastStore((state) => state.addToast);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.currentTarget);
    const result = await sendContactMessage(formData);

    if (result.success) {
      addToast(result.message!, 'success');
      (e.target as HTMLFormElement).reset();
    } else {
      addToast(result.error!, 'error');
    }

    setIsLoading(false);
  };

  return (
    <div className="bg-obsidian min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h1 className="font-serif text-5xl font-bold text-champagne mb-8">Get in Touch</h1>
            <p className="font-sans text-gold-dust text-lg mb-12 leading-relaxed">
              Have questions about our sourcing or need assistance with a corporate order? 
              Our concierge team is here to help.
            </p>
            
            <div className="space-y-8">
              {[
                { icon: <Mail />, title: "Email", value: "nutriqueops@gmail.com" },
                { icon: <Phone />, title: "Phone", value: "+91 800-NUTRIQUE" },
                { icon: <MapPin />, title: "Headquarters", value: "Luxury Lane, Emerald Heights, Mumbai, India" }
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

          <div className="bg-charcoal p-10 rounded-3xl shadow-xl border border-gold-border/20">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gold-dust/60 uppercase">Full Name</label>
                  <input 
                    name="name" 
                    type="text" 
                    required 
                    className="w-full bg-transparent border-b border-gold-border/20 py-3 focus:border-brand-gold outline-none font-sans text-champagne transition-colors" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gold-dust/60 uppercase">Email Address</label>
                  <input 
                    name="email" 
                    type="email" 
                    required 
                    className="w-full bg-transparent border-b border-gold-border/20 py-3 focus:border-brand-gold outline-none font-sans text-champagne transition-colors" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gold-dust/60 uppercase">Subject</label>
                <input 
                  name="subject" 
                  type="text" 
                  className="w-full bg-transparent border-b border-gold-border/20 py-3 focus:border-brand-gold outline-none font-sans text-champagne transition-colors" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gold-dust/60 uppercase">Message</label>
                <textarea 
                  name="message" 
                  rows={4} 
                  required 
                  className="w-full bg-transparent border-b border-gold-border/20 py-3 focus:border-brand-gold outline-none font-sans text-champagne transition-colors resize-none"
                ></textarea>
              </div>
              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full bg-brand-gold text-obsidian py-5 rounded-2xl font-sans font-bold text-lg hover:bg-soft-gold transition-all shadow-lg flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <span>Send Message</span>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
