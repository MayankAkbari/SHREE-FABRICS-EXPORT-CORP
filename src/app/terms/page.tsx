import React from 'react';
import { FileText } from 'lucide-react';

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 flex flex-col gap-8">
      <div className="glass-card rounded-3xl p-8 sm:p-12 border border-gold-500/40 text-center">
        <span className="text-gold-400 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 mb-2">
          <FileText className="w-4 h-4" /> B2B Export Terms
        </span>
        <h1 className="text-3xl font-serif font-bold text-slate-900">Terms & Conditions of Trade</h1>
        <p className="text-xs text-slate-600 mt-2">Shree Fabrics Export Corp Master Trade Agreement</p>
      </div>

      <div className="glass-card rounded-3xl p-8 sm:p-10 border border-gold-500/25 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-6">
        <section>
          <h2 className="text-lg font-serif font-bold text-slate-900 mb-2">1. Wholesale Minimum Order Quantity (MOQ)</h2>
          <p>
            Standard wholesale production requires a minimum order quantity of 3,000 linear meters per quality/shade. Trial LCL orders between 1,000 and 2,500 meters may be entertained subject to loom availability and a surcharge.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-serif font-bold text-slate-900 mb-2">2. Payment & Irrevocable Letter of Credit (LC)</h2>
          <p>
            Standard export settlement terms are 30% advance telegraphic transfer (T/T) upon Pro-Forma Invoice confirmation, with balance 70% payable against irrevocable, confirmed Letter of Credit (L/C) at sight or scanned original Bill of Lading copy.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-serif font-bold text-slate-900 mb-2">3. ASTM Quality Variance & Dispute Resolution</h2>
          <p>
            All fabric rolls are graded under the ASTM D5430 4-Point System. Claims regarding shade or tensile variance must be notified within 14 calendar days of container arrival at discharge port before any cutting or processing occurs.
          </p>
        </section>
      </div>
    </div>
  );
}
