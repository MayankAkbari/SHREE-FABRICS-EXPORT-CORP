'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, Award, CheckCircle2, Eye, Activity, Sparkles, FileText, RefreshCw } from 'lucide-react';

export default function QualityPage() {
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<any>(null);

  const runLabSimulation = () => {
    setTesting(true);
    setTestResult(null);
    setTimeout(() => {
      setTesting(false);
      setTestResult({
        sampleId: `LAB-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        warpTensile: '445 N (ASTM D5034 Passed)',
        weftTensile: '380 N (ASTM D5034 Passed)',
        colorFastness: 'Grade 4-5 (ISO 105-C06 Passed)',
        shrinkage: '1.4% Warp / 1.1% Weft (Within < 2.0% limit)',
        astmScore: '8 Points / 100 yds (Grade A Export Passed)'
      });
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-14">
      
      {/* HERO SECTION */}
      <div className="glass-card rounded-3xl p-8 sm:p-14 border border-gold-500/40 bg-gradient-to-r from-navy-900 via-[#FAF8F5] to-navy-900 text-center flex flex-col items-center gap-4">
        <span className="text-gold-400 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-gold-500" /> Zero Defect Export Mandate
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-slate-900">
          Quality Assurance & ASTM Standards
        </h1>
        <p className="text-slate-700 text-sm sm:text-base max-w-2xl leading-relaxed">
          Every yard leaving our facility passes rigorous 4-Point ASTM D5430 optical auditing and electronic lab tensile screening to guarantee zero weaving flaws.
        </p>
      </div>

      {/* INTERACTIVE LAB SIMULATOR */}
      <div className="glass-card rounded-3xl p-8 sm:p-12 border-2 border-gold-400 shadow-2xl bg-gradient-to-b from-navy-900 to-navy-950 flex flex-col items-center text-center gap-6">
        <div className="w-16 h-16 rounded-2xl bg-gold-500/20 border border-gold-400 flex items-center justify-center text-gold-400 shadow-xl">
          <Activity className="w-8 h-8" />
        </div>

        <div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900">Interactive ASTM Lab Test Simulator</h2>
          <p className="text-xs text-slate-700 max-w-lg mt-1">
            Simulate our automated spectrophotometer and tensile breaking machine on a live production batch roll.
          </p>
        </div>

        <button
          onClick={runLabSimulation}
          disabled={testing}
          className="glass-button px-8 py-4 rounded-xl font-extrabold text-navy-950 text-xs sm:text-sm uppercase tracking-wider flex items-center gap-2 shadow-xl"
        >
          {testing ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" /> Analyzing Yarn Spectrogram & Tensile Load...
            </>
          ) : (
            <>
              <Activity className="w-4 h-4" /> Trigger Automated Lab Test on Batch #SF-2026
            </>
          )}
        </button>

        {testResult && (
          <div className="w-full max-w-2xl bg-[#FAF8F5] border border-emerald-500/50 rounded-2xl p-6 text-left animate-fadeIn space-y-3">
            <div className="flex items-center justify-between border-b border-gold-500/20 pb-2">
              <span className="text-xs font-mono font-bold text-emerald-400">CERTIFIED REPORT: {testResult.sampleId}</span>
              <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded border border-emerald-500/40">PASSED FOR EXPORT</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div><span className="text-slate-600">Warp Tensile Breaking:</span> <strong className="text-slate-900 block">{testResult.warpTensile}</strong></div>
              <div><span className="text-slate-600">Weft Tensile Breaking:</span> <strong className="text-slate-900 block">{testResult.weftTensile}</strong></div>
              <div><span className="text-slate-600">Color Fastness (Washing):</span> <strong className="text-slate-900 block">{testResult.colorFastness}</strong></div>
              <div><span className="text-slate-600">Dimensional Shrinkage:</span> <strong className="text-slate-900 block">{testResult.shrinkage}</strong></div>
            </div>
            <div className="pt-2 border-t border-gold-500/15 flex items-center justify-between text-xs font-bold text-gold-400">
              <span>ASTM D5430 Optical Audit: {testResult.astmScore}</span>
              <span>Auditor: Chief QC Specialist</span>
            </div>
          </div>
        )}
      </div>

      {/* 4-POINT SYSTEM EXPLANATION */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-400">International Inspection Protocol</span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900">The ASTM 4-Point Grading System</h2>
          <p className="text-slate-700 text-sm leading-relaxed">
            The 4-Point System (ASTM D5430) is the globally recognized standard for visual fabric inspection. Penalty points are assigned based on the length and severity of defects observed across warp and weft during electronic rolling:
          </p>
          <div className="space-y-2 text-xs">
            <div className="p-3 bg-[#FAF8F5] rounded-xl border border-gold-500/20 flex justify-between">
              <span className="text-slate-900">Defect length up to 3 inches</span>
              <span className="font-bold text-gold-400">1 Penalty Point</span>
            </div>
            <div className="p-3 bg-[#FAF8F5] rounded-xl border border-gold-500/20 flex justify-between">
              <span className="text-slate-900">Defect length over 3 to 6 inches</span>
              <span className="font-bold text-gold-400">2 Penalty Points</span>
            </div>
            <div className="p-3 bg-[#FAF8F5] rounded-xl border border-gold-500/20 flex justify-between">
              <span className="text-slate-900">Defect length over 6 to 9 inches</span>
              <span className="font-bold text-gold-400">3 Penalty Points</span>
            </div>
            <div className="p-3 bg-[#FAF8F5] rounded-xl border border-gold-500/20 flex justify-between">
              <span className="text-slate-900">Defect length over 9 inches (or holes)</span>
              <span className="font-bold text-gold-400">4 Penalty Points</span>
            </div>
          </div>
          <div className="text-xs text-emerald-400 font-semibold flex items-center gap-2 pt-2">
            <CheckCircle2 className="w-4 h-4" /> Shree Fabrics Export Benchmark: STRICTLY &lt; 15 Points per 100 linear yards!
          </div>
        </div>

        <div className="glass-card p-8 rounded-3xl border border-gold-500/30 space-y-4">
          <h3 className="text-xl font-serif font-bold text-slate-900">Laboratory Accreditations</h3>
          <p className="text-xs text-slate-700 leading-relaxed">
            Our in-house testing laboratory is audited semi-annually by international certification bodies.
          </p>
          <div className="space-y-3">
            {[
              { cert: 'OEKO-TEX® Standard 100 (Annex 6)', desc: 'Tested for harmful substances, safe for baby contact' },
              { cert: 'GOTS (Global Organic Textile Standard)', desc: '100% organic cotton traceability & eco dyeing' },
              { cert: 'ISO 9001:2015 Quality Management System', desc: 'Verified international production protocols' },
            ].map((c, idx) => (
              <div key={idx} className="bg-[#FAF8F5]/80 p-4 rounded-xl border border-gold-500/25 flex items-start gap-3">
                <Award className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{c.cert}</h4>
                  <p className="text-[11px] text-slate-600">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
