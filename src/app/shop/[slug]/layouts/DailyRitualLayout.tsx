'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ShoppingBag, Star, Shield, Leaf, Zap, ChevronDown, CheckCircle2, XCircle, Clock, Package, HelpCircle } from 'lucide-react';
import { useState } from 'react';

interface LayoutProps {
  product: any;
  related: any[];
  onAddToCart: () => void;
}

export default function DailyRitualLayout({ product, related, onAddToCart }: LayoutProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const faqData = [
    {
      q: "Is this meant to replace meals?",
      a: "No. It is designed as a structured nutritional supplement/snack within a balanced diet."
    },
    {
      q: "How many pouches should I consume daily?",
      a: "1 pouch per day is recommended for routine consumption."
    },
    {
      q: "Is sugar added?",
      a: "No refined sugar is added."
    },
    {
      q: "Is this suitable for fitness-focused lifestyles?",
      a: "Yes. The blend is designed around nutrient density and sustainable energy support."
    },
    {
      q: "Why are pouches individually packed?",
      a: "To maintain freshness, portability, and daily portion consistency."
    }
  ];

  const ingredients = [
    { name: "Almonds", role: "Healthy fats & vitamin E" },
    { name: "Walnuts", role: "Omega fatty acids" },
    { name: "Cashews", role: "Mineral support & texture" },
    { name: "Raisins", role: "Natural carbohydrates & sweetener" },
    { name: "Dates", role: "High fiber & sustained energy" }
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
            className="object-cover brightness-50"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian/40 via-transparent to-obsidian" />
        </motion.div>

        <div className="relative z-10 text-center space-y-8 px-4 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <span className="text-brand-gold text-xs font-bold uppercase tracking-[0.5em] mb-4 block">Daily Ritual Mix - Essentials</span>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl tracking-tighter italic mb-2">
              Daily Discipline
            </h1>
            <h2 className="text-xl md:text-2xl font-sans text-gold-dust/60 uppercase tracking-widest">Nutrition Blend</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex flex-col items-center space-y-4"
          >
            <p className="font-sans text-gold-dust/80 text-lg md:text-xl max-w-2xl mx-auto italic leading-relaxed">
              "Built for daily consistency - a measured blend of premium nuts and dried fruits designed to support sustained energy, nutritional balance, and disciplined wellness routines."
            </p>
            <div className="pt-8 flex flex-col items-center space-y-6">
              <button
                onClick={onAddToCart}
                className="bg-brand-gold text-obsidian px-12 py-5 rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-[0_0_30px_rgba(212,175,55,0.3)] flex items-center space-x-3"
              >
                <ShoppingBag size={20} />
                <span>Add to Collection — ₹{(product.price_paise / 100).toLocaleString('en-IN')}</span>
              </button>
              
              <div className="flex items-center space-x-6 text-[10px] text-gold-dust/40 uppercase tracking-[0.2em] font-bold">
                <span>Free Express Shipment</span>
                <span className="w-1 h-1 rounded-full bg-gold-dust/20" />
                <span>Luxury Package</span>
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

      {/* Functional Markers (Adventure Stats) */}
      <section className="py-20 border-y border-gold-border/10 bg-charcoal/20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              "Routine-Focused Nutrition",
              "Naturally Nutrient Dense",
              "Functional Whole Foods",
              "Portion-Controlled"
            ].map((marker, i) => (
              <div key={i} className="space-y-3">
                <div className="flex justify-center">
                  <div className="p-3 rounded-full bg-brand-gold/10 text-brand-gold">
                    <CheckCircle2 size={24} />
                  </div>
                </div>
                <p className="text-champagne font-bold text-sm uppercase tracking-widest">{marker}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why We Built This (Narrative Section) */}
      <section className="py-32 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8 order-2 lg:order-1">
            <span className="text-brand-gold text-xs font-bold uppercase tracking-widest">Foundational Health</span>
            <h2 className="font-serif text-5xl font-bold italic text-brand-gold">Why We Built This</h2>
            <div className="space-y-6 text-gold-dust/80 leading-relaxed text-lg font-sans">
              <p>Modern eating habits are inconsistent, reactive, and convenience-driven.</p>
              <p>Daily Ritual Mix was designed to simplify foundational nutrition into a repeatable daily habit.</p>
              <p>Instead of extreme diets or temporary health trends, Nutrique focuses on sustainable routines built through consistency.</p>
            </div>
            <div className="pt-6 border-t border-gold-border/10">
              <p className="text-sm italic text-gold-dust/60">
                "Origin — Carefully sourced premium-grade ingredients selected for freshness, consistency, and nutritional quality."
              </p>
            </div>
          </div>
          <div className="relative aspect-square rounded-[3rem] overflow-hidden border border-gold-border/20 shadow-2xl order-1 lg:order-2">
            <Image
              src={product.images?.[1] || product.images?.[0] || '/almonds.png'}
              alt="The Ritual"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Ingredient Breakdown */}
      <section className="py-32 bg-charcoal/30 border-y border-gold-border/10">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="font-serif text-4xl italic text-brand-gold">Ingredient Architecture</h2>
            <p className="text-gold-dust/60 uppercase tracking-widest text-xs font-bold">Functional Role & Nutritional Integrity</p>
          </div>
          <div className="space-y-4">
            {ingredients.map((ing, i) => (
              <div key={i} className="flex items-center justify-between p-6 rounded-2xl bg-obsidian border border-gold-border/10 hover:border-brand-gold/30 transition-colors group">
                <span className="font-serif text-2xl text-champagne group-hover:text-brand-gold transition-colors">{ing.name}</span>
                <span className="font-sans text-gold-dust/60 text-sm">{ing.role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Ritual & Portion Philosophy */}
      <section className="py-32 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Daily Ritual Usage */}
          <div className="bg-charcoal/20 p-10 rounded-[3rem] border border-gold-border/10 space-y-8">
            <div className="flex items-center space-x-4">
              <div className="p-3 rounded-full bg-brand-gold text-obsidian">
                <Clock size={24} />
              </div>
              <h3 className="font-serif text-3xl italic">Suggested Daily Ritual</h3>
            </div>
            <p className="text-gold-dust/80 font-bold">Consume 1 pouch daily:</p>
            <div className="space-y-6">
              {[
                { time: "Morning", context: "With breakfast" },
                { time: "Mid-work", context: "During session" },
                { time: "Pre-workout", context: "Light fuel" },
                { time: "Evening", context: "Healthy snack replacement" }
              ].map((step, i) => (
                <div key={i} className="flex items-center space-x-4 border-l-2 border-brand-gold/20 pl-6 hover:border-brand-gold transition-colors py-1">
                  <span className="text-brand-gold font-bold text-sm w-24 uppercase tracking-tighter">{step.time}</span>
                  <span className="text-gold-dust/60 text-sm">{step.context}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Portion Philosophy */}
          <div className="bg-brand-gold text-obsidian p-10 rounded-[3rem] space-y-8 shadow-2xl flex flex-col justify-center">
            <div className="flex items-center space-x-4">
              <Package size={32} />
              <h3 className="font-serif text-3xl font-bold">Why Individual Pouches?</h3>
            </div>
            <div className="space-y-6 text-lg font-medium leading-relaxed">
              <p>Designed for consistency and portion awareness.</p>
              <p>Each pouch delivers a structured daily serving, reducing overeating while making healthy habits easier to maintain.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Philosophy (What You Will Not Find) */}
      <section className="py-32 bg-obsidian">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-serif text-4xl italic text-brand-gold mb-16">What You Will Not Find</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              "No artificial preservatives",
              "No refined sugar coating",
              "No artificial flavoring",
              "No unnecessary fillers"
            ].map((item, i) => (
              <div key={i} className="flex items-center space-x-4 p-6 rounded-2xl border border-red-900/20 bg-charcoal/10 group hover:bg-red-900/5 transition-colors">
                <XCircle size={20} className="text-red-500/50 group-hover:text-red-500 transition-colors" />
                <span className="text-gold-dust/80 font-sans font-medium uppercase tracking-widest text-xs">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32 px-4 max-w-3xl mx-auto">
        <div className="flex items-center justify-center space-x-4 mb-16">
          <HelpCircle className="text-brand-gold" size={32} />
          <h2 className="font-serif text-4xl italic">Inquisitive Minds</h2>
        </div>
        <div className="space-y-4">
          {faqData.map((item, i) => (
            <div key={i} className="border border-gold-border/10 rounded-2xl overflow-hidden bg-charcoal/20">
              <button
                onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                className="w-full p-6 text-left flex justify-between items-center group"
              >
                <span className="font-bold text-champagne group-hover:text-brand-gold transition-colors">{item.q}</span>
                <ChevronDown className={`text-brand-gold transition-transform duration-300 ${activeFaq === i ? 'rotate-180' : ''}`} size={20} />
              </button>
              {activeFaq === i && (
                <div className="px-6 pb-6 text-gold-dust/60 leading-relaxed border-t border-gold-border/5 pt-4">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Reviews Placeholder */}
      <section className="py-32 border-t border-gold-border/10 bg-charcoal/10">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex justify-center space-x-1 mb-6">
            {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={20} className="fill-brand-gold text-brand-gold" />)}
          </div>
          <h2 className="font-serif text-4xl italic mb-4">The Ritual Community</h2>
          <p className="text-gold-dust/60 italic max-w-2xl mx-auto">
            "Nutrique has transformed my afternoon slump into a moment of disciplined luxury. The portioning is exactly what I needed to stay on track."
          </p>
          <div className="mt-8 font-sans font-bold uppercase tracking-[0.3em] text-[10px] text-brand-gold">
            Verified Connoisseur
          </div>
        </div>
      </section>

      {/* Footer / Related Selections */}
      <section className="bg-charcoal/30 py-32 border-t border-gold-border/10">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="font-serif text-3xl mb-12 text-center">Other <span className="italic text-brand-gold">Ritual Essentials</span></h3>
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
                <p className="text-brand-gold font-bold mt-1 text-sm">₹{(item.price_paise / 100).toLocaleString('en-IN')}</p>
              </Link>
            ))}
          </div>

          <div className="mt-20 text-center">
            <Link href="/shop" className="inline-flex items-center text-gold-dust hover:text-brand-gold transition-colors group">
              <ArrowLeft size={16} className="mr-2 group-hover:-translate-x-1 transition-transform" />
              <span className="text-xs font-bold uppercase tracking-widest">Explore All Selections</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
