'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { 
  Globe, ChevronDown, Menu, X, ArrowRight 
} from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { currency, setCurrency } = useApp();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 15) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Fabrics', href: '/fabrics', dropdown: true },
    { name: 'Process', href: '/process' },
    { name: 'Services', href: '/export-services' },
    { name: 'Industries', href: '/industries' },
    { name: 'Quality', href: '/quality' },
    { name: 'Reviews', href: '/reviews' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 transition-all duration-300 pointer-events-none">
      <div className={`transition-all duration-300 px-4 sm:px-6 lg:px-8 py-4 ${
        isScrolled ? 'py-2.5' : 'py-4 sm:py-5'
      }`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 pointer-events-auto">
          
          {/* LEFT SIDE: PROMINENT LARGE LOGO WITHOUT WHITE BOX */}
          <Link href="/" className="group shrink-0 relative z-10 flex items-center">
            <Image
              src="/logo.png"
              alt="Shree Fabrics Export Corp Official Logo"
              width={380}
              height={130}
              className="h-14 sm:h-16 md:h-20 lg:h-24 w-auto object-contain filter drop-shadow transition-transform group-hover:scale-[1.03]"
              priority
            />
          </Link>

          {/* RIGHT SIDE: CLEAN ROUNDED PILL NAVIGATION BAR WITHOUT REQUEST QUOTE BUTTON */}
          <div className="hidden xl:flex items-center bg-white/95 backdrop-blur-xl border border-slate-200/80 rounded-full px-5 py-2 shadow-2xl">
            <nav className="flex items-center gap-1.5 pr-3">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <div key={link.name} className="relative group">
                    <Link
                      href={link.href}
                      className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-all rounded-full flex items-center gap-1 ${
                        isActive 
                          ? 'bg-[#0F172A] text-white shadow-sm' 
                          : 'text-slate-700 hover:text-black hover:bg-slate-100'
                      }`}
                    >
                      {link.name}
                      {link.dropdown && <ChevronDown className="w-3.5 h-3.5 opacity-70 group-hover:rotate-180 transition-transform" />}
                    </Link>

                    {/* Fabrics Dropdown Menu */}
                    {link.dropdown && (
                      <div className="absolute top-full left-0 mt-3 w-64 bg-white/95 backdrop-blur-2xl border border-slate-200 rounded-2xl shadow-2xl p-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                        <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider px-3 py-1 border-b border-slate-100 mb-1">
                          Wholesale Categories
                        </div>
                        <Link href="/fabrics?cat=Cotton+Fabrics" className="block px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-navy-950 hover:bg-slate-100 rounded-lg transition-colors">Cotton & Egyptian Poplin</Link>
                        <Link href="/fabrics?cat=Linen+Fabrics" className="block px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-navy-950 hover:bg-slate-100 rounded-lg transition-colors">Belgian & Normandy Linen</Link>
                        <Link href="/fabrics?cat=Rayon+Fabrics" className="block px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-navy-950 hover:bg-slate-100 rounded-lg transition-colors">Eco-Luxe Lenzing Viscose</Link>
                        <Link href="/fabrics?cat=Denim+Fabrics" className="block px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-navy-950 hover:bg-slate-100 rounded-lg transition-colors">Heavyweight Raw Selvedge Denim</Link>
                        <Link href="/fabrics?cat=Industrial+Fabrics" className="block px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-navy-950 hover:bg-slate-100 rounded-lg transition-colors">Ballistic Industrial Cordura</Link>
                        <div className="border-t border-slate-100 mt-1 pt-1">
                          <Link href="/fabrics" className="block px-3 py-1.5 text-xs text-navy-900 font-bold hover:bg-slate-100 rounded-lg flex items-center justify-between">
                            View Complete Catalog <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Currency Selector inside Pill */}
            <div className="flex items-center gap-1 bg-slate-100 border border-slate-200/80 rounded-full px-3 py-1 text-xs text-slate-700 font-semibold">
              <Globe className="w-3.5 h-3.5 text-navy-900" />
              <select 
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="bg-transparent text-slate-800 focus:outline-none font-bold cursor-pointer"
              >
                <option value="USD ($)" className="bg-white">USD ($)</option>
                <option value="EUR (€)" className="bg-white">EUR (€)</option>
                <option value="GBP (£)" className="bg-white">GBP (£)</option>
                <option value="INR (₹)" className="bg-white">INR (₹)</option>
              </select>
            </div>
          </div>

          {/* MOBILE / TABLET PILL MENU (< xl) WITHOUT REQUEST QUOTE BUTTON */}
          <div className="xl:hidden flex items-center gap-2 bg-white/95 backdrop-blur-xl border border-slate-200 rounded-full px-3.5 py-1.5 shadow-2xl">
            <div className="flex items-center gap-1 bg-slate-100 rounded-full px-2.5 py-1 text-xs font-semibold text-slate-700">
              <Globe className="w-3.5 h-3.5 text-navy-900" />
              <select 
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="bg-transparent text-slate-800 focus:outline-none font-bold cursor-pointer"
              >
                <option value="USD ($)">USD</option>
                <option value="EUR (€)">EUR</option>
                <option value="GBP (£)">GBP</option>
                <option value="INR (₹)">INR</option>
              </select>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 rounded-full text-slate-800 hover:bg-slate-100 transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* MOBILE MENU MODAL */}
      {mobileMenuOpen && (
        <div className="xl:hidden fixed inset-x-4 top-[85px] bg-[#FAF8F5]/95 backdrop-blur-2xl z-50 rounded-3xl p-6 border border-gold-500/30 shadow-2xl animate-fadeIn pointer-events-auto max-h-[80vh] overflow-y-auto">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-2xl text-sm font-semibold flex items-center justify-between transition-all ${
                  pathname === link.href
                    ? 'bg-[#0F172A] text-white border border-slate-700'
                    : 'text-slate-800 hover:bg-white/5'
                }`}
              >
                <span>{link.name}</span>
                <ArrowRight className="w-4 h-4 opacity-50" />
              </Link>
            ))}
            <div className="pt-4 border-t border-gold-500/20 mt-2">
              <Link
                href="/quote"
                onClick={() => setMobileMenuOpen(false)}
                className="glass-button w-full py-3.5 px-4 rounded-2xl text-center font-bold text-navy-950 text-xs uppercase tracking-wider block shadow-xl"
              >
                Request Custom Wholesale Quote
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
