'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ShoppingBag, Star, Shield, Leaf, Zap, ChevronDown, CheckCircle2, Sliders, Scale, Box, Sun, Wind, Droplets } from 'lucide-react';

interface LayoutProps {
  product: any;
  related: any[];
  onAddToCart: (quantity: number, isSubscription: boolean) => void;
}

export default function TrailMixLayout({ product, related, onAddToCart }: LayoutProps) {
  const ingredients = [
    { name: "Dates", description: "Natural sweetness & fiber" },
    { name: "Raisins", description: "Quick energy & antioxidants" },
    { name: "Cashews", description: "Creamy texture & minerals" },
    { name: "Walnuts", description: "Brain health & Omega-3s" },
    { name: "Almonds", description: "Vitamin E & healthy fats" }
  ];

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
            className="object-cover brightness-20"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian/80 via-obsidian/60 to-obsidian/40" />
        </motion.div>

        <div className="relative z-10 text-center space-y-8 px-4 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl tracking-tighter mb-4">
              Tailored Mix <br /><span className="text-brand-gold">Configure</span>
            </h1>
            <span className="text-champagne text-sm font-semibold uppercase tracking-[0.25em]">Personalized • Precision • Performance</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex flex-col items-center space-y-4"
          >
            <p className="text-champagne/70 font-sans text-lg md:text-xl max-w-2xl mx-auto italic leading-relaxed">
              {product.description || "A personalized nutritional framework designed around your specific routines and preferences."}
            </p>
            <div className="pt-8 flex flex-col items-center space-y-6">
              <button
                onClick={() => onAddToCart(1, false)}
                className="uppercase text-[12px] tracking-[0.25em] bg-brand-gold text-obsidian px-12 py-5 rounded-full font-semibold text-lg hover:bg-brand-gold/200 hover:text-champagne hover:scale-101 transition-transform shadow-[0_0_30px_rgba(212,175,55,0.3)] flex items-center space-x-3"
              >
                <ShoppingBag size={20} />
                <span>Configure Blend — ₹{(product.price_paise / 100).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
              </button>

              <div className="flex items-center space-x-6 text-[10px] text-gold-dust/40 uppercase tracking-[0.2em] font-bold">
                <span>Precision Measured</span>
                <span className="w-1 h-1 rounded-full bg-gold-dust/20" />
                <span>Small Batch</span>
              </div>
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

      {/* How It Works Section */}
      <section className="py-24 border-y border-gold-border/10 bg-charcoal/20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="font-serif text-4xl md:text-5xl italic text-brand-gold">How It Works</h2>
            <p className="text-gold-dust/60 uppercase tracking-widest text-xs font-bold">Built around your preferences</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: <Sliders className="text-brand-gold" size={32} />,
                title: "Curated Selection",
                desc: "Choose from a range of premium ingredients to configure a blend aligned with your lifestyle."
              },
              {
                icon: <Scale className="text-brand-gold" size={32} />,
                title: "Precision Balance",
                desc: "Select 3-5 ingredients. We ensure balance—no single ingredient exceeds 70% of the final blend."
              },
              {
                icon: <Box className="text-brand-gold" size={32} />,
                title: "Freshness Guaranteed",
                desc: "Prepared in measured batches and delivered in airtight ritual jars designed for daily convenience."
              }
            ].map((step, i) => (
              <div key={i} className="bg-obsidian/40 p-8 rounded-[2rem] border border-gold-border/10 hover:border-brand-gold/30 transition-all group">
                <div className="mb-6 p-4 rounded-2xl bg-charcoal/50 w-fit group-hover:bg-brand-gold/10 transition-colors">
                  {step.icon}
                </div>
                <h3 className="font-serif text-2xl mb-4 text-champagne">{step.title}</h3>
                <p className="text-gold-dust/60 leading-relaxed text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why This Exists (Narrative Section) */}
      <section className="py-32 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8 order-2 lg:order-1">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">Personalized Nutrition</span>
            <h2 className="font-serif text-5xl font-bold italic">Why This Exists</h2>
            <div className="space-y-6 text-gold-dust/80 leading-relaxed text-lg font-sans">
              <p>Because nutrition is personal. Different routines demand different nutritional priorities.</p>
              <p>Whether you prefer <span className="text-brand-gold font-medium">higher healthy fats</span>, <span className="text-brand-gold font-medium">lower sweetness</span>, or <span className="text-brand-gold font-medium">increased satiety</span>, Tailored Systems allows flexibility while maintaining structure.</p>
              <p>The result is a controlled, convenient nutritional format designed for repeatable daily use and balanced energy intake.</p>
            </div>
            <div className="pt-8 grid grid-cols-2 gap-6">
              {[
                { label: "Satiety", value: "Optimized" },
                { label: "Energy", value: "Balanced" },
                { label: "Format", value: "Repeatable" },
                { label: "System", value: "Controlled" }
              ].map((stat, i) => (
                <div key={i} className="border-l-2 border-brand-gold/20 pl-4 py-1">
                  <p className="text-xs font-bold uppercase tracking-widest text-gold-dust/40 mb-1">{stat.label}</p>
                  <p className="text-champagne font-bold">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-square rounded-[3rem] overflow-hidden border border-gold-border/20 shadow-2xl order-1 lg:order-2">
            <Image
              src={product.images?.[1] || product.images?.[0] || '/almonds.png'}
              alt="Tailored System"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Ingredient Configuration Section */}
      <section className="py-32 bg-charcoal/30 border-y border-gold-border/10">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="font-serif text-4xl italic text-brand-gold">Ingredient Configuration</h2>
            <p className="text-gold-dust/60 uppercase tracking-widest text-xs font-bold">Choose 3–5 ingredients • Max 70% per item</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ingredients.map((ing, i) => (
              <div key={i} className="flex items-center justify-between p-6 rounded-2xl bg-obsidian border border-gold-border/10 hover:border-brand-gold/30 transition-colors group">
                <div className="flex items-center space-x-4">
                  <div className="w-2 h-2 rounded-full bg-brand-gold/40 group-hover:bg-brand-gold transition-colors" />
                  <span className="font-serif text-2xl text-champagne group-hover:text-brand-gold transition-colors">{ing.name}</span>
                </div>
                <span className="font-sans text-gold-dust/60 text-sm italic">{ing.description}</span>
              </div>
            ))}
            <div className="md:col-span-2 p-6 rounded-2xl bg-brand-gold/5 border border-brand-gold/20 text-center">
              <p className="text-brand-gold font-sans text-sm tracking-wide">
                Precision mixing ensures compositional balance and nutritional consistency.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Consumption & Philosophy */}
      <section className="py-32 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="bg-charcoal/20 p-12 rounded-[3rem] border border-gold-border/10 space-y-8">
            <div className="flex items-center space-x-4">
              <div className="p-3 rounded-full bg-brand-gold text-obsidian">
                <Zap size={24} />
              </div>
              <h3 className="font-serif text-3xl italic text-champagne">Consumption Philosophy</h3>
            </div>
            <div className="space-y-6">
              {[
                { title: "Controlled Snacking", desc: "Designed for mindful portions and routine use." },
                { title: "Routine-Based", desc: "Integrate into your specific daily windows for consistency." },
                { title: "Nutritional Consistency", desc: "Same quality, same profile, every single day." },
                { title: "Consumer Autonomy", desc: "You define the priorities, we provide the structure." }
              ].map((item, i) => (
                <div key={i} className="flex items-start space-x-4 border-l-2 border-brand-gold/20 pl-6 hover:border-brand-gold transition-colors py-1 group">
                  <div className="space-y-1">
                    <h4 className="text-brand-gold font-bold text-sm uppercase tracking-widest">{item.title}</h4>
                    <p className="text-gold-dust/60 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <div className="bg-brand-gold text-obsidian p-10 rounded-[3rem] space-y-6 shadow-2xl flex-1 flex flex-col justify-center">
              <h3 className="font-serif text-3xl font-bold italic">Product Details</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-obsidian/10 pb-2">
                  <span className="font-bold uppercase text-xs tracking-widest">Format</span>
                  <span className="font-serif text-xl">500g Ritual Jar</span>
                </div>
                <div className="flex justify-between items-center border-b border-obsidian/10 pb-2">
                  <span className="font-bold uppercase text-xs tracking-widest">Packaging</span>
                  <span className="font-serif text-xl text-right">Freshness-sealed matte container</span>
                </div>
              </div>
            </div>

            <div className="bg-charcoal/40 p-10 rounded-[3rem] border border-gold-border/10 space-y-6">
              <div className="flex items-center space-x-3 text-brand-gold">
                <Sun size={20} />
                <h4 className="font-bold uppercase text-xs tracking-widest">Storage Guidelines</h4>
              </div>
              <p className="text-gold-dust/80 text-sm leading-relaxed italic">
                Store in a cool and dry environment, away from direct sunlight to maintain the structural integrity of the ingredients.
              </p>
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2 text-gold-dust/40">
                  <Wind size={14} />
                  <span className="text-[10px] uppercase tracking-tighter">Dry</span>
                </div>
                <div className="flex items-center space-x-2 text-gold-dust/40">
                  <Droplets size={14} />
                  <span className="text-[10px] uppercase tracking-tighter">Cool</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer / Related Selections */}
      <section className="bg-charcoal/30 py-32 border-t border-gold-border/10">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="font-serif text-3xl mb-12 text-center">Recommended <span className="italic text-brand-gold">Selections</span></h3>
          <div className="flex flex-wrap justify-center gap-12">
            {related.map((item: any) => (
              <Link key={item.id} href={`/shop/${item.slug || item.id}`} className="group text-center w-full md:w-64">
                <div className="relative aspect-square rounded-full overflow-hidden bg-charcoal border border-gold-border/10 mb-6 group-hover:border-brand-gold/30 transition-all mx-auto max-w-[250px]">
                  <Image
                    src={item.images?.[0] || '/almonds.png'}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <h4 className="font-serif text-xl font-bold text-champagne group-hover:text-brand-gold transition-colors">{item.name}</h4>
                <p className="text-brand-gold font-bold mt-1 text-sm">₹{(item.price_paise / 100).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
              </Link>
            ))}
          </div>

          <div className="mt-20 text-center">
            <Link href="/shop" className="inline-flex items-center text-gold-dust hover:text-brand-gold transition-colors group">
              <ArrowLeft size={16} className="mr-2 group-hover:-translate-x-1 transition-transform" />
              <span className="text-xs font-bold uppercase tracking-widest">Explore All Collection</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
