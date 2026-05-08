'use client';

import { supabase } from '@/lib/supabase';
import { useEffect, useState } from 'react';
import { useToastStore } from '@/store/useToastStore';
import { useCartStore } from '@/store/useCartStore';
import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import RazorpayCheckout from '@/components/RazorpayCheckout';

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotalPrice, clearCart } = useCartStore();
  const addToast = useToastStore((state) => state.addToast);
  const totalPrice = getTotalPrice();
  const [isCreatingOrder, setIsCreatingOrder] = useState(false);
  const [razorpayOrder, setRazorpayOrder] = useState<any>(null);
  const [user, setUser] = useState<any>(null);
  const [guestInfo, setGuestInfo] = useState({ name: '', email: '' });

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
    });
  }, []);

  const handleCheckout = async () => {
    if (!user && (!guestInfo.name || !guestInfo.email)) {
      addToast('Please provide your details for guest checkout.', 'info');
      return;
    }

    setIsCreatingOrder(true);
    try {
      const response = await fetch('https://nutrique-backend.frayquaza.workers.dev/create-order', {
        method: 'POST',
        body: JSON.stringify({ 
          amount: totalPrice,
          customer: user ? {
            id: user.id,
            email: user.email,
            name: user.user_metadata?.full_name
          } : guestInfo,
          items: items.map(i => ({ id: i.id, name: i.name, quantity: i.quantity, price: i.price_paise }))
        }),
      }).catch(() => null);

      if (response && response.ok) {
        const order = await response.json();
        setRazorpayOrder(order);
      } else {
        // Fallback for demo/dev
        setRazorpayOrder({ id: 'order_mock_' + Math.random().toString(36).substr(2, 9) });
      }
    } catch (error) {
      console.error('Checkout error:', error);
      addToast('Failed to initiate checkout. Please try again.', 'error');
    } finally {
      setIsCreatingOrder(false);
    }
  };

  const handlePaymentSuccess = (response: any) => {
    console.log('Payment Successful:', response);
    clearCart();
    addToast('Payment successful! Your order has been placed.', 'success');
    window.location.href = user ? '/dashboard?success=true' : `/order-success?order_id=${razorpayOrder.id}`;
  };

  if (items.length === 0) {
    return (
      <div className="bg-obsidian min-h-screen pt-32 pb-20 flex flex-col items-center justify-center px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="bg-charcoal p-10 rounded-full mb-8 inline-block border border-gold-border/20">
            <ShoppingBag size={64} className="text-brand-gold/40" />
          </div>
          <h1 className="font-serif text-4xl font-bold text-champagne mb-4">Your cart is empty</h1>
          <p className="font-sans text-gold-dust mb-10 max-w-md">
            It looks like you haven't added any luxury treats to your collection yet.
          </p>
          <Link 
            href="/shop" 
            className="inline-block bg-brand-gold text-obsidian px-10 py-4 rounded-full font-sans font-bold hover:bg-soft-gold transition-all"
          >
            Go Shopping
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-obsidian min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <Link href="/shop" className="flex items-center text-gold-dust/60 hover:text-brand-gold transition-colors group">
            <ArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" size={20} />
            <span className="font-sans font-medium">Continue Shopping</span>
          </Link>
          <h1 className="font-serif text-5xl font-bold text-champagne mt-6">Shopping Cart</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-8">
            <AnimatePresence>
              {items.map((item) => (
                <motion.div 
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex flex-col sm:flex-row items-center bg-charcoal p-6 rounded-2xl shadow-sm border border-gold-border/20 gap-6"
                >
                  <div className="relative h-32 w-32 flex-shrink-0">
                    <Image 
                      src={item.image} 
                      alt={item.name} 
                      fill 
                      className="object-cover rounded-xl"
                    />
                  </div>
                  <div className="flex-grow space-y-1 text-center sm:text-left">
                    <h3 className="font-serif text-2xl font-bold text-champagne">{item.name}</h3>
                    <p className="text-gold-dust font-sans">{item.weight}</p>
                    <p className="text-xl font-bold text-brand-gold mt-2">
                      ₹{(item.price_paise / 100).toLocaleString('en-IN')}
                    </p>
                  </div>
                  <div className="flex items-center space-x-4 bg-obsidian rounded-full px-4 py-2 border border-gold-border/20">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="text-champagne hover:text-brand-gold"
                    >
                      <Minus size={18} />
                    </button>
                    <span className="font-sans font-bold w-8 text-center text-champagne">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="text-champagne hover:text-brand-gold"
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                  <button 
                    onClick={() => {
                      removeItem(item.id);
                      addToast(`${item.name} removed from cart.`, 'info');
                    }}
                    className="text-gold-dust/20 hover:text-red-400 transition-colors p-2"
                  >
                    <Trash2 size={24} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="lg:col-span-1 space-y-8">
            {/* Guest Checkout Form */}
            {!user && !razorpayOrder && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-charcoal p-8 rounded-3xl border border-gold-border/20 shadow-sm"
              >
                <h3 className="font-serif text-xl font-bold text-champagne mb-6 italic">Checkout as Guest</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-[10px] font-bold text-gold-dust/40 uppercase tracking-widest ml-1">Full Name</label>
                    <input 
                      type="text"
                      id="guest-name"
                      name="name"
                      value={guestInfo.name}
                      onChange={(e) => setGuestInfo({ ...guestInfo, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full bg-obsidian/50 border border-gold-border/20 rounded-xl p-4 mt-1 text-champagne focus:border-brand-gold outline-none transition-colors font-sans"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-gold-dust/40 uppercase tracking-widest ml-1">Email Address</label>
                    <input 
                      type="email"
                      id="guest-email"
                      name="email"
                      value={guestInfo.email}
                      onChange={(e) => setGuestInfo({ ...guestInfo, email: e.target.value })}
                      placeholder="name@example.com"
                      className="w-full bg-obsidian/50 border border-gold-border/20 rounded-xl p-4 mt-1 text-champagne focus:border-brand-gold outline-none transition-colors font-sans"
                    />
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-gold-border/10">
                  <p className="text-xs text-gold-dust leading-relaxed">
                    Or <Link href="/login" className="text-brand-gold font-bold hover:underline">sign in</Link> to earn membership rewards.
                  </p>
                </div>
              </motion.div>
            )}

            <div className="bg-charcoal p-8 rounded-3xl shadow-sm border border-gold-border/30 sticky top-32">
              <h2 className="font-serif text-2xl font-bold text-champagne mb-8">Order Summary</h2>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gold-dust font-sans">
                  <span>Subtotal</span>
                  <span>₹{(totalPrice / 100).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between text-gold-dust font-sans">
                  <span>Shipping</span>
                  <span className="text-brand-gold font-bold uppercase tracking-tight">FREE</span>
                </div>
                <div className="border-t border-gold-border/10 pt-4 mt-4 flex justify-between items-end">
                  <span className="font-serif text-xl font-bold text-champagne">Total</span>
                  <div className="text-right">
                    <p className="font-sans text-3xl font-bold text-brand-gold">
                      ₹{(totalPrice / 100).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-[10px] text-gold-dust/40 uppercase tracking-widest mt-1">Inclusive of all taxes</p>
                  </div>
                </div>
              </div>

              {!razorpayOrder ? (
                <button
                  onClick={handleCheckout}
                  disabled={isCreatingOrder}
                  className="w-full bg-brand-gold text-obsidian py-4 rounded-xl font-sans font-bold text-lg hover:bg-soft-gold transition-all flex items-center justify-center"
                >
                  {isCreatingOrder ? (
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="h-6 w-6 border-2 border-obsidian border-t-transparent rounded-full"
                    />
                  ) : 'Checkout Now'}
                </button>
              ) : (
                <RazorpayCheckout 
                  amount_paise={totalPrice}
                  order_id={razorpayOrder.id}
                  onSuccess={handlePaymentSuccess}
                  userDetails={user ? { name: user.user_metadata?.full_name || '', email: user.email || '' } : guestInfo}
                />
              )}
              
              <div className="mt-6 flex items-center justify-center space-x-4 opacity-30 grayscale brightness-200">
                <Image src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" width={60} height={20} />
                <Image src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" width={40} height={20} />
                <Image src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" width={30} height={20} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
