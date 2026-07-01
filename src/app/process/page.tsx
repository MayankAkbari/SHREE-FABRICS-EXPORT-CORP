'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Layers, ShieldCheck, Sparkles, CheckCircle2, ArrowRight, Cog, Droplets, Eye, Package } from 'lucide-react';

export default function ProcessPage() {
  const [activeStage, setActiveStage] = useState<number>(1);

  const stages = [
    {
      num: 1,
      title: 'Fiber Selection & Spinning',
      icon: Layers,
      desc: 'We procure strictly hand-picked Shankar-6, Supima, and organic long-staple cotton bales. Yarn is spun on ring spinning frames equipped with compact precision attachments to minimize hairiness and maximize tensile resilience.',
      specs: ['Staple Length: 29mm - 36mm', 'Yarn Counts: Ne 20s to Ne 120s Compact', 'Uster Combed Quality Standards']
    },
    {
      num: 2,
      title: 'Warp Preparation & High-Speed Sizing',
      icon: Cog,
      desc: 'Yarn packages undergo direct warping on Benninger sizing ranges. Eco-friendly acrylic starch mixtures coat each thread uniformly to sustain high weaving friction without abrasive filament breakage.',
      specs: ['Electronic Tension Control', 'Zero-breakage Beam Winding', 'Biodegradable Sizing Agents']
    },
    {
      num: 3,
      title: 'Airjet & Rapier Precision Weaving',
      icon: Sparkles,
      desc: 'Our weaving shed operates 500+ high-speed Toyota Airjet and Picanol Rapier looms running at up to 1,000 RPM. Electronic jacquard and dobby shedding enable flawless plain, twill, satin, and dobby structures.',
      specs: ['Loom Widths up to 140 inches', 'Automatic Weft Breakage Sensors', 'Zero Selvedge Puckering Guarantee']
    },
    {
      num: 4,
      title: 'Eco-Reactive Dyeing & Rotary Printing',
      icon: Droplets,
      desc: 'Fabrics enter continuous bleaching and pad-dry-pad-steam (PDPS) dyeing ranges using European GOTS-certified reactive dyestuffs. Color matching is driven by computerized spectrophotometers.',
      specs: ['Delta E < 0.8 Color Consistency', 'Zero Liquid Discharge (ZLD) Effluent Plant', 'Mercerization & Sanforizing Finish']
    },
    {
      num: 5,
      title: '4-Point ASTM Quality Inspection',
      icon: Eye,
      desc: 'Every single meter passes over electronic inspection tables under 1,000 Lux illumination. Automated optical cameras and master quality engineers log flaws according to the international ASTM D5430 4-Point System.',
      specs: ['Strictly < 15 Penalty Points per 100 yds', 'Tensile & Tear Resistance Lab Test', 'Shrinkage & Color Fastness Wash Test']
    },
    {
      num: 6,
      title: 'Export Packaging & Container Stuffing',
      icon: Package,
      desc: 'Inspected rolls are wound on heavy-duty paper cores, double-wrapped in 300-gauge virgin polythene and HDPE woven sacks. Rolls are barcoded and stuffed directly into sanitized marine shipping containers.',
      specs: ['Barcoded Roll Yardage Traceability', 'Desiccant Bags Inside Bale Rolls', 'ISPM-15 Certified Wooden Pallets']
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-12">
      
      {/* HEADER */}
      <div className="text-center flex flex-col gap-2 max-w-3xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-gold-400 flex items-center justify-center gap-1.5">
          <Sparkles className="w-4 h-4" /> End-to-End Vertical Manufacturing
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-slate-900">
          Our 6-Stage Manufacturing Excellence
        </h1>
        <p className="text-slate-700 text-sm">
          Explore our automated textile ecosystem combining Swiss spinning precision with German dyeing chemistry and strict ASTM export auditing.
        </p>
      </div>

      {/* INTERACTIVE STAGE STEPPER */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {stages.map(st => (
          <button
            key={st.num}
            onClick={() => setActiveStage(st.num)}
            className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between h-28 ${
              activeStage === st.num
                ? 'bg-gold-500/20 border-gold-400 text-slate-900 shadow-xl scale-105'
                : 'glass-card border-gold-500/20 text-slate-600 hover:text-slate-900'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-gold-400">STAGE 0{st.num}</span>
              <div className="w-6 h-6 rounded-full bg-[#FAF8F5] flex items-center justify-center text-xs">✓</div>
            </div>
            <div className="text-xs font-bold leading-tight line-clamp-2">{st.title}</div>
          </button>
        ))}
      </div>

      {/* STAGE DETAIL DISPLAY CARD */}
      {(() => {
        const current = stages.find(s => s.num === activeStage) || stages[0];
        const Icon = current.icon;
        return (
          <div className="glass-card rounded-3xl p-8 sm:p-14 border-2 border-gold-400 shadow-2xl bg-gradient-to-r from-navy-900 via-[#FAF8F5] to-navy-900 flex flex-col md:flex-row gap-10 items-center animate-fadeIn">
            <div className="flex flex-col gap-4 flex-grow">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gold-500 flex items-center justify-center text-navy-950 shadow-xl font-bold">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs text-gold-400 font-mono font-bold">DETAILED PROCESS BREAKDOWN</span>
                  <h2 className="text-2xl sm:text-4xl font-serif font-bold text-slate-900">Stage {current.num}: {current.title}</h2>
                </div>
              </div>

              <p className="text-slate-800 text-sm sm:text-base leading-relaxed mt-2">
                {current.desc}
              </p>

              <div className="mt-4 pt-4 border-t border-gold-500/20">
                <h4 className="text-xs font-bold text-gold-400 uppercase tracking-wider mb-3">Key Technical Milestones</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {current.specs.map((sp, idx) => (
                    <div key={idx} className="bg-[#FAF8F5]/90 p-3 rounded-xl border border-gold-500/30 text-xs text-slate-900 flex items-center gap-2 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{sp}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* BOTTOM CALL TO ACTION */}
      <div className="glass-card rounded-2xl p-8 border border-gold-500/30 text-center flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-left">
          <h3 className="text-lg font-serif font-bold text-slate-900">Need Customized Weave Specifications?</h3>
          <p className="text-xs text-slate-700">Our textile engineers can formulate custom construction designs (e.g. 140x90 Compact 3/1 Twill) starting at just 3,000 meters MOQ.</p>
        </div>
        <Link href="/quote" className="glass-button px-8 py-3.5 rounded-xl font-bold text-navy-950 text-xs uppercase shrink-0">
          Request Custom Weave Consultation
        </Link>
      </div>

    </div>
  );
}
