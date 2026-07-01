import React from 'react';
import { Truck, Anchor } from 'lucide-react';

export default function ShippingPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 flex flex-col gap-8">
      <div className="glass-card rounded-3xl p-8 sm:p-12 border border-gold-500/40 text-center">
        <span className="text-gold-400 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 mb-2">
          <Anchor className="w-4 h-4" /> Global Maritime Transit
        </span>
        <h1 className="text-3xl font-serif font-bold text-slate-900">Shipping & Marine Logistics Policy</h1>
      </div>

      <div className="glass-card rounded-3xl p-8 sm:p-10 border border-gold-500/25 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-6">
        <section>
          <h2 className="text-lg font-serif font-bold text-slate-900 mb-2">1. Sample Swatch Dispatches</h2>
          <p>
            Physical A4 and hanger cards (15x15 cm) are dispatched via DHL Express worldwide. Typical door-to-door courier transit time is 3 to 5 business days across Europe, North America, and Middle Eastern capitals.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-serif font-bold text-slate-900 mb-2">2. Containerized Container Freight Schedules</h2>
          <p>
            Bulk orders are stuffed in 20ft (approx. 24,000 meters) or 40ft High Cube (approx. 56,000 meters) containers at Nhava Sheva or Mundra ports. Typical vessel sailing times:
          </p>
          <ul className="list-disc pl-5 mt-2 space-y-1 text-xs text-gold-300">
            <li>Middle East (Jebel Ali / Dammam): 5 - 7 Days</li>
            <li>European Union (Hamburg / Rotterdam / Antwerp): 18 - 22 Days</li>
            <li>United Kingdom (Southampton / Felixstowe): 20 - 24 Days</li>
            <li>USA East Coast (New York / Savannah): 26 - 30 Days</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
