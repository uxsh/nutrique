'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Scale, Calendar, Zap } from 'lucide-react';

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero-bg.png"
            alt="Premium Nuts background"
            fill
            className="object-cover brightness-[0.5]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/80 to-obsidian/40" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-champagne leading-tight mb-6">
              Daily Nutrition, <br />
              <span className="text-brand-gold font-accent italic">Pre-Designed.</span>
            </h1>
            <p className="font-sans text-lg md:text-xl text-champagne/80 mb-10 leading-relaxed">
              30 pre-measured pouches. Eat one daily.<br />
              Stay consistent, without thinking about it.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
              <button
                onClick={() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })}
                className="uppercase text-[12px] tracking-[0.25em] bg-brand-gold text-obsidian px-8 py-4 rounded-full font-sans font-bold text-center hover:bg-soft-gold transition-all duration-300 transform hover:scale-105 shadow-2xl cursor-pointer"
              >
                Start Your 30-Day Nutrition System
              </button>
              <Link
                href="/about"
                className="uppercase text-[12px] tracking-[0.25em] border border-gold-border text-champagne px-8 py-4 rounded-full font-sans font-bold text-center hover:bg-gold-dim transition-all duration-300"
              >
                Why Nutrique?
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="bg-obsidian border-t border-gold-border/10 py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[10px] font-sans font-light tracking-[0.4em] uppercase text-brand-gold mb-10 flex items-center gap-4 before:content-[''] before:w-6 before:h-[1px] before:bg-brand-gold"
          >
            The Problem
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
            <div className="space-y-8">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-serif text-4xl md:text-6xl font-bold text-champagne leading-[1.1]"
              >
                You don't lack<br /><span className="text-brand-gold font-accent italic lowercase">knowledge.</span><br />You lack consistency.
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="font-sans text-lg text-gold-dust leading-relaxed max-w-lg"
              >
                Every high-performing individual knows what good nutrition looks like.
                The research is available. The awareness is there. Yet most default
                to convenience when life demands more.
              </motion.p>

              <motion.blockquote
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="font-accent text-2xl italic text-champagne border-l border-brand-gold pl-8 mt-12"
              >
                That's the real problem.
              </motion.blockquote>
            </div>

            <div className="space-y-0">
              {[
                {
                  num: "01",
                  title: "You skip healthy eating on busy days.",
                  text: "Not because you don't care, but because decisions take energy you don't have."
                },
                {
                  num: "02",
                  title: "You overeat or undereat without realising.",
                  text: "Without measured portions, intake drifts, daily, silently."
                },
                {
                  num: "03",
                  title: "You replace nutrition with convenience.",
                  text: "And convenience is rarely optimised for your body."
                }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 * (i + 1) }}
                  className={`py-10 flex items-start gap-8 border-b border-gold-border/10 ${i === 0 ? 'border-t' : ''}`}
                >
                  <span className="font-accent text-brand-gold text-lg mt-1">{item.num}</span>
                  <p className="font-sans text-gold-dust leading-relaxed text-lg">
                    <strong className="text-champagne block mb-2">{item.title}</strong>
                    {item.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* Solution Section */}
      <section className="border-y border-gold-border/10 py-32" id="solution">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[10px] font-sans font-light tracking-[0.4em] uppercase text-brand-gold mb-10 flex items-center gap-4 before:content-[''] before:w-6 before:h-[1px] before:bg-brand-gold"
          >
            The Solution
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif text-5xl md:text-7xl font-bold text-champagne mb-20 max-w-2xl leading-tight"
          >
            We removed<br /><span className="text-brand-gold font-accent italic lowercase">the decision.</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-5 items-start gap-0">
            {[
              {
                num: "01",
                icon: (
                  <svg className="w-6 h-6 stroke-brand-gold fill-none stroke-[1.2]" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z" />
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                  </svg>
                ),
                title: "Receive",
                desc: "Monthly pack arrives at your door. 30 individually measured pouches."
              },
              "connector",
              {
                num: "02",
                icon: (
                  <svg className="w-6 h-6 stroke-brand-gold fill-none stroke-[1.2]" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                ),
                title: "Consume",
                desc: "One pouch daily. No measuring. No thinking. Already decided."
              },
              "connector",
              {
                num: "03",
                icon: (
                  <svg className="w-6 h-6 stroke-brand-gold fill-none stroke-[1.2]" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 12a9 9 0 0 1 15-6.7L21 8" />
                    <path d="M21 3v5h-5" />
                    <path d="M21 12a9 9 0 0 1-15 6.7L3 16" />
                    <path d="M3 21v-5h5" />
                  </svg>
                ),
                title: "Repeat",
                desc: "Monthly cycle continues. Consistency builds itself over time."
              }
            ].map((step, i) => {
              if (typeof step === 'string') {
                return (
                  <div key={i} className="hidden md:flex items-center justify-center pt-24">
                    <motion.div
                      initial={{ scaleX: 0, opacity: 0 }}
                      whileInView={{ scaleX: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 + (i * 0.2) }}
                      className="flex items-center gap-2"
                    >
                      <div className="h-[1px] w-8 bg-gradient-to-r from-gold-border/40 to-transparent" />
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                      <div className="h-[1px] w-8 bg-gradient-to-l from-gold-border/40 to-transparent" />
                    </motion.div>
                  </div>
                );
              }

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 * i }}
                  className="relative text-center p-8 border-b border-gold-border/10 md:border-none last:border-b-0"
                >
                  <div className="font-accent text-6xl text-brand-gold/5 absolute top-4 left-1/2 -translate-x-1/2 pointer-events-none select-none">
                    {step.num}
                  </div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="w-16 h-16 rounded-full border border-gold-border/40 flex items-center justify-center mx-auto mb-8 relative z-10 bg-charcoal shadow-2xl"
                  >
                    {step.icon}
                  </motion.div>
                  <h3 className="font-serif text-2xl text-champagne mb-4 relative z-10">{step.title}</h3>
                  <p className="font-sans text-[11px] tracking-wider text-gold-dust leading-relaxed relative z-10">{step.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="py-20 border-y border-gold-border/10"
      >
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-[10px] font-sans font-light tracking-[0.4em] uppercase text-brand-gold mb-10 flex items-center gap-4 before:content-[''] before:w-6 before:h-[1px] before:bg-brand-gold"
        >
          Features
        </motion.div>
        <div className="justify-center items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: <Scale className="text-brand-gold" size={32} />, title: "Pre-Measured Precision", desc: "No overeating. No under-eating." },
              { icon: <Calendar className="text-brand-gold" size={32} />, title: "Built For Consistency", desc: "Daily nutrition systemized." },
              { icon: <Zap className="text-brand-gold" size={32} />, title: "Zero Decision Fatigue", desc: "Grab. Eat. Move." }
            ].map((feature, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="p-8 rounded-2xl border border-gold-border/20 shadow-sm"
              >
                <div className="mb-6">{feature.icon}</div>
                <h3 className="font-serif text-2xl font-bold text-champagne mb-4">{feature.title}</h3>
                <p className="font-sans text-gold-dust leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* The Collection */}
      <motion.section
        id="collection"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1 }}
        className="py-32 text-champagne"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[10px] font-sans font-light tracking-[0.4em] uppercase text-brand-gold mb-16 flex items-center gap-4 before:content-[''] before:w-6 before:h-[1px] before:bg-brand-gold"
          >
            The Collection
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif text-5xl md:text-7xl font-bold text-champagne mb-16 max-w-2xl leading-tight"
          >
            Precision <span className="text-brand-gold font-accent italic lowercase">by Design.</span>
          </motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-center">
            {/* Product Details */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 space-y-10 order-2 lg:order-1"
            >
              <div>
                <h2 className="font-serif text-5xl md:text-7xl font-bold mb-6 leading-tight">
                  Daily Ritual Mix -<span className="text-brand-gold font-accent italic lowercase"> Essentials</span>
                </h2>
                <p className="font-accent italic text-2xl text-brand-gold mb-8">
                  Your baseline nutrition.
                </p>
                <div className="h-px w-24 bg-brand-gold/30 mb-8" />
              </div>

              <ul className="space-y-6">
                {[
                  { label: "Weight", value: "42g per pouch" },
                  { label: "Duration", value: "30-day cycle" },
                  { label: "Profile", value: "Balanced daily intake" },
                  { label: "Source", value: "Lab-verified ingredients" }
                ].map((spec, i) => (
                  <li key={i} className="flex justify-between items-end border-b border-gold-border/10 pb-4">
                    <span className="font-sans text-[10px] uppercase tracking-widest text-gold-dust">{spec.label}</span>
                    <span className="font-sans font-bold text-sm text-champagne">{spec.value}</span>
                  </li>
                ))}
              </ul>

              <div className="flex items-baseline gap-4 pt-4">
                <span className="font-serif text-5xl font-bold text-champagne">₹2,300</span>
                <span className="font-sans text-xs uppercase tracking-widest text-gold-dust">/ 30-day cycle</span>
              </div>

              <Link
                href="/shop/daily-ritual-mix-essentials"
                className="uppercase text-[12px] tracking-[0.25em] inline-flex items-center justify-center w-full bg-brand-gold text-obsidian py-6 rounded-full font-sans font-bold text-lg hover:bg-soft-gold transition-all duration-300 shadow-xl group"
              >
                Begin Your System
                <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
              </Link>

              <p className="text-center font-sans text-[10px] uppercase tracking-widest text-gold-dust/60">
                Clean Energy • Gut-Friendly• Daily Fuel
              </p>
            </motion.div>

            {/* Product Image */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7 relative group order-1 lg:order-2"
            >
              <div className="relative aspect-[4/5] md:aspect-[3/4] lg:aspect-[16/9] overflow-hidden rounded-[40px] md:rounded-[48px] border border-gold-border/20 shadow-2xl group">
                <Image
                  src="/almonds.png"
                  alt="Daily Foundation Adult Pack"
                  fill
                  className="object-cover transition-transform duration-[2s] group-hover:scale-105"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />

                {/* Floating Meta Card */}
                <motion.div
                  initial={{ y: 40, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10 md:right-10 p-6 md:p-8 bg-black/60 border border-white/10 rounded-3xl backdrop-blur-md"
                >
                  <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-brand-gold mb-3">Daily Foundation</p>
                  <p className="font-serif text-xl md:text-2xl text-champagne leading-tight">
                    Establish a habit of <span className="font-accent italic text-brand-gold">consistent nutrition.</span>
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* SKU 2: Tailored Systems */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1 }}
        className="py-32 bg-charcoal/20 border-t border-gold-border/10"
        id="tailored-systems"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[10px] font-sans font-light tracking-[0.4em] uppercase text-brand-gold mb-16 flex items-center gap-4 before:content-[''] before:w-6 before:h-[1px] before:bg-brand-gold"
          >
            Personalized Precision
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif text-5xl md:text-7xl font-bold text-champagne mb-16 max-w-3xl leading-tight"
          >
            Build a nutritional system <br />
            <span className="text-brand-gold font-accent italic lowercase">around your routine.</span>
          </motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-center">
            {/* Description & Specs */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 space-y-10 order-2 lg:order-1"
            >
              <div>
                <h2 className="font-serif text-5xl md:text-7xl font-bold mb-6 leading-tight">
                  Tailored<span className="text-brand-gold font-accent italic lowercase"> Systems</span>
                </h2>
                <p className="font-accent italic text-2xl text-brand-gold mb-8">
                  Your custom nutrition.
                </p>
                <div className="h-px w-24 bg-brand-gold/30 mb-8" />
                
                <div className="space-y-6 max-w-xl">
                  <p className="font-sans text-xl text-champagne/90 leading-relaxed font-light">
                    Personalized nutritional blends configured around your routine.
                  </p>
                  <p className="font-sans text-lg text-gold-dust/80 leading-relaxed italic">
                    "A flexible wellness system designed for people who prefer nutritional control without sacrificing consistency."
                  </p>
                </div>
              </div>

              {/* Specs & CTA */}
              <div className="space-y-8">
                <p className="font-sans text-sm tracking-wider text-brand-gold uppercase font-bold border-b border-brand-gold/20 pb-4">
                  Configuration Specs
                </p>
                <div className="grid grid-cols-1 gap-y-4">
                  {[
                    "Choose up to 5 ingredients",
                    "Minimum 3 ingredient configuration",
                    "Balanced composition controls",
                    "Measured & portioned for daily use"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 group">
                      <div className="w-2 h-2 rounded-full bg-brand-gold/40 group-hover:bg-brand-gold transition-colors shadow-[0_0_8px_rgba(212,175,55,0.3)]" />
                      <span className="font-sans text-[12px] uppercase tracking-[0.2em] text-gold-dust group-hover:text-champagne transition-colors leading-tight">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4">
                <Link
                  href="/shop/tailored-mix-configure"
                  className="uppercase text-[12px] tracking-[0.25em] inline-flex items-center justify-center bg-brand-gold text-obsidian px-10 py-6 rounded-full font-sans font-bold text-lg hover:bg-soft-gold transition-all duration-300 shadow-2xl group w-full"
                >
                  Design Your System
                  <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
                </Link>
              </div>
            </motion.div>

            {/* Product Visual */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7 relative group order-1 lg:order-2"
            >
              <div className="relative aspect-[4/5] md:aspect-[3/4] lg:aspect-[16/9] overflow-hidden rounded-[48px] border border-gold-border/20 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)] group">
                <Image
                  src="/walnuts.png"
                  alt="Tailored Systems™ Configuration"
                  fill
                  className="object-cover transition-transform duration-[2s] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />

                {/* Floating Meta Card */}
                <motion.div
                  initial={{ y: 40, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10 md:right-10 p-6 md:p-8 bg-black/60 border border-white/10 rounded-3xl backdrop-blur-md"
                >
                  <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-brand-gold mb-3">System Philosophy</p>
                  <p className="font-serif text-xl md:text-2xl text-champagne leading-tight">
                    Choose the ingredients that align with your <span className="font-accent italic text-brand-gold">lifestyle.</span>
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>


      {/* Why It Works Section */}
      <section className="py-32 border-y border-gold-border/10" id="why">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[10px] font-sans font-light tracking-[0.4em] uppercase text-brand-gold mb-12 flex items-center gap-4 before:content-[''] before:w-6 before:h-[1px] before:bg-brand-gold"
          >
            Why It Works
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              {
                icon: (
                  <svg className="w-6 h-6 stroke-brand-gold fill-none stroke-[1.2]" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path d="M2 17l10 5 10-5" />
                    <path d="M2 12l10 5 10-5" />
                  </svg>
                ),
                title: "Removes decision fatigue",
                arrow: "You don't think. You follow.",
                desc: "Decision fatigue depletes willpower before your day is done. Removing the choice eliminates the cost entirely."
              },
              {
                icon: (
                  <svg className="w-6 h-6 stroke-brand-gold fill-none stroke-[1.2]" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="3" width="20" height="14" rx="2" />
                    <path d="M8 21h8m-4-4v4" />
                  </svg>
                ),
                title: "Controls portions precisely",
                arrow: "No over-eating. No under-eating.",
                desc: "42g measured to the gram. Every day. The margin for error is zero because we already did the math."
              },
              {
                icon: (
                  <svg className="w-6 h-6 stroke-brand-gold fill-none stroke-[1.2]" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0" />
                    <path d="M12 8v4l3 3" />
                  </svg>
                ),
                title: "Builds habit through repetition",
                arrow: "Daily repeat creates compounding effect.",
                desc: "Consistency is a system, not a character trait. The 30-day cycle creates habit architecture that sustains itself."
              },
              {
                icon: (
                  <svg className="w-6 h-6 stroke-brand-gold fill-none stroke-[1.2]" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                ),
                title: "Sourced with intent",
                arrow: "Quality without the effort of vetting.",
                desc: "Two decades of sourcing experience means the supply chain has already been scrutinised so you don't have to be."
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 * i }}
                className="flex flex-col h-full"
              >
                <div className="w-12 h-12 rounded-xl bg-gold-dim border border-gold-border/20 flex items-center justify-center mb-8">
                  {item.icon}
                </div>
                <h3 className="font-serif text-xl font-bold text-champagne mb-3 leading-tight uppercase tracking-wide">
                  {item.title}
                </h3>
                <span className="font-accent text-brand-gold italic text-sm mb-4 block">
                  {item.arrow}
                </span>
                <p className="font-sans text-xs leading-relaxed text-gold-dust">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-32 border-b border-gold-border/10" id="trust">
        <div className="justify-center items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[10px] font-sans font-light tracking-[0.4em] uppercase text-brand-gold mb-16 flex items-center gap-4 before:content-[''] before:w-6 before:h-[1px] before:bg-brand-gold"
          >
            Our Standards
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
            {[
              { num: "20+", label: "Years of ingredient sourcing expertise" },
              { num: "100%", label: "Organic Ingredients" },
              { num: "42g", label: "Precision-measured to the gram, every pouch" },
              { num: "0", label: "Artificial fillers, additives, or shortcuts" }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 * i }}
                className="text-center md:text-left"
              >
                <div className="font-accent text-5xl md:text-7xl font-light text-brand-gold mb-4 leading-none">
                  {item.num}
                </div>
                <div className="font-sans text-[10px] tracking-[0.2em] uppercase text-gold-dust leading-relaxed max-w-[200px] mx-auto md:mx-0">
                  {item.label}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            {[
              "Heritage Quality",
              "Lab Tested & Verified",
              "Origin-Traced Ingredients"
            ].map((text, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 * i + 0.4 }}
                className="flex items-center gap-3 px-6 py-3 rounded-full border border-gold-border/20 bg-gold-dim/5"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                <span className="font-sans text-[9px] font-bold tracking-[0.2em] uppercase text-champagne/40">
                  {text}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Subscription Section */}
      <section className="py-32 bg-charcoal/30 border-y border-gold-border/10" id="commitment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[10px] font-sans font-light tracking-[0.4em] uppercase text-brand-gold mb-16 flex items-center gap-4 before:content-[''] before:w-6 before:h-[1px] before:bg-brand-gold"
          >
            The Commitment
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="font-serif text-5xl md:text-7xl font-bold text-champagne mb-10 leading-tight"
              >
                This isn't a<br />purchase.<br />It's a<br /><span className="text-brand-gold font-accent italic lowercase">practice.</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="font-sans text-lg text-gold-dust leading-relaxed max-w-lg"
              >
                You don't buy consistency. You build it. The monthly subscription
                isn't a lock-in, it's the rhythm that makes the system work.
                Cancel anytime. Continue everything.
              </motion.p>
            </div>

            <div className="space-y-12">
              {[
                {
                  title: "Monthly auto-delivery",
                  desc: "Your pack arrives before your last one ends. Zero gaps in your routine."
                },
                {
                  title: "Priority sourcing access",
                  desc: "Subscribers receive from the first batch of each cycle."
                },
                {
                  title: "Consistent pricing",
                  desc: "Your rate is locked. No inflation adjustments for active subscribers."
                },
                {
                  title: "Pause or cancel anytime",
                  desc: "Full control. No contracts. No questions."
                }
              ].map((perk, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 * i }}
                  className="flex gap-8 group"
                >
                  <div className="text-brand-gold text-2xl group-hover:translate-x-2 transition-transform duration-300 font-light mt-1">→</div>
                  <div>
                    <h3 className="font-sans font-bold text-champagne mb-2 uppercase tracking-widest text-sm">{perk.title}</h3>
                    <p className="font-sans text-gold-dust text-sm leading-relaxed">{perk.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>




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
            Start your 30-day nutrition system.
          </p>
          <Link
            href="/shop"
            className="uppercase text-[12px] tracking-[0.25em] inline-block bg-brand-gold text-obsidian px-12 py-5 rounded-full font-sans font-bold text-lg hover:bg-soft-gold transition-all duration-300 shadow-xl"
          >
            Stay Consistent
          </Link>
        </div>
      </motion.section>
    </div>
  );
}
