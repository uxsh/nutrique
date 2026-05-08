'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ShoppingBag, Star, Shield, Leaf, Zap } from 'lucide-react';
import { useCartStore } from '../../../store/useCartStore';
import { useToastStore } from '../../../store/useToastStore';

interface ProductDetailClientProps {
  product: any;
  related: any[];
}

export default function ProductDetailClient({ product, related }: ProductDetailClientProps) {
  const addItem = useCartStore((state: any) => state.addItem);
  const addToast = useToastStore((state: any) => state.addToast);

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price_paise: product.price_paise,
      image: product.images?.[0] || '/almonds.png',
      quantity: 1,
      weight: product.weight
    });
    addToast(`${product.name} added to your collection.`, 'success');
  };

  return (
    <div className="bg-obsidian min-h-screen">
      <main className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Back Button */}
        <Link href="/shop" className="inline-flex items-center text-gold-dust/60 hover:text-brand-gold transition-colors mb-12 group">
          <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" />
          <span className="font-sans font-bold uppercase tracking-widest text-xs">Back to Collection</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Product Image Showcase */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative aspect-square rounded-[3rem] overflow-hidden bg-charcoal border border-gold-border/20 shadow-2xl"
          >
            <Image 
              src={product.images?.[0] || '/almonds.png'} 
              alt={product.name} 
              fill 
              className="object-cover"
              priority
            />
            <div className="absolute top-8 right-8 bg-obsidian/80 backdrop-blur-md px-4 py-2 rounded-full flex items-center space-x-2 border border-gold-border/20">
              <Star size={16} className="fill-brand-gold text-brand-gold" />
              <span className="text-sm font-bold text-champagne">{product.rating || '5.0'}</span>
            </div>
          </motion.div>

          {/* Product Information */}
          <div className="space-y-10">
            <div>
              <h1 className="font-serif text-5xl md:text-6xl font-bold text-champagne mb-4">{product.name}</h1>
              <div className="flex items-center space-x-6 text-xl">
                <span className="text-brand-gold font-bold">₹{(product.price_paise / 100).toLocaleString('en-IN')}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-gold-border/40" />
                <span className="text-gold-dust/60 font-sans">{product.weight}</span>
              </div>
            </div>

            <p className="text-gold-dust text-lg leading-relaxed font-sans border-l-2 border-brand-gold/30 pl-8 py-2 italic">
              {product.description || "A rare selection of nature's finest, hand-picked for the ultimate nutritional and sensory experience."}
            </p>

            {/* Product Highlights */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: <Shield size={20} />, label: "Certified Purity" },
                { icon: <Leaf size={20} />, label: "100% Organic" },
                { icon: <Zap size={20} />, label: "Energy Dense" }
              ].map((item, i) => (
                <div key={i} className="bg-charcoal/50 p-4 rounded-2xl border border-gold-border/10 flex items-center space-x-4">
                  <div className="text-brand-gold">{item.icon}</div>
                  <span className="text-xs font-bold text-champagne uppercase tracking-widest">{item.label}</span>
                </div>
              ))}
            </div>

            {/* Add to Cart Section */}
            <div className="pt-8 space-y-6">
              <button 
                onClick={handleAddToCart}
                className="w-full bg-brand-gold text-obsidian py-6 rounded-2xl font-sans font-bold text-xl hover:bg-soft-gold transition-all shadow-2xl flex items-center justify-center space-x-4 group"
              >
                <ShoppingBag size={24} className="group-hover:scale-110 transition-transform" />
                <span>Add to Collection</span>
              </button>
              
              <div className="flex items-center justify-center space-x-6 text-xs text-gold-dust/40 font-sans uppercase tracking-[0.2em] font-bold">
                <span>Free Express Shipping</span>
                <span className="w-1 h-1 rounded-full bg-gold-dust/20" />
                <span>Luxury Packaging</span>
              </div>
            </div>

            {/* Detailed Description / Story */}
            <div className="pt-12 border-t border-gold-border/10">
              <h3 className="font-serif text-2xl font-bold text-champagne mb-4 italic">The Heritage Story</h3>
              <p className="text-gold-dust/70 leading-relaxed font-sans text-sm">
                Sourced directly from sustainable orchards, these premium {product.name.toLowerCase()} represent the pinnacle of quality. 
                Our curators select only the largest, most flavor-dense pieces to ensure that every bite delivers the perfect balance of texture and nutrient density.
              </p>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        <div className="mt-32 pt-20 border-t border-gold-border/10">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-brand-gold text-[10px] font-bold uppercase tracking-[0.3em] mb-2 block">The Collection</span>
              <h2 className="font-serif text-4xl font-bold text-champagne">Complementary <span className="italic text-brand-gold">Selections</span></h2>
            </div>
            <Link href="/shop" className="text-gold-dust hover:text-brand-gold font-sans font-bold text-xs uppercase tracking-widest transition-colors mb-2">
              View All
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {related.map((item: any) => (
              <Link key={item.id} href={`/shop/${item.slug || item.id}`} className="group">
                <div className="relative aspect-square rounded-3xl overflow-hidden bg-charcoal border border-gold-border/10 mb-6 group-hover:border-brand-gold/30 transition-all">
                  <Image 
                    src={item.images?.[0] || '/almonds.png'} 
                    alt={item.name} 
                    fill 
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <h4 className="font-serif text-xl font-bold text-champagne group-hover:text-brand-gold transition-colors">{item.name}</h4>
                <p className="text-brand-gold font-bold mt-1">₹{(item.price_paise / 100).toLocaleString('en-IN')}</p>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
