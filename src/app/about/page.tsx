'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }
};

const staggerContainer = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.1
    }
  },
  viewport: { once: true }
};

export default function AboutPage() {
  return (
    <main className="bg-obsidian min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <Image
            src="/walnuts.png"
            alt="Nutrique Philosophy"
            fill
            className="object-cover brightness-[0.2]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian/50 via-transparent to-obsidian" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-6xl md:text-8xl font-bold text-champagne mb-8 tracking-tight"
          >
            Our philosophy
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            <p className="font-serif italic text-2xl md:text-3xl text-champagne font-light leading-relaxed">
              <span className='text-brand-gold font-accent'>Wellness</span> rarely fails because people lack information.
            </p>
            <p className="font-serif italic text-2xl md:text-3xl text-champagne font-light leading-relaxed">
              It fails because <span className='text-brand-gold font-accent'>consistency</span> is difficult to sustain.
            </p>
            <div className="h-px w-24 bg-brand-gold mx-auto my-8 opacity-50" />
            <p className="font-sans text-lg md:text-xl text-gold-dust max-w-3xl mx-auto">
              Nutrique was built to simplify structured nutrition through systems designed for real routines.
            </p>
          </motion.div>
        </div>
      </section>

      {/* The Problem Section */}
      <section className="py-24 px-6 bg-obsidian">
        <div className="max-w-4xl mx-auto">
          <motion.div
            {...fadeInUp}
            className="space-y-12 text-center"
          >
            <h2 className="font-serif text-4xl md:text-5xl text-champagne">Modern wellness is <span className='text-brand-gold font-accent italic'>overly complicated.</span></h2>
            <div className="space-y-6 text-xl text-gold-dust leading-relaxed">
              <p>People already know what healthy choices look like. The challenge is maintaining them consistently within busy, unpredictable routines.</p>
              <p className="text-champagne/60">
                Most nutrition systems depend too heavily on motivation, planning, and constant decision-making.
                <span className="text-brand-gold block mt-2">That makes long-term adherence difficult.</span>
              </p>
              <p>Nutrique was designed to reduce that friction through structured daily nutrition.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Beliefs Section */}
      <section className="py-32 px-6 bg-charcoal/50 border-y border-gold-border/10">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-20">
            <h2 className="font-serif text-5xl md:text-6xl text-brand-gold mb-4">Structure sustains consistency.</h2>
            <p className="text-gold-dust uppercase tracking-[0.3em] text-sm font-bold">Our Core Pillars</p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                title: "Consistency Over Intensity",
                description: "Small repeated actions outperform occasional extremes."
              },
              {
                title: "Simplicity Creates Adherence",
                description: "The easier a system is to follow, the more sustainable it becomes."
              },
              {
                title: "Wellness Should Fit Real Life",
                description: "Nutrition systems should adapt to routines, not the other way around."
              }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="glass-card p-10 flex flex-col items-center text-center group hover:border-brand-gold/40 transition-all duration-500"
              >
                <h3 className="font-serif text-2xl text-champagne mb-4 group-hover:text-brand-gold transition-colors">{item.title}</h3>
                <p className="text-gold-dust leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Product Philosophy */}
      <section className="py-32 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <motion.div {...fadeInUp}>
            <h2 className="font-serif text-5xl md:text-6xl text-champagne mb-8">Designed around <span className="text-brand-gold font-accent italic">repeatability</span>.</h2>
            <p className="text-gold-dust text-lg mb-10 leading-relaxed">
              Nutrique products are built to simplify everyday nutrition through:
            </p>
            <ul className="space-y-4">
              {[
                "Pre-portioned servings",
                "Portable formats",
                "Guided structure",
                "Intentional ingredient selection"
              ].map((item, i) => (
                <li key={i} className="flex items-center text-champagne/80 group">
                  <span className="w-1.5 h-1.5 bg-brand-gold rounded-full mr-4 group-hover:scale-150 transition-transform" />
                  <span className="text-xl font-light">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-12 space-y-2">
              <p className="text-2xl font-serif text-champagne">The goal is <span className="text-brand-gold font-accent italic">not perfection.</span></p>
              <p className="text-2xl font-serif text-champagne">The goal is <span className="text-brand-gold font-accent italic">sustainable consistency.</span></p>
            </div>
          </motion.div>
          <motion.div
            {...fadeInUp}
            className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-gold-border/20 shadow-2xl"
          >
            <Image
              src="/walnuts.png"
              alt="Sustainable Consistency"
              fill
              className="object-cover grayscale hover:grayscale-0 transition-all duration-1000 brightness-50"
            />
          </motion.div>
        </div>
      </section>

      {/* Product Ecosystem Section */}
      <section className="py-32 px-6 bg-obsidian relative">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-24">
            <h2 className="font-serif text-5xl md:text-7xl text-champagne mb-4">Two approaches. <span className="text-brand-gold font-accent italic">One philosophy.</span></h2>
            <div className="h-px w-32 bg-brand-gold mx-auto mt-8 opacity-30" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Daily Systems */}
            <motion.div
              {...fadeInUp}
              className="glass-card p-12 flex flex-col h-full border-brand-gold/10 hover:border-brand-gold/30 transition-colors"
            >
              <h3 className="font-serif text-4xl text-brand-gold mb-4">Daily System</h3>
              <p className="text-champagne text-xl mb-8 font-light">Structured daily nutrition designed for automatic consistency.</p>

              <div className="space-y-4 mb-12 flex-grow">
                {[
                  "fixed portions",
                  "frictionless routine",
                  "standardized intake",
                  "daily repeatability"
                ].map((point, i) => (
                  <div key={i} className="flex items-center text-gold-dust">
                    <span className="text-brand-gold mr-3">→</span>
                    <span className="uppercase tracking-widest text-xs font-bold">{point}</span>
                  </div>
                ))}
              </div>

              <Link
                href="/shop/daily-ritual-mix-essentials"
                className="group flex items-center text-champagne font-serif text-xl hover:text-brand-gold transition-colors"
              >
                Explore Daily System
                <span className="ml-3 group-hover:translate-x-2 transition-transform">→</span>
              </Link>
            </motion.div>

            {/* Tailored Systems */}
            <motion.div
              {...fadeInUp}
              className="glass-card p-12 flex flex-col h-full border-brand-gold/10 hover:border-brand-gold/30 transition-colors bg-gradient-to-br from-charcoal to-obsidian"
            >
              <h3 className="font-serif text-4xl text-soft-gold mb-4">Tailored System</h3>
              <p className="text-champagne text-xl mb-8 font-light">Guided personalization designed to adapt nutrition to different routines and preferences.</p>

              <div className="space-y-4 mb-12 flex-grow">
                {[
                  "flexible ingredient selection",
                  "intentional customization",
                  "structured variety",
                  "controlled personalization"
                ].map((point, i) => (
                  <div key={i} className="flex items-center text-gold-dust">
                    <span className="text-soft-gold mr-3">→</span>
                    <span className="uppercase tracking-widest text-xs font-bold">{point}</span>
                  </div>
                ))}
              </div>

              <Link
                href="/shop/tailored-mix-configure"
                className="group flex items-center text-champagne font-serif text-xl hover:text-soft-gold transition-colors"
              >
                Build Your Tailored System
                <span className="ml-3 group-hover:translate-x-2 transition-transform">→</span>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Built for Disciplined Living */}
      <section className="py-32 px-6 bg-charcoal/30">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div {...fadeInUp} className="space-y-12">
            <h2 className="font-serif text-5xl md:text-6xl">Built for <span className="text-brand-gold font-accent bold">disciplined</span> living.</h2>
            <div className="space-y-6">
              <p className="text-2xl text-gold-dust font-light">Nutrique is designed for people who value:</p>
              <div className="flex flex-col items-center space-y-4 text-brand-gold">
                {[
                  "structure over extremes",
                  "consistency over motivation",
                  "long-term wellness over short-term intensity"
                ].map((val, i) => (
                  <div key={i} className="text-brand-gold/80 text-2xl font-serif italic border-b border-gold-border/20 pb-2 w-fit">
                    {val}
                  </div>
                ))}
              </div>
            </div>
            <p className="text-gold-dust text-xl mt-12 max-w-2xl mx-auto">
              Because sustainable health is built through repeatable systems.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Closing Statement */}
      <section className="py-48 px-6 bg-obsidian relative overflow-hidden text-center">
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-gold/10 blur-[120px] rounded-full" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <motion.div {...fadeInUp}>
            <h2 className="font-serif text-7xl md:text-9xl text-brand-gold mb-6 tracking-tighter">Consistency compounds.</h2>
            <p className="text-champagne/60 text-xl md:text-2xl mb-16 font-light">Nutrique exists to make structured wellness easier to maintain.</p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                href="/shop/daily-ritual-mix-essentials"
                className="px-10 py-5 bg-brand-gold text-obsidian font-serif text-xl hover:bg-soft-gold transition-colors rounded-full"
              >
                Start Your Daily Ritual
              </Link>
              <Link
                href="/shop/tailored-mix-configure"
                className="px-10 py-5 border border-brand-gold text-brand-gold font-serif text-xl hover:bg-brand-gold hover:text-obsidian transition-all rounded-full"
              >
                Build Your Custom Blend
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
