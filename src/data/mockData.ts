export interface FabricProduct {
  id: string;
  name: string;
  slug: string;
  category: string;
  material: string;
  gsm: number;
  width: string;
  pattern: string;
  color: string;
  pricePerMeter: string;
  minOrderQuantity: string;
  availability: 'In Stock' | 'Custom Weave' | 'Export Ready';
  image: string;
  gallery: string[];
  description: string;
  specifications: {
    weaveDensity: string;
    tensileStrength: string;
    colorFastness: string;
    shrinkage: string;
    finish: string;
    certifications: string[];
  };
}

export interface Review {
  id: string;
  author: string;
  company: string;
  country: string;
  rating: number;
  date: string;
  comment: string;
  verifiedBuyer: boolean;
  status: 'approved' | 'pending' | 'highlighted';
  avatar?: string;
  productPurchased: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  authorRole: string;
  image: string;
}

export interface QuoteRequest {
  id: string;
  date: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  fabricCategory: string;
  estimatedVolume: string;
  targetGSM: string;
  targetWidth: string;
  destinationPort: string;
  notes: string;
  status: 'New' | 'Reviewing' | 'Quoted' | 'Converted';
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export const FABRIC_CATEGORIES = [
  'All Categories',
  'Cotton Fabrics',
  'Linen Fabrics',
  'Rayon Fabrics',
  'Polyester Fabrics',
  'Denim Fabrics',
  'Printed Fabrics',
  'Knitted Fabrics',
  'Woven Fabrics',
  'Fashion Fabrics',
  'Industrial Fabrics',
  'Custom Fabric Manufacturing',
  'Export Quality Fabrics'
];

export const INITIAL_FABRICS: FabricProduct[] = [
  {
    id: 'SF-1001',
    name: 'Imperial Organic Egyptian Cotton Poplin',
    slug: 'imperial-organic-egyptian-cotton-poplin',
    category: 'Cotton Fabrics',
    material: '100% Long-Staple Egyptian Cotton',
    gsm: 130,
    width: '58" / 147 cm',
    pattern: 'Solid Plain Weave',
    color: 'Snow White & Custom Pantone',
    pricePerMeter: '$3.45 - $4.20 FOB',
    minOrderQuantity: '1,500 Meters',
    availability: 'Export Ready',
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Engineered for luxury European and North American shirting brands, our Imperial Egyptian Cotton Poplin delivers unmatched silky hand-feel, supreme breathability, and zero pilling over 50 industrial washes.',
    specifications: {
      weaveDensity: '144 x 76 / 60s x 60s Compact Combed',
      tensileStrength: 'Warp 450N, Weft 380N',
      colorFastness: 'Grade 4-5 (ISO 105-C06)',
      shrinkage: '< 1.5% warp and weft',
      finish: 'Mercerized, Silk Touch & Bio-Polished',
      certifications: ['GOTS Organic', 'OEKO-TEX 100', 'ISO 9001:2015']
    }
  },
  {
    id: 'SF-1002',
    name: 'Royal European Belgian Flax Linen',
    slug: 'royal-european-belgian-flax-linen',
    category: 'Linen Fabrics',
    material: '100% Pure Normandy & Belgian Flax Linen',
    gsm: 185,
    width: '56" / 142 cm',
    pattern: 'Natural Slub Texture',
    color: 'Oatmeal Natural & Pigment Dyed',
    pricePerMeter: '$5.80 - $6.90 FOB',
    minOrderQuantity: '1,000 Meters',
    availability: 'Export Ready',
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Authentic high-end linen woven on state-of-the-art Dornier air-jet looms. Ideal for luxury summer resort collections, bespoke tailoring, and high-end home furnishings.',
    specifications: {
      weaveDensity: '54 x 48 / 21s x 21s Wet Spun',
      tensileStrength: 'Warp 620N, Weft 550N',
      colorFastness: 'Grade 4+ (AATCC 16)',
      shrinkage: '< 2.0% after enzyme wash',
      finish: 'Aero Enzyme Soft Washed',
      certifications: ['European Flax Certified', 'OEKO-TEX 100', 'SEDEX SMETA']
    }
  },
  {
    id: 'SF-1003',
    name: 'Eco-Luxe LENZING Viscose Rayon Twill',
    slug: 'eco-luxe-lenzing-viscose-rayon-twill',
    category: 'Rayon Fabrics',
    material: '100% Sustainable Lenzing Viscose',
    gsm: 160,
    width: '58" / 147 cm',
    pattern: '2/1 Left Hand Twill',
    color: 'Midnight Navy & Jewel Tones',
    pricePerMeter: '$2.90 - $3.60 FOB',
    minOrderQuantity: '2,000 Meters',
    availability: 'In Stock',
    image: 'https://images.unsplash.com/photo-1597484661643-2f5fef640dd1?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1597484661643-2f5fef640dd1?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Ultra-fluid drape and high luster rayon twill designed for premium womenswear, evening dresses, and tailored separates. Derived from certified sustainably managed forests.',
    specifications: {
      weaveDensity: '120 x 88 / 30s x 30s',
      tensileStrength: 'Warp 390N, Weft 320N',
      colorFastness: 'Grade 4 (Reactive Dyed)',
      shrinkage: '< 3.0%',
      finish: 'Peached Soft Touch & Anti-Static',
      certifications: ['FSC Certified Wood', 'OEKO-TEX 100', 'ZDHC Level 3']
    }
  },
  {
    id: 'SF-1004',
    name: 'Heavyweight Raw Selvedge Denim 14.5oz',
    slug: 'heavyweight-raw-selvedge-denim-14-5oz',
    category: 'Denim Fabrics',
    material: '100% Ring-Spun Cotton with Redline ID',
    gsm: 410,
    width: '32" / 81 cm (Old Loom Narrow)',
    pattern: '3/1 Right Hand Denim Twill',
    color: 'Deep Indigo Rope Dyed (12 Dips)',
    pricePerMeter: '$7.50 - $8.90 FOB',
    minOrderQuantity: '1,200 Meters',
    availability: 'Custom Weave',
    image: 'https://images.unsplash.com/photo-1542272604-780440d1cbac?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1542272604-780440d1cbac?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Crafted on vintage shuttle looms for heritage denim connoisseurs. Features distinctive red selvedge ID, rich slubby texture, and natural fade potential.',
    specifications: {
      weaveDensity: '68 x 44 / 7s x 6s Ring-Ring',
      tensileStrength: 'Warp 950N, Weft 800N',
      colorFastness: 'Authentic Indigo Crock behavior',
      shrinkage: 'Sanforized (< 2.5%)',
      finish: 'Singed, Skewed & Sanforized',
      certifications: ['BCI Cotton', 'ISO 14001', 'OEKO-TEX 100']
    }
  },
  {
    id: 'SF-1005',
    name: 'High-Tenacity Industrial Cordura Polyester',
    slug: 'high-tenacity-industrial-cordura-polyester',
    category: 'Industrial Fabrics',
    material: '100% 1000D Ballistic High-Tenacity Polyester',
    gsm: 350,
    width: '60" / 152 cm',
    pattern: 'Heavy Oxford 2x2 Basket Weave',
    color: 'Tactical Black & Olive Drab',
    pricePerMeter: '$4.10 - $4.85 FOB',
    minOrderQuantity: '2,500 Meters',
    availability: 'In Stock',
    image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Heavy-duty industrial reinforcement fabric coated with double PU back coating and DWR water-repellent face finish. Ideal for military luggage, protective gear, and industrial covers.',
    specifications: {
      weaveDensity: '36 x 32 / 1000D x 1000D',
      tensileStrength: 'Warp 2200N, Weft 1950N',
      colorFastness: 'Grade 5 UV Resistant (1000 hrs)',
      shrinkage: '< 0.5%',
      finish: 'Waterproof PU Coated (Hydrostatic head 3000mm)',
      certifications: ['ISO 9001', 'REACH Compliant', 'Flame Retardant NFPA 701']
    }
  },
  {
    id: 'SF-1006',
    name: 'Digital Rotary Printed Silk-Cotton Voile',
    slug: 'digital-rotary-printed-silk-cotton-voile',
    category: 'Printed Fabrics',
    material: '70% Egyptian Cotton / 30% Mulberry Silk',
    gsm: 85,
    width: '54" / 137 cm',
    pattern: 'Custom High-Definition Botanical Print',
    color: 'Multi-Color Reactive HD Print',
    pricePerMeter: '$6.20 - $7.40 FOB',
    minOrderQuantity: '1,000 Meters per Design',
    availability: 'Custom Weave',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Feather-light luxury printed voile combining the softness of silk with the crisp structure of cotton. Printed using 16-head digital pigment jet technology with zero wastewater.',
    specifications: {
      weaveDensity: '92 x 84 / 80s x 80s',
      tensileStrength: 'Warp 280N, Weft 240N',
      colorFastness: 'Grade 4-5 Reactive',
      shrinkage: '< 1.8%',
      finish: 'Calendered Soft Silk Finish',
      certifications: ['OEKO-TEX Class 1', 'ISO 14001 Eco-Print']
    }
  },
  {
    id: 'SF-1007',
    name: 'Premium 4-Way Stretch French Terry Knit',
    slug: 'premium-4-way-stretch-french-terry-knit',
    category: 'Knitted Fabrics',
    material: '95% Combed Organic Cotton / 5% Elastane',
    gsm: 320,
    width: '70" / 178 cm Tubular or Open',
    pattern: 'Loop Back French Terry',
    color: 'Heather Grey & Streetwear Pantones',
    pricePerMeter: '$4.80 - $5.60 FOB / kg',
    minOrderQuantity: '1,000 Kg',
    availability: 'Export Ready',
    image: 'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'The heavyweight standard for premium hoodies, sweatpants, and athleisure brands. Features dense unbrushed back loops and zero-torque twisting after laundering.',
    specifications: {
      weaveDensity: '28 Gauge Circular Knit',
      tensileStrength: 'Bursting strength > 450 kPa',
      colorFastness: 'Grade 4 Reactive',
      shrinkage: '< 3.0% pre-shrunk treatment',
      finish: 'Silicon Soft Washed & Anti-Pilling Grade 4',
      certifications: ['GOTS Organic', 'WRAP Certified Unit']
    }
  },
  {
    id: 'SF-1008',
    name: 'Corporate Suiting Super 120s Poly-Wool Blend',
    slug: 'corporate-suiting-super-120s-poly-wool-blend',
    category: 'Woven Fabrics',
    material: '65% Australian Merino Wool / 35% Polyester',
    gsm: 240,
    width: '60" / 152 cm',
    pattern: 'Subtle Herringbone & Sharkskin',
    color: 'Charcoal Grey & Executive Navy',
    pricePerMeter: '$8.20 - $9.80 FOB',
    minOrderQuantity: '800 Meters',
    availability: 'Export Ready',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Impeccably tailored corporate uniform fabric engineered for high crease recovery, stain resistance, and 4-season comfort across international corporate fleets.',
    specifications: {
      weaveDensity: '110 x 92 / 2/60s x 2/60s',
      tensileStrength: 'Warp 580N, Weft 510N',
      colorFastness: 'Grade 5 Dry Clean & Sunlight resistant',
      shrinkage: '< 1.0%',
      finish: 'Teflon Nano Stain Release & Wrinkle Free',
      certifications: ['Woolmark Blend', 'ISO 9001:2015']
    }
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'REV-01',
    author: 'Heinrich Von Weber',
    company: 'Alpen Mode GmbH',
    country: 'Germany',
    rating: 5,
    date: 'June 18, 2026',
    comment: 'Shree Fabrics Export Corp has been our primary wholesale cotton and linen supplier for 4 consecutive seasons. Their consistency in color matching (Delta E < 0.8) and adherence to European REACH standards is exceptional.',
    verifiedBuyer: true,
    status: 'highlighted',
    productPurchased: 'Imperial Organic Egyptian Cotton Poplin'
  },
  {
    id: 'REV-02',
    author: 'Elena Rostova',
    company: 'Veritas Apparel Group',
    country: 'United Kingdom',
    rating: 5,
    date: 'May 29, 2026',
    comment: 'We imported 25,000 meters of Lenzing Viscose Rayon Twill for our autumn line. Delivery arrived at Southampton Port 4 days ahead of schedule with immaculate palletized seaworthy packaging.',
    verifiedBuyer: true,
    status: 'highlighted',
    productPurchased: 'Eco-Luxe LENZING Viscose Rayon Twill'
  },
  {
    id: 'REV-03',
    author: 'Marcus Vance',
    company: 'Vance Heritage Denim Co.',
    country: 'United States',
    rating: 5,
    date: 'May 14, 2026',
    comment: 'Finding genuine 14.5oz shuttle-loomed selvedge denim at competitive wholesale FOB rates is tough. Shree Fabrics delivered museum-grade denim that fades beautifully.',
    verifiedBuyer: true,
    status: 'approved',
    productPurchased: 'Heavyweight Raw Selvedge Denim 14.5oz'
  },
  {
    id: 'REV-04',
    author: 'Kenji Takahashi',
    company: 'Tokyo Uniforms Corporation',
    country: 'Japan',
    rating: 5,
    date: 'April 20, 2026',
    comment: 'Japanese quality inspection standards are the strictest in the world. Shree Fabrics passed our 100% fabric roll inspection with zero major defects. True masters of textile weaving.',
    verifiedBuyer: true,
    status: 'approved',
    productPurchased: 'Corporate Suiting Super 120s Poly-Wool Blend'
  }
];

export const INITIAL_BLOGS: BlogPost[] = [
  {
    id: 'BLOG-01',
    slug: 'future-of-sustainable-textile-manufacturing-2026',
    title: 'The Future of Sustainable Textile Manufacturing: ESG & Carbon-Neutral Weaving in 2026',
    excerpt: 'Discover how modern air-jet looms, closed-loop water recycling, and GOTS-certified organic fibers are reshaping global fashion export supply chains.',
    category: 'Sustainability & Export Trends',
    date: 'June 25, 2026',
    readTime: '6 min read',
    author: 'Rajesh Sharma',
    authorRole: 'Chief Textile Technologist',
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=1000&q=80',
    content: `Global fashion brands and apparel conglomerates are facing unprecedented regulatory pressure from the European Union's Corporate Sustainability Due Diligence Directive (CSDDD) and US import traceability laws. In this era of radical transparency, textile exporters must transition from traditional resource-heavy manufacturing to regenerative, zero-emission fabric production.\n\nAt Shree Fabrics Export Corp, our 2026 infrastructure overhaul achieved 85% renewable solar power utilization across all 4 manufacturing plants in Surat and Ahmedabad. Furthermore, our biological effluent treatment plants recover 94% of wastewater, ensuring zero liquid discharge into municipal streams.\n\nWhen international fashion buyers source from us, they receive digitized QR-coded digital product passports (DPP) detailing every stage—from organic seed farm coordinates to final fabric inspection.`
  },
  {
    id: 'BLOG-02',
    slug: 'understanding-fabric-gsm-and-weave-density-for-apparel-export',
    title: 'Understanding Fabric GSM & Weave Density: A Definitive Guide for Global Apparel Buyers',
    excerpt: 'Demystifying Grams per Square Meter (GSM), yarn counts (Ne/Nm), and tensile strength standards to help fashion directors specify exact fabric grades.',
    category: 'Textile Technical Guide',
    date: 'June 10, 2026',
    readTime: '8 min read',
    author: 'Ananya Desai',
    authorRole: 'Head of Quality Assurance Lab',
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=1000&q=80',
    content: `When specifying wholesale fabrics for export, Grams per Square Meter (GSM) is the foundational metric determining drape, seasonal suitability, and container freight costs. Lightweight voiles range from 70-90 GSM, mid-weight shirting poplins settle at 120-140 GSM, while outerwear denim and industrial canvases climb above 350 GSM.\n\nHowever, GSM alone does not guarantee durability. Buyers must analyze the warp and weft density (threads per inch) combined with yarn twist multiplier (TM). Our quality labs test every dye lot under ISO 13934-1 tensile testing equipment before issuing Certificates of Analysis (COA) to international shipping agents.`
  },
  {
    id: 'BLOG-03',
    slug: 'navigating-international-textile-export-incoterms-fob-cif-ddp',
    title: 'Navigating International Textile Export INCOTERMS: FOB, CIF, and DDP Explained',
    excerpt: 'How apparel importers can optimize logistics costs, customs clearance duties, and maritime insurance when purchasing bulk fabric rolls from India.',
    category: 'Export & International Logistics',
    date: 'May 28, 2026',
    readTime: '5 min read',
    author: 'Vikram Mehta',
    authorRole: 'VP of International Operations',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80',
    content: `Successfully importing container loads of wholesale fabric requires a precise understanding of International Commercial Terms (INCOTERMS 2020). Whether shipping via Nhava Sheva (Mumbai Port) or Mundra Port, choosing the right shipping terms directly influences cash flow and risk transfer.\n\nFor established fashion houses with proprietary freight forwarders, Free On Board (FOB) remains the gold standard. For emerging designers and boutique brands, Shree Fabrics offers Cost, Insurance, and Freight (CIF) or Delivered Duty Paid (DDP) door-to-door logistics to distribution centers in New York, London, Hamburg, and Sydney.`
  }
];

export const INITIAL_FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Ordering & MOQ',
    question: 'What is your Minimum Order Quantity (MOQ) for wholesale fabrics?',
    answer: 'For our in-stock greige and ready-dyed fabric collections, the MOQ is just 500 meters per colorway. For bespoke custom weaving, specialized printing, or proprietary Pantone dyeing, the MOQ ranges between 1,000 to 2,000 meters depending on yarn count and loom setup.'
  },
  {
    id: 'faq-2',
    category: 'Ordering & MOQ',
    question: 'Do you provide fabric sample yardage or swatch hangers before bulk production?',
    answer: 'Yes! We express ship complete luxury sample swatch folders, handlooms (bit looms), and up to 10 meters of sampling yardage via DHL/FedEx within 48 hours to any corporate address worldwide.'
  },
  {
    id: 'faq-3',
    category: 'Quality & Testing',
    question: 'What inspection standards do you follow before container dispatch?',
    answer: 'We strictly adhere to the American 4-Point Inspection System (ASTM D5430). Every roll is inspected on illuminated inspection frames. Any fabric roll scoring over 20 penalty points per 100 linear yards is rejected before export packaging.'
  },
  {
    id: 'faq-4',
    category: 'Export & Shipping',
    question: 'What payment terms do you accept for international export orders?',
    answer: 'We accept Irrevocable Letter of Credit (L/C at sight) from prime international banks, Telegraphic Transfer (T/T - 30% advance deposit and 70% against scan copy of Bill of Lading), and CAD (Cash Against Documents) for repeat tier-1 enterprise partners.'
  },
  {
    id: 'faq-5',
    category: 'Customization',
    question: 'Can you develop custom fabric blends or replicate a physical fabric swatch?',
    answer: 'Absolutely. Send our R&D lab a 15x15 cm physical fabric snippet. Our spectrometers and textile engineers will reverse-engineer the yarn composition, weave structure, and chemical finish, delivering counter-samples within 10 working days.'
  },
  {
    id: 'faq-6',
    category: 'Export & Shipping',
    question: 'What is the standard manufacturing lead time for container shipments?',
    answer: 'Ready stock fabrics ship within 5-7 working days. Custom lab-dip approval takes 5 days, followed by 18-22 days for weaving, dyeing, finishing, and export container stuffing.'
  }
];
