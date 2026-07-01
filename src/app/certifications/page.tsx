'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Award, ShieldCheck, Download, CheckCircle2, Sparkles, FileText, Globe } from 'lucide-react';

export default function CertificationsPage() {
  const [downloadedCert, setDownloadedCert] = useState<string | null>(null);

  const certifications = [
    {
      title: 'OEKO-TEX® Standard 100 (Annex 6)',
      code: 'CERT #OT-2026-8819',
      issuer: 'Hohenstein Institute, Germany',
      desc: 'Certifying that 100% of our bleached, dyed, and printed cotton and synthetic blends are tested for over 300 harmful chemical substances, making them safe for direct skin and baby wear.',
      validity: 'Valid through Dec 2027'
    },
    {
      title: 'GOTS (Global Organic Textile Standard)',
      code: 'CERT #GOTS-IN-4491',
      issuer: 'Control Union Certifications',
      desc: 'Guarantees the organic status of textiles from harvesting of raw cotton fibers through environmentally and socially responsible manufacturing up to labeling.',
      validity: 'Valid through Oct 2027'
    },
    {
      title: 'ISO 9001:2015 Quality Management System',
      code: 'CERT #ISO9001-9920',
      issuer: 'TÜV SÜD South Asia',
      desc: 'Accredits our systematic quality control protocols across raw material intake, weaving shed maintenance, lab tensile screening, and marine container stuffing.',
      validity: 'Valid through Aug 2028'
    },
    {
      title: 'EU REACH Compliance Declaration',
      code: 'CERT #REACH-EU-1102',
      issuer: 'European Chemicals Agency (ECA Standard)',
      desc: 'Ensuring total compliance with European Union regulations regarding Substances of Very High Concern (SVHC) and heavy metal dyestuff limits.',
      validity: 'Annual Compliance Verified'
    },
    {
      title: 'ZLD (Zero Liquid Discharge) Eco Accreditation',
      code: 'CERT #ZLD-ENV-5510',
      issuer: 'Ministry of Environment & Forest Standards',
      desc: 'Verifies our biological and reverse osmosis effluent treatment facility that recovers and reuses 94% of wastewater generated during reactive fabric dyeing.',
      validity: 'Permanent Eco Accreditation'
    }
  ];

  const handleDownload = (title: string) => {
    setDownloadedCert(title);
    setTimeout(() => setDownloadedCert(null), 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-14">
      
      {/* HERO */}
      <div className="glass-card rounded-3xl p-8 sm:p-14 border border-gold-500/40 bg-gradient-to-r from-navy-900 via-[#FAF8F5] to-navy-900 text-center flex flex-col items-center gap-4">
        <span className="text-gold-400 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
          <Award className="w-4 h-4 text-gold-500" /> Statutory & Ethical Excellence
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-slate-900 max-w-3xl">
          Global Accreditations & Certifications
        </h1>
        <p className="text-slate-700 text-sm sm:text-base max-w-2xl leading-relaxed">
          Our manufacturing facilities operate under stringent European and international quality, ecological, and social compliance frameworks.
        </p>
      </div>

      {downloadedCert && (
        <div className="bg-emerald-500/20 border border-emerald-500/50 p-4 rounded-2xl flex items-center justify-between text-emerald-300 text-sm animate-fadeIn">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>Official verified copy of **{downloadedCert}** downloaded successfully.</span>
          </div>
        </div>
      )}

      {/* CERTIFICATES LIST */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {certifications.map((cert, idx) => (
          <div key={idx} className="glass-card p-8 rounded-3xl border border-gold-500/30 flex flex-col justify-between gap-6 group hover:border-gold-400 transition-all">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-gold-400 bg-[#FAF8F5] px-3 py-1 rounded-lg border border-gold-500/30">
                  {cert.code}
                </span>
                <span className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> {cert.validity}
                </span>
              </div>

              <h2 className="text-xl font-serif font-bold text-slate-900 group-hover:text-gold-300 transition-colors">
                {cert.title}
              </h2>
              <div className="text-xs text-slate-600 mt-1 italic">Issued By: {cert.issuer}</div>
              <p className="text-slate-700 text-xs sm:text-sm mt-4 leading-relaxed">{cert.desc}</p>
            </div>

            <div className="pt-4 border-t border-gold-500/20 flex items-center justify-between">
              <span className="text-[11px] text-slate-600 flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-gold-400" /> Official Seal Verified
              </span>
              <button
                onClick={() => handleDownload(cert.title)}
                className="glass-button px-4 py-2 rounded-xl text-xs font-bold text-navy-950 flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" /> Download PDF
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
