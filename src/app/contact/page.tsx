'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Mail, Phone, MapPin, Send, CheckCircle2, Globe, Clock, Building } from 'lucide-react';

export default function ContactPage() {
  const { addQuoteRequest } = useApp();
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: 'Wholesale Fabric Inquiry', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name && form.email) {
      addQuoteRequest({
        name: form.name,
        company: form.subject,
        email: form.email,
        phone: form.phone,
        country: 'International Desk',
        fabricCategory: form.subject,
        estimatedVolume: 'General Inquiry',
        targetGSM: 'N/A',
        targetWidth: 'N/A',
        destinationPort: 'Direct Desk Dispatch',
        notes: form.message
      });
      setSent(true);
      setTimeout(() => {
        setSent(false);
        setForm({ name: '', email: '', phone: '', subject: 'Wholesale Fabric Inquiry', message: '' });
      }, 4000);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-14">
      
      {/* HERO */}
      <div className="glass-card rounded-3xl p-8 sm:p-14 border border-gold-500/40 bg-gradient-to-r from-navy-900 via-[#FAF8F5] to-navy-900 text-center flex flex-col items-center gap-3">
        <span className="text-gold-400 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
          <Globe className="w-4 h-4 text-gold-500" /> Worldwide Export Communication Desk
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-slate-900">
          Contact Global Export Headquarters
        </h1>
        <p className="text-slate-700 text-sm max-w-xl">
          Get in touch with our international merchandising officers for custom weave developments, sample hanger dispatches, and container vessel scheduling.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* LEFT: FORM */}
        <div className="lg:col-span-7 glass-card rounded-3xl p-8 sm:p-10 border border-gold-500/30">
          <h2 className="text-2xl font-serif font-bold text-slate-900 mb-2">Send Direct Message To Export Desk</h2>
          <p className="text-xs text-slate-700 mb-6">Average response time during global trading hours is under 2 hours.</p>

          {sent ? (
            <div className="bg-emerald-500/20 border border-emerald-500/50 rounded-2xl p-8 text-center text-emerald-300 animate-fadeIn">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-2" />
              <h3 className="text-xl font-bold text-slate-900">Inquiry Logged Successfully!</h3>
              <p className="text-xs mt-1">Your message has been assigned to a Senior Merchandiser and is visible in our CRM.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-slate-700 block font-semibold mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="Arthur Pendelton"
                    className="w-full bg-[#FAF8F5] border border-gold-500/30 rounded-xl p-3.5 text-slate-900"
                  />
                </div>
                <div>
                  <label className="text-slate-700 block font-semibold mb-1">Work Email *</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    placeholder="procurement@brand.com"
                    className="w-full bg-[#FAF8F5] border border-gold-500/30 rounded-xl p-3.5 text-slate-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-slate-700 block font-semibold mb-1">Phone / WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={e => setForm({ ...form, phone: e.target.value })}
                    placeholder="+44 20 7946 0921"
                    className="w-full bg-[#FAF8F5] border border-gold-500/30 rounded-xl p-3.5 text-slate-900"
                  />
                </div>
                <div>
                  <label className="text-slate-700 block font-semibold mb-1">Inquiry Subject *</label>
                  <select
                    value={form.subject}
                    onChange={e => setForm({ ...form, subject: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-gold-500/30 rounded-xl p-3.5 text-gold-300 font-semibold"
                  >
                    <option value="Wholesale Fabric Inquiry">Wholesale Fabric Inquiry</option>
                    <option value="Custom Weave & Dyeing Development">Custom Weave & Dyeing Development</option>
                    <option value="Request Physical A4 Swatch Samples">Request Physical A4 Swatch Samples</option>
                    <option value="Vessel Shipping & INCOTERMS Consultation">Vessel Shipping & INCOTERMS Consultation</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-slate-700 block font-semibold mb-1">Detailed Message & Specifications *</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  placeholder="Provide fabric quality, target GSM, loom width, quantity in meters, and destination port..."
                  className="w-full bg-[#FAF8F5] border border-gold-500/30 rounded-xl p-3.5 text-slate-900"
                />
              </div>

              <button type="submit" className="glass-button py-4 rounded-xl font-bold text-navy-950 text-sm uppercase tracking-wider flex items-center justify-center gap-2 mt-2 shadow-xl">
                <Send className="w-4 h-4" /> Dispatch To Chief Export Merchandiser
              </button>
            </form>
          )}
        </div>

        {/* RIGHT: OFFICES DIRECTORY */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          <div className="glass-card rounded-3xl p-6 border border-gold-500/30 space-y-4">
            <h3 className="font-serif font-bold text-slate-900 text-lg flex items-center gap-2">
              <Building className="w-5 h-5 text-gold-400" /> Global Corporate Offices
            </h3>

            <div className="space-y-4 text-xs divide-y divide-gold-500/15">
              <div className="pt-2">
                <h4 className="font-bold text-gold-300 text-sm">India Manufacturing & Export HQ</h4>
                <p className="text-slate-700 mt-1">Shree Fabrics Towers, Ring Road, Surat / Mumbai Port Export Corridor, Gujarat 395002, India.</p>
                <div className="text-slate-600 font-mono mt-1">+91 98980 00000 • export@shreefabrics.com</div>
              </div>

              <div className="pt-4">
                <h4 className="font-bold text-slate-900 text-sm">European Union Liaison Office</h4>
                <p className="text-slate-700 mt-1">Kaiserstraße 42, 60329 Frankfurt am Main, Germany.</p>
                <div className="text-slate-600 font-mono mt-1">+49 69 1234 5678 • eu.desk@shreefabrics.com</div>
              </div>

              <div className="pt-4">
                <h4 className="font-bold text-slate-900 text-sm">North American Representative Desk</h4>
                <p className="text-slate-700 mt-1">5th Avenue Fashion District, New York, NY 10018, USA.</p>
                <div className="text-slate-600 font-mono mt-1">+1 212 555 0199 • usa@shreefabrics.com</div>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-3xl p-6 border border-gold-500/30 flex items-center gap-4 bg-[#FAF8F5]">
            <Clock className="w-8 h-8 text-gold-400 shrink-0" />
            <div className="text-xs">
              <h4 className="font-bold text-slate-900">24/6 Global Trading Desk Operations</h4>
              <p className="text-slate-600 mt-0.5">We maintain active support desks spanning Asian, European (CET), and Americas (EST) time zones.</p>
            </div>
          </div>

        </div>

      </div>

      {/* MAP SIMULATOR */}
      <div className="glass-card rounded-3xl p-6 border border-gold-500/30 text-center bg-[#FAF8F5] flex flex-col items-center justify-center h-64 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:16px_16px]" />
        <MapPin className="w-10 h-10 text-gold-400 mb-2 animate-bounce relative z-10" />
        <h3 className="font-serif font-bold text-slate-900 text-lg relative z-10">Interactive GPS Logistics Map</h3>
        <p className="text-xs text-slate-700 max-w-md mt-1 relative z-10">
          Showing direct export transit channels from Nhava Sheva & Mundra Maritime Ports to 65+ international destination hubs.
        </p>
      </div>

    </div>
  );
}
