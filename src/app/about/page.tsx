import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShieldCheck, Award, Globe, Users, Target, Heart, Sparkles, ArrowRight, Building2 } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-16">
      
      {/* HERO SECTION */}
      <div className="glass-card rounded-3xl p-8 sm:p-14 border border-gold-500/40 bg-gradient-to-r from-navy-900 via-[#FAF8F5] to-navy-900 flex flex-col md:flex-row items-center justify-between gap-10">
        <div className="max-w-2xl">
          <span className="text-gold-400 text-xs font-bold uppercase tracking-widest flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-gold-500" /> Over 3 Decades of Weaving Heritage
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-slate-900 leading-tight">
            Weaving India&apos;s Finest Textiles For The Global Stage
          </h1>
          <p className="text-slate-700 text-sm sm:text-base mt-4 leading-relaxed">
            Founded with a passion for unmatched weave consistency and ethical manufacturing, **SHREE FABRICS EXPORT CORP** has grown into one of India&apos;s premier B2B textile export conglomerates, serving luxury fashion houses and commercial manufacturers across 65+ nations.
          </p>
          <div className="flex flex-wrap gap-4 mt-6">
            <Link href="/quote" className="glass-button px-8 py-3.5 rounded-xl font-bold text-navy-950 text-xs uppercase tracking-wider">
              Request Corporate Brochure
            </Link>
            <Link href="/infrastructure" className="px-8 py-3.5 rounded-xl border border-gold-500/40 text-gold-400 font-bold text-xs uppercase tracking-wider hover:bg-white/5">
              Tour Our Infrastructure
            </Link>
          </div>
        </div>

        <div className="relative w-full md:w-96 h-80 rounded-2xl overflow-hidden border border-gold-500/30 shrink-0 shadow-2xl">
          <Image
            src="https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=1000&q=80"
            alt="Textile Loom Heritage"
            fill
            className="object-cover"
          />
        </div>
      </div>

      {/* CORE STATS GRID */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { label: 'Annual Export Volume', val: '14.5M+', sub: 'Linear Meters Worldwide' },
          { label: 'International Markets', val: '65+', sub: 'Countries Regularly Served' },
          { label: 'Weaving & Dyeing Looms', val: '500+', sub: 'High-Speed Airjet & Rapier' },
          { label: 'Quality Certification', val: '100%', sub: 'OEKO-TEX & GOTS Certified' },
        ].map((st, i) => (
          <div key={i} className="glass-card p-6 rounded-2xl border border-gold-500/30 text-center flex flex-col justify-center">
            <div className="text-2xl sm:text-4xl font-serif font-extrabold text-gold-400">{st.val}</div>
            <div className="text-xs font-bold text-slate-900 mt-1">{st.label}</div>
            <div className="text-[11px] text-slate-600 mt-0.5">{st.sub}</div>
          </div>
        ))}
      </div>

      {/* VISION & MISSION */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass-card p-8 rounded-3xl border border-gold-500/30 space-y-4">
          <div className="w-12 h-12 rounded-xl bg-gold-500/20 border border-gold-500/40 flex items-center justify-center text-gold-400">
            <Target className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-serif font-bold text-slate-900">Our Global Vision</h3>
          <p className="text-slate-700 text-sm leading-relaxed">
            To become the world&apos;s most trusted and technologically advanced B2B fabric partner, setting the global benchmark for eco-friendly dyeing, flawless tensile strength, and on-time maritime delivery across every continent.
          </p>
        </div>

        <div className="glass-card p-8 rounded-3xl border border-gold-500/30 space-y-4">
          <div className="w-12 h-12 rounded-xl bg-gold-500/20 border border-gold-500/40 flex items-center justify-center text-gold-400">
            <Heart className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-serif font-bold text-slate-900">Our Mission & Ethics</h3>
          <p className="text-slate-700 text-sm leading-relaxed">
            We operate with zero-liquid-discharge (ZLD) effluent treatment plants and 100% solar-assisted mill operations. Our commitment extends to fair wages, safe labor practices, and transparent yarn traceability from seed to container.
          </p>
        </div>
      </div>

      {/* LEADERSHIP SECTION */}
      <div className="flex flex-col gap-8 text-center">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-gold-400">Governance & Expertise</span>
          <h2 className="text-3xl font-serif font-bold text-slate-900 mt-1">Executive Leadership Team</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {[
            { name: 'Rajeshwar Shree', role: 'Founder & Managing Director', exp: '35+ Years in Cotton & Yarn Exports' },
            { name: 'Vikramaditya Shree', role: 'Chief Executive Officer (International)', exp: 'Spearheading European & US Retail Logistics' },
            { name: 'Ananya Sharma', role: 'VP Quality Assurance & Sustainability', exp: 'Former Textile Scientist & ISO Lead Auditor' },
          ].map((leader, idx) => (
            <div key={idx} className="glass-card p-6 rounded-2xl border border-gold-500/25 flex flex-col items-center gap-3">
              <div className="w-20 h-20 rounded-full bg-[#FAF8F5] border-2 border-gold-400 flex items-center justify-center text-gold-300 font-serif font-bold text-xl shadow-xl">
                {leader.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h3 className="text-lg font-serif font-bold text-slate-900">{leader.name}</h3>
                <div className="text-xs text-gold-400 font-semibold">{leader.role}</div>
                <div className="text-[11px] text-slate-600 mt-1">{leader.exp}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
