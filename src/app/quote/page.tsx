'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { FABRIC_CATEGORIES } from '@/data/mockData';
import confetti from 'canvas-confetti';
import { 
  Calculator, CheckCircle2, ArrowRight, ArrowLeft, ShieldCheck, 
  Sparkles, Globe, Truck, Package, FileText, Send, Building2 
} from 'lucide-react';

function QuoteContent() {
  const searchParams = useSearchParams();
  const preSelectedCat = searchParams.get('cat') || 'Cotton Fabrics';
  const preSelectedFabric = searchParams.get('fabric') || '';
  const { addQuoteRequest } = useApp();

  const [step, setStep] = useState<number>(1);
  const [formData, setFormData] = useState({
    fabricCategory: preSelectedCat,
    specificFabric: preSelectedFabric,
    estimatedVolume: '3,000 Meters',
    targetGSM: '130 GSM',
    targetWidth: '58" / 147 cm',
    incoterm: 'FOB (Free On Board)',
    destinationPort: 'Southampton Port, UK',
    name: '',
    company: '',
    email: '',
    phone: '',
    country: 'United Kingdom',
    notes: ''
  });

  const [submitted, setSubmitted] = useState<boolean>(false);
  const [generatedQuoteId, setGeneratedQuoteId] = useState<string>('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(step + 1);
  };

  const handlePrev = () => {
    setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const qId = `QT-2026-${Math.floor(100 + Math.random() * 900)}`;
    setGeneratedQuoteId(qId);

    addQuoteRequest({
      name: formData.name || 'International Corporate Buyer',
      company: formData.company || 'Apparel Brands Ltd',
      email: formData.email,
      phone: formData.phone,
      country: formData.country,
      fabricCategory: `${formData.fabricCategory} (${formData.specificFabric || 'Custom Weave'})`,
      estimatedVolume: formData.estimatedVolume,
      targetGSM: formData.targetGSM,
      targetWidth: formData.targetWidth,
      destinationPort: `${formData.destinationPort} [${formData.incoterm}]`,
      notes: formData.notes || 'Submitted via 3-Step Interactive Quote Builder'
    });

    setSubmitted(true);
    try {
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err) {}
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 flex flex-col gap-8">
      
      {/* HEADER */}
      <div className="text-center flex flex-col gap-2">
        <span className="text-xs font-bold uppercase tracking-widest text-gold-400 flex items-center justify-center gap-1.5">
          <Sparkles className="w-4 h-4" /> Interactive B2B Quotation Engine
        </span>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900">
          Request Instant Wholesale Quote
        </h1>
        <p className="text-slate-700 text-sm max-w-xl mx-auto">
          Complete the 3-step specification questionnaire below. Our export desk will compute vessel freight and mill dispatch schedules within 4 hours.
        </p>
      </div>

      {!submitted ? (
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-gold-500/40 shadow-2xl bg-gradient-to-b from-navy-900 via-[#FAF8F5] to-navy-950">
          
          {/* Progress Indicator */}
          <div className="flex items-center justify-between mb-8 pb-6 border-b border-gold-500/20">
            {[
              { num: 1, label: '1. Fabric Selection' },
              { num: 2, label: '2. Volume & Specs' },
              { num: 3, label: '3. Logistics & Contact' }
            ].map(st => (
              <div key={st.num} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                  step === st.num 
                    ? 'bg-gold-500 text-navy-950 shadow-lg scale-110' 
                    : step > st.num 
                      ? 'bg-emerald-500 text-slate-900' 
                      : 'bg-navy-800 text-slate-600'
                }`}>
                  {step > st.num ? '✓' : st.num}
                </div>
                <span className={`text-xs font-semibold hidden sm:inline ${step === st.num ? 'text-gold-400' : 'text-slate-600'}`}>
                  {st.label}
                </span>
              </div>
            ))}
          </div>

          {/* STEP 1: FABRIC SELECTION */}
          {step === 1 && (
            <form onSubmit={handleNext} className="flex flex-col gap-6 animate-fadeIn">
              <h3 className="text-xl font-serif font-bold text-slate-900">Step 1: Choose Fabric Category & Weave</h3>
              
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">Primary Wholesale Category *</label>
                <select
                  name="fabricCategory"
                  value={formData.fabricCategory}
                  onChange={handleChange}
                  className="w-full bg-[#FAF8F5] border border-gold-500/40 rounded-xl p-3.5 text-sm text-gold-300 focus:outline-none focus:border-gold-400 font-semibold"
                >
                  {FABRIC_CATEGORIES.filter(c => c !== 'All Categories').map(cat => (
                    <option key={cat} value={cat} className="bg-[#FAF8F5]">{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">Specific Fabric Quality or Composition (Optional)</label>
                <input
                  type="text"
                  name="specificFabric"
                  value={formData.specificFabric}
                  onChange={handleChange}
                  placeholder="e.g. 100% Egyptian Combed Poplin, 60s x 60s compact weave..."
                  className="w-full bg-[#FAF8F5] border border-gold-500/30 rounded-xl p-3.5 text-sm text-slate-900 placeholder:text-slate-500"
                />
              </div>

              <div className="pt-4 flex justify-end">
                <button type="submit" className="glass-button px-8 py-4 rounded-xl font-bold text-navy-950 text-sm flex items-center gap-2">
                  <span>Continue to Specifications</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 2: VOLUME & SPECS */}
          {step === 2 && (
            <form onSubmit={handleNext} className="flex flex-col gap-6 animate-fadeIn">
              <h3 className="text-xl font-serif font-bold text-slate-900">Step 2: Specify Volume & Loom Parameters</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">Estimated Quantity (Meters / Kg) *</label>
                  <select
                    name="estimatedVolume"
                    value={formData.estimatedVolume}
                    onChange={handleChange}
                    className="w-full bg-[#FAF8F5] border border-gold-500/40 rounded-xl p-3.5 text-sm text-slate-900 focus:outline-none"
                  >
                    <option value="1,000 - 2,500 Meters (LCL Trial)">1,000 - 2,500 Meters (LCL Trial)</option>
                    <option value="3,000 - 5,000 Meters">3,000 - 5,000 Meters</option>
                    <option value="10,000 - 25,000 Meters (20ft Container)">10,000 - 25,000 Meters (20ft Container)</option>
                    <option value="50,000+ Meters (40ft HQ Container)">50,000+ Meters (40ft HQ Container)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">Target Fabric Weight (GSM) *</label>
                  <input
                    type="text"
                    name="targetGSM"
                    required
                    value={formData.targetGSM}
                    onChange={handleChange}
                    placeholder="e.g. 130 GSM or 240 GSM"
                    className="w-full bg-[#FAF8F5] border border-gold-500/30 rounded-xl p-3.5 text-sm text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">Required Loom Width *</label>
                  <select
                    name="targetWidth"
                    value={formData.targetWidth}
                    onChange={handleChange}
                    className="w-full bg-[#FAF8F5] border border-gold-500/40 rounded-xl p-3.5 text-sm text-slate-900 focus:outline-none"
                  >
                    <option value="44&quot; / 112 cm">44&quot; / 112 cm Standard</option>
                    <option value="58&quot; / 147 cm Standard Apparel">58&quot; / 147 cm Standard Apparel</option>
                    <option value="60&quot; / 152 cm Wide Loom">60&quot; / 152 cm Wide Loom</option>
                    <option value="110&quot; - 120&quot; Super Wide Home Textile">110&quot; - 120&quot; Super Wide Home Textile</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">Preferred Shipping Terms (INCOTERMS) *</label>
                  <select
                    name="incoterm"
                    value={formData.incoterm}
                    onChange={handleChange}
                    className="w-full bg-[#FAF8F5] border border-gold-500/40 rounded-xl p-3.5 text-sm text-slate-900 focus:outline-none"
                  >
                    <option value="FOB (Free On Board India Port)">FOB (Free On Board India Port)</option>
                    <option value="CIF (Cost, Insurance & Freight)">CIF (Cost, Insurance & Freight)</option>
                    <option value="DDP (Delivered Duty Paid Door Delivery)">DDP (Delivered Duty Paid Door Delivery)</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="px-6 py-3.5 rounded-xl border border-slate-300 hover:border-slate-500 text-xs font-semibold text-slate-700 flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                <button type="submit" className="glass-button px-8 py-4 rounded-xl font-bold text-navy-950 text-sm flex items-center gap-2">
                  <span>Continue to Contact Info</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: CONTACT & SUBMISSION */}
          {step === 3 && (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6 animate-fadeIn">
              <h3 className="text-xl font-serif font-bold text-slate-900">Step 3: Buyer & Destination Details</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">Full Corporate Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Arthur Pendelton"
                    className="w-full bg-[#FAF8F5] border border-gold-500/30 rounded-xl p-3.5 text-sm text-slate-900"
                  >
                  </input>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">Company / Fashion Brand Name *</label>
                  <input
                    type="text"
                    name="company"
                    required
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="e.g. Savile Row Bespoke Group"
                    className="w-full bg-[#FAF8F5] border border-gold-500/30 rounded-xl p-3.5 text-sm text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">Corporate Work Email *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="procurement@brand.com"
                    className="w-full bg-[#FAF8F5] border border-gold-500/30 rounded-xl p-3.5 text-sm text-slate-900"
                  >
                  </input>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">Direct Phone / WhatsApp *</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+44 20 7946 0921"
                    className="w-full bg-[#FAF8F5] border border-gold-500/30 rounded-xl p-3.5 text-sm text-slate-900"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">Target Destination Port / City *</label>
                  <input
                    type="text"
                    name="destinationPort"
                    required
                    value={formData.destinationPort}
                    onChange={handleChange}
                    placeholder="e.g. Southampton Port, UK or Hamburg Port, Germany"
                    className="w-full bg-[#FAF8F5] border border-gold-500/30 rounded-xl p-3.5 text-sm text-slate-900"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">Additional Dyeing / Finish Requirements (Optional)</label>
                  <textarea
                    name="notes"
                    rows={3}
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder="Specify Pantone shades, water-repellent finish, or REACH lab compliance..."
                    className="w-full bg-[#FAF8F5] border border-gold-500/30 rounded-xl p-3.5 text-sm text-slate-900"
                  />
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between border-t border-gold-500/20">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="px-6 py-3.5 rounded-xl border border-slate-300 hover:border-slate-500 text-xs font-semibold text-slate-700 flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                <button type="submit" className="glass-button px-10 py-4.5 rounded-xl font-extrabold text-navy-950 text-base uppercase tracking-wider flex items-center gap-2 shadow-2xl">
                  <Send className="w-5 h-5" /> Submit For Instant Calculation
                </button>
              </div>
            </form>
          )}

        </div>
      ) : (
        /* SUBMISSION CONFIRMATION / PRO FORMA PREVIEW */
        <div className="glass-card rounded-3xl p-8 sm:p-14 border-2 border-gold-400 shadow-2xl text-center flex flex-col items-center gap-6 animate-fadeIn bg-gradient-to-b from-navy-900 to-navy-950">
          <div className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center text-emerald-400 shadow-xl">
            <CheckCircle2 className="w-12 h-12" />
          </div>

          <span className="text-xs font-mono font-bold uppercase tracking-widest bg-gold-500/20 text-gold-400 px-4 py-1.5 rounded-full border border-gold-500/40">
            Quotation Logged • ID: {generatedQuoteId}
          </span>

          <h2 className="text-2xl sm:text-4xl font-serif font-bold text-slate-900">
            Thank You, {formData.name || 'Valued Buyer'}!
          </h2>

          <p className="text-slate-700 text-sm max-w-lg leading-relaxed">
            Your bulk inquiry for <span className="text-gold-400 font-semibold">{formData.fabricCategory}</span> ({formData.estimatedVolume}) has been dispatched to our Chief Export Merchandiser.
          </p>

          <div className="w-full max-w-lg bg-[#FAF8F5]/90 border border-gold-500/30 rounded-2xl p-5 text-left text-xs space-y-2.5">
            <div className="flex justify-between border-b border-gold-500/20 pb-2">
              <span className="text-slate-600">Target Loom Width & GSM:</span>
              <span className="font-bold text-slate-900">{formData.targetWidth} • {formData.targetGSM}</span>
            </div>
            <div className="flex justify-between border-b border-gold-500/20 pb-2">
              <span className="text-slate-600">Logistics Term:</span>
              <span className="font-bold text-gold-400">{formData.incoterm}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Destination Port:</span>
              <span className="font-bold text-slate-900">{formData.destinationPort}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
            <Link
              href="/fabrics"
              className="glass-button px-6 py-3.5 rounded-xl font-bold text-navy-950 text-xs uppercase tracking-wider flex items-center gap-2"
            >
              Browse More Swatches &rarr;
            </Link>
          </div>
        </div>
      )}

    </div>
  );
}

export default function RequestQuotePage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-24 text-center text-slate-900 font-serif text-xl">Loading Quote Engine...</div>}>
      <QuoteContent />
    </Suspense>
  );
}
