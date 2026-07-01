'use client';

import React, { useState } from 'react';
import { Briefcase, MapPin, CheckCircle2, Sparkles, Send } from 'lucide-react';

export default function CareersPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState('');
  const [applied, setApplied] = useState(false);

  const openings = [
    {
      title: 'Senior Export Merchandiser (European Market)',
      location: 'Surat HQ / Remote EU',
      dept: 'International Sales',
      type: 'Full-Time Executive',
      desc: 'Seeking an experienced textile merchandiser with 5+ years handling European apparel brand accounts, sampling dispatches, and LC terms.'
    },
    {
      title: 'Textile Weaving Quality Engineer (ASTM Lead)',
      location: 'Weaving Park, Gujarat',
      dept: 'Quality Assurance',
      type: 'Full-Time On-Site',
      desc: 'Responsible for supervising 500+ Airjet looms and managing 4-Point ASTM D5430 optical inspection tables.'
    },
    {
      title: 'Chief Dyeing & Chemical Technologist',
      location: 'Process House, Surat',
      dept: 'R&D & Sustainability',
      type: 'Full-Time Senior Management',
      desc: 'Expertise in reactive continuous PDPS ranges, GOTS organic compliance, and Zero Liquid Discharge ZLD plant optimization.'
    }
  ];

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    setApplied(true);
    setTimeout(() => {
      setModalOpen(false);
      setApplied(false);
    }, 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-12">
      
      <div className="glass-card rounded-3xl p-8 sm:p-14 border border-gold-500/40 bg-gradient-to-r from-navy-900 via-[#FAF8F5] to-navy-900 text-center flex flex-col items-center gap-3">
        <span className="text-gold-400 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
          <Briefcase className="w-4 h-4 text-gold-500" /> Join India&apos;s Global Textile Vanguard
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-slate-900">
          Careers at Shree Fabrics Export Corp
        </h1>
        <p className="text-slate-700 text-sm max-w-xl">
          We offer dynamic, globally oriented careers combining textile engineering, international logistics, and luxury fashion merchandising.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {openings.map((job, idx) => (
          <div key={idx} className="glass-card p-6 rounded-2xl border border-gold-500/30 flex flex-col justify-between gap-6">
            <div>
              <span className="text-[10px] font-mono bg-gold-500/20 text-gold-400 px-2.5 py-1 rounded border border-gold-500/30">
                {job.dept}
              </span>
              <h2 className="text-lg font-serif font-bold text-slate-900 mt-3">{job.title}</h2>
              <div className="text-xs text-slate-600 mt-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-gold-400" /> {job.location} • {job.type}
              </div>
              <p className="text-xs text-slate-700 mt-3 leading-relaxed">{job.desc}</p>
            </div>

            <button
              onClick={() => { setSelectedJob(job.title); setModalOpen(true); }}
              className="glass-button w-full py-3 rounded-xl font-bold text-navy-950 text-xs uppercase"
            >
              Apply For Position &rarr;
            </button>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="max-w-md w-full glass-card rounded-3xl p-8 border border-gold-500/50 shadow-2xl relative bg-[#FAF8F5] text-slate-900">
            <button onClick={() => setModalOpen(false)} className="absolute top-5 right-5 text-slate-600 hover:text-slate-900">✕</button>
            <h3 className="text-xl font-serif font-bold text-slate-900 mb-1">Apply: {selectedJob}</h3>

            {applied ? (
              <div className="bg-emerald-500/20 border border-emerald-500/50 rounded-2xl p-6 text-center text-emerald-300 my-4">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-2" />
                <h4 className="font-bold text-slate-900">Application Received!</h4>
                <p className="text-xs mt-1">Our HR talent team will contact shortlisted candidates within 5 business days.</p>
              </div>
            ) : (
              <form onSubmit={handleApply} className="flex flex-col gap-3 text-xs mt-4">
                <input required placeholder="Your Full Name *" className="w-full bg-[#FFFFFF] border border-gold-500/30 rounded-xl p-3 text-slate-900" />
                <input required type="email" placeholder="Email Address *" className="w-full bg-[#FFFFFF] border border-gold-500/30 rounded-xl p-3 text-slate-900" />
                <input required type="tel" placeholder="Phone Number *" className="w-full bg-[#FFFFFF] border border-gold-500/30 rounded-xl p-3 text-slate-900" />
                <div className="p-3 bg-[#FFFFFF]/60 border border-dashed border-gold-500/30 rounded-xl text-center cursor-pointer">
                  <span className="text-slate-700">Attach Resume / CV PDF (Click to Upload)</span>
                </div>
                <button type="submit" className="glass-button py-3.5 rounded-xl font-bold text-navy-950 uppercase text-xs mt-2">
                  Submit Application
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
