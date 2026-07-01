'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ZoomIn, Sparkles, Filter } from 'lucide-react';

export default function GalleryPage() {
  const [selectedCat, setSelectedCat] = useState('All');
  const [lightboxImg, setLightboxImg] = useState<{ src: string; title: string; desc: string } | null>(null);

  const galleryItems = [
    {
      src: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
      category: 'Weaving Looms',
      title: 'High-Speed Toyota Airjet Shed',
      desc: 'Row of electronic airjet looms weaving 100% combed cotton poplin at 1,000 RPM.'
    },
    {
      src: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
      category: 'Dyeing & Printing',
      title: 'Continuous Reactive Dyeing Range',
      desc: 'Pad-dry-pad-steam dyeing machine ensuring zero side-center-side color shading.'
    },
    {
      src: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1200&q=80',
      category: 'Quality Lab',
      title: 'ASTM Electronic Inspection Table',
      desc: 'High-intensity optical inspection table logging flaws per ASTM D5430 standards.'
    },
    {
      src: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=1200&q=80',
      category: 'Finished Rolls',
      title: 'Export-Packed Fabric Rolls',
      desc: 'Heavy-duty paper core rolls wrapped in double polythene ready for marine transit.'
    },
    {
      src: 'https://images.unsplash.com/photo-1524522173746-f628baad3644?auto=format&fit=crop&w=1200&q=80',
      category: 'Weaving Looms',
      title: 'Picanol Electronic Rapier Loom',
      desc: 'Wide-width rapier loom weaving 120-inch heavy sateen home furnishing fabric.'
    },
    {
      src: 'https://images.unsplash.com/photo-1509391365360-fa054c251d18?auto=format&fit=crop&w=1200&q=80',
      category: 'Dyeing & Printing',
      title: '16-Color Rotary Screen Printing',
      desc: 'High-precision digital and rotary printers applying reactive floral prints.'
    }
  ];

  const categories = ['All', 'Weaving Looms', 'Dyeing & Printing', 'Quality Lab', 'Finished Rolls'];

  const filtered = selectedCat === 'All' ? galleryItems : galleryItems.filter(g => g.category === selectedCat);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-10">
      
      {/* HEADER */}
      <div className="glass-card rounded-3xl p-8 sm:p-14 border border-gold-500/40 bg-gradient-to-r from-navy-900 via-[#FAF8F5] to-navy-900 text-center flex flex-col items-center gap-3">
        <span className="text-gold-400 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-gold-500" /> Inside Shree Fabrics Export Corp
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-slate-900">
          Visual Manufacturing Gallery
        </h1>
        <p className="text-slate-700 text-sm max-w-xl">
          High-resolution views inside our weaving sheds, continuous dyeing ranges, quality testing labs, and container stuffing bays.
        </p>
      </div>

      {/* FILTER TABS */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCat(cat)}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
              selectedCat === cat
                ? 'bg-gold-500 text-navy-950 shadow-lg scale-105'
                : 'glass-card border-gold-500/20 text-slate-700 hover:text-slate-900'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* GALLERY GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item, idx) => (
          <div
            key={idx}
            onClick={() => setLightboxImg(item)}
            className="glass-card rounded-2xl overflow-hidden border border-gold-500/30 cursor-pointer group flex flex-col"
          >
            <div className="relative h-64 overflow-hidden bg-[#FAF8F5]">
              <Image
                src={item.src}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-gold-400">
                <ZoomIn className="w-10 h-10" />
              </div>
              <div className="absolute top-3 left-3 bg-[#FAF8F5]/90 px-2.5 py-1 rounded text-[10px] font-bold text-gold-400">
                {item.category}
              </div>
            </div>

            <div className="p-5 flex flex-col justify-between flex-grow">
              <h3 className="font-serif font-bold text-slate-900 text-base group-hover:text-gold-300 transition-colors">{item.title}</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* LIGHTBOX MODAL */}
      {lightboxImg && (
        <div 
          onClick={() => setLightboxImg(null)}
          className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fadeIn cursor-zoom-out"
        >
          <div className="max-w-4xl w-full glass-card rounded-3xl overflow-hidden border border-gold-500/50 shadow-2xl bg-[#FAF8F5] flex flex-col" onClick={e => e.stopPropagation()}>
            <div className="relative h-96 sm:h-[500px] w-full bg-black">
              <Image
                src={lightboxImg.src}
                alt={lightboxImg.title}
                fill
                className="object-contain"
              />
              <button
                onClick={() => setLightboxImg(null)}
                className="absolute top-4 right-4 bg-[#FAF8F5]/80 text-slate-900 w-10 h-10 rounded-full flex items-center justify-center border border-gold-500/30 font-bold"
              >
                ✕
              </button>
            </div>
            <div className="p-6 bg-[#FFFFFF] border-t border-gold-500/30">
              <span className="text-xs font-mono font-bold text-gold-400 uppercase">{lightboxImg.title}</span>
              <p className="text-sm text-slate-800 mt-1">{lightboxImg.desc}</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
