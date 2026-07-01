'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Send, Phone, Mail, MapPin, Globe, ShieldCheck, Award, 
  MessageSquare, Heart, Share2 
} from 'lucide-react';

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setNewsletterEmail('');
    }
  };

  return (
    <footer className="relative bg-[#FAF8F5] text-slate-700 pt-20 pb-12 border-t border-gold-500/25 overflow-hidden">
      {/* Glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-navy-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* TOP CTA ROW */}
        <div className="glass-card rounded-3xl p-8 sm:p-12 mb-16 border border-gold-500/30 flex flex-col lg:flex-row items-center justify-between gap-8 bg-gradient-to-r from-navy-900/80 via-navy-950/90 to-navy-900/80">
          <div className="max-w-2xl text-center lg:text-left">
            <span className="text-gold-400 font-semibold text-xs sm:text-sm tracking-widest uppercase flex items-center justify-center lg:justify-start gap-2 mb-2">
              <Award className="w-4 h-4 text-gold-500" /> International Trade Guarantee
            </span>
            <h3 className="text-2xl sm:text-3xl sm:text-4xl font-serif font-bold text-slate-900 leading-tight">
              Ready to Upgrade Your Global Fabric Supply Chain?
            </h3>
            <p className="text-slate-700 text-sm sm:text-base mt-2">
              Partner with Shree Fabrics Export Corp for zero-defect wholesale textiles, FOB/CIF door delivery, and dedicated export merchandising support.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <Link
              href="/quote"
              className="glass-button px-8 py-4 rounded-full font-bold text-navy-950 text-center uppercase tracking-wider text-sm shadow-xl hover:scale-105 transition-transform"
            >
              Request Custom Quote
            </Link>
            <Link
              href="/fabrics"
              className="px-8 py-4 rounded-full font-bold text-gold-400 border border-gold-500/50 hover:bg-gold-500/10 text-center uppercase tracking-wider text-sm transition-colors"
            >
              Explore Swatches
            </Link>
          </div>
        </div>

        {/* MAIN FOOTER GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-gold-500/20">
          
          {/* COL 1: BRAND INFO */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-gold-500/20 to-navy-900/80 p-1.5 border border-gold-500/40">
                <Image src="/logo.png" alt="Shree Fabrics Export Corp Logo" width={80} height={80} className="w-full h-full object-contain" />
              </div>
              <div>
                <span className="font-serif text-xl font-bold tracking-wider text-slate-900">SHREE FABRICS</span>
                <span className="block text-[10px] tracking-[0.25em] text-gold-400 font-semibold uppercase">EXPORT CORP</span>
              </div>
            </Link>

            <p className="text-sm text-slate-700 leading-relaxed max-w-sm">
              World-class B2B textile manufacturer and global fabric exporter. Delivering high-density cotton, linen, rayon, selvedge denim, and technical industrial fabrics to fashion brands across 65+ nations.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-[#FFFFFF] border border-gold-500/30 flex items-center justify-center text-gold-400 hover:bg-gold-500/20 transition-colors" aria-label="LinkedIn"><Share2 className="w-4 h-4" /></a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-[#FFFFFF] border border-gold-500/30 flex items-center justify-center text-gold-400 hover:bg-gold-500/20 transition-colors" aria-label="Instagram"><Globe className="w-4 h-4" /></a>
              <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-[#FFFFFF] border border-gold-500/30 flex items-center justify-center text-gold-400 hover:bg-gold-500/20 transition-colors" aria-label="WhatsApp"><MessageSquare className="w-4 h-4" /></a>
              <a href="mailto:export@shreefabrics.com" className="w-9 h-9 rounded-full bg-[#FFFFFF] border border-gold-500/30 flex items-center justify-center text-gold-400 hover:bg-gold-500/20 transition-colors" aria-label="Email"><Mail className="w-4 h-4" /></a>
            </div>
          </div>

          {/* COL 2: CORE PAGES */}
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-gold-400 border-b border-gold-500/20 pb-2">Company & Export</h4>
            <Link href="/about" className="text-sm text-slate-700 hover:text-gold-400 transition-colors">About Shree Fabrics</Link>
            <Link href="/process" className="text-sm text-slate-700 hover:text-gold-400 transition-colors">Manufacturing Process</Link>
            <Link href="/export-services" className="text-sm text-slate-700 hover:text-gold-400 transition-colors">Global Export Logistics</Link>
            <Link href="/industries" className="text-sm text-slate-700 hover:text-gold-400 transition-colors">Industries We Serve</Link>
            <Link href="/infrastructure" className="text-sm text-slate-700 hover:text-gold-400 transition-colors">Infrastructure Showcase</Link>
            <Link href="/certifications" className="text-sm text-slate-700 hover:text-gold-400 transition-colors">Export Certifications</Link>
            <Link href="/careers" className="text-sm text-slate-700 hover:text-gold-400 transition-colors">Careers & Culture</Link>
          </div>

          {/* COL 3: FABRICS & RESOURCES */}
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-gold-400 border-b border-gold-500/20 pb-2">Fabric Categories</h4>
            <Link href="/fabrics?cat=Cotton+Fabrics" className="text-sm text-slate-700 hover:text-gold-400 transition-colors">Egyptian Cotton Poplin</Link>
            <Link href="/fabrics?cat=Linen+Fabrics" className="text-sm text-slate-700 hover:text-gold-400 transition-colors">Belgian & Normandy Linen</Link>
            <Link href="/fabrics?cat=Rayon+Fabrics" className="text-sm text-slate-700 hover:text-gold-400 transition-colors">Lenzing Viscose Rayon</Link>
            <Link href="/fabrics?cat=Denim+Fabrics" className="text-sm text-slate-700 hover:text-gold-400 transition-colors">14.5oz Raw Selvedge Denim</Link>
            <Link href="/fabrics?cat=Industrial+Fabrics" className="text-sm text-slate-700 hover:text-gold-400 transition-colors">Ballistic Industrial Cordura</Link>
            <Link href="/gallery" className="text-sm text-slate-700 hover:text-gold-400 transition-colors">Weaving Gallery</Link>
            <Link href="/reviews" className="text-sm text-slate-700 hover:text-gold-400 transition-colors">Client Reviews & Ratings</Link>
          </div>

          {/* COL 4: CONTACT & NEWSLETTER */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-gold-400 border-b border-gold-500/20 pb-2">Global Headquarters</h4>
            
            <div className="flex items-start gap-2.5 text-xs text-slate-700">
              <MapPin className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
              <span>Plot 402, Ring Road Textile Export Zone, Surat, Gujarat 395002, India</span>
            </div>

            <div className="flex items-center gap-2.5 text-xs text-slate-700">
              <Phone className="w-4 h-4 text-gold-500 shrink-0" />
              <span>+91 (261) 289-4500 (24/7 Desk)</span>
            </div>

            <div className="flex items-center gap-2.5 text-xs text-slate-700">
              <Mail className="w-4 h-4 text-gold-500 shrink-0" />
              <span>export@shreefabricsexport.com</span>
            </div>

            {/* Newsletter Subscription */}
            <div className="pt-2">
              <span className="text-xs font-semibold text-gold-400 uppercase block mb-1.5">Trade Intelligence Newsletter</span>
              {subscribed ? (
                <div className="text-xs bg-emerald-500/20 border border-emerald-500/50 text-emerald-300 p-2 rounded-lg">
                  ✓ Subscribed to Monthly Export Market Briefs.
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                  <input
                    type="email"
                    required
                    placeholder="Enter corporate email..."
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="bg-[#FFFFFF]/80 border border-gold-500/30 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-gold-400 placeholder:text-slate-500"
                  />
                  <button
                    type="submit"
                    className="bg-gold-500/20 border border-gold-500/50 hover:bg-gold-500/30 text-gold-300 text-xs font-semibold py-2 rounded-xl transition-all flex items-center justify-center gap-1.5"
                  >
                    <span>Subscribe</span>
                    <Send className="w-3 h-3" />
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

        {/* BOTTOM LEGAL & SITEMAP ROW */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
          <div>
            © {new Date().getFullYear()} **SHREE FABRICS EXPORT CORP**. All Rights Reserved. ISO 9001:2015 Registered Exporter.
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy" className="hover:text-gold-400 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-gold-400 transition-colors">Terms & Conditions</Link>
            <Link href="/shipping" className="hover:text-gold-400 transition-colors">Shipping & Export Policy</Link>
            <Link href="/faqs" className="hover:text-gold-400 transition-colors">FAQs</Link>
            <Link href="/sitemap" className="hover:text-gold-400 transition-colors">Sitemap</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
