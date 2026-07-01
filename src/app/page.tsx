'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { 
  ArrowRight, ShieldCheck, Globe, Award, Factory, Truck, CheckCircle2, 
  Sparkles, Star, Users, TrendingUp, Layers, Play, Check, ChevronRight,
  Package, Building2, Shirt, Scissors, Briefcase, RefreshCw, BarChart3
} from 'lucide-react';

export default function HomePage() {
  const { fabrics, reviews, blogs } = useApp();
  const [activeTab, setActiveTab] = useState(0);

  const stats = [
    { label: 'Years of Experience', value: '28+', icon: Award },
    { label: 'Countries Served', value: '65+', icon: Globe },
    { label: 'Monthly Capacity', value: '4.5M Mtrs', icon: Factory },
    { label: 'Product Categories', value: '12+', icon: Layers },
    { label: 'Global Enterprise Clients', value: '1,400+', icon: Users },
    { label: 'On-Time Dispatch Rate', value: '99.8%', icon: Truck },
  ];

  const categories = [
    { title: 'Cotton Fabrics', desc: '100% Egyptian & Combed Poplin', img: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=600&q=80' },
    { title: 'Linen Fabrics', desc: 'Belgian & Normandy Wet Spun', img: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=600&q=80' },
    { title: 'Rayon Fabrics', desc: 'Eco-Luxe Sustainable Viscose', img: 'https://images.unsplash.com/photo-1597484661643-2f5fef640dd1?auto=format&fit=crop&w=600&q=80' },
    { title: 'Denim Fabrics', desc: '14.5oz Raw Selvedge & Slub', img: 'https://images.unsplash.com/photo-1542272604-780440d1cbac?auto=format&fit=crop&w=600&q=80' },
    { title: 'Printed Fabrics', desc: 'Digital Rotary 16-Head HD Print', img: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80' },
    { title: 'Knitted Fabrics', desc: '4-Way Stretch French Terry', img: 'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?auto=format&fit=crop&w=600&q=80' },
    { title: 'Woven Fabrics', desc: 'Super 120s Corporate Suiting', img: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80' },
    { title: 'Industrial Fabrics', desc: 'Ballistic 1000D PU Coated', img: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=600&q=80' },
  ];

  const processSteps = [
    { num: '01', title: 'Yarn Selection', desc: 'Sourcing GOTS organic long-staple cotton and Belgian Normandy flax fibers.' },
    { num: '02', title: 'High-Speed Weaving', desc: 'Precision weaving on German Dornier air-jet and Japanese Toyota rapier looms.' },
    { num: '03', title: 'Eco-Dyeing', desc: 'Reactive and vat dyeing in closed-loop zero liquid discharge vessels.' },
    { num: '04', title: 'Rotary & Digital Print', desc: 'High-definition pigment and reactive textile printing up to 16 colorways.' },
    { num: '05', title: '4-Point Quality Lab', desc: 'ASTM D5430 inspection frames with tensile & color fastness lab tests.' },
    { num: '06', title: 'Seaworthy Packaging', desc: 'Poly-bagged rolls on vacuum heat-treated moisture-proof wooden pallets.' },
    { num: '07', title: 'Global Dispatch', desc: 'FOB/CIF logistics via Nhava Sheva & Mundra ports directly to destination containers.' }
  ];

  const industries = [
    { name: 'Fashion & Luxury Brands', icon: Shirt, desc: 'Bespoke weave density and custom Pantone lab dips for seasonal runway collections.' },
    { name: 'Apparel Exporters', icon: Scissors, desc: 'High-volume consistent greige and dyed fabric rolls with fast sampling turnaround.' },
    { name: 'Corporate Uniforms', icon: Briefcase, desc: 'Wrinkle-resistant Teflon coated poly-wool blends engineered for durability.' },
    { name: 'Hospitality & Resort', icon: Building2, desc: '5-star European flax bed linens and UV-resistant outdoor drapery.' },
  ];

  const exportDestinations = [
    { country: 'United States', port: 'New York / LA', share: '28%' },
    { country: 'United Kingdom', port: 'Southampton / Felixstowe', share: '18%' },
    { country: 'Germany', port: 'Hamburg Port', share: '16%' },
    { country: 'United Arab Emirates', port: 'Jebel Ali Dubai', share: '14%' },
    { country: 'Japan', port: 'Yokohama Port', share: '12%' },
    { country: 'Australia', port: 'Sydney / Melbourne', share: '12%' }
  ];

  return (
    <div className="flex flex-col gap-24 pb-20">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center justify-center pt-8 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Animated Liquid Background Gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF8F5] via-[#FFFFFF]/80 to-[#FAF8F5] z-0" />
        <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-gold-500/10 rounded-full blur-[130px] animate-pulse pointer-events-none" />
        <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-navy-600/20 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          <div className="lg:col-span-7 flex flex-col gap-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 self-center lg:self-start bg-[#FFFFFF]/80 border border-gold-500/40 px-4 py-1.5 rounded-full text-xs font-semibold text-gold-400 backdrop-blur-md shadow-lg">
              <Sparkles className="w-3.5 h-3.5 text-gold-500 animate-spin" />
              <span>International Textile Manufacturer & Exporter</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-extrabold text-slate-900 leading-[1.15] tracking-tight">
              Premium Textile Manufacturing & <span className="text-gold-gradient">Global Fabric Export Solutions</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-700 font-normal leading-relaxed max-w-2xl">
              Delivering superior-quality wholesale fabrics to brands, manufacturers, designers, and exporters worldwide. Engineered with German air-jet technology and certified by OEKO-TEX & GOTS.
            </p>

            {/* Hero CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <Link
                href="/quote"
                className="glass-button px-8 py-4 sm:px-9 sm:py-4.5 rounded-full font-bold text-navy-950 text-sm sm:text-base uppercase tracking-wider flex items-center gap-3 shadow-2xl hover:scale-105 transition-transform"
              >
                <span>Request Quote</span>
                <ArrowRight className="w-5 h-5" />
              </Link>

              <Link
                href="/fabrics"
                className="px-8 py-4 sm:px-9 sm:py-4.5 rounded-full font-bold text-slate-900 bg-[#FFFFFF]/80 hover:bg-navy-800 border border-gold-500/40 text-sm sm:text-base uppercase tracking-wider transition-all"
              >
                Explore Fabrics
              </Link>

              <Link
                href="/contact"
                className="px-6 py-4 rounded-full font-semibold text-gold-400 hover:text-slate-900 text-sm transition-colors flex items-center gap-1.5"
              >
                Contact Export Team &rarr;
              </Link>
            </div>

            {/* Trust Badges Row */}
            <div className="pt-6 border-t border-gold-500/20 grid grid-cols-3 gap-4 text-left">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-gold-400 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-slate-900">ISO 9001:2015</div>
                  <div className="text-[10px] text-slate-600">Zero Defect Weaving</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Globe className="w-5 h-5 text-gold-400 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-slate-900">FOB & CIF Export</div>
                  <div className="text-[10px] text-slate-600">Direct Container Delivery</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Award className="w-5 h-5 text-gold-400 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-slate-900">GOTS Organic</div>
                  <div className="text-[10px] text-slate-600">Sustainable Dyes</div>
                </div>
              </div>
            </div>

          </div>

          {/* Hero Visual Showcase Simulator */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none glass-card p-4 rounded-3xl border border-gold-500/40 shadow-2xl bg-gradient-to-br from-navy-900/90 to-[#FAF8F5]">
              <div className="relative h-[420px] sm:h-[480px] rounded-2xl overflow-hidden group">
                <Image
                  src="https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=1200&q=80"
                  alt="Luxury Fabric Loom Animation"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#FAF8F5] via-transparent to-transparent opacity-90" />
                
                {/* Floating Live Quality Metric Card */}
                <div className="absolute bottom-5 left-5 right-5 glass-card p-4 rounded-2xl border border-gold-500/50 bg-[#FAF8F5]/90">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-gold-400 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" /> Live Export Dispatch
                    </span>
                    <span className="text-xs font-mono text-slate-700">Lot #SF-8842</span>
                  </div>
                  <div className="text-sm font-bold text-slate-900">100% Egyptian Combed Poplin (130 GSM)</div>
                  <div className="text-xs text-slate-600 mt-0.5">En Route: Southampton Port, UK • 40ft HQ Container</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. COMPANY HIGHLIGHTS / ANIMATED STATS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-gold-500/30 grid grid-cols-2 lg:grid-cols-6 gap-8 bg-gradient-to-r from-navy-900/60 via-[#FAF8F5] to-navy-900/60">
          {stats.map((st, i) => {
            const IconComponent = st.icon;
            return (
              <div key={i} className="flex flex-col items-center sm:items-start text-center sm:text-left">
                <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 mb-3">
                  <IconComponent className="w-5 h-5" />
                </div>
                <div className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 tracking-tight">{st.value}</div>
                <div className="text-xs sm:text-sm text-slate-600 font-medium mt-1">{st.label}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. PRODUCT CATEGORIES SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-gold-400 text-xs font-bold uppercase tracking-widest block mb-2">Wholesale Collections</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900">World-Class Fabric Categories</h2>
          </div>
          <Link
            href="/fabrics"
            className="text-gold-400 hover:text-gold-300 text-sm font-semibold flex items-center gap-1 group"
          >
            <span>View All 12 Categories</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, idx) => (
            <Link
              key={idx}
              href={`/fabrics?cat=${encodeURIComponent(cat.title)}`}
              className="glass-card glass-card-hover rounded-2xl overflow-hidden group flex flex-col"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={cat.img}
                  alt={cat.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#FAF8F5] via-[#FAF8F5]/40 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4">
                  <span className="text-[10px] font-bold text-gold-400 uppercase tracking-wider bg-[#FAF8F5]/80 px-2 py-0.5 rounded border border-gold-500/30">Export Grade</span>
                </div>
              </div>
              <div className="p-5 flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="text-lg font-serif font-bold text-slate-900 group-hover:text-gold-400 transition-colors">{cat.title}</h3>
                  <p className="text-xs text-slate-700 mt-1 leading-relaxed">{cat.desc}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-gold-500/15 flex items-center justify-between text-xs font-semibold text-gold-400">
                  <span>Explore Specs</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="relative bg-[#FFFFFF]/40 border-y border-gold-500/20 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-gold-400 text-xs font-bold uppercase tracking-widest block mb-2">The Shree Advantage</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900">Why Global Brands Trust Shree Fabrics</h2>
            <p className="text-slate-700 text-sm sm:text-base mt-3">
              We eliminate supply chain friction by combining automated European weaving machinery with rigorous American ASTM 4-point inspection standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Premium Quality', desc: '100% inspected rolls with lab COA reports guaranteeing tensile and color fastness.', icon: Award },
              { title: 'Competitive FOB Pricing', desc: 'Direct mill-to-buyer pricing structure with zero middlemen markups.', icon: TrendingUp },
              { title: 'Global Logistics', desc: 'Seamless FOB, CIF, or DDP container shipping to 65+ destination ports.', icon: Globe },
              { title: 'Timely Delivery', desc: '99.8% on-time vessel stuffing commitment supported by real-time order tracking.', icon: Truck },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="glass-card p-6 rounded-2xl flex flex-col gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gold-500/15 border border-gold-500/40 flex items-center justify-center text-gold-400">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-serif font-bold text-slate-900 mt-1">{item.title}</h3>
                  <p className="text-xs text-slate-700 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE MANUFACTURING PROCESS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col gap-12">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-gold-400 text-xs font-bold uppercase tracking-widest block mb-2">Precision Engineering</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900">7-Stage Manufacturing Process</h2>
          <p className="text-slate-700 text-sm mt-2">Click any stage below to inspect our automated production workflows.</p>
        </div>

        {/* Interactive Timeline Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
          {processSteps.map((step, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              className={`p-4 rounded-2xl border text-left transition-all ${
                activeTab === idx
                  ? 'bg-gold-500/20 border-gold-400 shadow-xl'
                  : 'glass-card border-gold-500/20 hover:border-gold-500/40'
              }`}
            >
              <span className="text-xs font-mono text-gold-400 font-bold">{step.num}</span>
              <div className="text-sm font-bold text-slate-900 mt-1 line-clamp-1">{step.title}</div>
            </button>
          ))}
        </div>

        {/* Active Stage Detail Card */}
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-gold-500/40 bg-gradient-to-r from-navy-900 to-[#FAF8F5]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <span className="text-xs font-bold uppercase text-gold-400 tracking-widest">
                Stage {processSteps[activeTab].num} of 07
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900">
                {processSteps[activeTab].title}
              </h3>
              <p className="text-slate-800 text-base leading-relaxed">
                {processSteps[activeTab].desc}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <span className="text-xs bg-[#FAF8F5] px-3 py-1.5 rounded-lg border border-gold-500/30 text-gold-300">✓ Automated Sensors</span>
                <span className="text-xs bg-[#FAF8F5] px-3 py-1.5 rounded-lg border border-gold-500/30 text-gold-300">✓ Zero Defect Standard</span>
                <span className="text-xs bg-[#FAF8F5] px-3 py-1.5 rounded-lg border border-gold-500/30 text-gold-300">✓ Digital Lab Report</span>
              </div>
            </div>
            <div className="lg:col-span-5 flex justify-end">
              <Link
                href="/process"
                className="glass-button px-6 py-3.5 rounded-xl font-bold text-navy-950 text-sm flex items-center gap-2"
              >
                <span>View Full Factory Technical Specs</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. INDUSTRIES & EXPORT MAP SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 flex flex-col gap-6">
          <div>
            <span className="text-gold-400 text-xs font-bold uppercase tracking-widest block mb-2">Global Footprint</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900">Connecting Major Export Ports Worldwide</h2>
            <p className="text-slate-700 text-sm mt-3 leading-relaxed">
              From garment hubs in Dhaka and Ho Chi Minh City to luxury fashion houses in Milan, Paris, London, and New York, our shipping desk orchestrates weekly container departures.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {exportDestinations.map((dest, idx) => (
              <div key={idx} className="glass-card p-4 rounded-xl border border-gold-500/25">
                <div className="flex items-center justify-between text-xs font-bold text-gold-400">
                  <span>{dest.country}</span>
                  <span>{dest.share} Volume</span>
                </div>
                <div className="text-[11px] text-slate-600 mt-1">Port: {dest.port}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 glass-card p-8 rounded-3xl border border-gold-500/40 text-center flex flex-col justify-center items-center gap-4 bg-[#FFFFFF]/60">
          <Globe className="w-20 h-20 text-gold-400 animate-pulse" />
          <h3 className="text-2xl font-serif font-bold text-slate-900">Interactive Export Network</h3>
          <p className="text-xs text-slate-700 max-w-md">
            All shipments come insured under prime maritime coverage with real-time bill of lading tracking and customs clearance support.
          </p>
          <Link href="/export-services" className="glass-button px-6 py-3 rounded-xl font-bold text-navy-950 text-xs mt-2">
            Explore Freight & INCOTERMS
          </Link>
        </div>
      </section>

      {/* 7. CLIENT TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col gap-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-gold-400 text-xs font-bold uppercase tracking-widest block mb-2">Verified B2B Reviews</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900">Trusted by International Fashion Leaders</h2>
          </div>
          <Link href="/reviews" className="glass-button px-5 py-2.5 rounded-full text-xs font-bold text-navy-950">
            Submit Review & View Ratings
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.slice(0, 2).map((rev) => (
            <div key={rev.id} className="glass-card p-8 rounded-2xl border border-gold-500/30 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-gold-400 mb-3">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-slate-800 italic leading-relaxed">&ldquo;{rev.comment}&rdquo;</p>
              </div>
              <div className="mt-6 pt-4 border-t border-gold-500/20 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{rev.author}</h4>
                  <span className="text-xs text-gold-400">{rev.company} ({rev.country})</span>
                </div>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2.5 py-1 rounded-full border border-emerald-500/40">Verified Buyer</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. LARGE CONVERSION BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="glass-card rounded-3xl p-10 sm:p-16 border-2 border-gold-400 shadow-2xl text-center flex flex-col items-center gap-6 bg-gradient-to-r from-navy-900 via-navy-950 to-navy-900 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <span className="text-xs font-bold uppercase tracking-widest text-gold-400 bg-[#FAF8F5] px-4 py-1.5 rounded-full border border-gold-500/40">
            Get Instant Wholesale Pricing
          </span>

          <h2 className="text-3xl sm:text-5xl font-serif font-extrabold text-slate-900 max-w-3xl leading-tight">
            Looking For Premium Wholesale Fabrics For Your Next Production?
          </h2>

          <p className="text-slate-700 text-sm sm:text-base max-w-2xl">
            Submit your fabric specifications, GSM requirements, and target destination port to receive a comprehensive FOB/CIF quotation within 4 hours.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-2">
            <Link
              href="/quote"
              className="glass-button px-10 py-5 rounded-full font-extrabold text-navy-950 text-base uppercase tracking-wider shadow-2xl hover:scale-105 transition-transform"
            >
              Get Free Quote Now
            </Link>
            <Link
              href="/contact"
              className="px-8 py-5 rounded-full font-bold text-gold-400 border border-gold-500/50 hover:bg-gold-500/10 text-base uppercase tracking-wider transition-all"
            >
              Contact Export Team
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
