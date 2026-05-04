'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Leaf, ShieldCheck, Truck, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFeatured() {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .limit(2)
        .order('created_at', { ascending: false });
      
      if (data) {
        setFeaturedProducts(data);
      }
      setLoading(false);
    }
    fetchFeatured();
  }, []);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero-bg.png"
            alt="Premium Nuts background"
            fill
            className="object-cover brightness-[0.4]"
            priority
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-champagne leading-tight mb-6">
              Exquisite Health, <br />
              <span className="text-brand-gold italic">Luxury</span> Taste.
            </h1>
            <p className="font-sans text-lg md:text-xl text-champagne/80 mb-10 leading-relaxed">
              Indulge in the world's finest selection of hand-picked dry fruits and nuts. 
              Grown with care, curated for the connoisseur.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
              <Link 
                href="/shop" 
                className="bg-brand-gold text-obsidian px-8 py-4 rounded-full font-sans font-bold text-center hover:bg-soft-gold transition-all duration-300 transform hover:scale-105 shadow-2xl"
              >
                Explore Collection
              </Link>
              <Link 
                href="/about" 
                className="border border-gold-border text-champagne px-8 py-4 rounded-full font-sans font-bold text-center hover:bg-gold-dim transition-all duration-300"
              >
                Our Heritage
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <motion.section 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="py-20 bg-obsidian border-y border-gold-border/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: <Leaf className="text-brand-gold" size={32} />, title: "100% Organic", desc: "Sourced from certified organic farms committed to sustainable agriculture." },
              { icon: <ShieldCheck className="text-brand-gold" size={32} />, title: "Premium Quality", desc: "Every nut undergoes rigorous quality checks to ensure perfection." },
              { icon: <Truck className="text-brand-gold" size={32} />, title: "Express Delivery", desc: "Freshness delivered to your doorstep with our luxury packaging." }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="p-8 bg-charcoal rounded-2xl border border-gold-border/20 shadow-sm"
              >
                <div className="mb-6">{feature.icon}</div>
                <h3 className="font-serif text-2xl font-bold text-champagne mb-4">{feature.title}</h3>
                <p className="font-sans text-gold-dust leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Featured Products teaser */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1 }}
        className="py-24 bg-charcoal text-champagne"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 italic text-brand-gold">Seasonal Favorites</h2>
              <p className="text-gold-dust font-sans text-lg">Curated selections for the current season.</p>
            </div>
            <Link href="/shop" className="hidden md:flex items-center text-brand-gold hover:text-champagne transition-colors group">
              View All Shop <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {loading ? (
              <div className="col-span-2 py-20 flex justify-center">
                <Loader2 className="animate-spin text-brand-gold" size={40} />
              </div>
            ) : (
              featuredProducts.map((product) => (
                <Link key={product.id} href={`/shop/${product.id}`} className="group cursor-pointer">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-3xl mb-6 border border-gold-border/30">
                    <Image 
                      src={product.images?.[0] || "/almonds.png"} 
                      alt={product.name} 
                      fill 
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-obsidian/20 group-hover:bg-obsidian/0 transition-colors" />
                  </div>
                  <h3 className="font-serif text-3xl font-bold mb-2">{product.name}</h3>
                  <p className="text-brand-gold font-sans font-bold text-xl">
                    ₹{(product.price_paise / 100).toLocaleString('en-IN')} / {product.weight}
                  </p>
                </Link>
              ))
            )}
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-32 bg-obsidian relative"
      >
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-serif text-4xl md:text-6xl font-bold text-champagne mb-8">Ready to elevate your snacking experience?</h2>
          <p className="font-sans text-xl text-gold-dust mb-12">
            Join the Nutrique circle today and get 10% off your first order of luxury health.
          </p>
          <Link 
            href="/shop" 
            className="inline-block bg-brand-gold text-obsidian px-12 py-5 rounded-full font-sans font-bold text-lg hover:bg-soft-gold transition-all duration-300 shadow-xl"
          >
            Start Shopping Now
          </Link>
        </div>
      </motion.section>
    </div>
  );
}
