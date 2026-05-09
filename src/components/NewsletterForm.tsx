'use client';

import { useState } from 'react';
import { subscribeToNewsletter } from '@/app/actions';
import { useToastStore } from '@/store/useToastStore';
import { Loader2 } from 'lucide-react';

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const addToast = useToastStore((state) => state.addToast);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData();
    formData.append('email', email);

    const result = await subscribeToNewsletter(formData);

    if (result.success) {
      addToast(result.message!, 'success');
      setEmail('');
    } else if (result.error) {
      addToast(result.error, 'error');
    } else if (result.message) {
      addToast(result.message, 'info');
      setEmail('');
    }

    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="flex">
      <input 
        id="newsletter-email"
        name="email"
        type="email" 
        autoComplete="email"
        placeholder="Your email" 
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="bg-transparent border-b border-gold-border/20 py-2 focus:border-brand-gold outline-none flex-grow font-sans text-champagne"
      />
      <button 
        type="submit" 
        disabled={isLoading}
        className="ml-4 text-brand-gold font-bold hover:text-champagne transition-colors uppercase tracking-widest text-xs font-sans disabled:opacity-50"
      >
        {isLoading ? <Loader2 size={16} className="animate-spin" /> : 'Join'}
      </button>
    </form>
  );
}
