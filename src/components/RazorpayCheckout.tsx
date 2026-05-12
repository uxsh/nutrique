'use client';

import { useEffect, useState } from 'react';

declare global {
  interface Window {
    Razorpay: any;
  }
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  handler: (response: any) => void;
  prefill: {
    name: string;
    email: string;
    contact: string;
  };
  theme: {
    color: string;
  };
}

export default function RazorpayCheckout({
  onSuccess,
  amount_paise,
  order_id,
  userDetails
}: {
  onSuccess: (response: any) => void;
  amount_paise: number;
  order_id: string;
  userDetails?: { name: string; email: string };
}) {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.Razorpay) {
      setIsReady(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => setIsReady(true);
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  const openCheckout = () => {
    const options: RazorpayOptions = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || '',
      amount: amount_paise,
      currency: 'INR',
      name: 'Nutrique',
      description: 'Premium Nut & Dry-Fruit Purchase',
      order_id: order_id,
      handler: onSuccess,
      prefill: {
        name: userDetails?.name || '',
        email: userDetails?.email || '',
        contact: '',
      },
      theme: {
        color: '#B8986A',
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <button
      onClick={openCheckout}
      disabled={!isReady}
      className="w-full bg-brand-gold text-obsidian py-4 rounded-xl font-sans font-bold text-lg hover:bg-soft-gold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {isReady ? 'Proceed to Secure Payment' : 'Loading Payment Gateway...'}
    </button>
  );
}
