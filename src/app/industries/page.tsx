import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Sparkles, ArrowRight, ShieldCheck, CheckCircle2, ShoppingBag, Home, Stethoscope, Briefcase, Car } from 'lucide-react';

export default function IndustriesPage() {
  const industries = [
    {
      id: 'apparel',
      title: 'Luxury Fashion & High-Street Apparel',
      icon: ShoppingBag,
      desc: 'We supply premium 60s x 60s compact poplins, silky cotton voiles, stretch twills, and reactive printed rayon to world-renowned fashion brands and Garment Export Houses across Milan, London, Paris, and New York.',
      popularFabrics: ['Egyptian Combed Cotton Poplin', 'Lyocell / Tencel Twill', 'Soft Mercerized Voile']
    },
    {
      id: 'home',
      title: 'Home Textiles, Furnishings & Bedding',
      icon: Home,
      desc: 'Our wide-loom airjets produce up to 120-inch wide sateen percale bed linens (up to 1,000 thread count), drapery jacquards, and textured upholstery fabrics engineered for high color fastness and zero pilling.',
      popularFabrics: ['120" Organic Cotton Percale', 'Heavy Canvas Upholstery', 'Slub Linen Drapery']
    },
    {
      id: 'workwear',
      title: 'Workwear, Defense & Corporate Uniforms',
      icon: Briefcase,
      desc: 'Specialized high-durability poly-cotton blends (65/35 and 50/50), 3/1 right-hand drills, and ripstop weaves treated with oil-repellent, flame-retardant (FR), and anti-static finishes.',
      popularFabrics: ['310 GSM 3/1 Heavy Drill', 'FR Treated Ripstop Cotton', 'Stain Resistant Gabardine']
    },
    {
      id: 'healthcare',
      title: 'Hospitality & Medical Healthcare Textiles',
      icon: Stethoscope,
      desc: 'High-density anti-microbial scrub cottons, surgical barrier gowns, and hotel institutional white sheeting engineered to withstand 85°C industrial laundry bleaching.',
      popularFabrics: ['Anti-Microbial Medical Twill', 'Bleach-Safe Hotel Sateen', 'Surgeon Scrub Duck Cloth']
    },
    {
      id: 'technical',
      title: 'Automotive & Industrial Technical Fabrics',
      icon: Car,
      desc: 'High-tenacity industrial cotton ducks, filter cloths, abrasive backing fabrics, and automotive seat liner canvas engineered for extreme tensile load and tear resistance.',
      popularFabrics: ['18 oz Heavy Industrial Duck', 'Precision Filtration Canvas', 'Automotive Backing Twill']
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-14">
      
      {/* HERO SECTION */}
      <div className="glass-card rounded-3xl p-8 sm:p-14 border border-gold-500/40 bg-gradient-to-r from-navy-900 via-[#FAF8F5] to-navy-900 text-center flex flex-col items-center gap-4">
        <span className="text-gold-400 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-gold-500" /> Tailored B2B Textile Applications
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-slate-900">
          Industries We Serve Globally
        </h1>
        <p className="text-slate-700 text-sm sm:text-base max-w-2xl leading-relaxed">
          From high-fashion runways in Paris to industrial safety workwear across Germany and the Middle East, our custom weave specifications power varied global supply chains.
        </p>
      </div>

      {/* INDUSTRIES LIST */}
      <div className="flex flex-col gap-8">
        {industries.map((ind, idx) => {
          const Icon = ind.icon;
          return (
            <div key={ind.id} className="glass-card rounded-3xl p-8 border border-gold-500/30 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 group hover:border-gold-400 transition-all">
              <div className="flex items-start gap-5 max-w-3xl">
                <div className="w-14 h-14 rounded-2xl bg-gold-500/20 border border-gold-500/40 flex items-center justify-center text-gold-400 shrink-0 group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7" />
                </div>
                <div>
                  <span className="text-xs font-mono font-bold text-gold-400 uppercase">SECTOR 0{idx+1}</span>
                  <h2 className="text-2xl font-serif font-bold text-slate-900 mt-1 group-hover:text-gold-300 transition-colors">{ind.title}</h2>
                  <p className="text-slate-700 text-sm mt-3 leading-relaxed">{ind.desc}</p>
                  
                  <div className="flex flex-wrap gap-2 mt-4">
                    {ind.popularFabrics.map((pf, i) => (
                      <span key={i} className="text-xs bg-[#FAF8F5] px-3 py-1 rounded-lg border border-gold-500/20 text-gold-300">
                        • {pf}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="shrink-0 w-full lg:w-auto flex lg:flex-col justify-end gap-3 pt-4 lg:pt-0 border-t lg:border-t-0 border-gold-500/20">
                <Link
                  href={`/quote?cat=${encodeURIComponent(ind.popularFabrics[0])}`}
                  className="glass-button px-6 py-3.5 rounded-xl font-bold text-navy-950 text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 shadow-xl"
                >
                  <span>Request Sector Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/fabrics"
                  className="px-6 py-3.5 rounded-xl border border-gold-500/40 hover:bg-gold-500/10 text-gold-400 text-xs font-bold uppercase tracking-wider text-center"
                >
                  Browse Swatches
                </Link>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
