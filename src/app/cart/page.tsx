'use client';

import { supabase } from '@/lib/supabase';
import { useEffect, useState } from 'react';
import { useToastStore } from '@/store/useToastStore';
import { useCartStore } from '@/store/useCartStore';
import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, X } from 'lucide-react';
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
  const [showGuestForm, setShowGuestForm] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
    });
  }, []);

  const handleCheckout = async () => {
    if (!user && (!guestInfo.name || !guestInfo.email)) {
      if (showGuestForm) {
        addToast('Please provide both your name and email address.', 'info');
      }
      setShowGuestForm(true);
      return;
    }

    setShowGuestForm(false); // Close form if it was open
    setIsCreatingOrder(true);
    try {
      const response = await fetch('https://nutrique-backend.frayquaza.workers.dev/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: totalPrice,
          customer: user ? {
            id: user.id,
            email: user.email,
            name: user.user_metadata?.full_name
          } : guestInfo,
          items: items.map(i => ({ id: i.id, name: i.name, quantity: i.quantity, price: i.price_paise, is_subscription: i.is_subscription || false, weight: i.weight, configuration: i.configuration }))
        }),
      }).catch(() => null);

      if (response && response.ok) {
        const order = await response.json();
        setRazorpayOrder(order);
      } else {
        addToast('Failed to create order. Please try again.', 'error');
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
          <h1 className="font-serif text-4xl text-champagne mb-4">Your cart is empty</h1>
          <p className="font-sans text-gold-dust mb-10 max-w-md">
            It looks like you haven't added anything in your cart yet.
          </p>
          <Link
            href="/shop"
            className="inline-block bg-brand-gold text-obsidian px-10 py-4 rounded-full font-sans font-bold hover:bg-soft-gold transition-all"
          >
            Explore Collection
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
            <span className="font-sans font-medium">Back to Collections</span>
          </Link>
          <h1 className="font-serif text-5xl text-champagne mt-6">Your Cart</h1>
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
                  className="flex flex-col sm:flex-row items-center bg-brand-gold/5 p-6 rounded-2xl shadow-sm border border-gold-border/20 gap-6"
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
                    <h3 className="font-serif text-2xl text-champagne">{item.name}</h3>
                    <p className="text-gold-dust font-sans">{item.weight}</p>
                    {item.is_subscription && (
                      <span className="inline-block bg-brand-gold/15 text-brand-gold text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-brand-gold/20">
                        Subscription
                      </span>
                    )}
                    <p className="text-xl font-bold text-brand-gold mt-2">
                      ₹{(item.price_paise / 100).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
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
            <div className="bg-brand-gold/5 p-8 rounded-3xl shadow-sm border border-gold-border/30 sticky top-32">
              <h2 className="font-serif text-2xl text-champagne mb-8">Order Summary</h2>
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
                  <span className="font-serif text-xl text-champagne">Total</span>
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

      {/* Guest Checkout Modal */}
      <AnimatePresence>
        {showGuestForm && !user && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowGuestForm(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-black/500 p-8 sm:p-10 rounded-[2rem] sm:rounded-[2.5rem] border border-gold-border/20 shadow-2xl overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-gold to-transparent" />

              <button
                onClick={() => setShowGuestForm(false)}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 text-gold-dust/40 hover:text-brand-gold transition-colors"
              >
                <X size={20} className="sm:w-6 sm:h-6" />
              </button>

              <div className="space-y-6 sm:y-8">
                <div className="text-center">
                  <h3 className="font-serif text-2xl sm:text-3xl text-champagne italic">Guest Checkout</h3>
                  <p className="text-gold-dust/60 text-xs sm:text-sm mt-2">Please provide your details to continue.</p>
                </div>

                <div className="space-y-4 sm:space-y-5">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gold-dust/40 uppercase tracking-widest ml-1">Name</label>
                    <input
                      type="text"
                      value={guestInfo.name}
                      onChange={(e) => setGuestInfo({ ...guestInfo, name: e.target.value })}
                      placeholder="Enter your full name"
                      className="w-full bg-obsidian border border-gold-border/10 rounded-xl sm:rounded-2xl p-4 sm:p-5 text-champagne focus:border-brand-gold outline-none transition-all font-sans text-sm sm:text-base"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gold-dust/40 uppercase tracking-widest ml-1">Email</label>
                    <input
                      type="email"
                      value={guestInfo.email}
                      onChange={(e) => setGuestInfo({ ...guestInfo, email: e.target.value })}
                      placeholder="name@example.com"
                      className="w-full bg-obsidian border border-gold-border/10 rounded-xl sm:rounded-2xl p-4 sm:p-5 text-champagne focus:border-brand-gold outline-none transition-all font-sans text-sm sm:text-base"
                    />
                  </div>
                </div>

                <div className="pt-2 sm:pt-4 space-y-4">
                  <button
                    onClick={handleCheckout}
                    className="w-full bg-brand-gold text-obsidian py-4 sm:py-5 rounded-xl sm:rounded-2xl font-sans font-bold text-base sm:text-lg hover:bg-soft-gold transition-all shadow-lg"
                  >
                    Proceed to Payment
                  </button>
                  <p className="text-center text-[12px] sm:text-xs text-gold-dust/40">
                    Already have an account? <Link href="/login" className="text-brand-gold font-bold hover:underline">Sign In</Link>
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
