'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { 
  ArrowLeft, Download, ShieldCheck, CheckCircle2, Box, Send, 
  Sparkles, Layers, Award, Truck, ZoomIn, FileText, Check 
} from 'lucide-react';

export default function FabricDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug as string;
  const { fabrics } = useApp();

  const product = fabrics.find(f => f.slug === slug);
  const [activeImage, setActiveImage] = useState<string>(product?.image || '');
  const [isZoomed, setIsZoomed] = useState<boolean>(false);
  const [sampleModalOpen, setSampleModalOpen] = useState<boolean>(false);
  const [sampleEmail, setSampleEmail] = useState<string>('');
  const [sampleAddress, setSampleAddress] = useState<string>('');
  const [sampleSent, setSampleSent] = useState<boolean>(false);
  const [datasheetDownloaded, setDatasheetDownloaded] = useState<boolean>(false);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center flex flex-col items-center gap-4">
        <h2 className="text-2xl font-bold text-slate-900">Fabric Collection Not Found</h2>
        <Link href="/fabrics" className="glass-button px-6 py-3 rounded-xl text-xs font-bold text-navy-950">
          Back to Catalog
        </Link>
      </div>
    );
  }

  const handleDownloadDatasheet = () => {
    setDatasheetDownloaded(true);
    setTimeout(() => setDatasheetDownloaded(false), 5000);
  };

  const handleSampleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (sampleEmail && sampleAddress) {
      setSampleSent(true);
      setTimeout(() => {
        setSampleModalOpen(false);
        setSampleSent(false);
      }, 3000);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col gap-12">
      
      {/* Back Button */}
      <div>
        <Link href="/fabrics" className="inline-flex items-center gap-2 text-xs text-gold-400 hover:text-slate-900 transition-colors font-semibold">
          <ArrowLeft className="w-4 h-4" /> Return to Complete Swatches Directory
        </Link>
      </div>

      {datasheetDownloaded && (
        <div className="bg-emerald-500/20 border border-emerald-500/50 p-4 rounded-2xl flex items-center gap-2 text-emerald-300 text-sm animate-fadeIn">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>Technical Datasheet & COA Lab Report for **{product.id}** downloaded successfully.</span>
        </div>
      )}

      {/* PRODUCT GALLERY & DETAILS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* LEFT: GALLERY WITH ZOOM SIMULATOR */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div 
            onClick={() => setIsZoomed(!isZoomed)}
            className="relative h-96 sm:h-[450px] glass-card rounded-3xl overflow-hidden border border-gold-500/40 cursor-zoom-in group"
          >
            <Image
              src={activeImage || product.image}
              alt={product.name}
              fill
              className={`object-cover transition-transform duration-500 ${isZoomed ? 'scale-150' : 'group-hover:scale-105'}`}
            />
            <div className="absolute bottom-4 right-4 bg-[#FAF8F5]/80 backdrop-blur-md border border-gold-500/30 px-3 py-1.5 rounded-xl text-xs text-gold-400 flex items-center gap-1.5">
              <ZoomIn className="w-4 h-4" /> {isZoomed ? 'Click to Unzoom' : 'Click to High-Res Zoom'}
            </div>
            <div className="absolute top-4 left-4 bg-gold-500 text-navy-950 text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
              {product.availability}
            </div>
          </div>

          {/* Thumbnails */}
          <div className="grid grid-cols-4 gap-3">
            {[product.image, ...(product.gallery || [])].slice(0, 4).map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(img)}
                className={`relative h-20 rounded-xl overflow-hidden border transition-all ${
                  activeImage === img ? 'border-gold-400 scale-95 shadow-lg' : 'border-gold-500/20 opacity-70 hover:opacity-100'
                }`}
              >
                <Image src={img} alt="Thumbnail" fill className="object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT: SPECIFICATIONS & CTAS */}
        <div className="lg:col-span-6 glass-card rounded-3xl p-8 sm:p-10 border border-gold-500/40 flex flex-col gap-6 bg-gradient-to-br from-navy-900/90 to-[#FAF8F5]">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-gold-400 uppercase tracking-widest">{product.id} • {product.category}</span>
              <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                <Check className="w-3.5 h-3.5" /> Lab Passed ASTM D5430
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-serif font-bold text-slate-900 mt-2 leading-tight">
              {product.name}
            </h1>
            <p className="text-slate-700 text-sm mt-3 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Key Specs Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="bg-[#FAF8F5]/80 p-3 rounded-xl border border-gold-500/20">
              <span className="text-[10px] text-slate-600 block">Weight / Density</span>
              <span className="text-sm font-bold text-gold-400">{product.gsm} GSM</span>
            </div>
            <div className="bg-[#FAF8F5]/80 p-3 rounded-xl border border-gold-500/20">
              <span className="text-[10px] text-slate-600 block">Loom Width</span>
              <span className="text-sm font-bold text-slate-900">{product.width}</span>
            </div>
            <div className="bg-[#FAF8F5]/80 p-3 rounded-xl border border-gold-500/20">
              <span className="text-[10px] text-slate-600 block">Min Order (MOQ)</span>
              <span className="text-sm font-bold text-slate-900">{product.minOrderQuantity}</span>
            </div>
          </div>

          {/* Detailed Specifications Table */}
          <div className="border border-gold-500/25 rounded-2xl overflow-hidden bg-[#FAF8F5]/60">
            <div className="bg-[#FFFFFF]/90 px-4 py-2.5 border-b border-gold-500/20 text-xs font-bold text-gold-400 uppercase tracking-wider">
              Technical Specification Breakdown
            </div>
            <div className="divide-y divide-gold-500/10 text-xs">
              <div className="grid grid-cols-3 p-3">
                <span className="text-slate-600 font-medium">Material Composition</span>
                <span className="col-span-2 text-slate-900 font-semibold">{product.material}</span>
              </div>
              <div className="grid grid-cols-3 p-3">
                <span className="text-slate-600 font-medium">Weave Density</span>
                <span className="col-span-2 text-slate-900 font-semibold">{product.specifications?.weaveDensity}</span>
              </div>
              <div className="grid grid-cols-3 p-3">
                <span className="text-slate-600 font-medium">Tensile Strength</span>
                <span className="col-span-2 text-slate-900 font-semibold">{product.specifications?.tensileStrength}</span>
              </div>
              <div className="grid grid-cols-3 p-3">
                <span className="text-slate-600 font-medium">Color Fastness</span>
                <span className="col-span-2 text-slate-900 font-semibold">{product.specifications?.colorFastness}</span>
              </div>
              <div className="grid grid-cols-3 p-3">
                <span className="text-slate-600 font-medium">Finish Treatment</span>
                <span className="col-span-2 text-slate-900 font-semibold">{product.specifications?.finish}</span>
              </div>
            </div>
          </div>

          {/* Pricing & Actions */}
          <div className="pt-4 border-t border-gold-500/20 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-600 uppercase">Indicative FOB Price</span>
                <div className="text-2xl font-extrabold text-gold-400">{product.pricePerMeter}</div>
              </div>
              <span className="text-xs text-slate-700">Port of Loading: Nhava Sheva / Mundra</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Link
                href={`/quote?fabric=${encodeURIComponent(product.name)}&cat=${encodeURIComponent(product.category)}`}
                className="glass-button py-4 rounded-xl font-bold text-navy-950 text-center uppercase tracking-wider text-xs sm:text-sm shadow-xl hover:scale-105 transition-transform"
              >
                Request Bulk Quotation
              </Link>
              <button
                onClick={() => setSampleModalOpen(true)}
                className="bg-[#FFFFFF] hover:bg-navy-800 text-gold-300 border border-gold-500/50 py-4 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider transition-colors"
              >
                Request A4 Swatch Sample
              </button>
            </div>

            <button
              onClick={handleDownloadDatasheet}
              className="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-700 text-xs font-semibold flex items-center justify-center gap-2 border border-slate-300 transition-colors"
            >
              <FileText className="w-4 h-4 text-gold-400" /> Download Technical Datasheet & COA Certificate (PDF)
            </button>
          </div>
        </div>

      </div>

      {/* SAMPLE REQUEST MODAL */}
      {sampleModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="max-w-md w-full glass-card rounded-3xl p-8 border border-gold-500/50 shadow-2xl relative bg-[#FAF8F5] text-slate-900">
            <button
              onClick={() => setSampleModalOpen(false)}
              className="absolute top-5 right-5 text-slate-600 hover:text-slate-900"
            >
              ✕
            </button>

            <h3 className="text-xl font-serif font-bold text-slate-900 mb-1">Request Fabric Sample</h3>
            <p className="text-xs text-slate-700 mb-5">
              We express ship physical 15x15 cm hand feel hanger cards via DHL Express to corporate offices worldwide.
            </p>

            {sampleSent ? (
              <div className="bg-emerald-500/20 border border-emerald-500/50 rounded-2xl p-6 text-center text-emerald-300">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-2" />
                <h4 className="font-bold text-slate-900">Sample Request Logged!</h4>
                <p className="text-xs mt-1">Tracking ID #DHL-SF-9912 will be sent to your email.</p>
              </div>
            ) : (
              <form onSubmit={handleSampleSubmit} className="flex flex-col gap-3 text-xs">
                <div>
                  <label className="text-slate-700 block mb-1">Corporate Work Email *</label>
                  <input
                    type="email"
                    required
                    value={sampleEmail}
                    onChange={(e) => setSampleEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full bg-[#FFFFFF] border border-gold-500/30 rounded-xl p-3 text-slate-900"
                  />
                </div>
                <div>
                  <label className="text-slate-700 block mb-1">Complete Courier Delivery Address *</label>
                  <textarea
                    required
                    rows={3}
                    value={sampleAddress}
                    onChange={(e) => setSampleAddress(e.target.value)}
                    placeholder="Company Name, Street, City, Country, Postal Code"
                    className="w-full bg-[#FFFFFF] border border-gold-500/30 rounded-xl p-3 text-slate-900"
                  />
                </div>
                <button type="submit" className="glass-button py-3.5 rounded-xl font-bold text-navy-950 uppercase text-xs mt-2">
                  Dispatch Sample Swatch
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
