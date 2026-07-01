import React from 'react';
import Link from 'next/link';
import { Globe, ArrowRight } from 'lucide-react';

export default function SitemapPage() {
  const sitemapGroups = [
    {
      group: 'Core Pages & Catalog',
      links: [
        { name: 'Homepage (Luxury Video Hero)', href: '/' },
        { name: 'Advanced Wholesale Fabrics Directory', href: '/fabrics' },
        { name: 'Interactive 3-Step Request Quote Builder', href: '/quote' },
        { name: 'Verified Client Reviews Portal', href: '/reviews' }
      ]
    },
    {
      group: 'Company & Manufacturing',
      links: [
        { name: 'About Us & Company Heritage', href: '/about' },
        { name: '6-Stage Manufacturing Process', href: '/process' },
        { name: 'International Export & Freight Services', href: '/export-services' },
        { name: 'Industries Served Globally', href: '/industries' },
        { name: 'Quality Assurance & ASTM Lab Simulator', href: '/quality' },
        { name: 'Manufacturing Park & Loom Infrastructure', href: '/infrastructure' }
      ]
    },
    {
      group: 'Compliance, Gallery & Insights',
      links: [
        { name: 'Certifications & Statutory Compliance', href: '/certifications' },
        { name: 'Visual Manufacturing Gallery', href: '/gallery' },
        { name: 'Trade Journal & Blog Directory', href: '/blog' },
        { name: 'Frequently Asked Questions (FAQs)', href: '/faqs' }
      ]
    },
    {
      group: 'Corporate Policies & Contact',
      links: [
        { name: 'Contact Global Export Headquarters', href: '/contact' },
        { name: 'Careers & Executive Opportunities', href: '/careers' },
        { name: 'Privacy Policy & GDPR', href: '/privacy' },
        { name: 'Terms & Conditions of Trade', href: '/terms' },
        { name: 'Shipping & Marine Logistics Policy', href: '/shipping' }
      ]
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 flex flex-col gap-12">
      <div className="glass-card rounded-3xl p-8 sm:p-14 border border-gold-500/40 text-center flex flex-col items-center gap-3">
        <span className="text-gold-400 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
          <Globe className="w-4 h-4 text-gold-500" /> Complete Website Architecture Index
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-slate-900">Visual Website Sitemap</h1>
        <p className="text-slate-700 text-sm max-w-xl">
          Quickly navigate to any portal, product catalog, statutory policy, or management panel within the Shree Fabrics ecosystem.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {sitemapGroups.map((grp, idx) => (
          <div key={idx} className="glass-card p-8 rounded-3xl border border-gold-500/30 flex flex-col gap-4">
            <h2 className="text-xl font-serif font-bold text-gold-400 border-b border-gold-500/20 pb-3">{grp.group}</h2>
            <div className="flex flex-col gap-2.5">
              {grp.links.map((lnk, i) => (
                <Link
                  key={i}
                  href={lnk.href}
                  className="p-3 bg-[#FAF8F5]/80 hover:bg-gold-500/10 rounded-xl border border-gold-500/15 hover:border-gold-400 text-xs font-semibold text-slate-800 hover:text-slate-900 flex items-center justify-between transition-all group"
                >
                  <span>{lnk.name}</span>
                  <span className="text-gold-400 font-mono text-[11px] group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    {lnk.href} &rarr;
                  </span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
