import Link from 'next/link';
import Image from 'next/image';
import NewsletterForm from './NewsletterForm';

export default function Footer() {
  return (
    <footer className="bg-obsidian text-champagne py-16 mt-auto border-t border-gold-border/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <div className="mb-6">
              <Image
                src="/nutrique_logo_white.png"
                alt="Nutrique Logo"
                width={140}
                height={35}
                className="h-9 w-auto object-contain"
                style={{ width: 'auto' }}
              />
            </div>
            <p className="font-sans text-champagne/60 max-w-md leading-relaxed">
              Curating the finest dry fruits and nuts from around the globe.
              Our mission is to bring luxury and health together in every bite.
            </p>
          </div>

          <div>
            <h3 className="font-sans font-bold text-lg mb-6 uppercase tracking-wider text-brand-gold">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link href="/shop" className="text-champagne/80 hover:text-brand-gold transition-colors font-sans">Collection</Link></li>
              <li><Link href="/about" className="text-champagne/80 hover:text-brand-gold transition-colors font-sans">Our Heritage</Link></li>
              <li><Link href="/contact" className="text-champagne/80 hover:text-brand-gold transition-colors font-sans">Concierge</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-sans font-bold text-lg mb-6 uppercase tracking-wider text-brand-gold">Customer Care</h3>
            <ul className="space-y-4 text-sm">
              <li><Link href="/shipping" className="text-champagne/80 hover:text-brand-gold transition-colors font-sans">Shipping Policy</Link></li>
              <li><Link href="/privacy" className="text-champagne/80 hover:text-brand-gold transition-colors font-sans">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-champagne/80 hover:text-brand-gold transition-colors font-sans">Terms of Service</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-sans font-bold text-lg mb-6 uppercase tracking-wider text-brand-gold">Newsletter</h3>
            <p className="text-sm text-champagne/40 mb-4 font-sans leading-relaxed">Join our elite community for exclusive offers and health insights.</p>
            <NewsletterForm />
          </div>
        </div>

        <div className="border-t border-champagne/5 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-champagne/20 uppercase tracking-widest font-bold">
          <p>© {new Date().getFullYear()} Nutrique. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span className="hover:text-brand-gold cursor-pointer transition-colors">Instagram</span>
            <span className="hover:text-brand-gold cursor-pointer transition-colors">LinkedIn</span>
            <span className="hover:text-brand-gold cursor-pointer transition-colors">WhatsApp</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
