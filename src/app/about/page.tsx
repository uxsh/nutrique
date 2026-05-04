'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="bg-obsidian min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-champagne mb-6">Our Heritage</h1>
          <p className="font-sans text-gold-dust text-xl max-w-3xl mx-auto leading-relaxed">
            Nutrique was born from a simple observation: the world's most nutritious foods 
            deserved a stage that matched their value.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl border border-gold-border/20">
            <Image 
              src="/hero-bg.png" 
              alt="Our Story" 
              fill 
              className="object-cover brightness-75"
            />
          </div>
          <div className="space-y-8">
            <h2 className="font-serif text-4xl font-bold text-brand-gold italic">The Art of Curation</h2>
            <p className="font-sans text-gold-dust text-lg leading-relaxed">
              We travel the globe, from the sun-drenched orchards of California to the ancient groves of Iran, 
              to find growers who share our obsession with quality. Our nuts aren't just snacks; 
              they are nature's finest fuel, hand-selected and packed in our signature luxury packaging.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-8">
              <div>
                <p className="text-4xl font-bold text-brand-gold">15+</p>
                <p className="text-sm text-gold-dust/40 uppercase tracking-widest font-bold">Global Sources</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-brand-gold">100%</p>
                <p className="text-sm text-gold-dust/40 uppercase tracking-widest font-bold">Purity Guaranteed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
