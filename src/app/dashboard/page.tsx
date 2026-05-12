'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, Clock, CheckCircle2, User as UserIcon, LogOut, Settings, CreditCard, ChevronRight, Save } from 'lucide-react';
import { useToastStore } from '@/store/useToastStore';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<'orders' | 'settings'>('orders');
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>({ full_name: '' });
  const [updating, setUpdating] = useState(false);
  const addToast = useToastStore((state) => state.addToast);

  useEffect(() => {
    async function fetchData() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        window.location.href = '/login';
        return;
      }
      setUser(user);
      
      // Fetch Profile
      const { data: profileData } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();
      
      if (profileData) {
        setProfile({
          ...profileData,
          full_name: profileData.full_name || ''
        });
      } else {
        setProfile({ full_name: user.user_metadata?.full_name || '' });
      }

      // Fetch Orders
      const { data: ordersData } = await supabase
        .from('orders')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });
      
      if (ordersData) setOrders(ordersData);
      setLoading(false);
    }
    
    fetchData();
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('success') === 'true') {
      addToast('Payment successful! Your order has been placed.', 'success');
      window.history.replaceState({}, '', '/dashboard');
    }
  }, [addToast]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    addToast('Logged out successfully.', 'info');
    window.location.href = '/';
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setUpdating(true);
    try {
      const { error } = await supabase
        .from('profiles')
        .update({ full_name: profile.full_name })
        .eq('id', user.id);

      if (error) throw error;
      addToast('Profile updated successfully.', 'success');
    } catch (err: any) {
      addToast(err.message, 'error');
    } finally {
      setUpdating(false);
    }
  };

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
    <div className="bg-obsidian min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div>
            <div className="flex items-center space-x-4 mb-4">
              <span className="bg-brand-gold/10 text-brand-gold text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-full border border-brand-gold/20">
                Premium Member
              </span>
            </div>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-champagne">
              {profile?.full_name?.split(' ')[0] || 'Member'}'s <span className="italic text-brand-gold">Sanctuary</span>
            </h1>
          </div>
          
          <button 
            onClick={handleLogout}
            className="flex items-center space-x-2 text-gold-dust/40 hover:text-red-400 transition-colors font-sans font-bold uppercase tracking-widest text-xs group"
          >
            <LogOut size={18} className="group-hover:-translate-x-1 transition-transform" />
            <span>Secure Logout</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-16">
          
          {/* Navigation Sidebar */}
          <div className="lg:col-span-1 space-y-4">
            <button 
              onClick={() => setActiveTab('orders')}
              className={`w-full flex items-center justify-between p-6 rounded-2xl transition-all ${activeTab === 'orders' ? 'bg-brand-gold text-obsidian shadow-xl' : 'bg-charcoal text-champagne hover:bg-brand-gold/5 border border-gold-border/20'}`}
            >
              <div className="flex items-center space-x-4">
                <Package size={20} />
                <span className="font-sans font-bold">Order History</span>
              </div>
              <ChevronRight size={18} opacity={activeTab === 'orders' ? 1 : 0.2} />
            </button>

            <button 
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center justify-between p-6 rounded-2xl transition-all ${activeTab === 'settings' ? 'bg-brand-gold text-obsidian shadow-xl' : 'bg-charcoal text-champagne hover:bg-brand-gold/5 border border-gold-border/20'}`}
            >
              <div className="flex items-center space-x-4">
                <Settings size={20} />
                <span className="font-sans font-bold">Account Settings</span>
              </div>
              <ChevronRight size={18} opacity={activeTab === 'settings' ? 1 : 0.2} />
            </button>

            <div className="p-8 bg-brand-gold/5 rounded-3xl border border-gold-border/20 mt-8">
              <h4 className="font-serif text-lg font-bold text-champagne mb-2">Concierge Support</h4>
              <p className="text-sm text-gold-dust leading-relaxed mb-4">Our curators are available to assist with your private collection.</p>
              <button className="text-brand-gold font-bold text-sm hover:underline">Contact Curators</button>
            </div>
          </div>

          {/* Content Area */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {activeTab === 'orders' ? (
                <motion.div 
                  key="orders"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif text-3xl font-bold text-champagne">Recent Acquisitions</h2>
                    <span className="text-sm font-sans text-gold-dust/40">{orders.length} total orders</span>
                  </div>

                  {orders.length === 0 ? (
                    <div className="bg-charcoal p-24 rounded-[2.5rem] text-center border border-dashed border-gold-border/20">
                      <div className="bg-obsidian w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 border border-gold-border/10">
                        <Package size={32} className="text-brand-gold/20" />
                      </div>
                      <p className="text-gold-dust font-sans text-lg">Your collection is currently empty.</p>
                      <button className="mt-6 text-brand-gold font-bold hover:underline">Explore Our Harvest</button>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {orders.map((order) => (
                        <div 
                          key={order.id}
                          className="bg-charcoal p-8 rounded-3xl shadow-sm border border-gold-border/20 hover:border-brand-gold/50 transition-all group"
                        >
                          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                            <div className="flex items-center space-x-6">
                              <div className="h-16 w-16 bg-obsidian rounded-2xl flex items-center justify-center text-brand-gold transition-transform group-hover:scale-110 border border-gold-border/10">
                                <Package size={32} />
                              </div>
                              <div>
                                <h4 className="font-serif text-xl font-bold text-champagne">
                                  {order.items?.[0]?.name || 'Luxury Selection'} {order.items?.length > 1 ? `+ ${order.items.length - 1} more` : ''}
                                </h4>
                                <div className="flex items-center space-x-3 mt-1">
                                  <span className="text-xs text-gold-dust/40 font-mono tracking-tighter">ORD-{order.id.slice(0, 8).toUpperCase()}</span>
                                  <span className="w-1 h-1 rounded-full bg-gold-border/20" />
                                  <span className="text-xs text-gold-dust/40 font-sans">{new Date(order.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                                </div>
                              </div>
                            </div>
                            
                            <div className="flex flex-col md:items-end gap-3 w-full md:w-auto">
                              <div className={`flex items-center space-x-2 px-4 py-1 rounded-full border ${order.status === 'paid' ? 'bg-green-900/20 border-green-800/30 text-green-400' : 'bg-brand-gold/5 border-brand-gold/10 text-brand-gold'}`}>
                                {order.status === 'paid' ? <CheckCircle2 size={14} /> : <Clock size={14} />}
                                <span className="text-[10px] font-bold uppercase tracking-widest">{order.status === 'paid' ? 'Secured' : 'Processing'}</span>
                              </div>
                              <p className="text-3xl font-bold text-brand-gold">
                                ₹{(order.amount_paise / 100).toLocaleString('en-IN')}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              ) : (
                <motion.div 
                  key="settings"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-12"
                >
                  <div>
                    <h2 className="font-serif text-3xl font-bold text-champagne">Personal Details</h2>
                    <p className="text-gold-dust/60 mt-2 font-sans">Manage your identity within the Nutrique inner circle.</p>
                  </div>

                  <form onSubmit={handleUpdateProfile} className="max-w-2xl space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <label className="text-[10px] font-bold text-gold-dust/40 uppercase tracking-[0.2em] ml-1">Full Name</label>
                        <input 
                          type="text" 
                          value={profile.full_name}
                          onChange={(e) => setProfile({ ...profile, full_name: e.target.value })}
                          className="w-full bg-charcoal border border-gold-border/20 rounded-2xl p-5 outline-none focus:border-brand-gold transition-colors font-sans text-champagne shadow-sm"
                          placeholder="Your full name"
                        />
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] font-bold text-gold-dust/40 uppercase tracking-[0.2em] ml-1">Email Address</label>
                        <input 
                          type="email" 
                          disabled
                          value={user?.email}
                          className="w-full bg-obsidian border border-gold-border/10 rounded-2xl p-5 outline-none font-sans text-gold-dust/40 cursor-not-allowed"
                        />
                      </div>
                    </div>

                    <button 
                      type="submit"
                      disabled={updating}
                      className="bg-brand-gold text-obsidian px-10 py-5 rounded-2xl font-sans font-bold flex items-center space-x-3 hover:bg-soft-gold transition-all shadow-xl disabled:opacity-50"
                    >
                      {updating ? (
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-obsidian"></div>
                      ) : (
                        <>
                          <Save size={20} />
                          <span>Save Changes</span>
                        </>
                      )}
                    </button>
                  </form>

                  <div className="pt-12 border-t border-gold-border/10">
                    <h3 className="font-serif text-2xl font-bold text-champagne mb-6">Security & Privacy</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-6 bg-charcoal rounded-2xl border border-gold-border/20">
                        <div className="flex items-center space-x-4 text-champagne">
                          <div className="p-3 bg-obsidian rounded-xl border border-gold-border/10"><CreditCard size={20} /></div>
                          <div>
                            <p className="font-bold">Two-Factor Authentication</p>
                            <p className="text-xs text-gold-dust/40">Highly recommended for premium accounts</p>
                          </div>
                        </div>
                        <button className="text-brand-gold font-bold text-sm">Enable</button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
}
