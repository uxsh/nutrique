'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ShoppingBag, Star, Shield, Leaf, Zap, ChevronDown } from 'lucide-react';

interface LayoutProps {
  product: any;
  related: any[];
  onAddToCart: () => void;
}

export default function TrailMixLayout({ product, related, onAddToCart }: LayoutProps) {
  return (
    <div className="bg-obsidian min-h-screen text-champagne overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] w-full flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 z-0"
        >
          <Image
            src={product.images?.[0] || '/almonds.png'}
            alt={product.name}
            fill
            className="object-cover brightness-50"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian/40 via-transparent to-obsidian" />
        </motion.div>

        <div className="relative z-10 text-center space-y-8 px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <span className="text-brand-gold text-xs font-bold uppercase tracking-[0.5em] mb-4 block">Limited Edition</span>
            <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl tracking-tighter italic">
              {product.name}
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex flex-col items-center space-y-4"
          >
            <p className="font-sans text-gold-dust/80 text-xl max-w-xl mx-auto italic">
              "{product.description || "The absolute pinnacle of our collection, hand-selected for the most discerning connoisseurs."}"
            </p>
            <div className="pt-8">
              <button
                onClick={onAddToCart}
                className="bg-brand-gold text-obsidian px-12 py-5 rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-[0_0_30px_rgba(212,175,55,0.3)] flex items-center space-x-3"
              >
                <ShoppingBag size={20} />
                <span>Reserve Now — ₹{(product.price_paise / 100).toLocaleString('en-IN')}</span>
              </button>
            </div>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-brand-gold/40"
        >
          <ChevronDown size={32} />
        </motion.div>
      </section>

      {/* Adventure Stats Section */}
      <section className="py-20 border-y border-gold-border/10 bg-charcoal/20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { label: "Energy Boost", value: "Instant" },
              { label: "Protein / 100g", value: "18g" },
              { label: "Texture", value: "Crunchy" },
              { label: "Shelf Life", value: "6 Months" }
            ].map((stat, i) => (
              <div key={i} className="space-y-2">
                <p className="text-brand-gold font-bold text-3xl font-serif">{stat.value}</p>
                <p className="text-gold-dust/40 text-[10px] uppercase tracking-[0.2em]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Narrative Section */}
      <section className="py-32 px-4 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <h2 className="font-serif text-4xl font-bold italic text-brand-gold">The Origin Story</h2>
            <p className="text-gold-dust/80 leading-relaxed text-lg font-sans">
              Every piece of this {product.name.toLowerCase()} collection has been traced back to its specific grove.
              Matured under the golden sun and harvested at the precise moment of peak nutritional density,
              this is more than food—it's a testament to nature's perfection.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: <Shield size={18} />, label: "Traceable Origin" },
                { icon: <Leaf size={18} />, label: "Small Batch" },
              ].map((item, i) => (
                <div key={i} className="flex items-center space-x-3 text-gold-dust/60">
                  <div className="text-brand-gold">{item.icon}</div>
                  <span className="text-[10px] font-bold uppercase tracking-widest">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-gold-border/20">
            <Image
              src={product.images?.[1] || product.images?.[0] || '/almonds.png'}
              alt="Process"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Footer / Related */}
      <section className="bg-charcoal/30 py-32 border-t border-gold-border/10">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="font-serif text-3xl mb-12 text-center">Other <span className="italic text-brand-gold">Rare Finds</span></h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {related.map((item: any) => (
              <Link key={item.id} href={`/shop/${item.slug || item.id}`} className="group text-center">
                <div className="relative aspect-square rounded-full overflow-hidden bg-charcoal border border-gold-border/10 mb-6 group-hover:border-brand-gold/30 transition-all mx-auto max-w-[250px]">
                  <Image
                    src={item.images?.[0] || '/almonds.png'}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <h4 className="font-serif text-xl font-bold text-champagne group-hover:text-brand-gold transition-colors">{item.name}</h4>
              </Link>
            ))}
          </div>

          <div className="mt-20 text-center">
            <Link href="/shop" className="inline-flex items-center text-gold-dust hover:text-brand-gold transition-colors">
              <ArrowLeft size={16} className="mr-2" />
              <span className="text-xs font-bold uppercase tracking-widest">All Collection</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
