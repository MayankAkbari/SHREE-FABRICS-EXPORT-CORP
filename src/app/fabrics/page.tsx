'use client';

import React, { useState, useMemo, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { FABRIC_CATEGORIES, FabricProduct } from '@/data/mockData';
import { 
  Search, Filter, SlidersHorizontal, Download, ArrowRight, CheckCircle2, 
  Grid, List, FileText, Sparkles, X, ShieldCheck 
} from 'lucide-react';

function CatalogContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('cat') || 'All Categories';
  const { fabrics, currency } = useApp();

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedAvailability, setSelectedAvailability] = useState<string>('All');
  const [selectedPattern, setSelectedPattern] = useState<string>('All');
  const [maxGsm, setMaxGsm] = useState<number>(500);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [catalogDownloaded, setCatalogDownloaded] = useState<boolean>(false);

  const patterns = ['All', 'Solid Plain Weave', 'Natural Slub Texture', '2/1 Left Hand Twill', '3/1 Right Hand Denim Twill', 'Subtle Herringbone & Sharkskin', 'Loop Back French Terry'];
  const availabilities = ['All', 'In Stock', 'Custom Weave', 'Export Ready'];

  const filteredFabrics = useMemo(() => {
    return fabrics.filter(f => {
      const matchCat = selectedCategory === 'All Categories' || f.category === selectedCategory;
      const matchSearch = searchQuery === '' || 
        f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        f.material.toLowerCase().includes(searchQuery.toLowerCase()) ||
        f.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchAvail = selectedAvailability === 'All' || f.availability === selectedAvailability;
      const matchPattern = selectedPattern === 'All' || f.pattern === selectedPattern;
      const matchGsm = f.gsm <= maxGsm;

      return matchCat && matchSearch && matchAvail && matchPattern && matchGsm;
    });
  }, [fabrics, selectedCategory, searchQuery, selectedAvailability, selectedPattern, maxGsm]);

  const handleResetFilters = () => {
    setSelectedCategory('All Categories');
    setSearchQuery('');
    setSelectedAvailability('All');
    setSelectedPattern('All');
    setMaxGsm(500);
  };

  const handleDownloadCatalog = () => {
    setCatalogDownloaded(true);
    setTimeout(() => setCatalogDownloaded(false), 5000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col gap-10">
      
      {/* PAGE HEADER */}
      <div className="glass-card rounded-3xl p-8 sm:p-12 border border-gold-500/30 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-gradient-to-r from-navy-900 via-[#FAF8F5] to-navy-900">
        <div>
          <span className="text-gold-400 text-xs font-bold uppercase tracking-widest flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-gold-500" /> Complete Wholesale Directory
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-slate-900">
            Our Premium Fabrics Catalog
          </h1>
          <p className="text-slate-700 text-sm mt-2 max-w-xl leading-relaxed">
            Filter through our export-ready collections. Click any swatch for full specification sheets, ASTM lab test certificates, and instant sample request.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <button
            onClick={handleDownloadCatalog}
            className="glass-button px-6 py-3.5 rounded-xl font-bold text-navy-950 text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl"
          >
            <Download className="w-4 h-4" /> Download 2026 Catalog PDF
          </button>
          <Link
            href="/quote"
            className="px-6 py-3.5 rounded-xl font-bold text-gold-400 border border-gold-500/40 hover:bg-gold-500/10 text-xs uppercase tracking-wider text-center transition-all"
          >
            Bulk Inquiry
          </Link>
        </div>
      </div>

      {catalogDownloaded && (
        <div className="bg-emerald-500/20 border border-emerald-500/50 p-4 rounded-2xl flex items-center justify-between text-emerald-300 text-sm animate-fadeIn">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>Success! The 2026 Shree Fabrics Master Catalog PDF (42 MB) has started downloading.</span>
          </div>
        </div>
      )}

      {/* MAIN CATALOG AREA WITH FILTERS AND GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* SIDEBAR ADVANCED FILTERS */}
        <div className="lg:col-span-3 glass-card rounded-2xl p-6 border border-gold-500/30 flex flex-col gap-6 sticky top-28">
          <div className="flex items-center justify-between border-b border-gold-500/20 pb-4">
            <span className="font-serif font-bold text-slate-900 text-base flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-gold-400" /> Filter Swatches
            </span>
            <button
              onClick={handleResetFilters}
              className="text-xs text-gold-400 hover:text-gold-300 underline"
            >
              Reset All
            </button>
          </div>

          {/* Search Box */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-slate-700 uppercase">Search Swatch / Material</label>
            <div className="relative">
              <input
                type="text"
                placeholder="e.g. Poplin, 130 GSM..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#FAF8F5]/80 border border-gold-500/30 rounded-xl pl-9 pr-3 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-gold-400 placeholder:text-slate-500"
              />
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-slate-700 uppercase">Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full bg-[#FAF8F5]/80 border border-gold-500/30 rounded-xl px-3 py-2.5 text-xs text-gold-300 focus:outline-none"
            >
              {FABRIC_CATEGORIES.map(cat => (
                <option key={cat} value={cat} className="bg-[#FAF8F5]">{cat}</option>
              ))}
            </select>
          </div>

          {/* GSM Range Slider */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-700 uppercase">Max Fabric GSM</label>
              <span className="text-xs font-mono text-gold-400 font-bold">{maxGsm} GSM</span>
            </div>
            <input
              type="range"
              min="70"
              max="500"
              step="10"
              value={maxGsm}
              onChange={(e) => setMaxGsm(Number(e.target.value))}
              className="w-full accent-gold-500 cursor-pointer"
            />
          </div>

          {/* Availability Filter */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-slate-700 uppercase">Availability</label>
            <div className="flex flex-wrap gap-2">
              {availabilities.map(av => (
                <button
                  key={av}
                  onClick={() => setSelectedAvailability(av)}
                  className={`text-[11px] px-3 py-1.5 rounded-lg border transition-all ${
                    selectedAvailability === av
                      ? 'bg-gold-500/20 text-gold-400 border-gold-400 font-bold'
                      : 'bg-[#FAF8F5]/50 text-slate-600 border-gold-500/20 hover:border-gold-500/40'
                  }`}
                >
                  {av}
                </button>
              ))}
            </div>
          </div>

          {/* Pattern Filter */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-slate-700 uppercase">Weave Pattern</label>
            <select
              value={selectedPattern}
              onChange={(e) => setSelectedPattern(e.target.value)}
              className="w-full bg-[#FAF8F5]/80 border border-gold-500/30 rounded-xl px-3 py-2.5 text-xs text-slate-700 focus:outline-none"
            >
              {patterns.map(pat => (
                <option key={pat} value={pat} className="bg-[#FAF8F5]">{pat}</option>
              ))}
            </select>
          </div>

          <div className="pt-4 border-t border-gold-500/20 text-[11px] text-slate-600 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>All fabrics OEKO-TEX certified</span>
          </div>
        </div>

        {/* PRODUCT LISTINGS AREA */}
        <div className="lg:col-span-9 flex flex-col gap-6">
          
          {/* Top Sort / Results Count Bar */}
          <div className="glass-card p-4 rounded-2xl border border-gold-500/20 flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs text-slate-700">
              Showing <span className="font-bold text-gold-400">{filteredFabrics.length}</span> wholesale fabric collections
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-600">View:</span>
              <div className="flex items-center bg-[#FAF8F5] p-1 rounded-lg border border-gold-500/20">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded ${viewMode === 'grid' ? 'bg-gold-500/20 text-gold-400' : 'text-slate-500 hover:text-slate-700'}`}
                  aria-label="Grid view"
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded ${viewMode === 'list' ? 'bg-gold-500/20 text-gold-400' : 'text-slate-500 hover:text-slate-700'}`}
                  aria-label="List view"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Grid / List Results */}
          {filteredFabrics.length === 0 ? (
            <div className="glass-card rounded-3xl p-12 text-center border border-gold-500/30 flex flex-col items-center gap-3">
              <FileText className="w-12 h-12 text-slate-500" />
              <h3 className="text-lg font-bold text-slate-900">No fabrics matched your filter criteria</h3>
              <p className="text-xs text-slate-600 max-w-sm">Try broadening your GSM slider or selecting &apos;All Categories&apos;.</p>
              <button
                onClick={handleResetFilters}
                className="glass-button px-6 py-2.5 rounded-xl font-bold text-navy-950 text-xs mt-2"
              >
                Reset Filters
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredFabrics.map(product => (
                <Link
                  key={product.id}
                  href={`/fabrics/${product.slug}`}
                  className="glass-card glass-card-hover rounded-2xl overflow-hidden group flex flex-col"
                >
                  <div className="relative h-56 overflow-hidden bg-[#FAF8F5]">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 bg-[#FAF8F5]/90 backdrop-blur-md border border-gold-500/30 px-2.5 py-1 rounded-lg text-[10px] font-bold text-gold-400">
                      {product.id}
                    </div>
                    <div className="absolute bottom-3 left-3">
                      <span className="bg-[#FFFFFF]/90 text-slate-900 text-[10px] font-semibold px-2 py-0.5 rounded border border-gold-500/20">
                        {product.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 flex flex-col justify-between flex-grow gap-4">
                    <div>
                      <h3 className="text-base font-serif font-bold text-slate-900 group-hover:text-gold-400 transition-colors line-clamp-1">
                        {product.name}
                      </h3>
                      <div className="text-xs text-slate-600 mt-1 font-mono">
                        {product.gsm} GSM • Width: {product.width}
                      </div>
                      <p className="text-xs text-slate-700 mt-2 line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-gold-500/15 flex items-center justify-between">
                      <div>
                        <div className="text-[10px] text-slate-600">Wholesale FOB Rate</div>
                        <div className="text-xs font-bold text-gold-400">{product.pricePerMeter}</div>
                      </div>
                      <span className="text-xs font-bold text-slate-900 bg-white/10 px-3 py-1.5 rounded-xl group-hover:bg-gold-500 group-hover:text-navy-950 transition-all flex items-center gap-1">
                        Specs &rarr;
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            /* List View */
            <div className="flex flex-col gap-4">
              {filteredFabrics.map(product => (
                <Link
                  key={product.id}
                  href={`/fabrics/${product.slug}`}
                  className="glass-card glass-card-hover rounded-2xl p-5 border border-gold-500/25 flex flex-col sm:flex-row items-center justify-between gap-6 group"
                >
                  <div className="flex items-center gap-5 w-full sm:w-auto">
                    <div className="relative w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-[#FAF8F5]">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-gold-400">{product.id} • {product.category}</span>
                      <h3 className="text-lg font-serif font-bold text-slate-900 group-hover:text-gold-400 transition-colors">
                        {product.name}
                      </h3>
                      <div className="text-xs text-slate-700 mt-1">
                        {product.material} • <span className="font-semibold text-slate-900">{product.gsm} GSM</span> • {product.width}
                      </div>
                      <div className="flex gap-2 mt-2">
                        {product.specifications.certifications.map((c, idx) => (
                          <span key={idx} className="text-[9px] bg-[#FAF8F5] px-2 py-0.5 rounded border border-gold-500/20 text-slate-700">{c}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto border-t sm:border-t-0 pt-3 sm:pt-0 border-gold-500/20 shrink-0">
                    <div className="text-left sm:text-right">
                      <div className="text-[10px] text-slate-600">MOQ: {product.minOrderQuantity}</div>
                      <div className="text-sm font-bold text-gold-400">{product.pricePerMeter}</div>
                    </div>
                    <span className="glass-button px-4 py-2 rounded-xl text-xs font-bold text-navy-950 mt-2">
                      Inspect Swatch
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}

        </div>

      </div>

    </div>
  );
}

export default function FabricsCatalogPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-24 text-center text-slate-900 font-serif text-xl">Loading Luxury Fabric Catalog...</div>}>
      <CatalogContent />
    </Suspense>
  );
}
