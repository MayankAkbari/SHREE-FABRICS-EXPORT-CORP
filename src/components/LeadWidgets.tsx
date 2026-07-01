'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { MessageSquare, X, Download, Gift, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

export default function LeadWidgets() {
  const [showExitPopup, setShowExitPopup] = useState(false);
  const [popupClosed, setPopupClosed] = useState(false);
  const [swatchEmail, setSwatchEmail] = useState('');
  const [swatchSubmitted, setSwatchSubmitted] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY < 10 && !popupClosed && !sessionStorage.getItem('sf_exit_popup')) {
        setShowExitPopup(true);
        sessionStorage.setItem('sf_exit_popup', 'true');
      }
    };
    document.addEventListener('mouseleave', handleMouseLeave);

    const timer = setTimeout(() => {
      if (!popupClosed && !sessionStorage.getItem('sf_exit_popup')) {
        setShowExitPopup(true);
        sessionStorage.setItem('sf_exit_popup', 'true');
      }
    }, 45000);

    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
      clearTimeout(timer);
    };
  }, [popupClosed]);

  const handleClosePopup = () => {
    setShowExitPopup(false);
    setPopupClosed(true);
  };

  const handleSwatchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (swatchEmail) {
      setSwatchSubmitted(true);
      setTimeout(() => {
        setShowExitPopup(false);
      }, 3000);
    }
  };

  return (
    <>
      {/* 1. STICKY WHATSAPP CHAT BUTTON (BOTTOM RIGHT) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2">
        <a
          href="https://wa.me/919876543210?text=Hello%20Shree%20Fabrics%20Export%20Team,%20I%20would%20like%20to%20inquire%20about%20wholesale%20fabrics."
          target="_blank"
          rel="noreferrer"
          className="group flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebd59] text-slate-900 p-3.5 sm:px-5 sm:py-3.5 rounded-full shadow-2xl hover:scale-105 transition-all duration-300 border border-white/20"
          aria-label="Chat on WhatsApp"
        >
          <MessageSquare className="w-6 h-6 shrink-0 fill-current" />
          <span className="hidden sm:inline font-bold text-sm tracking-wide">Live WhatsApp Desk</span>
        </a>
      </div>

      {/* 2. STICKY REQUEST QUOTE WIDGET (RIGHT MIDDLE) */}
      <div className="fixed top-1/2 right-0 -translate-y-1/2 z-40 hidden md:block">
        <Link
          href="/quote"
          className="glass-button text-navy-950 font-extrabold text-xs tracking-wider uppercase py-3 px-3.5 rounded-l-2xl shadow-2xl flex flex-col items-center gap-2 border-l border-t border-b border-gold-400 hover:pr-5 transition-all"
        >
          <Sparkles className="w-4 h-4 text-navy-950" />
          <span className="writing-vertical font-serif tracking-widest text-[11px]">INSTANT QUOTE</span>
        </Link>
      </div>

      {/* 3. EXIT-INTENT / LEAD CAPTURE MODAL */}
      {showExitPopup && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="relative max-w-xl w-full glass-card rounded-3xl p-8 sm:p-10 border border-gold-500/50 shadow-2xl bg-gradient-to-br from-navy-900 via-[#FAF8F5] to-navy-950 text-slate-900 overflow-hidden">
            
            <button
              onClick={handleClosePopup}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-slate-700 hover:text-slate-900 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-gold-400 text-xs font-bold uppercase tracking-widest mb-3">
              <Gift className="w-4 h-4" /> Exclusive B2B Export Offer
            </div>

            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 leading-tight">
              Wait! Download Our 2026 Master Fabric Swatch Book & Specification Sheet
            </h3>

            <p className="text-slate-700 text-sm mt-3 leading-relaxed">
              Before you leave, receive our digital high-resolution catalog featuring all 12 fabric categories, lab test certificates, and request a **Free Physical Swatch Kit** shipped to your office via DHL.
            </p>

            {swatchSubmitted ? (
              <div className="mt-6 bg-emerald-500/20 border border-emerald-500/50 rounded-2xl p-6 text-center animate-fadeIn">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-2" />
                <h4 className="text-lg font-bold text-slate-900">Catalog Dispatched!</h4>
                <p className="text-xs text-emerald-200 mt-1">
                  We have emailed the 2026 Master Swatch Book to **{swatchEmail}**. Our export manager will contact you shortly regarding physical sample delivery.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSwatchSubmit} className="mt-6 flex flex-col gap-3">
                <input
                  type="email"
                  required
                  placeholder="Enter corporate work email..."
                  value={swatchEmail}
                  onChange={(e) => setSwatchEmail(e.target.value)}
                  className="w-full bg-[#FAF8F5]/80 border border-gold-500/40 rounded-xl px-4 py-3.5 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:border-gold-400"
                />
                <button
                  type="submit"
                  className="w-full glass-button py-4 rounded-xl font-bold text-navy-950 text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg"
                >
                  <Download className="w-4 h-4" /> Download Swatch Book & Claim Free Kit
                </button>
              </form>
            )}

            <div className="mt-5 flex items-center justify-center gap-4 text-[11px] text-slate-600 border-t border-gold-500/20 pt-4">
              <span>✓ Instant PDF Delivery</span>
              <span>•</span>
              <span>✓ Zero Spam Guarantee</span>
              <span>•</span>
              <span>✓ ISO 9001 Labs</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
