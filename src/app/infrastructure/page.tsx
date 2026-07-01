import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Building2, Cpu, Zap, Droplets, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';

export default function InfrastructurePage() {
  const facilities = [
    {
      title: 'High-Speed Weaving Sheds (500+ Looms)',
      icon: Cpu,
      img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=80',
      desc: 'Our climate-controlled weaving shed houses over 500 electronic Toyota Airjet and Picanol Rapier looms operating at up to 1,000 picks per minute. With computerized warp tension monitoring, we maintain 99.4% loom efficiency across widths up to 140 inches.',
      stats: '1.2 Million Meters Monthly Capacity'
    },
    {
      title: 'Continuous Dyeing & Digital Printing Plant',
      icon: Droplets,
      img: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80',
      desc: 'Equipped with European Pad-Dry-Pad-Steam (PDPS) continuous ranges and 16-color rotary screen digital printers. Computerized spectrophotometers guarantee Delta E color variance under 0.8 across repeat orders.',
      stats: 'GOTS & REACH Compliant Chemistry'
    },
    {
      title: 'Advanced R&D & Quality Testing Lab',
      icon: ShieldCheck,
      img: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1000&q=80',
      desc: 'Our accredited testing laboratory performs rigorous tensile breaking tests (Instron machines), Elmendorf tear resistance testing, crocking abrasion cycles, and precision optical spectrogram scans.',
      stats: 'ASTM D5430 & ISO Certified Lab'
    },
    {
      title: '2.5 MW Solar & ZLD Effluent Treatment',
      icon: Zap,
      img: 'https://images.unsplash.com/photo-1509391365360-fa054c251d18?auto=format&fit=crop&w=1000&q=80',
      desc: 'We operate a multi-stage Zero Liquid Discharge (ZLD) effluent treatment plant that recycles 94% of process water. Our 2.5 Megawatt rooftop solar installation generates 40% of our daily electricity requirements.',
      stats: '100% Eco-Sustainable Manufacturing'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-14">
      
      {/* HERO SECTION */}
      <div className="glass-card rounded-3xl p-8 sm:p-14 border border-gold-500/40 bg-gradient-to-r from-navy-900 via-[#FAF8F5] to-navy-900 text-center flex flex-col items-center gap-4">
        <span className="text-gold-400 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
          <Building2 className="w-4 h-4 text-gold-500" /> World-Class Manufacturing Park
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-slate-900 max-w-3xl">
          Our Advanced Manufacturing Infrastructure
        </h1>
        <p className="text-slate-700 text-sm sm:text-base max-w-2xl leading-relaxed">
          Spread across 25 acres in Western India, our vertically integrated manufacturing complex combines state-of-the-art European automation with strict sustainable environmental stewardship.
        </p>
        <Link href="/quote" className="glass-button px-8 py-3.5 rounded-xl font-bold text-navy-950 text-xs uppercase mt-2 shadow-xl">
          Schedule Virtual Plant Tour
        </Link>
      </div>

      {/* FACILITIES LIST */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {facilities.map((fac, idx) => {
          const Icon = fac.icon;
          return (
            <div key={idx} className="glass-card rounded-3xl overflow-hidden border border-gold-500/30 flex flex-col group hover:border-gold-400 transition-all">
              <div className="relative h-64 overflow-hidden bg-[#FAF8F5]">
                <Image
                  src={fac.img}
                  alt={fac.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-[#FAF8F5]/90 backdrop-blur-md border border-gold-500/40 px-3 py-1 rounded-xl text-xs font-bold text-gold-400 flex items-center gap-1.5">
                  <Icon className="w-4 h-4" /> {fac.stats}
                </div>
              </div>

              <div className="p-8 flex flex-col justify-between flex-grow gap-4">
                <div>
                  <h2 className="text-xl font-serif font-bold text-slate-900 group-hover:text-gold-300 transition-colors">{fac.title}</h2>
                  <p className="text-slate-700 text-xs sm:text-sm mt-3 leading-relaxed">{fac.desc}</p>
                </div>

                <div className="pt-4 border-t border-gold-500/15 flex items-center justify-between">
                  <span className="text-xs text-slate-600 font-mono">Facility Unit 0{idx+1}</span>
                  <Link href="/contact" className="text-xs font-bold text-gold-400 hover:underline flex items-center gap-1">
                    Inquire Capacity &rarr;
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
