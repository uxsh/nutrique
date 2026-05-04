'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useCartStore, CartItem } from '@/store/useCartStore';
import { useToastStore } from '@/store/useToastStore';
import { ShoppingBag, Star, Loader2, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '@/lib/supabase';

function ProductCard({ product }: { product: any }) {
  const addItem = useCartStore((state) => state.addItem);
  const addToast = useToastStore((state) => state.addToast);
  const [isHovered, setIsHovered] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const item: CartItem = {
      id: product.id,
      name: product.name,
      price_paise: product.price_paise,
      image: product.images?.[0] || '/almonds.png',
      quantity: 1,
      weight: product.weight
    };
    addItem(item);
    addToast(`${product.name} added to your collection.`, 'success');
  };

  return (
    <motion.div 
      layout
      className="group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={`/shop/${product.id}`}>
        <div className="relative aspect-[3/4] overflow-hidden rounded-3xl mb-6 bg-charcoal shadow-sm border border-gold-border/20 group-hover:border-brand-gold/40 transition-all cursor-pointer">
          <Image 
            src={product.images?.[0] || '/almonds.png'} 
            alt={product.name} 
            fill 
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute top-4 right-4 bg-obsidian/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center space-x-1 shadow-sm border border-gold-border/20">
            <Star size={14} className="fill-brand-gold text-brand-gold" />
            <span className="text-xs font-bold text-champagne">{product.rating || '5.0'}</span>
          </div>
          
          {/* Quick Add Overlay */}
          <AnimatePresence>
            {isHovered && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute bottom-6 left-6 right-6"
              >
                <button 
                  onClick={handleAddToCart}
                  className="w-full bg-brand-gold text-obsidian py-4 rounded-xl font-sans font-bold flex items-center justify-center space-x-2 hover:bg-soft-gold transition-colors shadow-2xl"
                >
                  <ShoppingBag size={20} />
                  <span>Quick Add</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Link>
      
      <div className="space-y-2 px-2 text-center">
        <Link href={`/shop/${product.id}`}>
          <div className="cursor-pointer">
            <h3 className="font-serif text-2xl font-bold text-champagne group-hover:text-brand-gold transition-colors">{product.name}</h3>
          </div>
        </Link>
        <p className="text-sm text-gold-dust/60 font-sans tracking-widest uppercase">{product.weight}</p>
        <p className="text-xl font-bold text-brand-gold">₹{(product.price_paise / 100).toLocaleString('en-IN')}</p>
      </div>
    </motion.div>
  );
}

export default function ShopPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    async function fetchProducts() {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (data) {
        setProducts(data);
        setFilteredProducts(data);
      }
      setLoading(false);
    }
    fetchProducts();
  }, []);

  useEffect(() => {
    const filtered = products.filter(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description?.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredProducts(filtered);
  }, [searchQuery, products]);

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
    <div className="bg-obsidian min-h-screen">
      <main className="pt-40 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="mb-24 text-center">
          <div className="max-w-3xl mx-auto">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-brand-gold text-[10px] font-bold uppercase tracking-[0.4em] mb-4 block"
            >
              Our Harvest
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-serif text-5xl md:text-7xl font-bold text-champagne mb-8 leading-tight"
            >
              The <span className="italic text-brand-gold">Privé</span> Collection
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="font-sans text-gold-dust/80 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
            >
              Explore our selection of the world's most nutrient-dense nuts and dry fruits, 
              hand-picked for the discerning palate.
            </motion.p>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-16 max-w-xl mx-auto"
          >
            <div className="relative group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gold-dust/40 group-focus-within:text-brand-gold transition-colors" size={20} />
              <input 
                type="text"
                placeholder="Search the collection..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-charcoal/50 backdrop-blur-xl border border-gold-border/20 rounded-full py-5 pl-14 pr-8 text-champagne outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold/20 transition-all font-sans shadow-2xl"
              />
            </div>
          </motion.div>
        </div>

        <div className="flex flex-wrap justify-center gap-x-12 gap-y-20">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <div key={product.id} className="w-full sm:w-[calc(50%-1.5rem)] lg:w-[calc(33.333%-2rem)] max-w-sm">
                <ProductCard product={product} />
              </div>
            ))}
          </AnimatePresence>
        </div>

        {filteredProducts.length === 0 && (
          <div className="py-40 text-center">
            <p className="text-gold-dust/40 font-serif text-2xl italic">No rarities found matching your search.</p>
          </div>
        )}
      </main>
    </div>
  );
}
