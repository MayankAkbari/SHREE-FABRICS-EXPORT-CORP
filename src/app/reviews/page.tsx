'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { 
  Star, MessageSquarePlus, CheckCircle2, ShieldCheck, Sparkles, 
  Filter, Search, Upload, Building, Globe, Award 
} from 'lucide-react';

export default function ReviewsPage() {
  const { reviews, addReview } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [filterRating, setFilterRating] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState(false);

  const [newRev, setNewRev] = useState({
    author: '',
    company: '',
    country: 'United Kingdom',
    rating: 5,
    comment: '',
    productPurchased: 'Imperial Organic Egyptian Cotton Poplin'
  });

  const publishedReviews = reviews.filter(r => r.status === 'approved' || r.status === 'highlighted').filter(r => {
    const matchRating = filterRating === 0 || r.rating === filterRating;
    const matchSearch = searchQuery === '' || 
      r.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.comment.toLowerCase().includes(searchQuery.toLowerCase());
    return matchRating && matchSearch;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newRev.author && newRev.comment) {
      addReview({
        author: newRev.author,
        company: newRev.company || 'Apparel Exporter',
        country: newRev.country,
        rating: newRev.rating,
        comment: newRev.comment,
        productPurchased: newRev.productPurchased
      });
      setSubmittedMessage(true);
      setTimeout(() => {
        setModalOpen(false);
        setSubmittedMessage(false);
        setNewRev({
          author: '',
          company: '',
          country: 'United Kingdom',
          rating: 5,
          comment: '',
          productPurchased: 'Imperial Organic Egyptian Cotton Poplin'
        });
      }, 3500);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col gap-10">
      
      {/* PAGE HEADER */}
      <div className="glass-card rounded-3xl p-8 sm:p-12 border border-gold-500/30 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-gradient-to-r from-navy-900 via-[#FAF8F5] to-navy-900">
        <div>
          <span className="text-gold-400 text-xs font-bold uppercase tracking-widest flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-gold-500" /> Transparent B2B Trust Portal
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-slate-900">
            Client Testimonials & Reviews
          </h1>
          <p className="text-slate-700 text-sm mt-2 max-w-xl leading-relaxed">
            Read verified reviews from international fashion houses, uniform contractors, and wholesale importers across 65+ countries.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <button
            onClick={() => setModalOpen(true)}
            className="glass-button px-6 py-3.5 rounded-xl font-bold text-navy-950 text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl"
          >
            <MessageSquarePlus className="w-4 h-4" /> Submit Client Review
          </button>
        </div>
      </div>

      {/* FILTER & SEARCH BAR */}
      <div className="glass-card p-4 rounded-2xl border border-gold-500/20 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-slate-700">Filter by Rating:</span>
          <div className="flex gap-1.5">
            {[0, 5, 4].map(stars => (
              <button
                key={stars}
                onClick={() => setFilterRating(stars)}
                className={`text-xs px-3 py-1 rounded-lg border font-semibold transition-all ${
                  filterRating === stars 
                    ? 'bg-gold-500/20 text-gold-400 border-gold-400' 
                    : 'bg-[#FAF8F5] text-slate-600 border-gold-500/20 hover:border-gold-500/40'
                }`}
              >
                {stars === 0 ? 'All Stars' : `${stars} Stars ★`}
              </button>
            ))}
          </div>
        </div>

        <div className="relative w-full sm:w-72">
          <input
            type="text"
            placeholder="Search company or country..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#FAF8F5]/80 border border-gold-500/30 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 placeholder:text-slate-500 focus:outline-none focus:border-gold-400"
          />
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
        </div>
      </div>

      {/* REVIEWS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {publishedReviews.map((rev) => (
          <div
            key={rev.id}
            className={`glass-card rounded-2xl p-6 flex flex-col justify-between transition-all ${
              rev.status === 'highlighted' ? 'border-gold-400 shadow-xl bg-[#FFFFFF]/70' : 'border-gold-500/25'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1 text-gold-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-[10px] text-slate-600 font-mono">{rev.date}</span>
              </div>

              {rev.status === 'highlighted' && (
                <div className="text-[10px] font-bold text-gold-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                  <Award className="w-3.5 h-3.5" /> Featured Editor&apos;s Choice
                </div>
              )}

              <p className="text-sm text-slate-800 italic leading-relaxed">&ldquo;{rev.comment}&rdquo;</p>
            </div>

            <div className="mt-6 pt-4 border-t border-gold-500/20 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{rev.author}</h4>
                  <div className="text-xs text-gold-400 font-medium flex items-center gap-1">
                    <Building className="w-3 h-3" /> {rev.company} ({rev.country})
                  </div>
                </div>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2.5 py-1 rounded-full border border-emerald-500/40 shrink-0">
                  Verified Buyer
                </span>
              </div>

              <div className="text-[11px] text-slate-600 bg-[#FAF8F5]/80 px-2.5 py-1 rounded border border-gold-500/10 truncate">
                Purchased: <span className="text-slate-700 font-medium">{rev.productPurchased}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* SUBMISSION MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="max-w-lg w-full glass-card rounded-3xl p-8 border border-gold-500/50 shadow-2xl relative bg-[#FAF8F5] text-slate-900 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-5 right-5 text-slate-600 hover:text-slate-900 text-lg"
            >
              ✕
            </button>

            <h3 className="text-2xl font-serif font-bold text-slate-900 mb-1">Submit B2B Client Review</h3>
            <p className="text-xs text-slate-700 mb-6">
              Your feedback helps international apparel designers verify weave quality and export reliability.
            </p>

            {submittedMessage ? (
              <div className="bg-emerald-500/20 border border-emerald-500/50 rounded-2xl p-6 text-center text-emerald-300 animate-fadeIn">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-2" />
                <h4 className="text-lg font-bold text-slate-900">Review Submitted!</h4>
                <p className="text-xs mt-1">
                  Thank you! Your review has been submitted and will appear on our global verified client portal once moderated.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-xs">
                <div>
                  <label className="text-slate-700 block font-semibold mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={newRev.author}
                    onChange={(e) => setNewRev({ ...newRev, author: e.target.value })}
                    placeholder="e.g. Elena Rostova"
                    className="w-full bg-[#FFFFFF] border border-gold-500/30 rounded-xl p-3 text-slate-900"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-slate-700 block font-semibold mb-1">Company Name *</label>
                    <input
                      type="text"
                      required
                      value={newRev.company}
                      onChange={(e) => setNewRev({ ...newRev, company: e.target.value })}
                      placeholder="e.g. Veritas Apparel"
                      className="w-full bg-[#FFFFFF] border border-gold-500/30 rounded-xl p-3 text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="text-slate-700 block font-semibold mb-1">Country *</label>
                    <input
                      type="text"
                      required
                      value={newRev.country}
                      onChange={(e) => setNewRev({ ...newRev, country: e.target.value })}
                      className="w-full bg-[#FFFFFF] border border-gold-500/30 rounded-xl p-3 text-slate-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-slate-700 block font-semibold mb-1">Star Rating *</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewRev({ ...newRev, rating: star })}
                        className={`p-2 rounded-lg border text-base ${
                          newRev.rating >= star ? 'bg-gold-500/20 text-gold-400 border-gold-400' : 'bg-[#FFFFFF] text-slate-600 border-gold-500/20'
                        }`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-slate-700 block font-semibold mb-1">Fabric Collection Purchased *</label>
                  <input
                    type="text"
                    value={newRev.productPurchased}
                    onChange={(e) => setNewRev({ ...newRev, productPurchased: e.target.value })}
                    className="w-full bg-[#FFFFFF] border border-gold-500/30 rounded-xl p-3 text-slate-900"
                  />
                </div>

                <div>
                  <label className="text-slate-700 block font-semibold mb-1">Detailed Review *</label>
                  <textarea
                    required
                    rows={4}
                    value={newRev.comment}
                    onChange={(e) => setNewRev({ ...newRev, comment: e.target.value })}
                    placeholder="Describe weave density, delivery speed, packing standard, or lab test consistency..."
                    className="w-full bg-[#FFFFFF] border border-gold-500/30 rounded-xl p-3 text-slate-900"
                  />
                </div>

                <div className="p-3 bg-[#FFFFFF]/60 border border-dashed border-gold-500/30 rounded-xl text-center cursor-pointer">
                  <Upload className="w-4 h-4 text-gold-400 mx-auto mb-1" />
                  <span className="text-[11px] text-slate-700">Click to Attach Inspection Photo / Bill of Lading (Optional)</span>
                </div>

                <button type="submit" className="glass-button py-3.5 rounded-xl font-bold text-navy-950 uppercase text-xs mt-2">
                  Submit Review For Verification
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
