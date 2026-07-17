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
                className="object-contain"
                style={{ height: '2.25rem', width: 'auto' }}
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
              <li><Link href="/shop" className="text-champagne/80 hover:text-brand-gold transition-colors font-sans">Collections</Link></li>
              <li><Link href="/about" className="text-champagne/80 hover:text-brand-gold transition-colors font-sans">About Us</Link></li>
              <li><Link href="/contact" className="text-champagne/80 hover:text-brand-gold transition-colors font-sans">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-sans font-bold text-lg mb-6 uppercase tracking-wider text-brand-gold">Policies</h3>
            <ul className="space-y-4 text-sm">
              <li><Link href="/shipping" className="text-champagne/80 hover:text-brand-gold transition-colors font-sans">Shipping Policy</Link></li>
              <li><Link href="/privacy" className="text-champagne/80 hover:text-brand-gold transition-colors font-sans">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-champagne/80 hover:text-brand-gold transition-colors font-sans">Terms of Service</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-sans font-bold text-lg mb-6 uppercase tracking-wider text-brand-gold">Connect With Us</h3>
            <p className="text-sm text-champagne/40 mb-4 font-sans leading-relaxed">Join our community for exclusive offers and wellness updates.</p>
            <NewsletterForm />
          </div>
        </div>

        <div className="border-t border-champagne/5 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-champagne/20 uppercase tracking-widest font-bold">
          <p>© {new Date().getFullYear()} Nutrique. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="https://instagram.com/nutriquehq" target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition-colors">Instagram</a>
            <a href="https://linkedin.com/company/nutriquehq" target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition-colors">LinkedIn</a>
            <a href="https://chat.whatsapp.com/LrFBRrfpNfJ5zdFryyNNp0" target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition-colors">WhatsApp</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
