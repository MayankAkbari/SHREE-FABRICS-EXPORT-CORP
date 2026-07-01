import React from 'react';
import Link from 'next/link';
import { Globe, Truck, Anchor, FileText, ShieldCheck, CheckCircle2, Sparkles, Box, ArrowRight } from 'lucide-react';

export default function ExportServicesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-14">
      
      {/* HERO SECTION */}
      <div className="glass-card rounded-3xl p-8 sm:p-14 border border-gold-500/40 bg-gradient-to-r from-navy-900 via-[#FAF8F5] to-navy-900 text-center flex flex-col items-center gap-4">
        <span className="text-gold-400 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
          <Globe className="w-4 h-4 text-gold-500" /> Seamless Maritime Export Solutions
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-slate-900 max-w-3xl">
          International Trade & Freight Forwarding Services
        </h1>
        <p className="text-slate-700 text-sm sm:text-base max-w-2xl leading-relaxed">
          From customs clearing at Nhava Sheva port to door-to-door container delivery in New York, Hamburg, or Dubai, our specialized logistics desk manages 100% of your cross-border compliance.
        </p>
        <Link href="/quote" className="glass-button px-8 py-3.5 rounded-xl font-bold text-navy-950 text-xs uppercase mt-2 shadow-xl">
          Inquire Shipping Rates & INCOTERMS
        </Link>
      </div>

      {/* INCOTERMS BREAKDOWN */}
      <div className="flex flex-col gap-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-gold-400">Flexible Shipping Contracts</span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mt-1">Supported INCOTERMS 2020</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card p-6 rounded-2xl border border-gold-500/30 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-gold-500/20 border border-gold-500/40 flex items-center justify-center text-gold-400 mb-4">
                <Anchor className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-serif font-bold text-slate-900">FOB (Free On Board)</h3>
              <p className="text-xs text-slate-700 mt-2 leading-relaxed">
                We manufacture, inspect, export-pack, clear customs, and load containerized rolls directly onto the vessel at Indian ports (Nhava Sheva / Mundra). Buyer handles ocean freight.
              </p>
            </div>
            <div className="mt-6 pt-3 border-t border-gold-500/20 text-[11px] font-bold text-gold-400">
              Ideal for large fashion conglomerates with existing shipping contracts.
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-gold-400 shadow-xl bg-[#FFFFFF]/60 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-gold-500 flex items-center justify-center text-navy-950 mb-4 font-bold">
                <Globe className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-bold bg-gold-500 text-navy-950 px-2 py-0.5 rounded uppercase mb-1 inline-block">Most Popular</span>
              <h3 className="text-lg font-serif font-bold text-slate-900">CIF (Cost, Insurance & Freight)</h3>
              <p className="text-xs text-slate-700 mt-2 leading-relaxed">
                We handle complete manufacturing, marine insurance cover (110% CIF value), and ocean freight all the way to your named discharge port worldwide.
              </p>
            </div>
            <div className="mt-6 pt-3 border-t border-gold-500/20 text-[11px] font-bold text-emerald-400">
              Complete risk-free maritime transit to over 65 countries.
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-gold-500/30 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-gold-500/20 border border-gold-500/40 flex items-center justify-center text-gold-400 mb-4">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-serif font-bold text-slate-900">DDP (Delivered Duty Paid)</h3>
              <p className="text-xs text-slate-700 mt-2 leading-relaxed">
                Ultimate turn-key convenience. We pay import tariffs, handle local port clearance in destination country, and transport fabric rolls by truck directly to your warehouse.
              </p>
            </div>
            <div className="mt-6 pt-3 border-t border-gold-500/20 text-[11px] font-bold text-gold-400">
              Available for select EU, UK, US, and UAE locations.
            </div>
          </div>
        </div>
      </div>

      {/* EXPORT DOCUMENTATION MATRIX */}
      <div className="glass-card rounded-3xl p-8 sm:p-12 border border-gold-500/30">
        <h2 className="text-2xl font-serif font-bold text-slate-900 mb-2">Comprehensive Customs & Export Documentation Matrix</h2>
        <p className="text-xs text-slate-700 mb-6">Every shipment is dispatched with complete statutory documentation to ensure zero customs delays at destination ports.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
          {[
            { doc: 'Commercial Invoice & Detailed Packing List', note: 'Itemized roll lengths, net/gross weights, and HS codes' },
            { doc: 'Negotiable Bill of Lading (Original BL)', note: 'Released via courier or Telex Electronic Release' },
            { doc: 'Certificate of Origin (Form A / Form NP)', note: 'Issued by Chamber of Commerce for customs tariff reduction' },
            { doc: 'ASTM 4-Point Inspection & Lab Report', note: 'Covers tensile strength, GSM verification, and shrinkage' },
            { doc: 'Fumigation Certificate (ISPM-15)', note: 'Mandatory for wooden pallets entering EU and USA' },
            { doc: 'OEKO-TEX 100 / GOTS Compliance Certificate', note: 'Certifying absence of harmful azo dyes and formaldehydes' },
          ].map((item, i) => (
            <div key={i} className="bg-[#FAF8F5] p-4 rounded-xl border border-gold-500/20 flex flex-col gap-1">
              <div className="font-bold text-slate-900 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{item.doc}</span>
              </div>
              <div className="text-[11px] text-slate-600 pl-5">{item.note}</div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
