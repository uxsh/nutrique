'use client';

import { useToastStore } from '@/store/useToastStore';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';

export default function Toaster() {
  const { toasts, removeToast } = useToastStore();

  return (
    <div className="fixed bottom-8 right-8 z-[200] flex flex-col gap-4 pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
            className="pointer-events-auto group relative flex items-center gap-4 bg-brand-green text-champagne p-4 pr-12 rounded-2xl shadow-2xl border border-brand-gold/20 min-w-[300px] overflow-hidden"
          >
            {/* Background Accent */}
            <div className="absolute top-0 left-0 w-1 h-full bg-brand-gold" />
            
            <div className="flex-shrink-0">
              {toast.type === 'success' && <CheckCircle className="text-brand-gold" size={24} />}
              {toast.type === 'error' && <XCircle className="text-red-400" size={24} />}
              {toast.type === 'info' && <Info className="text-blue-400" size={24} />}
            </div>
            
            <div className="flex-grow">
              <p className="font-sans font-medium text-sm leading-tight">
                {toast.message}
              </p>
              {toast.action && (
                <button
                  onClick={() => {
                    toast.action?.onClick();
                    removeToast(toast.id);
                  }}
                  className="mt-2 text-[10px] font-bold uppercase tracking-widest text-brand-gold hover:text-champagne transition-colors underline decoration-brand-gold/30 underline-offset-4"
                >
                  {toast.action.label}
                </button>
              )}
            </div>
            
            <button
              onClick={() => removeToast(toast.id)}
              className="absolute top-4 right-4 text-champagne/40 hover:text-champagne transition-colors"
            >
              <X size={18} />
            </button>
            
            {/* Progress Bar Animation */}
            <motion.div 
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: 4, ease: "linear" }}
              className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-gold/30 origin-left"
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
