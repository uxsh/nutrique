'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { motion } from 'framer-motion';
import { CheckCircle2, Package, ArrowRight, Mail } from 'lucide-react';
import Link from 'next/link';

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('order_id');
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOrder() {
      if (!orderId) {
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('razorpay_order_id', orderId)
        .single();
      
      if (data) setOrder(data);
      setLoading(false);
    }
    
    fetchOrder();
  }, [orderId]);

  if (loading) {
    return (
      <div className="bg-obsidian min-h-screen flex items-center justify-center">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="h-12 w-12 border-4 border-brand-gold border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="bg-obsidian min-h-screen">
      <div className="pt-40 pb-20 px-4">
        <div className="max-w-3xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-charcoal p-12 rounded-[2.5rem] border border-gold-border/20 shadow-2xl text-center"
          >
            <div className="bg-green-900/20 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 border border-green-800/30">
              <CheckCircle2 size={48} className="text-green-400" />
            </div>
            
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-champagne mb-4">Order Confirmed</h1>
            <p className="text-gold-dust text-lg mb-8">
              Thank you, {order?.customer_name || 'Collector'}. Your luxury selection has been secured.
            </p>
            
            <div className="bg-obsidian/50 rounded-2xl p-6 border border-gold-border/10 mb-12 text-left space-y-4">
              <div className="flex justify-between items-center pb-4 border-b border-gold-border/5">
                <span className="text-xs text-gold-dust uppercase tracking-widest font-bold">Order ID</span>
                <span className="text-sm font-mono text-champagne">{orderId?.slice(-12).toUpperCase()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gold-dust uppercase tracking-widest font-bold">Total Amount</span>
                <span className="text-xl font-bold text-brand-gold">₹{order?.amount_paise ? (order.amount_paise / 100).toLocaleString('en-IN') : '—'}</span>
              </div>
            </div>

            <div className="space-y-6">
              <div className="p-8 bg-brand-gold/5 rounded-3xl border border-brand-gold/20 relative overflow-hidden group">
                <div className="relative z-10">
                  <h3 className="font-serif text-2xl font-bold text-champagne mb-2">Elevate Your Experience</h3>
                  <p className="text-gold-dust text-sm mb-6">
                    Join the **Connoisseur's Circle** now to track this order, earn rewards, and access private harvests.
                  </p>
                  <Link 
                    href={`/login?email=${order?.customer_email}`} 
                    className="inline-flex items-center space-x-2 bg-brand-gold text-obsidian px-8 py-3 rounded-xl font-sans font-bold hover:bg-soft-gold transition-all"
                  >
                    <span>Join the Circle</span>
                    <ArrowRight size={18} />
                  </Link>
                </div>
                <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform">
                  <Package size={120} className="text-brand-gold" />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 pt-8">
                <Link href="/shop" className="text-champagne/60 hover:text-brand-gold font-sans font-bold text-sm transition-colors uppercase tracking-widest">
                  Back to Shop
                </Link>
                <div className="flex items-center space-x-2 text-gold-dust/40">
                  <Mail size={16} />
                  <span className="text-xs">Confirmation sent to {order?.customer_email}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={
      <div className="bg-obsidian min-h-screen flex items-center justify-center">
        <div className="h-12 w-12 border-4 border-brand-gold border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <OrderSuccessContent />
    </Suspense>
  );
}

