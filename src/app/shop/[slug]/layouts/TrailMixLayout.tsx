'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ShoppingBag, Star, Shield, Leaf, Zap, ChevronDown, CheckCircle2, Sliders, Scale, Box, Sun, Wind, Droplets, Minus, Plus, AlertCircle, Calendar, Package } from 'lucide-react';

interface LayoutProps {
  product: any;
  related: any[];
  onAddToCart: (quantity: number, isSubscription: boolean, customData?: any) => void;
}

export default function TrailMixLayout({ product, related, onAddToCart }: LayoutProps) {
  const router = useRouter();
  const [selectedWeight, setSelectedWeight] = useState(500);
  const [isSubscription, setIsSubscription] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const [selections, setSelections] = useState<Record<string, number>>({
    "Walnuts": 34,
    "Cashews": 33,
    "Almonds": 33,
    "Dates": 0,
    "Raisins": 0
  });
  const [included, setIncluded] = useState<Record<string, boolean>>({
    "Walnuts": true,
    "Cashews": true,
    "Almonds": true,
    "Dates": false,
    "Raisins": false
  });

  const ingredients = [
    { name: "Walnuts", description: "Brain health & Omega-3s", price: 2.5 },
    { name: "Cashews", description: "Creamy texture & minerals", price: 1.7 },
    { name: "Almonds", description: "Vitamin E & healthy fats", price: 1.8 },
    { name: "Dates", description: "Natural sweetness & fiber", price: 1.1 },
    { name: "Raisins", description: "Quick energy & antioxidants", price: 1.1 }
  ];

  const OVERHEAD = {
    500: 200,
    1000: 350,
    1500: 450
  };

  const MARKUP = 1.35; // Increased markup for custom assembly

  const calculateTotalPrice = () => {
    let rawCost = 0;
    ingredients.forEach(ing => {
      if (included[ing.name]) {
        const grams = (selectedWeight * (selections[ing.name] || 0)) / 100;
        rawCost += grams * ing.price;
      }
    });

    const overhead = OVERHEAD[selectedWeight as keyof typeof OVERHEAD];
    const basePrice = (rawCost + overhead) * MARKUP;
    return Math.round(basePrice * 100); // Return in paise
  };

  const totalPricePaise = calculateTotalPrice();
  const discountPct = 10;
  const discountedPricePaise = Math.round(totalPricePaise * (1 - discountPct / 100));
  const displayPricePaise = isSubscription ? discountedPricePaise : totalPricePaise;

  const totalPercentage = Object.entries(selections)
    .filter(([name]) => included[name])
    .reduce((sum, [_, pct]) => sum + pct, 0);

  const selectedCount = Object.values(included).filter(Boolean).length;
  const isValid = totalPercentage === 100 && selectedCount >= 3;

  const handlePercentageChange = (name: string, value: number) => {
    setSelections(prev => ({ ...prev, [name]: value }));
    setIsAdded(false);
  };

  const toggleIngredient = (name: string) => {
    setIncluded(prev => {
      const newState = { ...prev, [name]: !prev[name] };
      if (!newState[name]) {
        setSelections(s => ({ ...s, [name]: 0 }));
      } else if (selections[name] === 0) {
        setSelections(s => ({ ...s, [name]: 10 }));
      }
      return newState;
    });
    setIsAdded(false);
  };

  // Reset "Go to Checkout" button when options change
  useEffect(() => {
    setIsAdded(false);
  }, [isSubscription, selectedWeight, selections, included]);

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
                onClick={() => {
                  document.getElementById('buy-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="uppercase text-[12px] tracking-[0.25em] bg-brand-gold text-obsidian px-12 py-5 rounded-full font-semibold text-lg hover:bg-brand-gold/200 hover:text-champagne hover:scale-101 transition-transform shadow-[0_0_30px_rgba(212,175,55,0.3)] flex items-center space-x-3"
              >
                <ShoppingBag size={20} />
                <span>Configure Your Mix</span>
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

      {/* Buy & Configuration Section */}
      <section id="buy-section" className="py-32 bg-obsidian relative overflow-hidden shadow-[inset_0_0_150px_rgba(212,175,55,0.05)] border-y border-brand-gold/20">
        {/* Elaborate Background Accents for depth */}
        <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-brand-gold/10 rounded-full blur-[120px] translate-x-1/4 mix-blend-screen pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-brand-gold/5 rounded-full blur-[150px] translate-y-1/3 -translate-x-1/4 mix-blend-screen pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          {/* Section Header to make it stand out */}
          <div className="text-center mb-20 space-y-6">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block border border-brand-gold/30 text-brand-gold px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.3em] bg-brand-gold/5 backdrop-blur-sm">
              Purchase Options
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif text-5xl md:text-6xl lg:text-7xl text-champagne italic drop-shadow-lg">
              Configure Your Mix
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 0.7, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="w-32 h-px bg-gradient-to-r from-transparent via-brand-gold to-transparent mx-auto"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

            {/* Left Column: Configuration */}
            <div className="lg:col-span-7 space-y-12">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-gold mb-6 block">1. Select Quantity</span>
                <div className="grid grid-cols-3 gap-4">
                  {[500, 1000, 1500].map((w) => (
                    <button
                      key={w}
                      onClick={() => setSelectedWeight(w)}
                      className={`p-4 rounded-2xl border transition-all ${selectedWeight === w
                        ? 'border-brand-gold bg-brand-gold/10 text-champagne'
                        : 'border-gold-border/10 bg-obsidian/20 text-gold-dust/40 hover:border-gold-border/30'
                        }`}
                    >
                      <div className="text-xl font-serif">{w / 1000 >= 1 ? `${w / 1000}kg` : `${w}g`}</div>
                      <div className="text-[10px] uppercase tracking-widest mt-1">Ritual Size</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between items-end mb-6">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-gold block">2. Configure Ingredients</span>
                    <p className="text-gold-dust/40 text-[10px] uppercase tracking-widest mt-2">Select 3-5 items • Range 10% - 70%</p>
                  </div>
                  <div className={`text-right ${totalPercentage === 100 ? 'text-brand-gold' : 'text-red-400'}`}>
                    <span className="text-[10px] font-bold uppercase tracking-widest block mb-1">Total Composition</span>
                    <span className="text-2xl font-serif">{totalPercentage}%</span>
                  </div>
                </div>

                <div className="space-y-4">
                  {ingredients.map((ing) => (
                    <div
                      key={ing.name}
                      className={`p-6 rounded-3xl border transition-all duration-500 relative overflow-hidden ${included[ing.name]
                        ? 'border-brand-gold/40 bg-brand-gold/5 shadow-[0_0_30px_rgba(212,175,55,0.08)]'
                        : 'border-gold-border/10 bg-obsidian/20 opacity-60 hover:opacity-100 hover:border-gold-border/30'
                        }`}
                    >
                      {included[ing.name] && <div className="absolute top-0 left-0 w-1 h-full bg-brand-gold shadow-[0_0_10px_rgba(212,175,55,0.8)]" />}
                      <div className="flex items-center justify-between mb-4">
                        <button
                          onClick={() => toggleIngredient(ing.name)}
                          className="flex items-center space-x-4 text-left group"
                        >
                          <div className={`w-6 h-6 rounded-full border flex items-center justify-center transition-colors ${included[ing.name] ? 'bg-brand-gold border-brand-gold text-obsidian' : 'border-gold-border/30 group-hover:border-brand-gold/50'}`}>
                            {included[ing.name] && <CheckCircle2 size={14} />}
                          </div>
                          <div>
                            <h5 className="font-bold text-champagne uppercase tracking-widest text-sm">{ing.name}</h5>
                            <p className="text-gold-dust/40 text-[10px]">{ing.description}</p>
                          </div>
                        </button>
                        {included[ing.name] && (
                          <div className="text-brand-gold font-serif text-xl">
                            {selections[ing.name]}%
                          </div>
                        )}
                      </div>

                      {included[ing.name] && (
                        <div className="space-y-2">
                          <input
                            type="range"
                            min="10"
                            max="70"
                            step="1"
                            value={selections[ing.name] || 10}
                            onChange={(e) => handlePercentageChange(ing.name, parseInt(e.target.value))}
                            className="w-full h-1 bg-charcoal rounded-lg appearance-none cursor-pointer accent-brand-gold"
                          />
                          <div className="flex justify-between text-[10px] text-gold-dust/30 uppercase tracking-tighter">
                            <span>10%</span>
                            <span>Composition Intensity</span>
                            <span>70%</span>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {!isValid && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center space-x-3 text-red-400 text-xs"
                  >
                    <AlertCircle size={16} />
                    <span>
                      {selectedCount < 3
                        ? `Please select at least 3 ingredients (Current: ${selectedCount})`
                        : `Composition must equal 100% (Current: ${totalPercentage}%)`}
                    </span>
                  </motion.div>
                )}
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-gold mb-6 block">3. Delivery Frequency</span>
                <div className="space-y-4">
                  <button
                    onClick={() => setIsSubscription(true)}
                    className={`w-full p-6 rounded-3xl border transition-all flex items-center justify-between group ${isSubscription
                      ? 'border-brand-gold bg-brand-gold/5'
                      : 'border-gold-border/10 bg-obsidian/20 opacity-60 hover:opacity-100'
                      }`}
                  >
                    <div className="flex items-center space-x-4 text-left">
                      <div className={`p-3 rounded-2xl transition-colors ${isSubscription ? 'bg-brand-gold text-obsidian' : 'bg-charcoal text-gold-dust'}`}>
                        <Calendar size={20} />
                      </div>
                      <div>
                        <h5 className="font-bold text-champagne uppercase tracking-widest text-sm">Subscribe & Save</h5>
                        <p className="text-gold-dust/40 text-xs">Delivered every 30 days • Cancel anytime • {discountPct}% off</p>
                      </div>
                    </div>
                    {isSubscription && <CheckCircle2 className="text-brand-gold" size={24} />}
                  </button>

                  <button
                    onClick={() => setIsSubscription(false)}
                    className={`w-full p-6 rounded-3xl border transition-all flex items-center justify-between group ${!isSubscription
                      ? 'border-brand-gold bg-brand-gold/5'
                      : 'border-gold-border/10 bg-obsidian/20 opacity-60 hover:opacity-100'
                      }`}
                  >
                    <div className="flex items-center space-x-4 text-left">
                      <div className={`p-3 rounded-2xl transition-colors ${!isSubscription ? 'bg-brand-gold text-obsidian' : 'bg-charcoal text-gold-dust'}`}>
                        <Package size={20} />
                      </div>
                      <div>
                        <h5 className="font-bold text-champagne uppercase tracking-widest text-sm">One-time Purchase</h5>
                        <p className="text-gold-dust/40 text-xs">Single delivery • Standard pricing</p>
                      </div>
                    </div>
                    {!isSubscription && <CheckCircle2 className="text-brand-gold" size={24} />}
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Pricing & Checkout */}
            <div className="lg:col-span-5 sticky top-32">
              <div className="relative group">
                {/* Glowing border effect */}
                <div className="absolute -inset-1 bg-gradient-to-b from-brand-gold/30 to-brand-gold/5 rounded-[3rem] blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-1000" />

                <div className="relative bg-obsidian/90 backdrop-blur-3xl border border-brand-gold/40 rounded-[3rem] p-10 lg:p-12 shadow-[0_20px_60px_rgba(212,175,55,0.15)] overflow-hidden">
                  {/* Top inner highlight */}
                  <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-gold to-transparent" />

                  <div className="space-y-8">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-gold/60">Estimated Configuration Value</span>
                      <div className="flex items-baseline space-x-2 mt-2">
                        <h3 className="font-serif text-5xl text-champagne">
                          ₹{((displayPricePaise * quantity) / 100).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                        </h3>
                        {isSubscription && (
                          <span className="text-gold-dust/40 line-through text-lg">
                            ₹{((totalPricePaise * quantity) / 100).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between py-6 border-y border-gold-border/10">
                      <span className="text-xs font-bold uppercase tracking-widest text-gold-dust/60">Batch Quantity</span>
                      <div className="flex items-center bg-charcoal/50 rounded-full border border-gold-border/10 p-1">
                        <button
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                          className="p-2 hover:text-brand-gold transition-colors"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="w-10 text-center font-bold text-champagne">{quantity}</span>
                        <button
                          onClick={() => setQuantity(quantity + 1)}
                          className="p-2 hover:text-brand-gold transition-colors"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center space-x-3 text-gold-dust/60 text-xs uppercase tracking-widest">
                        <Shield size={14} className="text-brand-gold" />
                        <span>Lab-Tested Components</span>
                      </div>
                      <div className="flex items-center space-x-3 text-gold-dust/60 text-xs uppercase tracking-widest">
                        <Scale size={14} className="text-brand-gold" />
                        <span>Precision-Weighted Assembly</span>
                      </div>
                    </div>

                    <button
                      disabled={!isValid}
                      onClick={() => {
                        if (isAdded) {
                          router.push('/cart');
                        } else {
                          const activeIngredients = Object.entries(selections)
                            .filter(([name]) => included[name])
                            .reduce((acc, [name, pct]) => ({ ...acc, [name]: pct }), {});

                          onAddToCart(quantity, isSubscription, {
                            weight: `${selectedWeight}g`,
                            price_paise: displayPricePaise,
                            ingredients: activeIngredients
                          });
                          setIsAdded(true);
                        }
                      }}
                      className={`w-full uppercase text-[12px] tracking-[0.3em] py-6 rounded-full font-bold text-lg hover:scale-[1.02] transition-all flex items-center justify-center space-x-3 shadow-[0_20px_40px_rgba(212,175,55,0.2)] ${!isValid
                        ? 'bg-charcoal text-gold-dust/20 cursor-not-allowed border border-gold-border/10 shadow-none'
                        : isAdded
                          ? 'bg-white text-obsidian border border-brand-gold'
                          : 'bg-brand-gold text-obsidian hover:bg-white'
                        }`}
                    >
                      <ShoppingBag size={20} />
                      <span>{isAdded ? 'Go to Checkout' : 'Secure This Blend'}</span>
                    </button>

                    <p className="text-[10px] text-center text-gold-dust/40 uppercase tracking-widest leading-loose">
                      Custom mixes require 24h lead time for <br /> precision preparation and sealing.
                    </p>
                  </div>
                </div>
              </div>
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
