'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { Sparkles, Calendar, User, ArrowRight } from 'lucide-react';

export default function BlogCatalogPage() {
  const { blogs } = useApp();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-12">
      
      {/* HEADER */}
      <div className="glass-card rounded-3xl p-8 sm:p-14 border border-gold-500/40 bg-gradient-to-r from-navy-900 via-[#FAF8F5] to-navy-900 text-center flex flex-col items-center gap-3">
        <span className="text-gold-400 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-gold-500" /> Market Intelligence & Insights
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-slate-900">
          Textile Export & Trade Journal
        </h1>
        <p className="text-slate-700 text-sm max-w-xl">
          Deep-dive analysis on cotton yarn pricing trends, ASTM quality protocols, European sustainable textile regulations, and marine logistics.
        </p>
      </div>

      {/* BLOGS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs.map(post => (
          <Link
            key={post.id}
            href={`/blog/${post.slug}`}
            className="glass-card glass-card-hover rounded-3xl overflow-hidden border border-gold-500/30 flex flex-col group"
          >
            <div className="relative h-56 overflow-hidden bg-[#FAF8F5]">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>

            <div className="p-6 flex flex-col justify-between flex-grow gap-4">
              <div>
                <div className="flex items-center gap-3 text-xs text-gold-400 font-mono mb-2">
                  <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {post.date}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1"><User className="w-3.5 h-3.5" /> {post.author}</span>
                </div>

                <h2 className="text-lg font-serif font-bold text-slate-900 group-hover:text-gold-300 transition-colors line-clamp-2">
                  {post.title}
                </h2>
                <p className="text-xs text-slate-700 mt-2 line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-gold-500/15 flex items-center justify-between text-xs font-bold text-gold-400 group-hover:translate-x-1 transition-transform">
                <span>Read Full Article</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </Link>
        ))}
      </div>

    </div>
  );
}
