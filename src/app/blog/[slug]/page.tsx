'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { ArrowLeft, Calendar, User, Share2, Sparkles } from 'lucide-react';

export default function BlogDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const { blogs } = useApp();

  const post = blogs.find(b => b.slug === slug);

  if (!post) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center flex flex-col items-center gap-4">
        <h2 className="text-2xl font-bold text-slate-900">Article Not Found</h2>
        <Link href="/blog" className="glass-button px-6 py-3 rounded-xl text-xs font-bold text-navy-950">
          Back to Journal
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 flex flex-col gap-8">
      
      <div>
        <Link href="/blog" className="inline-flex items-center gap-2 text-xs text-gold-400 hover:text-slate-900 transition-colors font-semibold">
          <ArrowLeft className="w-4 h-4" /> Back to Trade Journal
        </Link>
      </div>

      <div className="glass-card rounded-3xl p-8 sm:p-12 border border-gold-500/40 flex flex-col gap-6 bg-gradient-to-b from-navy-900 to-[#FAF8F5]">
        <div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-gold-400 mb-3">
            <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {post.date}</span>
            <span>•</span>
            <span className="flex items-center gap-1.5"><User className="w-4 h-4" /> Written By {post.author}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-serif font-bold text-slate-900 leading-tight">
            {post.title}
          </h1>
        </div>

        <div className="relative h-80 sm:h-[420px] rounded-2xl overflow-hidden border border-gold-500/30">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
          />
        </div>

        <div className="text-slate-800 text-sm sm:text-base leading-relaxed space-y-4">
          <p className="text-base font-semibold text-gold-300 italic">
            {post.excerpt}
          </p>

          <p>
            {post.content}
          </p>

          <p>
            As international apparel buyers look to secure transparent supply chains ahead of Q4 retail cycles, understanding the nuances between long-staple compact ring spinning and standard open-end spinning becomes critical. At Shree Fabrics Export Corp, our 100% automated inspection tables and spectrophotometer color matching guarantee zero shade variation from master hanger samples.
          </p>

          <h3 className="text-xl font-serif font-bold text-slate-900 pt-2">Key Takeaways for Procurement Directors</h3>
          <ul className="list-disc pl-5 space-y-2 text-slate-700">
            <li>Ensure supplier GOTS certificates match exact lot numbers on commercial invoices.</li>
            <li>Insist on ASTM D5430 4-Point grading reports prior to vessel container stuffing.</li>
            <li>Consider FOB agreements for larger quantities to optimize ocean freight carriers.</li>
          </ul>
        </div>

        <div className="pt-6 border-t border-gold-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-slate-600">
            Published in <span className="text-slate-900 font-bold">Textile Industry Intelligence</span>
          </div>
          <Link
            href="/quote"
            className="glass-button px-6 py-3 rounded-xl font-bold text-navy-950 text-xs uppercase tracking-wider"
          >
            Request Fabric Sample Related To This Guide
          </Link>
        </div>
      </div>

    </div>
  );
}
