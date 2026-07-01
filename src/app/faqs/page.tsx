'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { HelpCircle, ChevronDown, ChevronUp, Sparkles, MessageSquare } from 'lucide-react';

export default function FaqsPage() {
  const { faqs } = useApp();
  const [selectedCat, setSelectedCat] = useState<string>('All');
  const [openId, setOpenId] = useState<string | null>(null);

  const categories = ['All', 'Ordering & MOQ', 'Quality & ASTM Standards', 'Logistics & Shipping', 'Sustainability & ZLD'];

  const filtered = selectedCat === 'All' ? faqs : faqs.filter(f => f.category === selectedCat);

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 flex flex-col gap-12">
      
      {/* HEADER */}
      <div className="glass-card rounded-3xl p-8 sm:p-14 border border-gold-500/40 bg-gradient-to-r from-navy-900 via-[#FAF8F5] to-navy-900 text-center flex flex-col items-center gap-3">
        <span className="text-gold-400 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-gold-500" /> Export Knowledge Center
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-slate-900">
          Frequently Asked Questions
        </h1>
        <p className="text-slate-700 text-sm max-w-xl">
          Everything you need to know regarding minimum order quantities, INCOTERMS freight forwarding, ASTM inspection points, and sample hanger dispatches.
        </p>
      </div>

      {/* FILTER TABS */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCat(cat)}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
              selectedCat === cat
                ? 'bg-gold-500 text-navy-950 shadow-lg scale-105'
                : 'glass-card border-gold-500/20 text-slate-700 hover:text-slate-900'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* ACCORDION LIST */}
      <div className="flex flex-col gap-4">
        {filtered.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className={`glass-card rounded-2xl border transition-all ${
                isOpen ? 'border-gold-400 bg-[#FFFFFF]/80 shadow-xl' : 'border-gold-500/25'
              }`}
            >
              <button
                onClick={() => toggleAccordion(faq.id)}
                className="w-full p-6 text-left flex items-center justify-between gap-4"
              >
                <div>
                  <span className="text-[10px] font-mono font-bold text-gold-400 uppercase tracking-wider">{faq.category}</span>
                  <h3 className="text-base sm:text-lg font-serif font-bold text-slate-900 mt-1">{faq.question}</h3>
                </div>
                <div className="w-8 h-8 rounded-full bg-[#FAF8F5] flex items-center justify-center text-gold-400 shrink-0 border border-gold-500/30">
                  {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </div>
              </button>

              {isOpen && (
                <div className="px-6 pb-6 pt-2 border-t border-gold-500/15 text-xs sm:text-sm text-slate-700 leading-relaxed animate-fadeIn">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* STILL HAVE QUESTIONS BOX */}
      <div className="glass-card rounded-2xl p-8 border border-gold-500/30 text-center flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-left">
          <h3 className="text-lg font-serif font-bold text-slate-900">Have a Specific Technical Inquiry?</h3>
          <p className="text-xs text-slate-700">Speak directly with our Chief Export Merchandiser via WhatsApp or Email.</p>
        </div>
        <Link href="/contact" className="glass-button px-8 py-3.5 rounded-xl font-bold text-navy-950 text-xs uppercase shrink-0">
          Contact Export Desk
        </Link>
      </div>

    </div>
  );
}
