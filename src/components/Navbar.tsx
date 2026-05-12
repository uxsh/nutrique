'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart, User, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useCartStore } from '@/store/useCartStore';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '@/lib/supabase';
import { User as UserType } from '@supabase/supabase-js';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState<UserType | null>(null);
  const [mounted, setMounted] = useState(false);
  const totalItems = useCartStore((state) => state.getTotalItems());

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    setMounted(true);
    return () => subscription.unsubscribe();
  }, []);

  return (
    <nav className="sticky top-0 z-50 bg-obsidian/80 backdrop-blur-md border-b border-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="transition-opacity hover:opacity-80">
              <Image
                src="/nutrique_logo_white.png"
                alt="Nutrique Logo"
                width={160}
                height={40}
                className="object-contain"
                style={{ height: '2.5rem', width: 'auto' }}
                priority
              />
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/shop/daily-ritual-mix-essentials" className="text-champagne/80 hover:text-brand-gold font-sans font-medium transition-colors">
              DAILY MIX
            </Link>
            <Link href="/shop/tailored-mix-configure" className="text-champagne/80 hover:text-brand-gold font-sans font-medium transition-colors">
              TAILORED MIX
            </Link>
            <Link href="/about" className="text-champagne/80 hover:text-brand-gold font-sans font-medium transition-colors">
              OUR PHILOSOPHY
            </Link>
            <Link href="/contact" className="text-champagne/80 hover:text-brand-gold font-sans font-medium transition-colors">
              CONTACT
            </Link>
          </div>

          {/* Icons */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href={user ? "/dashboard" : "/login"} className="text-champagne p-2 hover:text-brand-gold rounded-full transition-all">
              <User size={24} />
            </Link>
            <Link href="/cart" className="text-champagne p-2 hover:text-brand-gold rounded-full transition-all relative">
              <ShoppingCart size={24} />
              {mounted && totalItems > 0 && (
                <span className="absolute top-0 right-0 bg-brand-gold text-obsidian text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-4">
            <Link href="/cart" className="text-champagne relative hover:text-brand-gold transition-colors">
              <ShoppingCart size={24} />
              {mounted && totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-brand-gold text-obsidian text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full">
                  {totalItems}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-champagne p-2 hover:text-brand-gold rounded-full transition-all"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-obsidian border-b border-gold-border overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-4 text-center">
              <Link
                href="/shop/daily-ritual-mix-essentials"
                className="block text-sm font-sans font-medium text-champagne/80 hover:text-brand-gold transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                DAILY MIX
              </Link>
              <Link
                href="/shop/tailored-mix-configure"
                className="block text-sm font-sans font-medium text-champagne/80 hover:text-brand-gold transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                TAILORED MIX
              </Link>
              <Link
                href="/about"
                className="block text-sm font-sans font-medium text-champagne/80 hover:text-brand-gold transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                OUR PHILOSOPHY
              </Link>
              <Link
                href="/contact"
                className="block text-sm font-sans font-medium text-champagne/80 hover:text-brand-gold transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                CONTACT
              </Link>
              <Link
                href={user ? "/dashboard" : "/login"}
                className="block text-sm font-sans font-medium text-champagne/80 hover:text-brand-gold transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {user ? 'MY ACCOUNT' : 'LOG IN'}
              </Link>
              {user && (
                <button
                  onClick={() => {
                    supabase.auth.signOut();
                    setIsMenuOpen(false);
                  }}
                  className="block text-sm font-sans font-medium text-champagne/80 hover:text-brand-gold transition-colors"
                >
                  LOG OUT
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
