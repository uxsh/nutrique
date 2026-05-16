'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, ArrowRight, CheckCircle2, User as UserIcon } from 'lucide-react';
import Link from 'next/link';
import { sendVerificationCode, verifyCode } from '../actions';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [step, setStep] = useState<'auth' | 'verify'>('auth');
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (step === 'auth' && !isLogin) {
        // Send verification code instead of signing up immediately
        const res = await sendVerificationCode(email);
        if (res.error) throw new Error(res.error);
        setStep('verify');
      } else if (step === 'verify' && !isLogin) {
        // Verify the code
        const verifyRes = await verifyCode(email, verificationCode);
        if (verifyRes.error) throw new Error(verifyRes.error);

        // Code is correct, now create the account
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName,
            }
          }
        });
        if (error) throw error;
        setSuccess(true);
        setStep('auth');
      } else if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        window.location.href = '/dashboard';
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-obsidian flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-charcoal p-12 rounded-3xl shadow-xl border border-gold-border/20 text-center"
        >
          <div className="bg-green-900/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8 border border-green-800/30">
            <CheckCircle2 size={40} className="text-green-400" />
          </div>
          <h2 className="font-serif text-3xl font-bold text-champagne mb-4">Registration Successful</h2>
          <p className="font-sans text-gold-dust mb-10">
            Welcome to the Nutrique inner circle. You can now sign in with your credentials.
          </p>
          <button
            onClick={() => { setSuccess(false); setIsLogin(true); }}
            className="w-full bg-brand-gold text-obsidian py-4 rounded-xl font-sans font-bold hover:bg-soft-gold transition-all"
          >
            Sign In Now
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-obsidian flex items-center justify-center px-4 pt-20 pb-12">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 bg-charcoal rounded-[2.5rem] shadow-2xl overflow-hidden border border-gold-border/20">

        {/* Left Side: Branding/Image */}
        <div className="hidden lg:block relative bg-obsidian p-16 overflow-hidden border-r border-gold-border/10">
          <div className="relative z-10 h-full flex flex-col justify-between">
            <div>
              <Link href="/" className="font-serif text-3xl font-bold text-brand-gold tracking-tight">
                NUTRIQUE
              </Link>
              <h2 className="font-serif text-5xl font-bold text-champagne mt-12 leading-tight">
                Join the <br />
                <span className="italic text-brand-gold">Connoisseur's</span> <br />
                Circle.
              </h2>
            </div>
            <div>
              <p className="text-gold-dust font-sans text-lg max-w-sm leading-relaxed">
                Unlock exclusive access to our rarest harvests and personalized health insights.
              </p>
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute top-[-10%] right-[-10%] w-64 h-64 rounded-full bg-brand-gold/10 blur-3xl" />
          <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 rounded-full bg-brand-gold/5 blur-3xl" />
        </div>

        {/* Right Side: Form */}
        <div className="p-8 md:p-16 flex flex-col justify-center">
          <div className="max-w-md mx-auto w-full">
            <h3 className="font-serif text-4xl text-champagne mb-2">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </h3>
            <p className="text-gold-dust font-sans mb-10">
              {isLogin ? 'Please enter your details to sign in.' : 'Start your journey towards luxury health.'}
            </p>

            <form onSubmit={handleAuth} className="space-y-6">
              {step === 'auth' ? (
                <>
                  {!isLogin && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-2"
                    >
                      <label className="text-xs font-bold text-gold-dust/40 uppercase tracking-widest flex items-center">
                        <UserIcon size={14} className="mr-2" /> Full Name
                      </label>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required={!isLogin}
                        className="w-full bg-transparent border-b border-gold-border/20 py-3 focus:border-brand-gold outline-none font-sans text-champagne transition-colors"
                        placeholder="John Doe"
                      />
                    </motion.div>
                  )}

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gold-dust/40 uppercase tracking-widest flex items-center">
                      <Mail size={14} className="mr-2" /> Email Address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full bg-transparent border-b border-gold-border/20 py-3 focus:border-brand-gold outline-none font-sans text-champagne transition-colors"
                      placeholder="name@example.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gold-dust/40 uppercase tracking-widest flex items-center">
                      <Lock size={14} className="mr-2" /> Password
                    </label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="w-full bg-transparent border-b border-gold-border/20 py-3 focus:border-brand-gold outline-none font-sans text-champagne transition-colors"
                      placeholder="••••••••"
                    />
                  </div>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-2"
                >
                  <label className="text-xs font-bold text-gold-dust/40 uppercase tracking-widest flex items-center">
                    <Lock size={14} className="mr-2" /> Verification Code
                  </label>
                  <input
                    type="text"
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value)}
                    required
                    className="w-full bg-transparent border-b border-gold-border/20 py-3 focus:border-brand-gold outline-none font-sans text-champagne transition-colors text-center text-2xl tracking-widest"
                    placeholder="000000"
                    maxLength={6}
                  />
                  <p className="text-sm text-gold-dust text-center mt-4">
                    We sent a 6-digit code to {email}. Please enter it to verify your account.
                  </p>
                </motion.div>
              )}

              {error && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-red-400 text-sm font-sans"
                >
                  {error}
                </motion.p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-brand-gold text-obsidian py-5 rounded-2xl font-sans font-bold text-lg hover:bg-soft-gold transition-all shadow-lg flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-obsidian"></div>
                ) : (
                  <>
                    <span>{step === 'verify' ? 'Verify Code' : (isLogin ? 'Sign In' : 'Sign Up')}</span>
                    <ArrowRight size={20} />
                  </>
                )}
              </button>
            </form>

            <div className="mt-12 text-center">
              <p className="text-gold-dust font-sans">
                {isLogin ? "Don't have an account?" : "Already a member?"}
                <button
                  onClick={() => {
                    setIsLogin(!isLogin);
                    setStep('auth');
                    setError(null);
                  }}
                  className="ml-2 text-brand-gold font-bold hover:underline"
                >
                  {isLogin ? 'Create one now' : 'Sign in here'}
                </button>
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
