import React from 'react';
import { ShieldCheck } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 flex flex-col gap-8">
      <div className="glass-card rounded-3xl p-8 sm:p-12 border border-gold-500/40 text-center">
        <span className="text-gold-400 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 mb-2">
          <ShieldCheck className="w-4 h-4" /> Global Data Compliance
        </span>
        <h1 className="text-3xl font-serif font-bold text-slate-900">Privacy Policy & GDPR Compliance</h1>
        <p className="text-xs text-slate-600 mt-2">Effective Date: January 1, 2026</p>
      </div>

      <div className="glass-card rounded-3xl p-8 sm:p-10 border border-gold-500/25 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-6">
        <section>
          <h2 className="text-lg font-serif font-bold text-slate-900 mb-2">1. Information Collection & Use</h2>
          <p>
            Shree Fabrics Export Corp collects corporate contact details (names, work emails, corporate phone numbers, and destination shipping addresses) strictly for processing B2B sample hanger dispatches, bulk quotation computations, and customs clearing documentation.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-serif font-bold text-slate-900 mb-2">2. GDPR & International Data Protection</h2>
          <p>
            We adhere strictly to the European Union General Data Protection Regulation (GDPR). We do not sell, lease, or share client corporate data with third-party marketing networks. Data is shared exclusively with accredited maritime shipping lines (DHL, Maersk, MSC) for sample and container freight logistics.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-serif font-bold text-slate-900 mb-2">3. Security Protocols</h2>
          <p>
            All website interactions and client quotations are encrypted via 256-bit SSL protocols. Server records are stored in ISO 27001 certified cloud environments.
          </p>
        </section>
      </div>
    </div>
  );
}
